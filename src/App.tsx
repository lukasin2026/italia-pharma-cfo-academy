import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { CurriculumView } from './components/CurriculumView';
import { GeminiTutorDrawer } from './components/GeminiTutorDrawer';
import { OverviewDashboard } from './components/OverviewDashboard';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { SettingsModal } from './components/SettingsModal';
import { WorkbenchView } from './components/WorkbenchView';
import { BUSINESS_SCENARIOS } from './data/businessScenarios';
import { CURRICULUM_MODULES } from './data/curriculumModules';
import { loadUserState, saveUserState } from './services/storageService';
import type {
  GeminiMessage,
  GeminiSettings,
  LanguageMode,
  NavTab,
  UserState,
  WorkbenchTab,
} from './types/finance';

export function App() {
  const [userState, setUserState] = useState<UserState>(() => loadUserState());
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
  const [tutorDraft, setTutorDraft] = useState<string>('');

  // Persist userState and apply theme attribute
  useEffect(() => {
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

  const totalLessons = useMemo(
    () => CURRICULUM_MODULES.reduce((acc, m) => acc + m.lessons.length, 0),
    []
  );
  const completionPct = useMemo(
    () => Math.round((userState.completedLessonIds.length / Math.max(1, totalLessons)) * 100),
    [userState.completedLessonIds.length, totalLessons]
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
    setTutorOpen(true);
  }, []);

  const handleToggleLessonComplete = (lessonId: string) => {
    setUserState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleAnswerQuiz = (quizId: string, optionIndex: number) => {
    setUserState((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [quizId]: optionIndex },
    }));
  };

  const handleToggleCloseTask = (taskId: string) => {
    setUserState((prev) => {
      const exists = prev.checkedCloseTasks.includes(taskId);
      return {
        ...prev,
        checkedCloseTasks: exists
          ? prev.checkedCloseTasks.filter((id) => id !== taskId)
          : [...prev.checkedCloseTasks, taskId],
      };
    });
  };

  const handleSolveAnomaly = (caseId: string, optionIdx: number) => {
    setUserState((prev) => ({
      ...prev,
      solvedAnomalies: { ...prev.solvedAnomalies, [caseId]: optionIdx },
    }));
  };

  const handleUpdateSettings = (patch: Partial<GeminiSettings>) => {
    setUserState((prev) => ({
      ...prev,
      geminiSettings: { ...prev.geminiSettings, ...patch },
    }));
  };

  const handleAppendMessages = (msgs: GeminiMessage[]) => {
    setUserState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...msgs].slice(-40),
    }));
  };

  const handleSaveNote = (question: string, answer: string, contextLabel: string) => {
    setUserState((prev) => ({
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
    }));
  };

  const hasApiKey = Boolean(
    userState.geminiSettings.apiKey.trim() || userState.geminiSettings.gasUrl.trim()
  );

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
        onOpenSettings={() => setSettingsOpen(true)}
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
            onOpenSettings={() => setSettingsOpen(true)}
            draft={tutorDraft}
            onDraftChange={setTutorDraft}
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

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        userState={userState}
        onUpdateSettings={handleUpdateSettings}
        onReplaceUserState={setUserState}
        onDeleteNote={(noteId) =>
          setUserState((prev) => ({
            ...prev,
            savedNotes: prev.savedNotes.filter((n) => n.id !== noteId),
          }))
        }
        onResetProgress={() =>
          setUserState((prev) => ({
            ...prev,
            completedLessonIds: [],
            quizAnswers: {},
            checkedCloseTasks: [],
            solvedAnomalies: {},
          }))
        }
      />
    </>
  );
}

export default App;
