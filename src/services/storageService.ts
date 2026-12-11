import type { GeminiSettings, LearningActivityEvent, SavedNote, UserState } from '../types/finance';

const STORAGE_KEY = 'accademia_cfo_italia_state_v1';
const AUTH_SESSION_KEY = 'accademia_cfo_auth_session_v1';
const AUTH_TRUST_KEY = 'accademia_cfo_auth_trust_v1';

export const DEFAULT_AUTH_PIN = '6782';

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
  autoSyncEnabled: true,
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
  authPin: DEFAULT_AUTH_PIN,
  activityLog: [],
  updatedAt: '',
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
    if (mergedGemini.autoSyncEnabled === undefined) {
      mergedGemini.autoSyncEnabled = true;
    }

    const normalizedPin =
      typeof parsed.authPin === 'string' && parsed.authPin.trim().length >= 4
        ? parsed.authPin.trim()
        : DEFAULT_AUTH_PIN;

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
      authPin: normalizedPin,
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog.slice(0, 100) : [],
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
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
      activityLog: Array.isArray(state.activityLog) ? state.activityLog.slice(0, 100) : [],
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function isSessionUnlocked(): boolean {
  try {
    if (window.sessionStorage.getItem(AUTH_SESSION_KEY) === '1') {
      return true;
    }
    const trustRaw = window.localStorage.getItem(AUTH_TRUST_KEY);
    if (trustRaw) {
      const expiresAt = Number(trustRaw);
      if (Number.isFinite(expiresAt) && expiresAt > Date.now()) {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, '1');
        return true;
      }
      window.localStorage.removeItem(AUTH_TRUST_KEY);
    }
  } catch {
    return false;
  }
  return false;
}

export function unlockSession(rememberSevenDays: boolean): void {
  try {
    window.sessionStorage.setItem(AUTH_SESSION_KEY, '1');
    if (rememberSevenDays) {
      const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
      window.localStorage.setItem(AUTH_TRUST_KEY, String(expiresAt));
    } else {
      window.localStorage.removeItem(AUTH_TRUST_KEY);
    }
  } catch {
    // Ignore storage errors cleanly
  }
}

