import type {
  GeminiSettings,
  LearningActivityEvent,
  UserState,
} from '../types/finance';
import { mergeUserStates } from './storageService';

export interface LessonCatalogItem {
  id: string;
  code: string;
  titleZh: string;
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Utf8(b64: string): string {
  const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const binary = atob(normalized + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

async function parseGasJson<T>(res: Response): Promise<T> {
  const raw = await res.text();
  const trimmed = raw.trim();
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
    throw new Error(
      'Google Apps Script 未返回 JSON（请确认部署权限已设为“谁有访问权限：所有人 / Anyone”，且 URL 为 /exec 结尾）。'
    );
  }
  return JSON.parse(trimmed) as T;
}

export function detectDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Web';
  const ua = navigator.userAgent || '';
  const isMobile = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  const prefix = isMobile ? 'Mobile' : 'Desktop';
  if (/iPhone|iPad|iPod/i.test(ua)) return `${prefix} · iOS`;
  if (/Android/i.test(ua)) return `${prefix} · Android`;
  if (/Mac OS X|Macintosh/i.test(ua)) return `${prefix} · macOS`;
  if (/Windows/i.test(ua)) return `${prefix} · Windows`;
  if (/Linux/i.test(ua)) return `${prefix} · Linux`;
  return prefix;
}

export function applyPairingHashIfPresent(
  currentSettings: GeminiSettings
): { updated: boolean; settings: GeminiSettings } {
  if (typeof window === 'undefined') {
    return { updated: false, settings: currentSettings };
  }
  const hash = window.location.hash || '';
  if (!hash.startsWith('#setup=')) {
    return { updated: false, settings: currentSettings };
  }
  try {
    const encoded = hash.slice('#setup='.length).trim();
    if (!encoded) return { updated: false, settings: currentSettings };
    const decoded = JSON.parse(fromBase64Utf8(encoded)) as {
      gasUrl?: string;
      gasToken?: string;
      profileKey?: string;
      autoSyncEnabled?: boolean;
    };
    const nextUrl = typeof decoded.gasUrl === 'string' ? decoded.gasUrl.trim() : '';
    if (!nextUrl.startsWith('https://script.google.com/')) {
      return { updated: false, settings: currentSettings };
    }
    const nextSettings: GeminiSettings = {
      ...currentSettings,
      gasUrl: nextUrl,
      gasToken:
        typeof decoded.gasToken === 'string' ? decoded.gasToken.trim() : currentSettings.gasToken,
      profileKey:
        typeof decoded.profileKey === 'string' && decoded.profileKey.trim()
          ? decoded.profileKey.trim()
          : currentSettings.profileKey,
      autoSyncEnabled:
        typeof decoded.autoSyncEnabled === 'boolean' ? decoded.autoSyncEnabled : true,
    };
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    return { updated: true, settings: nextSettings };
  } catch {
    return { updated: false, settings: currentSettings };
  }
}

export function buildPairingLink(settings: GeminiSettings): string {
  const url = settings.gasUrl.trim();
  if (!url) {
    throw new Error('请先填写 GAS Web App URL 再生成跨端配对链接');
  }
  const payload = {
    gasUrl: url,
    gasToken: settings.gasToken.trim(),
    profileKey: settings.profileKey.trim() || 'italia-cfo-default',
    autoSyncEnabled: true,
  };
  const encoded = toBase64Utf8(JSON.stringify(payload));
  const base =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://lukasin2026.github.io/italia-pharma-cfo-academy/';
  return `${base}#setup=${encoded}`;
}

export async function pingDriveSync(settings: GeminiSettings): Promise<{
  ok: boolean;
  folderName?: string;
  sheetUrl?: string;
  timestamp?: string;
}> {
  const gasUrl = settings.gasUrl.trim();
  if (!gasUrl) {
    throw new Error('请先填写 Google Apps Script Web App URL');
  }
  const sep = gasUrl.includes('?') ? '&' : '?';
  const pingUrl = `${gasUrl}${sep}action=ping&token=${encodeURIComponent(settings.gasToken.trim())}`;
  const res = await fetch(pingUrl, {
    method: 'GET',
    redirect: 'follow',
  });
  const data = await parseGasJson<{
    ok?: boolean;
    error?: string;
    folderName?: string;
    sheetUrl?: string;
    timestamp?: string;
  }>(res);
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `连接测试失败 (HTTP ${res.status})`);
  }
  return {
    ok: true,
    folderName: data.folderName,
    sheetUrl: data.sheetUrl,
    timestamp: data.timestamp,
  };
}

