import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { CurriculumView } from './components/CurriculumView';
import { GeminiTutorDrawer } from './components/GeminiTutorDrawer';
import type { PendingTutorPrompt } from './components/GeminiTutorDrawer';
import { LoginGate } from './components/LoginGate';
import { OverviewDashboard } from './components/OverviewDashboard';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { SettingsModal } from './components/SettingsModal';
import type { SettingsTab } from './components/SettingsModal';
import { WorkbenchView } from './components/WorkbenchView';
import { BUSINESS_SCENARIOS } from './data/businessScenarios';
import { CURRICULUM_MODULES } from './data/curriculumModules';
import { CLOSE_CHECKLIST_TASKS, ANOMALY_CASES } from './data/monthlyCloseData';
import {
  applyPairingHashIfPresent,
  detectDeviceLabel,
  pullFromDrive,
  pushToDrive,
  triggerLoginSync,
} from './services/driveSyncService';
import type { LessonCatalogItem } from './services/driveSyncService';
import {
  isSessionUnlocked,
  loadUserState,
  lockSession,
  mergeUserStates,
  saveUserState,
  unlockSession,
  verifyAuthPin,
} from './services/storageService';
import type {
  GeminiMessage,
  GeminiSettings,
  LanguageMode,
  LearningActivityEvent,
  LearningEventType,
  NavTab,
  SyncRuntimeStatus,
  UserState,
  WorkbenchTab,
} from './types/finance';

const LESSON_CATALOG: LessonCatalogItem[] = CURRICULUM_MODULES.flatMap((mod) =>
  mod.lessons.map((les) => ({
    id: les.id,
    code: les.code,
    titleZh: les.title.zh,
  }))
);

const TOTAL_LESSONS = Math.max(1, LESSON_CATALOG.length);

function computeCompletionPct(completedIds: string[]): number {
  return Math.round((completedIds.length / TOTAL_LESSONS) * 100);
}

function makeActivityEvent(
  type: LearningEventType,
  detail: string,
  completedIds: string[]
): LearningActivityEvent {
  return {
    id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    type,
    detail,
    device: detectDeviceLabel(),
    completionPct: computeCompletionPct(completedIds),
  };
}

