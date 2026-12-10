import type { ModuleData } from '../types/finance';

export const MODULES_PART_2: ModuleData[] = [
  {
    id: 'm4',
    code: 'M4',
    badge: '税务与转移定价 · IVA, IRES, IRAP & TP',
    title: {
      zh: '意大利核心税种全攻略、纳税调整与转移定价防线',
      it: 'Fiscalità Diretta/Indiretta e Transfer Pricing: IVA, IRES, IRAP e Penalty Protection',
    },
    subtitle: {
      zh: '系统掌握医药留抵税退税（TR）、24% IRES 与 3.9%+ IRAP 差异、常见纳税调增调减项，以及确保罚款豁免的转移定价文档时间戳规则。',
      it: 'Rimborsi IVA (Modello TR), riprese fiscali IRES/IRAP (OIC 25), ritenute 770 e documentazione Transfer Pricing con firma digitale e marca temporale.',
    },
    lessons: [
      {
        id: 'm4-l1',
        code: '4.1',
        durationMin: 15,
        title: {
          zh: '增值税（IVA）全套实战：结构性留抵退税（Modello TR）与跨境申报',
          it: 'Gestione IVA nel Pharma: Liquidazione, Rimborsi TR, Visto di Conformità ed Esterometro',
        },
        summary: {
          zh: '破解药企“进项 22% 多、销项 10% 少 + Split Payment”的天然现金池困境，拿回 Modello TR 现金退税并避开 F24 抵税红线。',
          it: 'Come trasformare il credito IVA strutturale in cassa tramite istanza trimestrale TR / dichiarazione annuale, visto di conformità (€5.000) e gestendo TD16–TD19.',
        },
        sapFocusTag: 'Liquidazione IVA · Modello TR · Visto €5k · TD17/TD18',
        sections: [
          {
            heading: {
              zh: '一、医药企业为何天然积压 Credito IVA？三大成因与两条出路',
              it: '1. Perché il credito IVA strutturale cresce e come sbloccarlo (Compensazione vs Rimborso)',
            },
            lawTag: 'Art. 30 & 38-bis DPR 633/1972',
            body: {
              zh: '药品销售适用 **10% 税率**，而境内 3PL 仓储物流、医学会务、咨询、车队维修多为 **22% 税率**（即“税率倒挂 Aliquota media”），叠加公立医院 **Split Payment** 截留销项，导致药企常年产生巨额留抵税（Credito IVA）。盘活途径有二：\n1) **F24 横向抵缴（Compensazione orizzontale）**：用留抵 IVA 去抵缴公司每月要交的员工个税、社保 INPS、IRES/IRAP 甚至公司年费！**红线**：年度累计横向抵缴超过 **€5,000** 时，必须先提交含合格会计师/审计师**合规签证（Visto di conformità）**的年度 IVA 申报表（或季度 TR 表），并在提交后等待法定冷却期（第 10 日起）方可通过 Entratel/F24 渠道抵扣。\n2) **向税局申请现金退税（Rimborso IVA）**：只要符合**税率平均差条件（Aliquota media 销项平均税率 × 1.10 < 进项平均税率）**或**Split Payment 条件**，即可每季度通过 **Modello IVA TR**（第 1–3 季度结束次月月底前）或年度 IVA 申报直接申请退还现金到银行账户！通常单次申请退税不超过 €30,000 免于担保/签证，超过 €30,000 在签署合规声明 + 附带 Visto di conformità 且非高风险企业时可免交银行保函（Fideiussione）。',
              it: 'Il pharma beneficia dei requisiti di aliquota media e Split Payment per chiedere il rimborso trimestrale (Modello IVA TR entro fine mese successivo al trimestre) o annuale. Per compensazioni orizzontali in F24 > €5.000 o rimborsi > €30.000 è necessario il Visto di Conformità (salvo garanzie o esoneri ISA).',
            },
          },
          {
            heading: {
              zh: '二、关键月度/季度 IVA 申报节点与跨境 TD 代码清单',
              it: '2. Adempimenti periodici: LIPE, Esterometro (TD17/TD18/TD19) e Dichiarazione Annuale',
            },
            lawTag: 'Art. 21-bis D.L. 78/2010 / SDI Esterometro',
            body: {
              zh: '除每月 16 日清算（Liquidazione mensile，12 月另有 12 月 27 日 Acconto IVA 预缴），财务负责人须重点复核：① **LIPE（季度增值税清算汇总表）**：每季度结束次次月月底前申报（Q1 5/31、Q2 9/16、Q3 11/30、Q4 随年报或 2 月底），SAP 生成的税表必须与 F24 实缴完全勾稽；② **跨境自开电子集成（取代旧 Esterometro）**：向欧盟或境外购买服务（如总部 IT 服务、境外医学顾问/CRO 费）必须按交易发生日起次月 15 日内通过 SDI 传送 **TD17**；购买欧盟货物发 **TD18**；购买已在意境内仓库的境外非居民货物发 **TD19**。逾期漏发按每张单据处以行政罚款！',
              it: 'Attenzione ai termini SDI per le operazioni transfrontaliere (ex Esterometro): invio TD17 (servizi esteri), TD18 (beni UE) e TD19 (beni già in Italia da soggetto estero) entro il 15 del mese successivo al ricevimento/effettuazione.',
            },
          },
        ],
        redFlag: {
          zh: 'F24 抵税封杀红线（2024 年 7 月新规）：意大利现行严厉规定，若公司存在已过申诉期且未解决的税务催缴单（Ruoli / Accertamenti esecutivi）累计超过 **€100,000**（此前或特定情形下亦有严格限制），系统会直接冻结全部 F24 横向抵缴权限（含 Credito IVA 抵交社保），且错误抵扣会处以 30% 罚款！',
          it: 'Blocco Compensazioni F24: in presenza di carichi affidati all’agente della riscossione scaduti sopra €100.000 è vietata qualsiasi compensazione in F24 (D.L. 39/2024). Controllare sempre il Cassetto Fiscale prima di inviare F24 a saldo zero.',
        },
        phrases: [
          {
            situationZh: '要求会计师评估本季度是否满足 Modello IVA TR 现金退税与银行保函豁免条件',
            situationIt: 'Verifica requisiti Rimborso trimestrale Modello IVA TR',
            phraseIt: 'Visto il continuo incremento del credito IVA dovuto all’aliquota del 10% e allo Split Payment, possiamo verificare se questo trimestre ricorrono i requisiti di aliquota media per presentare il Modello IVA TR a rimborso con Visto di conformità?',
            meaningZh: '鉴于 10% 税率与 Split Payment 导致留抵税持续增加，请协助评估本季度是否满足平均税率门槛，通过合规签证申请 Modello IVA TR 退税？',
          },
        ],
        quizzes: [
          {
            id: 'q-m4-l1-1',
            prompt: {
              zh: '公司 2026 年度累计有 €85,000 的 Credito IVA，财务希望用这笔留抵 IVA 在 F24 中横向抵缴下个月的员工个税与社保（金额 €18,000）。请问在无特殊免除条件下，必须先完成什么合规步骤？',
              it: 'Credito IVA annuale €85k; si intende compensare €18k in F24 per ritenute e INPS. Quale adempimento è obbligatorio prima della compensazione?',
            },
            options: [
              { zh: '直接由公司财务在银行网银发送 F24 抵缴即可', it: 'Invio diretto F24 da home banking' },
              { zh: '必须在年度 IVA 申报表上加盖合格人员 Visto di conformità 并提交税局，等待法定第 10 天后且通过 Entratel/Fisconline 渠道发送 F24', it: 'Presentazione della Dichiarazione IVA con Visto di conformità, attesa di 10 giorni e invio F24 esclusivamente tramite servizi telematici AdE' },
              { zh: '向银行申请 100% 不可撤销保函', it: 'Obbligo di fideiussione bancaria anche per compensazione' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！F24 横向抵缴年度累计超过 €5,000 时（普通企业），必须先提交带 Visto di conformità 的申报表，等待第 10 日生效，并且**禁止通过普通网银，必须通过税局官方渠道（Entratel / Fisconline）**传送 F24。',
              it: 'Esatto! Oltre €5.000 di compensazione orizzontale è obbligatorio il visto di conformità, attendere il 10° giorno successivo all’invio della dichiarazione e trasmettere l’F24 tramite canali telematici Agenzia delle Entrate.',
            },
          },
        ],
        suggestedQuestions: [
          '如果深圳总部向意大利子公司收取一笔 IT 系统分摊费（SAP 上线支持费），属于 TD17 还是关联特许权？需要代扣预提税吗？',
          '向税局申请 Modello TR 退税通常多久能实际到账？如果之前和母公司做过转移定价或海关进口，税局审核退税时会重点查什么？',
        ],
      },
      {
        id: 'm4-l2',
        code: '4.2',
        durationMin: 17,
        title: {
          zh: '企业所得税（IRES 24%）与大区税（IRAP 3.9%+）纳税调整及 OIC 25 递延税',
          it: 'IRES (24%), IRAP (3,9%+): Variazioni Permanenti, Temporanee e Fiscalità Differita OIC 25',
        },
        summary: {
          zh: '看懂外部事务所每年年底做的“税会调整表（Prospetto variazioni fiscali）”，一眼分清永久性差异（永远交不回的税）与暂时性差异（OIC 25 递延所得税）。',
          it: 'Distinzione tra riprese fiscali definitive e temporanee su auto, telefoni, svalutazione crediti/magazzino, compensi amministratori, ROL 30% e cambi non realizzati.',
        },
        sapFocusTag: 'IRES 24% · IRAP 3.9%+ · OIC 25 DTA/DTL · TUIR',
        sections: [
          {
            heading: {
              zh: '一、IRES（24%）与 IRAP（基准 3.9%，各区通常 3.9%–4.82%）计税基数区别',
              it: '1. Differenze strutturali tra base imponibile IRES e IRAP',
            },
            lawTag: 'TUIR DPR 917/1986 & D.Lgs. 446/1997',
            body: {
              zh: '意大利企业利润税由两块构成：\n1) **IRES（国家企业所得税，固定税率 24%）**：以法定利润表底行税前利润（Risultato ante imposte）为起点，加减 TUIR 规定的各项纳税调整。\n2) **IRAP（大区生产活动税，基础税率 3.90%，不同大区如伦巴第/拉齐奥常略有上浮至约 3.9%–4.82%）**：核心在于其**计税基数大致等于法定损益表 A（营业总产值）减部分 B（营业成本）**，但**绝大多数常规长期雇员人工成本（B.9 全额可扣条件需满足长期合同 cuneo fiscale 全额扣除规定）、坏账计提（B.10.d）与利息支出（C.17）原则上不可在 IRAP 税前扣除**！因此，**即使公司利润表因坏账计提大额亏损或高利息亏损，IRAP 依然可能要缴重税**！',
              it: 'L’IRES (24%) parte dall’utile ante imposte. L’IRAP (3,9% base, variabile per Regione) colpisce il valore della produzione netta (A - B parziale): non ammette in deduzione svalutazioni crediti (B.10.d), accantonamenti rischi (B.12) e oneri finanziari (C.17), potendo generare imposta IRAP dovuta anche con bilancio in perdita civilistica!',
            },
          },
          {
            heading: {
              zh: '二、永久性差异 vs 暂时性差异（OIC 25 递延所得税资产/负债）速查',
              it: '2. Variazioni Permanenti vs Temporanee (Imposte Anticipate DTA / Differite DTL)',
            },
            body: {
              zh: '■ **典型永久性差异（不确认递延税，永久影响有效税率 ETR）**：\n- 非员工福利公车费用（80% 不可扣）或福利车（30% 不可扣）；\n- 商务餐饮酒店（25% 不可扣）；\n- 电话及移动通讯费（20% 不可扣，art. 102 c.9 TUIR）；\n- 行政罚款（Multe / Sanzioni）及非合规招待费（100% 不可扣）；\n- 交际费（Spese di rappresentanza）超过年度营收法定比例（年营收 ≤1,000 万欧上限为 1.5%）的部分。\n■ **典型暂时性差异（产生 IRES 24% 递延所得税 DTA / DTL，对应 0L 科目 C.II.5-ter / B.2）**：\n- **应收账款坏账准备**：税法每年限扣应收总额 0.5%（累计不超 5%），超额计提产生 **DTA**；\n- **存货跌价准备 / 估算型风险准备金（Payback/Assinde/诉讼）**：财务当期扣减，税法等到实际销毁或实际支付/法定时点扣减，产生 **DTA**；\n- **董事酬金（Compenso Amministratori）**：收付实现制（Principio di cassa），12 月计提但次年 1 月 12 日后才发放的，当年调增并形成 **DTA**（若确定于次年发放）；\n- **利息支出 ROL 30% 上限（art. 96 TUIR）**：净利息费用超过 30% 税务 EBITDA（ROL）部分当年调增，可结转未来抵扣并产生 **DTA**；\n- **期末未实现汇兑收益/损失（art. 110 c. 3 TUIR）**：仅在实际汇兑结算时征税/扣除，期末估值损益产生 **DTA 或 DTL**！',
              it: 'Permanenti: quote indeducibili auto, vitto 25%, telefonia 20%, multe, rappresentanza oltre soglia. Temporanee (con impatto OIC 25 DTA/DTL): svalutazione crediti oltre lo 0,5%, fondi svalutazione magazzino e rischi Payback, compensi amministratori non pagati entro il 12/01 (cassa), interessi passivi eccedenti il 30% del ROL, differenze cambi da valutazione non realizzate.',
            },
          },
        ],
        redFlag: {
          zh: 'OIC 25 谨慎性陷阱：意大利会计准则要求确认**递延所得税资产（DTA）必须满足“合理确定性（Ragionevole certezza）”**——即未来几年公司具备足够的应税所得来吸收这些 DTA！如果子公司处于新拓展期连年税务亏损，审计师（Revisore）不会允许你在 0L 无限制挂账 DTA 粉饰利润，必须核验 3–5 年税务盈利预测！',
          it: 'Test di recuperabilità DTA (OIC 25): le imposte anticipate possono essere iscritte in C.II.5-ter solo in presenza della ragionevole certezza di futuri redditi imponibili IRES sufficienti a riassorbirle. In presenza di perdite fiscali ricorrenti, il Revisore ne imporrà lo stralcio.',
        },
        phrases: [
          {
            situationZh: '向外部事务所索要当年 IRES/IRAP 纳税调整清单并与 0L 递延税勾稽',
            situationIt: 'Richiesta prospetto variazioni fiscali IRES/IRAP e OIC 25',
            phraseIt: 'Potremmo ricevere la bozza del prospetto di raccordo fiscale IRES e IRAP distinguendo chiaramente le riprese definitive da quelle temporanee, così da verificare l’iscrizione delle imposte anticipate OIC 25 nel Ledger 0L?',
            meaningZh: '请提供本年 IRES 与 IRAP 纳税调整草表，明确区分永久性与暂时性差异，以便我们在 SAP 0L 核验 OIC 25 递延所得税的计提？',
          },
        ],
        quizzes: [
          {
            id: 'q-m4-l2-1',
            prompt: {
              zh: '假设 2026 年底，公司为一位常驻意大利的法定代表人/董事（Amministratore）计提了 2026 年度奖金 €40,000（计入 2026 费用 B.7），但资金直到 2027 年 2 月 15 日才实际汇入其个人账户。请问 2026 年 IRES 纳税申报和 0L 递延税该如何处理？',
              it: 'Compenso amministratore di €40.000 stanziato nel 2026 ma pagato il 15 febbraio 2027. Qual è il trattamento IRES 2026?',
            },
            options: [
              { zh: '属于 2026 年权责发生制费用，直接在 2026 年税前扣除', it: 'Deducibile interamente nel 2026 per competenza' },
              { zh: '错过了次年 1 月 12 日“扩大收付实现制”截止日：2026 年需全额做 IRES 纳税调增（+€40,000），符合条件时确认 €9,600 递延所得税资产（DTA），2027 年实际发放时纳税调减', it: 'Variazione in aumento IRES 2026 (+€40k) perché pagato oltre il 12/01 (principio di cassa allargato); iscrizione DTA €9.600 e deduzione nel 2027' },
              { zh: '属于永久性不可扣除差异，永远不能扣税', it: 'Indeducibile definitivamente' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！art. 95 c. 5 TUIR 规定董事酬金按收付实现制扣除，仅若在次年 1 月 12 日前发放（Cassa allargata）才算入上年度扣除。2 月 15 日发放需 2026 年调增，并按 24% IRES 确认 €9,600 DTA，2027 年实际支付时冲回并扣除。',
              it: 'Corretto! Ex art. 95 c. 5 TUIR i compensi agli amministratori sono deducibili per cassa (entro il 12 gennaio per il principio di cassa allargata). Il pagamento a febbraio genera una variazione temporanea con DTA al 24% (€9.600).',
            },
          },
        ],
        suggestedQuestions: [
          '如果我们从深圳总部获得一笔关联方欧元借款，意大利“30% ROL（税务 EBITDA）”利息扣除限额具体怎么计算？',
          '“10% 药品优惠税率下，手机费和餐费的不可抵扣进项 IVA”在 IRES 税前也是按 80% / 75% 限制扣除，还是全额允许扣？',
        ],
      },
      {
        id: 'm4-l3',
        code: '4.3',
        durationMin: 16,
        title: {
          zh: '跨境关联采购与转移定价（TP）合规及惩罚性罚款豁免',
          it: 'Transfer Pricing (TP): Strategia LRD, Documentazione Nazionale e Marca Temporale',
        },
        summary: {
          zh: '公司核心货源全来自关联方，一旦意大利税局认定进口价格偏高人为压低意大利利润，可能补税 +100% 重罚！学习如何用合规文件与时间戳锁死免罚护盾。',
          it: 'Come difendere i prezzi di trasferimento intercompany dell’Enoxaparina: analisi TNMM per distributore a rischio limitato e requisiti formali di Penalty Protection.',
        },
        sapFocusTag: 'TP · TNMM Benchmark · Marca Temporale · TP Adjustment',
        sections: [
          {
            heading: {
              zh: '一、商业化分销 S.r.l. 在集团价值链中的定位与 TNMM 利润基准',
              it: '1. Profilo funzionale (LRD) e margine operativo TNMM di mercato',
            },
            lawTag: 'Art. 110 c. 7 TUIR / D.M. 14.05.2018',
            body: {
              zh: '中资药企在意大利设立本地商业化子公司（负责销售、招标、学术推广，而核心知识产权 AIC 研发/生产技术掌握在中国总部），在转移定价（Transfer Pricing）实务中通常被定位为**有限风险分销商（LRD - Limited Risk Distributor）**或常规分销商。意大利税局主要使用 **交易净利润法（TNMM）**，以营业利润率（ROS / EBIT Margin）对比欧洲同业独立医药分销公司的可比公司四分位区间（Benchmark，例如常见分销区间约在 2%–5% 左右，视实际风险承担而定）。如果意大利子公司因关联进价过高导致连续多年营业亏损而总部大赚，必然成为税局与海关双重重点稽查靶标！',
              it: 'Una S.r.l. distributrice commerciale di Enoxaparina acquistata dalla casa madre è generalmente profilata come Limited Risk Distributor (LRD), verificata tramite metodo TNMM (indicatore ROS/EBIT Margin) su benchmark europei.',
            },
          },
          {
            heading: {
              zh: '二、救命护盾：Penalty Protection（罚款豁免权）与电子时间戳',
              it: '2. Penalty Protection: Masterfile, Documentazione Nazionale e Marca Temporale',
            },
            lawTag: 'Provvedimento AdE 23.11.2020',
            body: {
              zh: '即使备齐转移定价报告，如果被税局调整仍可能面临补缴税款 + **90% 至 180%（含不忠实申报罚金）的巨额罚款**！意大利税法给予企业唯一的免罚护盾是 **Penalty Protection**，必须严丝合缝同时满足以下三大形式要件（缺一不可，且不能事后补救！）：\n① 备齐符合 OECD 标准与意税局 2020 年 11 月新规格式的两份文件：**集团主文档（Masterfile）** 与 **意大利国别本地文档（Documentazione Nazionale，须为意大利语撰写，含关联采购成本拆解及对账表）**；\n② 两份文件必须由意大利公司法定代表人（Legale Rappresentante）加盖**合格电子签名（Firma Digitale）及精确电子时间戳（Marca Temporale）**；\n③ 电子时间戳的日期**绝对不能晚于当年 Modello Redditi SC 所得税年报提交日**（常规自然年企业为次年 10 月 31 日或法定延展日），并在年报 **RS 表（Quadro RS）**中勾选声明已备妥 TP 文档！',
              it: 'Per ottenere l’esimente sanzionatoria (Penalty Protection dal 90%-180% di sanzioni), l’impresa deve predisporre Masterfile e Documentazione Nazionale (in italiano), apporre Firma Digitale e Marca Temporale entro la data di invio della dichiarazione Redditi SC e barrare l’opzione nel Quadro RS.',
            },
          },
          {
            heading: {
              zh: '三、年末 TP 调价（TP Year-End Adjustment）引发的连锁地震',
              it: '3. Impatto di eventuali TP Adjustment di fine anno su Bilancio, IVA e Dogane',
            },
            body: {
              zh: '很多集团习惯在年底（12 月）发现意大利子公司 ROS 偏高或偏低，由总部直接发一张“年末转移定价调整贷项/借项通知单（TP Adjustment）”。在意大利必须极度谨慎：① 如果涉及货物采购单价重算（调增或调减已进口药品价格），**可能触发意大利海关（ADM）补充申报完税价格及 10% 进口 IVA 调整**；② 单纯针对利润率做纯金融性补偿调整而不修改单价时，在意大利税法上必须具备预先签署的完整关联定价协议支持且具备商业实质，并区分是否为增值税应税对价（通常按 EU VAT Expert Group 指引若不对应具体货物或服务变更往往视为 fuori campo IVA，但若挂钩具体单批货物价格修改则需严格比对海关与 IVA 影响）。因此最佳策略是**在 Q3/Q4 提前用动态采购调价（Prospective price adjustment）平滑利润**，尽量避免年底一刀切大额事后调账！',
              it: 'Gli aggiustamenti TP retroattivi di fine anno espongono a rischi di rettifica doganale (valore in dogana ADM) e incertezze IVA (fuori campo vs variazione imponibile). È sempre preferibile eseguire aggiustamenti prospettici sui prezzi di fornitura in Q3/Q4.',
            },
          },
        ],
        redFlag: {
          zh: '不可逆转的时间死线：曾经有外资子公司虽然花重金请四大写了漂亮的 TP 报告，但因法定代表人忘在提交年报前给 PDF 加盖“电子时间戳（Marca Temporale）”或忘记在所得税表 RS 栏打勾，税局在 3 年后稽查时直接判定“丧失 Penalty Protection”，不仅补税还被全额加罚 90%+！',
          it: 'Errore irreparabile: dimenticare di apporre la Marca Temporale sui PDF (Masterfile + Documentazione Nazionale) prima dell’invio di Redditi SC o dimenticare la spunta nel Quadro RS fa decadere automaticamente la Penalty Protection!',
        },
        phrases: [
          {
            situationZh: '向总部税务及当地事务所同步转移定价时间戳最后死线',
            situationIt: 'Coordinamento scadenza Marca Temporale Documentazione TP',
            phraseIt: 'Ricordiamo al Gruppo e allo Studio che Masterfile e Documentazione Nazionale (in italiano) devono essere firmati digitalmente con Marca Temporale prima della presentazione del modello Redditi SC e con barratura del Quadro RS per mantenere la Penalty Protection.',
            meaningZh: '提醒集团与会计师事务所：主文档与意大利语本地文档必须在提交所得税申报表之前完成电子签名加盖时间戳，并在 RS 表勾选以保全罚款豁免权。',
          },
        ],
        quizzes: [
          {
            id: 'q-m4-l3-1',
            prompt: {
              zh: '公司在 2027 年 10 月 28 日提交了 2026 年度所得税年报（勾选了拥有 TP 文档），但 11 月 5 日才让董事长签字并加盖电子时间戳在本地 TP 文档 PDF 上。下列哪项后果是对的？',
              it: 'Dichiarazione Redditi inviata il 28 ottobre; Firma Digitale e Marca Temporale apposte sul documento TP il 5 novembre. Qual è la conseguenza?',
            },
            options: [
              { zh: '没问题，只要在当年年底（12 月 31 日）前签字盖戳即可', it: 'Valida entro il 31 dicembre' },
              { zh: '不符合要求！时间戳晚于所得税年报提交日，一旦被稽查调整将直接丧失 Penalty Protection 免罚护盾', it: 'Decadenza dalla Penalty Protection: la Marca Temporale è successiva alla data di trasmissione della dichiarazione' },
              { zh: '只需向税局写一封 PEC 说明延迟原因即可恢复豁免', it: 'Basta inviare una PEC esplicativa' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！税局规定极度严苛：Masterfile 与 Documentazione Nazionale 的电子签名和 Marca Temporale 必须在提交 Redditi SC 年报（或法定 90 天补正期内严格按补正规则处理）之前完成，晚于正常提交日将丧失形式保护。',
              it: 'Esatto! La marca temporale apposta successivamente all’invio ordinario di Redditi SC fa venire meno il requisito temporale della Penalty Protection (salvo eventuale integrativa nei 90 giorni entro i limiti di legge).',
            },
          },
        ],
        suggestedQuestions: [
          '如果我们和欧洲关联公司采购时也做转移定价，除了 TNMM，还需要对比海关进口完税价格吗？',
          '母公司从深圳派驻或提供给意大利的 IT/注册法规支持服务，如果想向意大利收取合理分摊费，需要准备什么合规证明以免被视作利润转移？',
        ],
      },
    ],
  },
  {
    id: 'm5',
    code: 'M5',
    badge: '月结作战与双轨对账 · Monthly Close & 2027 SAP',
    title: {
      zh: '月结关键科目管控、异常数据诊断与 2027 SAP 双轨对账',
      it: 'Chiusura Mensile, Analisi Scostamenti Anomali e Riconciliazione Parallela SAP 2027',
    },
    subtitle: {
      zh: '建立中资意大利医药 CFO 专属的 D-2 至 D+5 月结节奏表、十大盯防科目预警红线、定量异动拆解法，以及 2027 年 SAP 与外包事务所对账机制。',
      it: 'Calendario di chiusura D-2/+5, i 10 conti critici del Bilancio CEE, tecniche quantitative di anomaly detection e protocollo di riconciliazione 0L vs Commercialista.',
    },
    lessons: [
      {
        id: 'm5-l1',
        code: '5.1',
        durationMin: 15,
        title: {
          zh: '医药企业 D-2 至 D+5 月结地图与十大重点盯防科目',
          it: 'Timeline di Chiusura Mensile (D-2 a D+5) e i 10 Conti Critici da Monitorare',
        },
        summary: {
          zh: '不再被动等待事务所月底给试算表！掌握作为负责人每月必须主动冻结、核对和签字放行的十大核心科目与关账关口。',
          it: 'Ruolo attivo del Finance Lead nella chiusura mensile: cutoff spedizioni, controllo rimanenze 3PL, fondi Payback/Assinde, IVA e scadenziario ASL.',
        },
        sapFocusTag: 'Close Cockpit · Cutoff · 10 Key Accounts · OB52',
        sections: [
          {
            heading: {
              zh: '一、医药商业化子公司 D-2 至 D+5 关账作战表',
              it: '1. La sequenza operativa della chiusura mensile',
            },
            body: {
              zh: '① **D-2 至 D-1**：锁定本月出库截止日（Cutoff DDT 运单与 3PL 实际出库交付日一致，防止“SAP 开了账单但 3PL 下个月才把药交承运人”）；完成银行网银对账与外币汇率导入。\n② **D+1 至 D+2**：锁定采购发票（MIRO）与待收货暂估（GR/IR）；完成 3PL 仓库存盘点核对表及近效期跌价测算；接收工资外包顾问（Consulente del Lavoro）发来的月度薪资、社保与 TFR/年假总表（Cedolini/Prospetto contabile）。\n③ **D+3**：计算并过账四大医药预提——医院端 Payback、零售端 1.83% Payback、Grossisti 年终返利（OIC 34 冲 A.1）、Assinde 退货准备及 AIFA 5%；同步做 0L 与 Z1 准则分离凭证（IFRS 16 租赁、递延税更新）。\n④ **D+4 至 D+5**：执行 **月度异常数据诊断扫描** → 推进 **2027 年 SAP 0L 与外部事务所报表对账** → 输出中意双语《月度经营与合规简报》上报深圳总部，并锁死当月 IVA 账期与会计期间（OB52）。',
              it: 'D-2/D-1: Cutoff DDT 3PL e banche. D+1/D+2: Fatture passive, GR/IR, riconciliazione giacenze 3PL, cedolini paghe e TFR. D+3: Stime Payback, premi OIC 34, resi Assinde, AIFA 5% e scritture Z1 (IFRS 16). D+4/D+5: Analisi anomalie, riconciliazione parallelo 2027 e reporting HQ.',
            },
          },
          {
            heading: {
              zh: '二、财务负责人月结必查的五大核心重点科目（详见工作台全表）',
              it: '2. I primi 5 conti ad alta criticità in ogni chiusura mensile',
            },
            body: {
              zh: '1) **A.1 分渠道主营净收入**（核查 DD/DPC/Convenzionata/私立分拆与返利/Payback 冲减率）；\n2) **C.I.4 / B.11 存货与存货变动**（核查加权平均单价波动与＜12个月近效期跌价覆蓋）；\n3) **C.II.5-bis 留抵 IVA 余额**（核查进销项台账勾稽与 Split Payment 自动冲抵是否遗漏）；\n4) **B.4 / D.14 Payback 与返利准备金余额**（防止只提不冲或提不足）；\n5) **C.II.1 应收账款账龄**（公立医院逾期与争议扣款、私立医院信用告警）。完整 10 大科目清单可在【管理工作台 → 月结与异动】随时查阅并打卡！',
              it: 'Focus prioritario su: Ricavi netti per canale (A.1), Rimanenze 3PL e B.11, Credito IVA (C.II.5-bis), Fondi Payback/Premi/Assinde (B.4/D.14) e Scadenziario Crediti ASL vs Grossisti (C.II.1).',
            },
          },
        ],
        redFlag: {
          zh: '月结最常见死穴：“GR/IR 暂估过渡科目长期挂账（货物已入 3PL，总部关联发票或物流账单却一直没在 SAP 核销）”以及“跨月未回冲的预提费用（Accruals）导致同一笔 3PL 仓储费既预提又记了正式发票，造成费用重复扣两遍！”。',
          it: 'Anomalia classica: partite GR/IR aperte da oltre 60 giorni o ratei/fatture da ricevere (Accruals) non stornati automaticamente al ricevimento della fattura, causando duplicazione dei costi in B.7.',
        },
        phrases: [
          {
            situationZh: '月初要求人力资源外包（Consulente del Lavoro）按时提交完整薪资及 TFR 过账明细',
            situationIt: 'Richiesta prospetto contabile paghe mensile per chiusura D+2',
            phraseIt: 'Gentile Consulente, per rispettare la chiusura mensile di Gruppo entro il D+3, avremmo bisogno del prospetto contabile paghe (salari, oneri INPS/INAIL, rateo ferie/TFR e fondi 13esima) entro il secondo giorno lavorativo del mese.',
            meaningZh: '劳工顾问您好，为配合集团在 D+3 前完成月结，请于每月第 2 个工作日提供包含工资、社保、TFR 及年假/十三薪预提的完整入账明细表。',
          },
        ],
        quizzes: [
          {
            id: 'q-m5-l1-1',
            prompt: {
              zh: '月结时发现公司 3 月 30 日在 SAP 中向批发商开出了 €150,000 依诺肝素发票并确认了 3 月收入，但 3PL 托管仓反馈该批药品因为冷链车排期延误，直到 4 月 2 日才实际出库装车交付承运人。按照收入准则（OIC 34 & IFRS 15），正确的月结处理是？',
              it: 'Fattura emessa il 30 marzo (€150k), ma la merce lascia il Depositario 3PL solo il 2 aprile. Qual è l’azione corretta in chiusura di marzo?',
            },
            options: [
              { zh: '既然发票日期在 3 月且已发 SDI，收入就必须留在 3 月，否则与销项 IVA 申报对不上', it: 'Lasciare il ricavo a marzo per allineamento con l’IVA' },
              { zh: '执行 Cutoff 收入跨期调整：在 3 月底做红冲收入与还原 3PL 存货的暂估调整分录（4 月初自动回冲），仅保留 IVA 税务登记在 3 月', it: 'Effettuare scrittura di rettifica cutoff a fine marzo (storno ricavi a risconti/fatture e ripristino rimanenze), lasciando la sola IVA di competenza marzo' },
              { zh: '把发票作废并在 4 月重开', it: 'Annullare la fattura SDI' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！控制权转移（出库交付或签收，视合同 Incoterms）发生在 4 月，财务收入截止（Cutoff）与增值税开票时间（Momento impositivo IVA）完全允许且经常存在合理时间差，绝不能因为已开票就提前确认未交付的收入！',
              it: 'Esatto! La competenza economica (trasferimento del controllo ex OIC 34 / IFRS 15) prevale sulla data di fatturazione fiscale: a fine marzo si storna il ricavo e si reintegra il magazzino, mantenendo la liquidazione IVA invariata.',
            },
          },
        ],
        suggestedQuestions: [
          'SAP 中哪些费用预提（Accruals）可以用周期性自动冲销凭证（FBS1 / F.81），哪些像 Payback 不能自动全额冲销？',
          '十三薪（Tredicesima）和未休年假（Ferie maturate）每个月应当如何均匀预提入账？',
        ],
      },
      {
        id: 'm5-l2',
        code: '5.2',
        durationMin: 16,
        title: {
          zh: '六大定量诊断法：精准识别月结财务数据的异常波动',
          it: 'Analisi Scostamenti: 6 Metodi Quantitativi per Scovare Anomalie nei Dati Mensili',
        },
        summary: {
          zh: '手把手教你当毛利率突然跳升、留抵税暴涨或费用断崖式下跌时，不凭直觉猜，而是用 6 套交叉勾稽公式在 15 分钟内定位问题根源。',
          it: 'Ponte Margine (Price-Volume-Mix), check incrociato IVA 10%/22%, test incidenza Payback per canale, aging lotti 3PL e controllo rigiro accruals.',
        },
        sapFocusTag: 'PVM Bridge · IVA Check · DSO Drift · Red Flag Detection',
        sections: [
          {
            heading: {
              zh: '一、必会的六大异常波动定量穿透工具',
              it: '1. I 6 test diagnostici di chiusura del CFO',
            },
            body: {
              zh: '1) **毛利率 PVM 桥接检验（Price-Volume-Mix）**：将本月实际毛利率与上月及预算拆解为“销售价格/返利变动（P）+ DPC/零售渠道结构变动（M）+ 采购单位成本变动（Cost）”。由于公司**核心产品只有依诺肝素一种**，单位成本极其稳定！如果单位成本（(B.6+B.11)/销量盒数）突然大幅上下波动，95% 是 **B.11 期末库存漏记、进口关税/运费错记费用或跨期 Cutoff 错误**！\n2) **IVA 销项税率反推勾稽**：`(当期零售+私立不含税收入 × 10%) ≈ 当期计提销项 IVA`（排除 Split Payment 收入后）。如果偏差超过 1%，立刻检查是否有人开错了 22% 税率或漏配 Split Payment 税码！\n3) **Payback 计提比率与渠道收入配比扫描**：用 `DD/DPC 收入` 核验医院端 Payback 计提率，用 `Convenzionata 收入` 独立核验 `1.83%` 零售端计提率，避免 DPC 转零售后仍误用单一全口径百分比估算。\n4) **B.7 服务费与 Accruals 当月比对（MoM Trend + 冲销检验）**：按成本中心与供应商查 B.7 同比/环比变动 >±20% 项目，核验上月末“待收发票暂估”本月是否已准确回冲。\n5) **分渠道 DSO（回款天数）漂移扫描**：分别算 ASL 公立医院 DSO 与 Grossisti 批发商 DSO；若批发商 DSO 突然拉长，警示存在“私下延期或渠道压货回款困难”。\n6) **3PL 库存短效期占总库存比监控**：若近效期（＜9 个月）库存占比突破 10% 警戒线，而损益表未出现存货跌价计提，需立即质询商业团队。',
              it: '1) Ponte PVM su mono-prodotto Enoxaparina: il costo unitario deve essere quasi costante — scostamenti indicano errori su B.11 o cutoff. 2) Check aliquota IVA effettiva sui ricavi non Split Payment (deve tendere esattamente al 10%). 3) Incidenza Payback separata per canale. 4) Controllo storno Accruals D+1. 5) DSO disaggregato ASL vs Grossisti. 6) % stock short-expiry.',
            },
          },
        ],
        redFlag: {
          zh: '单品药企最强大的审计优势：因为全公司只卖依诺肝素单品（少量规格 SKU），“销售盒数 × 标准成本”应该和财务账上（B.6 + B.11）的耗用高度吻合！把“实物数量（Box/Syringe）与财务账目金额”每月交叉比对，几乎能让任何账务错记无处遁形。',
          it: 'Vantaggio competitivo del mono-prodotto: incrociare mensilmente le unità fisiche spedite (da WMS 3PL) con i ricavi A.1 e il costo consumato (B.6+B.11) smaschera immediatamente errori di fatturazione o di magazzino.',
        },
        phrases: [
          {
            situationZh: '月结发现单位成本异动后，向总部 ERP 团队或事务所发出穿透核查指令',
            situationIt: 'Richiesta verifica anomalia costo unitario B.6+B.11',
            phraseIt: 'Questo mese il costo unitario per confezione di Enoxaparina (B.6+B.11 su quantità vendute) mostra uno scostamento anomalo rispetto alla media storica. Verifichiamo subito eventuali errori di cutoff DDT o mancati scarichi di magazzino / bolle doganali.',
            meaningZh: '本月依诺肝素单盒财务耗用成本较历史均值出现异常偏离，请立刻排查 DDT 跨期截止错误、未过账出库或海关单入账遗漏。',
          },
        ],
        quizzes: [
          {
            id: 'q-m5-l2-1',
            prompt: {
              zh: '单品依诺肝素业务上月与本月采购价格与渠道结构基本一致，但本月损益表毛利率突然从正常的 48% 暴涨到 67%。以下哪种排查方向最有可能命中真正原因？',
              it: 'A parità di prezzi e mix di canale, il margine lordo mensile balza dal 48% al 67%. Qual è la causa più probabile da verificare subito?',
            },
            options: [
              { zh: '可能是当月 3PL 电费突然下降了', it: 'Riduzione bollette elettriche 3PL' },
              { zh: '当月采购发票延误未入账（漏记 B.6/GR-IR 暂估），或者上月大额返利计提被错误一次性回冲了 A.1 收入', it: 'Mancato stanziamento di acquisti/GR-IR in B.6 oppure storno errato di precedenti fondi premi in A.1 / errore su B.11' },
              { zh: '肯定是税局退还了 Credito IVA', it: 'Incasso rimborso IVA TR' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！首先退回的 IVA 进出资产负债表现金与留抵税，完全不影响毛利；其次水电服务费属 B.7 不进核心商品毛利。单品公司毛利率平白暴涨 19 个百分点，必定出在收入（A.1 返利/Payback 漏提或错冲）或商品成本（B.6+B.11 漏暂估/库存多盘）。',
              it: 'Esatto! Il rimborso IVA non impatta il conto economico. Un balzo anomalo del margine su un mono-prodotto dipende quasi sempre da mancati accantonamenti su A.1 (premi/payback) o da errori su B.6/B.11/GR-IR.',
            },
          },
        ],
        suggestedQuestions: [
          '当月度数据出现毛利率异常时，我在 SAP 里用哪些标准事务代码（如 FBL3N、MB51、VF05N）最快能把实物盒数与会计金额对齐？',
          '如何在 Excel 或工作台里设计一份每月 1 页纸的“异常报警红绿灯看板”给深圳总部？',
        ],
      },
      {
        id: 'm5-l3',
        code: '5.3',
        durationMin: 16,
        title: {
          zh: '2027 年 SAP 0L 与外部事务所双轨并行月度对账实操方案',
          it: 'Progetto SAP 2027: Protocollo di Riconciliazione Mensile tra SAP 0L e Studio Esterno',
        },
        summary: {
          zh: '针对公司 2027 年核心转折期：深圳总部在 SAP 记账（0L/Z1），意大利外包事务所继续并行出账，总部每月对账。制定可落地的五类差异归因表与“顺利脱钩验收标准”。',
          it: 'Come gestire la fase parallela 2027 senza impazzire: mappatura conti, 5 bucket di riconciliazione tra SAP 0L e contabilità esterna, e criteri di Exit dal fornitore esterno.',
        },
        sapFocusTag: '2027 Parallel Run · 5-Bucket Recon · Trial Balance Bridge',
        sections: [
          {
            heading: {
              zh: '一、双轨并行最怕什么？“两边科目名称不同 + 各自做各自的分录”',
              it: '1. Perché il parallelo fallisce senza regole chiare di riconciliazione',
            },
            body: {
              zh: '2027 年起，深圳共享财务中心在 SAP 中操作 `0L` 与 `Z1`，外部事务所继续用其意大利本土软件（如 Zucchetti / TeamSystem / Profis）基于 SDI 电子流和银行流水做本地账，总部每月比对两套 `0L` 试算平衡表（Bilancio di Verifica）。如果没有统一的“差异归因架构”，总部财务每月会陷入几百个小科目的逐笔扯皮。成功运行的关键是：**用唯一业务基准（SDI XML 序号 + 银行流水号 + 固定资产卡片号）锚定两边试算表，并将差异归类为 5 个清晰 Bucket**。',
              it: 'Nel parallelo 2027, confrontare riga per riga due piani dei conti diversi (SAP 0L vs TeamSystem/Zucchetti dello Studio) senza standardizzazione è inefficiente. Occorre un ponte fisso a livello di voce CEE e la classificazione di ogni delta in 5 bucket standardizzati.',
            },
          },
          {
            heading: {
              zh: '二、2027 月度对账五大差异归因 Bucket',
              it: '2. I 5 Bucket di Riconciliazione Mensile (SAP 0L vs Commercialista)',
            },
            body: {
              zh: '1) **Bucket A — 准则串账差异（最高优先级纠偏）**：SAP `0L` 是否误包含了仅应计入 `Z1` 的凭证（如 IFRS 16 租赁、集团管报重分类、不同折旧年限）？**目标：必须零容忍，当月清零**。\n2) **Bucket B — 税务与电子发票截点差异**：SAP 按业务收发货日入账，事务所往往只按收到 SDI XML 的日期入账（比如月底开出的采购单或跨境 TD17/TD18 延后几天传送），造成月末应付/留抵 IVA 暂时性时间差。\n3) **Bucket C — 预提与估算口径差异（Accruals & Provisions）**：如事务所通常仅每季或年底一次性调整 Payback、Assinde、休假及奖金预提，而 SAP 总部每月按实权责计提。\n4) **Bucket D — 费用性质科目归类差异**：两边均正确进了当期费用，但比如某笔车队维修或软件服务费 SAP 归了 B.7，事务所归了 B.14 或 B.8（不影响净利润，仅需在年底 FSV 映射统一）。\n5) **Bucket E — 税会特殊调账与汇兑差异**：如员工福利车辆 60% 不可抵扣进项 IVA 的自动拆分逻辑是否一致、关联往来外币月度重估汇率来源（Banca d’Italia 官方月均/月末汇率 vs 集团汇率）是否一致。',
              it: 'Bucket A: Contaminazione Z1->0L (da azzerare subito). Bucket B: Timing SDI/Cutoff fatture. Bucket C: Frequenza stime mensili vs trimestrali (Payback/Accruals). Bucket D: Differenze di classificazione CEE tra B.7/B.8/B.14. Bucket E: Split IVA indetraibile e tassi di cambio Banca d’Italia vs Gruppo.',
            },
          },
          {
            heading: {
              zh: '三、何时可以正式停止外部做账、仅保留事务所审阅与报税（Exit 标准）？',
              it: '3. Criteri di Exit per completare il passaggio a Shenzhen in sicurezza',
            },
            body: {
              zh: '切勿在刚上线 1–2 个月就急于辞退外部做账团队！建议设定明确验收标准（Exit Criteria）：① 连续 **3–6 个月** SAP `0L` 与外包账在净利润、净资产、Credito IVA 余额上的**未解释差异等于 0**（仅剩已知时间性/频率差异）；② SAP 成功跑通并验证至少 **1 个完整季度的 LIPE / TD17-TD18 / F24 税基导出**与实际报税分毫不差；③ SAP 的 **Libro Giornale 与 Registri IVA 电子归档（Conservazione Sostitutiva）**测试通过意大利本地服务商合规测试；④ 由外部事务所转变为 **Tax Reviewer & Statutory Filing Advisor（仅复核 0L 报表并代理申报税表）**，签订清晰的职责切分 SLA 合同。',
              it: 'L’uscita dal doppio binario richiede almeno 3-6 mesi consecutivi con delta inspiegati pari a zero su Utile, Patrimonio Netto e Saldo IVA, un ciclo trimestrale LIPE/Esterometro validato e la certificazione della Conservazione Sostitutiva.',
            },
          },
        ],
        redFlag: {
          zh: '汇率来源冲突提醒：意大利法定报表与税局（art. 110 TUIR）要求采用**意大利央行（Banca d’Italia）公布的每日或月末官方基准汇率**，而中国总部集团账常使用集团统一汇率（如中国外汇交易中心中间价或路透月底汇率）。如果 SAP 只维护了一套集团汇率给 0L 和 Z1 共用，2027 年对账时外币应付（D.11）与汇兑损益（C.17-bis）每月都会出现微小但无法消弭的差异！',
          it: 'Alert Tassi di Cambio: per il Ledger 0L (OIC/Fisco) occorre alimentare la tabella cambi SAP (OB08) con i tassi ufficiali Banca d’Italia/BCE, eventualmente differenziati dal cambio di consolidamento di Gruppo usato in Z1.',
        },
        phrases: [
          {
            situationZh: '给深圳 SAP 项目组和外部事务所发对账差异归类说明模板',
            situationIt: 'Invio prospetto riconciliazione mensile 0L vs Studio',
            phraseIt: 'In allegato trovate la riconciliazione mensile tra il Bilancio di Verifica SAP (Ledger 0L) e la vostra contabilità. Le differenze sono classificate nei 5 bucket concordati; vi chiediamo riscontro sulle sole voci di timing SDI e IVA indetraibile entro giovedì.',
            meaningZh: '附件为本月 SAP 0L 试算表与贵所账务的差异对账表，已按约定分为 5 类差异，请于周四前就 SDI 截点时间差与不可抵扣进项税部分予以核对确认。',
          },
        ],
        quizzes: [
          {
            id: 'q-m5-l3-1',
            prompt: {
              zh: '在 2027 年月度并行对账中，发现深圳 SAP 0L 的 B.8 科目比外部事务所低了 €12,000，同时 0L 的折旧科目 B.10 和利息 C.17 合计高了 €12,300。最可能发生了什么？',
              it: 'Nel parallelo 2027, SAP 0L mostra B.8 più basso di €12k ma B.10+C.17 più alti di €12,3k rispetto allo Studio. Cosa è successo?',
            },
            options: [
              { zh: '外部事务所漏记了 15 辆 ISF 汽车的租金发票', it: 'Lo Studio ha dimenticato le fatture auto' },
              { zh: 'SAP 人员或配置错误地将 IFRS 16 租赁调整凭证过进了主账 0L，而非仅限 Z1 分类账（Bucket A 串账）', it: 'Contaminazione di Ledger (Bucket A): le scritture IFRS 16 destinate al solo Ledger Z1 sono state registrate anche in 0L' },
              { zh: '银行汇兑损益汇率取数不一致', it: 'Differenza di cambio' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！这是最典型的 Bucket A 准则串账症状——IFRS 16 把原本计入 B.8 的经营租金冲销，换成了折旧 B.10 与财务利息 C.17，绝对不允许出现在 0L 法定账簿中，必须立即拦截并在 Z1 隔离。',
              it: 'Esatto! È il classico sintomo dello storno canoni B.8 sostituiti da ammortamento e interessi passivi tipico dell’IFRS 16, che in SAP deve rimanere strettamente isolato nel Ledger Z1.',
            },
          },
        ],
        suggestedQuestions: [
          '如果外部事务所使用 TeamSystem 等本地软件，而我们在深圳用 SAP，如何设计“科目映射表（Chart of Accounts Mapping）”才能让每月对账在 2 小时内自动跑出结果？',
          'SAP 做账移交深圳总部后，遇到意大利本地突发税务核查或银行需要盖章财报时，现场需要保留怎样的合规签字授权架构？',
        ],
      },
    ],
  },
  {
    id: 'm6',
    code: 'M6',
    badge: '法定审计与医药合规 · Audit, SAP DRC & 231',
    title: {
      zh: '意大利法定审计、SAP 本地化强制清单与医药行业合规红线',
      it: 'Revisione Legale (ISA Italia), Localizzazione SAP DRC e Compliance Farmaceutica (231 / EFPIA)',
    },
    subtitle: {
      zh: '迎接意大利法定审计师（Revisore Legale）现场抽查、验收 SAP 意大利本地化刚性合规功能，并守住 D.Lgs. 231 与医药学术透明披露底线。',
      it: 'Preparazione alla revisione legale e consolidata, requisiti obbligatori SAP DRC (SDI/NSO/Conservazione/CU-770) e presidi D.Lgs. 231/2001 e Codice Farmindustria.',
    },
    lessons: [
      {
        id: 'm6-l1',
        code: '6.1',
        durationMin: 14,
        title: {
          zh: '法定审计（ISA Italia）与集团合并审计的重点抽查清单',
          it: 'Revisione Legale dei Conti (ISA Italia) e Coordinamento Audit di Gruppo',
        },
        summary: {
          zh: '站在审计师视角反推：当意大利 Revisore Legale 进驻药企时，哪 6 件事是他们必查、且一旦拿不出底稿就会卡住出具无保留审计报告的？',
          it: 'Le 6 aree critiche esaminate dal Revisore Legale in una filiale pharma: Cutoff, stime Payback/Resi, inventario fisico 3PL, parti correlate, IVA e continuità aziendale.',
        },
        sapFocusTag: 'ISA Italia · 3PL Count · Going Concern · Relazione Unitaria',
        sections: [
          {
            heading: {
              zh: '一、审计师针对依诺肝素药企的六大必查底稿区',
              it: '1. Le 6 verifiche chiave del Revisore Legale nel settore pharma',
            },
            lawTag: 'D.Lgs. 39/2010 / Principi ISA Italia',
            body: {
              zh: '① **年底 3PL 托管仓实地监盘（Inventario fisico presso Depositario）**：审计师通常要求年末亲自去或视频连线 3PL 仓库抽盘批号、数量、破损及效期，并要求与 SAP 库存清单零误差勾稽；\n② **收入 Cutoff 与应收询证（Circolarizzazione ASL & Grossisti）**：向公立医院和大型批发商发出电子/PEC 询证函；若 ASL 长期不回函，需用替代程序（次年 1–3 月银行回款回单 + NSO/FatturaPA + 3PL 签收单）；\n③ **重大会计估计（Payback、返利、Assinde）敏感性底稿**：需要严密的数学计算模型（不可拍脑袋写个整数）及事后追复（Look-back analysis：去年预提 vs 今年实际支付差异分析）；\n④ **关联交易与持续经营能力（Going Concern / 2446-2447 c.c.）**：如果新上市推广期存在亏损，审计师会审查深圳母公司是否出具具有法律效力的财务支持承诺函（Lettera di Patronage / Comfort Letter），且需警惕**净资产跌破注册资本三分之一（art. 2446/2447 c.c.）**时的法定补资程序！\n⑤ **律师函询（Lettera agli Avvocati）**：排查所有未决的 TAR Lazio 药政诉讼、劳工纠纷与商业索赔；\n⑥ **后续事项核查（Fatti intervenuti dopo la chiusura）**：至审计报告签署日之间的重大降价、招投标丢标或召回事件。',
              it: 'Aree chiave ISA Italia: presenza all’inventario 3PL, circolarizzazione clienti ASL/Grossisti, analisi retrospettiva stime Payback/Assinde, test art. 2446/2447 c.c. con eventuale Patronage dalla Casa Madre, circolarizzazione legali e eventi successivi.',
            },
          },
        ],
        redFlag: {
          zh: '法定资本补救警报（Art. 2446 & 2447 c.c.）：在商业化前期大额投入学术推广导致亏损时，一旦当年净资产被亏损侵蚀超过实收资本的 1/3 甚至跌破最低法定资本 €10,000（或 €1 简易模式限制），必须依法召开股东会并由深圳母公司及时汇入不可退还资本公积或减资增资，否则董事面临个人连带责任且审计师拒绝出具无保留意见！',
          it: 'Allerta Codice Civile art. 2446/2447: se le perdite riducono il patrimonio netto oltre un terzo del capitale sociale (o sotto il minimo legale), gli amministratori devono convocare senza indugio l’assemblea e richiedere alla Casa Madre un versamento in conto capitale o ricapitalizzazione.',
        },
        phrases: [
          {
            situationZh: '回复审计师关于年末 3PL 监盘及母公司财务支持函（Patronage）的安排',
            situationIt: 'Riscontro al Revisore su inventario 3PL e Patronage',
            phraseIt: 'Abbiamo già pianificato la conta fisica di fine anno presso il Depositario 3PL con il vostro team presente e stiamo predisponendo con la Casa Madre a Shenzhen la lettera di supporto finanziario (Comfort Letter) per il presupposto della continuità aziendale.',
            meaningZh: '我们已安排贵所审计团队参与年底在 3PL 仓库的实地盘点，并正与深圳总部协调签发保障持续经营假设的财务支持函。',
          },
        ],
        quizzes: [
          {
            id: 'q-m6-l1-1',
            prompt: {
              zh: '假设意大利子公司注册资本 €100,000，年初未分配利润 0，当年因前期铺开零售推广亏损 €45,000，年末净资产降至 €55,000。根据意大利《民法典》，这触及了什么合规程序？',
              it: 'Capitale sociale €100k, perdita d’esercizio €45k, patrimonio netto finale €55k. Cosa impone il Codice Civile?',
            },
            options: [
              { zh: '完全正常，只要银行账上还有现金就不用理会', it: 'Nessun adempimento se c’è liquidità' },
              { zh: '亏损已超过实收资本的 1/3（€33,333），触发 art. 2446 c.c. 必须及时召开股东会审阅资产状况报告并履行后续弥补/减资法定程序', it: 'Scatta l’art. 2446 c.c. (perdita > 1/3 del capitale): obbligo di convocare l’assemblea dei soci con relazione patrimoniale aggiornata' },
              { zh: '必须立即宣布破产清算', it: 'Liquidazione coatta immediata' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！亏损 €45,000 超过 €100,000 的三分之一，已触发 art. 2446 c.c.。若次年亏损仍未缩减至 1/3 以内则须依法减资（或由母公司注资弥补亏损）。财务负责人应在年中预测亏损达标前就提前预警总部补资！',
              it: 'Esatto! Perdita di €45k > 1/3 di €100k (€33.3k) attiva l’art. 2446 c.c. Occorre convocare l’assemblea con situazione patrimoniale aggiornata e relazione dell’organo di controllo.',
            },
          },
        ],
        suggestedQuestions: [
          '向深圳总部申请注资（Versamento in conto futuro aumento capitale / Versamento a fondo perduto）在意大利外汇、公证费和股权结构上怎么操作成本最低？',
          '母公司合并审计师（中国四大/国内所）与意大利本土 Revisore Legale 的底稿可以共享协调吗？',
        ],
      },
      {
        id: 'm6-l2',
        code: '6.2',
        durationMin: 15,
        title: {
          zh: 'SAP 意大利本地化刚性合规清单（做不好会被税务罚到停摆）',
          it: 'Checklist Localizzazione SAP Italia: DRC, SDI, NSO, Bollo, CU / 770 e Conservazione',
        },
        summary: {
          zh: '总部推行 SAP 全球模板时，最容易认为“能出资产负债表就行”。这份清单列出必须在蓝图阶段验收通过的意大利本地化硬模块。',
          it: 'I moduli localizzati indispensabili in SAP S/4HANA per poter dismettere la contabilità esterna: SAP DRC, NSO, registri IVA, CU/770 e conservazione digitale 10 anni.',
        },
        sapFocusTag: 'SAP DRC · eDocument Cockpit · Extended WHT · Conservazione',
        sections: [
          {
            heading: {
              zh: '一、SAP 上线绝对不能省的七大意大利本地化组件',
              it: '1. I 7 pilastri tecnici di SAP Italia Localization',
            },
            body: {
              zh: '1) **SAP DRC（Document and Reporting Compliance / eDocument Cockpit）**：必须支持 **FatturaPA XML（含 TD01 销售、TD04 贷项、Split Payment S/I 标志）**、**反向征收自开发票（TD16/TD17/TD18/TD19）**、以及向 SDI 发送后状态回传（Accettata / Scartata / Consegnata）的闭环监控。\n2) **NSO 电子订单自动匹配**：若无法直接在 SAP 对接 PEPPOL/NSO 网关，必须有可靠的中间件确保每张 ASL 发票自动抓入合法 `<IdDocumento>` 与 `<CIG>`。\n3) **Registri IVA 法定账簿与 LIPE / 通讯 XML**：SAP 报表 `RFIDITINV` / `RPFIGLMX_EACCOUNTING` 替代方案即意大利本地 `RFUMSV00` / DRC Statutory Reporting，确保每笔发票序列号连续、无跳号，Split Payment 与不可抵扣 IVA（车辆 60% / 招待费）独立列示。\n4) **Extended Withholding Tax（扩充代扣税）与年度 CU / Modello 770**：讲者医生/律师/顾问发票付款时自动生成代扣税凭证、自动归集至 F24 1040，并于次年 3 月生成法定个人代扣证明 **CU（Certificazione Unica）** 与 10 月汇总 **Modello 770**（实务中即使 SAP 记账，CU 与 770 也常由劳工顾问/事务所基于 SAP 导出表校验代发）。\n5) **Libro Giornale 电子编号与 Bollo 印花税测算**。\n6) **Conservazione Sostitutiva（十年电子法律归档）**：意大利法律要求所有电子发票（SDI）、法定账簿（Libro Giornale、Registri IVA、Inventari）必须委托获意大利 AgID 认证的第三方归档商打上电子签名与时间戳保存 **10 年**——**光存在总部 SAP 数据库或 AWS/阿里云盘里在意大利法院与税局眼里不具法律效力！**\n7) **F24 自动生成与银行 CBI / SEPA 支付格式集成**。',
              it: '1) SAP DRC (SDI XML TD01-TD19 + Split Payment). 2) Integrazione NSO/CIG per ASL. 3) Registri IVA e report LIPE. 4) Extended WHT per CU/Modello 770. 5) Numerazione progressiva Libro Giornale e bollo virtuale. 6) Conservazione Sostitutiva a norma AgID per 10 anni (SAP da solo non basta!). 7) Tracciati SEPA/CBI/F24.',
            },
          },
        ],
        redFlag: {
          zh: '最常见上线卡壳点：总部 IT 团队以为把 PDF 存进 SAP 归档服务器就满足 10 年档案要求。错！在意大利如果未接入获批的 **Conservazione Sostitutiva a norma** 服务（例如通过 SAP 云归档合作伙伴或本地 Provider 如 Aruba/InfoCert/Zucchetti 每季度/每年法定打包封存），一旦被税局核查，所有电子发票与账簿可能丧失证据力！',
          it: 'Attenzione IT/SAP: salvare PDF o XML su server aziendali o in Cina NON sostituisce la Conservazione Sostitutiva a norma AgID/D.M. 17.06.2014 (firma digitale + marca temporale entro 3 mesi dalla scadenza dichiarazione redditi).',
        },
        phrases: [
          {
            situationZh: '在 SAP 项目周会上向总部 IT 团队确认意大利本地化必过验收点',
            situationIt: 'Verifica requisiti mandatori SAP DRC e Conservazione',
            phraseIt: 'Nel go-live SAP per l’Italia, oltre a 0L e Z1, dobbiamo avere attivi: SAP DRC per SDI (inclusi TD17/TD18/TD19), tracciamento NSO/CIG, Extended WHT per CU/770 e un provider certificato per la Conservazione Sostitutiva a norma di legge.',
            meaningZh: '在意大利 SAP 上线中，除了 0L 与 Z1 双账，还必须确保启用 SAP DRC（含 TD17-19）、NSO/CIG 追踪、CU/770 预扣税及符合意国法律标准的十年电子归档服务商对接。',
          },
        ],
        quizzes: [
          {
            id: 'q-m6-l2-1',
            prompt: {
              zh: '总部 IT 负责人表示：“我们 SAP 云服务器每天都做异地容灾备份，所有电子发票和总账数据都存 15 年，因此不需要再额外花钱接意大利本地的 Conservazione Sostitutiva 服务商”。你的专业回应是？',
              it: 'Il team IT afferma che i backup SAP su cloud sostituiscono la Conservazione Sostitutiva italiana. È corretto?',
            },
            options: [
              { zh: '正确，只要保存超过 10 年且数据不丢失就完全合规', it: 'Corretto, conta solo la durata di 10 anni' },
              { zh: '不合规！意大利法定电子归档必须经符合规定标准的过程打上合格电子签名、时间戳及索引包封存（通常依托意国认证归档商），普通数据库备份无法通过税局法律效力审查', it: 'Errato! Il semplice backup non ha valore probatorio fiscale: la Conservazione Sostitutiva richiede l’apposizione di firma digitale e marca temporale sui pacchetti di archiviazione secondo le linee guida AgID' },
              { zh: '只需要把年度损益表打印在纸上盖章即可代替', it: 'Basta stampare il solo conto economico' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！意大利税法对数字化文档的真实性（Autenticità）、完整性（Integrità）与不可篡改性要求严格的 Conservazione Sostitutiva 流程（在提交所得税年报后 3 个月内完成上年度全套电子封存），这是任何跨国 SAP 在意大利落地的刚性配置。',
              it: 'Esatto! La Conservazione Sostitutiva a norma (da completarsi entro 3 mesi dal termine della dichiarazione redditi) è un requisito legale inderogabile per garantire immodificabilità e valore legale ai documenti fiscali.',
            },
          },
        ],
        suggestedQuestions: [
          '如果我们用外部第三方的电子发票平台（如 Zucchetti / Aruba）和 SAP 做接口传输，相比直接用 SAP DRC 原生模块各有什么优缺点？',
          '“Libro Giornale 电子印花税（每 2,500 行 €16）”在每年何时缴纳？用什么 F24 税码？',
        ],
      },
      {
        id: 'm6-l3',
        code: '6.3',
        durationMin: 14,
        title: {
          zh: '医药行业特别红线：D.Lgs. 231/2001 与 EFPIA / Farmindustria 透明披露',
          it: 'Governance Pharma: Modello 231/2001, OdV e Trasparenza EFPIA / Legge Sunshine',
        },
        summary: {
          zh: '做意大利药企的财经负责人，管的不只是账本：公立医院招投标贿赂风险、向医生的每笔支出（TOV）公开披露，决定着公司是否会被吊销资质或禁止参与全国投标！',
          it: 'Prevenzione responsabilità amministrativa dell’ente ex D.Lgs. 231/2001, ruolo dei flussi finanziari tracciabili e tracciatura trasferimenti di valore (EFPIA / Codice Deontologico).',
        },
        sapFocusTag: 'D.Lgs. 231/2001 · OdV · EFPIA TOV · Sunshine Act',
        sections: [
          {
            heading: {
              zh: '一、D.Lgs. 231/2001：为什么中资药企最好建立 231 合规体系？',
              it: '1. Responsabilità amministrativa della S.r.l. ex D.Lgs. 231/2001',
            },
            lawTag: 'D.Lgs. 231/2001',
            body: {
              zh: '在意大利，一旦企业员工或高管为了拿下公立医院招标或临床处方而向医生、药房、采购官员或海关官员行贿（甚至发生重大税务欺诈犯罪——意大利早已将特定严重逃税罪如虚开发票纳入 231 罪名清单！），**不仅个人坐牢，公司本身还会面临最高数百万欧罚金以及致命的“禁止与公共行政部门（ASL 公立医院）签约营业资格禁令”**！\n防范核心：**制定 Modello Organizzativo 231 + 委任独立监督机构 OdV（Organismo di Vigilanza）**。财经负责人必须直接配合 OdV 落地“财务控制防线”：严禁现金支付、严禁无商业实质咨询费、严控员工报销与高风险国家/无资质第三方付款、所有供应商准入完成反腐与信用尽调。',
              it: 'Il D.Lgs. 231/2001 colpisce direttamente la società (con sanzioni pecuniarie e interdizione dalle gare ASL) per reati commessi nel suo interesse (corruzione verso PA/medici, reati tributari fraudolenti, reati societari). Un Modello 231 effettivo con controlli finanziari rigorosi e OdV indipendente costituisce l’unica esimente.',
            },
          },
          {
            heading: {
              zh: '二、向医疗专业人士（HCP）和医疗机构（HCO）价值转移（TOV）透明度',
              it: '2. Tracciabilità Trasferimenti di Valore (TOV) verso HCP / HCO',
            },
            lawTag: 'EFPIA / Farmindustria / L. 62/2022 (Sunshine Act)',
            body: {
              zh: '无论是出于行业自律准则（EFPIA / Farmindustria / Assobiomedica 公开披露要求）还是意大利《阳光法案》（Legge 62/2022 卫生透明度法落地进程），药企向医生（HCP）或医院/医学协会（HCO）支付的每一笔资助、讲课费、参会差旅住宿赞助，均必须能在财务系统里**打上医生个人税号（Codice Fiscale）/ 机构代码标签，实现每年 100% 穿透导出与台账核对**！在 SAP 上线设计费用报销与应付模块时，必须提前规划 HCP/HCO 强制属性字段，否则每年整理透明披露数据时财务和合规部门会彻底崩溃。',
              it: 'Ogni spesa sostenuta per medici (HCP) o ospedali/associazioni (HCO) — consulenze, sponsorizzazioni, iscrizioni e viaggi a congressi — deve essere tracciata contabilmente per codice fiscale del beneficiario, garantendo la piena riconciliabilità tra contabilità generale SAP e report annuale di trasparenza.',
            },
          },
        ],
        redFlag: {
          zh: '231 与税务并罪警告：自 2019 年底 D.L. 124/2019 生效后，虚开虚假交易发票逃税、虚假报关等严重税务犯罪已正式列入 D.Lgs. 231/2001 制裁清单！这意味着财务部自身规范审核每一张进项和推广发票，就是在直接保护整个意大利子公司不被吊销市场准入牌照。',
          it: 'Reati Tributari nel Modello 231: dall’introduzione del D.L. 124/2019, i reati di dichiarazione fraudolenta mediante fatture per operazioni inesistenti rientrano pienamente nel catalogo 231, esponendo la S.r.l. a sanzioni interdittive e sequestri.',
        },
        phrases: [
          {
            situationZh: '向 SAP 项目组提出在费用科目及供应商主数据中嵌入医生/医院价值转移（TOV）追踪字段',
            situationIt: 'Richiesta campo tracciamento HCP/HCO in SAP per compliance trasparenza',
            phraseIt: 'Per garantire la piena tracciabilità 231 ed EFPIA/Trasparenza Sanità, tutte le registrazioni relative a compensi, viaggi o sponsorizzazioni verso HCP (medici) e HCO (strutture sanitarie) devono richiedere obbligatoriamente l’ID beneficiario e un codice evento dedicato in SAP.',
            meaningZh: '为满足 231 及医药行业透明度合规，凡涉及向医生或医疗机构支付讲课费、差旅或会议赞助的 SAP 凭证，均须强制绑定受益人识别码与专属活动编码。',
          },
        ],
        quizzes: [
          {
            id: 'q-m6-l3-1',
            prompt: {
              zh: '在设计 SAP 应付账款（FI-AP）与员工差旅报销流程时，针对医疗专业人士（HCP）学术活动支出的最佳财务内控设计是什么？',
              it: 'Qual è il miglior controllo interno in SAP per le spese verso operatori sanitari (HCP)?',
            },
            options: [
              { zh: '统一合并记入“其他市场杂费”，年底按总金额估算拆分即可', it: 'Raggruppare tutto in "spese varie marketing"' },
              { zh: '配置专用的费用科目 + 内部订单/活动编号（Event ID）+ 医生税号属性，并要求先经合规/医学部门书面审批后再允许财务付款过账', it: 'Conti dedicati + ID Evento + Codice Fiscale HCP obbligatorio, subordinati ad autorizzazione preventiva Compliance/Medica prima del pagamento' },
              { zh: '全部通过第三方公关公司一揽子开具大额“公关服务费”发票掩盖医生明细', it: 'Passare tutto tramite agenzia senza dettaglio beneficiari' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！绝不允许通过公关代理隐瞒真实医疗受益人（在 231 和 EFPIA 审计中属严重违规）。前端合规审批 + SAP 活动编码 + 医生识别码，能使财务账套与年度透明披露台账天然 100% 勾稽。',
              it: 'Esatto! Mascherare i trasferimenti di valore tramite agenzie terze viola i presidi 231 e le regole di trasparenza EFPIA. La tracciatura analitica in SAP garantisce la riconciliazione diretta con la contabilità generale.',
            },
          },
        ],
        suggestedQuestions: [
          '在意大利，我们是一家刚扩编的小型商业化 S.r.l.，建立 Modello 231 组织模型和聘请外部 OdV（监督机构）大概的合规成本和推进步骤是怎样的？',
          '如果一家公立医院要求我们捐赠一笔“非限制性科研赞助费”，从税前扣除、IVA、231 和透明度四个维度该如何审核？',
        ],
      },
    ],
  },
];