export async function pullFromDrive(
  current: UserState
): Promise<{ state: Partial<UserState> | null; updatedAt?: string }> {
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

  const data = await parseGasJson<{
    ok?: boolean;
    error?: string;
    updatedAt?: string;
    state?: Partial<UserState> | null;
  }>(res);

  if (!res.ok || !data.ok) {
    throw new Error(data.error || `云盘拉取失败 (HTTP ${res.status})`);
  }

  return {
    state: data.state ?? null,
    updatedAt: data.updatedAt,
  };
}

export async function pushToDrive(
  state: UserState,
  newEvents: LearningActivityEvent[],
  lessonCatalog: LessonCatalogItem[],
  options?: { keepalive?: boolean }
): Promise<string> {
  const { gasUrl, gasToken, profileKey } = state.geminiSettings;
  if (!gasUrl.trim()) {
    throw new Error('请先在设置中填写 Google Apps Script Web App URL');
  }

  const totalLessons = Math.max(1, lessonCatalog.length);
  const completionPct = Math.round((state.completedLessonIds.length / totalLessons) * 100);

  // Never include local personal apiKey, gasToken, or authPin inside synced cloud JSON
  const safeSyncState = {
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
    keepalive: Boolean(options?.keepalive),
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: 'sync_push',
      token: gasToken.trim(),
      profileKey: profileKey.trim() || 'italia-cfo-default',
      state: safeSyncState,
      events: newEvents,
      lessonCatalog,
      summary: {
        completionPct,
        completedCount: state.completedLessonIds.length,
        totalLessons: lessonCatalog.length,
        quizCount: Object.keys(state.quizAnswers).length,
        closeTaskCount: state.checkedCloseTasks.length,
        notesCount: state.savedNotes.length,
      },
    }),
  });

  const data = await parseGasJson<{ ok?: boolean; error?: string; updatedAt?: string }>(res);
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `云盘实时同步失败 (HTTP ${res.status})`);
  }
  return data.updatedAt || new Date().toISOString();
}

export async function triggerLoginSync(
  current: UserState,
  loginEvent: LearningActivityEvent,
  lessonCatalog: LessonCatalogItem[]
): Promise<{ mergedState: UserState; updatedAt: string; pulledRemote: boolean }> {
  const pulled = await pullFromDrive(current);
  const pulledRemote = Boolean(pulled.state);
  const baseMerged = pulled.state
    ? mergeUserStates(current, pulled.state, pulled.updatedAt)
    : { ...current };

  const totalLessons = Math.max(1, lessonCatalog.length);
  const updatedEvent: LearningActivityEvent = {
    ...loginEvent,
    completionPct: Math.round((baseMerged.completedLessonIds.length / totalLessons) * 100),
  };

  const existingLog = baseMerged.activityLog || [];
  const mergedActivity = [
    updatedEvent,
    ...existingLog.filter((item) => item.id !== updatedEvent.id),
  ].slice(0, 100);

  const stateToPush: UserState = {
    ...baseMerged,
    activityLog: mergedActivity,
    updatedAt: updatedEvent.timestamp,
  };

  const updatedAt = await pushToDrive(stateToPush, [updatedEvent], lessonCatalog);
  return {
    mergedState: {
      ...stateToPush,
      lastSyncedAt: updatedAt,
    },
    updatedAt,
    pulledRemote,
  };
}
