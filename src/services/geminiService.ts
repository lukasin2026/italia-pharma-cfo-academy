import type { GeminiMessage, GeminiSettings } from '../types/finance';

export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export const GEMINI_MODEL_OPTIONS = [
  {
    id: 'gemini-4-hydrogen',
    label: 'gemini-4-hydrogen（默认推荐）',
  },
  {
    id: 'gemini-3.8-flash',
    label: 'gemini-3.8-flash（稳定主力）',
  },
  {
    id: 'gemini-3.5-flash-lite',
    label: 'gemini-3.5-flash-lite（极速轻量备用）',
  },
];

export function resolveModelId(settings: GeminiSettings): string {
  const custom = (settings.customModel || '').trim().replace(/^models\//, '');
  if (custom) return custom;
  const preset = (settings.model || '').trim().replace(/^models\//, '');
  if (preset && preset !== 'custom' && !preset.startsWith('gemini-2.5')) {
    return preset;
  }
  return DEFAULT_GEMINI_MODEL;
}

export function buildTutorSystemPrompt(
  contextLabel: string,
  contextDetail: string,
  answerLang: GeminiSettings['answerLang']
): string {
  const langRule =
    answerLang === 'it'
      ? 'Rispondi principalmente in italiano professionale contabile/fiscale con breve sintesi o traduzione dei concetti chiave in cinese.'
      : answerLang === 'zh'
        ? '请以简明专业中文作答，必要时在括号内保留关键意大利语法定科目名称与法条缩写。'
        : '请采用“中文主讲 + 意大利语核心专业术语/法条/科目精注”的双语方式作答，必要时附一段可直接发给意大利 Commercialista 或审计师的简短意语例句。';

  return [
    '你是一位精通中意双语的资深意大利执业注册会计师（Dottore Commercialista & Revisore Legale）暨跨国药企财务总监导师。',
    '【学员背景档案（始终牢记，无需重复背诵）】：',
    '- 角色：中资医药企业意大利商业化分销型 S.r.l. 子公司财经负责人。',
    '- 核心产品：依诺肝素钠制剂（Enoxaparina，单品；主要市场竞品含赛诺菲、Rovi、Italfarmaco 等）。',
    '- 渠道战略：当前全速推进从公立医院招标 DD/DPC 向药房零售（Classe A Convenzionata 经 Grossisti 批发商及商业渠道）与私立医院拓展。',
    '- 系统架构：SAP S/4HANA 平行分类账已定型为 0L（Leading Ledger = 意大利 OIC 本地法定账）+ Z1（Non-Leading = 集团 IFRS 账）；2027 年处于 SAP（深圳总部记账）与外部意大利会计师事务所双轨并行、由总部每月对账阶段，之后逐步全面收回总部做账。',
    '【当前页面学习上下文】：',
    `模块/页面：${contextLabel}`,
    `上下文要点：${contextDetail}`,
    '【回答准则】：',
    `1. ${langRule}`,
    '2. 明确指出涉及的 Bilancio CEE 法定科目编号（如 A.1, B.6, B.11, B.7, B.8, C.II.5-bis, B.4, D.14 等）及 SAP 0L vs 税法(TUIR/IVA) vs Z1(IFRS) 差异。',
    '3. 若涉及法规数字、时间点或豁免条件（如 Split Payment、Payback、ROL、Visto di conformità），若法律存在时效性或地方口径差异，请提醒学员与当地 Commercialista 核对最新年度 Legge di Bilancio 或 AdE Circolare。',
    '4. 输出格式清晰，优先使用短小精悍的段落、分点列表或标准会计分录格式，方便手机端和电脑端快速阅读。',
  ].join('\n');
}

export function buildExternalGeminiPrompt(
  contextLabel: string,
  contextDetail: string,
  userQuestion: string
): string {
  return [
    '【角色与背景】',
    '请作为精通中意双语的意大利 Dottore Commercialista 及药企 CFO 顾问回答我的问题。',
    '背景：我是中资意大利医药商业化 S.r.l.（核心单品依诺肝素制剂）财经负责人；正推进 DPC 转药房零售（Grossisti/Convenzionata）；SAP 平行分类账为 0L(意大利 OIC) + Z1(集团 IFRS)，2027 年与外部事务所双轨并行对账。',
    '',
    `【当前所在学习模块】${contextLabel}`,
    `【模块关键上下文】${contextDetail}`,
    '',
    `【我的具体问题】${userQuestion || '请结合以上背景与当前模块，为我梳理最核心的实操注意事项与合规风险点。'}`,
    '',
    '请以中意双语专业术语解答，明确写出 Bilancio CEE 报表科目映射、0L/税法/Z1 差异及需向外部会计师确认的问题。',
  ].join('\n');
}

function mapGeminiHttpError(status: number, rawMessage: string): string {
  const msg = rawMessage || '';
  if (status === 400 && /API_KEY_INVALID|API key not valid/i.test(msg)) {
    return 'API Key 无效，请检查是否完整复制了 Google AI Studio 的密钥（不含多余空格）。';
  }
  if (status === 401 || status === 403) {
    return `权限或地区限制 (HTTP ${status})：${msg}。提示：若在意大利/EEA 地区使用且账号受限，可检查 AI Studio 项目设置或使用“免 Key 一键跳转 Gemini 网页版”。`;
  }
  if (status === 404) {
    return `所选模型当前不可用 (${msg})。请在“设置”中切换回 gemini-4-hydrogen 或输入其它有效模型 ID。`;
  }
  if (status === 429) {
    return '触发了免费额度频率上限 (HTTP 429)。请稍等 30 秒再试，或切换至 gemini-3.5-flash-lite。';
  }
  return `调用 Gemini 失败 (HTTP ${status})：${msg || '请检查网络连接或稍后再试。'}`;
}

export async function askGemini(
  settings: GeminiSettings,
  systemPrompt: string,
  history: GeminiMessage[],
  userMessage: string
): Promise<string> {
  const model = resolveModelId(settings);

  if (settings.mode === 'gas') {
    if (!settings.gasUrl.trim()) {
      throw new Error('当前处于 GAS 代理模式，请先在设置中填写 Google Apps Script Web App URL。');
    }
    const res = await fetch(settings.gasUrl.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'ask_gemini',
        token: settings.gasToken.trim(),
        model,
        systemPrompt,
        history: history.slice(-10).map((m) => ({ role: m.role, text: m.text })),
        message: userMessage,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; answer?: string; error?: string; status?: number };
    if (!res.ok || !data.ok) {
      throw new Error(
        data.status
          ? mapGeminiHttpError(data.status, data.error || '')
          : data.error || 'GAS 代理请求失败'
      );
    }
    return data.answer || '（Gemini 未返回有效内容）';
  }

  const key = settings.apiKey.trim();
  if (!key) {
    throw new Error('尚未填入 Gemini API Key。请点击右上角“设置”输入 Key，或直接使用“免 Key 跳转 Gemini 网页版”。');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(key)}`;

  const contents = [
    ...history.slice(-10).map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ];

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 2048,
      },
    }),
  });

  const payload = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    error?: { message?: string; status?: string };
  };

  if (!response.ok) {
    throw new Error(mapGeminiHttpError(response.status, payload.error?.message || ''));
  }

  const text = (payload.candidates?.[0]?.content?.parts || [])
    .map((part) => part.text || '')
    .join('\n')
    .trim();

  if (!text) {
    throw new Error('Gemini 返回了空内容，请尝试换一种问法。');
  }
  return text;
}

export async function testGeminiConnection(settings: GeminiSettings): Promise<string> {
  const reply = await askGemini(
    settings,
    'You are a helpful test assistant. Reply with one brief bilingual confirmation line in Chinese and Italian.',
    [],
    '请回复“连接成功 / Connessione riuscita”并确认你已就绪。'
  );
  return reply;
}
