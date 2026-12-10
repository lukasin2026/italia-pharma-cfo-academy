import type { AnomalyCase, CloseAccountItem, CloseTaskItem } from '../types/finance';

export const CLOSE_CHECKLIST_TASKS: CloseTaskItem[] = [
  {
    id: 'cl-1',
    daySlot: 'D-2',
    title: {
      zh: '核对 3PL 托管仓出库 DDT 与 SAP 开票清单一致，锁死当月 Cutoff 截点',
      it: 'Verifica Cutoff DDT spediti dal Depositario 3PL vs fatture attive SAP',
    },
    owner: '物流 + 应收会计',
    sapCheck: 'VL06O / VF05N',
  },
  {
    id: 'cl-2',
    daySlot: 'D-1',
    title: {
      zh: '导入意大利央行（Banca d’Italia）月末官方汇率表并核对银企对账单',
      it: 'Aggiornamento tassi cambio Banca d’Italia (OB08) e riconciliazione banche',
    },
    owner: '资金会计',
    sapCheck: 'OB08 / FF67',
  },
  {
    id: 'cl-3',
    daySlot: 'D+1',
    title: {
      zh: '完成全部 SDI 进项发票及海关进口摘要单（ADM）扫描过账，清理超 30 天 GR/IR',
      it: 'Chiusura registrazione fatture passive SDI, bolle ADM e pulizia GR/IR',
    },
    owner: '应付会计',
    sapCheck: 'EDOC_COCKPIT / MB5S',
  },
  {
    id: 'cl-4',
    daySlot: 'D+1',
    title: {
      zh: '检查跨期采购与服务是否已于次月 15 日前补齐 TD17/TD18/TD19 反向征收单',
      it: 'Verifica invio autofatture TD17/TD18/TD19 su operazioni estere del mese',
    },
    owner: '税务会计',
    sapCheck: 'EDOC_COCKPIT / RFUMSV00',
  },
  {
    id: 'cl-5',
    daySlot: 'D+2',
    title: {
      zh: '获取 3PL 月末批次效期库存报告，计算近效期（<9/12 月）跌价并在 0L 过账 B.11',
      it: 'Riconciliazione giacenze 3PL, test obsolescenza scorte e scritture B.11 in 0L',
    },
    owner: '成本会计',
    sapCheck: 'MB52 / FB50L (0L)',
  },
  {
    id: 'cl-6',
    daySlot: 'D+2',
    title: {
      zh: '接收劳工顾问（Consulente del Lavoro）工资与 TFR/年假总表并入账',
      it: 'Registrazione prospetto paghe mensile, contributi INPS, TFR e rateo ferie',
    },
    owner: '总账会计',
    sapCheck: 'FB50 (B.9 / C / D.14)',
  },
  {
    id: 'cl-7',
    daySlot: 'D+3',
    title: {
      zh: '分渠道计算并预提：医院端 Payback、零售 1.83%、批发商返利（OIC 34）及 Assinde 退货',
      it: 'Accantonamento Payback DD/DPC vs 1,83%, premi grossisti OIC 34 e resi Assinde',
    },
    owner: '财务负责人复核',
    sapCheck: 'KE24 / FBS1',
  },
  {
    id: 'cl-8',
    daySlot: 'D+3',
    title: {
      zh: '执行 Z1 专属准则调整凭证（FB50L）：IFRS 16 租赁、递延税及功能区重分类核查',
      it: 'Esecuzione scritture esclusive Ledger Z1 (IFRS 16, IAS 12) tramite FB50L',
    },
    owner: '集团报表会计',
    sapCheck: 'FB50L (Ledger Group Z1)',
  },
  {
    id: 'cl-9',
    daySlot: 'D+4',
    title: {
      zh: '运行六大异常波动定量扫描（PVM 单位成本、IVA 10% 倒推、渠道 DSO、AIFA 5%）',
      it: 'Test quantitativi anomalie: Ponte PVM, check aliquote IVA, DSO per canale',
    },
    owner: '意大利财经负责人',
    sapCheck: 'FAGLL03 / F.01',
  },
  {
    id: 'cl-10',
    daySlot: 'D+4',
    title: {
      zh: '【2027 并行专项】对齐 SAP 0L 试算表与外部事务所月度试算表（5 大 Bucket 归因）',
      it: 'Riconciliazione parallelo 2027: SAP Ledger 0L vs Bilancio Verifica Studio',
    },
    owner: '总部 + 负责人',
    sapCheck: 'S_ALR_87012284',
  },
  {
    id: 'cl-11',
    daySlot: 'D+5',
    title: {
      zh: '完成外币往来期末重估（FAGL_FCV）与母公司 IC 往来余额零差异确认',
      it: 'Valutazione cambi fine mese e quadratura partite Intercompany con Casa Madre',
    },
    owner: '总账会计',
    sapCheck: 'FAGL_FCV / FBL1N',
  },
  {
    id: 'cl-12',
    daySlot: 'D+5',
    title: {
      zh: '锁死 SAP 当月 0L/Z1 财务与 IVA 期间（OB52），签发双语月度经营合规简报',
      it: 'Chiusura periodi contabili e IVA in OB52 e invio report mensile a Shenzhen',
    },
    owner: '意大利财经负责人',
    sapCheck: 'OB52',
  },
];

