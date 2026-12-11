import type { GeminiSettings, UserState } from '../types/finance';

const STORAGE_KEY = 'accademia_cfo_italia_state_v1';

const ALLOWED_PRESET_MODELS = new Set([
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
]);

export const DEFAULT_GEMINI_SETTINGS: GeminiSettings = {
  mode: 'direct',
  apiKey: '',
  model: 'gemini-4-hydrogen',
  customModel: '',
  thinkingLevel: 'LOW',
  answerLang: 'bilingual',
  gasUrl: '',
  gasToken: '',
  profileKey: 'italia-cfo-default',
};

export const DEFAULT_USER_STATE: UserState = {
  completedLessonIds: [],
  quizAnswers: {},
  checkedCloseTasks: [],
  solvedAnomalies: {},
  savedNotes: [],
  chatHistory: [],
  theme: 'light',
  languageMode: 'bilingual',
  geminiSettings: DEFAULT_GEMINI_SETTINGS,
};

export function loadUserState(): UserState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const mergedGemini: GeminiSettings = {
      ...DEFAULT_GEMINI_SETTINGS,
      ...(parsed.geminiSettings || {}),
    };
    if (!ALLOWED_PRESET_MODELS.has(mergedGemini.model)) {
      mergedGemini.model = 'gemini-4-hydrogen';
    }
    if (
      mergedGemini.thinkingLevel !== 'LOW' &&
      mergedGemini.thinkingLevel !== 'MEDIUM' &&
      mergedGemini.thinkingLevel !== 'HIGH'
    ) {
      mergedGemini.thinkingLevel = 'LOW';
    }
    return {
      ...DEFAULT_USER_STATE,
      ...parsed,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      checkedCloseTasks: Array.isArray(parsed.checkedCloseTasks) ? parsed.checkedCloseTasks : [],
      solvedAnomalies:
        parsed.solvedAnomalies && typeof parsed.solvedAnomalies === 'object' ? parsed.solvedAnomalies : {},
      savedNotes: Array.isArray(parsed.savedNotes) ? parsed.savedNotes : [],
      chatHistory: Array.isArray(parsed.chatHistory) ? parsed.chatHistory.slice(-40) : [],
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      languageMode:
        parsed.languageMode === 'zh' || parsed.languageMode === 'it' ? parsed.languageMode : 'bilingual',
      geminiSettings: mergedGemini,
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

export function saveUserState(state: UserState): void {
  try {
    const trimmed: UserState = {
      ...state,
      chatHistory: state.chatHistory.slice(-40),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function exportSafeBackupJson(state: UserState): string {
  // Intentionally strip API key & GAS secret token from exported backup files
  const safePayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    completedLessonIds: state.completedLessonIds,
    quizAnswers: state.quizAnswers,
    checkedCloseTasks: state.checkedCloseTasks,
    solvedAnomalies: state.solvedAnomalies,
    savedNotes: state.savedNotes,
    languageMode: state.languageMode,
    theme: state.theme,
  };
  return JSON.stringify(safePayload, null, 2);
}

export function mergeImportedBackup(current: UserState, rawJson: string): UserState {
  const parsed = JSON.parse(rawJson) as Partial<UserState>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('JSON 格式无效');
  }
  return {
    ...current,
    completedLessonIds: Array.isArray(parsed.completedLessonIds)
      ? parsed.completedLessonIds
      : current.completedLessonIds,
    quizAnswers:
      parsed.quizAnswers && typeof parsed.quizAnswers === 'object'
        ? parsed.quizAnswers
        : current.quizAnswers,
    checkedCloseTasks: Array.isArray(parsed.checkedCloseTasks)
      ? parsed.checkedCloseTasks
      : current.checkedCloseTasks,
    solvedAnomalies:
      parsed.solvedAnomalies && typeof parsed.solvedAnomalies === 'object'
        ? parsed.solvedAnomalies
        : current.solvedAnomalies,
    savedNotes: Array.isArray(parsed.savedNotes) ? parsed.savedNotes : current.savedNotes,
  };
}

export async function syncPushToGas(state: UserState): Promise<string> {
  const { gasUrl, gasToken, profileKey } = state.geminiSettings;
  if (!gasUrl.trim()) {
    throw new Error('请先在设置中填写 Google Apps Script Web App URL');
  }

  // Never send personal browser apiKey in sync payload
  const syncState = {
    completedLessonIds: state.completedLessonIds,
    quizAnswers: state.quizAnswers,
    checkedCloseTasks: state.checkedCloseTasks,
    solvedAnomalies: state.solvedAnomalies,
    savedNotes: state.savedNotes,
    languageMode: state.languageMode,
    theme: state.theme,
  };

  const res = await fetch(gasUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: 'sync_push',
      token: gasToken.trim(),
      profileKey: profileKey.trim() || 'italia-cfo-default',
      state: syncState,
    }),
  });

  const data = (await res.json()) as { ok?: boolean; error?: string; updatedAt?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `云同步上传失败 (HTTP ${res.status})`);
  }
  return data.updatedAt || new Date().toISOString();
}

export async function syncPullFromGas(current: UserState): Promise<UserState> {
  const { gasUrl, gasToken, profileKey } = current.geminiSettings;
  if (!gasUrl.trim()) {
    throw new Error('请先在设置中填写 Google Apps Script Web App URL');
  }

  const res = await fetch(gasUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: 'sync_pull',
      token: gasToken.trim(),
      profileKey: profileKey.trim() || 'italia-cfo-default',
    }),
  });

  const data = (await res.json()) as {
    ok?: boolean;
    error?: string;
    updatedAt?: string;
    state?: Partial<UserState> | null;
  };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `云同步拉取失败 (HTTP ${res.status})`);
  }
  if (!data.state) {
    throw new Error('云端暂未发现该 ProfileKey 的同步记录，请先点击“上传同步”。');
  }

  return {
    ...current,
    completedLessonIds: Array.isArray(data.state.completedLessonIds)
      ? data.state.completedLessonIds
      : current.completedLessonIds,
    quizAnswers:
      data.state.quizAnswers && typeof data.state.quizAnswers === 'object'
        ? data.state.quizAnswers
        : current.quizAnswers,
    checkedCloseTasks: Array.isArray(data.state.checkedCloseTasks)
      ? data.state.checkedCloseTasks
      : current.checkedCloseTasks,
    solvedAnomalies:
      data.state.solvedAnomalies && typeof data.state.solvedAnomalies === 'object'
        ? data.state.solvedAnomalies
        : current.solvedAnomalies,
    savedNotes: Array.isArray(data.state.savedNotes) ? data.state.savedNotes : current.savedNotes,
    lastSyncedAt: data.updatedAt || new Date().toISOString(),
  };
}
