/**
 * Accademia CFO Italia — 可选 Google Apps Script 云同步与 Gemini 安全代理模板
 *
 * 使用步骤 (Setup):
 * 1. 打开 https://script.google.com/ 新建项目，粘贴本文件全部代码。
 * 2. 在「项目设置 -> 脚本属性」中添加：
 *    - SYNC_TOKEN: 自定义安全口令（例如一段 16 位以上随机字符串）
 *    - GEMINI_API_KEY: （可选）在 Google AI Studio 申请的 Gemini API Key
 * 3. 如需跨端同步学习进度与笔记，新建一个 Google Sheet，将其 ID 填入 SHEET_ID 属性或下方常量（留空则自动在云端硬盘创建）。
 * 4. 点击「部署 -> 新建部署 -> Web 应用」：
 *    - 执行身份：我 (Me)
 *    - 谁有访问权限：所有人 (Anyone)
 * 5. 将部署后的 Web App URL 与 SYNC_TOKEN 填入网页设置面板即可。
 */

const DEFAULT_MODEL = 'gemini-4-hydrogen';

function getProp_(key, fallback = '') {
  return PropertiesService.getScriptProperties().getProperty(key) || fallback;
}

function jsonOutput_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet_() {
  let sheetId = getProp_('SHEET_ID');
  let ss;
  if (sheetId) {
    ss = SpreadsheetApp.openById(sheetId);
  } else {
    ss = SpreadsheetApp.create('Accademia_CFO_Italia_Sync');
    PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  }
  let sheet = ss.getSheetByName('UserState');
  if (!sheet) {
    sheet = ss.insertSheet('UserState');
    sheet.getRange('A1:C1').setValues([['UpdatedAt', 'ProfileKey', 'PayloadJSON']]);
  }
  return sheet;
}

function doGet() {
  return jsonOutput_({
    ok: true,
    service: 'Accademia CFO Italia GAS Bridge',
    timestamp: new Date().toISOString(),
  });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const req = JSON.parse(raw);
    const expectedToken = getProp_('SYNC_TOKEN');
    if (expectedToken && req.token !== expectedToken) {
      return jsonOutput_({ ok: false, error: 'Unauthorized: invalid SYNC_TOKEN' });
    }

    if (req.action === 'sync_push') {
      const sheet = getOrCreateSheet_();
      const profileKey = String(req.profileKey || 'default');
      const rows = sheet.getDataRange().getValues();
      let rowIndex = -1;
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][1] === profileKey) {
          rowIndex = i + 1;
          break;
        }
      }
      const now = new Date().toISOString();
      const serialized = JSON.stringify(req.state || {});
      if (rowIndex > 0) {
        sheet.getRange(rowIndex, 1, 1, 3).setValues([[now, profileKey, serialized]]);
      } else {
        sheet.appendRow([now, profileKey, serialized]);
      }
      return jsonOutput_({ ok: true, updatedAt: now });
    }

    if (req.action === 'sync_pull') {
      const sheet = getOrCreateSheet_();
      const profileKey = String(req.profileKey || 'default');
      const rows = sheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][1] === profileKey) {
          return jsonOutput_({
            ok: true,
            updatedAt: rows[i][0],
            state: JSON.parse(rows[i][2] || '{}'),
          });
        }
      }
      return jsonOutput_({ ok: true, state: null });
    }

    if (req.action === 'ask_gemini') {
      const apiKey = getProp_('GEMINI_API_KEY');
      if (!apiKey) {
        return jsonOutput_({
          ok: false,
          error: 'GEMINI_API_KEY is not configured in GAS Script Properties.',
        });
      }
      const model = String(req.model || DEFAULT_MODEL).replace(/^models\//, '');
      const url =
        'https://generativelanguage.googleapis.com/v1beta/models/' +
        encodeURIComponent(model) +
        ':generateContent?key=' +
        encodeURIComponent(apiKey);

      const rawTurns = [];
      const history = Array.isArray(req.history) ? req.history : [];
      history.slice(-10).forEach(function (item) {
        const text = String(item.text || '').trim();
        if (text) {
          rawTurns.push({
            role: item.role === 'model' ? 'model' : 'user',
            text: text,
          });
        }
      });
      const currentMsg = String(req.message || '').trim();
      if (currentMsg) {
        rawTurns.push({ role: 'user', text: currentMsg });
      }

      const contents = [];
      rawTurns.forEach(function (t) {
        const prev = contents[contents.length - 1];
        if (prev && prev.role === t.role) {
          if (prev.parts[0].text !== t.text) {
            prev.parts[0].text += '\n\n' + t.text;
          }
        } else {
          contents.push({ role: t.role, parts: [{ text: t.text }] });
        }
      });
      while (contents.length > 0 && contents[0].role !== 'user') {
        contents.shift();
      }

      const body = {
        contents: contents,
      };
      if (/^gemini-4-/i.test(model)) {
        const tl = String(req.thinkingLevel || 'LOW').toUpperCase();
        body.generationConfig = {
          thinkingConfig: { thinkingLevel: tl === 'HIGH' || tl === 'MEDIUM' ? tl : 'LOW' },
        };
      }
      if (req.systemPrompt) {
        body.systemInstruction = {
          parts: [{ text: String(req.systemPrompt) }],
        };
      }

      const res = UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify(body),
        muteHttpExceptions: true,
      });

      const code = res.getResponseCode();
      const json = JSON.parse(res.getContentText() || '{}');
      if (code < 200 || code >= 300) {
        return jsonOutput_({
          ok: false,
          status: code,
          error: (json.error && json.error.message) || 'Gemini API error',
        });
      }

      const candidate = json.candidates && json.candidates[0];
      const parts = (candidate && candidate.content && candidate.content.parts) || [];
      const answer = parts
        .filter(function (p) { return !p.thought && typeof p.text === 'string'; })
        .map(function (p) { return p.text || ''; })
        .join('\n')
        .trim();
      if (!answer) {
        const reason = (json.promptFeedback && json.promptFeedback.blockReason) ||
          (candidate && candidate.finishReason) ||
          'NO_CANDIDATE';
        return jsonOutput_({
          ok: false,
          error: 'Gemini 返回了空内容 (状态: ' + reason + ')',
        });
      }
      return jsonOutput_({ ok: true, answer: answer });
    }

    return jsonOutput_({ ok: false, error: 'Unsupported action' });
  } catch (err) {
    return jsonOutput_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