export const KEY_CLOSE_ACCOUNTS: CloseAccountItem[] = [
  {
    id: 'ka-1',
    ceeCode: 'CE A.1',
    accountTitle: { zh: '分渠道主营净收入', it: 'Ricavi netti vendite per canale (DD/DPC/Retail)' },
    sapRange: '401000–409900',
    normalPattern: {
      zh: '单盒净价（Net ASP）按渠道平稳变动；返利与 Payback 冲减率随 DPC/Retail 比例匹配。',
      it: 'Net ASP coerente con il mix di canale; rettifiche proporzionali a volumi e accordi.',
    },
    redFlagTrigger: {
      zh: 'DPC 转零售后总收入暴增而退货/返利预提比率为 0%，或 30 日集中开单但 WMS 无出库。',
      it: 'Picchi di fatturazione a fine mese senza DDT 3PL o premi/Payback non adeguati al nuovo mix.',
    },
    diagnosticMethod: {
      zh: '用“3PL 实发盒数 × 渠道标准净价”核对 A.1 总额，偏差超 ±2% 立即穿透检查 VF05N。',
      it: 'Incrociare quantità fisiche spedite WMS 3PL con Net ASP per canale.',
    },
  },
  {
    id: 'ka-2',
    ceeCode: 'CE B.6 + B.11 / SP C.I.4',
    accountTitle: { zh: '依诺肝素采购与存货消耗', it: 'Acquisti merci, B.11 e Magazzino 3PL' },
    sapRange: '140000–140999 / 601000 / 691000',
    normalPattern: {
      zh: '单品企业单位消耗成本 `(B.6 + B.11) ÷ 销售盒数` 月度波动极小（通常 <±3%）。',
      it: 'Costo unitario consumato `(B.6 + B.11) / unità` pressoché costante nel mono-prodotto.',
    },
    redFlagTrigger: {
      zh: '毛利率单月跳升/骤降 > 5 个百分点；0L 忘记月结结转 B.11 导致采购全入成本；近效期 <9 月占比 >10%。',
      it: 'Margine lordo volatile >5pp; dimenticanza storno rimanenze B.11 in 0L; lotti <9 mesi >10%.',
    },
    diagnosticMethod: {
      zh: '将 0L `(B.6+B.11)` 与 Z1 COGS 对比，正常两账销货成本总额必须 100% 相等！',
      it: 'Confrontare sempre la somma `(B.6 + B.11)` di 0L con il COGS di Z1: devono coincidere!',
    },
  },
  {
    id: 'ka-3',
    ceeCode: 'SP C.II.5-bis',
    accountTitle: { zh: '结构性留抵增值税（Credito IVA）', it: 'Erario c/IVA a Credito e Rimborso TR' },
    sapRange: '148000–148999',
    normalPattern: {
      zh: '随公立 Split Payment 比例呈温和累加；当零售占比较高时，新增留抵增速明显收窄甚至小幅下降。',
      it: 'Crescita correlata a Split Payment e servizi 22%; rallentamento man mano che cresce il Retail 10%.',
    },
    redFlagTrigger: {
      zh: '零售上升后留抵反而暴增；F24 已抵税但账面未核减；已申报 TR 退税款仍混在月度清算池。',
      it: 'Credito IVA in crescita nonostante alto Retail; mancate scritture di utilizzo F24 o TR.',
    },
    diagnosticMethod: {
      zh: '按 `(非Split销项×10%) - (采购10% + 费用22%可抵部分)` 手工勾稽月度新增额。',
      it: 'Riconciliazione a blocco tra aliquote attive 10% (escluso Split) e passive 10%/22%.',
    },
  },
  {
    id: 'ka-4',
    ceeCode: 'SP B.4 / D.14',
    accountTitle: { zh: 'Payback、返利与 Assinde 准备金', it: 'Fondi Payback, Premi Grossisti e Assinde' },
    sapRange: '231000–239999',
    normalPattern: {
      zh: '余额呈稳步阶梯上升，直至年度 AIFA 集中缴款或年底开具 TD04 返利贷项时阶梯回落。',
      it: 'Accumulo progressivo mensile fino ai pagamenti AIFA o emissione Note Credito fine anno.',
    },
    redFlagTrigger: {
      zh: '发生大区 Payback 实际汇款后忘记冲销准备金且重复记费，或忘记做 10% IVA 扣回！',
      it: 'Doppio costo al pagamento (spesa diretta senza utilizzo fondo) o mancato scorporo IVA 10%.',
    },
    diagnosticMethod: {
      zh: '按“年初余额 + 本年计提 - 本年实际核销 = 月末余额”逐项滚动对账（Roll-forward）。',
      it: 'Tabella Roll-forward mensile per singolo fondo (Inizio + Accantonamenti - Utilizzi = Fine).',
    },
  },
  {
    id: 'ka-5',
    ceeCode: 'SP C.II.1',
    accountTitle: { zh: '应收账款及逾期账龄', it: 'Crediti v/Clienti (ASL vs Grossisti vs Privati)' },
    sapRange: '120000–120999',
    normalPattern: {
      zh: 'Grossisti 稳定在 45–60 天；ASL 公立医院 60–120 天但极少坏账。',
      it: 'Grossisti 45-60 gg; ASL 60-120 gg con basso default ma frequenti ritardi tecnici NSO.',
    },
    redFlagTrigger: {
      zh: '批发商或私立诊所逾期 > 90 天；ASL 出现大量未核销短付（可能因缺失 NSO 或有违约罚款扣款）。',
      it: 'Scaduto Grossisti/Privati > 90 gg; incassi parziali ASL per contestazioni NSO o penali ritardo.',
    },
    diagnosticMethod: {
      zh: '在 FBL5N 按渠道分组跑账龄表，区分“公立技术滞后”与“民营信用恶化”。',
      it: 'Aging FBL5N segmentato per tipologia cliente (PA vs Privati).',
    },
  },
  {
    id: 'ka-6',
    ceeCode: 'SP D.11',
    accountTitle: { zh: '应付母公司及关联往来', it: 'Debiti v/Controllanti e Parti Correlate' },
    sapRange: '215000–215999',
    normalPattern: {
      zh: '100% 与深圳总部或欧洲关联账面应收匹配，余额差额仅限在途发票时间差。',
      it: 'Quadratura speculare al centesimo con la contabilità di Casa Madre / Hub UE.',
    },
    redFlagTrigger: {
      zh: '关联账龄超过一年仍未支付（可能被税局重定性为隐性融资触发利息/TP 调整）或期末汇兑差额未锁定。',
      it: 'Partite IC scadute oltre 12 mesi (rischio riqualificazione finanziamento) o scarti cambio.',
    },
    diagnosticMethod: {
      zh: '每月 D+4 与总部会计核对 IC Matrix 确认号及期末官方汇率基准。',
      it: 'Allineamento mensile IC Matrix entro D+4.',
    },
  },
  {
    id: 'ka-7',
    ceeCode: 'CE B.7 / SP D',
    accountTitle: { zh: '3PL、学术会议服务费与待摊/预提', it: 'Costi per Servizi, Congressi e Ratei/Risconti' },
    sapRange: '610000–619999 / 150000 / 238000',
    normalPattern: {
      zh: '3PL 物流随销量浮动；医学会议与推广支出匹配预算排期及 HCP ID 标签。',
      it: '3PL variabile sui colli spediti; congressi allineati al piano medico/Event ID.',
    },
    redFlagTrigger: {
      zh: '某供应商服务费环比暴增或跌至 0（上月预提未回冲导致双倍冲减/漏冲）；收到无验收单客户服务费。',
      it: 'Mancato storno ratei passivi del mese precedente o fatture marketing prive di deliverables.',
    },
    diagnosticMethod: {
      zh: '逐一检查 D+1 FBS1 自动冲销清单，抽查大额 B.7 发票对应的合同与服务交付证明。',
      it: 'Verifica esecuzione F.81 (storno automatico) e check contratti su spese > €5.000.',
    },
  },
  {
    id: 'ka-8',
    ceeCode: 'CE B.8 / B.10',
    accountTitle: { zh: 'ISF 车队租赁与折旧（0L vs Z1 隔离线）', it: 'Noleggio Flotta ISF e Ammortamenti (Separazione 0L/Z1)' },
    sapRange: '620000–629999 / 680000–689999',
    normalPattern: {
      zh: '0L 稳定在 B.8（仅含纯租金 + 60% 不可抵 IVA）；Z1 独立呈 IFRS 16 折旧和利息。',
      it: 'Canoni costanti in B.8 per 0L; ammortamento RoU + interessi isolati in Z1.',
    },
    redFlagTrigger: {
      zh: '0L 的 B.8 突然大幅跌落而折旧飙升——表明发生了最致命的“Z1 IFRS 16 串账污染 0L”！',
      it: 'Calo improvviso di B.8 e aumento B.10 in 0L: segnale immediato di contaminazione IFRS 16!',
    },
    diagnosticMethod: {
      zh: '每月核对 0L 科目表确保 RoU 相关总账科目余额在 0L 中永远等于 0.00。',
      it: 'Controllo mensile che tutti i conti tecnici IFRS 16 abbiano saldo zero nel Ledger 0L.',
    },
  },
  {
    id: 'ka-9',
    ceeCode: 'SP D.12',
    accountTitle: { zh: '代扣个税（1040）与社保/税款应交', it: 'Debiti Tributari: Ritenute 1040, F24 e Imposte' },
    sapRange: '248500–249999',
    normalPattern: {
      zh: '月末余额原则上仅等于“本月内刚实付劳务/工资产生、将在下月 16 日用 F24 清缴的税费”。',
      it: 'Il saldo di fine mese deve coincidere esattamente con l’F24 in scadenza il 16 del mese successivo.',
    },
    redFlagTrigger: {
      zh: '存在 2 个月前未核销挂账（可能已漏缴 F24 或 F24 用 Credito IVA 抵掉却忘入账核销）！',
      it: 'Residui vecchi di oltre 30 giorni indicano mancato versamento F24 o mancata contabilizzazione della compensazione.',
    },
    diagnosticMethod: {
      zh: '将 248500 余额与本月工资单 + 付款医生清单生成的次月 16 日 F24 缴款单 100% 核对一致。',
      it: 'Quadratura a zero con il modello F24 effettivamente pagato il 16 successivo.',
    },
  },
  {
    id: 'ka-10',
    ceeCode: 'CE B.9 / SP C / D.14',
    accountTitle: { zh: '人工成本、TFR 与未休年假/十三薪', it: 'Costo Personale, Fondo TFR, Ferie e 13esima' },
    sapRange: '640000–649999 / 235000',
    normalPattern: {
      zh: '随固定人数平稳发生；每年 12 月随发放 13 薪核销全额预提；年假准备金随休假季节波动。',
      it: 'Andamento stabile pro-capite; azzeramento rateo 13esima a dicembre e variabilità estiva ferie.',
    },
    redFlagTrigger: {
      zh: '未休年假（Ferie maturate）持续虚高累积而未计入雇主应承担社保（~30% Contributi su ferie）。',
      it: 'Rateo ferie residue calcolato al solo lordo senza aggiungere i relativi contributi INPS a carico azienda (~30%).',
    },
    diagnosticMethod: {
      zh: '复核劳工顾问月度明细是否同时按人计提了“净年假 + 公司应负担社保贡献”。',
      it: 'Verificare inclusione della quota contributi INPS/INAIL sui ratei ferie e 13esima.',
    },
  },
];

