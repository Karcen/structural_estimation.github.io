/* Humanized prose. Technical strings remain unchanged. */
(function () {
  "use strict";
  var changes=[
  [
    "01",
    [
      "secs",
      0,
      "bl",
      1,
      1,
      "zh"
    ],
    "这份文件只包含需求曲线上一个点，不包含斜率。它也没说：更高的票款会不会用来改善服务？潜在人群会不会变？效用要如何换算成钱？这些遗漏不是技术细节——每一个都会改变问题本身。记 $e^0$ 为被观测环境、$e^1$ 为拟议环境；在这个狭窄练习中票价变化，而服务质量、选择集与目标人群不变。若 $Y(e)=1$ 表示环境 $e$ 下选择公交，则客流目标为",
    "这份文件只包含需求曲线上的一个点，不包含斜率。它也没有说明，更高的票款是否会用于改善服务、潜在人群是否会改变，以及效用如何换算成货币。这些信息的缺失会改变政策问题本身。记 $e^0$ 为被观测环境、$e^1$ 为拟议环境；在这个狭窄练习中，只有票价变化，服务质量、选择集与目标人群均保持不变。若 $Y(e)=1$ 表示环境 $e$ 下选择公交，则客流目标为"
  ],
  [
    "01",
    [
      "secs",
      0,
      "bl",
      1,
      1,
      "en"
    ],
    "The file contains one point on a demand curve, not its slope. Nor does it say whether higher receipts would finance better service, whether the population would change, or how utility converts into money. Those omissions are not technical debris — each changes the question. Let $e^0$ be the observed environment and $e^1$ the proposed one; here only the fare changes. If $Y(e)=1$ denotes transit use in environment $e$, the ridership target is",
    "The file contains one point on a demand curve, not its slope. It also leaves open whether higher receipts would finance better service, whether the population would change, and how utility converts into money. Each omission changes the policy question. Let $e^0$ be the observed environment and $e^1$ the proposed one; here only the fare changes. If $Y(e)=1$ denotes transit use in environment $e$, the ridership target is"
  ],
  [
    "01",
    [
      "secs",
      0,
      "bl",
      3,
      1,
      "zh"
    ],
    "若把市场规模归一化为一位潜在乘客，预期票款收入为 $R(e)=p(e)\\Prb(Y(e)=1)$。注意：**票款不是利润**——练习里没有成本方程。福利是第三个目标，需要额外的效用结构，包括把效用换算为货币的尺度。",
    "若把市场规模归一化为一位潜在乘客，预期票款收入为 $R(e)=p(e)\\Prb(Y(e)=1)$。练习没有成本方程，因此这里的票款收入不是利润。福利是第三个目标，需要额外的效用结构，包括把效用换算为货币的尺度。"
  ],
  [
    "01",
    [
      "secs",
      0,
      "bl",
      3,
      1,
      "en"
    ],
    "Normalizing market size to one potential rider, expected receipts are $R(e)=p(e)\\Prb(Y(e)=1)$. Receipts are not profit — the exercise contains no cost equation. Welfare is a third target and needs additional utility structure, including a money scale.",
    "Normalizing market size to one potential rider, expected receipts are $R(e)=p(e)\\Prb(Y(e)=1)$. The exercise contains no cost equation, so receipts are not profit. Welfare is a third target and needs additional utility structure, including a money scale."
  ],
  [
    "01",
    [
      "secs",
      0,
      "bl",
      4,
      1,
      "zh"
    ],
    "即便这个“剥到只剩骨架”的比较里也暗含时间维度的选择：下个月改票价，可以合理地假设住宅位置不变；永久性的票价规则则可能改变车辆保有、居住地与机构提供的服务。同一个价格放进这两个环境，并不是同一个政策实验。",
    "这一比较还需要确定时间范围：下个月改票价，可以合理地假设住宅位置不变；永久性的票价规则则可能改变车辆保有、居住地与机构提供的服务。同一个价格放进这两个环境，并不是同一个政策实验。"
  ],
  [
    "01",
    [
      "secs",
      0,
      "bl",
      4,
      1,
      "en"
    ],
    "Even this stripped-down comparison contains a choice about time: a fare change next month can plausibly hold residential location fixed, while a permanent fare rule may change car ownership, home location, and the services supplied. The same price in those two environments is not the same policy experiment.",
    "The time horizon matters in this comparison: a fare change next month can plausibly hold residential location fixed, while a permanent fare rule may change car ownership, home location, and the services supplied. The same price in those two environments is not the same policy experiment."
  ],
  [
    "01",
    [
      "secs",
      3,
      "bl",
      2,
      2,
      "zh"
    ],
    "动笔做正式估计之前，把“模型卡”填完：主体 / 备选方案 / 时机 / 信息 / 目标函数 / 潜在变量 / 行为规则 / 观测规则 / 政策切入点 / 目标。空着的一行，往往就是数据生成过程中缺失的一块。",
    "正式估计之前，先把模型卡填写完整：主体、备选方案、时机、信息、目标函数、潜在变量、行为规则、观测规则、政策切入点与目标。未填写的项目往往说明数据生成过程缺少相应环节。"
  ],
  [
    "01",
    [
      "secs",
      3,
      "bl",
      2,
      2,
      "en"
    ],
    "Before formal estimation, complete a model card: agent · alternatives · timing · information · objective · latent variables · behavior rule · observation rule · policy entry point · target. An empty row usually signals a missing piece of the data-generating process.",
    "Before formal estimation, complete a model card covering the agent, alternatives, timing, information, objective, latent variables, behavior rule, observation rule, policy entry point, and target. An empty row usually signals a missing piece of the data-generating process."
  ],
  [
    "01",
    [
      "secs",
      4,
      "bl",
      2,
      1,
      "zh"
    ],
    "**参数识别可能强于政策问题所需。** 记 $\\tau(\\theta,e^1)$ 为结构 $\\theta$ 在拟议环境 $e^1$ 中蕴涵的目标。目标的识别集是 $\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}$：若所有观测等价结构给出同一个 $\\tau$，该目标被点识别。这是总体陈述——要与样本信息、数值行为分开。软件吐出的唯一数字，对下面三类问题一个也回答不了：总体非识别、样本信息有限、数值不稳定。",
    "**参数识别可能强于政策问题所需。** 记 $\\tau(\\theta,e^1)$ 为结构 $\\theta$ 在拟议环境 $e^1$ 中蕴涵的目标。目标的识别集是 $\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}$：若所有观测等价结构给出同一个 $\\tau$，该目标被点识别。这是总体陈述，需要与样本信息和数值行为区分开来。软件返回一个唯一数字，并不能解决总体非识别、样本信息有限或数值不稳定的问题。"
  ],
  [
    "01",
    [
      "secs",
      4,
      "bl",
      2,
      1,
      "en"
    ],
    "Parameter identification can be stronger than the question requires. For a target $\\tau(\\theta,e^1)$, the target identified set is $\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}$; the target is point identified when every equivalent structure gives the same $\\tau$. This is a population statement, distinct from sample information and numerical behavior. A unique number returned by software answers none of: population nonidentification, limited sample information, or numerical instability.",
    "Parameter identification can be stronger than the question requires. For a target $\\tau(\\theta,e^1)$, the target identified set is $\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}$; the target is point identified when every equivalent structure gives the same $\\tau$. This is a population statement, distinct from sample information and numerical behavior. A unique number returned by software does not resolve population nonidentification, limited sample information, or numerical instability."
  ],
  [
    "01",
    [
      "secs",
      6,
      "bl",
      2,
      1,
      "zh"
    ],
    "目标也可以收窄。若决策者只需要 $p^0$ 附近小幅调价的响应，一个可信的局部设计也许就够了。当目标还要求未观测的政策、福利、行动变化或设计无法直接提供的内生响应时，结构模型才变得有用。**选择因而依附于 estimand。**",
    "目标也可以收窄。若决策者只需要 $p^0$ 附近小幅调价的响应，一个可信的局部设计也许就够了。当目标还要求未观测的政策、福利、行动变化或设计无法直接提供的内生响应时，结构模型才变得有用。选择取决于 estimand。"
  ],
  [
    "01",
    [
      "secs",
      6,
      "bl",
      2,
      1,
      "en"
    ],
    "The target can also be narrowed. A policymaker may need only the local response near $p^0$, where a credible design may suffice. Structure earns its keep when the target also demands unobserved policies, welfare, altered actions, or endogenous responses. The choice is tied to the estimand.",
    "The target can also be narrowed. A policymaker may need only the local response near $p^0$, where a credible design may suffice. A structural model is useful when the target also demands unobserved policies, welfare, altered actions, or endogenous responses. The choice is tied to the estimand."
  ],
  [
    "01",
    [
      "secs",
      8,
      "bl",
      18,
      2,
      1,
      3
    ],
    "省略常数只是位置归一化，说明其余常数相对替代 0 解释；模拟器给三个备选都设了正价格，替代 0 并不是零价外部选项。这样写会把模拟设计没有的制度内容强加给它。",
    "省略常数只是位置归一化，说明其余常数相对替代 0 解释；模拟器给三个备选都设了正价格，替代 0 并不是零价外部选项。零价外部选项的说法加入了模拟设计中不存在的制度特征。"
  ],
  [
    "01",
    [
      "secs",
      8,
      "bl",
      18,
      2,
      1,
      4
    ],
    "Omitting the constant is only location normalization; it makes the other constants relative to alternative 0. The simulator gives all three alternatives positive prices, so alternative 0 is not a zero-price outside option. Writing it as one manufactures institutional content the design does not contain.",
    "Omitting the constant is only location normalization; it makes the other constants relative to alternative 0. The simulator gives all three alternatives positive prices, so alternative 0 is not a zero-price outside option. Describing it as a zero-price outside option adds an institutional feature that the design does not contain."
  ],
  [
    "02",
    [
      "lead",
      0,
      1,
      "en"
    ],
    "By 1975 BART was no longer an alternative on a planning map. An MNL model estimated on pre-BART (1972) choices and evaluated at 1975 travel times and costs predicted a 6.4% BART share; the observed share was 6.2% — read alone, a clean success. The same table also shows a 21.3% predicted transit share against 18.4% observed, with misplaced cross-mode movement, especially for walk-access alternatives. McFadden pointed to IIA and to incomplete accounts of heterogeneous tastes for walking. One fitted model can forecast one aggregate closely and still misunderstand who switches to what.",
    "By 1975 BART was operating. An MNL model estimated on pre-BART (1972) choices and evaluated at 1975 travel times and costs predicted a 6.4% BART share; the observed share was 6.2%. The same table reported a 21.3% predicted transit share against 18.4% observed, with errors in cross-mode movement, especially for walk-access alternatives. McFadden identified IIA and incomplete accounts of heterogeneous tastes for walking as possible sources. The close BART share forecast therefore coexisted with errors in predicting who would switch between modes."
  ],
  [
    "02",
    [
      "lead",
      0,
      1,
      "zh"
    ],
    "到 1975 年，BART 已不再是一张规划图上的备选方案。用 1972 年数据估计的多项 Logit（MNL）模型，代入 1975 年通勤者面对的时间与成本后，预测 BART 份额 6.4%，观测份额 6.2%——单独看，是一次干净的命中。同一张表里的第二个比较却没那么好：模型预测公共交通整体份额 21.3%，观测为 18.4%；跨方式替代的分配也有偏，尤其涉及步行可达的备选方案。McFadden 指出两个可能来源：IIA 限制，以及对步行口味异质性刻画不全。**同一个拟合模型，可以一个总量预测得很准，同时在“谁转向了谁”上理解错误。**",
    "到 1975 年，BART 已经运营。用 1972 年数据估计的多项 Logit（MNL）模型，代入 1975 年通勤者面对的时间与成本后，预测 BART 份额为 6.4%，观测份额为 6.2%。同一张表对公共交通整体份额的预测为 21.3%，观测为 18.4%；跨方式替代的分配也有偏差，尤其涉及步行可达的备选方案。McFadden 指出两个可能来源：IIA 限制，以及对步行口味异质性的刻画不全。BART 份额预测接近观测值，同时转向其他方式的人群仍可能被预测错。"
  ],
  [
    "02",
    [
      "lead",
      1,
      2,
      "en"
    ],
    "The numerical project in this chapter uses a simulated sample ($N=20{,}000$, seed 20260831) with three neutral alternatives and person-level variation in price and match quality: a laboratory for the probability formula, the likelihood, the optimizer, and the counterfactual — not a reconstruction of the BART study.",
    "The numerical project uses a simulated sample ($N=20{,}000$, seed 20260831) with three neutral alternatives and person-level variation in price and match quality. It checks the implementation of the probability formula, likelihood, optimizer, and counterfactual in a controlled design. These simulated records are separate from the BART study."
  ],
  [
    "02",
    [
      "lead",
      1,
      2,
      "zh"
    ],
    "本章的数值练习用模拟样本当实验室（$N=20{,}000$，seed 20260831）：三个中性标签备选、每人有价格与匹配质量的变异。它要检验概率公式、似然、优化器与反事实的实现——**不是对 BART 研究的重建**。",
    "本章数值练习采用模拟样本（$N=20{,}000$，seed 20260831）：三个备选使用中性标签，每个人的价格与匹配质量都有变异。练习在这个可控设计中检查概率公式、似然、优化器与反事实的实现，使用的模拟记录与 BART 研究的数据分开。"
  ],
  [
    "02",
    [
      "secs",
      1,
      "bl",
      4,
      2,
      "en"
    ],
    "Why obsess over the shock distribution? Because it determines substitution: independent shocks $\\Rightarrow$ the odds between any two alternatives ignore all others (IIA). That is not a technical footnote; it is the model’s substantive claim about which alternatives are close substitutes.",
    "The shock distribution determines substitution. Under the independent extreme-value specification, the odds between any two alternatives are independent of all other alternatives (IIA). This restriction governs how closely alternatives substitute for one another."
  ],
  [
    "02",
    [
      "secs",
      1,
      "bl",
      4,
      2,
      "zh"
    ],
    "为什么要执着于“哪种分布”？因为它决定替代结构：冲击跨备选独立 $\\Rightarrow$ 任何两个备选之间的优势比不受第三方影响（IIA）。这不是可以事后忽略的技术细节，而是模型对“谁与谁相近”的实质性主张。",
    "冲击分布决定替代结构。在独立极值冲击的设定下，任意两个备选之间的优势比不受其他备选影响（IIA）。这一限制规定了不同备选之间的替代关系。"
  ],
  [
    "02",
    [
      "secs",
      3,
      "bl",
      1,
      2,
      "en"
    ],
    "A single termination flag is an incomplete report. Optimize from several starts; check derivatives independently; keep starts, endpoints, objectives, score residuals, and messages. Under simulated data, parameter recovery — comparing estimates with the known truth — exposes sign, indexing, omitted-alternative, or denominator errors. It cannot validate MNL for an observed market.",
    "A numerical report records several starts, endpoints, objective values, score residuals, and termination messages, with an independent derivative check. Simulated data also permit parameter recovery: comparing estimates with the known truth can expose sign, indexing, omitted-alternative, or denominator errors. These checks establish how the implementation behaves under the simulated design; assessing MNL in an observed market requires evidence from that market."
  ],
  [
    "02",
    [
      "secs",
      3,
      "bl",
      1,
      2,
      "zh"
    ],
    "单靠一个终止标志是不够的数值报告。同一目标要从多个起点优化；导数要用中心差分独立核对；报告的记录应保留起点、终点、目标值、得分残差与终止消息。模拟数据还能做“参数恢复”检查——把估计与已知真值比较，可暴露符号、索引、漏掉的备选或分母错误。它不能验证 MNL 对某个观测市场成立。",
    "数值报告应保留多个起点、终点、目标值、得分残差与终止消息，并独立核对导数。模拟数据还允许参数恢复检查：把估计与已知真值比较，可以发现符号、索引、漏掉的备选或分母错误。这些检查说明代码在模拟设计下的运行情况；要评估 MNL 是否适用于某个观测市场，还需要该市场的证据。"
  ],
  [
    "02",
    [
      "secs",
      4,
      "bl",
      4,
      3,
      "note",
      "en"
    ],
    "Browser-side illustration using the textbook’s simulated coefficients — it reproduces the model’s shape, not the book’s tables.",
    "Browser-side illustration using the textbook’s simulated coefficients. It displays the model’s response shapes; the book’s tables use their separately recorded sample calculations."
  ],
  [
    "02",
    [
      "secs",
      4,
      "bl",
      4,
      3,
      "note",
      "zh"
    ],
    "浏览器端演示（用教材模拟设计系数），复现模型形状而非书内表格数值。",
    "浏览器端演示使用教材的模拟设计系数，展示模型响应的形状；书内表格的数值来自单独记录的样本计算。"
  ],
  [
    "02",
    [
      "secs",
      6,
      "bl",
      4,
      2,
      "en"
    ],
    "A recurring theme: **behavioral prediction uses relative utility; welfare needs an identified, policy-invariant mapping from utility to money.** Without a money coefficient (or with income effects) the log-sum formula must be revised.",
    "Behavioral prediction uses relative utility. Money-metric welfare also requires an identified, policy-invariant mapping from utility to money. The log-sum formula must be revised if the money coefficient is absent or income effects enter the model."
  ],
  [
    "02",
    [
      "secs",
      6,
      "bl",
      4,
      2,
      "zh"
    ],
    "这里有一个会反复出现的主题：**行为预测用的是相对效用；福利需要一条把效用换成钱的、被识别且政策不变的映射。** 没有货币系数（或它随收入变化）时，log-sum 公式需要修订。",
    "行为预测使用相对效用。货币度量的福利还需要一条已被识别、且在政策变化下保持不变的效用到货币的映射。缺少货币系数，或模型包含收入效应时，log-sum 公式需要修订。"
  ],
  [
    "02",
    [
      "secs",
      7,
      "bl",
      1,
      2,
      "en"
    ],
    "The intervals do not cover correlated shocks, endogenous prices, an incorrect choice set, changing service quality, or a supply response — model and policy-scope questions, not bootstrap replications of the same maintained specification. Deleting the fourteen warnings without diagnosis selects the sample by numerical convenience; retaining them unchecked leaves the numerical question open.",
    "The intervals describe sampling uncertainty under the maintained model and policy scope. Correlated shocks, endogenous prices, an incorrect choice set, changing service quality, and a supply response require separate investigation. The fourteen warnings also require diagnosis: deleting them selects the bootstrap sample by numerical convenience, while keeping them without checks leaves the numerical issue unresolved."
  ],
  [
    "02",
    [
      "secs",
      7,
      "bl",
      1,
      2,
      "zh"
    ],
    "这些区间**不覆盖**：相关效用冲击、内生价格、错误的选择集、变化中的服务质量或供给响应。那些是模型与政策范围问题，不是对同一维持设定的 bootstrap 复制能回答的。删除 14 个“警告”复制而不诊断，等于按数值方便选择 bootstrap 样本；不检查就保留，则让同一个数值问题悬而未决。",
    "这些区间描述既定模型与政策范围下的抽样不确定性。相关效用冲击、内生价格、错误的选择集、变化中的服务质量以及供给响应，需要另行研究。14 个“警告”复制也需要诊断：直接删除会按数值方便选择 bootstrap 样本，不检查就保留则会留下未解决的数值问题。"
  ],
  [
    "02",
    [
      "tail",
      0,
      2,
      "en"
    ],
    "· Independent Type-I EV shocks turn utility comparisons into logit probabilities; normalization removes location and scale. · Choices form a likelihood and score; estimation minimizes negative log likelihood; numerical reports need multistart, derivative checks, residuals. · Share fit is mechanically guaranteed by the score equations — a weak assessment; IIA is the substantive claim about substitution. · Counterfactuals and welfare inherit every maintained assumption: IIA, quasilinearity, stable money coefficient, fixed choice set, no supply response.",
    "Independent Type-I EV shocks yield logit probabilities, while normalization fixes location and scale. Choices then enter the likelihood and score, and estimation minimizes the negative log likelihood. Several starts, derivative checks, and residuals support the numerical report. Because alternative constants make share balance part of the score equations, share fit provides only a weak assessment; IIA supplies the substantive restriction on substitution. Counterfactuals and welfare retain IIA, quasilinearity, a stable money coefficient, a fixed choice set, and no supply response."
  ],
  [
    "02",
    [
      "tail",
      0,
      2,
      "zh"
    ],
    "· 独立 Type I 极值冲击把效用比较变成 logit 概率；归一化移除位置与尺度。\n· 选择构成似然与得分；估计器最小化负对数似然；数值报告需要多起点、导数核对与残差。\n· 份额拟合被得分方程“机械保证”，是弱评估结果；IIA 才是关于替代的实质性主张。\n· 反事实与福利继承了 IIA、准线性、稳定货币系数、固定选择集与无供给响应的全部维持假设。",
    "独立 Type I 极值冲击给出 logit 概率，归一化固定位置与尺度。选择进入似然与得分，估计器最小化负对数似然；数值报告由多个起点、导数核对与残差支持。备选常数使份额平衡成为得分方程的一部分，因此份额拟合只是较弱的评估，IIA 才给出关于替代的实质性限制。反事实与福利计算继续维持 IIA、准线性、稳定的货币系数、固定的选择集和无供给响应。"
  ],
  [
    "02",
    [
      "tail",
      1,
      1,
      "en"
    ],
    "Chapter 3 returns to the 1975 comparisons and asks a population question no optimizer can settle: which variation and which restrictions identified this answer? Identification comes first; the estimator can wait.",
    "Chapter 3 returns to the 1975 comparisons to examine which variation and restrictions identify the answer at the population level. Estimation requires that identification argument before the optimizer is run."
  ],
  [
    "02",
    [
      "tail",
      1,
      1,
      "zh"
    ],
    "下一章（第 3 章）回到“1975 年两个比较”并问一个优化器无法回答的总体问题：是哪条变异与哪些限制识别了这个答案？识别先于估计。",
    "第 3 章回到 1975 年的两个比较，考察哪些变异与限制在总体层面识别了答案。运行优化器之前，估计需要先有这套识别论证。"
  ],
  [
    "03",
    [
      "lead",
      0,
      1,
      "zh"
    ],
    "到 1975 年，湾区快速交通（BART）已经从一项被提议的备选方案，变成一个被观测到的选择。",
    "到 1975 年，湾区快速交通（BART）已从规划中的备选方案变成可观测的选择。"
  ],
  [
    "03",
    [
      "secs",
      0,
      "bl",
      1,
      1,
      "en"
    ],
    "Population data can do exactly one thing: locate the observational-equivalence class containing the DGP. They cannot choose within it. A different assumption means a different set — adding a restriction shrinks $\\Theta_I$, but smaller is not evidence of credibility; it records the identifying force of that premise.",
    "Population data locate the observational-equivalence class containing the DGP. They cannot choose within it. Changing an assumption changes the set. Adding a restriction shrinks $\\Theta_I$, but smaller is not evidence of credibility; it records the identifying force of that premise."
  ],
  [
    "03",
    [
      "secs",
      0,
      "bl",
      1,
      1,
      "zh"
    ],
    "总体数据能做且只能做一件事：把数据生成结构所在的**观察等价类**定位出来。它无法在该类内部二选一。换一个假设就换一个集合——加一条限制 $A_1$ 会使 $\\Theta_I$ 缩小，但“更小”不是“更可信”的证据，它只记录这条前提的识别力量。",
    "总体数据定位的是包含数据生成结构的**观察等价类**。它无法在该类内部二选一。改变假设会改变集合。加一条限制 $A_1$ 会使 $\\Theta_I$ 缩小，但“更小”不是“更可信”的证据，它只记录这条前提的识别力量。"
  ],
  [
    "03",
    [
      "secs",
      0,
      "bl",
      2,
      1,
      "en"
    ],
    "Point identification is local or global. Local rules out equivalent values near $\\theta_0$; global rules them out over all of $\\Theta$. Symmetry or nonlinearity can create distant equivalent solutions — that is why the distinction matters.",
    "Point identification is local or global. Local rules out equivalent values near $\\theta_0$; global rules them out over all of $\\Theta$. Symmetry or nonlinearity can create distant equivalent solutions."
  ],
  [
    "03",
    [
      "secs",
      0,
      "bl",
      2,
      1,
      "zh"
    ],
    "点识别分**局部**与**全局**。局部识别排除 $\\theta_0$ 邻域内的等价值；全局识别排除整个 $\\Theta$ 内的等价值。非线性映射或对称性可能制造“远处的”等价解，这正是两者区分的意义。",
    "点识别分**局部**与**全局**。局部识别排除 $\\theta_0$ 邻域内的等价值；全局识别排除整个 $\\Theta$ 内的等价值。非线性映射或对称性可能产生远处的等价解。"
  ],
  [
    "03",
    [
      "secs",
      6,
      "bl",
      4,
      2,
      "en"
    ],
    "Identification comes first; the sample estimator can wait. When identifying variation is absent, a precise coefficient can still emerge from a normalization, functional form, or narrow bound — its precision has a name.",
    "Identification comes before estimation. When identifying variation is absent, a precise coefficient can still emerge from a normalization, functional form, or narrow bound."
  ],
  [
    "03",
    [
      "secs",
      6,
      "bl",
      4,
      2,
      "zh"
    ],
    "识别先于估计：样本估计器可以等。若识别所需的变异缺失，一个精确的系数仍可能来自归一化、函数形式或参数边界——它的“精确”是有名字的原因。",
    "识别先于估计。若识别所需的变异缺失，一个精确的系数仍可能来自归一化、函数形式或参数边界。"
  ],
  [
    "03",
    [
      "tail",
      0,
      2,
      "en"
    ],
    "The next chapter takes a specified model and asks which parts of the observed record should enter its likelihood, moments, or simulation criterion — three ways for a model to listen to data.",
    "The next chapter takes a specified model and asks which parts of the observed record should enter its likelihood, moments, or simulation criterion."
  ],
  [
    "03",
    [
      "tail",
      0,
      2,
      "zh"
    ],
    "下一章接受一个**已指定**的模型，并问：观测记录中的哪些部分应当进入它的似然、矩条件或模拟准则？MLE、GMM、SMM 是三种“听数据”的方式。",
    "下一章接受一个**已指定**的模型，并问：观测记录中的哪些部分应当进入它的似然、矩条件或模拟准则？MLE、GMM、SMM 是三种估计方法。"
  ],
  [
    "04",
    [
      "sub",
      "en"
    ],
    "MLE scores the model’s induced distribution, GMM uses moments the researcher trusts, SMM approximates them by simulation — one behavioral model, three ways of listening.",
    "MLE scores the model’s induced distribution, GMM uses moments the researcher trusts, SMM approximates them by simulation. These are three estimation methods for the same behavioral model."
  ],
  [
    "04",
    [
      "sub",
      "zh"
    ],
    "MLE 用模型诱导的分布打分，GMM 用研究者信任的矩，SMM 在矩不可得时用模拟近似——同一个行为模型，三种听数据的方式。",
    "MLE 用模型诱导的分布打分，GMM 用研究者信任的矩，SMM 在矩不可得时用模拟近似。这是同一个行为模型的三种估计方法。"
  ],
  [
    "04",
    [
      "secs",
      6,
      "bl",
      2,
      2,
      "en"
    ],
    "Once the criterion is chosen, another gap appears: the mathematical estimator is not yet the number returned by code — integration, tolerances, derivatives, stopping rules decide it. That gap is Chapter 5.",
    "After the criterion is chosen, the mathematical estimator is not yet the number returned by code; integration, tolerances, derivatives, and stopping rules determine it. Chapter 5 examines this gap."
  ],
  [
    "04",
    [
      "secs",
      6,
      "bl",
      2,
      2,
      "zh"
    ],
    "一旦准则选定，另一个区分出现：数学估计量 $\\widehat\\theta_N$ 还不是代码返回的数——积分、容差、导数与停止规则决定那个数。第五章处理的就是这条缝隙。",
    "选定准则后，数学估计量 $\\widehat\\theta_N$ 还不是代码返回的数；积分、容差、导数与停止规则决定这个数。第五章讨论两者之间的差异。"
  ],
  [
    "05",
    [
      "sub",
      "en"
    ],
    "Of the 199 bootstrap replications in Ch.2, fourteen returned warnings yet all passed the pre-specified numerical acceptance rule. Down which chain did that single number travel?",
    "Of the 199 bootstrap replications in Ch.2, fourteen returned warnings yet all passed the pre-specified numerical acceptance rule. This chapter traces the computational chain behind the reported number."
  ],
  [
    "05",
    [
      "sub",
      "zh"
    ],
    "第 2 章的 199 次 bootstrap 里，14 次返回了警告，但全部通过预设的数值验收规则。一个“数字”是从哪条链上走下来的？",
    "第 2 章的 199 次 bootstrap 里，14 次返回了警告，但全部通过预设的数值验收规则。本章追踪这些数字的计算过程。"
  ],
  [
    "05",
    [
      "lead",
      2,
      1,
      "en"
    ],
    "A policy report can compress a forecast, such as the 1975 BART comparison, into a few percentages. A modern structural estimate reaches those endpoints through probability evaluation, differentiation, optimization, resampling, and another policy calculation. What gets recorded is not only the endpoint: the whole trail, together with sampling randomness, simulation randomness, and deterministic approximation error, makes up the uncertainty record.",
    "A policy report can compress a forecast, such as the 1975 BART comparison, into a few percentages. A modern structural estimate reaches those endpoints through probability evaluation, differentiation, optimization, resampling, and another policy calculation. The uncertainty record includes the endpoint, the whole computational trail, sampling randomness, simulation randomness, and deterministic approximation error."
  ],
  [
    "05",
    [
      "lead",
      2,
      1,
      "zh"
    ],
    "一份政策报告可以把一个预测压缩成几个百分比——1975 年的 BART 对比就是如此。一个现代结构估计则要走过概率求值、微分、优化、重抽样，再做一次政策计算，才能到达同样的端点。记录下来的不只是那个端点：整条轨迹加上抽样随机性、模拟随机性与确定性近似误差，共同构成不确定性的记录。",
    "一份政策报告可以把一个预测压缩成几个百分比——1975 年的 BART 对比就是如此。一个现代结构估计则要走过概率求值、微分、优化、重抽样，再做一次政策计算，才能到达同样的端点。不确定性记录包括那个端点、整条计算轨迹，以及抽样随机性、模拟随机性与确定性近似误差。"
  ],
  [
    "05",
    [
      "tail",
      2,
      1,
      "en"
    ],
    "Chapter 6 asks the more uncomfortable question: even with a flawless program, is the model adequate for the policy conclusion?",
    "Chapter 6 asks: even with a flawless program, is the model adequate for the policy conclusion?"
  ],
  [
    "05",
    [
      "tail",
      2,
      1,
      "zh"
    ],
    "下一章（第 6 章）问一个更不舒服的问题：即使程序完全可靠，模型是否足以支撑这个政策结论？",
    "下一章（第 6 章）讨论以下问题：即使程序完全可靠，模型是否足以支撑这个政策结论？"
  ],
  [
    "06",
    [
      "lead",
      1,
      2,
      "en"
    ],
    "A good fit buys entry, but the policy conclusion rests on other objects: own-price elasticities, cross-mode substitution, and a money scale tied to a stable choice set. The Ch.2 MNL simulation turns this tension into a controlled experiment.",
    "Policy conclusions also depend on own-price elasticities, cross-mode substitution, and a money scale tied to a stable choice set. The Ch.2 MNL simulation turns this tension into a controlled experiment."
  ],
  [
    "06",
    [
      "lead",
      1,
      2,
      "zh"
    ],
    "“拟合良好”几乎是入门的通行证，但政策结论依赖的是*别的*对象：自身价格弹性、跨模式替代、以及带稳定选择集的货币尺度。第 2 章的 MNL 模拟把这条张力做成可控的实验。",
    "政策结论还依赖其他对象：自身价格弹性、跨模式替代、以及带稳定选择集的货币尺度。第 2 章的 MNL 模拟把这条张力做成可控的实验。"
  ],
  [
    "06",
    [
      "secs",
      0,
      "bl",
      3,
      2,
      "en"
    ],
    "The real question is what evidence reaches this second object if, and how the remaining uncertainty enters a counterfactual. The historical BART claims come only from the cited record; every repository number is labeled simulated and is not empirical validation of BART demand.",
    "The question is what evidence assesses the substitution structure and how the remaining uncertainty enters a counterfactual. The historical BART claims come only from the cited record; every repository number is labeled simulated and is not empirical validation of BART demand."
  ],
  [
    "06",
    [
      "secs",
      0,
      "bl",
      3,
      2,
      "zh"
    ],
    "那么真正的问题是什么证据能触碰到第二个对象——替代结构，以及剩下来的不确定性如何进入一条反事实。历史 BART 的说法仅仅来自被引用的记录；本书仓库里的每一个数字都标注为模拟值，不应认作对 BART 需求的实证校验。",
    "要问的是哪些证据能够评估替代结构，以及剩余不确定性如何进入反事实。历史 BART 的说法仅仅来自被引用的记录；本书仓库里的每一个数字都标注为模拟值，不应认作对 BART 需求的实证校验。"
  ],
  [
    "06",
    [
      "tail",
      2,
      1,
      "en"
    ],
    "The chapter resolves to a bottom line: a structural counterfactual changes an environment and solves the model again; policy invariance states which objects may travel, closure determines how behavior, prices, service, budgets, and other endogenous outcomes move together, and behavioral prediction does not identify money-metric welfare without additional structure. For BART the sourced forecast comparison identifies a useful tension rather than a complete validation; for the repository exercise the record is simulated and the counterfactual remains price-only.",
    "A structural counterfactual changes an environment and solves the model again; policy invariance states which objects may travel, closure determines how behavior, prices, service, budgets, and other endogenous outcomes move together, and behavioral prediction does not identify money-metric welfare without additional structure. For BART the sourced forecast comparison identifies a useful tension rather than a complete validation; for the repository exercise the record is simulated and the counterfactual remains price-only."
  ],
  [
    "06",
    [
      "tail",
      2,
      1,
      "zh"
    ],
    "本章汇成一条底线：结构反事实改变的是一个环境并重解模型；**政策不变性**说明哪些对象可以带进那个环境，**收拢**决定行为、价格、服务、预算等内生结局如何一起移动，而行为预测本身若没有额外结构并不给出货币度量的福利。对 BART，被引用的预测对比识别出一处有用的紧张而非完整的验证结论；对仓库练习，数字是模拟的、反事实仍然是纯价格的。",
    "结构反事实改变的是一个环境并重解模型；**政策不变性**说明哪些对象可以带进那个环境，**收拢**决定行为、价格、服务、预算等内生结局如何一起移动，而行为预测本身若没有额外结构并不给出货币度量的福利。对 BART，被引用的预测对比识别出一处有用的紧张而非完整的验证结论；对仓库练习，数字是模拟的、反事实仍然是纯价格的。"
  ],
  [
    "06",
    [
      "tail",
      3,
      1,
      "en"
    ],
    "Next, Chapter 7 returns to the substitution gap these lines keep circling: when demand data are a product table with no buyers and the in-table moves of people are missing, the IIA restriction is the Achilles heel. The random-coefficients (BLP) demand model of Chapter 7 uses moments with observed and unobserved heterogeneity to recover each product's substitution pattern — turning the missing substitution matrix flagged here into an estimable, testable object.",
    "Chapter 7 examines the substitution gap: when demand data are a product table with no buyers and the in-table moves of people are missing, the IIA restriction determines the imposed substitution pattern. The random-coefficients (BLP) demand model of Chapter 7 uses moments with observed and unobserved heterogeneity to recover each product's substitution pattern. The missing substitution matrix discussed here becomes an estimable, testable object."
  ],
  [
    "06",
    [
      "tail",
      3,
      1,
      "zh"
    ],
    "下一步，第 7 章把前面各章反复绕开的“替代缺口”放回台面：当需求数据不过是“没有买家的产品表”、个人在备选间的在档移动缺失时，IIA 那套替代限制就成了要害。第 7 章的随机系数（BLP）需求模型正是用带观测与未观测异质性的条件来逐一恢复各产品之替代——它把本章标示出的缺失替代矩阵变成可被估计、可被检验的对象。",
    "第 7 章讨论替代结构的缺口：当需求数据不过是“没有买家的产品表”、个人在备选间的在档移动缺失时，IIA 的替代限制决定了模型施加的替代结构。第 7 章的随机系数（BLP）需求模型正是用带观测与未观测异质性的条件来逐一恢复各产品之替代。本章指出的缺失替代矩阵由此成为可估计、可检验的对象。"
  ],
  [
    "07",
    [
      "lead",
      1,
      2,
      "en"
    ],
    "Why the omission matters the moment a price changes: sales tell us how many buyers chose the Mazda 323 at the observed prices, but not how many of those buyers would move to the Sentra — another small car — or leave the new-car market. A demand model supplies those missing movements, and its substitution pattern then enters markups, merger effects, taxes, and product entry.",
    "When a price changes, sales tell us how many buyers chose the Mazda 323 at the observed prices, but not how many of those buyers would move to the Sentra — another small car — or leave the new-car market. A demand model supplies those missing movements, and its substitution pattern then enters markups, merger effects, taxes, and product entry."
  ],
  [
    "07",
    [
      "lead",
      1,
      2,
      "zh"
    ],
    "为什么这个缺失在改价时就要命：销量能告诉我们观测价格下有多少人买了 Mazda 323，却**不能**告诉我们其中有多少人会转向 Sentra（另一辆小车）、又有多少人干脆离开新车市场。需求模型负责补上这些缺失的流动；而它的替代模式随后进入加成、合并效应、税收与产品进入的计算。",
    "改价时，销量能告诉我们观测价格下有多少人买了 Mazda 323，却**不能**告诉我们其中有多少人会转向 Sentra（另一辆小车）、又有多少人干脆离开新车市场。需求模型负责补上这些缺失的流动；而它的替代模式随后进入加成、合并效应、税收与产品进入的计算。"
  ],
  [
    "07",
    [
      "secs",
      6,
      "bl",
      5,
      2,
      "en"
    ],
    "**Diversion is local to the baseline price vector and the maintained demand model.** It is not an intrinsic constant for a pair of products. Treating it as a structural fact to be carried across markets is the most common misreading of that automobile table.",
    "**Diversion is local to the baseline price vector and the maintained demand model.** It is not an intrinsic constant for a pair of products. Treating it as a structural fact to be carried across markets misreads what that automobile table establishes."
  ],
  [
    "07",
    [
      "secs",
      6,
      "bl",
      5,
      2,
      "zh"
    ],
    "**转移比是局部量**：它依赖于基线价格向量与所维护的需求模型，不是产品对之间的固有常数。把它当成“结构性事实”去跨市场套用，是这份汽车表格最容易被误读的地方。",
    "**转移比是局部量**：它依赖于基线价格向量与所维护的需求模型，不是产品对之间的固有常数。把它当成“结构性事实”去跨市场套用，会误读这份汽车表格所能支持的结论。"
  ],
  [
    "08",
    [
      "secs",
      2,
      "bl",
      3,
      2,
      "en"
    ],
    "This identity is useful for testing code because **every object is known**. It says **nothing** about whether timber values are uniform or private. Reading “the identity holds in a teaching model” as “observed auctions satisfy IPV” is the most common overreach in this kind of exercise.",
    "This identity is useful for testing code because **every object is known**. It says **nothing** about whether timber values are uniform or private. Reading “the identity holds in a teaching model” as “observed auctions satisfy IPV” overstates what this exercise establishes."
  ],
  [
    "08",
    [
      "secs",
      2,
      "bl",
      3,
      2,
      "zh"
    ],
    "这个恒等式之所以有用，是因为**每个对象都已知**，所以它非常适合检验代码。但它**对木材价值是否均匀、是否私人，什么也没说**——把“教学模型里的恒等式成立”读成“观测拍卖满足 IPV”，是这类练习最常见的越界。",
    "这个恒等式之所以有用，是因为**每个对象都已知**，所以它非常适合检验代码。但它**对木材价值是否均匀、是否私人，什么也没说**——把“教学模型里的恒等式成立”读成“观测拍卖满足 IPV”，会夸大这类练习所能支持的结论。"
  ],
  [
    "08",
    [
      "secs",
      7,
      "bl",
      2,
      2,
      "en"
    ],
    "Haile, Hong and Shum (2003) use variation in **bidder counts** and pseudo-value distributions to test private-values implications: in **scaled** sales the results generally do **not** reject private values, while in **lump-sum** sales the evidence is **mixed** against that model. That evidence does **not** license an IPV assumption for every timber sale. Athey and Haile (2002) spell out which auction records can distinguish several private- and common-values environments.",
    "Haile, Hong and Shum (2003) use variation in **bidder counts** and pseudo-value distributions to test private-values implications: in **scaled** sales the results generally do **not** reject private values, while in **lump-sum** sales the evidence is **mixed** against that model. That evidence does **not** establish IPV for every timber sale. Athey and Haile (2002) spell out which auction records can distinguish several private- and common-values environments."
  ],
  [
    "08",
    [
      "secs",
      7,
      "bl",
      2,
      2,
      "zh"
    ],
    "Haile–Hong–Shum (2003) 用**投标人数的变异**与伪价值分布去检验私人价值含义：在**按量计价**的拍卖中，结果一般**不拒绝**私人价值；在**一次性总付**中，证据对该模型**好坏参半**。这条证据**不足以**为所有木材拍卖签发 IPV 通行证。Athey–Haile (2002) 完整刻画了哪些拍卖记录能在私人价值与共同价值环境之间做出区分。",
    "Haile–Hong–Shum (2003) 用**投标人数的变异**与伪价值分布去检验私人价值含义：在**按量计价**的拍卖中，结果一般**不拒绝**私人价值；在**一次性总付**中，证据对该模型**好坏参半**。这条证据**不足以**确立所有木材拍卖都满足 IPV。Athey–Haile (2002) 完整刻画了哪些拍卖记录能在私人价值与共同价值环境之间做出区分。"
  ],
  [
    "09",
    [
      "sub",
      "zh"
    ],
    "一块航线牌只记录实际发生的市场结构，不记录每家承运人预期的进入利润，也不记录在同样的需求、成本与机场存在下**另一组承运人**是否也构成纳什均衡。当一项政策同时改变多家企业的进入激励时，这些缺失的结果就开始要命。",
    "一块航线牌只记录实际发生的市场结构，不记录每家承运人预期的进入利润，也不记录在同样的需求、成本与机场存在下**另一组承运人**是否也构成纳什均衡。当一项政策同时改变多家企业的进入激励时，这些缺失的结果就会影响政策预测。"
  ],
  [
    "09",
    [
      "secs",
      0,
      "bl",
      5,
      1,
      "en"
    ],
    "Let $\\mathcal E_\\theta(x,\\varepsilon)$ be the set of PSNE under parameter $\\theta=(\\beta^{\\top},\\Delta,\\gamma^{\\top})^{\\top}$, where $\\gamma$ indexes the joint distribution of payoff shocks. The mapping can return more than one profile, so it is an equilibrium **correspondence** rather than a function — a fact that will decide what we can and cannot claim.",
    "Let $\\mathcal E_\\theta(x,\\varepsilon)$ be the set of PSNE under parameter $\\theta=(\\beta^{\\top},\\Delta,\\gamma^{\\top})^{\\top}$, where $\\gamma$ indexes the joint distribution of payoff shocks. The mapping can return more than one profile, so it is an equilibrium **correspondence** rather than a function; this distinction determines which predictions require a selection rule."
  ],
  [
    "09",
    [
      "secs",
      0,
      "bl",
      5,
      1,
      "zh"
    ],
    "记 $\\mathcal E_\\theta(x,\\varepsilon)$ 为参数 $\\theta=(\\beta^{\\top},\\Delta,\\gamma^{\\top})^{\\top}$ 下的 PSNE 集合，其中 $\\gamma$ 索引支付冲击的联合分布。这个映射取值可以是多个剖面，因此它是**对应（correspondence）**而不是函数——这一点后面会决定我们能说什么、不能说什么。",
    "记 $\\mathcal E_\\theta(x,\\varepsilon)$ 为参数 $\\theta=(\\beta^{\\top},\\Delta,\\gamma^{\\top})^{\\top}$ 下的 PSNE 集合，其中 $\\gamma$ 索引支付冲击的联合分布。这个映射取值可以是多个剖面，因此它是**对应（correspondence）**而不是函数；这一区分决定了哪些预测需要选择规则。"
  ],
  [
    "09",
    [
      "secs",
      10,
      "bl",
      2,
      2,
      "zh"
    ],
    "另一层限制：改变机场存在或承运人网络的政也可能改变那些在短期进入方程里被当作**固定**的协变量。要把视野拉长，就需要一个网络调整模型，而静态博弈不提供这种反应。",
    "另一层限制：改变机场存在或承运人网络的政策也可能改变那些在短期进入方程里被当作**固定**的协变量。要把视野拉长，就需要一个网络调整模型，而静态博弈不提供这种反应。"
  ],
  [
    "10",
    [
      "sub",
      "en"
    ],
    "The ledger records **which action was taken**, not the value attached to the months that followed. The same “replace at high mileage” pattern can come either from “current maintenance has become too expensive” or from “replacement is still costly today, but keeping the engine exposes the operator to an unfavourable sequence of future costs” — the observed action alone does not separate them. Dynamic programming supplies exactly that missing link.",
    "The ledger records **which action was taken**, not the value attached to the months that followed. The same “replace at high mileage” pattern can come either from “current maintenance has become too expensive” or from “replacement is still costly today, but keeping the engine exposes the operator to an unfavorable sequence of future costs” — the observed action alone does not separate them. Dynamic programming connects those future costs to the current action."
  ],
  [
    "10",
    [
      "sub",
      "zh"
    ],
    "台账记录的是**做了哪个动作**，而不是随后那些月份被赋予了多少价值。同一个“高里程就换新”的现象，既可能来自“当期保养已经太贵”，也可能来自“今天换仍然很贵，但不换就把运营者暴露在一串不利的未来成本之下”——只看动作无法区分两者。动态规划补上的，正是这条缺失的链。",
    "台账记录的是**做了哪个动作**，而不是随后那些月份被赋予了多少价值。同一个“高里程就换新”的现象，既可能来自“当期保养已经太贵”，也可能来自“今天换仍然很贵，但不换就把运营者暴露在一串不利的未来成本之下”——只看动作无法区分两者。动态规划把这些未来成本与当前动作联系起来。"
  ],
  [
    "10",
    [
      "secs",
      3,
      "bl",
      3,
      2,
      "zh"
    ],
    "分母 $1-\\beta$ 给停机容差**经济学含义**：同样的残差，在 $\\beta$ 接近 $1$ 时对应宽松得多的价值误差界（例如残差 $10^{-9}$ 在 $\\beta=0.95$ 下端 $2\\times10^{-8}$，在 $\\beta=0.9999$ 下端约 $10^{-5}$）。另外，**求解器收敛与统计精度是两个不同的主张**，前者不能替代后者。",
    "分母 $1-\\beta$ 给停机容差**经济学含义**：同样的残差，在 $\\beta$ 接近 $1$ 时对应宽松得多的价值误差界（例如残差 $10^{-9}$ 在 $\\beta=0.95$ 下为 $2\\times10^{-8}$，在 $\\beta=0.9999$ 下为约 $10^{-5}$）。另外，**求解器收敛与统计精度是两个不同的主张**，前者不能替代后者。"
  ],
  [
    "10",
    [
      "secs",
      7,
      "bl",
      3,
      2,
      "en"
    ],
    "**The discount factor is not identified merely because the model is dynamic.** It may be calibrated, bounded, or identified only with additional restrictions and variation. Treating “the model is dynamic” as a reason why $\\beta$ is identified is the easiest slogan to slip into in this chapter.",
    "**The discount factor is not identified merely because the model is dynamic.** It may be calibrated, bounded, or identified only with additional restrictions and variation. Treating “the model is dynamic” as a reason why $\\beta$ is identified does not justify that identification claim."
  ],
  [
    "10",
    [
      "secs",
      7,
      "bl",
      3,
      2,
      "zh"
    ],
    "**贴现因子不会仅仅因为模型是动态的就自动被识别**。它可能被校准、被界定在一个区间内，或者依靠额外限制与额外变异才能被识别。把“动态模型”当作 $\\beta$ 可识别的理由，是本章最容易犯的一句口头禅。",
    "**贴现因子不会仅仅因为模型是动态的就自动被识别**。它可能被校准、被界定在一个区间内，或者依靠额外限制与额外变异才能被识别。把“动态模型”当作 $\\beta$ 可识别的理由，缺少识别所需的论证。"
  ],
  [
    "11",
    [
      "sub",
      "en"
    ],
    "The archive shows **actions and mileage**. It does not show the operating-cost curve Zurcher perceived, the value he placed on avoiding future failures, or the continuation value of a rebuilt engine. A high-mileage replacement could reflect sharply rising current maintenance cost, or a modest current cost combined with an unfavourable future path. The monthly sequence leaves traces a structural model can use: transitions record how mileage evolves after keep and replace, and the distribution of replacement decisions across states records where the two actions approach indifference.",
    "The archive shows **actions and mileage**. It does not show the operating-cost curve Zurcher perceived, the value he placed on avoiding future failures, or the continuation value of a rebuilt engine. A high-mileage replacement could reflect sharply rising current maintenance cost, or a modest current cost combined with an unfavorable future path. The monthly sequence leaves traces a structural model can use: transitions record how mileage evolves after keep and replace, and the distribution of replacement decisions across states records where the two actions approach indifference."
  ],
  [
    "11",
    [
      "secs",
      2,
      "bl",
      4,
      2,
      "en"
    ],
    "The proposition does **not** identify the shock scale or $\\beta$. It also does **not** promise precise estimation with 60 observed replacements: if the two columns of $A(p)$ are nearly collinear over states the data actually occupy, the population model can be identified while the processed sample supplies little separation. **Reading “identified in the population” as “precisely estimable in this sample” is the most common overreach in this chapter.**",
    "The proposition does **not** identify the shock scale or $\\beta$. It also does **not** promise precise estimation with 60 observed replacements: if the two columns of $A(p)$ are nearly collinear over states the data actually occupy, the population model can be identified while the processed sample supplies little separation. **Reading “identified in the population” as “precisely estimable in this sample” overstates what the identification result establishes.**"
  ],
  [
    "11",
    [
      "secs",
      2,
      "bl",
      4,
      2,
      "zh"
    ],
    "这个命题**不**识别冲击尺度，也**不**识别 $\\beta$。它同样**不**承诺在只有 60 次观测更换时能精确估计：如果 $A(p)$ 的两列在数据实际占据的状态上几乎共线，总体模型可以是识别的，而处理后的样本提供不了多少分离能力。**把“总体可识别”读成“本样本可估准”，是本章最常见的越界。**",
    "这个命题**不**识别冲击尺度，也**不**识别 $\\beta$。它同样**不**承诺在只有 60 次观测更换时能精确估计：如果 $A(p)$ 的两列在数据实际占据的状态上几乎共线，总体模型可以是识别的，而处理后的样本提供不了多少分离能力。**把“总体可识别”读成“本样本可估准”，会夸大识别结果所能支持的结论。**"
  ],
  [
    "11",
    [
      "secs",
      7,
      "bl",
      3,
      2,
      "en"
    ],
    "**Why does the stationary baseline rate differ from the raw sample fraction?** The former averages the **fitted policy** over the model’s **invariant state distribution**, while the latter averages **observed actions** over the **realized sample distribution**. The two numbers answer different questions; treating them as two estimates of the same quantity is a common misreading.",
    "**The stationary baseline rate and the raw sample fraction use different averages.** The former averages the **fitted policy** over the model’s **invariant state distribution**, while the latter averages **observed actions** over the **realized sample distribution**. The two numbers answer different questions; treating them as two estimates of the same quantity is a common misreading."
  ],
  [
    "11",
    [
      "secs",
      7,
      "bl",
      3,
      2,
      "zh"
    ],
    "**为什么平稳基准率与原始样本比例不一样？** 因为前者把**拟合出的策略**在模型的**不变状态分布**上做平均，而后者把**观测动作**在**已实现样本分布**上做平均。两个数字回答不同问题；把它们当成同一个量的两种估计，是常见的误读。",
    "**平稳基准率与原始样本比例使用不同的平均方式。** 前者把**拟合出的策略**在模型的**不变状态分布**上做平均，而后者把**观测动作**在**已实现样本分布**上做平均。两个数字回答不同问题；把它们当成同一个量的两种估计，是常见的误读。"
  ],
  [
    "12",
    [
      "secs",
      6,
      "bl",
      1,
      2,
      "en"
    ],
    "**Bootstrapping only the second step while holding $\\widehat p$ fixed omits the most visible part of the uncertainty** — the uncertainty in the sparse cells. A full bootstrap should repeat the entire sequence: resample decision makers, reconstruct the panel objects, estimate transitions and CCPs, apply all trimming or smoothing rules, estimate $\\theta$, and recompute the target. The resampling unit follows the sampling process: for the bus application the natural clusters are **buses** rather than individual monthly rows, and with only 104 clusters and 60 replacement months, finite-sample behavior deserves direct investigation.",
    "**Bootstrapping only the second step while holding $\\widehat p$ fixed omits first-stage uncertainty** — the uncertainty in the sparse cells. A full bootstrap should repeat the entire sequence: resample decision makers, reconstruct the panel objects, estimate transitions and CCPs, apply all trimming or smoothing rules, estimate $\\theta$, and recompute the target. The resampling unit follows the sampling process: for the bus application the natural clusters are **buses** rather than individual monthly rows, and with only 104 clusters and 60 replacement months, finite-sample behavior deserves direct investigation."
  ],
  [
    "12",
    [
      "secs",
      6,
      "bl",
      1,
      2,
      "zh"
    ],
    "**只 bootstrap 第二步、把 $\\widehat p$ 固定住，会漏掉最显眼的那部分不确定性**——也就是稀疏单元格里的不确定性。完整 bootstrap 应当重复整条链：重抽决策主体、重建面板对象、估计转移与 CCP、施加全部修剪/平滑规则、估计 $\\theta$、再重算目标。重抽样单位要跟随抽样过程：对公交数据而言，自然的聚类是**车辆**，而不是单个月度行；而且在只有 104 个聚类、60 个更换月的情况下，有限样本行为本身也值得直接考察。",
    "**只 bootstrap 第二步、把 $\\widehat p$ 固定住，会漏掉第一步的不确定性**——也就是稀疏单元格里的不确定性。完整 bootstrap 应当重复整条链：重抽决策主体、重建面板对象、估计转移与 CCP、施加全部修剪/平滑规则、估计 $\\theta$、再重算目标。重抽样单位要跟随抽样过程：对公交数据而言，自然的聚类是**车辆**，而不是单个月度行；而且在只有 104 个聚类、60 个更换月的情况下，有限样本行为本身也值得直接考察。"
  ],
  [
    "12",
    [
      "secs",
      8,
      "bl",
      0,
      1,
      2,
      "en"
    ],
    "**两步 CCP** — dynamic restriction: estimate the policy, then evaluate it; main computed object: $(\\widehat p,\\widehat P,V_\\theta^{\\widehat p})$; diagnostic that cannot be skipped: probability support and first-stage sensitivity.",
    "**Two-step CCP** — dynamic restriction: estimate the policy, then evaluate it; main computed object: $(\\widehat p,\\widehat P,V_\\theta^{\\widehat p})$; diagnostic that cannot be skipped: probability support and first-stage sensitivity."
  ],
  [
    "12",
    [
      "secs",
      9,
      "bl",
      1,
      2,
      "en"
    ],
    "**Holding $\\widehat p$ fixed calculates the value of forcing the old behavior under new payoffs, not the effect of the policy on optimal replacement.** This is the most easily confused and most consequential step in the chapter: it looks like a counterfactual but answers a different question.",
    "**Holding $\\widehat p$ fixed calculates the value of forcing the old behavior under new payoffs, not the effect of the policy on optimal replacement.** That calculation answers a different question from the effect on optimal replacement."
  ],
  [
    "12",
    [
      "secs",
      9,
      "bl",
      1,
      2,
      "zh"
    ],
    "**把 $\\widehat p$ 固定住，计算的是“在新支付下强迫旧行为”的价值，而不是政策对最优更换的影响。** 这是本章最容易混淆、后果也最严重的一处：它看起来像反事实，实际上回答的是另一个问题。",
    "**把 $\\widehat p$ 固定住，计算的是“在新支付下强迫旧行为”的价值，而不是政策对最优更换的影响。** 这一计算回答的是另一个问题，不能用来描述政策对最优更换的影响。"
  ],
  [
    "13",
    [
      "secs",
      5,
      "bl",
      0,
      1,
      "en"
    ],
    "Specifying the state variable is **not** a data-preprocessing step that precedes the real modeling work. It is the modeling decision with the most direct consequences for identification, computation, and interpretation. A valid state must **simultaneously** support the within-period payoff and the transition law; the Markov assumption requires that, conditional on $(x_t,a_t)$, the next-period state $x_{t+1}$ is independent of all history $(x_s,a_s)_{s<t}$. **If that conditional independence fails in the data, the specified state is incorrect.**",
    "Specifying the state variable is a modeling decision that directly affects identification, computation, and interpretation. A valid state must **simultaneously** support the within-period payoff and the transition law; the Markov assumption requires that, conditional on $(x_t,a_t)$, the next-period state $x_{t+1}$ is independent of all history $(x_s,a_s)_{s<t}$. **If that conditional independence fails in the data, the specified state is incorrect.**"
  ],
  [
    "13",
    [
      "secs",
      5,
      "bl",
      0,
      1,
      "zh"
    ],
    "指定状态变量**不是**“真正建模工作之前的数据预处理步骤”。它是那个对识别、计算与解释影响最直接的建模决定。有效状态必须**同时**支撑期内支付与转移法则；马尔可夫假设要求条件于 $(x_t,a_t)$，下一期状态 $x_{t+1}$ 与全部历史 $(x_s,a_s)_{s<t}$ 独立。**若这一条件独立在数据中不成立，所指定的状态就是错的。**",
    "状态变量的设定直接影响识别、计算与解释。有效状态必须**同时**支撑期内支付与转移法则；马尔可夫假设要求条件于 $(x_t,a_t)$，下一期状态 $x_{t+1}$ 与全部历史 $(x_s,a_s)_{s<t}$ 独立。**若这一条件独立在数据中不成立，所指定的状态就是错的。**"
  ],
  [
    "13",
    [
      "secs",
      5,
      "bl",
      1,
      1,
      2,
      "en"
    ],
    "**Unobserved heterogeneity** is perhaps the most common form of state misspecification: if agents differ **persistently** in a way the researcher does not observe, and that difference affects both choices and future states, the maintained conditional-independence assumption fails. Standard remedies are finite mixture models, random effects, and correlated random coefficients — each adds a latent discrete or continuous state that must be integrated out of the likelihood, at a computational cost that grows with the richness of the specification.",
    "**Unobserved heterogeneity** can cause state misspecification: if agents differ **persistently** in a way the researcher does not observe, and that difference affects both choices and future states, the maintained conditional-independence assumption fails. Standard remedies are finite mixture models, random effects, and correlated random coefficients — each adds a latent discrete or continuous state that must be integrated out of the likelihood, at a computational cost that grows with the richness of the specification."
  ],
  [
    "13",
    [
      "secs",
      5,
      "bl",
      1,
      1,
      2,
      "zh"
    ],
    "**未观测异质性**大概是最常见的状态误设：若代理人在研究者观察不到的方式上**持续**不同，且这种差异同时影响选择与未来状态，则维持的条件独立假设失效。常见补救是有限混合、随机效应与相关随机系数——每一种都增加一个潜在离散或连续状态，必须在似然中积分掉，计算成本随异质性设定的丰富程度上升。",
    "**未观测异质性**可能造成状态误设：若代理人在研究者观察不到的方式上**持续**不同，且这种差异同时影响选择与未来状态，则维持的条件独立假设失效。常见补救是有限混合、随机效应与相关随机系数——每一种都增加一个潜在离散或连续状态，必须在似然中积分掉，计算成本随异质性设定的丰富程度上升。"
  ],
  [
    "13",
    [
      "secs",
      8,
      "bl",
      1,
      1,
      2,
      "en"
    ],
    "**Policy experiment:** impose a constraint or subsidy on actions and re-solve — for example, require replacement whenever mileage exceeds a threshold, or subsidize replacement at low mileage. The model predicts the behavioral response and the welfare change under the new policy.",
    "**Policy experiment:** impose a constraint or subsidy on actions and re-solve — for example, require replacement whenever mileage exceeds a threshold, or subsidize replacement at low mileage. The model predicts the behavioral response and the welfare change under the new policy."
  ],
  [
    "14",
    [
      "secs",
      0,
      "bl",
      7,
      2,
      "en"
    ],
    "**The normalization is not a detail.** The model is identified only up to the scale of the utility function: Rust normalizes the variance of the Type I extreme-value shock to $\\frac{\\pi^2}{6}$, which fixes the scale; an additive constant applied to both $v(0,\\cdot)$ and $v(1,\\cdot)$ cancels in the log-odds and is **not identified**. Only the difference $v(1,x)-v(0,x)$ matters for choice probabilities.",
    "The model is identified only up to the scale of the utility function: Rust normalizes the variance of the Type I extreme-value shock to $\\frac{\\pi^2}{6}$, which fixes the scale; an additive constant applied to both $v(0,\\cdot)$ and $v(1,\\cdot)$ cancels in the log-odds and is **not identified**. Only the difference $v(1,x)-v(0,x)$ matters for choice probabilities."
  ],
  [
    "14",
    [
      "secs",
      0,
      "bl",
      7,
      2,
      "zh"
    ],
    "**归一化不是细节。** 模型只能识别到效用函数的尺度：Rust 把 I 型极值冲击的方差归一到 $\\frac{\\pi^2}{6}$，从而固定尺度；同时在 $v(0,\\cdot)$ 与 $v(1,\\cdot)$ 上加同一个常数会在对数几率中抵消，因而**不可识别**。对选择概率而言，只有差 $v(1,x)-v(0,x)$ 起作用。",
    "模型只能识别到效用函数的尺度：Rust 把 I 型极值冲击的方差归一到 $\\frac{\\pi^2}{6}$，从而固定尺度；同时在 $v(0,\\cdot)$ 与 $v(1,\\cdot)$ 上加同一个常数会在对数几率中抵消，因而**不可识别**。对选择概率而言，只有差 $v(1,x)-v(0,x)$ 起作用。"
  ],
  [
    "14",
    [
      "secs",
      1,
      "bl",
      0,
      1,
      "en"
    ],
    "The nested fixed-point algorithm earns its name from its structure: an outer optimizer searches over the structural parameters $\\theta=(RC,\\theta_c)$, and at **each** candidate $\\theta$ an inner routine solves for the fixed point $V^*(\\theta)$ before forming the likelihood. The loops are nested because the inner loop runs to completion at every step of the outer loop.",
    "An outer optimizer searches over the structural parameters $\\theta=(RC,\\theta_c)$ and, at **each** candidate $\\theta$, an inner routine solves the fixed point $V^*(\\theta)$ to convergence before forming the likelihood."
  ],
  [
    "14",
    [
      "secs",
      1,
      "bl",
      0,
      1,
      "zh"
    ],
    "嵌套不动点算法的名字来自它的结构：外层优化器在结构参数 $\\theta=(RC,\\theta_c)$ 上搜索，而在**每一个**候选 $\\theta$ 处，内层程序先把不动点 $V^*(\\theta)$ 解出来，再形成似然。两个循环之所以“嵌套”，是因为内层在外的每一步都要跑到收敛。",
    "外层优化器在结构参数 $\\theta=(RC,\\theta_c)$ 上搜索；在**每一个**候选 $\\theta$ 处，内层程序先把不动点 $V^*(\\theta)$ 解到收敛，再形成似然。"
  ],
  [
    "14",
    [
      "secs",
      4,
      "bl",
      0,
      1,
      "en"
    ],
    "The estimated model can compute welfare. The question is not only whether Zurcher’s rule is optimal given his costs, but what happens to his expected lifetime utility when the replacement cost or maintenance cost function changes. That is the counterfactual content of the structural model. Under the Type I extreme-value shock assumption the expected lifetime utility starting from state $x$ is $W(x;\\theta)=V^*(x;\\theta)$, which already includes the expectation over future shocks and state transitions.",
    "Welfare calculations assess whether Zurcher’s rule is optimal given his costs and how his expected lifetime utility changes when the replacement cost or maintenance cost function changes. Under the Type I extreme-value shock assumption the expected lifetime utility starting from state $x$ is $W(x;\\theta)=V^*(x;\\theta)$, which already includes the expectation over future shocks and state transitions."
  ],
  [
    "14",
    [
      "secs",
      4,
      "bl",
      0,
      1,
      "zh"
    ],
    "估计出的模型可以算福利。问题不只是“给定他的成本，Zurcher 的更换规则是否最优”，而是“当更换成本或保养成本函数改变时，他的期望终身效用会怎样变化”。这就是结构模型的反事实内容。在 I 型极值冲击假定下，从状态 $x$ 出发的期望终身效用是 $W(x;\\theta)=V^*(x;\\theta)$，它已经包含了对未来冲击与状态转移的期望。",
    "福利计算考察：给定成本，Zurcher 的更换规则是否最优，以及更换成本或保养成本函数改变时，他的期望终身效用怎样变化。在 I 型极值冲击假定下，从状态 $x$ 出发的期望终身效用是 $W(x;\\theta)=V^*(x;\\theta)$，它已经包含了对未来冲击与状态转移的期望。"
  ],
  [
    "15",
    [
      "lead",
      0,
      1,
      "en"
    ],
    "In the mid-1990s, researchers estimating dynamic discrete-choice models faced a practical wall. The nested fixed-point algorithm required solving a Bellman equation at every step of the outer optimizer. For models with large state spaces or many parameters, this meant thousands of full dynamic programming solves per estimation run. A 200-state model with a 10-dimensional parameter vector could take days on hardware that was then standard.",
    "In the mid-1990s, researchers estimating dynamic discrete-choice models faced high computational costs. The nested fixed-point algorithm required solving a Bellman equation at every step of the outer optimizer. For models with large state spaces or many parameters, this meant thousands of full dynamic programming solves per estimation run. A 200-state model with a 10-dimensional parameter vector could take days on hardware that was then standard."
  ],
  [
    "15",
    [
      "lead",
      0,
      1,
      "zh"
    ],
    "在 1990 年代中期，估计动态离散选择模型的研究者遇到一堵实际的墙：嵌套不动点算法要求在外层优化器的每一步都求解一次贝尔曼方程。对于状态空间大或参数多的模型，这意味着每次估计运行要做上千次完整的动态规划求解；一个含 200 个状态、参数向量为 10 维的模型，在当时的硬件上可能要跑好几天。",
    "在 1990 年代中期，估计动态离散选择模型的计算成本很高：嵌套不动点算法要求在外层优化器的每一步都求解一次贝尔曼方程。对于状态空间大或参数多的模型，这意味着每次估计运行要做上千次完整的动态规划求解；一个含 200 个状态、参数向量为 10 维的模型，在当时的硬件上可能要跑好几天。"
  ],
  [
    "16",
    [
      "secs",
      4,
      "bl",
      5,
      2,
      "en"
    ],
    "Set identification is not an empty conclusion: Manski (1990, 1995) characterized partial identification of regression and selection models under weak assumptions, showing the data still bound the parameter set even when it is not a point; the DDCC task is to extend those bounds to a continuous policy identified jointly with the value functions.",
    "Manski (1990, 1995) characterized partial identification of regression and selection models under weak assumptions, showing the data still bound the parameter set even when it is not a point; the DDCC task is to extend those bounds to a continuous policy identified jointly with the value functions."
  ],
  [
    "16",
    [
      "secs",
      4,
      "bl",
      5,
      2,
      "zh"
    ],
    "集合识别仍有内容：Manski (1990, 1995) 在很弱的假设下刻画了回归模型与选择模型的偏识别（partial identification），说明即使参数不能点识别，数据仍给出识别集；DDCC 要做的正是把这类界推广到与连续政策函数联合识别的情形。",
    "Manski (1990, 1995) 在很弱的假设下刻画了回归模型与选择模型的偏识别（partial identification），说明即使参数不能点识别，数据仍给出识别集；DDCC 要做的正是把这类界推广到与连续政策函数联合识别的情形。"
  ],
  [
    "17",
    [
      "lead",
      1,
      2,
      "en"
    ],
    "This is the central insight of Keane and Wolpin (1997). This chapter develops that model, its solution, its estimation, and the counterfactual experiments it enables; it then applies the same machinery to two **absorbing decisions**: retirement with a consumption floor, and the installation of a residential solar panel.",
    "This chapter develops that model, its solution, its estimation, and the counterfactual experiments it enables; it then applies the same machinery to two **absorbing decisions**: retirement with a consumption floor, and the installation of a residential solar panel."
  ],
  [
    "17",
    [
      "lead",
      1,
      2,
      "zh"
    ],
    "这是 Keane 与 Wolpin (1997) 的中心洞见。本章发展这个模型、它的求解、它的估计，以及它使能的反事实实验；随后把同一套机制用到两个**吸收性决策**上：带消费下限的退休决定，以及住宅屋顶光伏的安装决定。",
    "本章发展这个模型、它的求解、它的估计，以及它使能的反事实实验；随后把同一套机制用到两个**吸收性决策**上：带消费下限的退休决定，以及住宅屋顶光伏的安装决定。"
  ],
  [
    "18",
    [
      "secs",
      8,
      "bl",
      1,
      1,
      "en"
    ],
    "**Exploiting sparsity and symmetry:** when firms are ex ante symmetric (identical payoff functions and transition laws), the **symmetric** equilibrium $p_i=p$ is the natural selection, and exploiting it collapses the state space from $\\Omega^N$ to a summary statistic (e.g., the empirical distribution of $\\omega$ across firms, or the count of firms at each state level). Symmetry of the primitives does not guarantee a symmetric equilibrium, however: symmetric dynamic games can have asymmetric CCP equilibria, so restricting to $p_i=p$ is an equilibrium selection and should be reported as such. If the transition depends only on own action, the integral over $\\mathbf{a}_{-i}$ affects only $\\mathbf{s}'$ not $\\omega'_i$, so the $\\mathbf{s}'$ distribution can be precomputed once per iteration. Updating CCPs for each firm given $\\mathbf{p}^{(k)}$ is **embarrassingly parallel**, providing near-linear speedup in the number of processors when $N$ is large.",
    "**Exploiting sparsity and symmetry:** when firms are ex ante symmetric (identical payoff functions and transition laws), the **symmetric** equilibrium $p_i=p$ is the natural selection, and exploiting it collapses the state space from $\\Omega^N$ to a summary statistic (e.g., the empirical distribution of $\\omega$ across firms, or the count of firms at each state level). Symmetry of the primitives does not guarantee a symmetric equilibrium, however: symmetric dynamic games can have asymmetric CCP equilibria, so restricting to $p_i=p$ is an equilibrium selection and should be reported as such. If the transition depends only on own action, the integral over $\\mathbf{a}_{-i}$ affects only $\\mathbf{s}'$ not $\\omega'_i$, so the $\\mathbf{s}'$ distribution can be precomputed once per iteration. Updating CCPs for each firm given $\\mathbf{p}^{(k)}$ is **parallel**, providing near-linear speedup in the number of processors when $N$ is large."
  ],
  [
    "19",
    [
      "secs",
      4,
      "bl",
      1,
      2,
      "en"
    ],
    "**Standard errors for the three-stage estimator must account for generated regressors:** the $\\hat\\Phi$ and $\\hat\\omega$ used in stages two and three are themselves estimated, and the first stage is nonparametric. The standard approach is a **plant-level block bootstrap** that resamples entire plant histories to preserve the time-series structure — resampling individual plant-years independently would treat dependence as information, the same discipline this book stresses elsewhere.",
    "**Standard errors for the three-stage estimator must account for generated regressors:** the $\\hat\\Phi$ and $\\hat\\omega$ used in stages two and three are themselves estimated, and the first stage is nonparametric. The standard approach is a **plant-level block bootstrap** that resamples entire plant histories to preserve the time-series structure — resampling individual plant-years independently would treat dependence as information."
  ],
  [
    "19",
    [
      "secs",
      4,
      "bl",
      1,
      2,
      "zh"
    ],
    "**三阶段估计量的标准误必须计入\"生成回归元\"**：第二、三阶段的 $\\hat\\Phi$ 与 $\\hat\\omega$ 都是估计出来的，第一阶段又是非参数的。标准做法是**工厂层面的分块 bootstrap**，重抽整条工厂历史以保留时序结构——独立重抽单个厂年会把相依性当成信息（这正是本书在别处反复强调的同一条纪律）。",
    "**三阶段估计量的标准误必须计入\"生成回归元\"**：第二、三阶段的 $\\hat\\Phi$ 与 $\\hat\\omega$ 都是估计出来的，第一阶段又是非参数的。标准做法是**工厂层面的分块 bootstrap**，重抽整条工厂历史以保留时序结构——独立重抽单个厂年会把相依性当成信息。"
  ],
  [
    "20",
    [
      "secs",
      1,
      "bl",
      7,
      1,
      "en"
    ],
    "The **sharp identified set** is therefore the level set $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$ — generically a curve or a point, **not** the interval described by the two inequalities. On $0<\\beta<\\alpha$ the map $\\beta\\mapsto 2r-s^2$ is strictly increasing, so for fixed $\\alpha$ the level set meets the axis in at most one point. In short, the Tamer-style bounds are **valid but not sharp** for this specification: the lower bound is loose by $s^2$ and the upper bound by $a^2$.",
    "The **sharp identified set** is therefore the level set $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$ — generically a curve or a point, **not** the interval described by the two inequalities. On $0<\\beta<\\alpha$ the map $\\beta\\mapsto 2r-s^2$ is strictly increasing, so for fixed $\\alpha$ the level set meets the axis in at most one point. The Tamer-style bounds are **valid but not sharp** for this specification: the lower bound is loose by $s^2$ and the upper bound by $a^2$."
  ],
  [
    "22",
    [
      "secs",
      1,
      "bl",
      52,
      2,
      "en"
    ],
    "**Why this model is still too simple.** This three-equation New Keynesian model abstracts from capital accumulation, government spending, wage rigidity, variable capacity utilization, and many other realistic features. More elaborate DSGE models (Smets-Wouters 2007, Christiano-Eichenbaum-Evans 2005) add these elements to match richer business cycle dynamics. But the estimation logic we develop here applies directly: log-linearize, represent as state-space, construct the Kalman filter likelihood, and sample the posterior. The small-scale model is pedagogically useful because it is fully transparent — Section 11 lists exactly what this simplification costs.",
    "This three-equation New Keynesian model abstracts from capital accumulation, government spending, wage rigidity, variable capacity utilization, and many other realistic features. More elaborate DSGE models (Smets-Wouters 2007, Christiano-Eichenbaum-Evans 2005) add these elements to match richer business cycle dynamics. But the estimation logic we develop here applies directly: log-linearize, represent as state-space, construct the Kalman filter likelihood, and sample the posterior. The small-scale model is pedagogically useful because it is fully transparent — Section 11 lists exactly what this simplification costs."
  ],
  [
    "22",
    [
      "secs",
      1,
      "bl",
      52,
      2,
      "zh"
    ],
    "**这个模型仍然过于简单。** 这个三方程新凯恩斯模型抽象掉了资本积累、政府支出、工资粘性、可变产能利用率以及许多其他现实特征。更精细的 DSGE 模型（Smets-Wouters 2007、Christiano-Eichenbaum-Evans 2005）加入这些要素以匹配更丰富的经济周期动态。但本章发展的估计逻辑**直接适用**：对数线性化、写成状态空间、构造卡尔曼滤波似然、对后验抽样。小规模模型在教学上有用，原因是它**完全透明**。后面第 11 节会逐条列出这种简化的代价。",
    "这个三方程新凯恩斯模型抽象掉了资本积累、政府支出、工资粘性、可变产能利用率以及许多其他现实特征。更精细的 DSGE 模型（Smets-Wouters 2007、Christiano-Eichenbaum-Evans 2005）加入这些要素以匹配更丰富的经济周期动态。但本章发展的估计逻辑**直接适用**：对数线性化、写成状态空间、构造卡尔曼滤波似然、对后验抽样。小规模模型在教学上有用，原因是它**完全透明**。后面第 11 节会逐条列出这种简化的代价。"
  ],
  [
    "23",
    [
      "lead",
      0,
      1,
      "en"
    ],
    "Potential output, expected inflation, firm productivity, a consumers latent type: objects of central interest that have no data column. State-space models infer them through two equations — an observation equation linking data $y_t$ to hidden states $\\alpha_t$, and a transition equation. The Kalman filter (online, or post-hoc via smoothing) extracts the states; the same recursion hands back the likelihood used to estimate parameters. Chapter 20 used this engine for DSGE; here it is the whole framework.",
    "Potential output, expected inflation, firm productivity, a consumer’s latent type: objects of central interest that have no data column. State-space models infer them through two equations — an observation equation linking data $y_t$ to hidden states $\\alpha_t$, and a transition equation. The Kalman filter (online, or post-hoc via smoothing) extracts the states; the same recursion hands back the likelihood used to estimate parameters. Chapter 20 used this engine for DSGE; here it is the whole framework."
  ],
  [
    "25",
    [
      "lead",
      1,
      2,
      "en"
    ],
    "The question is not whether to use gradients but how to obtain them cheaply. This chapter develops differentiable structural estimation: the implicit function theorem, differentiating through fixed points and through the optimizer, automatic differentiation, and what to do when smoothness fails.",
    "This chapter develops differentiable structural estimation: the implicit function theorem, differentiating through fixed points and through the optimizer, automatic differentiation, and what to do when smoothness fails."
  ],
  [
    "25",
    [
      "lead",
      1,
      2,
      "zh"
    ],
    "问题不是“要不要梯度”，而是“如何廉价地得到它”。本章的主角是可微结构估计：隐函数定理、穿过不动点与穿过优化器的微分、自动微分，以及在光滑性失效时如何补救。",
    "本章的主角是可微结构估计：隐函数定理、穿过不动点与穿过优化器的微分、自动微分，以及在光滑性失效时如何补救。"
  ],
  [
    "26",
    [
      "secs",
      1,
      "bl",
      11,
      1,
      "en"
    ],
    "**What not to approximate.** Two common alternatives to approximating $f$ directly are worth noting; each looks convenient but carries a cost.",
    "**Alternative approximation targets.** Two common alternatives to approximating $f$ directly carry different costs."
  ],
  [
    "26",
    [
      "secs",
      6,
      "bl",
      12,
      2,
      1,
      0
    ],
    "它是**内层优化问题的求解器**：在 外 层估计需要很多参数值下的最优策略时，用它算出策略 $a_\\psi(s;\\theta)$，再由模拟与矩计算组成 $f(\\theta)$ 的代理",
    "它是**内层优化问题的求解器**：在外层估计需要很多参数值下的最优策略时，用它算出策略 $a_\\psi(s;\\theta)$，再由模拟与矩计算组成 $f(\\theta)$ 的代理"
  ],
  [
    "27",
    [
      "lead",
      0,
      1,
      "en"
    ],
    "Reproducibility in structural estimation requires more than sharing code. It requires making the **epistemic chain** from data to conclusion visible enough that a reader can verify it. A structural estimate is a claim: given this model, these data, and these maintained assumptions, the parameter value that maximizes the likelihood is $\\hat{\\theta}$ with standard error $\\widehat{se}$. Each link in that chain can fail independently. The data might not be recoverable. The model implementation might contain an error invisible to a reader skimming the paper. The solver tolerances might be loose enough that the reported optimum is not actually an optimum. The random seed for simulation might vary across runs. **A replication package that addresses only the first of these concerns satisfies a filing requirement. A replication package that addresses all of them advances the science.**",
    "Reproducing a structural estimate requires a checkable route from data to conclusion. The claim is that, given this model, these data, and these maintained assumptions, the parameter value that maximizes the likelihood is $\\hat{\\theta}$ with standard error $\\widehat{se}$. Each step can fail independently: data may be unrecoverable; the implementation may contain an error that is hard to detect by reading the paper; loose solver tolerances may leave the reported optimum short of an optimum; and simulation seeds may change between runs. A replication package should document each step so the reader can check how the estimate was obtained."
  ],
  [
    "27",
    [
      "lead",
      0,
      1,
      "zh"
    ],
    "结构估计中的可复现性**不止于共享代码**。它要求把从数据到结论的**认识论链条**（epistemic chain）展示得足够清楚，使读者能够核查它。一个结构估计是一个命题：给定这个模型、这些数据与这些维护假设，使似然最大的参数值是 $\\hat{\\theta}$，标准误为 $\\widehat{se}$。这条链上的每一环都可以**独立地**失败。数据可能无法再取得；模型实现可能含有一个略读论文的读者看不见的错误；求解器容差可能松到使所报告的极优点其实不是极优点；模拟的随机种子可能在不同运行之间变化。**只处理其中第一个问题的复现包满足了一项归档要求；处理了全部这些问题的复现包则推进了科学。**",
    "复现结构估计需要一条可核查的路径，把数据与结论连接起来。估计提出的命题是：给定这个模型、这些数据与这些维护假设，使似然最大的参数值是 $\\hat{\\theta}$，标准误为 $\\widehat{se}$。各步骤都可能独立出错：数据可能无法再取得，模型实现可能含有仅凭阅读论文难以发现的错误，过松的求解器容差可能使报告的最优点并非真正的最优点，模拟种子也可能在运行之间变化。复现包应记录这些步骤，让读者能核查估计值是怎样得到的。"
  ],
  [
    "27",
    [
      "lead",
      1,
      1,
      "en"
    ],
    "This chapter is organized as a practical guide. It moves from the conceptual — what reproducibility means for structural work — through the technical details of project organization, data provenance, code structure, and numerical documentation, and ends with the concrete requirements of journal submission. The goal is not a checklist but a **habit of mind**: building research so that every claim is independently verifiable from the moment the first line of code is written.",
    "Build the records needed for independent verification from the first line of code. This guide begins with what reproducibility requires of structural work, then follows project organization, data provenance, code structure and numerical documentation through to journal submission requirements."
  ],
  [
    "27",
    [
      "lead",
      1,
      1,
      "zh"
    ],
    "本章被组织成一份**实践指南**。它从概念层面——可复现性对结构工作意味着什么——出发，经过项目组织、数据来源、代码结构与数值文档的技术细节，最后落到期刊投稿的具体要求。目标不是一张清单，而是一种**思维习惯**：从写下第一行代码的那一刻起，就把研究建成每一个论断都可被独立核验的样子。",
    "从写下第一行代码起，就建立独立核验研究论断所需的记录。本章先说明结构研究的可复现性要求，再依次讨论项目组织、数据来源、代码结构与数值文档，最后介绍期刊投稿要求。"
  ],
  [
    "27",
    [
      "secs",
      0,
      "bl",
      2,
      1,
      "en"
    ],
    "This framing matters because it locates the problem correctly. Reproducibility is not a post-publication obligation, a journal requirement to be satisfied at the end of a project, or a bureaucratic tax on research. It is an **epistemic standard internal to the practice of structural estimation**. If the data cannot be recovered, the claim $\\hat{\\theta}$ is conditioned on something a reader cannot examine. If the model implementation contains an undocumented approximation, $\\mathcal{M}$ in the equation above is not what the paper says it is. If the solver tolerance is loose, the reported maximum may not be a maximum. **The estimate can be wrong in any of these ways without any deception on the researcher’s part. These are failures of documentation, not of honesty.**",
    "Recoverable data let a reader examine the inputs conditioning the claim $\\hat{\\theta}$. Record approximations explicitly so that $\\mathcal{M}$ in the equation above matches the model described in the paper. Loose solver tolerances can leave the reported maximum short of a maximum. These documentation failures can produce an incorrect estimate without deception on the researcher’s part, so the records should be built as the research proceeds."
  ],
  [
    "27",
    [
      "secs",
      0,
      "bl",
      2,
      1,
      "zh"
    ],
    "这个框架之所以重要，是因为它把问题**定位正确**了。可复现性不是发表后的义务，不是在项目末尾才需要满足的一项期刊要求，也不是对研究征收的官僚税。它是**结构估计实践内在的认识论标准**。如果数据无法再取得，命题 $\\hat{\\theta}$ 就条件于某个读者无法检查的东西。如果模型实现含有未记录的近似，上式中的 $\\mathcal{M}$ 就不是论文所说的那个 $\\mathcal{M}$。如果求解器容差太松，所报告的极大值可能不是一个极大值。**这些错误都可以在没有研究者任何欺骗意图的情况下发生——它们是文档的失败，不是诚实的失败。**",
    "数据可取得，读者才能检查命题 $\\hat{\\theta}$ 所依赖的输入。近似方法需要明确记录，使上式中的 $\\mathcal{M}$ 与论文描述的 $\\mathcal{M}$ 相符。求解器容差过松时，所报告的极大值可能并非真正的极大值。这些文档缺失可能导致错误估计，即使研究者没有欺骗意图。因此，应在研究过程中逐步建立相关记录。"
  ],
  [
    "27",
    [
      "secs",
      3,
      "bl",
      0,
      1,
      "en"
    ],
    "A structural estimation project has a natural decomposition into distinct concerns: obtaining and cleaning data, defining the model, solving the model, estimating parameters, checking the estimates, and producing outputs. **Each concern should live in its own module.** A project in which data cleaning, model definition, and figure generation are interleaved in a single script is difficult to test, difficult to modify, and difficult to reproduce, because changing any one piece requires understanding all the others.",
    "Organize a structural estimation project into modules for obtaining and cleaning data, defining and solving the model, estimating parameters, checking the estimates, and producing outputs. Keep these tasks separate. Interleaving data cleaning, model definition and figure generation in one script makes the project harder to test, modify and reproduce, because a change to one task requires understanding the others."
  ],
  [
    "27",
    [
      "secs",
      3,
      "bl",
      0,
      1,
      "zh"
    ],
    "一个结构估计项目可以自然地分解为若干不同的关切：获取与清洗数据、定义模型、求解模型、估计参数、检查估计结果、产出输出。**每一个关切都应当住在自己的模块里。** 如果数据清洗、模型定义与图形生成交织在单个脚本中，项目就会难以测试、难以修改、难以复现，因为改动任何一块都需要理解所有其他块。",
    "结构估计项目可按任务分成模块：获取与清洗数据、定义与求解模型、估计参数、检查估计结果，以及生成输出。各项任务应分别实现。若把数据清洗、模型定义和图形生成交织在同一脚本里，修改一项就需要理解其他部分，项目也就更难测试、修改和复现。"
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      0,
      1,
      "en"
    ],
    "Every numerical tolerance in a structural estimation project is a claim. When a researcher sets the inner tolerance for value iteration to $10^{-8}$, they are asserting that the Bellman equation is solved to that accuracy, and that the error introduced by stopping there is negligible relative to the precision of the estimates. **That assertion can be wrong.** The tolerance might be too loose for the problem at hand. The iteration might have stopped early because a maximum iteration count was hit rather than because the residual dropped below the threshold. The gradient norm at the reported optimum might indicate that the outer optimization did not converge. **None of these problems are visible to a reader who sees only the point estimates and standard errors in a table.**",
    "Setting the inner tolerance for value iteration to $10^{-8}$ makes a claim about Bellman-solution accuracy and about whether stopping error is negligible relative to estimation precision. To assess that claim, a reader needs to know whether the tolerance is adequate for the problem, whether the iteration stopped on the residual threshold or the iteration cap, and whether the gradient norm supports convergence of the outer optimizer. A table of point estimates and standard errors alone reveals none of these checks."
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      0,
      1,
      "zh"
    ],
    "结构估计项目中的**每一个数值容差都是一个命题**。当研究者把价值迭代的内层容差设为 $10^{-8}$ 时，他是在断言：Bellman 方程被求解到了那个精度，且在那里停止所引入的误差相对于估计量的精度可以忽略。**这个断言可能是错的。** 该容差对手头的问题可能太松；迭代可能不是因为残差降到阈值以下，而是因为撞上了最大迭代次数而提前停止；所报告极优点处的梯度范数可能表明外层优化并没有收敛。**这三类问题，对只看到表格中点估计与标准误的读者来说，都是不可见的。**",
    "将价值迭代的内层容差设为 $10^{-8}$，既提出了 Bellman 方程的求解精度，也断言停止误差相对于估计精度可以忽略。读者需要检查这个容差是否适合当前问题、迭代是因残差达标还是达到次数上限而停止，以及解处的梯度范数是否支持外层优化已收敛的判断。仅有点估计与标准误的表格无法回答这些问题。"
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      1,
      2,
      "en"
    ],
    "Numerical documentation makes these claims **visible and verifiable**. **It is not supplementary material. It is part of the result.**",
    "Numerical documentation forms part of the reported result: it makes the accuracy claims visible and verifiable."
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      1,
      2,
      "zh"
    ],
    "数值文档使这些命题**可见、可验证**。**它不是补充材料，它是结果的一部分。**",
    "数值文档是报告结果的一部分，使其中的精度声明可见、可核验。"
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      16,
      1,
      "en"
    ],
    "**Sensitivity to numerical choices.** A responsible replication package includes a sensitivity check: how do the estimates change if the inner tolerance is **tightened by an order of magnitude**? If the outer solver is **initialized differently**? If the number of simulation draws is **doubled**? If the estimates are sensitive to these choices, that sensitivity should be reported and discussed. If they are insensitive, **saying so strengthens the paper’s credibility**.",
    "Compare the estimates after tightening the inner tolerance by an order of magnitude, changing the outer solver’s initialization, and doubling the number of simulation draws. Report and discuss any sensitivity to these choices, and record when the estimates are insensitive. These comparisons show which numerical choices matter for the reported result."
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      16,
      1,
      "zh"
    ],
    "**对数值选择的敏感性。** 一份负责任的复现包包含一项敏感性检验：如果内层容差**收紧一个数量级**，估计会怎样变化？如果外层求解器用**不同的初始化**呢？如果**模拟抽样次数翻倍**呢？如果估计对这些选择敏感，这种敏感性应当被报告并讨论；如果它们不敏感，**把它说出来会增强论文的可信度**。",
    "比较内层容差收紧一个数量级、外层求解器改用不同初值、模拟抽样次数翻倍后的估计结果。报告并讨论结果对这些选择的敏感性；若结果不敏感，也应记录。这样，读者便能判断哪些数值选择影响了所报告的结果。"
  ],
  [
    "27",
    [
      "secs",
      7,
      "bl",
      8,
      1,
      "en"
    ],
    "**Writing a README that is compliant but useless is easy**: fill in the template fields with minimal information. **Writing one that helps a replicator requires attention to the sections that are most commonly done poorly.**",
    "A README filled with minimal information may leave the replicator without usable instructions. Review each section for the information needed to obtain inputs, set up the environment and run the declared calculation."
  ],
  [
    "27",
    [
      "secs",
      7,
      "bl",
      8,
      1,
      "zh"
    ],
    "**写一份合规但无用的 README 很容易**：用最少的信息填满模板字段即可。**写一份能真正帮到复现者的 README，则要求留意那些最常被做得很差的章节。**",
    "只用最少信息填满模板，复现者仍可能缺少可用的操作指引。应逐节检查是否说明了怎样取得输入、搭好环境并运行所声明的计算。"
  ]
];
  changes.forEach(function (change) {
    var holder=window.SE_P[change[0]], path=change[1];
    for (var i=0;i<path.length-1;i++) holder=holder[path[i]];
    var key=path[path.length-1];
    if (holder[key]!==change[2]) throw new Error("Stale prose source: "+change[0]+"/"+path.join("/"));
    holder[key]=change[3];
  });
})();

/* Publication readers share the numerical records and current manuscript. */
(function () {
  var ch=window.SE_P["27"], section=ch.secs.filter(function(s){return s.id==="s2";})[0];
  section.bl.push(["p", {
    en:"In this project, the English book, the full English manuscript reader, and both language routes of the learning course are downstream outputs of the current manuscript and shared numerical records. The companion-index generator resolves resources, the widget exporter supplies canonical fixtures, and the reader generator consumes manuscript sources, printed reference labels, and PDF/PNG/SVG figure triplets. Localized course sources supply the corresponding explanations and controls. Rebuild these outputs together using the commands in Appendix C; a PDF build alone does not refresh the websites.",
    zh:"在本项目中，英文教材、完整英文书稿阅读器和课程的中英文学习页面，都依赖当前书稿与共同的数值记录。配套索引生成器解析章节资源，交互数据导出器提供规范实现的数值基准，阅读器生成器读取书稿源文件、印刷版交叉引用标签及 PDF、PNG、SVG 三种图形文件。本地化课程源文件提供两种语言的对应解释与控件。按附录 C 的命令一并重建这些输出；仅编译 PDF 不会更新网页。"
  }]);
})();
