import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  GitCompare,
  Sparkles,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculumModules';
import { CLOSE_CHECKLIST_TASKS } from '../data/monthlyCloseData';
import { TAX_CALENDAR_ITEMS } from '../data/taxCalendar';
import type { BilingualText, LanguageMode, NavTab, UserState, WorkbenchTab } from '../types/finance';

const CURRENT_MONTH = new Date().getMonth() + 1;

function inlineBilingual(text: BilingualText, mode: LanguageMode): string {
  if (mode === 'zh') return text.zh;
  if (mode === 'it') return text.it;
  return `${text.zh} · ${text.it}`;
}

interface OverviewDashboardProps {
  userState: UserState;
  languageMode: LanguageMode;
  onNavigateTab: (tab: NavTab) => void;
  onOpenModule: (moduleId: string, lessonId?: string) => void;
  onOpenWorkbench: (subTab: WorkbenchTab) => void;
  onOpenTutorWithPrompt: (question: string) => void;
}

export function OverviewDashboard({
  userState,
  languageMode,
  onNavigateTab,
  onOpenModule,
  onOpenWorkbench,
  onOpenTutorWithPrompt,
}: OverviewDashboardProps) {
  const allLessons = CURRICULUM_MODULES.flatMap((m) => m.lessons);
  const completedCount = userState.completedLessonIds.length;
  const totalLessons = allLessons.length;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const allQuizzes = allLessons.flatMap((l) => l.quizzes);
  const correctQuizzes = allQuizzes.filter((q) => userState.quizAnswers[q.id] === q.correctIndex).length;

  const closePct = Math.round(
    (userState.checkedCloseTasks.length / Math.max(1, CLOSE_CHECKLIST_TASKS.length)) * 100
  );

  // Pick next relevant non-recurring Italian deadline based on current month
  const upcomingDeadline =
    TAX_CALENDAR_ITEMS.find((d) => !d.recurringMonthly && d.month >= CURRENT_MONTH) ||
    TAX_CALENDAR_ITEMS.find((d) => !d.recurringMonthly) ||
    TAX_CALENDAR_ITEMS[0];

  const nextUnreadLesson =
    allLessons.find((l) => !userState.completedLessonIds.includes(l.id)) || allLessons[0];
  const nextModule =
    CURRICULUM_MODULES.find((m) => m.lessons.some((l) => l.id === nextUnreadLesson.id)) ||
    CURRICULUM_MODULES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Editorial Executive Header */}
      <section className="page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="page-title">
            {languageMode === 'it'
              ? 'Accademia CFO Italia — Farmaceutico S.r.l.'
              : '意大利医药财经负责人实战工作台'}
          </h1>
          <p className="page-subtitle">
            {languageMode === 'it'
              ? 'Enoxaparina · Ledger 0L (OIC) vs Z1 (IFRS) · Parallelo SAP 2027 · Transizione DPC → Retail'
              : '场景锚定：依诺肝素商业化 S.r.l. · SAP 0L (OIC) / Z1 (IFRS) · 2027 双轨对账 · DPC 转零售全流程'}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            id="btn-resume-learning"
            className="btn btn-primary"
            onClick={() => onOpenModule(nextModule.id, nextUnreadLesson.id)}
          >
            <BookOpen size={15} />
            <span>
              {completedCount === 0
                ? '从第 1.1 节开始学习'
                : `继续学习 ${nextUnreadLesson.code}`}
            </span>
          </button>
          <button
            type="button"
            id="btn-quick-gemini"
            className="btn btn-accent"
            onClick={() =>
              onOpenTutorWithPrompt(
                '请为我梳理作为中资意大利依诺肝素药企财经负责人，在推进 SAP 0L/Z1 双账和 DPC 转零售时，前 30 天最应优先盯紧的 5 项账税合规事项。'
              )
            }
          >
            <Sparkles size={15} />
            <span>向 Gemini 制定 30 天上手清单</span>
          </button>
        </div>
      </section>

      {/* Readiness KPIs */}
      <section className="kpi-grid" aria-label="核心进度概览">
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 600 }}>
            课程掌握度 / Moduli
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <span className="num" style={{ fontSize: 26, fontWeight: 700 }}>
              {completedCount}/{totalLessons}
            </span>
            <span className="tag tag-credit num">{progressPct}%</span>
          </div>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 600 }}>
            情景实战测验 / Quiz Superati
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <span className="num" style={{ fontSize: 26, fontWeight: 700 }}>
              {correctQuizzes}/{allQuizzes.length}
            </span>
            <span className="tag tag-navy">实操检验</span>
          </div>
          <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            覆盖 2477 审计、TD18、Split Payment、Payback 与 0L 串账识别
          </p>
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 600 }}>
            月结检查清单 / Chiusura D-2..+5
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <span className="num" style={{ fontSize: 26, fontWeight: 700 }}>
              {userState.checkedCloseTasks.length}/{CLOSE_CHECKLIST_TASKS.length}
            </span>
            <span className="tag tag-tax num">{closePct}%</span>
          </div>
          <p style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            含 2027 年 SAP 0L vs 外部事务所双轨月度对账动作
          </p>
        </div>

        <div
          className="card"
          role="button"
          tabIndex={0}
          style={{
            padding: 16,
            borderLeft: '4px solid var(--accent-warn)',
            cursor: 'pointer',
          }}
          onClick={() => onOpenWorkbench('calendar')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenWorkbench('calendar');
            }
          }}
        >
          <div style={{ fontSize: 12, color: 'var(--accent-warn)', fontWeight: 700 }}>
            近期重点税期提醒 / Prossima Scadenza
          </div>
          <div style={{ fontWeight: 700, marginTop: 5, fontSize: 14.5 }}>
            {upcomingDeadline.dayLabel} · {upcomingDeadline.f24Code}
          </div>
          <p style={{ marginTop: 4, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            {inlineBilingual(upcomingDeadline.title, languageMode)}
          </p>
        </div>
      </section>

      {/* Quick Workbench Launch Strip */}
      <section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <h2 style={{ fontSize: 18 }}>高频实战工具直达 · Strumenti Operativi</h2>
        </div>

        <div className="kpi-grid">
          <button
            type="button"
            className="card"
            style={{ padding: 15, textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onNavigateTab('simulator')}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="tag tag-navy">
                <Calculator size={13} /> 分录 → 报表联动
              </span>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </div>
            <div style={{ fontWeight: 700, marginTop: 9, fontSize: 14.5 }}>
              10 大医药业务分录 & DPC 转零售测算器
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
              点选任意分录实时高亮 Stato Patrimoniale & Conto Economico 映射行，模拟转零售现金流。
            </p>
          </button>

          <button
            type="button"
            className="card"
            style={{ padding: 15, textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onOpenWorkbench('gaap')}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="tag tag-credit">
                <GitCompare size={13} /> 三准则矩阵
              </span>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </div>
            <div style={{ fontWeight: 700, marginTop: 9, fontSize: 14.5 }}>
              0L (OIC) vs 税法 (TUIR) vs Z1 (IFRS)
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
              12 项核心差异、递延税 DTA/DTL 影响、SAP 防串账配置与 2027 对账避坑提示。
            </p>
          </button>

          <button
            type="button"
            className="card"
            style={{ padding: 15, textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onOpenWorkbench('close')}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="tag tag-debit">
                <AlertTriangle size={13} /> 月结异动侦探
              </span>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </div>
            <div style={{ fontWeight: 700, marginTop: 9, fontSize: 14.5 }}>
              十大重点科目 + 2027 双轨对账 + 异动破案
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
              识别毛利率骤跳、留抵 IVA 差额与 Z1 串账等 3 套实战异常波动案例演练。
            </p>
          </button>

          <button
            type="button"
            className="card"
            style={{ padding: 15, textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onOpenWorkbench('calendar')}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="tag tag-tax">
                <Calendar size={13} /> 意国财税日历 & 话术
              </span>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </div>
            <div style={{ fontWeight: 700, marginTop: 9, fontSize: 14.5 }}>
              全年 F24 / AIFA / TP 时间戳节点与意语邮件模板
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
              涵盖 Modello TR、AIFA 5%、Marca Temporale 及发给事务所/3PL 的现成意语邮件。
            </p>
          </button>
        </div>
      </section>

      {/* 6-Module Competency Roadmap */}
      <section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <h2 style={{ fontSize: 18 }}>六大能力进阶路线 · Percorso Formativo in 6 Moduli</h2>
          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>共 {totalLessons} 节双语精讲</span>
        </div>

        <div className="module-grid">
          {CURRICULUM_MODULES.map((mod) => {
            const modDone = mod.lessons.filter((l) =>
              userState.completedLessonIds.includes(l.id)
            ).length;
            const allDone = modDone === mod.lessons.length;

            return (
              <div
                key={mod.id}
                className="card"
                style={{
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span className="tag tag-navy">{mod.code} · {mod.badge}</span>
                    {allDone ? (
                      <span className="tag tag-credit" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                        <CheckCircle2 size={12} /> 已完成
                      </span>
                    ) : (
                      <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                        {modDone}/{mod.lessons.length} 节
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: 16.5, marginTop: 10 }}>
                    {languageMode === 'it' ? mod.title.it : mod.title.zh}
                  </h3>
                  {languageMode === 'bilingual' && (
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 3 }}>
                      {mod.title.it}
                    </div>
                  )}

                  <p style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 8 }}>
                    {languageMode === 'it' ? mod.subtitle.it : mod.subtitle.zh}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {mod.lessons.map((lesson) => {
                    const isDone = userState.completedLessonIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onOpenModule(mod.id, lesson.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '7px 10px',
                          borderRadius: 6,
                          border: '1px solid var(--border-hairline)',
                          background: 'var(--bg-subtle)',
                          textAlign: 'left',
                          fontSize: 12.5,
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          {isDone ? (
                            <CheckCircle2 size={14} color="var(--accent-credit)" />
                          ) : (
                            <ClipboardCheck size={14} color="var(--ink-muted)" />
                          )}
                          <span>
                            <strong className="mono">{lesson.code}</strong>{' '}
                            {languageMode === 'it' ? lesson.title.it : lesson.title.zh}
                          </span>
                        </span>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)', flexShrink: 0 }}>
                          {lesson.durationMin}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