export function lockSession(): void {
  try {
    window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    window.localStorage.removeItem(AUTH_TRUST_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
}

export function verifyAuthPin(input: string, savedPin?: string): boolean {
  const expected = (savedPin || DEFAULT_AUTH_PIN).trim() || DEFAULT_AUTH_PIN;
  return input.trim() === expected;
}

export function mergeUserStates(
  local: UserState,
  remote: Partial<UserState>,
  remoteUpdatedAt?: string
): UserState {
  const effectiveRemoteTs = remoteUpdatedAt || remote.updatedAt || '';
  const localTs = local.updatedAt || '';
  const localIsNewer = Boolean(localTs && effectiveRemoteTs && localTs > effectiveRemoteTs);
  const localHasNoEdits =
    !localTs &&
    local.completedLessonIds.length === 0 &&
    Object.keys(local.quizAnswers).length === 0 &&
    local.checkedCloseTasks.length === 0 &&
    Object.keys(local.solvedAnomalies).length === 0 &&
    local.savedNotes.length === 0;

  const remoteCompleted = Array.isArray(remote.completedLessonIds) ? remote.completedLessonIds : [];
  const remoteCloseTasks = Array.isArray(remote.checkedCloseTasks) ? remote.checkedCloseTasks : [];
  const remoteQuiz =
    remote.quizAnswers && typeof remote.quizAnswers === 'object' ? remote.quizAnswers : {};
  const remoteAnomalies =
    remote.solvedAnomalies && typeof remote.solvedAnomalies === 'object' ? remote.solvedAnomalies : {};
  const remoteNotes = Array.isArray(remote.savedNotes) ? remote.savedNotes : [];
  const remoteActivity = Array.isArray(remote.activityLog) ? remote.activityLog : [];

  const mergedCompleted = localHasNoEdits
    ? remoteCompleted
    : Array.from(new Set([...remoteCompleted, ...local.completedLessonIds]));

  const mergedCloseTasks = localHasNoEdits
    ? remoteCloseTasks
    : Array.from(new Set([...remoteCloseTasks, ...local.checkedCloseTasks]));

  const mergedQuiz = localIsNewer
    ? { ...remoteQuiz, ...local.quizAnswers }
    : { ...local.quizAnswers, ...remoteQuiz };

  const mergedAnomalies = localIsNewer
    ? { ...remoteAnomalies, ...local.solvedAnomalies }
    : { ...local.solvedAnomalies, ...remoteAnomalies };

  const noteMap = new Map<string, SavedNote>();
  [...remoteNotes, ...local.savedNotes].forEach((n) => {
    if (n && n.id && !noteMap.has(n.id)) {
      noteMap.set(n.id, n);
    }
  });
  const mergedNotes = Array.from(noteMap.values()).sort((a, b) =>
    String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
  );

  const eventMap = new Map<string, LearningActivityEvent>();
  [...(local.activityLog || []), ...remoteActivity].forEach((ev) => {
    if (ev && ev.id && !eventMap.has(ev.id)) {
      eventMap.set(ev.id, ev);
    }
  });
  const mergedActivity = Array.from(eventMap.values())
    .sort((a, b) => String(b.timestamp || '').localeCompare(String(a.timestamp || '')))
    .slice(0, 100);

  const resolvedPin =
    local.authPin && local.authPin !== DEFAULT_AUTH_PIN
      ? local.authPin
      : typeof remote.authPin === 'string' && remote.authPin.trim().length >= 4
        ? remote.authPin.trim()
        : local.authPin || DEFAULT_AUTH_PIN;

  const resolvedTheme =
    localHasNoEdits && (remote.theme === 'dark' || remote.theme === 'light')
      ? remote.theme
      : local.theme;
  const resolvedLang =
    localHasNoEdits &&
    (remote.languageMode === 'zh' ||
      remote.languageMode === 'it' ||
      remote.languageMode === 'bilingual')
      ? remote.languageMode
      : local.languageMode;

  const syncTimestamp = effectiveRemoteTs || new Date().toISOString();

  return {
    ...local,
    completedLessonIds: mergedCompleted,
    quizAnswers: mergedQuiz,
    checkedCloseTasks: mergedCloseTasks,
    solvedAnomalies: mergedAnomalies,
    savedNotes: mergedNotes,
    theme: resolvedTheme,
    languageMode: resolvedLang,
    authPin: resolvedPin,
    activityLog: mergedActivity,
    updatedAt: localTs > syncTimestamp ? localTs : syncTimestamp,
    lastSyncedAt: syncTimestamp,
  };
}

export function exportSafeBackupJson(state: UserState): string {
  // Intentionally strip API key, GAS secret token, and login PIN from exported backup files
  const safePayload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    completedLessonIds: state.completedLessonIds,
    quizAnswers: state.quizAnswers,
    checkedCloseTasks: state.checkedCloseTasks,
    solvedAnomalies: state.solvedAnomalies,
    savedNotes: state.savedNotes,
    activityLog: (state.activityLog || []).slice(0, 50),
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
    updatedAt: new Date().toISOString(),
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
    activityLog: (state.activityLog || []).slice(0, 100),
    languageMode: state.languageMode,
    theme: state.theme,
    updatedAt: state.updatedAt || new Date().toISOString(),
  };

  const res = await fetch(gasUrl.trim(), {
    method: 'POST',
    redirect: 'follow',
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
    redirect: 'follow',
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
    throw new Error('云端暂未发现该 ProfileKey 的同步记录，请先点击“上传到云盘”。');
  }

  return mergeUserStates(current, data.state, data.updatedAt);
}
