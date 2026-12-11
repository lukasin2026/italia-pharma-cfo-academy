/**
 * Accademia CFO Italia — Google Drive 实时学习进度追踪 & Gemini 安全代理 (Apps Script)
 *
 * 默认绑定文件夹：Linda 学习计划 (ID: 1ZF2_gT5anQEhogQVIwdIYT_k9t_qfL5w)
 *
 * 部署步骤 (约 2 分钟完成一次，后续永久自动实时同步)：
 * 1. 打开 https://script.google.com/ 新建项目（或直接从 Linda 学习计划新建 Apps Script），粘贴本文件全部代码。
 * 2. 点击上方工具栏函数下拉框，先选中 `setupDatabase` 运行一次并完成 Google 账号授权：
 *    - 会自动在「Linda 学习计划」文件夹内创建 Google Sheet「Linda_学习进度与同步数据库」
 *      (包含 UserState / ActivityLog / LessonProgress / SavedNotes 四张明细表)
 *    - 并自动创建子文件夹「05_学习进度实时同步数据」，写入实时 JSON 快照。
 * 3. 在「项目设置 -> 脚本属性 (Script Properties)」中添加：
 *    - SYNC_TOKEN: 自定义安全口令（例如 linda-italia-cfo-2026，与网页设置一致）
 *    - GEMINI_API_KEY: （可选）如使用 GAS 代理模式调用 Gemini，填在此处
 *    - REPORT_EMAIL: （可选）如安装每日学习摘要触发器，填写接收提醒的邮箱
 * 4. 点击右上角「部署 -> 新建部署 -> Web 应用」：
 *    - 执行身份：我 (Me)
 *    - 谁有访问权限：所有人 (Anyone)
 * 5. 复制生成的 Web App URL (/exec 结尾)，填入网页「设置 -> 云盘同步与安全」即可触发登录同步与实时保存！
 * 6. （可选）在 Apps Script 编辑器运行一次 `installSyncTrigger`，即可开启每日 22:00 (Rome 时区) 学习日报归档触发器。
 */

const DEFAULT_MODEL = 'gemini-4-hydrogen';
const DEFAULT_DRIVE_FOLDER_ID = '1ZF2_gT5anQEhogQVIwdIYT_k9t_qfL5w';
const SYNC_SHEET_NAME = 'Linda_学习进度与同步数据库';
const SYNC_SUBFOLDER_NAME = '05_学习进度实时同步数据';

function getProp_(key, fallback = '') {
  return PropertiesService.getScriptProperties().getProperty(key) || fallback;
}

function setProp_(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, String(value));
}

function jsonOutput_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getTargetFolder_() {
  const folderId = getProp_('DRIVE_FOLDER_ID', DEFAULT_DRIVE_FOLDER_ID);
  return DriveApp.getFolderById(folderId);
}

function getOrCreateSyncSubfolder_() {
  const cachedId = getProp_('SYNC_SUBFOLDER_ID');
  if (cachedId) {
    try {
      return DriveApp.getFolderById(cachedId);
    } catch (_e) {
      // Recreate if deleted or moved
    }
  }
  const rootFolder = getTargetFolder_();
  const it = rootFolder.getFoldersByName(SYNC_SUBFOLDER_NAME);
  const subfolder = it.hasNext() ? it.next() : rootFolder.createFolder(SYNC_SUBFOLDER_NAME);
  setProp_('SYNC_SUBFOLDER_ID', subfolder.getId());
  return subfolder;
}