export const ANOMALY_CASES: AnomalyCase[] = [
  {
    id: 'anom-1',
    title: {
      zh: '案例一：DPC 转零售首季毛利率神秘暴涨 17 个百分点',
      it: 'Caso 1: Salto anomalo del Margine Lordo (+17 pp) al lancio del canale Retail',
    },
    symptom: {
      zh: '10 月公司加大向 3 家大型批发商出货并伴随新签商业返利协议。月初到月末单盒采购价没变，但 0L 试算表显示毛利率从 46.5% 突然跳到 63.8%。',
      it: 'Ad ottobre aumentano le consegne ai grossisti. Costo unitario di acquisto invariato, ma in 0L il margine lordo balza dal 46,5% al 63,8%.',
    },
    metricsSnippet: [
      { label: '净营业收入 (A.1)', prior: '€310,000', current: '€480,000' },
      { label: '销售盒数 (Units)', prior: '25,000', current: '36,000' },
      { label: '采购成本 B.6', prior: '€180,000', current: '€320,000' },
      { label: '存货变动 B.11 (期初-期末)', prior: '-€14,150', current: '-€146,240' },
      { label: 'Payback & 返利计提', prior: '€42,000', current: '€11,000' },
    ],
    options: [
      {
        zh: '完全正常：因为零售单价高出这么多，说明转零售立竿见影赚翻了',
        it: 'Tutto normale: il canale Retail ha margini così alti',
      },
      {
        zh: '双重异常警报：① 存货 B.11 负额异常放大（疑将尚在途或未核销采购重复盘入期末存货压低消耗至 €173k）；② 面向批发商新签 6%–8% 销量返利及 1.83% Payback 在 A.1 严重漏提！',
        it: 'Doppia anomalia: (1) consumo (B.6+B.11) troppo basso per unit (€4,8 vs €6,6 atteso -> errore inventario/GR-IR); (2) mancati accantonamenti premi OIC 34 e Payback in A.1',
      },
      {
        zh: '是因为 10 月忘了交公司银行贷款利息',
        it: 'Mancata rilevazione interessi bancari',
      },
    ],
    correctIndex: 1,
    cfoWalkthrough: {
      zh: '【财务负责人穿透诊断】用单品单位成本尺一量便知：上月单盒耗用 `(180,000 - 14,150) ÷ 25,000 = €6.63/盒`；本月却变成 `(320,000 - 146,240) ÷ 36,000 = €4.83/盒`——单盒采购价未降，绝对不可能凭空降 €1.80！说明要么盘点错将 3PL 在途退货多算进了期末存货，要么漏记了一整批到货发票 B.6/GR-IR；同时零售额大增而返利+Payback 计提反降到 €11,000，属于严重漏提 OIC 34 返利！两项合并虚增了当月利润近 €90,000。',
      it: 'Diagnostica unitaria: il costo per confezione è sceso artificiosamente da €6,63 a €4,83 (-27% su mono-prodotto invariato!), indice di errata valorizzazione B.11 o mancato GR/IR; inoltre gli accantonamenti su A.1 risultano crollati nonostante l’aumento vendite.',
    },
  },
  {
    id: 'anom-2',
    title: {
      zh: '案例二：SAP 上线并行月 0L 留抵 IVA 余额比事务所多出 €22,000',
      it: 'Caso 2: Disallineamento Saldo Credito IVA (€22.000) tra SAP 0L e Studio nel Parallelo',
    },
    symptom: {
      zh: '2027 年 3 月双轨并行核对时，SAP 0L 显示期末 Credito IVA 为 €142,000，而外部事务所账套显示仅 €120,000。当月向某公立医院（ASL）新开一笔不含税 €220,000 依诺肝素发票。',
      it: 'A marzo 2027, Credito IVA SAP è €142k contro €120k dello Studio. Unica grossa novità: fattura ASL €220k.',
    },
    metricsSnippet: [
      { label: 'SAP 0L Credito IVA', prior: '€128,000', current: '€142,000' },
      { label: '事务所 Credito IVA', prior: '€128,000', current: '€120,000' },
      { label: '本月新开公立 ASL 发票', prior: '—', current: '€220,000 (不含税)' },
    ],
    options: [
      {
        zh: '事务所算错了 Split Payment，ASL 的 10% IVA 应当让留抵税继续涨 €22,000',
        it: 'Errore dello Studio sullo Split Payment',
      },
      {
        zh: 'SAP 发票或采购环节错用税码：向 ASL 开具的 €220,000（Split Payment 10%）或一笔 €100,000 服务 22% 进项错配——具体核查这 €22,000 恰好是 €220,000 × 10%！怀疑 SAP 反向把 Split Payment 进账或把一笔 €220,000 公立发票的 €22k IVA 错挂成了进项留抵或漏扣当月 10% 零售销项',
        it: '€22.000 = 10% di €220.000 (o 22% su €100k): verifica immediata del codice IVA Split Payment / integrazione TD18 o mancata rilevazione dell’IVA a debito in SAP',
      },
      {
        zh: '因为美元汇率变动产生了 €22,000 增值税差',
        it: 'Differenza di cambio su IVA',
      },
    ],
    correctIndex: 1,
    cfoWalkthrough: {
      zh: '【财务负责人穿透诊断】先看两个系统的动态趋势：事务所期末留抵从 €128k 降至 €120k（因为当月另有零售收现 10% 销项消化了进项），而 SAP 0L 却反常暴涨到 €142k，两者差额 **恰好等于 €22,000（= €220,000 × 10% 或 €100,000 × 22%）**！在 SAP 调试期最常见的配置 Bug 是：把向公立医院 Split Payment 的应冲销项税额误设成了借记正常 Credito IVA 科目，或者反方向把一笔已缴纳的 F24 抵扣 / 退税 TR 未在 0L 清账，立即点开 `S_ALR_87012357` 核查税码明细即可秒定位！',
      it: 'Il delta esatto di €22.000 corrisponde esattamente al 10% della fattura ASL da €220k (oppure al 22% di €100k): in fase di avvio SAP occorre verificare subito la tabella codici IVA Split Payment vs ordinarie su S_ALR_87012357.',
    },
  },
  {
    id: 'anom-3',
    title: {
      zh: '案例三：B.7 服务费与 B.8 租赁费单月出现诡异镜像变动',
      it: 'Caso 3: Variazione speculare anomala tra B.8 Noleggi e B.10 Ammortamenti in 0L',
    },
    symptom: {
      zh: '本月 0L 法定损益表中，往月稳定在 €14,500 左右的 B.8（车队与办公租赁）突然变成 €2,500，同时 B.10 折旧摊销多出了 €11,800、C.17 利息多出了 €900。',
      it: 'In 0L di questo mese, B.8 crolla da €14.500 a €2.500 mentre B.10 sale di €11.800 e C.17 di €900.',
    },
    metricsSnippet: [
      { label: '0L 损益表 B.8 租赁费', prior: '€14,500', current: '€2,500' },
      { label: '0L 损益表 B.10 折旧', prior: '€2,100', current: '€13,900' },
      { label: '0L 损益表 C.17 利息', prior: '€0', current: '€900' },
    ],
    options: [
      {
        zh: '公司本月突然把 12 辆车全款买断成固定资产了',
        it: 'Acquisto improvviso dell’intera flotta auto',
      },
      {
        zh: '典型的 SAP Bucket A 准则串账：集团财务在做月结 IFRS 16 租赁重分类调整时未选 Ledger Group = Z1，错用普通 FB50 把调整凭证过进了 0L！',
        it: 'Contaminazione di Ledger (Bucket A): le scritture mensili IFRS 16 destinate a Z1 sono state postate su entrambi i ledger (0L+Z1) tramite FB50',
      },
      {
        zh: '外部车队公司免除了本月租金',
        it: 'Abbuono canoni da parte del noleggiatore',
      },
    ],
    correctIndex: 1,
    cfoWalkthrough: {
      zh: '【财务负责人穿透诊断】€14,500 降至 €2,500（减少 €12,000），而折旧增加 €11,800 + 利息增加 €900 = €12,700——这是教科书级的 **IFRS 16 串账污染 0L 事故**！必须在月末锁账前将那张错发至全账套的凭证冲红，并重新通过 `FB50L` 限定 Ledger Group = `Z1` 过账，同时向 IT 申请将所有 IFRS 16 折旧和租赁清零科目在 `0L` 设置过账校验阻断规则（Validation Rule OB28）。',
      it: 'Classica contaminazione Bucket A: storno immediato della scrittura su 0L, ripubblicazione tramite FB50L con Ledger Group = Z1 e attivazione di una Validation Rule OB28 che blocchi i conti IFRS 16 su 0L.',
    },
  },
];
