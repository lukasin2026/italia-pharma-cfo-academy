# Accademia CFO Italia · 意大利医药财经负责人双语实战平台

面向中资医药企业意大利商业化子公司（以单品依诺肝素制剂为核心业务）财经负责人的中意双语交互式学习与合规工作台。

## 核心覆盖模块
- **六大引导式实战课程（19 节精讲 + 情景自测 + 意语沟通话术卡）**：
  1. 意大利 OIC 会计底盘、Bilancio CEE（art. 2424 / 2425）与 SAP 平行分类账（`0L` 本地 OIC vs `Z1` 集团 IFRS）
  2. 依诺肝素全链路业务循环：跨境关联采购（进口报关 vs 欧盟 TD18）、公立招标 DD/DPC（NSO/FatturaPA/Split Payment）、药房医保零售（Grossisti/返利/Assinde）、私立医院与 ISF 学术推广
  3. **DPC 转零售**渠道战略的毛利、DSO、IVA 现金流与 Payback（医院端 vs 零售 1.83%）切换
  4. 意大利核心税种（IVA 留抵退税/TR、IRES 24%、IRAP、WHT 770）与转移定价（TNMM + Marca Temporale）
  5. D-2 至 D+5 月结十大重点科目、六大异动定量诊断法与 **2027 年 SAP `0L` vs 外部事务所双轨并行对账**
  6. 意大利法定审计（art. 2477 c.c. / ISA Italia）、SAP DRC 本地化合规与 D.Lgs. 231/2001 / EFPIA 医药红线
- **交互式实战工具**：
  - **业务分录 → SP/CE 法定报表实时联动高亮器**（10 大典型医药业务场景）
  - **DPC → 零售经济模型与现金流测算器**
  - **`0L (OIC)` vs `税法 (TUIR/IVA)` vs `Z1 (IFRS)` 三栏差异矩阵**
  - **意大利医药财税日历 & 月结异动侦探案例**
  - **常驻上下文感知 Gemini 互动导师**（支持浏览器端直连 API Key、可选 Google Apps Script 代理与云同步、免 Key 一键打包上下文跳转 `gemini.google.com`）

## 本地开发
```bash
npm install
npm run dev
```

## 安全与隐私说明
- 本仓库所有教学案例与金额均为脱敏虚构示例，不含任何真实公司敏感数据或硬编码密钥。
- Gemini API Key 仅存储在您个人浏览器的 `localStorage` 中（或由您自行部署在 Google Apps Script 脚本属性中）。在欧盟/意大利使用 Google AI Studio 免费额度时，请勿输入任何公司真实商业敏感或受保护的个人数据。
