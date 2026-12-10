import type { CommScript, GlossaryTerm } from '../types/finance';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'g-1',
    category: 'Accounting',
    itTerm: 'Bilancio CEE (art. 2424 / 2425 c.c.)',
    zhTerm: '意大利法定欧盟格式财务报表',
    explanationZh: '由 Stato Patrimoniale（资产负债表）、Conto Economico（按性质列报损益表）、Rendiconto Finanziario（现金流量表）和 Nota Integrativa（附注）构成。',
    explanationIt: 'Schema obbligatorio civilistico di bilancio previsto dal Codice Civile italiano per le società di capitali.',
  },
  {
    id: 'g-2',
    category: 'Accounting',
    itTerm: 'OIC (Organismo Italiano di Contabilità)',
    zhTerm: '意大利国家会计准则',
    explanationZh: '相当于 SAP 主账 0L 遵循的本地公认会计准则（如 OIC 13 存货、OIC 15 应收、OIC 25 所得税、OIC 34 收入）。',
    explanationIt: 'Principi contabili nazionali italiani applicati nel Ledger 0L.',
  },
  {
    id: 'g-3',
    category: 'Accounting',
    itTerm: 'Variazione rimanenze (Voce B.11)',
    zhTerm: '损益表存货变动项（期初 - 期末）',
    explanationZh: '期末库存大于期初时为负数（冲减当年 B.6 采购总成本），极易被新接手外资账的中国总部看反符号。',
    explanationIt: 'Differenza tra rimanenze iniziali e finali in CE B.11; il segno negativo riduce i costi di produzione.',
  },
  {
    id: 'g-4',
    category: 'Accounting',
    itTerm: 'Ratei e Risconti (Attivi / Passivi)',
    zhTerm: '应计项目（Ratei）与待摊/预收项目（Risconti）',
    explanationZh: 'Rateo 指跨期未开票收付的应计收入/费用；Risconto 指已开票收付但跨越至下年的待摊费用（如全年保险）或预收收入。',
    explanationIt: 'Ratei: quote di competenza già maturate con manifestazione finanziaria futura. Risconti: storni di costi/ricavi già rilevati ma di competenza futura.',
  },
  {
    id: 'g-5',
    category: 'Accounting',
    itTerm: 'Riserva utili su cambi indisponibile (art. 2426 n. 8-bis)',
    zhTerm: '未实现汇兑收益不可分配储备',
    explanationZh: '若年末未实现汇兑净收益为正，在批准利润分配时必须把对应税后净额锁定在该储备，禁止当作股息汇出。',
    explanationIt: 'Quota di utile netto derivante da valutazione cambi di fine anno non distribuibile ai soci fino al realizzo.',
  },
  {
    id: 'g-6',
    category: 'Accounting',
    itTerm: 'TFR (Trattamento di Fine Rapporto)',
    zhTerm: '意大利法定员工离职退职金',
    explanationZh: '每名员工在职期间按月累积约相当于年薪 1/13.5 的强制递延报酬（0L 按法定累积数记 Passivo C，Z1 下可能按 IAS 19 折现）。',
    explanationIt: 'Indennità di fine rapporto maturata per legge ex art. 2120 c.c. e accantonata mensilmente.',
  },
  {
    id: 'g-7',
    category: 'Tax',
    itTerm: 'Split Payment (Scissione dei pagamenti - art. 17-ter)',
    zhTerm: '公共部门分拆缴税制',
    explanationZh: '向公立医院/ASL 售药开具 10% IVA，但医院只付不含税货款给药企，10% IVA 由医院直接缴给国库，XML 标志为 Esigibilità = S。',
    explanationIt: 'Meccanismo per cui la PA versa l’IVA direttamente all’Erario e paga al fornitore il solo imponibile.',
  },
  {
    id: 'g-8',
    category: 'Tax',
    itTerm: 'Modello IVA TR & Visto di conformità',
    zhTerm: '季度留抵退税申请表与合规签证',
    explanationZh: '符合平均税率倒挂（10% vs 22%）或 Split Payment 的药企，可每季通过 TR 申请退税/抵税；横向抵扣超 €5k 或退税超 €30k 通常须合格会计师/审计师签发合规签证。',
    explanationIt: 'Istanza trimestrale per chiedere a rimborso o in compensazione il credito IVA strutturale; il visto assevera la correttezza del credito.',
  },
  {
    id: 'g-9',
    category: 'Tax',
    itTerm: 'TD17 / TD18 / TD19 (Esterometro digitale)',
    zhTerm: '跨境采购自开电子集成代码',
    explanationZh: 'TD17 境外服务；TD18 欧盟内部购货（如欧盟中心仓供依诺）；TD19 非居民意境内供货；均须次月 15 日前传至 SDI。',
    explanationIt: 'Tipi documento SDI per l’integrazione e l’autofatturazione elettronica delle operazioni passive con l’estero.',
  },
  {
    id: 'g-10',
    category: 'Tax',
    itTerm: 'Ritenuta d’acconto (Cod. F24 1040)',
    zhTerm: '个人劳务预扣所得税（20%）',
    explanationZh: '支付给自由职业医生、律师或独立顾问（非简易税制）款项时扣留 20% 税款，于实付次月 16 日前用 F24 1040 缴库。',
    explanationIt: 'Trattenuta fiscale del 20% operata dal sostituto d’imposta sui compensi ai professionisti al momento del pagamento.',
  },
  {
    id: 'g-11',
    category: 'Tax',
    itTerm: 'IRES (24%) & IRAP (3,9%+)',
    zhTerm: '意大利国家企业所得税与大区生产活动税',
    explanationZh: 'IRES 税率 24%；IRAP 基础 3.9% 对“产值差”征税且一般不允许扣除坏账准备与借款利息，即使亏钱也可能缴 IRAP！',
    explanationIt: 'IRES: imposta sul reddito societario (24%). IRAP: imposta regionale sul valore della produzione netta (3,9% base).',
  },
  {
    id: 'g-12',
    category: 'Tax',
    itTerm: 'ROL (Risultato Operativo Lordo)',
    zhTerm: '税法息税折旧摊销前利润（利息扣除限额尺）',
    explanationZh: 'art. 96 TUIR 规定每年净利息支出仅在当年及结转税务 EBITDA 的 30% 以内可于 IRES 税前扣除。',
    explanationIt: 'Parametro fiscale (EBITDA fiscale): gli interessi passivi netti sono deducibili nel limite del 30% del ROL.',
  },
  {
    id: 'g-13',
    category: 'Tax',
    itTerm: 'Marca Temporale & Penalty Protection (TP)',
    zhTerm: '转移定价电子时间戳与免罚护盾',
    explanationZh: '在提交 Redditi SC 年报前对 Masterfile 与意语本地 TP 文档加盖电子签名与时间戳并在 RS 栏勾选，被调账时豁免 90%-180% 罚金。',
    explanationIt: 'Sigillo temporale elettronico su Masterfile e Documentazione Nazionale entro la dichiarazione Redditi per ottenere l’esimente sanzionatoria TP.',
  },
  {
    id: 'g-14',
    category: 'Pharma',
    itTerm: 'DD (Distribuzione Diretta) & DPC (Distribuzione per Conto)',
    zhTerm: '公立医院直配与大区采购药房代发模式',
    explanationZh: 'DD 为医院药房直接采购发给患者；DPC 为大区 ASL 中标直采药品并付给社会药房固定派发费代发。两者均走 NSO/Split Payment/医院端 Payback。',
    explanationIt: 'Canali ospedalieri pubblici: nella DPC la Regione acquista il farmaco e utilizza le farmacie territoriali per la consegna al paziente.',
  },
  {
    id: 'g-15',
    category: 'Pharma',
    itTerm: 'Classe A Convenzionata',
    zhTerm: '意大利国家医保药房报销零售通道',
    explanationZh: '全额报销核心慢病/抗凝药物零售渠道，经 Grossisti（批发商）分销至全国药房，正常收 10% IVA 现金，适用 1.83% 零售 Payback。',
    explanationIt: 'Canale farmacie territoriali SSN: vendita tramite grossisti con applicazione IVA 10% ordinaria e payback dell’1,83%.',
  },
  {
    id: 'g-16',
    category: 'Pharma',
    itTerm: 'NSO (Nodo Smistamento Ordini) & CIG',
    zhTerm: '国家医疗电子订单枢纽与招标识别码',
    explanationZh: '意大利公立医疗采购强制电子订单路由网关；没有对应 NSO 单号与 CIG 的发票，公立医院在系统内根本无法支付！',
    explanationIt: 'Infrastruttura MEF obbligatoria per lo scambio ordini elettronici con gli enti SSN, da riportare in FatturaPA insieme al CIG.',
  },
  {
    id: 'g-17',
    category: 'Pharma',
    itTerm: 'Payback Acquisti Diretti vs Convenzionata 1,83%',
    zhTerm: '医药超支分摊返还（医院端 vs 零售端）',
    explanationZh: '医院端由全国超支额 50% 按市场贡献分摊（常涉 TAR Lazio 诉讼）；零售端按 1.83% 固定比率缴纳；缴款时可倒扣 10% IVA！',
    explanationIt: 'Ripiano sfondamento tetti spesa farmaceutica AIFA; al versamento alle Regioni spetta lo scorporo dell’IVA 10% ex art. 26 DPR 633.',
  },
  {
    id: 'g-18',
    category: 'Pharma',
    itTerm: 'Assinde',
    zhTerm: '意大利药房过期药品统一退货回收联合机制',
    explanationZh: '行业性退货与销毁中心：药房/批发商退回过期药品会通过 Assinde 索赔贷项凭证，零售上量后必须每月计提退货准备！',
    explanationIt: 'Sistema associativo intercategoriale per la gestione dei resi scaduti dalle farmacie e dai grossisti verso le aziende farmaceutiche.',
  },
  {
    id: 'g-19',
    category: 'Pharma',
    itTerm: 'Depositario (3PL Autorizzato)',
    zhTerm: 'AIFA 授权第三方医药仓储物流托管商',
    explanationZh: '药企通常委托持有医药冷链与 AIFA 许可的第三方（Depositario）存货及开运单，财务需严盯每月 WMS 对账与批号效期。',
    explanationIt: 'Operatore logistico farmaceutico autorizzato alla custodia e distribuzione fisica di medicinali per conto del titolare AIC.',
  },
  {
    id: 'g-20',
    category: 'Pharma',
    itTerm: 'Contributo AIFA 5% & ISF',
    zhTerm: '药监局 5% 推广基金与医药代表',
    explanationZh: 'ISF（Informatori Scientifici del Farmaco）为医药代表；企业每年 4 月底须就境内合格学术推广费用缴纳 5% 给 AIFA。',
    explanationIt: 'Contributo annuo pari al 5% delle spese promozionali sostenute per l’attività degli ISF, congressi e campioni.',
  },
  {
    id: 'g-21',
    category: 'SAP',
    itTerm: 'Leading Ledger 0L vs Non-Leading Ledger Z1',
    zhTerm: 'SAP 主分类账（本地 OIC）与非主分类账（集团 IFRS）',
    explanationZh: '贵司定型方案：0L 仅服务意大利法定报表与报税，Z1 服务深圳集团合并报表；跨准则凭证必须走 FB50L 严格隔离！',
    explanationIt: 'Architettura SAP NewGL: 0L dedicato alla contabilità civilistica/fiscale OIC, Z1 al reporting IFRS di Gruppo via FB50L.',
  },
  {
    id: 'g-22',
    category: 'SAP',
    itTerm: 'SAP DRC (Document and Reporting Compliance)',
    zhTerm: 'SAP 意大利电子发票与税务合规驾驶舱',
    explanationZh: '负责 FatturaPA XML 生成与 SDI 接收回传、TD16–TD19 自开单、NSO 对接与法定申报数据抽取的核心本地化模块。',
    explanationIt: 'Modulo SAP (eDocument Cockpit) per la gestione SDI, FatturaPA, esterometro digitale e reporting fiscale.',
  },
  {
    id: 'g-23',
    category: 'SAP',
    itTerm: 'Conservazione Sostitutiva a norma (10 anni)',
    zhTerm: '意大利十年法定合规电子归档',
    explanationZh: '法律强制所有电子发票与电子账簿由意国 AgID 认证归档商加盖电子签名与时间戳封存十年，普通云备份不具法律效力。',
    explanationIt: 'Processo legale di archiviazione digitale certificata con firma e marca temporale per 10 anni (D.M. 17/06/2014).',
  },
  {
    id: 'g-24',
    category: 'Audit',
    itTerm: 'Revisore Legale & Soglie art. 2477 c.c.',
    zhTerm: '法定独立审计师及强制审计门槛',
    explanationZh: 'S.r.l. 连续两年满足“资产>400万 / 收入>400万 / 员工>20人”之一，即必须在批准次年年报时委任审计师或监事。',
    explanationIt: 'Obbligo di revisione legale dei conti al superamento per due esercizi di almeno uno dei parametri dell’art. 2477 c.c.',
  },
  {
    id: 'g-25',
    category: 'Audit',
    itTerm: 'Modello 231 & OdV (Organismo di Vigilanza)',
    zhTerm: '231 企业反腐与刑事合规组织模型及监督机构',
    explanationZh: '防范企业因商业贿赂公立医院医生或严重税务欺诈被禁止参与招标及巨额罚金的唯一法律免责体系。',
    explanationIt: 'Sistema di controllo interno ex D.Lgs. 231/2001 vigilato dall’OdV per prevenire reati contro la PA e reati tributari.',
  },
  {
    id: 'g-26',
    category: 'Audit',
    itTerm: 'Art. 2446 / 2447 Codice Civile (Perdite sul Capitale)',
    zhTerm: '亏损超实收资本三分之一法定警示条款',
    explanationZh: '亏损导致净资产跌破注册资本 2/3 时必须及时召集股东会审议资产报告并筹备补资，防止触发公司董事连带责任。',
    explanationIt: 'Obblighi assembleari e di ricapitalizzazione in caso di riduzione del capitale oltre un terzo per perdite.',
  },
  {
    id: 'g-27',
    category: 'Tax',
    itTerm: 'FatturaPA & SDI (Sistema di Interscambio)',
    zhTerm: '意大利法定电子发票与税务局交换枢纽',
    explanationZh: '意境内几乎所有 B2B/B2G 开票均须生成 XML 格式经国家 SDI 平台路由发送才算合法开立，普通 PDF 发票视同未开！',
    explanationIt: 'Sistema pubblico dell’Agenzia delle Entrate attraverso cui transitano obbligatoriamente tutte le fatture elettroniche XML.',
  },
  {
    id: 'g-28',
    category: 'Tax',
    itTerm: 'Nota di Credito (TD04 - Art. 26 DPR 633)',
    zhTerm: '增值税贷项冲红凭证',
    explanationZh: '用于商业返利结算、退货或改价冲销原发票并依法扣回对应销项 IVA 的法定电子单据，必须关联原发票且注意法定时限。',
    explanationIt: 'Documento XML per stornare ricavi e recuperare l’IVA a seguito di premi contrattuali, resi o errori di fatturazione.',
  },
  {
    id: 'g-29',
    category: 'Tax',
    itTerm: 'Prospetto di Raccordo Fiscale (Variazioni IRES/IRAP)',
    zhTerm: '税会差异调整明细表',
    explanationZh: '从 0L 法定税前利润出发，逐行调增/调减永久与暂时性税务差异以算出年度 IRES 与 IRAP 应税所得的核心底稿。',
    explanationIt: 'Prospetto di calcolo che parte dal risultato civilistico OIC per determinare il reddito imponibile IRES e il valore produzione IRAP.',
  },
  {
    id: 'g-30',
    category: 'Tax',
    itTerm: 'Cassetto Fiscale',
    zhTerm: '意大利税局企业税务档案电子信箱',
    explanationZh: '每个企业在 Entratel 税局门户中的官方电子档案袋，可实时查看历年所有已提交税表、F24 实缴回执、退税进度及潜在催缴记录。',
    explanationIt: 'Area riservata sul portale Agenzia delle Entrate contenente dichiarazioni, versamenti F24, rimborsi e carichi fiscali.',
  },
  {
    id: 'g-31',
    category: 'Tax',
    itTerm: 'F24 & Compensazione Orizzontale',
    zhTerm: '意大利统一缴税单与税种横向互抵',
    explanationZh: '意大利用于交 IVA、IRES、IRAP、预扣税 1040 及 INPS 社保的标准表格；使用留抵 IVA 横向抵交社保或个税称横向抵扣。',
    explanationIt: 'Modello unificato di versamento fiscale; la compensazione orizzontale consente di usare un credito (es. IVA) per pagare debiti di natura diversa.',
  },
  {
    id: 'g-32',
    category: 'Tax',
    itTerm: 'LIPE (Liquidazioni Periodiche IVA)',
    zhTerm: '季度增值税清算通讯表',
    explanationZh: '按季向税局报送每月进项、销项及留抵/应交汇总的 XML 报告，SAP 数据须与月度实缴金额完全勾稽。',
    explanationIt: 'Comunicazione trimestrale riepilogativa delle liquidazioni mensili IVA trasmesse all’Agenzia delle Entrate.',
  },
  {
    id: 'g-33',
    category: 'Tax',
    itTerm: 'Bolletta Doganale / Prospetto Riepilogativo ADM',
    zhTerm: '海关进口报关电子会计摘要单',
    explanationZh: '从中国直采依诺肝素进口时，在 SAP 账簿行使 10% 进口增值税抵扣权利的唯一合法原始税务凭证（由海关网站下载）。',
    explanationIt: 'Documento contabile ufficiale scaricabile dal portale ADM, indispensabile per portare in detrazione l’IVA all’importazione.',
  },
  {
    id: 'g-34',
    category: 'Accounting',
    itTerm: 'Bilancio di Verifica',
    zhTerm: '意大利试算平衡表（Trial Balance）',
    explanationZh: '涵盖期初、借贷累计与期末余额的全科目汇总表；2027 年双轨并行期间每月用于核对 SAP 0L 与事务所账务差异。',
    explanationIt: 'Situazione contabile analitica di tutti i conti patrimoniali ed economici utilizzata per i controlli di chiusura mensili.',
  },
  {
    id: 'g-35',
    category: 'Accounting',
    itTerm: 'Nota Integrativa & Relazione sulla Gestione',
    zhTerm: '财务报表附注与董事会经营报告',
    explanationZh: '附注逐项解释资产负债表变化、关联交易、未到期租赁承诺等；达标中型公司还须随年报提交管理层经营情况说明。',
    explanationIt: 'Documenti descrittivi obbligatori a corredo del Bilancio CEE, inclusa l’informativa su parti correlate, rischi e continuità.',
  },
  {
    id: 'g-36',
    category: 'Accounting',
    itTerm: 'Imposte Anticipate (DTA) e Differite (DTL) — OIC 25',
    zhTerm: '递延所得税资产与负债',
    explanationZh: 'DTA 主要源于尚未税前扣除的估算准备金（Payback/坏账超 0.5%/存货跌价）；DTL 主要源于未实现汇兑收益。',
    explanationIt: 'Attività e passività fiscali generate dalle differenze temporanee tra risultato civilistico OIC e imponibile fiscale IRES.',
  },
  {
    id: 'g-37',
    category: 'Pharma',
    itTerm: 'Codice AIC (Autorizzazione Immissione in Commercio)',
    zhTerm: '意大利药品国家上市许可编码',
    explanationZh: 'AIFA 授予依诺肝素不同规格包装的 9 位唯一代码，所有医院招标、药房定价、NSO 订单与 3PL 库存必须按 AIC 追踪。',
    explanationIt: 'Codice identificativo univoco rilasciato da AIFA per ogni singola confezione/dosaggio di medicinale commercializzabile.',
  },
  {
    id: 'g-38',
    category: 'Pharma',
    itTerm: 'Prezzo Ex-Factory vs Prezzo al Pubblico',
    zhTerm: '药厂法定出厂价 vs 含税零售指导价',
    explanationZh: '医保报销药（Classe A）在意大利官报（Gazzetta Ufficiale）公示定价，通常药厂标准出厂份额约为不含税零售价的 66.65%（须结合 2024 零售分成调整）。',
    explanationIt: 'Struttura del prezzo regolato dei farmaci Classe A negoziato con AIFA, ripartito per legge tra azienda, grossisti e farmacie.',
  },
  {
    id: 'g-39',
    category: 'Pharma',
    itTerm: 'Campioni Gratuiti (D.Lgs. 219/2006)',
    zhTerm: '合规免费医药样品',
    explanationZh: '须印制“非卖品”标识并严控向单个医生发放年度盒数上限的学术推广样品，财务必须单独台账核销以免视同销售。',
    explanationIt: 'Confezioni omaggio destinate esclusivamente ai medici nel rispetto dei limiti normativi quantitativi per anno e senza valore commerciale.',
  },
  {
    id: 'g-40',
    category: 'SAP',
    itTerm: 'FB50L vs FB50 & Validation Rule OB28',
    zhTerm: '指定分类账手工凭证与防串账校验规则',
    explanationZh: 'FB50 会同时过入 0L 和 Z1；做 IFRS 16 或集团专属调整必须用 FB50L 限定 Ledger Group = Z1，并用 OB28 锁死误过账。',
    explanationIt: 'Transazione FB50L per isolare le scritture sul solo Ledger Z1, protetta da regole di validazione OB28 contro errori operativi.',
  },
  {
    id: 'g-41',
    category: 'Audit',
    itTerm: 'Circolarizzazione & Lettera di Patronage',
    zhTerm: '第三方函证与母公司财务支持函（安慰函）',
    explanationZh: '审计师向 ASL/批发商发函核对余额；若子公司扩编期出现净资产承压，常由深圳母公司签发财务支持承诺保证持续经营。',
    explanationIt: 'Richieste di conferma saldi inviate dal Revisore a terzi e dichiarazione della Casa Madre a supporto della continuità aziendale.',
  },
  {
    id: 'g-42',
    category: 'Audit',
    itTerm: 'DPR 441/1997 (Presunzione di Cessione)',
    zhTerm: '存货盘亏/报废“视同隐瞒销售”推定法令',
    explanationZh: '短缺或过期依诺肝素未履行提前 5 天报备税局/合法危废处置单据销毁时，税局可依法推定货物已黑市卖出并追税罚款！',
    explanationIt: 'Norma fiscale che presume venduta senza fattura qualsiasi merce mancante in magazzino o distrutta senza procedura certificata.',
  },
];