function ensureSheetHeaders_(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

function getOrCreateSpreadsheet_() {
  const sheetId = getProp_('SHEET_ID');
  let ss = null;
  if (sheetId) {
    try {
      ss = SpreadsheetApp.openById(sheetId);
    } catch (_e) {
      ss = null;
    }
  }

  const rootFolder = getTargetFolder_();
  if (!ss) {
    const existing = rootFolder.getFilesByName(SYNC_SHEET_NAME);
    if (existing.hasNext()) {
      ss = SpreadsheetApp.openById(existing.next().getId());
    } else {
      ss = SpreadsheetApp.create(SYNC_SHEET_NAME);
      const file = DriveApp.getFileById(ss.getId());
      file.moveTo(rootFolder);
    }
    setProp_('SHEET_ID', ss.getId());
  }

  let userSheet = ss.getSheetByName('UserState');
  if (!userSheet) {
    const firstSheet = ss.getSheets()[0];
    if (firstSheet && firstSheet.getName() === 'Sheet1' && firstSheet.getLastRow() === 0) {
      firstSheet.setName('UserState');
      userSheet = firstSheet;
    } else {
      userSheet = ss.insertSheet('UserState');
    }
  }
  ensureSheetHeaders_(userSheet, [
    'UpdatedAt',
    'ProfileKey',
    'CompletionPct',
    'CompletedCount',
    'QuizCount',
    'CloseTaskCount',
    'NotesCount',
    'PayloadJSON',
  ]);

  let logSheet = ss.getSheetByName('ActivityLog');
  if (!logSheet) {
    logSheet = ss.insertSheet('ActivityLog');
  }
  ensureSheetHeaders_(logSheet, [
    'EventId',
    'Timestamp',
    'ProfileKey',
    'EventType',
    'Detail',
    'Device',
    'CompletionPct',
    'SyncedAt',
  ]);

  let lessonSheet = ss.getSheetByName('LessonProgress');
  if (!lessonSheet) {
    lessonSheet = ss.insertSheet('LessonProgress');
  }
  ensureSheetHeaders_(lessonSheet, [
    'ProfileKey',
    'LessonId',
    'LessonCode',
    'LessonTitle',
    'Status',
    'UpdatedAt',
  ]);

  let notesSheet = ss.getSheetByName('SavedNotes');
  if (!notesSheet) {
    notesSheet = ss.insertSheet('SavedNotes');
  }
  ensureSheetHeaders_(notesSheet, [
    'ProfileKey',
    'NoteId',
    'CreatedAt',
    'ContextLabel',
    'Question',
    'Answer',
  ]);

  return ss;
}

function upsertDriveFile_(folder, fileName, content, mimeType) {
  const existing = folder.getFilesByName(fileName);
  if (existing.hasNext()) {
    const file = existing.next();
    file.setContent(content);
    return file;
  }
  return folder.createFile(fileName, content, mimeType);
}

/**
 * 首次初始化函数：在 Apps Script 编辑器手动运行一次
 */
function setupDatabase() {
  const folder = getTargetFolder_();
  const ss = getOrCreateSpreadsheet_();
  const subfolder = getOrCreateSyncSubfolder_();
  return {
    ok: true,
    folderName: folder.getName(),
    sheetName: ss.getName(),
    sheetUrl: ss.getUrl(),
    syncSubfolder: subfolder.getName(),
  };
}

/**
 * 安装每日学习进度自动归档 Trigger（每天罗马时间 22:00）
 */
function installSyncTrigger() {
  setupDatabase();
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(function (t) {
    if (t.getHandlerFunction() === 'generateDailyProgressSnapshot') {
      ScriptApp.deleteTrigger(t);
    }
  });
  ScriptApp.newTrigger('generateDailyProgressSnapshot')
    .timeBased()
    .everyDays(1)
    .atHour(22)
    .inTimezone('Europe/Rome')
    .create();
  return { ok: true, message: '已安装每日 22:00 (Europe/Rome) 学习日报归档 Trigger' };
}

/**
 * 定时触发：在 Google Drive 生成最新 Markdown 学习日报，并在配置了 REPORT_EMAIL 时发送摘要
 */
function generateDailyProgressSnapshot() {
  const ss = getOrCreateSpreadsheet_();
  const subfolder = getOrCreateSyncSubfolder_();
  const userSheet = ss.getSheetByName('UserState');
  const logSheet = ss.getSheetByName('ActivityLog');

  const userRows = userSheet.getDataRange().getValues();
  const lines = [
    '# Accademia CFO Italia · Linda 学习进度云端日报',
    '',
    '生成时间（Rome）：' + Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd HH:mm:ss'),
    '',
    '## 学习档案概览',
  ];

  for (let i = 1; i < userRows.length; i++) {
    lines.push(
      '- **' +
        userRows[i][1] +
        '**：课程完成度 `' +
        userRows[i][2] +
        '%`（完成 ' +
        userRows[i][3] +
        ' 节｜自测 ' +
        userRows[i][4] +
        ' 题｜月结任务 ' +
        userRows[i][5] +
        ' 项｜笔记 ' +
        userRows[i][6] +
        ' 条）· 最近同步 ' +
        userRows[i][0]
    );
  }

  lines.push('', '## 最近 15 条登录与学习触发记录');
  const logRows = logSheet.getDataRange().getValues();
  const startIdx = Math.max(1, logRows.length - 15);
  for (let j = logRows.length - 1; j >= startIdx; j--) {
    lines.push(
      '- `[' +
        logRows[j][1] +
        ']` **' +
        logRows[j][3] +
        '** — ' +
        logRows[j][4] +
        ' (' +
        logRows[j][5] +
        ' · ' +
        logRows[j][6] +
        '%)'
    );
  }

  const reportMd = lines.join('\n');
  upsertDriveFile_(subfolder, 'Linda_学习进度日报.md', reportMd, MimeType.PLAIN_TEXT);

  const reportEmail = getProp_('REPORT_EMAIL');
  if (reportEmail) {
    MailApp.sendEmail({
      to: reportEmail,
      subject: 'Accademia CFO Italia · 学习进度同步日报',
      body: reportMd,
    });
  }
}

function syncLessonSheet_(ss, profileKey, completedIds, lessonCatalog, now) {
  const sheet = ss.getSheetByName('LessonProgress');
  if (!sheet || !Array.isArray(lessonCatalog) || lessonCatalog.length === 0) return;

  const completedSet = {};
  (Array.isArray(completedIds) ? completedIds : []).forEach(function (id) {
    completedSet[id] = true;
  });

  const existing = sheet.getDataRange().getValues();
  const keptRows = [];
  for (let i = 1; i < existing.length; i++) {
    if (existing[i][0] !== profileKey) {
      keptRows.push(existing[i]);
    }
  }

  const newRows = lessonCatalog.map(function (les) {
    return [
      profileKey,
      les.id,
      les.code,
      les.titleZh,
      completedSet[les.id] ? '已完成' : '未完成',
      now,
    ];
  });

  const allRows = keptRows.concat(newRows);
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).clearContent();
  }
  if (allRows.length > 0) {
    sheet.getRange(2, 1, allRows.length, 6).setValues(allRows);
  }
}