function buildInitialSyncStatus(state: UserState): SyncRuntimeStatus {
  if (!state.geminiSettings.gasUrl.trim()) {
    return {
      code: 'unconfigured',
      message: '本地已追踪 · 绑定云盘同步',
      lastSyncedAt: state.lastSyncedAt,
      pendingCount: 0,
    };
  }
  if (state.lastSyncedAt) {
    const hhmm = new Date(state.lastSyncedAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    return {
      code: 'synced',
      message: `云盘已同步 ${hhmm}`,
      lastSyncedAt: state.lastSyncedAt,
      pendingCount: 0,
    };
  }
  return {
    code: 'idle',
    message: '云盘待同步 · 点此同步',
    pendingCount: 0,
  };
}

export function App() {
  const [bootstrap] = useState(() => {
    const loaded = loadUserState();
    const pairing = applyPairingHashIfPresent(loaded.geminiSettings);
    const initialUserState: UserState = pairing.updated
      ? {
          ...loaded,
          geminiSettings: pairing.settings,
          updatedAt: new Date().toISOString(),
        }
      : loaded;
    if (pairing.updated) {
      saveUserState(initialUserState);
    }
    return {
      initialUserState,
      pairingApplied: pairing.updated,
    };
  });

  const [userState, setUserState] = useState<UserState>(bootstrap.initialUserState);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => isSessionUnlocked());
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(CURRICULUM_MODULES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    CURRICULUM_MODULES[0].lessons[0].id
  );
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(BUSINESS_SCENARIOS[0].id);
  const [workbenchSubTab, setWorkbenchSubTab] = useState<WorkbenchTab>('gaap');
  const [tutorOpen, setTutorOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1240 : false
  );
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [settingsInitialTab, setSettingsInitialTab] = useState<SettingsTab>('gemini');
  const [tutorDraft, setTutorDraft] = useState<string>('');
  const [pendingTutorPrompt, setPendingTutorPrompt] = useState<PendingTutorPrompt | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncRuntimeStatus>(() =>
    buildInitialSyncStatus(bootstrap.initialUserState)
  );

  const latestStateRef = useRef<UserState>(bootstrap.initialUserState);
  const pendingEventsRef = useRef<LearningActivityEvent[]>([]);
  const syncTimerRef = useRef<number | null>(null);
  const loginTriggerFiredRef = useRef<boolean>(false);

  // Persist userState, keep ref synchronized, and apply theme attribute
  useEffect(() => {
    latestStateRef.current = userState;
    saveUserState(userState);
    document.documentElement.setAttribute('data-theme', userState.theme);
  }, [userState]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setTutorOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const flushDriveSync = useCallback(async (keepalive = false) => {
    const current = latestStateRef.current;
    if (!current.geminiSettings.gasUrl.trim()) {
      setSyncStatus({
        code: 'unconfigured',
        message: '本地已追踪 · 绑定云盘同步',
        lastSyncedAt: current.lastSyncedAt,
        pendingCount: pendingEventsRef.current.length,
      });
      return;
    }

    const batch = [...pendingEventsRef.current];
    pendingEventsRef.current = [];
    setSyncStatus((prev) => ({
      ...prev,
      code: 'syncing',
      message: '正在同步至云盘...',
      pendingCount: 0,
    }));

    try {
      const updatedAt = await pushToDrive(current, batch, LESSON_CATALOG, { keepalive });
      setUserState((prev) => ({ ...prev, lastSyncedAt: updatedAt }));
      const hhmm = new Date(updatedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setSyncStatus({
        code: 'synced',
        message: `云盘已同步 ${hhmm}`,
        lastSyncedAt: updatedAt,
        pendingCount: 0,
      });
    } catch (err) {
      pendingEventsRef.current = [...batch, ...pendingEventsRef.current].slice(0, 100);
      setSyncStatus({
        code: 'error',
        message: '暂存本地 · 待重连云盘',
        lastSyncedAt: current.lastSyncedAt,
        pendingCount: pendingEventsRef.current.length,
      });
      if (!keepalive) {
        throw err;
      }
    }
  }, []);

  const scheduleRealtimeSync = useCallback(
    (event: LearningActivityEvent) => {
      pendingEventsRef.current = [event, ...pendingEventsRef.current].slice(0, 100);
      const settings = latestStateRef.current.geminiSettings;
      if (!settings.gasUrl.trim()) {
        setSyncStatus({
          code: 'unconfigured',
          message: '本地已追踪 · 绑定云盘同步',
          lastSyncedAt: latestStateRef.current.lastSyncedAt,
          pendingCount: pendingEventsRef.current.length,
        });
        return;
      }
      if (settings.autoSyncEnabled === false) {
        setSyncStatus((prev) => ({
          ...prev,
          code: 'pending',
          message: '自动同步已关闭 · 点此手动上传',
          pendingCount: pendingEventsRef.current.length,
        }));
        return;
      }

      setSyncStatus((prev) => ({
        ...prev,
        code: 'pending',
        message: '待上传 · 正在实时保存...',
        pendingCount: pendingEventsRef.current.length,
      }));

      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(() => {
        syncTimerRef.current = null;
        void flushDriveSync(false).catch(() => undefined);
      }, 1800);
    },
    [flushDriveSync]
  );

  const commitTrackedChange = useCallback(
    (
      updater: (prev: UserState) => UserState,
      eventType: LearningEventType,
      detail: string
    ) => {
      const baseNext = updater(latestStateRef.current);
      const event = makeActivityEvent(eventType, detail, baseNext.completedLessonIds);
      const nextWithEvent: UserState = {
        ...baseNext,
        activityLog: [event, ...(baseNext.activityLog || [])].slice(0, 100),
        updatedAt: event.timestamp,
      };
      latestStateRef.current = nextWithEvent;
      setUserState(nextWithEvent);
      scheduleRealtimeSync(event);
    },
    [scheduleRealtimeSync]
  );

  const fireLoginSyncTrigger = useCallback((reasonDetail: string) => {
    const current = latestStateRef.current;
    const loginEvent = makeActivityEvent('login', reasonDetail, current.completedLessonIds);
    const localWithLogin: UserState = {
      ...current,
      activityLog: [loginEvent, ...(current.activityLog || [])].slice(0, 100),
      updatedAt: loginEvent.timestamp,
    };
    latestStateRef.current = localWithLogin;
    setUserState(localWithLogin);

    const { gasUrl, autoSyncEnabled } = localWithLogin.geminiSettings;
    if (!gasUrl.trim()) {
      setSyncStatus({
        code: 'unconfigured',
        message: '登录已记录 · 绑定云盘同步',
        lastSyncedAt: localWithLogin.lastSyncedAt,
        pendingCount: 0,
      });
      return;
    }
    if (autoSyncEnabled === false) {
      return;
    }

    setSyncStatus({
      code: 'syncing',
      message: '登录触发云同步中...',
      lastSyncedAt: localWithLogin.lastSyncedAt,
      pendingCount: 0,
    });

    void triggerLoginSync(localWithLogin, loginEvent, LESSON_CATALOG)
      .then((res) => {
        latestStateRef.current = res.mergedState;
        setUserState(res.mergedState);
        pendingEventsRef.current = pendingEventsRef.current.filter((e) => e.id !== loginEvent.id);
        const hhmm = new Date(res.updatedAt).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        });
        setSyncStatus({
          code: 'synced',
          message: `云盘已同步 ${hhmm}`,
          lastSyncedAt: res.updatedAt,
          pendingCount: 0,
        });
      })
      .catch(() => {
        pendingEventsRef.current = [loginEvent, ...pendingEventsRef.current].slice(0, 100);
        setSyncStatus({
          code: 'error',
          message: '登录暂存本地 · 待重连云盘',
          lastSyncedAt: localWithLogin.lastSyncedAt,
          pendingCount: pendingEventsRef.current.length,
        });
      });
  }, []);

  // Auto-fire login sync trigger when entering directly on a 7-day trusted device
  useEffect(() => {
    if (isUnlocked && !loginTriggerFiredRef.current) {
      loginTriggerFiredRef.current = true;
      const timer = window.setTimeout(() => {
        fireLoginSyncTrigger('打开应用（设备已记忆免密）并检查云盘同步');
      }, 150);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isUnlocked, fireLoginSyncTrigger]);

  // Flush unsaved progress on reconnect, tab hide, or page unload
  useEffect(() => {
    const onOnline = () => {
      if (pendingEventsRef.current.length > 0 && latestStateRef.current.geminiSettings.gasUrl.trim()) {
        void flushDriveSync(false).catch(() => undefined);
      }
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (pendingEventsRef.current.length > 0 && latestStateRef.current.geminiSettings.gasUrl.trim()) {
          void flushDriveSync(true);
        }
      }
    };
    const onPageHide = () => {
      if (pendingEventsRef.current.length > 0 && latestStateRef.current.geminiSettings.gasUrl.trim()) {
        void flushDriveSync(true);
      }
    };
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('online', onOnline);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, [flushDriveSync]);

  const completionPct = useMemo(
    () => computeCompletionPct(userState.completedLessonIds),
    [userState.completedLessonIds]
  );

  // Build active screen context for Gemini Tutor
  const tutorContext = useMemo(() => {
    if (activeTab === 'curriculum') {
      const mod = CURRICULUM_MODULES.find((m) => m.id === selectedModuleId) || CURRICULUM_MODULES[0];
      const les = mod.lessons.find((l) => l.id === selectedLessonId) || mod.lessons[0];
      return {
        label: `${mod.code} · ${les.code} ${les.title.zh}`,
        detail: `${les.summary.zh} | 重点标签: ${les.sapFocusTag} | 合规红线: ${les.redFlag.zh}`,
        prompts: les.suggestedQuestions,
      };
    }

    if (activeTab === 'simulator') {
      const sc = BUSINESS_SCENARIOS.find((s) => s.id === selectedScenarioId) || BUSINESS_SCENARIOS[0];
      return {
        label: `场景联动 ${sc.code} · ${sc.title.zh}`,
        detail: `${sc.summary.zh} | OIC 0L: ${sc.oicRule.zh} | Tax: ${sc.taxRule.zh} | Z1: ${sc.ifrsRule.zh}`,
        prompts: [
          ...sc.suggestedQuestions,
          '在 DPC 转零售与 2027 SAP 并行对账背景下，这个场景最易出什么差异？',
        ],
      };
    }

    if (activeTab === 'workbench') {
      const labels: Record<WorkbenchTab, string> = {
        gaap: '0L (OIC) vs 税法 vs Z1 (IFRS) 差异矩阵',
        calendar: '意大利医药财税与 F24 / AIFA / TP 合规日历',
        close: 'D-2 至 D+5 月结十大重点科目与异常波动诊断',
        glossary: '中意双语财税词典与外部会计师沟通话术',
      };
      return {
        label: labels[workbenchSubTab],
        detail: `正在使用合规工作台「${labels[workbenchSubTab]}」进行月结管控、税会差异复核与 2027 双轨并行准备。`,
        prompts: [
          '2027 年 SAP 0L 与外部事务所每月并行对账，最容易出现哪些时间差与准则串账？',
          '若公司单月毛利率无故跳升 10 个百分点，按什么顺序穿透排查 B.6、B.11 与 Payback？',
          '在意大利做药企，Modello IVA TR 退税和 F24 横向抵扣分别卡哪些 Visto di conformità 门槛？',
        ],
      };
    }

    return {
      label: '总览驾驶舱 · 意大利医药 CFO 全局规划',
      detail: '学员是中资意大利依诺肝素商业化 S.r.l. 财经负责人，核心任务：DPC 转零售财税管控、SAP 0L(OIC)/Z1(IFRS) 上线与 2027 双轨对账、月结异动监控与法定审计合规。',
      prompts: [
        '请帮我把“从外部事务所逐步收回深圳总部 SAP 做账”拆解成 2027 年前 6 个月的并行验收里程碑。',
        'DPC 转零售之后，在资产负债表和损益表上具体会看到哪些科目的结构性变化？',
        '向意大利本地 Revisore Legale 对接时，中国总部财务最常被审计卡住的 3 个底稿是什么？',
      ],
    };
  }, [activeTab, selectedModuleId, selectedLessonId, selectedScenarioId, workbenchSubTab]);

  const handleOpenSettings = (tab?: SettingsTab) => {
    setSettingsInitialTab(tab || 'gemini');
    setSettingsOpen(true);
  };

  const handleUnlockAttempt = (pinInput: string, rememberDevice: boolean): boolean => {
    if (!verifyAuthPin(pinInput, latestStateRef.current.authPin)) {
      return false;
    }
    unlockSession(rememberDevice);
    loginTriggerFiredRef.current = true;
    setIsUnlocked(true);
    fireLoginSyncTrigger('密码验证登录并触发学习进度同步');
    return true;
  };

  const handleLockApp = () => {
    if (pendingEventsRef.current.length > 0 && latestStateRef.current.geminiSettings.gasUrl.trim()) {
      void flushDriveSync(true);
    }
    lockSession();
    loginTriggerFiredRef.current = false;
    setSettingsOpen(false);
    setIsUnlocked(false);
  };

  const handleOpenModule = (moduleId: string, lessonId?: string) => {
    const mod = CURRICULUM_MODULES.find((m) => m.id === moduleId) || CURRICULUM_MODULES[0];
    setSelectedModuleId(mod.id);
    setSelectedLessonId(lessonId || mod.lessons[0].id);
    setActiveTab('curriculum');
  };

  const handleOpenWorkbench = (subTab: WorkbenchTab) => {
    setWorkbenchSubTab(subTab);
    setActiveTab('workbench');
  };

  const handleAskGemini = useCallback((question: string) => {
    setTutorDraft(question);
    setPendingTutorPrompt({ id: Date.now(), text: question });
    setTutorOpen(true);
  }, []);

  const handleToggleLessonComplete = (lessonId: string) => {
    const lesMeta = LESSON_CATALOG.find((l) => l.id === lessonId);
    const label = lesMeta ? `${lesMeta.code} ${lesMeta.titleZh}` : lessonId;
    const currentlyDone = latestStateRef.current.completedLessonIds.includes(lessonId);
    commitTrackedChange(
      (prev) => ({
        ...prev,
        completedLessonIds: currentlyDone
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      }),
      currentlyDone ? 'lesson_uncomplete' : 'lesson_complete',
      currentlyDone ? `取消完成课程：${label}` : `完成课程打卡：${label}`
    );
  };

  const handleAnswerQuiz = (quizId: string, optionIndex: number) => {
    commitTrackedChange(
      (prev) => ({
        ...prev,
        quizAnswers: { ...prev.quizAnswers, [quizId]: optionIndex },
      }),
      'quiz_answer',
      `完成情景自测题：${quizId} (选项 ${String.fromCharCode(65 + optionIndex)})`
    );
  };

  const handleToggleCloseTask = (taskId: string) => {
    const task = CLOSE_CHECKLIST_TASKS.find((t) => t.id === taskId);
    const label = task ? `${task.daySlot} ${task.title.zh}` : taskId;
    const exists = latestStateRef.current.checkedCloseTasks.includes(taskId);
    commitTrackedChange(
      (prev) => ({
        ...prev,
        checkedCloseTasks: exists
          ? prev.checkedCloseTasks.filter((id) => id !== taskId)
          : [...prev.checkedCloseTasks, taskId],
      }),
      'close_task',
      exists ? `取消月结检查：${label}` : `完成月结检查：${label}`
    );
  };

  const handleSolveAnomaly = (caseId: string, optionIdx: number) => {
    const c = ANOMALY_CASES.find((item) => item.id === caseId);
    commitTrackedChange(
      (prev) => ({
        ...prev,
        solvedAnomalies: { ...prev.solvedAnomalies, [caseId]: optionIdx },
      }),
      'anomaly_solved',
      `完成月结异动演练：${c ? c.title.zh : caseId}`
    );
  };

  const handleUpdateSettings = (patch: Partial<GeminiSettings>) => {
    const current = latestStateRef.current;
    const next: UserState = {
      ...current,
      geminiSettings: { ...current.geminiSettings, ...patch },
    };
    latestStateRef.current = next;
    setUserState(next);
    if (patch.gasUrl !== undefined) {
      setSyncStatus(buildInitialSyncStatus(next));
    }
  };

  const handleAppendMessages = (msgs: GeminiMessage[]) => {
    setUserState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...msgs].slice(-40),
    }));
  };

  const handleSaveNote = (question: string, answer: string, contextLabel: string) => {
    commitTrackedChange(
      (prev) => ({
        ...prev,
        savedNotes: [
          {
            id: `note-${Date.now()}`,
            title: question.slice(0, 60),
            question,
            answer,
            contextLabel,
            createdAt: new Date().toISOString(),
          },
          ...prev.savedNotes,
        ],
      }),
      'note_saved',
      `收藏 Gemini 笔记：${question.slice(0, 28)}`
    );
  };

  const handleTriggerManualSync = async () => {
    const manualEvent = makeActivityEvent(
      'manual_sync',
      '手动触发双向云盘同步',
      latestStateRef.current.completedLessonIds
    );
    const updated: UserState = {
      ...latestStateRef.current,
      activityLog: [manualEvent, ...(latestStateRef.current.activityLog || [])].slice(0, 100),
      updatedAt: manualEvent.timestamp,
    };
    latestStateRef.current = updated;
    setUserState(updated);
    pendingEventsRef.current = [manualEvent, ...pendingEventsRef.current];
    await flushDriveSync(false);
  };

  const handleTriggerPullMerge = async () => {
    const current = latestStateRef.current;
    const pulled = await pullFromDrive(current);
    if (!pulled.state) {
      throw new Error('云端尚未创建档案记录，请先点击“立即上传同步”。');
    }
    const merged = mergeUserStates(current, pulled.state, pulled.updatedAt);
    latestStateRef.current = merged;
    setUserState(merged);
    if (merged.lastSyncedAt) {
      const hhmm = new Date(merged.lastSyncedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setSyncStatus({
        code: 'synced',
        message: `云盘已同步 ${hhmm}`,
        lastSyncedAt: merged.lastSyncedAt,
        pendingCount: pendingEventsRef.current.length,
      });
    }
  };

  const hasApiKey = Boolean(
    userState.geminiSettings.apiKey.trim() || userState.geminiSettings.gasUrl.trim()
  );

  if (!isUnlocked) {
    return (
      <LoginGate
        theme={userState.theme}
        onThemeToggle={() =>
          setUserState((prev) => ({
            ...prev,
            theme: prev.theme === 'light' ? 'dark' : 'light',
          }))
        }
        pairingApplied={bootstrap.pairingApplied}
        hasDriveSyncConfigured={Boolean(userState.geminiSettings.gasUrl.trim())}
        onUnlock={handleUnlockAttempt}
      />
    );
  }

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onTabChange={setActiveTab}
        languageMode={userState.languageMode}
        onLanguageChange={(mode: LanguageMode) =>
          setUserState((prev) => ({ ...prev, languageMode: mode }))
        }
        theme={userState.theme}
        onThemeToggle={() =>
          setUserState((prev) => ({
            ...prev,
            theme: prev.theme === 'light' ? 'dark' : 'light',
          }))
        }
        tutorOpen={tutorOpen}
        onToggleTutor={() => setTutorOpen((o) => !o)}
        onOpenSettings={handleOpenSettings}
        onTriggerManualSync={() => void handleTriggerManualSync().catch(() => undefined)}
        onLockApp={handleLockApp}
        syncStatus={syncStatus}
        completionPct={completionPct}
        hasApiKey={hasApiKey}
        tutorPanel={
          <GeminiTutorDrawer
            open={tutorOpen}
            onClose={() => setTutorOpen(false)}
            contextLabel={tutorContext.label}
            contextDetail={tutorContext.detail}
            suggestedPrompts={tutorContext.prompts}
            settings={userState.geminiSettings}
            onUpdateSettings={handleUpdateSettings}
            history={userState.chatHistory}
            onAppendMessages={handleAppendMessages}
            onClearHistory={() => setUserState((prev) => ({ ...prev, chatHistory: [] }))}
            onSaveNote={handleSaveNote}
            onOpenSettings={() => handleOpenSettings('gemini')}
            draft={tutorDraft}
            onDraftChange={setTutorDraft}
            pendingPrompt={pendingTutorPrompt}
            onConsumePendingPrompt={() => setPendingTutorPrompt(null)}
          />
        }
      >
        {activeTab === 'overview' && (
          <OverviewDashboard
            userState={userState}
            languageMode={userState.languageMode}
            onNavigateTab={setActiveTab}
            onOpenModule={handleOpenModule}
            onOpenWorkbench={handleOpenWorkbench}
            onOpenTutorWithPrompt={handleAskGemini}
          />
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            selectedModuleId={selectedModuleId}
            selectedLessonId={selectedLessonId}
            onSelectLesson={(mId, lId) => {
              setSelectedModuleId(mId);
              setSelectedLessonId(lId);
            }}
            userState={userState}
            languageMode={userState.languageMode}
            onToggleComplete={handleToggleLessonComplete}
            onAnswerQuiz={handleAnswerQuiz}
            onAskGemini={handleAskGemini}
          />
        )}

        {activeTab === 'simulator' && (
          <ScenarioSimulator
            selectedScenarioId={selectedScenarioId}
            onSelectScenario={setSelectedScenarioId}
            languageMode={userState.languageMode}
            onAskGemini={handleAskGemini}
          />
        )}

        {activeTab === 'workbench' && (
          <WorkbenchView
            activeSubTab={workbenchSubTab}
            onSubTabChange={setWorkbenchSubTab}
            userState={userState}
            languageMode={userState.languageMode}
            onToggleCloseTask={handleToggleCloseTask}
            onSolveAnomaly={handleSolveAnomaly}
            onAskGemini={handleAskGemini}
          />
        )}
      </AppShell>

      {settingsOpen && (
        <SettingsModal
          key={settingsInitialTab}
          open={settingsOpen}
          initialTab={settingsInitialTab}
          onClose={() => setSettingsOpen(false)}
          userState={userState}
          syncStatus={syncStatus}
          onUpdateSettings={handleUpdateSettings}
          onReplaceUserState={(next) => {
            latestStateRef.current = next;
            setUserState(next);
            scheduleRealtimeSync(
              makeActivityEvent('manual_sync', '导入备份恢复学习进度', next.completedLessonIds)
            );
          }}
          onTriggerSyncPush={handleTriggerManualSync}
          onTriggerSyncPull={handleTriggerPullMerge}
          onUpdatePin={(newPin) => {
            setUserState((prev) => ({
              ...prev,
              authPin: newPin,
              updatedAt: new Date().toISOString(),
            }));
          }}
          onLockApp={handleLockApp}
          onDeleteNote={(noteId) =>
            commitTrackedChange(
              (prev) => ({
                ...prev,
                savedNotes: prev.savedNotes.filter((n) => n.id !== noteId),
              }),
              'note_deleted',
              `删除收藏笔记 (${noteId})`
            )
          }
          onResetProgress={() =>
            commitTrackedChange(
              (prev) => ({
                ...prev,
                completedLessonIds: [],
                quizAnswers: {},
                checkedCloseTasks: [],
                solvedAnomalies: {},
              }),
              'progress_reset',
              '重置全部课程打卡、自测与月结勾选'
            )
          }
        />
      )}
    </>
  );
}

export default App;