export const COMM_SCRIPTS: CommScript[] = [
  {
    id: 'scr-1',
    recipient: 'Studio Commercialista (外部会计师事务所)',
    title: {
      zh: '催收月度试算平衡表与进销项 IVA 清算表（用于总部并行核对）',
      it: 'Richiesta Bilancio di Verifica mensile e Liquidazione IVA per riconciliazione HQ',
    },
    contextZh: '在 2027 年 SAP 与外包并行对账期，每月 D+3 到 D+4 发给事务所要求提供结构化核对底稿。',
    italianBody: `Gentile Dottore / Team Studio,
ai fini della chiusura mensile e della riconciliazione con il nostro gestionale SAP (Ledger 0L), Vi preghiamo di inviarci entro giovedì alle ore 12:00:
1. Il Bilancio di Verifica progressivo aggiornato a fine mese con dettaglio dei conti patrimoniali ed economici;
2. Il prospetto della Liquidazione IVA mensile con separazione tra operazioni in Split Payment, reverse charge (TD17/TD18) e crediti compensati/chiesti a rimborso TR;
3. L'elenco delle eventuali scritture di assestamento o ratei/risconti da Voi rilevati nel mese.

Restiamo a disposizione per allinearci rapidamente su eventuali scostamenti. Cordiali saluti.`,
  },
  {
    id: 'scr-2',
    recipient: 'Studio Commercialista & Consulente Fiscale (税务顾问)',
    title: {
      zh: '核对 Payback 实缴后的 10% IVA 扣回与 Modello TR 退税计划',
      it: 'Allineamento su scorporo IVA Payback e istanza Modello IVA TR',
    },
    contextZh: '向各医疗大区银行完成 Payback 付款后，立即邮件确认行权追回 10% 进项税并推动季度 TR 退税回血。',
    italianBody: `Gentile Dottore,
con la presente trasmettiamo le contabili bancarie dei versamenti Payback effettuati alle Regioni in esecuzione della determina AIFA allegata.
Vi chiediamo cortese conferma circa:
- L'annotazione nei registri IVA acquisti del mese corrente dello scorporo IVA al 10% (ex art. 1 c. 394 L. 205/2017 e art. 26 DPR 633);
- Il conseguente utilizzo del fondo rischi pregresso (B.4) e il rigiro delle relative imposte anticipate IRES (OIC 25);
- La verifica dei requisiti di aliquota media / Split Payment per procedere con l'istanza Modello IVA TR a rimborso con Visto di conformità.

Grazie e cordiali saluti.`,
  },
  {
    id: 'scr-3',
    recipient: 'Depositario 3PL (第三方医药托管仓)',
    title: {
      zh: '要求提供月末含批号、效期与退货隔离状态的盘存报表',
      it: 'Richiesta giacenze mensili per lotto, data di scadenza e merce in quarantena',
    },
    contextZh: '每月 D+1 发送给 3PL，确保 SAP 账实一致并抓出剩余效期不足 12 个月/6 个月的依诺肝素批次。',
    italianBody: `Spett.le Depositario / Ufficio Logistica,
per le operazioni di chiusura contabile mensile e verifica valorizzazione magazzino, Vi chiediamo cortesemente di trasmettere entro domani mattina il report giacenze alla data di fine mese in formato Excel, comprensivo di:
- Codice AIC / SKU Enoxaparina e numero di lotto;
- Data di scadenza e stato qualità (vendibile, quarantena, resi/scaduti);
- Elenco dei DDT in uscita con data di consegna effettiva a cavallo di fine mese (ultimi 3 giorni lavorativi) per la verifica di cutoff.

Ringraziamo per la collaborazione. Cordiali saluti.`,
  },
  {
    id: 'scr-4',
    recipient: 'Revisore Legale (法定独立审计师)',
    title: {
      zh: '安排年度 3PL 监盘及提供关联转移定价与母公司财务支持函',
      it: 'Pianificazione inventario fisico 3PL, documentazione TP e Comfort Letter',
    },
    contextZh: '年度法定审计前沟通邮件，主动展示管理层在库存、Payback 模型与持续经营上的严谨把控。',
    italianBody: `Gentile Dottore / Team di Revisione,
in vista delle attività di revisione sul bilancio d'esercizio, confermiamo la disponibilità del Depositario 3PL per la Vostra partecipazione all'inventario fisico di fine anno nella data concordata.
Stiamo inoltre predisponendo il pacchetto completo di supporto che include:
1. Il prospetto analitico con analisi retrospettiva per le stime di Payback, premi ai grossisti (OIC 34) e fondo resi Assinde;
2. La situazione aggiornata dei trasferimenti Intercompany e la riconciliazione con il bilancio di Gruppo SAP (0L vs Z1);
3. L'eventuale Comfort Letter della Casa Madre a supporto della continuità aziendale.

Rimaniamo in attesa della Vostra PBC list per avviare i caricamenti. Cordiali saluti.`,
  },
  {
    id: 'scr-5',
    recipient: '深圳总部 SAP 项目组 & 集团财务部 (HQ ERP & Consolidation)',
    title: {
      zh: '中意双语要求在 SAP 上线蓝图锁定 0L/Z1 防串账及意大利本土合规红线',
      it: 'Allineamento requisiti mandatori SAP Italia: isolamento 0L/Z1 e DRC',
    },
    contextZh: '在推进 2027 年 SAP 上线及双轨对账项目会中发送，确保总部技术团队不漏掉任何意大利法定刚需。',
    italianBody: `Dear HQ SAP & Group Reporting Team (Copia per allineamento Italia),
Per garantire la piena conformità civilistica e fiscale della filiale italiana durante il go-live e la fase parallela 2027, richiediamo la validazione dei seguenti punti bloccanti:
1. Ledger Isolation: configurare regole di validazione (OB28) affinché le scritture IFRS 16 e le riclassifiche di Gruppo possano essere postate esclusivamente tramite FB50L sul Ledger Z1, preservando il Ledger 0L (OIC) puro;
2. Localizzazione SAP DRC: flusso completo FatturaPA (Split Payment "S"), NSO/CIG e autofatture TD17/TD18/TD19 entro il 15 del mese successivo;
3. Conservazione Sostitutiva: integrazione con provider certificato AgID per la conservazione legale decennale di registri IVA, Libro Giornale e XML SDI.

Restiamo a disposizione per il test UAT con lo Studio Commercialista.`,
  },
  {
    id: 'scr-6',
    recipient: 'Ufficio Crediti ASL / Ente Pubblico (公立医院财务处)',
    title: {
      zh: '礼貌追讨超期公立医院招标货款（附上 NSO 与 CIG 完整信息）',
      it: 'Sollecito pagamento fatture scadute verso ASL con dettaglio NSO / CIG',
    },
    contextZh: '公立医院 DSO 拉长时用于催款，先自证单据（NSO、CIG、DDT）合规齐全以排除对方技术卡单借口。',
    italianBody: `Spett.le ASL / Azienda Ospedaliera - Ufficio Ragioneria e Pagamenti,
con riferimento alle forniture di Enoxaparina di cui al prospetto allegato, segnaliamo che le fatture indicate risultano scadute oltre i termini contrattuali.
Tutte le fatture sono state regolarmente trasmesse via SDI in regime di Split Payment con corretto riferimento all'ordine NSO, al codice CIG e ai relativi DDT firmati in consegna.
Vi preghiamo gentilmente di confermare la data di messa in pagamento o di segnalarci con urgenza eventuali anomalie amministrative sui mandati.

Ringraziamo e porgiamo cordiali saluti.`,
  },
];
