import {
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  KeyRound,
  RotateCcw,
  Send,
  Settings,
  ShieldAlert,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  askGemini,
  buildExternalGeminiPrompt,
  buildTutorSystemPrompt,
  resolveEffectiveGeminiMode,
  resolveModelId,
} from '../services/geminiService';
import type { GeminiMessage, GeminiSettings } from '../types/finance';
import { SafeMarkdown } from './SafeMarkdown';

export interface PendingTutorPrompt {
  id: number;
  text: string;
}

interface GeminiTutorDrawerProps {
  open: boolean;
  onClose: () => void;
  contextLabel: string;
  contextDetail: string;
  suggestedPrompts: string[];
  settings: GeminiSettings;
  onUpdateSettings: (patch: Partial<GeminiSettings>) => void;
  history: GeminiMessage[];
  onAppendMessages: (msgs: GeminiMessage[]) => void;
  onClearHistory: () => void;
  onSaveNote: (question: string, answer: string, contextLabel: string) => void;
  onOpenSettings: () => void;
  draft: string;
  onDraftChange: (value: string) => void;
  pendingPrompt?: PendingTutorPrompt | null;
  onConsumePendingPrompt?: () => void;
}

export function GeminiTutorDrawer({
  open,
  onClose,
  contextLabel,
  contextDetail,
  suggestedPrompts,
  settings,
  onUpdateSettings,
  history,
  onAppendMessages,
  onClearHistory,
  onSaveNote,
  onOpenSettings,
  draft,
  onDraftChange,
  pendingPrompt,
  onConsumePendingPrompt,
}: GeminiTutorDrawerProps) {
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [needsKeyHint, setNeedsKeyHint] = useState(false);
  const [showQuickPrompts, setShowQuickPrompts] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [copiedJump, setCopiedJump] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastConsumedPromptIdRef = useRef<number>(0);

  const effectiveMode = resolveEffectiveGeminiMode(settings);
  const canAnswerInApp = effectiveMode === 'direct' || effectiveMode === 'gas';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, loading, streamingText, needsKeyHint]);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const handleOpenExternalGemini = (questionOverride?: string) => {
    const q = (questionOverride ?? draft).trim();
    const packaged = buildExternalGeminiPrompt(contextLabel, contextDetail, q);
    navigator.clipboard?.writeText(packaged).catch(() => undefined);
    setCopiedJump(true);
    window.setTimeout(() => setCopiedJump(false), 3000);
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
  };

  const sendQuestionInApp = useCallback(
    async (questionRaw: string, isQuickPrompt: boolean) => {
      const question = questionRaw.trim();
      if (!question || loading) return;

      const modeNow = resolveEffectiveGeminiMode(settings);
      if (modeNow === 'unconfigured') {
        onDraftChange(question);
        setErrorMsg(null);
        setNeedsKeyHint(true);
        return;
      }

      setNeedsKeyHint(false);
      setErrorMsg(null);
      setLastFailedQuestion(null);
      setStreamingText('');
      setElapsedSec(0);
      setShowQuickPrompts(false);

      const controller = new AbortController();
      abortRef.current = controller;

      const lastMsg = history[history.length - 1];
      const isSameTrailingUser =
        lastMsg && lastMsg.role === 'user' && lastMsg.text.trim() === question;

      if (!isQuickPrompt) onDraftChange('');
      if (!isSameTrailingUser) {
        const userMsg: GeminiMessage = {
          id: `u-${Date.now()}`,
          role: 'user',
          text: question,
          createdAt: new Date().toISOString(),
          contextLabel,
        };
        onAppendMessages([userMsg]);
      }
      setLoading(true);

      try {
        const systemPrompt = buildTutorSystemPrompt(
          contextLabel,
          contextDetail,
          settings.answerLang
        );
        const replyText = await askGemini(settings, systemPrompt, history, question, {
          onChunk: (partial) => setStreamingText(partial),
          signal: controller.signal,
          timeoutMs: 45000,
        });
        const modelMsg: GeminiMessage = {
          id: `m-${Date.now() + 1}`,
          role: 'model',
          text: replyText,
          createdAt: new Date().toISOString(),
          contextLabel,
        };
        onAppendMessages([modelMsg]);
      } catch (err) {
        setLastFailedQuestion(question);
        setErrorMsg(err instanceof Error ? err.message : '调用 Gemini 出现异常');
      } finally {
        abortRef.current = null;
        setStreamingText('');
        setLoading(false);
      }
    },
    [loading, settings, history, contextLabel, contextDetail, onDraftChange, onAppendMessages]
  );

  // Auto-dispatch page-level Ask Gemini triggers inside the chat dialog cleanly
  useEffect(() => {
    if (!open || !pendingPrompt) return undefined;
    if (pendingPrompt.id === lastConsumedPromptIdRef.current) return undefined;
    lastConsumedPromptIdRef.current = pendingPrompt.id;
    const text = pendingPrompt.text;

    const timer = window.setTimeout(() => {
      onConsumePendingPrompt?.();
      void sendQuestionInApp(text, true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [open, pendingPrompt, onConsumePendingPrompt, sendQuestionInApp]);

  if (!open) return null;

  const handleSaveReply = (msgIndex: number, answerText: string, ctx?: string) => {
    let questionText = '上下文提问';
    for (let i = msgIndex - 1; i >= 0; i--) {
      if (history[i].role === 'user') {
        questionText = history[i].text;
        break;
      }
    }
    onSaveNote(questionText, answerText, ctx || contextLabel);
    setSavedId(history[msgIndex].id);
    window.setTimeout(() => setSavedId(null), 1800);
  };

  return (
    <>
      <div className="tutor-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="tutor-drawer" aria-label="Gemini 意国财税导师">
        {/* Drawer Header */}
        <div
          style={{
            padding: '12px 15px',
            borderBottom: '1px solid var(--border-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            background: 'var(--bg-surface)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <Sparkles size={17} color="var(--accent-highlight)" />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Gemini 意国医药财税导师</div>
              <div
                id="tutor-mode-status"
                className="mono"
                style={{
                  fontSize: 11,
                  color: 'var(--ink-muted)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {effectiveMode === 'gas'
                  ? `GAS 代理 · ${resolveModelId(settings)}`
                  : effectiveMode === 'direct'
                    ? `API 直连 · ${resolveModelId(settings)}`
                    : '未配置本机 Key（点右侧齿轮填写）'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button
              type="button"
              id="btn-tutor-open-settings"
              className="btn btn-sm btn-ghost"
              onClick={onOpenSettings}
              title="配置 API Key"
            >
              <Settings size={15} />
            </button>
            <button
              type="button"
              id="btn-tutor-clear"
              className="btn btn-sm btn-ghost"
              onClick={() => {
                setErrorMsg(null);
                setLastFailedQuestion(null);
                setNeedsKeyHint(false);
                onClearHistory();
              }}
              title="清空对话"
            >
              <Trash2 size={15} />
            </button>
            <button
              type="button"
              id="btn-close-tutor"
              className="btn btn-sm btn-ghost"
              onClick={onClose}
              aria-label="关闭导师面板"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Active Context & Answer Language Strip */}
        <div
          style={{
            padding: '9px 14px',
            background: 'var(--bg-subtle)',
            borderBottom: '1px solid var(--border-hairline)',
            display: 'flex',
            flexDirection: 'column',
            gap: 7,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span className="tag tag-navy" style={{ maxWidth: '64%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              上下文：{contextLabel}
            </span>

            <div className="lang-segmented">
              <button
                type="button"
                className={settings.answerLang === 'bilingual' ? 'active' : ''}
                onClick={() => onUpdateSettings({ answerLang: 'bilingual' })}
              >
                双语
              </button>
              <button
                type="button"
                className={settings.answerLang === 'zh' ? 'active' : ''}
                onClick={() => onUpdateSettings({ answerLang: 'zh' })}
              >
                中文
              </button>
              <button
                type="button"
                className={settings.answerLang === 'it' ? 'active' : ''}
                onClick={() => onUpdateSettings({ answerLang: 'it' })}
              >
                IT
              </button>
            </div>
          </div>

          {/* EEA Privacy Reminder */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 11, color: 'var(--ink-muted)', lineHeight: 1.4 }}>
            <ShieldAlert size={13} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              合规提醒：若使用 Google AI Studio 免费 Key，请勿粘贴贵司真实合同、发票号或员工隐私数据，仅就通用准则、法条与脱敏示例提问。
            </span>
          </div>

          {/* Persistent quick follow-up drawer trigger when history already has messages */}
          {history.length > 0 && suggestedPrompts.length > 0 && (
            <div>
              <button
                type="button"
                id="btn-toggle-quick-prompts"
                className="btn btn-sm"
                style={{
                  width: '100%',
                  justifyContent: 'space-between',
                  fontSize: 11.5,
                  padding: '5px 9px',
                }}
                onClick={() => setShowQuickPrompts((prev) => !prev)}
              >
                <span>本页推荐追问（点击直接站内作答 · {suggestedPrompts.length}）</span>
                {showQuickPrompts ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
              {showQuickPrompts && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 6 }}>
                  {suggestedPrompts.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={loading}
                      onClick={() => void sendQuestionInApp(q, true)}
                      style={{
                        padding: '7px 9px',
                        borderRadius: 6,
                        border: '1px solid var(--border-hairline)',
                        background: 'var(--bg-surface)',
                        textAlign: 'left',
                        fontSize: 12,
                        color: 'var(--ink-primary)',
                        cursor: loading ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Chat History & Quick Chips */}
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {history.length === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="card-subtle" style={{ padding: 12, fontSize: 13 }}>
                <strong>已就绪：</strong> 提问时我会自动带入您当前的页面背景（
                <span style={{ color: 'var(--accent-navy-ink)' }}>{contextLabel}</span>
                ）以及您的业务模型（依诺肝素 S.r.l.、SAP 0L/Z1、2027 并行、DPC 转零售）。
                {!canAnswerInApp && (
                  <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={onOpenSettings}
                    >
                      <KeyRound size={13} />
                      <span>填入免费 Gemini API Key</span>
                    </button>
                  </div>
                )}
              </div>

              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 6 }}>
                  推荐提问（点击直接在对话框内回答）：
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {suggestedPrompts.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="suggested-prompt-btn"
                      disabled={loading}
                      onClick={() => void sendQuestionInApp(q, true)}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 6,
                        border: '1px solid var(--border-hairline)',
                        background: 'var(--bg-surface)',
                        textAlign: 'left',
                        fontSize: 12.5,
                        color: 'var(--ink-primary)',
                        cursor: loading ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {history.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'stretch',
                  maxWidth: isUser ? '88%' : '100%',
                  background: isUser ? 'var(--accent-navy)' : 'var(--bg-subtle)',
                  color: isUser ? 'var(--ink-inverse)' : 'var(--ink-primary)',
                  padding: isUser ? '9px 12px' : '11px 13px',
                  borderRadius: 9,
                  border: isUser ? 'none' : '1px solid var(--border-hairline)',
                  fontSize: 13.5,
                }}
              >
                {isUser ? (
                  <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                ) : (
                  <>
                    <SafeMarkdown content={msg.text} />
                    <div
                      style={{
                        marginTop: 8,
                        paddingTop: 6,
                        borderTop: '1px solid var(--border-hairline)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                        {msg.contextLabel}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost"
                        onClick={() => handleSaveReply(idx, msg.text, msg.contextLabel)}
                      >
                        {savedId === msg.id ? <Check size={13} /> : <BookmarkPlus size={13} />}
                        <span>{savedId === msg.id ? '已存入笔记' : '收藏笔记'}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {loading && (
            <div
              className="card-subtle"
              style={{
                padding: '11px 13px',
                fontSize: 13.5,
                border: '1px solid var(--border-strong)',
              }}
            >
              {streamingText ? (
                <SafeMarkdown content={streamingText} />
              ) : (
                <div style={{ color: 'var(--ink-secondary)', fontSize: 13 }}>
                  Gemini 正在结合意大利 OIC / TUIR / SAP 0L-Z1 架构思考（已等待{' '}
                  <span className="mono">{elapsedSec}s</span>）…
                </div>
              )}

              <div
                style={{
                  marginTop: 8,
                  paddingTop: 6,
                  borderTop: '1px solid var(--border-hairline)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 11.5,
                  color: 'var(--ink-muted)',
                }}
              >
                <span>
                  {streamingText
                    ? `正在实时输出（${elapsedSec}s）…`
                    : '如等待较久，可点右侧停止并在设置中切至 gemini-3.8-flash'}
                </span>
                <button
                  type="button"
                  id="btn-tutor-stop"
                  className="btn btn-sm"
                  style={{ color: 'var(--accent-debit)', borderColor: 'var(--accent-debit)' }}
                  onClick={handleStop}
                >
                  <Square size={12} />
                  <span>停止生成</span>
                </button>
              </div>
            </div>
          )}

          {needsKeyHint && !canAnswerInApp && (
            <div id="tutor-needs-key-callout" className="callout callout-info" style={{ fontSize: 12.5 }}>
              <div>
                <strong>需要配置 API Key 才能在当前对话框内直答：</strong>
                当前浏览器尚未填写 Gemini API Key（或仅设置了外部网页版跳转）。问题已为您填入下方输入框，填写一次免费 API Key 后即可站内实时流式回答，无需跳转离开！
              </div>
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  id="btn-tutor-inline-open-settings"
                  className="btn btn-sm btn-primary"
                  onClick={onOpenSettings}
                >
                  <KeyRound size={12} />
                  <span>立即填入 API Key</span>
                </button>
                <button
                  type="button"
                  id="btn-tutor-inline-external"
                  className="btn btn-sm"
                  onClick={() => handleOpenExternalGemini(draft)}
                >
                  <ExternalLink size={12} />
                  <span>仅这次复制并打开 Gemini 网页版</span>
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div id="tutor-error-callout" className="callout callout-warn" style={{ fontSize: 12.5 }}>
              <div>
                <strong>提示：</strong>
                {errorMsg}
              </div>
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {lastFailedQuestion && (
                  <button
                    type="button"
                    id="btn-tutor-retry"
                    className="btn btn-sm btn-primary"
                    onClick={() => void sendQuestionInApp(lastFailedQuestion, true)}
                  >
                    <RotateCcw size={12} />
                    <span>重试一次</span>
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={onOpenSettings}
                >
                  <Settings size={12} />
                  <span>去设置切换模型 / 思考深度</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Input Composer */}
        <div
          style={{
            padding: '10px 12px',
            borderTop: '1px solid var(--border-hairline)',
            background: 'var(--bg-surface)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {copiedJump && (
            <div style={{ fontSize: 11.5, color: 'var(--accent-credit)', fontWeight: 600 }}>
              已将当前课程上下文 + 提问复制到剪贴板，在打开的 Gemini 网页版中直接粘贴即可！
            </div>
          )}

          <textarea
            id="tutor-question-input"
            className="textarea"
            rows={2}
            placeholder="输入您的意国账务、报税、SAP 0L/Z1 或 Payback 疑问（Enter 发送，Shift+Enter 换行）…"
            value={draft}
            onChange={(e) => onDraftChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void sendQuestionInApp(draft, false);
              }
            }}
          />

          <div style={{ display: 'flex', gap: 7, justifyContent: 'space-between', alignItems: 'center' }}>
            {canAnswerInApp ? (
              <span style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                Enter 发送 · Shift+Enter 换行
              </span>
            ) : (
              <button
                type="button"
                id="btn-tutor-external-gemini"
                className="btn btn-sm"
                onClick={() => handleOpenExternalGemini()}
                title="无需 API Key：自动复制含上下文的提问并跳转到您的 Google 账号 Gemini 网页版"
              >
                <ExternalLink size={13} />
                <span>免 Key 去 Gemini 网页版</span>
              </button>
            )}

            {loading ? (
              <button
                type="button"
                className="btn btn-sm"
                style={{ color: 'var(--accent-debit)', borderColor: 'var(--accent-debit)' }}
                onClick={handleStop}
              >
                <Square size={12} />
                <span>停止 ({elapsedSec}s)</span>
              </button>
            ) : (
              <button
                type="button"
                id="btn-tutor-send"
                className="btn btn-sm btn-primary"
                disabled={!draft.trim()}
                onClick={() => void sendQuestionInApp(draft, false)}
              >
                <Send size={13} />
                <span>{canAnswerInApp ? '发送提问' : '站内提问（需先配 Key）'}</span>
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