function syncNotesSheet_(ss, profileKey, savedNotes) {
  const sheet = ss.getSheetByName('SavedNotes');
  if (!sheet || !Array.isArray(savedNotes)) return;

  const existing = sheet.getDataRange().getValues();
  const keptRows = [];
  for (let i = 1; i < existing.length; i++) {
    if (existing[i][0] !== profileKey) {
      keptRows.push(existing[i]);
    }
  }

  const noteRows = savedNotes.map(function (n) {
    return [
      profileKey,
      n.id || '',
      n.createdAt || '',
      n.contextLabel || '',
      n.question || '',
      n.answer || '',
    ];
  });

  const allRows = keptRows.concat(noteRows);
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).clearContent();
  }
  if (allRows.length > 0) {
    sheet.getRange(2, 1, allRows.length, 6).setValues(allRows);
  }
}

function appendActivityEvents_(ss, profileKey, events, now) {
  const sheet = ss.getSheetByName('ActivityLog');
  if (!sheet || !Array.isArray(events) || events.length === 0) return;

  const lastRow = sheet.getLastRow();
  const existingIds = {};
  if (lastRow > 1) {
    const startRow = Math.max(2, lastRow - 499);
    const idValues = sheet.getRange(startRow, 1, lastRow - startRow + 1, 1).getValues();
    idValues.forEach(function (r) {
      if (r[0]) existingIds[String(r[0])] = true;
    });
  }

  const toAppend = [];
  events.forEach(function (ev) {
    if (!ev || !ev.id || existingIds[String(ev.id)]) return;
    existingIds[String(ev.id)] = true;
    toAppend.push([
      String(ev.id),
      String(ev.timestamp || now),
      profileKey,
      String(ev.type || 'activity'),
      String(ev.detail || ''),
      String(ev.device || 'Web'),
      Number(ev.completionPct || 0),
      now,
    ]);
  });

  if (toAppend.length > 0) {
    sheet.getRange(lastRow + 1, 1, toAppend.length, 8).setValues(toAppend);
  }
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const expectedToken = getProp_('SYNC_TOKEN');
    if (expectedToken && params.token && params.token !== expectedToken) {
      return jsonOutput_({ ok: false, error: 'Unauthorized: invalid SYNC_TOKEN' });
    }
    if (params.action === 'ping') {
      if (expectedToken && params.token !== expectedToken) {
        return jsonOutput_({ ok: false, error: 'Unauthorized: invalid SYNC_TOKEN' });
      }
      const folder = getTargetFolder_();
      const ss = getOrCreateSpreadsheet_();
      getOrCreateSyncSubfolder_();
      return jsonOutput_({
        ok: true,
        service: 'Accademia CFO Italia Real-Time Drive Sync',
        folderName: folder.getName(),
        sheetUrl: ss.getUrl(),
        timestamp: new Date().toISOString(),
      });
    }
    return jsonOutput_({
      ok: true,
      service: 'Accademia CFO Italia GAS Bridge',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return jsonOutput_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  let lock = null;
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const req = JSON.parse(raw);
    const expectedToken = getProp_('SYNC_TOKEN');
    if (expectedToken && req.token !== expectedToken) {
      return jsonOutput_({ ok: false, error: 'Unauthorized: invalid SYNC_TOKEN' });
    }

    if (req.action === 'sync_push') {
      lock = LockService.getScriptLock();
      if (!lock.tryLock(15000)) {
        return jsonOutput_({ ok: false, error: '同步并发锁定繁忙，请稍候自动重试' });
      }
      const ss = getOrCreateSpreadsheet_();
      const userSheet = ss.getSheetByName('UserState');
      const profileKey = String(req.profileKey || 'italia-cfo-default');
      const stateObj = req.state || {};
      const summary = req.summary || {};
      const now = new Date().toISOString();

      const completedCount = Array.isArray(stateObj.completedLessonIds)
        ? stateObj.completedLessonIds.length
        : Number(summary.completedCount || 0);
      const totalLessons = Math.max(1, Number(summary.totalLessons || 19));
      const completionPct =
        summary.completionPct !== undefined
          ? Number(summary.completionPct)
          : Math.round((completedCount / totalLessons) * 100);
      const quizCount =
        stateObj.quizAnswers && typeof stateObj.quizAnswers === 'object'
          ? Object.keys(stateObj.quizAnswers).length
          : 0;
      const closeTaskCount = Array.isArray(stateObj.checkedCloseTasks)
        ? stateObj.checkedCloseTasks.length
        : 0;
      const notesCount = Array.isArray(stateObj.savedNotes) ? stateObj.savedNotes.length : 0;

      const rows = userSheet.getDataRange().getValues();
      let rowIndex = -1;
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][1] === profileKey) {
          rowIndex = i + 1;
          break;
        }
      }

      const serialized = JSON.stringify(stateObj);
      const rowValues = [
        now,
        profileKey,
        completionPct,
        completedCount,
        quizCount,
        closeTaskCount,
        notesCount,
        serialized,
      ];
      if (rowIndex > 0) {
        userSheet.getRange(rowIndex, 1, 1, 8).setValues([rowValues]);
      } else {
        userSheet.appendRow(rowValues);
      }

      appendActivityEvents_(ss, profileKey, req.events, now);
      syncLessonSheet_(ss, profileKey, stateObj.completedLessonIds, req.lessonCatalog, now);
      syncNotesSheet_(ss, profileKey, stateObj.savedNotes);

      const subfolder = getOrCreateSyncSubfolder_();
      const snapshotPayload = {
        profileKey: profileKey,
        syncedAt: now,
        summary: {
          completionPct: completionPct,
          completedCount: completedCount,
          quizCount: quizCount,
          closeTaskCount: closeTaskCount,
          notesCount: notesCount,
        },
        state: stateObj,
      };
      upsertDriveFile_(
        subfolder,
        'linda_progress_latest.json',
        JSON.stringify(snapshotPayload, null, 2),
        MimeType.PLAIN_TEXT
      );

      return jsonOutput_({ ok: true, updatedAt: now });
    }

    if (req.action === 'sync_pull') {
      const ss = getOrCreateSpreadsheet_();
      const userSheet = ss.getSheetByName('UserState');
      const profileKey = String(req.profileKey || 'italia-cfo-default');
      const rows = userSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][1] === profileKey) {
          const jsonText = rows[i][7] || rows[i][2] || '{}';
          return jsonOutput_({
            ok: true,
            updatedAt: rows[i][0],
            state: JSON.parse(String(jsonText)),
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
        const reason =
          (json.promptFeedback && json.promptFeedback.blockReason) ||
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
  } finally {
    if (lock) {
      try {
        lock.releaseLock();
      } catch (_e) {
        // Ignore
      }
    }
  }
}
