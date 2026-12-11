import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  MessageSquareText,
} from 'lucide-react';
import { useState } from 'react';
import { CURRICULUM_MODULES } from '../data/curriculumModules';
import type { LanguageMode, UserState } from '../types/finance';
import { BilingualBlock } from './BilingualBlock';

interface CurriculumViewProps {
  selectedModuleId: string;
  selectedLessonId: string;
  onSelectLesson: (moduleId: string, lessonId: string) => void;
  userState: UserState;
  languageMode: LanguageMode;
  onToggleComplete: (lessonId: string) => void;
  onAnswerQuiz: (quizId: string, optionIndex: number) => void;
  onAskGemini: (question: string) => void;
}

export function CurriculumView({
  selectedModuleId,
  selectedLessonId,
  onSelectLesson,
  userState,
  languageMode,
  onToggleComplete,
  onAnswerQuiz,
  onAskGemini,
}: CurriculumViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const flatLessons = CURRICULUM_MODULES.flatMap((mod) =>
    mod.lessons.map((lesson) => ({ module: mod, lesson }))
  );
  const currentIdx = Math.max(
    0,
    flatLessons.findIndex((item) => item.lesson.id === selectedLessonId)
  );
  const activeEntry =
    flatLessons.find((item) => item.lesson.id === selectedLessonId) ||
    flatLessons.find((item) => item.module.id === selectedModuleId) ||
    flatLessons[0];

  const activeModule = activeEntry.module;
  const activeLesson = activeEntry.lesson;
  const isCompleted = userState.completedLessonIds.includes(activeLesson.id);

  const prevEntry = currentIdx > 0 ? flatLessons[currentIdx - 1] : null;
  const nextEntry = currentIdx < flatLessons.length - 1 ? flatLessons[currentIdx + 1] : null;

  const selectLessonAndScroll = (moduleId: string, lessonId: string) => {
    onSelectLesson(moduleId, lessonId);
    const workspace = document.querySelector('.main-workspace');
    if (workspace && 'scrollTo' in workspace) {
      workspace.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPhrase = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <header className="page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="page-title">
            {languageMode === 'it'
              ? 'Percorso Formativo: 6 Moduli Pharma Italia'
              : '六大能力阶梯课程 · 意大利医药实战体系'}
          </h1>
          <p className="page-subtitle">
            {languageMode === 'it'
              ? 'Ogni lezione include riferimenti normativi OIC/TUIR, rischi compliance, frasi pronte in italiano e quiz pratici.'
              : '每节课配套法规依据、审计税务红线、意语实战沟通话术及情景测验，可随时向 Gemini 提问。'}
          </p>
        </div>

        {/* Mobile/Tablet Quick Lesson Picker */}
        <div className="curriculum-mobile-picker">
          <select
            id="curriculum-mobile-select"
            className="select"
            aria-label="选择课程章节"
            value={activeLesson.id}
            onChange={(e) => {
              const found = flatLessons.find((x) => x.lesson.id === e.target.value);
              if (found) selectLessonAndScroll(found.module.id, found.lesson.id);
            }}
          >
            {CURRICULUM_MODULES.map((mod) => (
              <optgroup
                key={mod.id}
                label={`${mod.code} · ${languageMode === 'it' ? mod.title.it : mod.title.zh}`}
              >
                {mod.lessons.map((les) => (
                  <option key={les.id} value={les.id}>
                    {userState.completedLessonIds.includes(les.id) ? '✓ ' : ''}
                    {les.code} {languageMode === 'it' ? les.title.it : les.title.zh}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </header>

      <div className="split-workbench">
        {/* Module & Lesson Navigator */}
        <aside
          className="card curriculum-desktop-sidebar"
          style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}
          aria-label="课程目录"
        >
          {CURRICULUM_MODULES.map((mod) => {
            const modSelected = mod.id === activeModule.id;
            const modTitleText = languageMode === 'it' ? mod.title.it : mod.title.zh;
            return (
              <div key={mod.id}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: modSelected ? 'var(--accent-navy-ink)' : 'var(--ink-muted)',
                    marginBottom: 5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>
                    {mod.code} · {modTitleText.slice(0, 14)}…
                  </span>
                  <span className="mono">
                    {mod.lessons.filter((l) => userState.completedLessonIds.includes(l.id)).length}/
                    {mod.lessons.length}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {mod.lessons.map((les) => {
                    const selected = les.id === activeLesson.id;
                    const done = userState.completedLessonIds.includes(les.id);
                    return (
                      <button
                        key={les.id}
                        type="button"
                        onClick={() => selectLessonAndScroll(mod.id, les.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 7,
                          padding: '7px 9px',
                          borderRadius: 6,
                          border: selected
                            ? '1px solid var(--accent-navy)'
                            : '1px solid transparent',
                          background: selected ? 'var(--accent-navy-soft)' : 'transparent',
                          textAlign: 'left',
                          fontSize: 12.5,
                          color: selected ? 'var(--accent-navy-ink)' : 'var(--ink-secondary)',
                          fontWeight: selected ? 600 : 500,
                        }}
                      >
                        <span style={{ marginTop: 2, flexShrink: 0 }}>
                          {done ? (
                            <CheckCircle2 size={14} color="var(--accent-credit)" />
                          ) : (
                            <span
                              className="mono"
                              style={{ fontSize: 11, color: 'var(--ink-muted)' }}
                            >
                              {les.code}
                            </span>
                          )}
                        </span>
                        <span>{languageMode === 'it' ? les.title.it : les.title.zh}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </aside>

        {/* Main Lesson Reader */}
        <article className="card" style={{ padding: '22px 22px 26px' }}>
          {/* Lesson Top Meta */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="tag tag-navy">
                {activeModule.code} · {activeLesson.code}
              </span>
              <span className="tag mono">{activeLesson.sapFocusTag}</span>
              <span className="tag mono">{activeLesson.durationMin} min</span>
            </div>

            <button
              type="button"
              id="btn-mark-lesson-complete"
              className={`btn btn-sm ${isCompleted ? 'btn-primary' : ''}`}
              onClick={() => onToggleComplete(activeLesson.id)}
            >
              <CheckCircle2 size={14} />
              <span>{isCompleted ? '已完成本节 · Riletto' : '标记为已掌握'}</span>
            </button>
          </div>

          <h2 style={{ fontSize: 'clamp(20px, 2.2vw, 25px)' }}>
            {languageMode === 'it' ? activeLesson.title.it : activeLesson.title.zh}
          </h2>
          {languageMode === 'bilingual' && (
            <p style={{ marginTop: 4, fontSize: 14, color: 'var(--ink-muted)', fontWeight: 500 }}>
              {activeLesson.title.it}
            </p>
          )}

          <div
            className="card-subtle"
            style={{ padding: '12px 14px', marginTop: 14, marginBottom: 18 }}
          >
            <BilingualBlock text={activeLesson.summary} mode={languageMode} />
          </div>

          {/* Learning Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {activeLesson.sections.map((sec, idx) => (
              <section key={idx} style={{ paddingBottom: 16, borderBottom: '1px solid var(--border-hairline)' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <h3 style={{ fontSize: 17 }}>
                    {languageMode === 'it' ? sec.heading.it : sec.heading.zh}
                  </h3>
                  {sec.lawTag && <span className="tag tag-tax mono">{sec.lawTag}</span>}
                </div>
                {languageMode === 'bilingual' && (
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 8 }}>
                    {sec.heading.it}
                  </div>
                )}

                <BilingualBlock text={sec.body} mode={languageMode} />

                {sec.exampleFormula && (
                  <div
                    className="callout callout-info"
                    style={{ marginTop: 12, fontSize: 13.5 }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 4, color: 'var(--accent-navy-ink)' }}>
                      实例演算 / Esempio Numerico (脱敏示例)
                    </div>
                    <BilingualBlock text={sec.exampleFormula} mode={languageMode} />
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Compliance Red Flag */}
          <div className="callout callout-warn" style={{ marginTop: 18 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 700,
                color: 'var(--accent-debit)',
                marginBottom: 6,
                fontSize: 13.5,
              }}
            >
              <AlertTriangle size={16} />
              <span>合规与稽查红线 · Red Flag Compliance</span>
            </div>
            <BilingualBlock text={activeLesson.redFlag} mode={languageMode} />
          </div>

          {/* Italian Communication Phrase Cards */}
          {activeLesson.phrases.length > 0 && (
            <section style={{ marginTop: 22 }}>
              <h3 style={{ fontSize: 16, marginBottom: 10 }}>
                意语沟通实战话术卡 · Frasi Pronte con Commercialista / Revisori
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {activeLesson.phrases.map((ph, pIdx) => {
                  const key = `${activeLesson.id}-ph-${pIdx}`;
                  const copied = copiedId === key;
                  return (
                    <div key={key} className="card-subtle" style={{ padding: 14 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          marginBottom: 6,
                        }}
                      >
                        <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-navy-ink)' }}>
                          {ph.situationZh} · {ph.situationIt}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm"
                          style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                          onClick={() => handleCopyPhrase(key, ph.phraseIt)}
                        >
                          {copied ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copied ? '已复制' : '复制意语'}</span>
                        </button>
                      </div>
                      <p
                        style={{
                          fontStyle: 'italic',
                          color: 'var(--ink-primary)',
                          fontSize: 13.5,
                          lineHeight: 1.55,
                        }}
                      >
                        “{ph.phraseIt}”
                      </p>
                      <p style={{ marginTop: 6, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                        中文释义：{ph.meaningZh}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Interactive Scenario Quiz */}
          {activeLesson.quizzes.length > 0 && (
            <section style={{ marginTop: 24 }}>
              <h3 style={{ fontSize: 16, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
                <HelpCircle size={17} color="var(--accent-navy-ink)" />
                <span>情景自测 · Verifica Pratica</span>
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {activeLesson.quizzes.map((quiz) => {
                  const chosen = userState.quizAnswers[quiz.id];
                  const answered = typeof chosen === 'number';
                  const isRight = chosen === quiz.correctIndex;

                  return (
                    <div key={quiz.id} className="card" style={{ padding: 16 }}>
                      <BilingualBlock text={quiz.prompt} mode={languageMode} />

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
                        {quiz.options.map((opt, oIdx) => {
                          const selected = chosen === oIdx;
                          const isCorrectOption = oIdx === quiz.correctIndex;
                          let border = '1px solid var(--border-strong)';
                          let bg = 'var(--bg-surface)';
                          if (answered) {
                            if (isCorrectOption) {
                              border = '1.5px solid var(--accent-credit)';
                              bg = 'var(--accent-credit-soft)';
                            } else if (selected && !isCorrectOption) {
                              border = '1.5px solid var(--accent-debit)';
                              bg = 'var(--accent-debit-soft)';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => onAnswerQuiz(quiz.id, oIdx)}
                              style={{
                                padding: '10px 12px',
                                borderRadius: 6,
                                border,
                                background: bg,
                                textAlign: 'left',
                                fontSize: 13.5,
                              }}
                            >
                              <strong className="mono" style={{ marginRight: 7 }}>
                                {String.fromCharCode(65 + oIdx)}.
                              </strong>
                              {languageMode === 'it' ? opt.it : opt.zh}
                              {languageMode === 'bilingual' && (
                                <div style={{ fontSize: 12, color: 'var(--ink-secondary)', marginTop: 2, paddingLeft: 20 }}>
                                  {opt.it}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <div
                          className={`callout ${isRight ? 'callout-tip' : 'callout-warn'}`}
                          style={{ marginTop: 12 }}
                        >
                          <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 13 }}>
                            {isRight ? '回答正确 · Ottimo!' : '思路纠偏 · Attenzione'}
                          </div>
                          <BilingualBlock text={quiz.explanation} mode={languageMode} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Ask Gemini Context Box */}
          <div
            className="callout callout-info"
            style={{
              marginTop: 22,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>
                针对本节仍有疑问？直接向 Gemini 财税导师深度追问
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 2 }}>
                系统将自动带入本节法规背景、依诺肝素渠道与您的 SAP 0L/Z1 上下文。
              </div>
            </div>
            <button
              type="button"
              className="btn btn-accent"
              onClick={() =>
                onAskGemini(
                  activeLesson.suggestedQuestions[0] ||
                    `请结合我司 SAP 0L/Z1 架构与依诺肝素业务，深入拆解「${activeLesson.title.zh}」最常见的实操风险。`
                )
              }
            >
              <MessageSquareText size={15} />
              <span>问 Gemini 本节难点</span>
            </button>
          </div>

          {/* Prev / Next Lesson Footer */}
          <div
            style={{
              marginTop: 22,
              paddingTop: 16,
              borderTop: '1px solid var(--border-hairline)',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            {prevEntry ? (
              <button
                type="button"
                className="btn"
                onClick={() => selectLessonAndScroll(prevEntry.module.id, prevEntry.lesson.id)}
              >
                <ArrowLeft size={15} />
                <span>上一节 {prevEntry.lesson.code}</span>
              </button>
            ) : (
              <span />
            )}

            {nextEntry && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => selectLessonAndScroll(nextEntry.module.id, nextEntry.lesson.id)}
              >
                <span>
                  下一节 {nextEntry.lesson.code} · {nextEntry.lesson.title.zh.slice(0, 14)}…
                </span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
