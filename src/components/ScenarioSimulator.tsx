import { AlertTriangle, ArrowRightLeft, Calculator, MessageSquareText } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BUSINESS_SCENARIOS } from '../data/businessScenarios';
import { STATEMENT_SCHEMA } from '../data/statementSchema';
import type { BusinessScenario, LanguageMode } from '../types/finance';
import { BilingualBlock } from './BilingualBlock';

interface ScenarioSimulatorProps {
  selectedScenarioId: string;
  onSelectScenario: (id: string) => void;
  languageMode: LanguageMode;
  onAskGemini: (question: string) => void;
}

type SimMode = 'mapper' | 'dpc_retail';

function formatEur(n: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);
}

function formatSignedEur(n: number): string {
  const rounded = Math.round(n);
  if (rounded === 0) return '0 €';
  const prefix = rounded > 0 ? '+' : '-';
  return `${prefix}${formatEur(Math.abs(rounded))}`;
}

export function ScenarioSimulator({
  selectedScenarioId,
  onSelectScenario,
  languageMode,
  onAskGemini,
}: ScenarioSimulatorProps) {
  const [simMode, setSimMode] = useState<SimMode>('mapper');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [selectedLineId, setSelectedLineId] = useState<string | null>(null);
  const [statementLedger, setStatementLedger] = useState<'0L' | 'Z1'>('0L');

  // DPC -> Retail Simulator State (100% anonymized illustrative pharma metrics)
  const [annualPacks, setAnnualPacks] = useState<number>(200000);
  const [currentDpcShare, setCurrentDpcShare] = useState<number>(75);
  const [targetDpcShare, setTargetDpcShare] = useState<number>(30);
  const [dpcGrossAsp, setDpcGrossAsp] = useState<number>(9.5);
  const [retailExFactory, setRetailExFactory] = useState<number>(13.5);
  const [unitCogs, setUnitCogs] = useState<number>(5.0);
  const [hospPaybackRate, setHospPaybackRate] = useState<number>(13);
  const [retailDiscountRate, setRetailDiscountRate] = useState<number>(8);
  const [dsoAsl, setDsoAsl] = useState<number>(110);
  const [dsoGrossista, setDsoGrossista] = useState<number>(50);

  const filteredScenarios = BUSINESS_SCENARIOS.filter(
    (s) => catFilter === 'all' || s.category === catFilter
  );

  const activeScenario: BusinessScenario =
    BUSINESS_SCENARIOS.find((s) => s.id === selectedScenarioId) || BUSINESS_SCENARIOS[0];

  const handleChooseScenario = (id: string) => {
    onSelectScenario(id);
    setSelectedLineId(null);
  };

  // Compute signed net statement impacts across active ledger OR focused single line
  const impactMap = useMemo(() => {
    const map = new Map<
      string,
      { netAmount: number; lineCount: number; active: boolean; ledgerTag?: '0L+Z1' | '0L' | 'Z1' }
    >();

    if (selectedLineId) {
      const focusedLine = activeScenario.journalLines.find((l) => l.id === selectedLineId);
      if (focusedLine) {
        const signed = focusedLine.impactSign === '+' ? focusedLine.amountEur : -focusedLine.amountEur;
        for (const stId of focusedLine.mappedStatementIds) {
          map.set(stId, {
            netAmount: signed,
            lineCount: 1,
            active: true,
            ledgerTag: focusedLine.ledger,
          });
        }
      }
      return map;
    }

    for (const line of activeScenario.journalLines) {
      const matchesLedger =
        statementLedger === '0L'
          ? line.ledger === '0L+Z1' || line.ledger === '0L'
          : line.ledger === '0L+Z1' || line.ledger === 'Z1';
      if (!matchesLedger) continue;

      const signed = line.impactSign === '+' ? line.amountEur : -line.amountEur;
      for (const stId of line.mappedStatementIds) {
        const prev = map.get(stId);
        map.set(stId, {
          netAmount: (prev ? prev.netAmount : 0) + signed,
          lineCount: (prev ? prev.lineCount : 0) + 1,
          active: false,
        });
      }
    }
    return map;
  }, [activeScenario, selectedLineId, statementLedger]);

  const spLines = STATEMENT_SCHEMA.filter((s) => s.statement === 'SP');
  const ceLines = STATEMENT_SCHEMA.filter((s) => s.statement === 'CE');

  // DPC -> Retail Simulation calculation
  const simCalc = useMemo(() => {
    const runScenario = (dpcPct: number) => {
      const dpcUnits = annualPacks * (dpcPct / 100);
      const retailUnits = annualPacks - dpcUnits;

      const dpcGrossRev = dpcUnits * dpcGrossAsp;
      const dpcPayback = dpcGrossRev * (hospPaybackRate / 100);
      const dpcNetRev = dpcGrossRev - dpcPayback;

      const retailGrossRev = retailUnits * retailExFactory;
      const retailDiscounts = retailGrossRev * (retailDiscountRate / 100);
      const retailPostDiscount = retailGrossRev - retailDiscounts;
      const retailPayback183 = retailPostDiscount * 0.0183;
      const retailAssinde = retailPostDiscount * 0.015; // illustrative 1.5% Assinde expiry reserve
      const retailNetRev = retailPostDiscount - retailPayback183 - retailAssinde;

      const totalNetRev = dpcNetRev + retailNetRev;
      const totalCogs = annualPacks * unitCogs;
      const grossMargin = totalNetRev - totalCogs;
      const grossMarginPct = totalNetRev > 0 ? (grossMargin / totalNetRev) * 100 : 0;

      // IVA Cash Flow: DPC = Split Payment (€0 IVA collected); Retail = 10% IVA collected on invoiced value
      const cashIvaCollected = retailPostDiscount * 0.1;

      // Average Receivable Balance (Working Capital tied up)
      const totalInvoiced = dpcGrossRev + retailPostDiscount * 1.1;
      const dpcAr = (dpcGrossRev / 365) * dsoAsl;
      const retailAr = ((retailPostDiscount * 1.1) / 365) * dsoGrossista;
      const totalAr = dpcAr + retailAr;
      const blendedDso = totalInvoiced > 0 ? totalAr / (totalInvoiced / 365) : 0;

      return {
        dpcNetRev,
        retailNetRev,
        totalNetRev,
        totalPayback: dpcPayback + retailPayback183,
        grossMargin,
        grossMarginPct,
        cashIvaCollected,
        totalAr,
        blendedDso,
      };
    };

    const current = runScenario(currentDpcShare);
    const target = runScenario(targetDpcShare);
    return { current, target };
  }, [
    annualPacks,
    currentDpcShare,
    targetDpcShare,
    dpcGrossAsp,
    retailExFactory,
    unitCogs,
    hospPaybackRate,
    retailDiscountRate,
    dsoAsl,
    dsoGrossista,
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <header className="page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="page-title">
            {languageMode === 'it'
              ? 'Simulatore Scritture SAP 0L/Z1 e Modello DPC → Retail'
              : '业务分录 → 法定报表联动器 & DPC 转零售测算'}
          </h1>
          <p className="page-subtitle">
            {languageMode === 'it'
              ? 'Clicca su qualsiasi riga contabile per evidenziare le voci impattate nello Stato Patrimoniale (2424) e Conto Economico (2425).'
              : '点击任意一条借贷分录，右侧实时高亮资产负债表（2424）与损益表（2425）联动科目及 0L/Z1 准则差异。'}
          </p>
        </div>

        <div className="subtabs" style={{ marginBottom: 0 }}>
          <button
            type="button"
            id="sim-tab-mapper"
            className={`subtab-btn ${simMode === 'mapper' ? 'active' : ''}`}
            onClick={() => setSimMode('mapper')}
          >
            <Calculator size={15} />
            <span>分录 → SP/CE 联动 (10 场景)</span>
          </button>
          <button
            type="button"
            id="sim-tab-dpc"
            className={`subtab-btn ${simMode === 'dpc_retail' ? 'active' : ''}`}
            onClick={() => setSimMode('dpc_retail')}
          >
            <ArrowRightLeft size={15} />
            <span>DPC → 零售转型测算器</span>
          </button>
        </div>
      </header>

      {simMode === 'mapper' ? (
        <>
          {/* Scenario Category & Selector Strip */}
          <div className="card" style={{ padding: 14 }}>
            <div className="subtabs" style={{ marginBottom: 10 }}>
              {[
                { id: 'all', label: '全部 10 场景' },
                { id: 'procurement', label: '关联采购 (Extra/Intra-UE)' },
                { id: 'dpc', label: '公立招标 DD/DPC' },
                { id: 'retail', label: '药房零售 & Assinde' },
                { id: 'pharma_tax', label: 'Payback / 推广 / IVA TR' },
                { id: 'close_tp', label: '0L vs Z1 & 汇兑/TP' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`btn btn-sm ${catFilter === cat.id ? 'btn-primary' : ''}`}
                  onClick={() => setCatFilter(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {filteredScenarios.map((sc) => {
                const active = sc.id === activeScenario.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    id={`scenario-btn-${sc.code}`}
                    onClick={() => handleChooseScenario(sc.id)}
                    style={{
                      padding: '6px 11px',
                      borderRadius: 6,
                      border: active
                        ? '1.5px solid var(--accent-navy)'
                        : '1px solid var(--border-hairline)',
                      background: active ? 'var(--accent-navy-soft)' : 'var(--bg-subtle)',
                      color: active ? 'var(--accent-navy-ink)' : 'var(--ink-secondary)',
                      fontSize: 12.5,
                      fontWeight: active ? 700 : 500,
                      textAlign: 'left',
                    }}
                  >
                    <span className="mono" style={{ marginRight: 5 }}>
                      {sc.code}
                    </span>
                    {languageMode === 'it' ? sc.title.it : sc.title.zh}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Scenario Header + Flow Steps */}
          <div className="card" style={{ padding: 18 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <span className="tag tag-navy">{activeScenario.code}</span>
                <span className="tag">
                  {languageMode === 'it'
                    ? activeScenario.categoryLabel.it
                    : activeScenario.categoryLabel.zh}
                </span>
                {activeScenario.sapTcodes.map((tc) => (
                  <span key={tc} className="tag mono">
                    SAP: {tc}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-sm btn-accent"
                onClick={() =>
                  onAskGemini(
                    activeScenario.suggestedQuestions[0] ||
                      `请针对场景「${activeScenario.title.zh}」，详细解释为什么在 0L 和 Z1 下有以上分录及税务合规注意事项。`
                  )
                }
              >
                <MessageSquareText size={14} />
                <span>向 Gemini 追问本场景</span>
              </button>
            </div>

            <h2 style={{ fontSize: 20, marginTop: 10 }}>
              {languageMode === 'it' ? activeScenario.title.it : activeScenario.title.zh}
            </h2>
            {languageMode === 'bilingual' && (
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 2 }}>
                {activeScenario.title.it}
              </div>
            )}

            <div style={{ marginTop: 10 }}>
              <BilingualBlock text={activeScenario.summary} mode={languageMode} />
            </div>

            {/* Process Steps */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: 8,
                marginTop: 14,
              }}
            >
              {activeScenario.flowSteps.map((step, i) => (
                <div
                  key={i}
                  className="card-subtle"
                  style={{ padding: '9px 11px', fontSize: 12.5 }}
                >
                  <div style={{ fontWeight: 600 }}>
                    {languageMode === 'it' ? step.it : step.zh}
                  </div>
                  {languageMode === 'bilingual' && (
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                      {step.it}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Journal Entry Table + Live SP / CE Highlight Panels */}
          <div className="two-col-grid">
            {/* Left: Clickable Journal Lines */}
            <div className="card" style={{ padding: 16 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                  gap: 8,
                }}
              >
                <div>
                  <h3 style={{ fontSize: 16 }}>会计分录明细 · Scritture Contabili</h3>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    点击任意行单独高亮右侧报表映射科目
                  </div>
                </div>
                {selectedLineId && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setSelectedLineId(null)}
                  >
                    显示全部分录映射
                  </button>
                )}
              </div>

              <div className="table-scroll">
                <table className="ledger-table">
                  <thead>
                    <tr>
                      <th>方向/账套</th>
                      <th>科目与说明</th>
                      <th style={{ textAlign: 'right' }}>金额 EUR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeScenario.journalLines.map((line) => {
                      const selected = selectedLineId === line.id;
                      const isDare = line.side === 'DARE';
                      const matchesActiveLedger =
                        statementLedger === '0L'
                          ? line.ledger === '0L+Z1' || line.ledger === '0L'
                          : line.ledger === '0L+Z1' || line.ledger === 'Z1';
                      return (
                        <tr
                          key={line.id}
                          className={`ledger-row-clickable ${selected ? 'ledger-row-selected' : ''}`}
                          style={{
                            opacity: !selectedLineId && !matchesActiveLedger ? 0.58 : 1,
                          }}
                          onClick={() => setSelectedLineId(selected ? null : line.id)}
                        >
                          <td>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                              <span className={`tag mono ${isDare ? 'tag-debit' : 'tag-credit'}`}>
                                {isDare ? '借 DARE' : '贷 AVERE'}
                              </span>
                              <span
                                className={`tag mono ${
                                  line.ledger === 'Z1'
                                    ? 'tag-warn'
                                    : line.ledger === '0L'
                                      ? 'tag-navy'
                                      : ''
                                }`}
                              >
                                {line.ledger}
                              </span>
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>
                              <span className="mono" style={{ color: 'var(--ink-muted)', marginRight: 5 }}>
                                {line.accountCode}
                              </span>
                              {languageMode === 'it' ? line.accountNameIt : line.accountNameZh}
                            </div>
                            {languageMode === 'bilingual' && (
                              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                                {line.accountNameIt}
                              </div>
                            )}
                            <div style={{ fontSize: 12, color: 'var(--ink-secondary)', marginTop: 4 }}>
                              {languageMode === 'it' ? line.noteIt : line.noteZh}
                            </div>
                            <div style={{ marginTop: 4, display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                              <span className="tag mono" style={{ fontSize: 10.5 }}>
                                IVA: {line.taxCode}
                              </span>
                              <span className="tag mono" style={{ fontSize: 10.5 }}>
                                映射: {line.mappedStatementIds.join(', ')}
                              </span>
                            </div>
                          </td>
                          <td className="num" style={{ textAlign: 'right', fontWeight: 700, whiteSpace: 'nowrap' }}>
                            {formatEur(line.amountEur)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Live Highlighted SP & CE Statements */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                className="card-subtle"
                style={{
                  padding: '9px 12px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-secondary)' }}>
                  右侧报表统计口径 · Bilancio View:
                </span>
                <div className="lang-segmented">
                  <button
                    type="button"
                    id="mapper-ledger-0L"
                    className={statementLedger === '0L' ? 'active' : ''}
                    onClick={() => setStatementLedger('0L')}
                  >
                    0L 意大利法定 (OIC)
                  </button>
                  <button
                    type="button"
                    id="mapper-ledger-Z1"
                    className={statementLedger === 'Z1' ? 'active' : ''}
                    onClick={() => setStatementLedger('Z1')}
                  >
                    Z1 集团合并 (IFRS)
                  </button>
                </div>
              </div>

              <div className="card" style={{ padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <h3 style={{ fontSize: 15 }}>资产负债表 · Stato Patrimoniale (art. 2424)</h3>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    {statementLedger === '0L' ? '0L 法定格式净影响' : 'Z1 IFRS 调整视角'}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {spLines.map((row) => {
                    const hit = impactMap.get(row.id);
                    const impactClass = hit
                      ? Math.round(hit.netAmount) === 0
                        ? 'impact-neutral'
                        : hit.netAmount > 0
                          ? 'impact-pos'
                          : 'impact-neg'
                      : '';
                    const cls = [
                      'statement-row',
                      row.isSubtotal ? 'subtotal' : '',
                      impactClass,
                      hit?.active ? 'impact-active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <div key={row.id} className={cls}>
                        <div style={{ minWidth: 0 }}>
                          <span className="mono" style={{ fontWeight: 700, marginRight: 6 }}>
                            {row.code}
                          </span>
                          <span>{languageMode === 'it' ? row.itName : row.zhName}</span>
                        </div>
                        {hit && (
                          <span className="mono" style={{ fontWeight: 700, whiteSpace: 'nowrap', fontSize: 12 }}>
                            {Math.round(hit.netAmount) === 0
                              ? '±0 € (对冲归零)'
                              : formatSignedEur(hit.netAmount)}
                            {hit.ledgerTag ? ` · ${hit.ledgerTag}` : ''}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card" style={{ padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <h3 style={{ fontSize: 15 }}>法定损益表 · Conto Economico (art. 2425)</h3>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    {statementLedger === '0L' ? '0L 按性质列报' : 'Z1 调整口径'}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {ceLines.map((row) => {
                    const hit = impactMap.get(row.id);
                    const impactClass = hit
                      ? Math.round(hit.netAmount) === 0
                        ? 'impact-neutral'
                        : hit.netAmount > 0
                          ? 'impact-pos'
                          : 'impact-neg'
                      : '';
                    const cls = [
                      'statement-row',
                      row.isSubtotal ? 'subtotal' : '',
                      impactClass,
                      hit?.active ? 'impact-active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <div key={row.id} className={cls}>
                        <div style={{ minWidth: 0 }}>
                          <span className="mono" style={{ fontWeight: 700, marginRight: 6 }}>
                            {row.code}
                          </span>
                          <span>{languageMode === 'it' ? row.itName : row.zhName}</span>
                        </div>
                        {hit && (
                          <span className="mono" style={{ fontWeight: 700, whiteSpace: 'nowrap', fontSize: 12 }}>
                            {Math.round(hit.netAmount) === 0
                              ? '±0 € (对冲归零)'
                              : formatSignedEur(hit.netAmount)}
                            {hit.ledgerTag ? ` · ${hit.ledgerTag}` : ''}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Rules Comparison & Audit Red Flag */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 14,
            }}
          >
            <div className="card" style={{ padding: 15 }}>
              <span className="tag tag-navy" style={{ marginBottom: 8 }}>
                SAP 0L · 意大利 OIC 法定口径
              </span>
              <BilingualBlock text={activeScenario.oicRule} mode={languageMode} />
            </div>

            <div className="card" style={{ padding: 15 }}>
              <span className="tag tag-tax" style={{ marginBottom: 8 }}>
                税法规则 · TUIR / DPR 633 IVA
              </span>
              <BilingualBlock text={activeScenario.taxRule} mode={languageMode} />
            </div>

            <div className="card" style={{ padding: 15 }}>
              <span className="tag tag-warn" style={{ marginBottom: 8 }}>
                SAP Z1 · 集团 IFRS 合并口径
              </span>
              <BilingualBlock text={activeScenario.ifrsRule} mode={languageMode} />
            </div>
          </div>

          <div className="callout callout-warn">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 700,
                color: 'var(--accent-debit)',
                marginBottom: 4,
                fontSize: 13.5,
              }}
            >
              <AlertTriangle size={16} />
              <span>实操与审计红线提示</span>
            </div>
            <BilingualBlock text={activeScenario.auditRedFlag} mode={languageMode} />
          </div>
        </>
      ) : (
        /* Mode B: DPC -> Retail Economic & Cash Flow Simulator */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="callout callout-info">
            <strong>脱敏策略模拟工具：</strong> 本模型全部数值为演示参数，助您向深圳总部与商业团队直观量化“DPC 集采转向药房零售（Classe A Convenzionata）”如何提升单盒净毛利、降低医院端高额 Payback 拖累并盘活被 Split Payment 锁死的 10% 增值税现金流。
          </div>

          <div className="two-col-grid">
            {/* Parameter Sliders */}
            <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: 17 }}>业务与财税假设参数 · Parametri Simulazione</h2>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600 }}>
                  <span>年度总销量（依诺肝素预充针盒数）</span>
                  <span className="mono">{annualPacks.toLocaleString('de-DE')} 盒</span>
                </div>
                <input
                  id="slider-annual-packs"
                  type="range"
                  min={50000}
                  max={600000}
                  step={10000}
                  value={annualPacks}
                  onChange={(e) => setAnnualPacks(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
                    <span>当前 DPC 占比</span>
                    <span className="mono">{currentDpcShare}%</span>
                  </div>
                  <input
                    id="slider-current-dpc"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={currentDpcShare}
                    onChange={(e) => setCurrentDpcShare(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
                    <span>目标 DPC 占比</span>
                    <span className="mono">{targetDpcShare}%</span>
                  </div>
                  <input
                    id="slider-target-dpc"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={targetDpcShare}
                    onChange={(e) => setTargetDpcShare(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    DPC 中标净价 (€/盒)
                  </span>
                  <input
                    type="number"
                    step={0.5}
                    min={1}
                    className="input mono"
                    value={dpcGrossAsp}
                    onChange={(e) => setDpcGrossAsp(Number(e.target.value) || 0)}
                  />
                </label>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    零售 Ex-Factory (€/盒)
                  </span>
                  <input
                    type="number"
                    step={0.5}
                    min={1}
                    className="input mono"
                    value={retailExFactory}
                    onChange={(e) => setRetailExFactory(Number(e.target.value) || 0)}
                  />
                </label>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    关联采购单位成本 (€)
                  </span>
                  <input
                    type="number"
                    step={0.5}
                    min={0.5}
                    className="input mono"
                    value={unitCogs}
                    onChange={(e) => setUnitCogs(Number(e.target.value) || 0)}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    医院端 Payback 估算率 (%)
                  </span>
                  <input
                    type="number"
                    step={1}
                    min={0}
                    max={40}
                    className="input mono"
                    value={hospPaybackRate}
                    onChange={(e) => setHospPaybackRate(Number(e.target.value) || 0)}
                  />
                </label>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    批发商折扣+返利 (%)
                  </span>
                  <input
                    type="number"
                    step={1}
                    min={0}
                    max={40}
                    className="input mono"
                    value={retailDiscountRate}
                    onChange={(e) => setRetailDiscountRate(Number(e.target.value) || 0)}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    ASL 公立平均回款天数 (DSO)
                  </span>
                  <input
                    type="number"
                    min={30}
                    max={240}
                    className="input mono"
                    value={dsoAsl}
                    onChange={(e) => setDsoAsl(Number(e.target.value) || 30)}
                  />
                </label>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    批发商平均回款天数 (DSO)
                  </span>
                  <input
                    type="number"
                    min={15}
                    max={120}
                    className="input mono"
                    value={dsoGrossista}
                    onChange={(e) => setDsoGrossista(Number(e.target.value) || 15)}
                  />
                </label>
              </div>
            </div>

            {/* Live Economic & Cash Flow Comparison Table */}
            <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: 17 }}>转型前后财务与现金流对比</h2>
                <button
                  type="button"
                  className="btn btn-sm btn-accent"
                  onClick={() =>
                    onAskGemini(
                      `若我将 DPC 占比从 ${currentDpcShare}% 降至 ${targetDpcShare}%，净毛利增加 ${formatEur(
                        simCalc.target.grossMargin - simCalc.current.grossMargin
                      )}，且多回收 10% 销项 IVA 现金 ${formatEur(
                        simCalc.target.cashIvaCollected - simCalc.current.cashIvaCollected
                      )}。从意大利会计（OIC 34、Assinde、Payback）和税务合规角度，向总部汇报时我需要注意哪些潜在附加风险或费用增加？`
                    )
                  }
                >
                  <MessageSquareText size={13} />
                  <span>请 Gemini 点评该测算</span>
                </button>
              </div>

              <div className="table-scroll">
                <table className="ledger-table">
                  <thead>
                    <tr>
                      <th>核心财务指标 (OIC A.1 / 现金流)</th>
                      <th style={{ textAlign: 'right' }}>当前 ({currentDpcShare}% DPC)</th>
                      <th style={{ textAlign: 'right' }}>目标 ({targetDpcShare}% DPC)</th>
                      <th style={{ textAlign: 'right' }}>增量差异 Δ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>净营业收入 (A.1 Net Revenue)</strong>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          已扣减 Payback、商业折扣与 1.5% Assinde 预提
                        </div>
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.current.totalNetRev)}
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.target.totalNetRev)}
                      </td>
                      <td
                        className="num"
                        style={{
                          textAlign: 'right',
                          fontWeight: 700,
                          color:
                            simCalc.target.totalNetRev >= simCalc.current.totalNetRev
                              ? 'var(--accent-credit)'
                              : 'var(--accent-debit)',
                        }}
                      >
                        {formatSignedEur(simCalc.target.totalNetRev - simCalc.current.totalNetRev)}
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <strong>Payback 总扣减额</strong>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          医院端 ({hospPaybackRate}%) + 零售端 1.83%
                        </div>
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.current.totalPayback)}
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.target.totalPayback)}
                      </td>
                      <td
                        className="num"
                        style={{
                          textAlign: 'right',
                          fontWeight: 700,
                          color:
                            simCalc.target.totalPayback <= simCalc.current.totalPayback
                              ? 'var(--accent-credit)'
                              : 'var(--accent-debit)',
                        }}
                      >
                        {formatSignedEur(simCalc.target.totalPayback - simCalc.current.totalPayback)}
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <strong>年度净毛利 (Gross Margin)</strong>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          毛利率：{simCalc.current.grossMarginPct.toFixed(1)}% →{' '}
                          {simCalc.target.grossMarginPct.toFixed(1)}%
                        </div>
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.current.grossMargin)}
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.target.grossMargin)}
                      </td>
                      <td
                        className="num"
                        style={{
                          textAlign: 'right',
                          fontWeight: 700,
                          color:
                            simCalc.target.grossMargin >= simCalc.current.grossMargin
                              ? 'var(--accent-credit)'
                              : 'var(--accent-debit)',
                        }}
                      >
                        {formatSignedEur(simCalc.target.grossMargin - simCalc.current.grossMargin)}
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <strong>随销售直接收回的 10% 销项 IVA 现金</strong>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          对冲 22% 费用留抵税，减少 Modello TR 等待周期
                        </div>
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.current.cashIvaCollected)}
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.target.cashIvaCollected)}
                      </td>
                      <td
                        className="num"
                        style={{
                          textAlign: 'right',
                          fontWeight: 700,
                          color:
                            simCalc.target.cashIvaCollected >= simCalc.current.cashIvaCollected
                              ? 'var(--accent-credit)'
                              : 'var(--accent-debit)',
                        }}
                      >
                        {formatSignedEur(
                          simCalc.target.cashIvaCollected - simCalc.current.cashIvaCollected
                        )}
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <strong>平均应收账款资金占用 (AR Balance)</strong>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          综合回款天数：{Math.round(simCalc.current.blendedDso)} 天 →{' '}
                          {Math.round(simCalc.target.blendedDso)} 天
                        </div>
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.current.totalAr)}
                      </td>
                      <td className="num" style={{ textAlign: 'right' }}>
                        {formatEur(simCalc.target.totalAr)}
                      </td>
                      <td
                        className="num"
                        style={{
                          textAlign: 'right',
                          fontWeight: 700,
                          color:
                            simCalc.target.totalAr <= simCalc.current.totalAr
                              ? 'var(--accent-credit)'
                              : 'var(--accent-debit)',
                        }}
                      >
                        {formatSignedEur(simCalc.target.totalAr - simCalc.current.totalAr)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="callout callout-tip" style={{ fontSize: 13 }}>
                <strong>CFO 核心提示：</strong> 转向药房零售（Convenzionata）虽然会带来更频繁的商业返利对账与 Assinde 临期退货预提，但通过大幅压缩高不确定性的医院端 Payback 与 Split Payment 资金占压，可显著增厚净毛利并快速盘活意大利子公司银行现金流。
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
