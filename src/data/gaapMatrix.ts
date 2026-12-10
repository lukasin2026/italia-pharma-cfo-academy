import type { GaapDiffItem } from '../types/finance';

export const GAAP_DIFF_MATRIX: GaapDiffItem[] = [
  {
    id: 'diff-leasing',
    category: 'assets',
    categoryLabel: { zh: '资产与租赁', it: 'Cespiti & Leasing' },
    topic: {
      zh: 'ISF 车队与办公长租（IFRS 16 vs OIC B.8）',
      it: 'Noleggio Auto ISF & Affitti Uffici (Leasing Operativo)',
    },
    oic0L: {
      zh: '不确认使用权资产或负债，按月支付租金直接计入损益表 B.8，仅于附注披露未来最低租赁承诺。',
      it: 'Nessun attivo/passivo iscritto; canoni rilevati integralmente in CE B.8 (solo informativa in Nota Integrativa per leasing finanziario).',
    },
    taxRule: {
      zh: 'IRES 按车队用途扣 70%（福利车）或 20%（普通车），纯租赁部分有年度法定金额上限；IVA 限抵 40%；IRAP 允许扣除部分经营租金。',
      it: 'Art. 164 TUIR: IRES 70% (uso promiscuo) o 20% con tetti annui sul puro canone; IVA detraibile al 40%.',
    },
    ifrsZ1: {
      zh: 'IFRS 16 强制上表确认 RoU 资产（B.II）与租赁负债，利润表拆为折旧（B.10）+ 利息（C.17），显著推高 EBITDA。',
      it: 'IFRS 16: iscrizione RoU Asset e Lease Liability; impatto a P&L diviso tra ammortamento e interessi (EBITDA più alto).',
    },
    dtaImpact: '无（税法跟从 0L 基础限制，仅作永久调增）',
    sapConfigTip: 'SAP 用 Ledger Group Z1 专属过账 FB50L 或启用 RE-FX 仅对 Z1 过账；严禁污染 0L B.8！',
    parallelRunRisk: {
      zh: '2027 对账 Bucket A 最高发问题：误把 Z1 折旧和利息打进 0L 导致 B.8 与事务所差额。',
      it: 'Rischio Bucket A massimo nel 2027: contaminazione di 0L con scritture IFRS 16.',
    },
  },
  {
    id: 'diff-cogs-inv',
    category: 'inventory',
    categoryLabel: { zh: '存货与成本', it: 'Magazzino & Costi' },
    topic: {
      zh: '采购与销货成本列报（B.6 + B.11 vs COGS）',
      it: 'Esposizione Acquisti e Rimanenze (Per Natura vs Funzione)',
    },
    oic0L: {
      zh: 'CE 按性质列报：采购全入 B.6，月末盘点通过 B.11（期初-期末）调节销货消耗，不设独立 COGS 行。',
      it: 'CE per natura ex art. 2425: acquisti in B.6 e variazione rimanenze in B.11 (R.I. - R.F.).',
    },
    taxRule: {
      zh: '认可与 OIC 一致的期末合法存货估值（不得低于法定 FIFO/加权平均/LIFO 法，跌价一般须至合规销毁方扣除）。',
      it: 'Art. 92 TUIR: valutazione al minore tra costo e valore normale; svalutazioni stimate spesso non deducibili fino a distruzione DPR 441.',
    },
    ifrsZ1: {
      zh: 'IAS 2 采购直接入资产负债表库存资产，发运销售实现控制权转移时一次性结转 Functional COGS。',
      it: 'IAS 2: carico diretto a stato patrimoniale e scarico a COGS (P&L per funzione) alla vendita.',
    },
    dtaImpact: '短效期存货跌价准备形成 IRES 24% DTA',
    sapConfigTip: 'SAP 用 FSV 财务报表版本映射：0L 将采购清关归 B.6+B.11；Z1 将库存消耗直接汇总至 COGS。',
    parallelRunRisk: {
      zh: '若 0L 月末忘记执行库存结转分录，导致 0L 利润较事务所与 Z1 暴跌。',
      it: 'Dimenticanza chiusura B.11 in 0L causa forte sottostima dell’utile mensile.',
    },
  },
  {
    id: 'diff-revenue-oic34',
    category: 'revenue',
    categoryLabel: { zh: '收入与渠道', it: 'Ricavi & Canali' },
    topic: {
      zh: '渠道返利、Payback 与退货（OIC 34 vs IFRS 15）',
      it: 'Premi Grossisti, Payback e Resi Assinde (Corrispettivi Variabili)',
    },
    oic0L: {
      zh: '2024 年 OIC 34 实施后与 IFRS 15 趋同：合同约定返利、常规 Payback 及可预见退货均在销售当月直接冲减 A.1 收入。',
      it: 'Dal 2024 l’OIC 34 impone di portare premi, sconti condizionati e resi a diretta riduzione dei ricavi A.1.',
    },
    taxRule: {
      zh: '可变商业返利按发票/TD04 开具确立扣减（年终预提若属纯不确定估计往往 IRES 先调增、待实付或开单调减）；Payback 按法定确立或实付扣除。',
      it: 'Deducibilità legata ai requisiti di certezza/determinabilità ex art. 109 TUIR; IVA recuperabile solo su TD04 o pagamento Payback ex art. 26.',
    },
    ifrsZ1: {
      zh: 'IFRS 15 严格要求在确认收入当期同步估计可变对价（Variable Consideration）及退货负债（Refund Liability）。',
      it: 'IFRS 15 richiede la stima mensile di ogni corrispettivo variabile e Refund Liability.',
    },
    dtaImpact: '未开具贷项的估算类返利/Assinde/Payback 准备金形成 24% IRES DTA',
    sapConfigTip: '在 SD/CO-PA 中分别为 DD/DPC Payback、1.83% Payback、Grossisti Rebate 设统计/预提 Condition。',
    parallelRunRisk: {
      zh: '事务所习惯按季或年底才估计 Payback/返利（Bucket C），需每月比对并调整口径。',
      it: 'Studio esterno può accantonare solo a fine anno/trimestre vs competenza mensile SAP (Bucket C).',
    },
  },
  {
    id: 'diff-startup-costs',
    category: 'assets',
    categoryLabel: { zh: '资产与租赁', it: 'Costi Pluriennali' },
    topic: {
      zh: '公司开办费与纯研究/上市前推广投入',
      it: 'Costi di Impianto, Ampliamento e Spese Lancio Prodotto',
    },
    oic0L: {
      zh: 'OIC 24 允许在具备多期效益且获监事会同意下，将部分开办与扩建费用资本化入 B.I.1，按最长 5 年摊销（但未摊完前限制利润分配）。',
      it: 'OIC 24 consente la capitalizzazione dei costi di impianto/ampliamento in B.I.1 (ammortamento max 5 anni, vincolo su dividendi).',
    },
    taxRule: {
      zh: '税法 art. 108 TUIR 一般遵循权责发生制直接按 OIC 资本化摊销期扣除，但纯商业营销支出原则上仅能在发生当年一次性费用化。',
      it: 'Art. 108 TUIR: deducibilità nei limiti della quota imputabile a ciascun esercizio secondo corretta qualificazione contabile.',
    },
    ifrsZ1: {
      zh: 'IAS 38 严厉禁止将开办费、内部上市推广与品牌建树费资本化，**必须全额计入当期费用**！',
      it: 'IAS 38 vieta tassativamente la capitalizzazione dei costi di start-up, formazione e lancio commerciale: tutto a P&L!',
    },
    dtaImpact: '若 0L 资本化而 Z1 费用化，仅在 0L/Z1 间形成报告差异；税法跟随 0L 摊销或一次性抵扣。',
    sapConfigTip: '建议新设或扩建意大利实体尽量在 0L 与 Z1 统一费用化开办费，减少无谓双账摊销维护成本。',
    parallelRunRisk: {
      zh: '检查事务所是否擅自把当年高额法务开办费资本化入 B.I.1，造成与 Z1 利润差异。',
      it: 'Verificare se lo Studio ha capitalizzato costi notarili di costituzione in B.I.1.',
    },
  },
  {
    id: 'diff-bad-debt',
    category: 'provisions',
    categoryLabel: { zh: '薪酬与准备金', it: 'Crediti & Fondi' },
    topic: {
      zh: '应收账款坏账准备（ASL 逾期 vs 私立医院风险）',
      it: 'Svalutazione Crediti Commerciali (OIC 15 vs IFRS 9 ECL)',
    },
    oic0L: {
      zh: 'OIC 15 基于已发生减值证据与个别/账龄合理估计（B.10.d 扣减 C.II.1 应收）。',
      it: 'OIC 15: modello basato su perdite incorse / rischi specifici di mancato incasso in B.10.d.',
    },
    taxRule: {
      zh: 'art. 106 TUIR：每年纳税允许扣减上限仅为年末商业应收总额的 **0.5%**（坏账累计储备达到总应收 5% 即停扣）；超额部分全部纳税调增；IRAP 完全不可扣！',
      it: 'Art. 106 TUIR: deducibilità IRES max 0,5% annuo dei crediti commerciali (tetto fondo 5%). Totalmente indeducibile ai fini IRAP!',
    },
    ifrsZ1: {
      zh: 'IFRS 9 强制使用预期信用损失模型（Expected Credit Loss, ECL），即使未逾期亦须按概率计提第 1 阶段减值。',
      it: 'IFRS 9 applica il modello forward-looking ECL sin dal momento dell’iscrizione del credito.',
    },
    dtaImpact: '超过税法 0.5% 上限的坏账计提产生 IRES 24% DTA（C.II.5-ter）',
    sapConfigTip: '在 SAP 设置独立坏账准备科目区分“0.5% 内可扣部分”与“超限专项坏账”，简化年度汇算清缴。',
    parallelRunRisk: {
      zh: '集团 IFRS 9 ECL 矩阵计算结果与意大利 OIC 具体催收判断存在细微差额（Bucket A/C）。',
      it: 'Possibile lieve scostamento tra modello statistico ECL (Z1) e analisi analitica OIC (0L).',
    },
  },
  {
    id: 'diff-tfr',
    category: 'provisions',
    categoryLabel: { zh: '薪酬与准备金', it: 'Personale & TFR' },
    topic: {
      zh: '员工离职退职金（TFR — 资产负债表 C 项）',
      it: 'Trattamento di Fine Rapporto (TFR: OIC 31 vs IAS 19)',
    },
    oic0L: {
      zh: 'OIC 31 按意大利民法典 art. 2120 精确的法定逐年累计金额（年薪÷13.5 + ISTAT 1.5%+75%通胀重估）全额列报负债（SP C）。',
      it: 'OIC 31 iscrive il debito esatto maturato per legge ex art. 2120 c.c. (senza attualizzazione attuariale).',
    },
    taxRule: {
      zh: '按法定当年实际发生计提额允许税前 IRES 扣除（重估收益需代缴 17% 替代税 F24 1712/1713）。',
      it: 'Deducibilità fiscale allineata all’accantonamento civilistico OIC; imposta sostitutiva 17% sulle rivalutazioni.',
    },
    ifrsZ1: {
      zh: '如员工留存于公司内部（未转外部养老基金），IAS 19（<50 人小企业常豁免但大集团要求折现）按精算假设折现计价，精算利得/损失入 OCI 其他综合收益！',
      it: 'IAS 19 richiede valutazione attuariale (Projected Unit Credit) con utili/perdite attuariali a OCI (salvo irrilevanza).',
    },
    dtaImpact: '税法只认 OIC 累计额；若 Z1 做了 IAS 19 折现，仅在 Z1 反映集团递延税调整',
    sapConfigTip: '由 Consulente del Lavoro 每月出具法定表入 0L（B.9.c / Passivo C），员工数 <15 人时若不重大会计上 Z1 可评估豁免精算成本。',
    parallelRunRisk: {
      zh: '确认每月底 TFR 17% 替代税（12 月预缴 + 2 月结算）未遗漏或错记员工费用。',
      it: 'Controllo corretto addebito imposta sostitutiva 17% a riduzione del fondo TFR.',
    },
  },
  {
    id: 'diff-admin-comp',
    category: 'provisions',
    categoryLabel: { zh: '薪酬与准备金', it: 'Amministratori' },
    topic: {
      zh: '董事/法定代表人酬金与奖金跨期发放',
      it: 'Compensi Amministratori (Principio di Cassa Allargato)',
    },
    oic0L: {
      zh: '按权责发生制在所属服务年度计入 B.7 服务费（若为雇员兼任则入 B.9），无论是否年底前发完。',
      it: 'Imputazione a B.7 per competenza economica dell’esercizio.',
    },
    taxRule: {
      zh: 'art. 95 c. 5 TUIR：严格按**收付实现制**扣除！仅于次年 **1 月 12 日**（含）前完成银行实际付款，才算当年可抵扣；1 月 13 日后发放必须在当年调增！',
      it: 'Art. 95 c. 5 TUIR: deducibili esclusivamente per cassa (entro il 12 gennaio dell’anno successivo).',
    },
    ifrsZ1: {
      zh: 'IAS 19 按权责发生制确认应付费用，与 OIC 一致。',
      it: 'Allineato a OIC per competenza.',
    },
    dtaImpact: '1 月 12 日后发薪形成当年 IRES 24% DTA（次年实付年份转回）',
    sapConfigTip: '尽量安排常驻意大利董事在 12 月 31 日前发薪，避免无意义延后扣税和增加跨年 DTA 管理。',
    parallelRunRisk: {
      zh: '若没有书面股东会决议（Delibera Assemblea Soci）批准董事酬金，税局稽查会直接视为不可税前扣除的永久差异！',
      it: 'Mancanza di delibera assembleare preventiva rende il compenso amministratore indeducibile in assoluto!',
    },
  },
  {
    id: 'diff-fx-valuation',
    category: 'tax_fx',
    categoryLabel: { zh: '税务与外币', it: 'Cambi & Imposte' },
    topic: {
      zh: '外币关联应付款/借款期末未实现汇兑损益',
      it: 'Differenze Cambi da Valutazione a Fine Esercizio (OIC 26)',
    },
    oic0L: {
      zh: '年末按央行即期汇率重估计入 C.17-bis；若未实现净汇兑收益为正，分配利润时须受 art. 2426 n. 8-bis 强制留存不可分配储备限制。',
      it: 'Adeguamento al cambio 31/12 in C.17-bis con obbligo di riserva indisponibile in caso di utile netto su cambi non realizzato.',
    },
    taxRule: {
      zh: 'art. 110 c. 3 TUIR：期末未实现汇兑收益不缴税、未实现损失不可税前扣，IRAP 亦不计入。',
      it: 'Art. 110 c. 3 TUIR: totale irrilevanza fiscale delle valutazioni di fine anno fino al pagamento/incasso effettivo.',
    },
    ifrsZ1: {
      zh: 'IAS 21 同样计入损益且不要求单独在股东权益单列法定“不可分配储备”。',
      it: 'IAS 21 rileva a P&L senza il vincolo civilistico di riserva indisponibile.',
    },
    dtaImpact: '未实现汇兑净收益形成 DTL（24%）；未实现汇兑净损失形成 DTA（24%）',
    sapConfigTip: 'SAP OB08 对 0L 严格接入意大利央行汇率；强烈建议与深圳总部协议直接以欧元 EUR 结算货款！',
    parallelRunRisk: {
      zh: '总部若用人民银行汇率或月均汇率，会导致 0L 与事务所外币余额每月差数十至数百欧（Bucket E）。',
      it: 'Disallineamento tasso di cambio adottato tra SAP (Gruppo) e Studio (Banca d’Italia).',
    },
  },
  {
    id: 'diff-interest-rol',
    category: 'tax_fx',
    categoryLabel: { zh: '税务与外币', it: 'Oneri Finanziari' },
    topic: {
      zh: '总部关联借款利息与 30% ROL 税务抵扣上限',
      it: 'Interessi Passivi su Finanziamenti IC e Limite 30% ROL (art. 96 TUIR)',
    },
    oic0L: {
      zh: '实际发生借款利息按权责发生制全额计入损益表 C.17（Z1 的 IFRS 16 租赁利息不会影响 0L 的 ROL 利息池，注：除非符合特定财务租赁规定）。',
      it: 'OIC rileva integralmente gli interessi passivi per competenza in C.17.',
    },
    taxRule: {
      zh: 'art. 96 TUIR：净利息支出仅在**税务 EBITDA（ROL Fiscale）的 30%** 以内可于当年 IRES 抵扣！超额部分结转以后年度使用（IRAP 下利息支出原则上 100% 不可扣）。',
      it: 'Art. 96 TUIR: deducibilità netta limitata al 30% del ROL fiscale (eccedenze riportabili in avanti senza limiti temporali); indeducibili ai fini IRAP.',
    },
    ifrsZ1: {
      zh: 'IFRS 16 还会把车队租赁利息压入财务费用 C.17，增加 Z1 账面利息但**不增加**意大利 0L 法定税基计算下的利息超限。',
      it: 'IFRS 16 genera ulteriori interessi finanziari solo in Z1.',
    },
    dtaImpact: '超额结转的关联利息若未来 ROL 足够可吸收，确认 24% DTA',
    sapConfigTip: '借款协议利率必须符合欧盟市场 Arm’s Length 基准并纳入 TP 文档；尽量利用股本注资或低息过桥减少超 ROL 浪费。',
    parallelRunRisk: {
      zh: '确保应付母公司货款账期不触发隐含高利息重定性（Thin Capitalization / 关联方长期欠款）。',
      it: 'Attenzione a debiti commerciali scaduti verso Casa Madre qualificabili come finanziamento occulto.',
    },
  },
  {
    id: 'diff-aifa-5',
    category: 'provisions',
    categoryLabel: { zh: '医药专项', it: 'Contributi Pharma' },
    topic: {
      zh: 'AIFA 5% 年度医药推广基金的列报与税会差异',
      it: 'Contributo AIFA 5% su Spese Promozionali (Art. 48 D.L. 269/2003)',
    },
    oic0L: {
      zh: '按季度或年度根据合格推广支出台账准确计提，计入损益表 B.14（其他营业支出）。',
      it: 'Accantonato per competenza in B.14 (Oneri diversi di gestione) in base alle spese elegibili sostenute nell’anno.',
    },
    taxRule: {
      zh: '属于依法缴纳的强制行业监管贡献费，在金额依据法律基数确定可准确算定时允许 IRES 及（一般视为营业税费范畴需结合地方实践）合理扣除；**无任何 IVA**。',
      it: 'Onere di legge deducibile per competenza IRES se determinabile con certezza; fuori campo IVA.',
    },
    ifrsZ1: {
      zh: '计入 Sales & Marketing (S&M) 部门其他营业费用，金额与 0L 完全一致。',
      it: 'Classificato in S&M in Z1; importo identico a 0L.',
    },
    dtaImpact: '通常无差异（若跨年估计误差过大微调则走常规期后调整）',
    sapConfigTip: '在 SAP 对合格推广费科目设专属统计标识或 Cost Center 组，年底一键导出 AIFA 5% 计算底稿。',
    parallelRunRisk: {
      zh: '避免漏提导致次年 4 月一次性支付几万欧元冲击当年 Q2 利润！',
      it: 'Mancato stanziamento mensile/trimestrale causa uno shock a P&L ad aprile dell’anno successivo.',
    },
  },
  {
    id: 'diff-tp-adj',
    category: 'related',
    categoryLabel: { zh: '关联与列报', it: 'Transfer Pricing' },
    topic: {
      zh: '年末转移定价（TP）利润率校准调整与关联方披露',
      it: 'TP Year-End Adjustment e Informativa Parti Correlate',
    },
    oic0L: {
      zh: 'art. 2427 c. 22-bis c.c. 要求附注详尽披露所有关联交易金额及公允性；TP 调价若调整单价则入 B.6，如为纯金融补偿应具备严格书面协议。',
      it: 'Nota Integrativa ex art. 2427 n. 22-bis; eventuali note credito/debito TP impattano B.6 o proventi/oneri secondo natura contrattuale.',
    },
    taxRule: {
      zh: 'art. 110 c. 7 TUIR：无论财务如何入账，必须确保意大利公司 EBIT Margin 落在 TNMM 独立基准区间内，且于 Redditi SC 前签署带时间戳 TP 文档！',
      it: 'Art. 110 c. 7 TUIR: verifica margine TNMM e firma digitale + Marca Temporale entro l’invio di Redditi SC per Penalty Protection.',
    },
    ifrsZ1: {
      zh: 'IAS 24 关联披露要求与母公司合并抵销（IC Elimination）：任何 0L 关联调价必须确保深圳 HQ 端镜像对称入账，避免集团合并产生无法消弭的关联差额！',
      it: 'IAS 24 & Elisione IC: ogni rettifica TP deve trovare esatta contropartita speculare in Casa Madre.',
    },
    dtaImpact: '取决于关联调价协议能否在税前获税局认可或单边调增',
    sapConfigTip: '建议设置 IC Trading Partner（贸易伙伴号）强制字段，所有关联交易必带贸易伙伴，方便每月 IC 对账。',
    parallelRunRisk: {
      zh: '年底总部单方面做 Z1 TP 合并调账却没告知意大利 0L，会引发严重税务和合并错配！',
      it: 'Rettifiche TP effettuate solo in Z1 senza allineamento contrattuale in 0L creano disallineamenti fiscali gravi.',
    },
  },
  {
    id: 'diff-deferred-tax',
    category: 'tax_fx',
    categoryLabel: { zh: '税务与外币', it: 'Fiscalità Differita' },
    topic: {
      zh: '递延所得税资产（DTA）确认门槛：OIC 25 vs IAS 12',
      it: 'Iscrizione DTA (Imposte Anticipate): Ragionevole Certezza vs Probabile',
    },
    oic0L: {
      zh: 'OIC 25 要求比 IFRS 更偏谨慎：仅当有**合理确定性（Ragionevole certezza）**证明未来存在足够应税利润时才可确认 DTA（C.II.5-ter），亏损期通常停认或冲回。',
      it: 'OIC 25 impone prudenza rigorosa ("ragionevole certezza" di futuri redditi imponibili) per mantenere DTA in attivo C.II.5-ter.',
    },
    taxRule: {
      zh: '税法只看真实的永久/暂时性调整及过往年度税务亏损结转额度（Perdite fiscali ex art. 84 TUIR：前三年新设企业亏损通常可 100% 抵未来盈利，后续年度亏损抵扣上限为当年盈利的 80%！）。',
      it: 'Art. 84 TUIR: perdite fiscali riportabili senza limite temporale nel limite dell’80% del reddito futuro (100% per i primi 3 esercizi dalla costituzione).',
    },
    ifrsZ1: {
      zh: 'IAS 12 采用“很可能（Probable）”门槛；且若存在 IFRS 16 租赁等 Z1 专属暂时差异，Z1 需单独计算净递延税差额。',
      it: 'IAS 12 adotta il criterio "probable" e calcola la fiscalità differita anche sulle differenze temporanee esclusive di Z1.',
    },
    dtaImpact: '直接构成 0L 与 Z1 净资产及有效税率差异的核心原因之一',
    sapConfigTip: '年末通过 FB50L 在 0L 锁定经 Revisore 审核的 DTA；若集团标准要求不同，在 Z1 做独立调整分录。',
    parallelRunRisk: {
      zh: '注意：外包事务所常常在年度总账底稿上只做一次年终 DTA 调整，月结 0L 若需估算当月税率则须采用预计 ETR。',
      it: 'Lo Studio contabilizza le DTA solitamente una volta l’anno in chiusura bilancio (Bucket C).',
    },
  },
];
