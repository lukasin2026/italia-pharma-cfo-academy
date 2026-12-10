import type { ModuleData } from '../types/finance';

export const MODULES_PART_1: ModuleData[] = [
  {
    id: 'm1',
    code: 'M1',
    badge: '会计底盘 · OIC & SAP 0L/Z1',
    title: {
      zh: '意大利会计底盘、法定报表映射与 SAP 平行分类账',
      it: 'Fondamenti OIC, Bilancio CEE e Architettura SAP 0L / Z1',
    },
    subtitle: {
      zh: '理解 S.r.l. 法定治理门槛、资产负债表与按性质列报损益表逻辑，以及 SAP 主账 0L 与集团账 Z1 的双轨分流机制。',
      it: 'Soglie art. 2477 c.c., logica dello Stato Patrimoniale e Conto Economico per natura, e dual-ledger SAP 0L (OIC) vs Z1 (IFRS).',
    },
    lessons: [
      {
        id: 'm1-l1',
        code: '1.1',
        durationMin: 12,
        title: {
          zh: 'S.r.l. 公司治理、法定账簿体系与 2477 条审计门槛',
          it: 'Governance S.r.l., Libri Obbligatori e Soglie di Revisione (art. 2477 c.c.)',
        },
        summary: {
          zh: '明确中资意大利商业化 S.r.l. 达到何种规模会强制触发法定审计，以及财务负责人对“法定账簿真实在手”的不可外包责任。',
          it: 'Quando scatta l’obbligo dell’organo di controllo o revisore legale e responsabilità sui libri contabili obbligatori.',
        },
        sapFocusTag: '0L Statutory Books · Art. 2477 c.c.',
        sections: [
          {
            heading: {
              zh: '一、商业化 S.r.l. 触发法定审计的三大红线',
              it: '1. Le soglie di revisione legale ex art. 2477 c.c.',
            },
            lawTag: 'Art. 2477 Codice Civile',
            body: {
              zh: '作为在中国总部支持下在意大利开展依诺肝素商业化分销的 S.r.l.（有限责任公司），即使股东为深圳母公司且内部已有集团内审，只要连续两个会计年度满足以下任意一项指标，就必须在批准第二年财报的股东会（Assemblea dei Soci）上委任监事/审计师（Organo di Controllo 或 Revisore Legale）：① 总资产超过 400 万欧元；② 销售及劳务收入超过 400 万欧元；③ 平均在职员工超过 20 人。一旦公立招标或药房零售上量，单品药企极易率先触及“收入 > 400 万欧元”或“应收+库存资产 > 400 万欧元”门槛。',
              it: 'Una S.r.l. distributrice farmaceutica è obbligata a nominare l’organo di controllo o il revisore legale se supera per due esercizi consecutivi almeno uno dei seguenti limiti: Attivo patrimoniale > €4 milioni; Ricavi > €4 milioni; Dipendenti medi > 20 unità.',
            },
          },
          {
            heading: {
              zh: '二、从事务所转回总部做账时，必须交接的核心法定账簿',
              it: '2. I libri sociali e contabili obbligatori nel passaggio a SAP',
            },
            lawTag: 'Art. 2214 c.c. / D.M. 17.06.2014',
            body: {
              zh: '目前账务外包给外部会计师事务所（Studio Commercialista），2027 年计划 SAP 与外包并行。财务负责人必须清楚：意大利税局（Agenzia delle Entrate）稽查时不看总部合并系统，只认以下法定记录：① 分类日记账（Libro Giornale）——必须按年顺序编号并缴纳电子印花税（Imposta di bollo：每 2,500 条分录 16 欧元，S.r.l. 另需在每年 3 月 16 日前缴纳 309.87 欧元的社会账簿年费 Tassa vidimazione libri sociali）；② 资产盘存与年度报表册（Libro degli Inventari）；③ 进项/销项增值税登记簿（Registri IVA Acquisti/Vendite）；④ 固定资产折旧台账（Registro Beni Ammortizzabili）。',
              it: 'Nel passaggio dalla contabilità esterna a SAP (parallelo 2027), occorre garantire la continuità di Libro Giornale (con marca da bollo virtuale €16 ogni 2.500 registrazioni), Libro Inventari, Registri IVA e Registro Cespiti, tutti soggetti a conservazione digitale sostitutiva.',
            },
          },
        ],
        redFlag: {
          zh: '合规红线：连续两年超限却未在批准年报时任命 Revisore Legale，轻则由主管法院依职权强制指定，重则导致相关年度股东会分红或财报批准决议存在无效风险，并直接触发机构投资者或总部审计保留意见。',
          it: 'Rischio Critico: Il superamento per due esercizi dei limiti art. 2477 senza nomina del Revisore comporta la nomina d’ufficio da parte del Tribunale e rischi di invalidità delle delibere di approvazione bilancio.',
        },
        phrases: [
          {
            situationZh: '向外部事务所确认本年度是否已触发 2477 审计门槛',
            situationIt: 'Verifica soglie art. 2477 c.c. con il Commercialista',
            phraseIt: 'Gentile Dottore, potremmo verificare insieme il monitoraggio delle soglie ex art. 2477 c.c. sui dati preconsuntivi di quest’anno, così da pianificare per tempo l’eventuale nomina del Revisore Legale?',
            meaningZh: '尊敬的会计师，我们能否根据今年预测数据一起核对 art. 2477 门槛，以便提前安排法定审计师的任命？',
          },
          {
            situationZh: '询问公司账簿年费及电子印花税缴纳凭证',
            situationIt: 'Richiesta quietanze Tassa Vidimazione e Bolli Libro Giornale',
            phraseIt: 'Mi può confermare il versamento della tassa annuale di vidimazione libri sociali (€309,87) e l’assolvimento dell’imposta di bollo digitale sul Libro Giornale dell’esercizio chiuso?',
            meaningZh: '请您确认公司账簿年费（309.87欧元）及上一年度日记账电子印花税（F24 2501）是否均已缴清并留存回执？',
          },
        ],
        quizzes: [
          {
            id: 'q-m1-l1-1',
            prompt: {
              zh: '假设意大利子公司 2026 年营业收入 460 万欧元、总资产 380 万欧元、员工 12 人；2027 年营业收入 520 万欧元、总资产 430 万欧元、员工 15 人。请问何时依法强制触发委任审计师义务？',
              it: 'Con ricavi €4,6M nel 2026 e €5,2M nel 2027 (dipendenti < 20), quando scatta l’obbligo del revisore legale?',
            },
            options: [
              { zh: '不触发，因为员工人数始终未超过 20 人', it: 'Mai, perché i dipendenti sono sotto 20' },
              { zh: '在 2028 年召开股东会批准 2027 年财报时必须委任（连续两年满足至少一项指标）', it: 'All’assemblea di approvazione del bilancio 2027 (nel 2028), avendo superato almeno una soglia per due esercizi consecutivi' },
              { zh: '必须等到资产、收入、员工三项同时超过门槛才触发', it: 'Solo se tutte e tre le soglie sono superate insieme' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！现行 art. 2477 c.c. 采用“连续两个财年满足三项之一”即触发原则（无需同时满足三项，且不需要两项都超）。2026 与 2027 两年均超过 400 万欧收入，因此在批准 2027 年财报的股东会上必须任命。',
              it: 'Esatto! Basta superare anche una sola delle tre soglie per due esercizi consecutivi. L’obbligo decorre dall’assemblea che approva il bilancio del secondo esercizio (2027).',
            },
          },
        ],
        suggestedQuestions: [
          '如果公司成立不满两年就超过 400 万欧收入，第一年需要审计吗？',
          '外包转深圳总部做账后，Libro Giornale 和电子归档（Conservazione Sostitutiva）在 SAP 里怎么解决？',
        ],
      },
      {
        id: 'm1-l2',
        code: '1.2',
        durationMin: 15,
        title: {
          zh: '法定资产负债表（2424）与按性质列报损益表（2425）底层逻辑',
          it: 'Logica del Bilancio CEE: Stato Patrimoniale (art. 2424) e Conto Economico (art. 2425)',
        },
        summary: {
          zh: '掌握与中国准则/IFRS 最大的报表结构差异：意大利法定损益表不设“主营业务成本(COGS)”单行，而是用 B.6 + B.11 计算销货成本。',
          it: 'Capire perché il Conto Economico OIC non mostra il COGS diretto ma combina gli acquisti B.6 con la variazione rimanenze B.11.',
        },
        sapFocusTag: 'Bilancio CEE · B.6 + B.11 · C.II.5-bis',
        sections: [
          {
            heading: {
              zh: '一、最容易让中国总部看错的科目：B.6（采购）与 B.11（存货变动）',
              it: '1. Il meccanismo B.6 + B.11 per determinare il Costo del Venduto',
            },
            lawTag: 'Art. 2425 c.c. / OIC 12',
            body: {
              zh: '在集团 Z1（IFRS）或中国习惯里，入库借存货，卖出时再借 COGS 贷存货。而在意大利 OIC 传统账务与法定损益表（Conto Economico）中，平时采购依诺肝素成品发票直接借记损益类科目 B.6“商品采购成本”（Acquisti merci），期末再通过盘点确认期末库存（Rimanenze finali），在损益表 B.11“存货变动”（Variazione rimanenze merci）中体现“期初存货 - 期末存货”的差额。',
              it: 'Nel Conto Economico per natura OIC, tutti gli acquisti di Enoxaparina dell’esercizio confluiscono nella voce B.6. La voce B.11 esprime (Rimanenze Iniziali - Rimanenze Finali): un incremento di magazzino appare con segno negativo (-), riducendo i costi della produzione.',
            },
            exampleFormula: {
              zh: '实操示例：期初库存 €100,000，本月采购依诺成品 B.6 = €300,000，期末 3PL 库存 €160,000。\n法定 CE 列报：B.6 = +300,000；B.11 = 100,000 - 160,000 = -60,000（冲减费用）。实际销货成本 = 300,000 + (-60,000) = €240,000。',
              it: 'Esempio: R.I. €100k, Acquisti B.6 €300k, R.F. €160k -> B.11 = -€60k -> Costo merci vendute effettivo = €240k.',
            },
          },
          {
            heading: {
              zh: '二、资产负债表（art. 2424）医药关键科目地图',
              it: '2. Voci critiche dello Stato Patrimoniale nel settore pharma',
            },
            lawTag: 'Art. 2424 c.c. / OIC 15 / OIC 31',
            body: {
              zh: '在资产端重点盯防：① C.I.4 库存商品（3PL 托管仓短效期批次减值直接扣减该行）；② C.II.1 应收账款（按 ASL 公立医院、Grossisti 批发商、私立诊所分层，减值通过 B.10.d 计提并直接抵减应收账款，不单独列备抵行）；③ C.II.5-bis 应收税款（医药企业因 10% 药品税率与 Split Payment 形成的巨额 Credito IVA 常驻此行，直接决定营运资金压力）；④ C.II.5-ter 递延所得税资产（DTA）。在负债端：① B.4 预计负债（医院及零售 Payback、Assinde 退货风险、AIFA 5% 未付准备，若属商业价格折让性质，需依据 OIC 34 判断放 B.4 还是 D.14/冲减 A.1）；② D.11 应付母公司关联款项。',
              it: 'Nell’Attivo: C.I.4 Rimanenze (al netto fondo obsolescenza), C.II.1 Crediti v/clienti (ASL vs Grossisti, al netto svalutazione), C.II.5-bis Crediti tributari (Credito IVA strutturale). Nel Passivo: B.4 Fondi rischi (Payback/contenziosi) vs D.14 Altri debiti (premi e note credito da emettere), D.11 Debiti v/controllanti.',
            },
          },
        ],
        redFlag: {
          zh: '月结高频误区：很多总部财务用 SAP Z1 思维看 0L 试算表，看到 B.6 采购费用激增却忘了月底在 0L 过账 B.11 期末存货结转分录，导致当月法定利润虚亏几十万欧元！',
          it: 'Errore tipico di chiusura: dimenticare la rilevazione mensile delle rimanenze finali in 0L causa l’imputazione integrale di B.6 a costo, distorcendo gravemente il margine lordo OIC.',
        },
        phrases: [
          {
            situationZh: '向外部会计师确认本月期末库存 B.11 结转金额',
            situationIt: 'Allineamento mensile su rimanenze finali B.11 / C.I.4',
            phraseIt: 'In allegato trova la valorizzazione delle rimanenze finali di Enoxaparina al costo medio ponderato presso il Depositario 3PL: potrebbe confermare che la variazione B.11 sia stata recepita correttamente nella situazione mensile?',
            meaningZh: '附件为截至月末在 3PL 托管仓的依诺肝素加权平均期末库存估值，请确认 B.11 存货变动已准确计入本月月结报表？',
          },
        ],
        quizzes: [
          {
            id: 'q-m1-l2-1',
            prompt: {
              zh: '本月某医药子公司期初依诺肝素库存为 80 万欧元，本月从关联方新采购入库 50 万欧元（计入 B.6），月末盘点库存上升至 95 万欧元。在意大利法定损益表（art. 2425）中，B.11 应显示什么金额？实际销货成本是多少？',
              it: 'Rimanenze iniziali €800k, acquisti B.6 €500k, rimanenze finali €950k. Qual è il valore in B.11?',
            },
            options: [
              { zh: 'B.11 为 +15 万欧元；实际销货成本 65 万欧元', it: 'B.11 +€150k; COGS €650k' },
              { zh: 'B.11 为 -15 万欧元（冲减成本）；实际销货成本 35 万欧元', it: 'B.11 -€150k (segno meno nei costi); COGS €350k' },
              { zh: 'B.11 为 0，库存增加直接只做资产负债表调整', it: 'B.11 pari a zero' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！B.11 = 期初 80 万 - 期末 95 万 = -15 万欧元。B.6 (+50万) + B.11 (-15万) = 35 万欧元实际销货成本。',
              it: 'Corretto! B.11 = 800k - 950k = -150k. Sommando B.6 (+500k) e B.11 (-150k) si ottiene il consumo effettivo di €350k.',
            },
          },
        ],
        suggestedQuestions: [
          'SAP 实时走库存移动平均价（MIGO/VL02N 过账 COGS），如何映射到意大利法定报表要求的 B.6 与 B.11？',
          '为什么我的资产负债表 C.II.5-bis 留抵税越来越大，怎么向中国总部解释这并不是损失？',
        ],
      },
      {
        id: 'm1-l3',
        code: '1.3',
        durationMin: 16,
        title: {
          zh: 'SAP 平行分类账实操：主账 0L (OIC) vs 非主账 Z1 (集团 IFRS)',
          it: 'Architettura SAP Parallel Ledger: Ledger 0L (OIC) vs Ledger Z1 (IFRS Gruppo)',
        },
        summary: {
          zh: '紧扣公司 2027 SAP 上线蓝图：理解单张业务凭证如何同时过账 0L+Z1，以及何时必须走 Ledger-Group 专属凭证过账（FB50L）。',
          it: 'Come SAP gestisce in parallelo la contabilità civilistica italiana (0L) e il reporting di gruppo IFRS (Z1), evitando contaminazioni tra ledger.',
        },
        sapFocusTag: 'SAP NewGL · 0L Leading · Z1 Non-Leading · FB50L',
        sections: [
          {
            heading: {
              zh: '一、已定型架构：0L 管本地合规，Z1 管集团合并',
              it: '1. Ruolo dei due Ledger nella configurazione aziendale',
            },
            lawTag: 'SAP S/4HANA NewGL Parallel Ledger',
            body: {
              zh: '贵司已定型为 0L（主分类账 Leading Ledger = 意大利 OIC 本地法定账）与 Z1（非主分类账 Non-Leading Ledger = 集团 IFRS 合并准则账）。日常 90% 的操作性业务凭证（如采购发票 MIRO、销售开票 VF01、银行收付款 F-28/F-53）不指定 Ledger Group，系统默认同步写入 0L 与 Z1，保证底层流水完全一致。而会计准则或税法与准则存在差异的业务（如 ISF 车队长期租赁 IFRS 16、开办费/AIC 资本化、递延税 OIC 25 vs IAS 12、按性质 vs 按功能损益重分类），则通过指定 Ledger Group 的凭证（FB50L / 折旧范围 01 vs 32）分别过账到单一分类账。',
              it: 'Il Ledger 0L (Leading) riflette i principi OIC e le regole fiscali italiane; il Ledger Z1 (Non-Leading) riflette gli IFRS di Gruppo. Le transazioni operative (MIRO, VF01) postano su entrambi i ledger; le rettifiche di principio (IFRS 16, IAS 38, imposte differite) vengono isolate tramite Ledger Group specifici (FB50L).',
            },
          },
          {
            heading: {
              zh: '二、意大利本地报表（按性质）vs 集团管报（按功能）的双向映射',
              it: '2. Riclassificazione CEE (per natura) vs P&L Gestionale Gruppo (per funzione)',
            },
            lawTag: 'OIC 12 vs IAS 1 / SAP FSV',
            body: {
              zh: '中国总部看 Z1 管报时习惯“营业收入 - 营业成本(COGS) - 销售费用(S&M) - 管理费用(G&A)”。但 0L 必须严格按 art. 2425 c.c. 按费用性质（采购、服务、人工、租赁、折旧）出具 Bilancio CEE。在 SAP 中解决这一矛盾的核心是“总账科目（GL Account）+ 成本中心（Cost Center）/ 功能范围（Functional Area）”双维度：同一个 3PL 仓储服务费 GL 科目，在 0L 通过财务报表版本（FSV）归入 B.7 服务费；在 Z1 结合 Functional Area（如 LOG/COGS 或 S&M）自动重分类至集团利润表的对应功能行，无需做多余手工重分类分录。',
              it: 'La coesistenza tra bilancio civilistico per natura (0L) e P&L di gruppo per destinazione/funzione (Z1) si realizza abbinando ai conti CO.GE. l’Area Funzionale (Functional Area) sui Centri di Costo: stesso conto di costo, due diverse FSV (Financial Statement Version).',
            },
          },
          {
            heading: {
              zh: '三、2027 年 SAP 与外包并行期的五道“防串账”铁律',
              it: '3. Regole d’oro per il parallelo 2027 tra SAP 0L e Studio Commercialista',
            },
            body: {
              zh: '2027 年深圳总部用 SAP、外部事务所继续并行做本地账并每月对账。最危险的隐患是“总部人员直接用 FB50（未选 Ledger Group）把集团重分类或 IFRS 16 调整过进了 0L”，导致 0L 被污染从而与外部事务所账面长期差额无法收口。必须在 SAP 权限和流程中规定：① 任何涉及准则差异的调整必须使用 FB50L 并强制校验 Ledger Group；② 0L 资产折旧范围（Depreciation Area 01）严格锁定 OIC 年限，禁止与税法超额折旧混同；③ 每月关账前锁定 0L 的 IVA 账期（OB52），防止跨期补录发票破坏 LIPE 与 Registri IVA 序列。',
              it: 'Nel parallelo 2027, l’errore critico è postare scritture IFRS (es. leasing IFRS 16) senza isolare il Ledger Z1 (usando FB50 invece di FB50L). Occorre bloccare i conti ponte OIC/IFRS per gruppi di ledger e chiudere i periodi IVA in OB52 prima dei controlli.',
            },
          },
        ],
        redFlag: {
          zh: 'SAP 上线最大暗坑：若业务人员在 SAP 手工调整收入或费用时误用了不带 Ledger Group 的 FB50，Z1 与 0L 会同时被修改，导致 0L 法定账簿包含非法定 IFRS 分录，事后在审计和税务稽查时极其被动。',
          it: 'Attenzione SAP: una registrazione manuale su FB50 senza Ledger Group aggiorna sia 0L sia Z1. Le rettifiche IFRS devono obbligatoriamente transitare su FB50L con Ledger Group = Z1.',
        },
        phrases: [
          {
            situationZh: '向总部 SAP 顾问强调必须用科目+功能范围区分 0L 与 Z1 报表',
            situationIt: 'Allineamento con consulenti SAP su FSV 0L vs Z1',
            phraseIt: 'Per il Ledger 0L dobbiamo mappare il piano dei conti alla FSV civilistica CEE (art. 2424/2425 per natura), mentre per Z1 useremo la Functional Area per la riclassifica funzionale IFRS di Gruppo.',
            meaningZh: '0L 分类账必须映射至意大利法定 CEE 报表结构（按性质），而 Z1 则通过功能范围映射到集团 IFRS 按功能口径。',
          },
        ],
        quizzes: [
          {
            id: 'q-m1-l3-1',
            prompt: {
              zh: '公司在意大利租用了 15 辆 ISF 医药代表用车（长期经营性租赁，年租金 12 万欧）。在 SAP 平行分类账 0L(OIC) 与 Z1(IFRS) 下，以下哪种配置是正确的？',
              it: 'Flotta auto ISF in noleggio lungo termine (€120k/anno). Qual è il corretto trattamento tra Ledger 0L e Z1?',
            },
            options: [
              { zh: '0L 与 Z1 全部直接计入 B.8 租赁费，年底统一由总部合并抵销', it: 'Tutto a B.8 in 0L e Z1' },
              { zh: '0L 按 OIC 计入 B.8 租赁费（且受税法 TUIR 抵扣上限约束）；Z1 通过 Ledger Group Z1 过账 IFRS 16 使用权资产折旧及租赁负债利息', it: '0L rileva il canone in B.8; Z1 isola l’impatto IFRS 16 (RoU Asset e Passività finanziaria) tramite Ledger Group dedicato' },
              { zh: '0L 资本化进入固定资产 B.II 并按 25% 税法折旧', it: 'Capitalizzazione anche in 0L secondo IFRS 16' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '完全正确！现行意大利 OIC 准则（除财务报表附注披露外）尚未采用 IFRS 16 全额上表模型，经营性长租（Noleggio a lungo termine）在 0L 仍计入损益表 B.8；而 Z1 必须按 IFRS 16 确认使用权资产（RoU）与租赁负债，必须通过专属 Ledger Group 严格隔离。',
              it: 'Esatto! I principi OIC non prevedono il modello IFRS 16 in stato patrimoniale per il noleggio operativo: 0L registra il costo in B.8, mentre Z1 contabilizza RoU Asset e Lease Liability su Ledger Group Z1.',
            },
          },
        ],
        suggestedQuestions: [
          'SAP 中意大利法定科目表（Piano dei Conti）与总部标准科目表如何做一对多或多对一映射？',
          '为什么 OIC 下不做 IFRS 16 上表，会不会影响意大利本土银行授信或 2477 审计？',
        ],
      },
    ],
  },
  {
    id: 'm2',
    code: 'M2',
    badge: '依诺肝素全业务循环 · Procurement & Channels',
    title: {
      zh: '依诺肝素全链路业务流程、单据流与入账逻辑',
      it: 'Cicli Operativi Enoxaparina: Acquisti Intercompany, DD/DPC, Retail e ISF',
    },
    subtitle: {
      zh: '拆解产品从中国/欧盟关联采购进入 3PL 仓库，再到公立医院招标、医保药房零售与私立医院/推广的全流程凭证与报表映射。',
      it: 'Dall’importazione Extra-UE o acquisto Intra-UE al magazzino Depositario 3PL, fino a gare ASL, farmacie convenzionate e ospedali privati.',
    },
    lessons: [
      {
        id: 'm2-l1',
        code: '2.1',
        durationMin: 15,
        title: {
          zh: '跨境关联采购依诺肝素：中国直采进口 vs 欧盟关联方采购与 3PL 仓储',
          it: 'Approvvigionamento Intercompany: Import Extra-UE vs Acquisto Intra-UE e Depositario 3PL',
        },
        summary: {
          zh: '梳理医药成品进入意大利的两条税务与入账路径（海关清关单 Bolletta Doganale vs 欧盟反向征收 TD18），以及委托 3PL 托管仓（Depositario）的账实管理。',
          it: 'Confronto contabile e IVA tra importazione Extra-UE (art. 67 DPR 633) e acquisto Intra-UE (Reverse Charge TD18), oltre al controllo giacenze presso 3PL.',
        },
        sapFocusTag: 'MIRO · Bolletta Doganale · TD18 · 3PL Depositario',
        sections: [
          {
            heading: {
              zh: '一、路径 A：从深圳总部或中国工厂直接进口（Extra-UE Import）',
              it: '1. Importazione diretta Extra-UE dalla Casa Madre',
            },
            lawTag: 'Art. 67 DPR 633/1972 / Customs ADM',
            body: {
              zh: '货物从中国发运至意大利口岸并转入持牌医药第三方物流（Depositario Autorizzato 3PL）。账务上需严格区分“关联方商业发票”与“意大利海关清关单（Prospetto di riepilogo ai fini contabili / Bolletta Doganale）”：① 商业发票不带意大利 IVA，在 SAP MIRO 过账借记 B.6（0L）/ 存货中转（Z1），贷记 D.11 应付母公司（美元或欧元，按提单日/入库控制权转移日汇率折算）；② 海关清关缴纳的关税（Dazio，若适用）计入存货成本 B.6；③ 海关核定的 10% 进口增值税（IVA all’importazione）由清关行垫付或公司直接支付，凭海关电子会计摘要单借记 Credito IVA（进项税），贷记应付清关行或银行。',
              it: 'Nell’importazione Extra-UE, la fattura della casa madre è fuori campo IVA (si registra in B.6 / D.11), mentre l’IVA 10% all’importazione si detrae esclusivamente tramite il Prospetto di riepilogo ai fini contabili dell’Agenzia delle Dogane (ADM).',
            },
          },
          {
            heading: {
              zh: '二、路径 B：向欧洲关联主体（如荷兰/爱尔兰/波兰关联公司）采购（Intra-UE）',
              it: '2. Acquisto intracomunitario da consociata UE (TD18 e Intrastat)',
            },
            lawTag: 'Art. 46 D.L. 331/1993 / TD18 SDI',
            body: {
              zh: '如果成品先入欧盟中心仓再调拨给意大利子公司，则属于欧盟内部货物采购（Acquisto intracomunitario）。核心合规动作：① 收到欧盟关联方零税率发票后，意大利必须通过 SAP DRC 向 SDI 电子发票系统自开整合电子单据（Tipo Documento = TD18），适用 10% 药品优惠税率实现反向征收（Reverse Charge）；② 分录同时记 10% 进项 IVA（Acquisti）和 10% 销项 IVA（Vendite），当月清算相抵净影响为 0，但在进销项登记簿中必须双向留痕；③ 达到季度/月度门槛时提交 Intrastat 申报（Modello Intra-2 bis）。',
              it: 'Per acquisti da entità UE, occorre integrare la fattura estera applicando l’IVA italiana al 10% in Reverse Charge mediante invio allo SDI del tracciato TD18 (doppia annotazione su Registro Acquisti e Registro Vendite) e gestire i modelli Intrastat.',
            },
          },
          {
            heading: {
              zh: '三、意大利医药 3PL 托管仓（Depositario）的账务与效期监管',
              it: '3. Controllo inventario e scadenze presso il Depositario 3PL',
            },
            body: {
              zh: '医药商业化公司通常不自建仓库，而是委托持有 AIFA 资质的 Depositario（3PL）存货并代为开单配送。财务端必须建立“SAP 库存台账 vs 3PL 月末 WMS 批次报表”月度三方勾稽（含在途、冻结召回 Quarantena、近效期＜6/12 个月批次），任何损毁或销毁（Distruzione merce scaduta）必须履行意大利法定公证/税务报废程序（DPR 441/1997：提前 5 天向税局和 Guardia di Finanza 发送报废通知，否则税局会推定你“隐瞒销售”，追缴 10% IVA 及所得税！）。',
              it: 'La riconciliazione mensile tra SAP MM e WMS del Depositario è vitale. Per la distruzione di Enoxaparina scaduta senza perdere la deducibilità ed evitare la presunzione di cessione in nero (DPR 441/1997), serve comunicazione preventiva di 5 giorni all’AdE/GdF o affidamento a smaltitore autorizzato entro i limiti di legge.',
            },
          },
        ],
        redFlag: {
          zh: '高危税法雷区（DPR 441/1997）：过期依诺肝素若未按规定提前向税局报备销毁流程，或未能取得合法资质危废处置单据（Formulario Rifiuti），税务稽查时会按“视同销售”核定补缴所得税和增值税，并直接叠加惩罚性罚款！',
          it: 'Allerta Fiscale DPR 441/1997: distruggere farmaci scaduti senza comunicazione preventiva / verbale di distruzione / FIR autorizzato espone alla presunzione legale di cessione senza fattura!',
        },
        phrases: [
          {
            situationZh: '向 3PL 仓库索取月末含批次、效期与冻结状态的库存核对表',
            situationIt: 'Richiesta tabulato giacenze lotti/scadenze al Depositario 3PL',
            phraseIt: 'Chiediamo cortesemente il tabulato giacenze di fine mese suddiviso per lotto, data di scadenza e stato qualità (disponibile / quarantena / scaduto), necessario per la riconciliazione contabile SAP e il fondo svalutazione magazzino.',
            meaningZh: '请提供月末按批号、有效期及质量状态（可用/待检隔离/过期）拆分的库存报表，用于 SAP 对账及存货跌价测算。',
          },
        ],
        quizzes: [
          {
            id: 'q-m2-l1-1',
            prompt: {
              zh: '收到爱尔兰关联公司发运的依诺肝素成品商业发票（€200,000，欧盟零税率），SAP 与意大利税务合规必须同步执行哪项动作？',
              it: 'Ricevuta fattura UE (€200k senza IVA) da consociata irlandese per acquisto Enoxaparina. Cosa va fatto ai fini SDI/IVA?',
            },
            options: [
              { zh: '直接免税入账，不需要进 IVA 申报表', it: 'Registrazione fuori campo IVA senza alcun adempimento SDI' },
              { zh: '通过 SDI 发送 TD18 反向征收整合单据，按 10% 税率同时计入进项和销项 IVA 登记簿', it: 'Invio allo SDI del file XML TD18 con integrazione IVA 10% (Reverse Charge) in entrambi i registri IVA' },
              { zh: '按 22% 标准税率补缴海关进口增值税', it: 'Versamento IVA doganale al 22%' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！欧盟境内货物采购需发送 TD18 至 SDI 系统完成反向征收，药品适用 10% 税率（Tabella A Parte III n. 114），进销项双向登记且月度抵销净现金流为 0。',
              it: 'Esatto! Per gli acquisti intra-UE di beni il tipo documento SDI corretto è TD18 (TD17 è per i servizi extra-IT/UE) con aliquota 10% propria dei medicinali.',
            },
          },
        ],
        suggestedQuestions: [
          '中国总部直接进口（Extra-UE）时，海关单的欧元完税价格如果和母公司发票不一致（比如含运费估价或汇率差），B.6 和 IVA 怎么入账？',
          '药品报废价值如果不超过 10,000 欧元，意大利税法允许用自我声明（Dichiarazione sostitutiva）替代税务官员现场监毁吗？',
        ],
      },
      {
        id: 'm2-l2',
        code: '2.2',
        durationMin: 15,
        title: {
          zh: '公立医院招标渠道（DD / DPC）：NSO 订单、FatturaPA 与 Split Payment',
          it: 'Canale Ospedali Pubblici (DD / DPC): Ordini NSO, CIG, FatturaPA e Split Payment',
        },
        summary: {
          zh: '掌握依诺肝素在公立医院直接采购（DD）及由大区采购交药房代发（DPC）中的电子票据强校验链条与 Split Payment 对现金流的锁定效应。',
          it: 'Flusso documentale obbligatorio con ASL/Regioni (NSO, CIG, FatturaPA) e meccanismo contabile/finanziario dello Split Payment (art. 17-ter DPR 633).',
        },
        sapFocusTag: 'NSO · FatturaPA · Split Payment (S) · DSO ASL',
        sections: [
          {
            heading: {
              zh: '一、不开对这三个字段，公立医院有权合法拒付款：NSO + CIG + AIC',
              it: '1. La tripletta obbligatoria in fattura verso la PA: NSO, CIG e Codice AIC',
            },
            lawTag: 'L. 205/2017 / Decreto MEF 07.12.2018',
            body: {
              zh: '在公立医院 DD（Distribuzione Diretta）或大区招标的 DPC（Distribuzione per Conto）业务中，供应商必须在 FatturaPA（电子发票 XML）中准确嵌入：① NSO 电子订单识别码（<IdDocumento> + <Data> + <CodiceCommessaConvenzione>，由意大利国家医疗订单枢纽 NSO 下发）；② 招投标识别码 CIG（Codice Identificativo Gara）；③ 药品国家唯一识别码 AIC 及批号/效期（在医药行业通常随 DDT 运单与 XML 扩展节点传递）。缺少合法 NSO 关联的发票，ASL 财务系统自动拦截，无法进入付款排期。',
              it: 'Le aziende del SSN non possono liquidare fatture per beni sanitari prive dell’identificativo dell’ordine elettronico transitato sul Nodo Smistamento Ordini (NSO), del codice gara (CIG) e della corretta tracciabilità AIC.',
            },
          },
          {
            heading: {
              zh: '二、Split Payment（分拆缴税制）的会计分录与“只收不含税价”逻辑',
              it: '2. Meccanica contabile dello Split Payment (art. 17-ter DPR 633/1972)',
            },
            lawTag: 'Art. 17-ter DPR 633/1972 · EsigibilitaIVA = S',
            body: {
              zh: '假设向某大区 ASL 销售一批依诺肝素：不含税金额 €100,000，药品适用 IVA 10% = €10,000，发票总额 €110,000（XML 标注 Esigibilità IVA = S）。但 Split Payment 机制下，ASL **不会把 €10,000 的 IVA 付给你**，而是直接扣下上缴国库！公司账面虽在销售时记应收客户 €110,000（C.II.1）、主营收入 €100,000（A.1）、销项税 €10,000（D.12），但必须**同时冲减客户应收 €10,000 与销项税 €10,000**（SAP 可在开票时通过专用科目或自动清账完成）。结果：账面仅保留应收 ASL €100,000，销项税为 €0，而公司采购/物流服务产生的进项 IVA 却持续累加，形成巨额留抵税！',
              it: 'In regime di Split Payment, la PA versa al fornitore solo l’imponibile (€100k) e trattiene l’IVA (€10k) per versarla direttamente all’Erario. Contabilmente il credito verso cliente viene stornato per la quota IVA contestualmente allo storno dell’IVA a debito: il fornitore incassa zero IVA sulle vendite PA.',
            },
          },
        ],
        redFlag: {
          zh: '重要合规动态监控：意大利 Split Payment 政策受欧盟第 2023/1552 号理事会实施决定授权延至 2026 年 6 月 30 日（并需关注后续立法续期或缩窄范围，如部分公开上市/公共部门范围调整）。一旦法律未再延期或客户主体性质变更（如公立医院与受托私立IRCCS），SAP 税码配置必须即时切换，否则直接引发开票被 SDI 拒收或错漏缴税！',
          it: 'Alert Normativo: La deroga UE sullo Split Payment ha scadenze periodiche (verificare sempre proroghe oltre il 30/06/2026 e l’elenco MEF degli enti inclusi). L’errata applicazione di "S" o "I" in FatturaPA genera scarto o sanzioni IVA.',
        },
        phrases: [
          {
            situationZh: '向公立医院采购办公室追索缺失的 NSO 订单号以便开票回款',
            situationIt: 'Sollecito numero ordine NSO a ufficio provveditorato ASL',
            phraseIt: 'Gentili Signori, per la fornitura di Enoxaparina di cui al DDT n. ___ non risulta ancora pervenuto l’ordine elettronico sul canale NSO. Vi preghiamo di trasmetterlo con indicazione del CIG per consentire la corretta emissione della FatturaPA.',
            meaningZh: '贵院第___号送货单对应的依诺肝素供货尚未收到 NSO 电子订单，请补充发送含 CIG 编码的订单以便我们合规开具 FatturaPA。',
          },
        ],
        quizzes: [
          {
            id: 'q-m2-l2-1',
            prompt: {
              zh: '向某公立大区医院开具 Split Payment 依诺肝素发票：不含税 €50,000 + 10% IVA €5,000 = 发票总额 €55,000。到期回款时银行实际会收到多少钱？',
              it: 'Fattura verso ASL in Split Payment: imponibile €50.000 + IVA 10% €5.000 = €55.000. Quanto incassa l’azienda sul conto corrente?',
            },
            options: [
              { zh: '€55,000，然后公司在下月 16 日用 F24 把 €5,000 缴给税局', it: '€55.000, versando poi €5.000 con F24' },
              { zh: '€50,000（不含税金额），€5,000 由公立医院直接代缴国库', it: '€50.000 (solo imponibile), l’ASL versa €5.000 all’Erario' },
              { zh: '€45,000，公立医院预先扣留 10% 作为 Payback 保证金', it: '€45.000 per ritenuta Payback' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！Split Payment 下公立医院仅支付 €50,000 不含税价，€5,000 IVA 由 ASL 直接缴交国库。',
              it: 'Esatto! In Split Payment l’ente pubblico trattiene l’IVA e paga esclusivamente la quota imponibile di €50.000.',
            },
          },
        ],
        suggestedQuestions: [
          '如果一家私立诊所拿到了大区医保报销资格（Casa di cura accreditata），给它开票适用 Split Payment 吗？',
          'SAP 中针对同一款依诺肝素，如何设置条件表区分公立医院（Split Payment 10%）与批发商（普通 10%）自动带出税码？',
        ],
      },
      {
        id: 'm2-l3',
        code: '2.3',
        durationMin: 16,
        title: {
          zh: '医保药房零售渠道（Classe A Convenzionata）：批发商、法定折扣、返利与 Assinde 退货',
          it: 'Canale Farmacie Convenzionate: Grossisti, Quote di Spettanza, Premi e Resi Assinde',
        },
        summary: {
          zh: '核心支撑公司“DPC 转零售”战略：搞懂医药批发商（Grossisti）结算链条、Legge di Bilancio 2024 新版药店/批发商法定分成、年终返利入账及 Assinde 临期退货。',
          it: 'Funzionamento della filiera Azienda -> Grossista -> Farmacia: riforma margini filiera, sconti in fattura vs premi di fine anno (OIC 34 / IFRS 15) e gestione resi scaduti Assinde.',
        },
        sapFocusTag: 'Grossisti · AIFA Margin · Rebate Accrual · Assinde',
        sections: [
          {
            heading: {
              zh: '一、依诺肝素进入药房的主力路径：通过 Grossisti（全国/区域医药批发商）',
              it: '1. Il ruolo dei Grossisti e la ripartizione del Prezzo al Pubblico SSN',
            },
            lawTag: 'L. 213/2023 (Bilancio 2024) / Prezzo Ex-Factory',
            body: {
              zh: '在 Classe A 医保零售渠道（Convenzionata），药企通常极少直接配送两万家零售药店，而是卖给大型医药批发商（Grossisti）。医药定价受 AIFA 严格管制：含税零售价（Prezzo al Pubblico IVA inclusa）去掉 10% IVA 后为不含税零售价；2024 年起意大利实施新版医药分销毛利规则（L. 213/2023，逐步推行药房固定打包加价与百分比拆分改革，并将批发商法定比例与药厂出厂份额更精准锚定——通常药厂净出厂价 Prezzo Ex-Factory 约占不含税零售价的 66.65% 基准，再扣除向批发商/药房连带的额外商业折扣与法定 1.83% Payback）。关键财务差异：**卖给民营 Grossista 不适用 Split Payment**，药企正常全额收取 10% 销项 IVA！',
              it: 'Nel canale Convenzionato l’azienda vende principalmente ai Grossisti al prezzo Ex-Factory (base ~66,65% del prezzo al pubblico al netto IVA 10%, tenuto conto delle riforme introdotte dalla Legge di Bilancio 2024 sulla remunerazione di farmacie e grossisti). Non si applica lo Split Payment: l’azienda incassa regolarmente l’IVA 10%.',
            },
          },
          {
            heading: {
              zh: '二、票面折扣（Sconto in fattura）vs 事后返利（Premi / Sconti incondizionati & condizionati）',
              it: '2. Sconti in fattura, Premi di fine anno e Note di Credito (OIC 34 vs IFRS 15)',
            },
            lawTag: 'OIC 34 / IFRS 15 / Art. 26 DPR 633',
            body: {
              zh: '零售渠道竞争激烈（面对原研与多个依诺生物类似药竞品），对批发商和药房连锁常给予“买赠/票面折扣 + 季度或年度达成返利（Premio fine anno）”。\n- **票面折扣**：直接在 SD 开票时扣减，净额计入 A.1 收入。\n- **事后返利（可变对价）**：根据 OIC 34（2024 年生效的新收入准则，使 OIC 极大向 IFRS 15 靠拢），只要合同约定了销量返利条款，**必须在每月确认收入时按预期达成率计提返利，直接冲减当期 A.1 收入**（贷记 D.14 Note credito da emettere，而不是计入 B.7 或 B.14 费用！）。待年底或季度末开具贷项凭证（Nota di Credito TD04，带 10% IVA）时再冲回销项税。',
              it: 'In base all’OIC 34 e all’IFRS 15, i premi/rebate contrattuali su volumi vanno stimati mensilmente a diretta rettifica dei Ricavi A.1 (contropartita D.14 Note credito da emettere), mai tra i costi operativi B.7/B.14. L’IVA si rettifica solo all’emissione della Nota di Credito (TD04) ex art. 26 DPR 633.',
            },
          },
          {
            heading: {
              zh: '三、不可忽视的“隐形炸弹”：Assinde 临期/过期退货准备金',
              it: '3. Gestione Resi Assinde e Fondo Resi su Vendite Retail',
            },
            body: {
              zh: '意大利药房和批发商对临期或过期药品拥有通过 **Assinde**（行业统一退货回收与销毁联合系统）退货并索赔贷项的惯例或合约权利。当 DPC 转向零售后，药房安全库存铺货增多，一旦依诺肝素动销慢于效期消耗，6–12 个月后会出现 Assinde 退货潮！财务必须在每月末依据零售渠道历史退货率 + 市场库存周转天数为零售销量计提**退货准备（Fondo Resi / 冲减 A.1 收入并按 OIC 34/IFRS 15 处理）**，不能等到明年收到 Assinde 账单才一次性冲减当期收入。',
              it: 'La transizione al Retail aumenta l’esposizione ai resi scaduti tramite il circuito Assinde. Occorre stimare mensilmente un fondo resi (a riduzione dei ricavi A.1 ex OIC 34 / IFRS 15) basato sullo storico e sulla rotazione presso i grossisti.',
            },
          },
        ],
        redFlag: {
          zh: '税法与反腐双重预警：千万不能在未签订书面返利协议的情况下事后“口头送货或私下大额补差”，也不要把纯粹的销量返利让批发商开成“22% 咨询服务费发票”（见 M3.3 详解），否则税务局可能不认可进项扣除或质疑商业合理性！',
          it: 'Rischio Fiscale: i premi di fine anno devono derivare da accordi commerciali scritti con data certa; qualificare sconti quantità come generiche "consulenze al 22%" espone a contestazioni di inerenza e detraibilità IVA.',
        },
        phrases: [
          {
            situationZh: '要求商业团队提供批发商渠道进销存（Sell-In vs Sell-Out）数据以测算返利及退货',
            situationIt: 'Richiesta dati Sell-out Grossisti per accantonamento Premi e Resi',
            phraseIt: 'Per chiudere correttamente gli accantonamenti OIC 34 di fine mese su premi e resi Assinde, ci servono i dati aggiornati di Sell-In e Sell-Out dei principali grossisti con l’anzianità delle scorte.',
            meaningZh: '为按 OIC 34 准确计提月末返利及 Assinde 退货准备，我们需要主要批发商最新的进货/出货（Sell-In/Sell-Out）及渠道库存效期数据。',
          },
        ],
        quizzes: [
          {
            id: 'q-m2-l3-1',
            prompt: {
              zh: '某月对大型医药批发商销售依诺肝素不含税 €400,000，合同约定全年达成台阶返利预期为 5%（€20,000），年底统一开具贷项凭证（Nota di Credito）。当月月末预提这 €20,000 时应如何入账？',
              it: 'Vendite a grossista €400k, premio atteso 5% (€20k) da liquidare a fine anno con Nota di Credito. Come si contabilizza a fine mese?',
            },
            options: [
              { zh: '借：B.7 服务费 €20,000 / 贷：应付供应商 €20,000', it: 'Dare B.7 Servizi / Avere Fornitori' },
              { zh: '借：A.1 营业收入（返利冲减项）€20,000 / 贷：D.14 待开贷项凭证 €20,000（此时暂不冲减 IVA）', it: 'Dare A.1 Ricavi (rettifica) / Avere D.14 Note credito da emettere (senza rettifica IVA fino all’emissione TD04)' },
              { zh: '不做账，等年底实际开出 TD04 贷项凭证时再一次性冲减收入和 IVA', it: 'Nessuna scrittura fino a fine anno' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！OIC 34 与 IFRS 15 一致要求按权责发生制在销售当月直接冲减 A.1 收入并贷记 D.14（待开贷项/返利负债），而 IVA 需等到正式开具 TD04 贷项发票时再调整。',
              it: 'Esatto! Sia OIC 34 sia IFRS 15 impongono di contabilizzare il premio per competenza a diretta riduzione dei ricavi A.1, mentre la variazione IVA avverrà solo al momento dell’emissione della nota di credito.',
            },
          },
        ],
        suggestedQuestions: [
          'Assinde 退货模式下，退回的过期依诺肝素还可以重新入库吗？账上如何区分退货冲收入与销毁费用？',
          'OIC 34 生效后，我们在 SAP 0L 和 Z1 里对于商业返利还存在准则差异吗？',
        ],
      },
      {
        id: 'm2-l4',
        code: '2.4',
        durationMin: 14,
        title: {
          zh: '私立医院直销、ISF 学术推广费用与 AIFA 5% 基金',
          it: 'Ospedali Privati, Spese Promozionali ISF, Ritenute Medici e Fondo AIFA 5%',
        },
        summary: {
          zh: '理清私立医院（含医保定点私立诊所）交易特点、医药代表（ISF）车队和学术会议（ECM）的税务抵扣陷阱，以及意大利独有的 AIFA 5% 推广基金。',
          it: 'Gestione clienti privati, limiti di deducibilità auto/convegni, ritenuta d’acconto 20% ai medici relatori, campioni gratuiti e contributo AIFA 5%.',
        },
        sapFocusTag: 'Ritenuta 1040 · Oneri B.14 · AIFA 5% · Campioni',
        sections: [
          {
            heading: {
              zh: '一、私立医院及诊所直销（Case di Cura Private）的信用与税务特征',
              it: '1. Vendite a Cliniche e Ospedali Privati: IVA ordinaria e rischio credito',
            },
            body: {
              zh: '意大利存在大量非公立医疗机构（包括纯商业私立医院及 SSN 定点私立诊所 Case di cura accreditate）。财务上必须注意：① 除非属于公共行政列表内的国有企业/机构，私立医院与定点私立诊所**不适用 Split Payment**，开具正常 10% 含税发票；② 私立医院违约破产风险高于 ASL 公立医院，必须在 SAP 设定严格的授信额度（Credit Limit）与逾期超 90 天坏账监测，并对照税法每年仅允许计提应收余额 **0.5%**（累计上限 5%）的税前坏账扣除额（art. 106 TUIR）。',
              it: 'Le cliniche private (anche se accreditate SSN) normalmente non rientrano nello Split Payment e pagano l’IVA 10% in fattura. Richiedono però un controllo stretto dell’affidamento fidi, ricordando il limite fiscale di deducibilità svalutazione crediti dello 0,5% annuo ex art. 106 TUIR.',
            },
          },
          {
            heading: {
              zh: '二、医药代表（ISF）推广、医学讲者劳务 20% 代扣税与免费样品',
              it: '2. Costi ISF, Relatori (Ritenuta 20%) e Campioni gratuiti',
            },
            lawTag: 'Art. 25 DPR 600/1973 / Art. 108 TUIR',
            body: {
              zh: '推广依诺肝素常见四大支出：\n1) **学术会议与医生讲课费**：支付给意大利执业医生或独立顾问的讲课费，如为自主职业者（Partita IVA 医生），公司必须按不含税不含代垫费用的基数代扣 **20% 个人所得税预扣款（Ritenuta d’acconto，F24 税码 1040，次月 16 日前缴纳）**；且请务必区分“科学信息传播/学术会议”与“交际招待费（Spese di rappresentanza，受营收比例封顶限制）”。\n2) **餐费与差旅**：餐厅与酒店费用在企业所得税（IRES）仅 **75% 可税前扣除**，且受差旅限额或招待费封顶。\n3) **ISF 业务配车租赁**：若非纯粹全天候公务用车，通常仅 **20%** 可扣除（分配给员工作为混合公务/私用福利 Fringe Benefit 并计入工资单纳税时，可提升至 **70%** 税前扣除，IVA 通常只允许抵扣 **40%**！）。\n4) **免费样品（Campioni gratuiti di modico valore）**：按 D.Lgs. 219/2006 印有不可销售标识的合规样品，需独立核算库存及发放台账，避免被当成未开票销售。',
              it: 'Spese promozionali tipiche: compensi medici (soggetti a Ritenuta 20% cod. F24 1040), vitto/alloggio (deducibili al 75%), auto aziendali ISF (deducibilità 70% se in fringe benefit o 20% altrimenti; IVA detraibile al 40%). I campioni gratuiti vanno tracciati separatamente.',
            },
          },
          {
            heading: {
              zh: '三、意大利药企专属税费：AIFA 5% 研发与独立信息基金',
              it: '3. Il contributo obbligatorio AIFA del 5% sulle spese promozionali',
            },
            lawTag: 'Art. 48 c. 17 D.L. 269/2003 (L. 326/2003)',
            body: {
              zh: '意大利药监局 AIFA 要求所有持有 AIC 上市许可的药企，每年对其在意大利境内发生的**合格医药推广支出（Spese promozionali，扣除直接人工与特定非推广行政开支后，包含会议、广告、样品、赞助及特定宣传物料，具体明细口径需每年经 AIFA 平台申报）**，额外缴纳 **5%** 的专项基金（Fondo AIFA 5%）。账务上建议每季度按合格推广费用台账预提计入 B.14（其他营业支出）与 B.4/D.14 应付款，次年 4 月 30 日前完成线上申报与缴款。',
              it: 'Ogni azienda farmaceutica versa annualmente ad AIFA (entro il 30 aprile sull’anno precedente) un contributo pari al 5% delle spese promozionali sostenute per congressi, materiale informativo, campioni e attività verso operatori sanitari (al netto del costo del personale ISF secondo i criteri AIFA). Contabilizzato in B.14.',
            },
          },
        ],
        redFlag: {
          zh: '医药代表餐费与大会请客红线：学术会议期间超过“合理限额与学术相关性”的豪华餐饮娱乐，在税局眼里属于不可扣除的招待费，在医药行业合规（D.Lgs. 231/2001 & Farmindustria 准则）下更可能触犯行贿医护人员红线！SAP 中必须用独立科目/内部订单号严格隔离“学术会议成本”与“一般餐费招待”。',
          it: 'Red Flag 231 & Farmindustria: spese di ospitalità sproporzionate o prive di contenuto scientifico non solo sono indeducibili fiscalmente, ma violano il Codice Deontologico Farmindustria e il Modello 231.',
        },
        phrases: [
          {
            situationZh: '核对医学会议讲者发票及 20% 个税代扣款申报',
            situationIt: 'Controllo fattura medico relatore e ritenuta 20%',
            phraseIt: 'Gentile Dottore, la fattura del relatore prevede la ritenuta d’acconto del 20% (cod. tributo 1040). Conferma che l’abbiamo già inserita nel calendario F24 del 16 del mese successivo al pagamento?',
            meaningZh: '会计师您好，该讲者发票含 20% 预扣个税（税码 1040），请确认已排入付款次月 16 日的 F24 缴款计划？',
          },
        ],
        quizzes: [
          {
            id: 'q-m2-l4-1',
            prompt: {
              zh: '公司为 10 名 ISF 医药代表配置了长期租赁车辆，并全部在工资单中合法体现员工个人使用福利（Fringe Benefit）。请问这笔车队租金在意大利企业所得税（IRES）和增值税（IVA）的常规抵扣上限是多少？',
              it: 'Auto in fringe benefit ai dipendenti ISF: quali sono i limiti ordinari di deducibilità IRES e detraibilità IVA?',
            },
            options: [
              { zh: 'IRES 100% 扣除，IVA 100% 抵扣', it: '100% IRES e 100% IVA' },
              { zh: 'IRES 70% 可税前扣除（否则非福利车仅 20%），IVA 常规抵扣 40%', it: '70% deducibilità IRES (vs 20% ordinaria) e 40% detraibilità IVA' },
              { zh: 'IRES 完全不可扣除，IVA 抵扣 10%', it: 'Indeducibile ai fini IRES' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！根据 art. 164 TUIR 与 art. 19-bis1 DPR 633，员工混合使用（Fringe benefit）车辆享受 70% IRES 税前扣除（若无福利配置仅 20% 且有车型上限），IVA 通常限制在 40% 可抵扣，不可抵扣的 60% IVA 进项税计入当期成本（B.7/B.8）一同做纳税评估。',
              it: 'Corretto! Per le auto concesse in uso promiscuo ai dipendenti (fringe benefit per la maggior parte del periodo d’imposta), la deducibilità IRES sale dal 20% al 70%, mentre la detrazione IVA rimane al 40% (salvo addebito specifico con IVA al dipendente secondo le regole vigenti).',
            },
          },
        ],
        suggestedQuestions: [
          'SAP 中 ISF 配车产生的“60% 不可抵扣进项税（IVA indetraibile）”在税码和过账上怎么自动计入成本？',
          'AIFA 5% 推广费用基数到底包含哪些费用科目，员工工资、配车租赁需要算进去吗？',
        ],
      },
    ],
  },
  {
    id: 'm3',
    code: 'M3',
    badge: '战略转型核心 · DPC → Retail & Payback',
    title: {
      zh: 'DPC 转零售战略的财务测算、Payback 切换与返利合规',
      it: 'Transizione DPC → Retail: Economia di Canale, Payback e Confini Fiscale/Legali',
    },
    subtitle: {
      zh: '量化评估从公立医院招标（DD/DPC）转向医保药房零售（Convenzionata）对毛利、回款 DSO、IVA 现金流和 Payback 的结构性影响。',
      it: 'Analisi finanziaria dello spostamento da DPC a Farmacia Convenzionata: prezzi netti, IVA cash flow, Payback ospedaliero vs 1,83% e premi commerciali.',
    },
    lessons: [
      {
        id: 'm3-l1',
        code: '3.1',
        durationMin: 15,
        title: {
          zh: 'DPC 转零售的单位经济模型、DSO 与 IVA 现金流反转',
          it: 'Modello Economico DPC vs Retail: Margini Netti, DSO e Inversione del Cash Flow IVA',
        },
        summary: {
          zh: '为什么管理层全力推 DPC 转零售？财务负责人需要用“净出厂价 - 渠道折扣 - Payback - 资金占用成本 - IVA 留抵释压”模型算清总账。',
          it: 'Perché spingere da DPC a Retail: confronto completo su ricavi netti, riduzione Payback ospedaliero, tempi d’incasso e recupero immediato dell’IVA a debito.',
        },
        sapFocusTag: 'Channel Mix · ASP Bridge · Working Capital · IVA Turnaround',
        sections: [
          {
            heading: {
              zh: '一、DPC 与 Retail 医保零售的核心财务对比（依诺肝素单品模型）',
              it: '1. Confronto strutturale tra canale DPC/DD e Classe A Convenzionata',
            },
            body: {
              zh: '在依诺肝素赛道（面临赛诺菲原研、Rovi 及 Italfarmaco 生物类似药竞争），大区 DPC 集采往往通过激烈低价竞标获胜：名义或实际招标净价低，且还要背负沉重的医院端 **Payback acquisti diretti**（近年往往占医院实际净销售额的 8%–16%+ 甚至更高浮动比例！），外加 ASL 漫长的 90–150 天回款账期与 Split Payment 导致的 10% 销项税零现金流入。\n反观**药房医保零售（Classe A Convenzionata）**：虽然要向批发商和药店让渡法定分销分成与商业折扣，且需承担 1.83% 零售端 Payback，但药企的最终净出厂留存单价通常远高于 DPC 中标价，回款账期缩短至 45–60 天，并且**向民营批发商开票全额收回 10% IVA 现金**，可直接冲抵公司积压的 22% 费用进项留抵税（Credito IVA）！',
              it: 'Nel canale DD/DPC i prezzi di gara sono compressi, i DSO delle ASL superano spesso 90-120 giorni, lo Split Payment blocca l’incasso IVA e grava il Payback ospedaliero ad alta incidenza. Nel canale Retail Convenzionato il prezzo ex-factory netto è generalmente superiore, il Payback scende all’1,83% fisso, i DSO si riducono e si incassa l’IVA 10% dai grossisti, compensando il credito IVA strutturale.',
            },
          },
          {
            heading: {
              zh: '二、用利润表与营运资金双视角向总部汇报转零售成果',
              it: '2. Come presentare a Shenzhen l’impatto del mix DPC -> Retail',
            },
            body: {
              zh: '转零售期间，会计账面可能出现一个“表面假象”：批发商要求更高比例的票后返利或学术推广费用，导致销售费用率（B.7）上升。财务负责人必须在月报中剥离“单盒净收入（Net ASP = 总出厂收入 - 商业折扣 - 返利 - Payback - Assinde 预提）”与“现金转化周期（DSO + IVA 回收加速）”，才能向深圳总部证明转零售不是增费降利，而是实质抬高了单盒贡献毛利与经营性现金流！建议打开本平台的【场景联动与测算】→【DPC 转零售测算器】亲自拖动比例验证。',
              it: 'Nel report direzionale a Shenzhen è fondamentale mostrare il Net ASP per confezione al netto di sconti, premi, Assinde e Payback, abbinato al rilascio di Capitale Circolante (riduzione DSO e assorbimento del credito IVA).',
            },
          },
        ],
        redFlag: {
          zh: '转零售常见假动作陷阱：部分销售团队为了快速刷高向批发商的“Sell-In（出货收入）”，向 Grossisti 压货并附带隐性“滞销可全额退货”承诺。在 OIC 34 与 IFRS 15 下，若缺乏真实零售 Sell-Out 动销支撑，年底压货部分不仅必须全额计提退货负债，且会在明年形成高额 Assinde 过期退货亏损！',
          it: 'Rischio Channel Stuffing: spingere le vendite ai grossisti (Sell-in) senza corrispondente assorbimento delle farmacie (Sell-out) crea un rigonfiamento temporaneo dei ricavi A.1 seguito da onerosi resi scaduti Assinde e rettifiche OIC 34.',
        },
        phrases: [
          {
            situationZh: '向中国总部解释为什么 DPC 转零售能够改善意大利子公司现金流',
            situationIt: 'Nota finanziaria per HQ sugli effetti di cassa del passaggio a Retail',
            phraseIt: 'Lo spostamento di mix dal canale DPC al Retail Convenzionato riduce l’esposizione al Payback ospedaliero e allo Split Payment, migliorando sia il margine netto unitario che l’incasso diretto dell’IVA al 10%.',
            meaningZh: '渠道从 DPC 向医保药房零售切换，显著降低了医院端 Payback 与 Split Payment 资金锁定，同时提升了单盒净毛利与 10% IVA 现金回笼。',
          },
        ],
        quizzes: [
          {
            id: 'q-m3-l1-1',
            prompt: {
              zh: '某月依诺肝素总销量不变，但 DPC 占比从 70% 降至 40%，医保药房零售（Convenzionata）升至 60%。下列哪项财务指标变化最不符合正常规律（需要排查错误）？',
              it: 'Mix spostato dal 70% DPC al 60% Retail a parità di unità. Quale andamento segnala una probabile anomalia contabile?',
            },
            options: [
              { zh: '应收账款整体回款天数（DSO）缩短，现金流改善', it: 'Riduzione del DSO medio e miglioramento della cassa' },
              { zh: '公司期末 Credito IVA 留抵税新增增速明显放缓', it: 'Rallentamento dell’accumulo del credito IVA' },
              { zh: '医院端 Payback 计提金额继续随总销售额大幅同步暴涨，而零售端 1.83% Payback 却为零', it: 'Payback ospedaliero in forte aumento proporzionale ai ricavi totali e Payback 1,83% pari a zero' },
            ],
            correctIndex: 2,
            explanation: {
              zh: '正确！DPC 占比下降后，适用医院端 Payback 的收入基数应下降，而零售端 Convenzionata 则必须开始计提 1.83% 的零售 Payback。若模型未按渠道拆分，必然出现严重计提错位！',
              it: 'Esatto! Spostando i volumi sul Retail deve diminuire la base di calcolo del Payback ospedaliero e attivarsi l’accantonamento per il Payback Convenzionata 1,83%.',
            },
          },
        ],
        suggestedQuestions: [
          '在 DPC 转零售过渡期，如何同时管理大区集采（避免缺货违约罚款）与商业药房的供货分配？',
          'SAP 中应当建立怎样的客户主数据分类（Customer Account Group / Sales District）来自动区分 DD、DPC、Convenzionata 和私立医院？',
        ],
      },
      {
        id: 'm3-l2',
        code: '3.2',
        durationMin: 16,
        title: {
          zh: '意大利医药最特殊合规雷区：两套 Payback 机制的计提、税务与诉讼',
          it: 'I Due Payback Farmaceutici: Acquisti Diretti (Ospedali) vs 1,83% Convenzionata',
        },
        summary: {
          zh: '彻底理清困扰所有在意外资药企 CFO 的难题：医院端超支分摊 Payback 与零售端 1.83% Payback 在 OIC、IFRS、IRES/IRAP 扣除与 IVA 退回上的完整闭环。',
          it: 'Come stimare, contabilizzare (A.1 vs B.4), dedurre fiscalmente e recuperare l’IVA (art. 26 DPR 633) per entrambi i meccanismi di Payback AIFA.',
        },
        sapFocusTag: 'AIFA Payback · OIC 34 vs 31 · Art. 26 IVA · TAR Lazio',
        sections: [
          {
            heading: {
              zh: '一、机制一：医院端采购超支分摊（Payback Spesa Acquisti Diretti）',
              it: '1. Payback Acquisti Diretti (Canale DD / DPC ospedaliero)',
            },
            lawTag: 'L. 145/2018 / AIFA Determina Ripiano',
            body: {
              zh: '意大利国家每年设定公立医院直接采购药品总预算天花板（Tetto spesa acquisti diretti，按国家卫生基金比例设定），一旦全国公立医院采购超支，超支部分的 **50%** 由所有涉及公立医院供货的药企按各自市场份额与超支贡献比例向各大区国库强制退还。核心难点在于“时间极度滞后且充满争议”：2026 年的销量，AIFA 往往到 2027 年甚至更晚才下发最终核算清单，且行业协会与多家药企常向拉齐奥大区行政法院（TAR Lazio）提起诉讼。\n**入账铁律**：不能等 AIFA 下单才记账！在 OIC（OIC 31/34）与 IFRS（Z1）下，**每个月度结账都必须根据上年度 AIFA 公开比例 + 今年全国医疗采购超支预期，按月为 DD/DPC 收入预提 Payback 负债**，直接冲减 A.1 营业收入（若包含极不确定且已成历史年度行政诉讼补差的风险，部分审计师会接受争议超额部分放 B.12 风险准备金，但常规年度按收入可变对价冲减 A.1 为最佳实务）。',
              it: 'Il ripiano dello sfondamento del tetto per acquisti diretti (50% a carico delle aziende) viene determinato da AIFA con forte ritardo ed è spesso oggetto di ricorsi al TAR Lazio. Contabilmente (OIC 34 / OIC 31 / IFRS 15) va accantonato mensilmente per competenza su base stimata a rettifica dei ricavi A.1.',
            },
          },
          {
            heading: {
              zh: '二、机制二：药房医保零售端 Payback 1.83%（Convenzionata）',
              it: '2. Payback 1,83% sulla Spesa Farmaceutica Convenzionata',
            },
            lawTag: 'Art. 11 c. 6 D.L. 78/2010',
            body: {
              zh: '只要药品通过零售医保药房报销（Classe A Convenzionata），药企必须依据 AIFA 定期公示文件，按不含税药房医保零售基数对应的法定公式缴纳 **1.83%** 的常规 Payback（向各大区分别汇款）。其确定性极高、公式明确、极少重大诉讼波动，在 SAP 中可直接按每笔 Convenzionata 销售订单触发条件类型或月末一次性按渠道销售额准确计提，冲减 A.1 并贷记应付/预提负债。',
              it: 'Sulle vendite nel canale Convenzionato grava il payback ordinario pari all’1,83% sul prezzo al pubblico ex-IVA (ripartito per singola Regione). È un onere altamente prevedibile: si rileva mensilmente in diretta riduzione dei ricavi A.1.',
            },
          },
          {
            heading: {
              zh: '三、税务闭环（IRES / IRAP 与 IVA 第 26 条追回）',
              it: '3. Deducibilità fiscale IRES/IRAP e recupero dell’IVA (art. 26 DPR 633)',
            },
            lawTag: 'Art. 1 c. 394-401 L. 205/2017 · Art. 26 DPR 633',
            body: {
              zh: '① **所得税（IRES / IRAP）**：若在月末将未确定的估算金额作为纯粹“风险准备金（B.12/B.4）”入账，税局一般要求在**实际支付年份**或确定性金额法定落定年份才允许税前扣除（即账面预提先做 IRES 纳税调增并确认递延所得税资产 DTA，实际支付给大区当年再做纳税调减！）；而如果性质属于可精准算定的法定价格强制回扣（如明确口径的 1.83% 确定额），需结合当年商业会计师与法律条文确认权责扣除时点。\n② **增值税（IVA 追回权）**：向大区支付 Payback 时，法律将支付视同含 10% IVA 的事后价款让渡。公司**有权在完成向大区缴款后的法定窗口期内，依据 art. 26 c. 2/5 DPR 633 开具内部调整单或行权扣回其中包含的 10% IVA（10/110 倒算）**！这是许多新任财务负责人最容易白白漏掉的真金白银现金返还！',
              it: 'Fiscale: gli accantonamenti per rischi Payback stimati (non certi e determinabili) sono tipicamente indeducibili nell’anno di stima (generano DTA OIC 25) e deducibili al versamento / consolidamento giuridico. Fondamentale: al momento del pagamento alle Regioni, l’azienda può detrarre la quota IVA scorporata (10/110) ai sensi dell’art. 1 c. 394 L. 205/2017 e art. 26 DPR 633.',
            },
          },
        ],
        redFlag: {
          zh: '实务失血高发点：Payback 汇给 20 个意大利大区时，大区不会给你发增值税发票！如果你忘记根据缴款回执与 AIFA 决定书行权做 IVA Scorporo 进项调增（Detrazione IVA Payback），这部分原本可退回的 10% 增值税将永久沉没成本化！',
          it: 'Perdita di cassa frequente: al pagamento del Payback alle Regioni, se l’ufficio fiscale dimentica di annotare la variazione IVA in detrazione nei registri IVA entro il termine della dichiarazione annuale, si perde per sempre il recupero del 10% di IVA!',
        },
        phrases: [
          {
            situationZh: '向外部税务顾问确认 Payback 缴纳当期的 10% IVA 倒扣与递延税转回',
            situationIt: 'Recupero IVA ex art. 26 su versamenti Payback e rigiro DTA',
            phraseIt: 'Abbiamo completato i bonifici del Payback alle Regioni come da determina AIFA. Confermate che procederemo allo scorporo dell’IVA 10% in detrazione nel registro acquisti di questo mese e al conseguente utilizzo del fondo / rigiro delle imposte anticipate?',
            meaningZh: '我们已按 AIFA 决定向各大区完成 Payback 付款。请确认本月将在进项税登记簿中做 10% IVA 扣回，并同步冲转前期计提的预计负债及递延所得税资产？',
          },
        ],
        quizzes: [
          {
            id: 'q-m3-l2-1',
            prompt: {
              zh: '假设公司本年度就医院端 Payback 向各大区实际支付了 €110,000（依诺肝素适用 10% 药品税率）。若此前已全额预提且未做过 IVA 扣回，实际支付完成时依法最多可追回多少进项 IVA？',
              it: 'Pagato Payback alle Regioni per €110.000 lordi (aliquota medicinale 10%). Quanta IVA è recuperabile tramite variazione in detrazione?',
            },
            options: [
              { zh: '€0，因为付给大区政府属于行政罚款性质，不能抵扣 IVA', it: '€0, nessuna IVA detraibile' },
              { zh: '€10,000（按 110,000 × 10 / 110 价税分离倒算）', it: '€10.000 (scorporo 10/110 da €110.000)' },
              { zh: '€22,000（按意大利标准税率 22% 扣回）', it: '€22.000 al 22%' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！依法支付的药品 Payback 视同含原药品税率（10%）的价格让渡，按价税分离公式 €110,000 ÷ 1.10 × 10% = €10,000，可在缴款后于进项增值税登记簿中扣除！',
              it: 'Esatto! Il versamento si considera comprensivo dell’IVA propria del medicinale (10%): scorporando 10/110 si recuperano €10.000 di IVA.',
            },
          },
        ],
        suggestedQuestions: [
          '如果我们和同业一样就某年度医院端 Payback 金额向 TAR Lazio 提起行政诉讼并暂缓部分缴款或签发和解协议，0L 和 Z1 账务如何处理和披露？',
          'SAP 中怎样配置两个独立的 Condition Type 分别预提 DD/DPC Payback 和 Convenzionata 1.83%？',
        ],
      },
      {
        id: 'm3-l3',
        code: '3.3',
        durationMin: 13,
        title: {
          zh: '渠道返利（Premi）vs 商业服务费（Listing/Data Fee）的财税与合规边界',
          it: 'Confini tra Sconti/Premi (10% o esclusi) e Prestazioni di Servizi Promozionali (22%)',
        },
        summary: {
          zh: '零售扩展期，大型连锁药房与批发商常提出收取“陈列费、数据服务费或货架支持费”。剖析三种开票模式的税率差异、收入冲减还是计入费用，以及合规底线。',
          it: 'Come gestire correttamente le richieste di servizi di co-marketing, dati sell-out o listing da grossisti e catene: impatto A.1 vs B.7, IVA 10% vs 22% e rischi 231.',
        },
        sapFocusTag: 'TD04 Nota Credito 10% · Fattura Servizi 22% · OIC 34',
        sections: [
          {
            heading: {
              zh: '一、绝对不能混淆的两种单据：销货返利贷项 vs 供应商服务发票',
              it: '1. Nota di Credito (art. 26) vs Fattura Attiva di Servizi del Cliente',
            },
            lawTag: 'OIC 34 / IFRS 15 / DPR 633',
            body: {
              zh: '在向零售商业化扩张时，与大型批发商/药房集团通常存在两类对价安排：\n1) **销量返利 / 商业折扣（Sconti / Premi su obiettivi di acquisto）**：本质是对依诺肝素单价的事后减让。正确做法是由药企自己开具贷项凭证（Nota di Credito TD04），若协议明确挂钩含税药品降价则适用 **10% IVA**（或纯无条件目标奖金适用 art. 2 c.3 lett. a DPR 633 不征 IVA 口径，须按合同文字严谨定性！），账务上**冲减 A.1 收入**。\n2) **真实商业推广/数据服务（Servizi di logistica / Dati Sell-Out / Visibilità）**：由批发商向药企开具一般服务发票（Fattura passive），**适用 22% 标准 IVA 税率**，账务计入 B.7 服务费。注意：按 OIC 34 与 IFRS 15，**只有当你能证明对方提供了独立、可辨认、且公允价值可衡量的真实服务**（如真实的全渠道脱敏 Sell-out 数据报表或物流增值服务）时，才可入 B.7 费用；如果只是变相按采购额比例给回扣，准则要求无论形式如何均**强制冲减 A.1 收入**，且 22% 的服务发票将极大加剧医药企业 10% vs 22% 的留抵税倒挂！',
              it: 'Se il grossista emette fattura per servizi al 22%, occorre dimostrare un servizio distinto e a valore di mercato (es. reportistica sell-out); in assenza di prestazione autonoma, OIC 34 e IFRS 15 impongono la riclassifica a riduzione dei ricavi A.1, mentre il Fisco può contestare l’indebita applicazione del 22% o l’inerenza.',
            },
          },
        ],
        redFlag: {
          zh: '千万级审计与税务警示：意大利税警（Guardia di Finanza）对药企向药房或批发商支付的高额“咨询/市场费”极为敏感！每一笔计入 B.7 的批发商服务费发票，必须配套完整“合同 + 服务交付证据链（如数据文件截图/会议照片/工作验收单）”，严禁没有任何交付物的虚高“市场服务费”。',
          it: 'Allerta GdF & 231: ogni fattura passiva da clienti/grossisti per servizi promozionali richiede contratto scritto e prova documentale dell’effettiva esecuzione (deliverables), pena contestazioni di operazioni soggettivamente/oggettivamente inesistenti o sconti dissimulati.',
        },
        phrases: [
          {
            situationZh: '向商务部解释为何不能把纯采购返利让客户开成 22% 咨询服务费发票',
            situationIt: 'Nota interna al Commerciale su premi vs fatture servizi 22%',
            phraseIt: 'Se non esiste un servizio autonomo documentabile (es. report dati o logistica dedicata), il premio legato ai volumi va regolato tramite nostra Nota di Credito a rettifica dei ricavi A.1, evitando fatture passive al 22% che aggravano il credito IVA ed espongono a rischi fiscali.',
            meaningZh: '如果没有可验证的独立服务交付，纯按销量核算的奖励应由我方开具贷项凭证冲减收入，切勿让客户开具 22% 服务发票以免加剧留抵税并引发税务合规风险。',
          },
        ],
        quizzes: [
          {
            id: 'q-m3-l3-1',
            prompt: {
              zh: '一家连锁药店客户要求按进货额的 3% 给予折扣支持，并提议“由他们开一张 22% 的商业宣传费发票给我们抵账”。站在财经与合规视角，最优决策是什么？',
              it: 'Catena farmacie chiede sconto 3% sui volumi proponendo di emettere fattura di servizi pubblicitari al 22%. Qual è la scelta corretta?',
            },
            options: [
              { zh: '接受，因为 22% 进项税反正可以抵扣', it: 'Accettare senza problemi' },
              { zh: '拒绝以虚构宣传费开票；如无真实独立推广交付物，应签返利协议并由我方在达成后开具 TD04 贷项凭证（或直接在开票时体现商业折扣）', it: 'Rifiutare la fattura di servizi fittizi; documentare uno sconto commerciale in fattura o nota di credito TD04 a riduzione A.1' },
              { zh: '用个人现金或无票报销方式直接补偿', it: 'Compensare fuori fattura' },
            ],
            correctIndex: 1,
            explanation: {
              zh: '正确！虚构宣传费不仅违反税务真实性原则（Operazioni inesistenti / 变相折扣）和 OIC 34 收入确认规定，还会多产生 22% 进项留抵。规范做法是在合同中约定商业折扣或年终返利并通过 TD04 规范结算。',
              it: 'Esatto! Fatturare sconti sul venduto come prestazioni di servizi inesistenti crea rischi fiscali (GdF), distorce i ricavi A.1 ex OIC 34 e peggiora il credito IVA.',
            },
          },
        ],
        suggestedQuestions: [
          '如果批发现货返利合同约定用“免费赠送一批依诺肝素（Sconto merce in natura）”代替现金返利，增值税和 OIC 账务怎么处理？',
          '“Premi su obiettivi”在意大利税法上什么时候可以开不征 IVA（art. 2 c. 3 lett. a DPR 633）的借贷方对账单，什么时候必须按 art. 26 带 10% IVA？',
        ],
      },
    ],
  },
];
