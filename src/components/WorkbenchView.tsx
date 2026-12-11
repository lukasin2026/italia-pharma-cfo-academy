import {
  AlertCircle,
  BookMarked,
  Calendar,
  Check,
  CheckSquare,
  ClipboardList,
  Copy,
  GitCompare,
  MessageSquareText,
  Search,
  Square,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { GAAP_DIFF_MATRIX } from '../data/gaapMatrix';
import { COMM_SCRIPTS, GLOSSARY_TERMS } from '../data/glossaryData';
import {
  ANOMALY_CASES,
  CLOSE_CHECKLIST_TASKS,
  KEY_CLOSE_ACCOUNTS,
} from '../data/monthlyCloseData';
import { TAX_CALENDAR_ITEMS } from '../data/taxCalendar';
import type { LanguageMode, UserState, WorkbenchTab } from '../types/finance';
import { renderFormattedText } from '../utils/formatText';
import { BilingualBlock } from './BilingualBlock';

interface WorkbenchViewProps {
  activeSubTab: WorkbenchTab;
  onSubTabChange: (tab: WorkbenchTab) => void;
  userState: UserState;
  languageMode: LanguageMode;
  onToggleCloseTask: (taskId: string) => void;
  onSolveAnomaly: (caseId: string, optionIdx: number) => void;
  onAskGemini: (question: string) => void;
}

const MONTHS = [
  { num: 0, label: '全年' },
  { num: 1, label: '1月' },
  { num: 2, label: '2月' },
  { num: 3, label: '3月' },
  { num: 4, label: '4月' },
  { num: 5, label: '5月' },
  { num: 6, label: '6月' },
  { num: 7, label: '7月' },
  { num: 8, label: '8月' },
  { num: 9, label: '9月' },
  { num: 10, label: '10月' },
  { num: 11, label: '11月' },
  { num: 12, label: '12月' },
];

export function WorkbenchView({
  activeSubTab,
  onSubTabChange,
  userState,
  languageMode,
  onToggleCloseTask,
  onSolveAnomaly,
  onAskGemini,
}: WorkbenchViewProps) {
  const [gaapSearch, setGaapSearch] = useState('');
  const [gaapCat, setGaapCat] = useState<string>('all');

  const [calMonth, setCalMonth] = useState<number>(0);
  const [calCat, setCalCat] = useState<string>('all');

  const [glossarySearch, setGlossarySearch] = useState('');
  const [glossaryCat, setGlossaryCat] = useState<string>('all');
  const [copiedScriptId, setCopiedScriptId] = useState<string | null>(null);

  const filteredGaap = useMemo(() => {
    const q = gaapSearch.trim().toLowerCase();
    return GAAP_DIFF_MATRIX.filter((item) => {
      if (gaapCat !== 'all' && item.category !== gaapCat) return false;
      if (!q) return true;
      return (
        item.topic.zh.toLowerCase().includes(q) ||
        item.topic.it.toLowerCase().includes(q) ||
        item.oic0L.zh.toLowerCase().includes(q) ||
        item.oic0L.it.toLowerCase().includes(q) ||
        item.taxRule.zh.toLowerCase().includes(q) ||
        item.taxRule.it.toLowerCase().includes(q) ||
        item.ifrsZ1.zh.toLowerCase().includes(q) ||
        item.ifrsZ1.it.toLowerCase().includes(q) ||
        item.dtaImpact.toLowerCase().includes(q) ||
        item.sapConfigTip.toLowerCase().includes(q)
      );
    });
  }, [gaapSearch, gaapCat]);

  const filteredCalendar = useMemo(() => {
    return TAX_CALENDAR_ITEMS.filter((item) => {
      if (calMonth !== 0 && item.month !== calMonth && !item.recurringMonthly) return false;
      if (calCat !== 'all' && item.category !== calCat) return false;
      return true;
    }).sort((a, b) => a.month - b.month);
  }, [calMonth, calCat]);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((g) => {
      if (glossaryCat !== 'all' && g.category !== glossaryCat) return false;
      if (!q) return true;
      return (
        g.itTerm.toLowerCase().includes(q) ||
        g.zhTerm.toLowerCase().includes(q) ||
        g.explanationZh.toLowerCase().includes(q) ||
        g.explanationIt.toLowerCase().includes(q)
      );
    });
  }, [glossarySearch, glossaryCat]);

  const copyScript = (id: string, body: string) => {
    navigator.clipboard?.writeText(body).catch(() => undefined);
    setCopiedScriptId(id);
    window.setTimeout(() => setCopiedScriptId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <header className="page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="page-title">
            {languageMode === 'it'
              ? 'Strumenti Operativi CFO: 0L/Tax/Z1, Scadenziario e Chiusura Mensile'
              : '财经负责人实战合规工作台'}
          </h1>
          <p className="page-subtitle">
            {languageMode === 'it'
              ? 'Matrice differenze contabili/fiscali, calendario F24/AIFA/TP, check-list chiusura e casi pratici di anomaly detection.'
              : '随时查阅：三准则差异矩阵、全年报税与合规日历、月结重点科目与 2027 对账清单、双语词典与邮件模板。'}
          </p>
        </div>
      </header>

      <div className="subtabs">
        <button
          type="button"
          id="wb-tab-gaap"
          className={`subtab-btn ${activeSubTab === 'gaap' ? 'active' : ''}`}
          onClick={() => onSubTabChange('gaap')}
        >
          <GitCompare size={15} />
          <span>0L / 税法 / Z1 差异矩阵</span>
        </button>
        <button
          type="button"
          id="wb-tab-calendar"
          className={`subtab-btn ${activeSubTab === 'calendar' ? 'active' : ''}`}
          onClick={() => onSubTabChange('calendar')}
        >
          <Calendar size={15} />
          <span>意大利医药财税日历</span>
        </button>
        <button
          type="button"
          id="wb-tab-close"
          className={`subtab-btn ${activeSubTab === 'close' ? 'active' : ''}`}
          onClick={() => onSubTabChange('close')}
        >
          <ClipboardList size={15} />
          <span>月结管控 & 异动破案</span>
        </button>
        <button
          type="button"
          id="wb-tab-glossary"
          className={`subtab-btn ${activeSubTab === 'glossary' ? 'active' : ''}`}
          onClick={() => onSubTabChange('glossary')}
        >
          <BookMarked size={15} />
          <span>双语词典 & 意语邮件</span>
        </button>
      </div>

      {/* 1. GAAP Matrix */}
      {activeSubTab === 'gaap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ padding: 14, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 240px' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
              />
              <input
                type="text"
                className="input"
                style={{ paddingLeft: 32 }}
                placeholder="搜索关键词（如 IFRS 16, Payback, 坏账, 汇率, DTA）…"
                value={gaapSearch}
                onChange={(e) => setGaapSearch(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[
                { id: 'all', label: '全部 12 项' },
                { id: 'revenue', label: '收入与渠道' },
                { id: 'inventory', label: '存货与成本' },
                { id: 'assets', label: '资产与租赁' },
                { id: 'provisions', label: '薪酬与准备金' },
                { id: 'tax_fx', label: '税务与外币' },
                { id: 'related', label: '关联与列报' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`btn btn-sm ${gaapCat === cat.id ? 'btn-primary' : ''}`}
                  onClick={() => setGaapCat(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filteredGaap.map((item) => (
              <article key={item.id} className="card" style={{ padding: 16 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <div>
                    <span className="tag tag-navy" style={{ marginRight: 8 }}>
                      {languageMode === 'it' ? item.categoryLabel.it : item.categoryLabel.zh}
                    </span>
                    <strong style={{ fontSize: 16 }}>
                      {languageMode === 'it' ? item.topic.it : item.topic.zh}
                    </strong>
                    {languageMode === 'bilingual' && (
                      <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                        {item.topic.it}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      onAskGemini(
                        `请结合 SAP 0L/Z1 平行账和 2027 双轨对账，用实例说明「${item.topic.zh}」在三方口径（OIC、税法、IFRS）下月结该怎么过账才不出错？`
                      )
                    }
                  >
                    <MessageSquareText size={13} />
                    <span>问 Gemini 细节</span>
                  </button>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: 10,
                  }}
                >
                  <div className="card-subtle" style={{ padding: 11 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-navy-ink)', marginBottom: 4 }}>
                      0L · 意大利法定 OIC
                    </div>
                    <BilingualBlock text={item.oic0L} mode={languageMode} />
                  </div>
                  <div className="card-subtle" style={{ padding: 11 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-tax)', marginBottom: 4 }}>
                      意大利税法 (IRES/IRAP/IVA)
                    </div>
                    <BilingualBlock text={item.taxRule} mode={languageMode} />
                  </div>
                  <div className="card-subtle" style={{ padding: 11 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-warn)', marginBottom: 4 }}>
                      Z1 · 集团合并 IFRS
                    </div>
                    <BilingualBlock text={item.ifrsZ1} mode={languageMode} />
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 12,
                    fontSize: 12.5,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <span>
                    <strong>递延税 DTA/DTL：</strong>
                    {item.dtaImpact}
                  </span>
                  <span>
                    <strong>SAP 配置：</strong>
                    {item.sapConfigTip}
                  </span>
                  <span style={{ color: 'var(--accent-debit)' }}>
                    <strong>2027 对账避坑：</strong>
                    {languageMode === 'it' ? item.parallelRunRisk.it : item.parallelRunRisk.zh}
                  </span>
                </div>
              </article>
            ))}
            {filteredGaap.length === 0 && (
              <div className="card empty-state-card">
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>未找到匹配的准则差异条目</div>
                <button
                  type="button"
                  id="btn-reset-gaap-filter"
                  className="btn btn-sm"
                  onClick={() => {
                    setGaapSearch('');
                    setGaapCat('all');
                  }}
                >
                  重置搜索与分类筛选
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Tax Calendar */}
      {activeSubTab === 'calendar' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {MONTHS.map((m) => (
                <button
                  key={m.num}
                  type="button"
                  className={`btn btn-sm ${calMonth === m.num ? 'btn-primary' : ''}`}
                  onClick={() => setCalMonth(m.num)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[
                { id: 'all', label: '全税种/合规' },
                { id: 'IVA', label: 'IVA 增值税' },
                { id: 'IRES_IRAP', label: 'IRES / IRAP' },
                { id: 'WHT_PAYROLL', label: '代扣税 & 薪资 TFR' },
                { id: 'BILANCIO_AIFA', label: '财报 & AIFA 5%' },
                { id: 'TP_BOOKS', label: 'TP 时间戳 & 法定账簿' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`btn btn-sm ${calCat === c.id ? 'btn-accent' : ''}`}
                  onClick={() => setCalCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredCalendar.map((item) => (
              <div
                key={item.id}
                className="card"
                style={{
                  padding: 15,
                  borderLeft: `4px solid ${
                    item.riskLevel === 'high' ? 'var(--accent-debit)' : 'var(--accent-tax)'
                  }`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    <span className="tag tag-navy mono">{item.dayLabel}</span>
                    {item.recurringMonthly && (
                      <span className="tag tag-credit">每月循环</span>
                    )}
                    <span className={`tag ${item.riskLevel === 'high' ? 'tag-debit' : 'tag-tax'}`}>
                      {item.riskLevel === 'high' ? '高风险红线' : '常规监管节点'}
                    </span>
                    <span className="tag mono">F24: {item.f24Code}</span>
                    <span className="tag mono">{item.legalBasis}</span>
                  </div>

                  <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {languageMode === 'it' ? item.frequency.it : item.frequency.zh}
                  </span>
                </div>

                <h3 style={{ fontSize: 16, marginTop: 8 }}>
                  {languageMode === 'it' ? item.title.it : item.title.zh}
                </h3>
                {languageMode === 'bilingual' && (
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {item.title.it}
                  </div>
                )}

                <div style={{ marginTop: 8, fontSize: 13.5 }}>
                  <BilingualBlock text={item.pharmaNote} mode={languageMode} />
                </div>
              </div>
            ))}
            {filteredCalendar.length === 0 && (
              <div className="card empty-state-card">
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>该月与税种筛选下暂无专项节点</div>
                <button
                  type="button"
                  id="btn-reset-calendar-filter"
                  className="btn btn-sm"
                  onClick={() => {
                    setCalMonth(0);
                    setCalCat('all');
                  }}
                >
                  重置日历筛选（查看全年）
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Monthly Close & Anomaly Detection */}
      {activeSubTab === 'close' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Checklist */}
          <section className="card" style={{ padding: 18 }}>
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
              <div>
                <h2 style={{ fontSize: 17 }}>D-2 至 D+5 月结作战 & 2027 并行对账打卡表</h2>
                <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  勾选状态自动保存在本地浏览器，可用于每月月末逐项放行。
                </p>
              </div>
              <span className="tag tag-credit mono">
                已完成 {userState.checkedCloseTasks.length}/{CLOSE_CHECKLIST_TASKS.length}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {CLOSE_CHECKLIST_TASKS.map((task) => {
                const checked = userState.checkedCloseTasks.includes(task.id);
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => onToggleCloseTask(task.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 6,
                      border: '1px solid var(--border-hairline)',
                      background: checked ? 'var(--accent-credit-soft)' : 'var(--bg-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ marginTop: 2 }}>
                        {checked ? (
                          <CheckSquare size={17} color="var(--accent-credit)" />
                        ) : (
                          <Square size={17} color="var(--ink-muted)" />
                        )}
                      </span>
                      <div>
                        <span className="tag tag-navy mono" style={{ marginRight: 7 }}>
                          {task.daySlot}
                        </span>
                        <span
                          style={{
                            fontWeight: 600,
                            fontSize: 13.5,
                            textDecoration: checked ? 'line-through' : 'none',
                          }}
                        >
                          {languageMode === 'it' ? task.title.it : task.title.zh}
                        </span>
                        {languageMode === 'bilingual' && (
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>
                            {task.title.it}
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>
                        {task.sapCheck}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{task.owner}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Top 10 Key Accounts */}
          <section className="card" style={{ padding: 18 }}>
            <h2 style={{ fontSize: 17, marginBottom: 10 }}>
              月结必查十大重点科目与异常波动预警表 · 10 Conti Critici
            </h2>
            <div className="table-scroll">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>CEE 报表行 & SAP 范围</th>
                    <th>正常波动基线</th>
                    <th>异常预警信号 (Red Flag)</th>
                    <th>定量穿透方法</th>
                  </tr>
                </thead>
                <tbody>
                  {KEY_CLOSE_ACCOUNTS.map((acc) => (
                    <tr key={acc.id}>
                      <td>
                        <span className="tag tag-navy mono">{acc.ceeCode}</span>
                        <div style={{ fontWeight: 700, marginTop: 5 }}>
                          {languageMode === 'it' ? acc.accountTitle.it : acc.accountTitle.zh}
                        </div>
                        <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                          GL: {acc.sapRange}
                        </div>
                      </td>
                      <td style={{ fontSize: 12.5 }}>
                        {renderFormattedText(
                          languageMode === 'it' ? acc.normalPattern.it : acc.normalPattern.zh
                        )}
                      </td>
                      <td style={{ fontSize: 12.5, color: 'var(--accent-debit)' }}>
                        {renderFormattedText(
                          languageMode === 'it' ? acc.redFlagTrigger.it : acc.redFlagTrigger.zh
                        )}
                      </td>
                      <td style={{ fontSize: 12.5 }}>
                        {renderFormattedText(
                          languageMode === 'it' ? acc.diagnosticMethod.it : acc.diagnosticMethod.zh
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Interactive Anomaly Detective Cases */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 7 }}>
              <AlertCircle size={18} color="var(--accent-debit)" />
              <span>月结异常数据侦探演练 · Casi Pratici di Anomaly Detection</span>
            </h2>

            {ANOMALY_CASES.map((c) => {
              const chosen = userState.solvedAnomalies[c.id];
              const answered = typeof chosen === 'number';
              const isRight = chosen === c.correctIndex;

              return (
                <div key={c.id} className="card" style={{ padding: 18 }}>
                  <h3 style={{ fontSize: 16 }}>
                    {languageMode === 'it' ? c.title.it : c.title.zh}
                  </h3>
                  <div style={{ marginTop: 6 }}>
                    <BilingualBlock text={c.symptom} mode={languageMode} />
                  </div>

                  <div className="table-scroll" style={{ marginTop: 12 }}>
                    <table className="ledger-table">
                      <thead>
                        <tr>
                          <th>对比科目指标</th>
                          <th style={{ textAlign: 'right' }}>上月正常基准</th>
                          <th style={{ textAlign: 'right' }}>本月异常数值</th>
                        </tr>
                      </thead>
                      <tbody>
                        {c.metricsSnippet.map((m, idx) => (
                          <tr key={idx}>
                            <td>{m.label}</td>
                            <td className="num" style={{ textAlign: 'right' }}>
                              {m.prior}
                            </td>
                            <td className="num" style={{ textAlign: 'right', fontWeight: 700 }}>
                              {m.current}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 12 }}>
                    {c.options.map((opt, idx) => {
                      const selected = chosen === idx;
                      const correctOpt = idx === c.correctIndex;
                      let border = '1px solid var(--border-strong)';
                      let bg = 'var(--bg-surface)';
                      if (answered) {
                        if (correctOpt) {
                          border = '1.5px solid var(--accent-credit)';
                          bg = 'var(--accent-credit-soft)';
                        } else if (selected) {
                          border = '1.5px solid var(--accent-debit)';
                          bg = 'var(--accent-debit-soft)';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onSolveAnomaly(c.id, idx)}
                          style={{
                            padding: '9px 12px',
                            borderRadius: 6,
                            border,
                            background: bg,
                            textAlign: 'left',
                            fontSize: 13,
                          }}
                        >
                          <strong className="mono" style={{ marginRight: 6 }}>
                            {String.fromCharCode(65 + idx)}.
                          </strong>
                          {languageMode === 'it' ? opt.it : opt.zh}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`callout ${isRight ? 'callout-tip' : 'callout-warn'}`}
                      style={{ marginTop: 12 }}
                    >
                      <BilingualBlock text={c.cfoWalkthrough} mode={languageMode} />
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        </div>
      )}

      {/* 4. Glossary & Scripts */}
      {activeSubTab === 'glossary' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Italian Ready-to-Use Email Scripts */}
          <section className="card" style={{ padding: 18 }}>
            <h2 style={{ fontSize: 17, marginBottom: 10 }}>
              意语专业沟通与邮件模板 · Modelli Email Pronti (可一键复制)
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 12 }}>
              {COMM_SCRIPTS.map((scr) => {
                const copied = copiedScriptId === scr.id;
                return (
                  <div key={scr.id} className="card-subtle" style={{ padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                        <span className="tag tag-navy">{scr.recipient}</span>
                        <button
                          type="button"
                          className="btn btn-sm"
                          style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                          onClick={() => copyScript(scr.id, scr.italianBody)}
                        >
                          {copied ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copied ? '已复制' : '复制正文'}</span>
                        </button>
                      </div>
                      <h3 style={{ fontSize: 14.5, marginTop: 8 }}>
                        {languageMode === 'it' ? scr.title.it : scr.title.zh}
                      </h3>
                      <p style={{ fontSize: 12, color: 'var(--ink-secondary)', marginTop: 4 }}>
                        {scr.contextZh}
                      </p>
                      <pre
                        style={{
                          marginTop: 8,
                          padding: 10,
                          borderRadius: 6,
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-hairline)',
                          fontFamily: 'var(--font-sans)',
                          fontSize: 12,
                          whiteSpace: 'pre-wrap',
                          lineHeight: 1.5,
                        }}
                      >
                        {scr.italianBody}
                      </pre>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Searchable Bilingual Glossary */}
          <section className="card" style={{ padding: 18 }}>
            <h2 style={{ fontSize: 17, marginBottom: 10 }}>
              中意双语医药财税词典 · Glossario (42 条核心术语)
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div style={{ position: 'relative', flex: '1 1 240px' }}>
                <Search
                  size={15}
                  style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
                />
                <input
                  type="text"
                  className="input"
                  style={{ paddingLeft: 32 }}
                  placeholder="搜索意语词条或中文关键词（如 NSO, Split, B.11, TD18）…"
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['all', 'Accounting', 'Tax', 'Pharma', 'SAP', 'Audit'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`btn btn-sm ${glossaryCat === cat ? 'btn-primary' : ''}`}
                    onClick={() => setGlossaryCat(cat)}
                  >
                    {cat === 'all' ? '全部' : cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 10 }}>
              {filteredGlossary.map((g) => (
                <div key={g.id} className="card-subtle" style={{ padding: 13 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <span className="tag">{g.category}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginTop: 6, color: 'var(--accent-navy-ink)' }}>
                    {g.itTerm}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, marginTop: 2 }}>{g.zhTerm}</div>
                  <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 6 }}>
                    {languageMode === 'it' ? g.explanationIt : g.explanationZh}
                  </p>
                  {languageMode === 'bilingual' && (
                    <p style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 4 }}>
                      {g.explanationIt}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {filteredGlossary.length === 0 && (
              <div className="empty-state-card" style={{ paddingTop: 18 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>未找到匹配的术语词条</div>
                <button
                  type="button"
                  id="btn-reset-glossary-filter"
                  className="btn btn-sm"
                  onClick={() => {
                    setGlossarySearch('');
                    setGlossaryCat('all');
                  }}
                >
                  重置词典搜索与分类
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
