/* data/p1.js — Part I content: Ch01, Ch02 (full interactive lessons). */
window.SE_P = window.SE_P || {};

/* ============================================================ Ch01 */
window.SE_P['01'] = {
  tl: { zh: '列车开行之前：结构性经济问题与政策目标', en: 'Before the first train: structural questions and policy targets' },
  sub: { zh: '一条还没开通的铁路，一份还看不见的客流 —— 预测从未发生过的世界，需要先想清楚“你在问什么”。', en: 'A railway that does not exist yet, ridership that cannot be counted — forecasting an unwitnessed world begins with a precise statement of the question.' },
  lead: [
    ['lead', { zh: '1972 年 9 月 11 日，湾区捷运（BART）开通了 28 英里长的首段线路。当天来了超过 15,000 名试乘者。但经济问题在通车之前就开始了：没有地铁上的出行记录，规划者却必须预测谁会放弃小汽车、谁会放弃公交、需要多少列车、票价该不该和出行时间与到站距离放进同一个计算。对一条“尚未出现”的备选交通方式的预测，必须从已观测的选择跨越到数据从未见过的环境。这就是本书研究的那个“跨越”。', en: 'On September 11, 1972, Bay Area Rapid Transit opened its first 28-mile segment; more than 15,000 people came to try the trains. But the economic problem began earlier: with no trips on the new railway to count, planners still had to forecast who would leave a car, who would leave a bus, how many trains to run, and whether fares belong in the same calculation as travel time and station access. Forecasting an untried alternative means crossing from observed choices into an environment the data have not yet seen. That crossing is the subject of this book.' }],
    ['co', 'motivation', { zh: '一个系数只有在“对象”有了名字之后才谈得上估计。研究者在估计之前必须回答：建模谁的选择？备选方案是什么？每个人知道什么？环境的哪一部分会变？这份预测要恢复的是哪个结果？', en: 'A coefficient is useful only after the objects have names. Before estimation the researcher must say whose choice is modeled, what the alternatives are, what each traveler knows, which parts of the environment will change, and what outcome the forecast must recover.' }]
  ],
  secs: [
    { id: 's1', t: { zh: '穿过同一个观测点的两条曲线', en: 'Two curves through one observation' },
      bl: [
        ['p', { zh: '把历史先放一边，考虑一个更小的教学问题。公交机构观察到：票价与乘坐份额各一个观测值。把票价归一化为 $p^0=1$，假设一半通勤者乘坐。机构考虑新票价 $p^1=2$，想要三个数字：新票价下的乘坐人数、预期票款收入、通勤者福利的变化。', en: 'Set the historical record aside and consider a smaller problem. An agency observes one fare and one ridership share. Normalize the fare to $p^0=1$ and suppose half of commuters ride. The agency considers $p^1=2$ and wants three numbers: ridership at the new fare, expected receipts, and the change in commuter welfare.' }],
        ['p', { zh: '这份文件只包含需求曲线上一个点，不包含斜率。它也没说：更高的票款会不会用来改善服务？潜在人群会不会变？效用要如何换算成钱？这些遗漏不是技术细节——每一个都会改变问题本身。记 $e^0$ 为被观测环境、$e^1$ 为拟议环境；在这个狭窄练习中票价变化，而服务质量、选择集与目标人群不变。若 $Y(e)=1$ 表示环境 $e$ 下选择公交，则客流目标为', en: 'The file contains one point on a demand curve, not its slope. Nor does it say whether higher receipts would finance better service, whether the population would change, or how utility converts into money. Those omissions are not technical debris — each changes the question. Let $e^0$ be the observed environment and $e^1$ the proposed one; here only the fare changes. If $Y(e)=1$ denotes transit use in environment $e$, the ridership target is' }],
        ['eq', '\\tau_s(e^1,e^0) := \\Prb(Y(e^1)=1)-\\Prb(Y(e^0)=1)', '客流目标：两个环境下的乘坐概率之差', 'Ridership target: the difference in riding probability across environments'],
        ['p', { zh: '若把市场规模归一化为一位潜在乘客，预期票款收入为 $R(e)=p(e)\\Prb(Y(e)=1)$。注意：**票款不是利润**——练习里没有成本方程。福利是第三个目标，需要额外的效用结构，包括把效用换算为货币的尺度。', en: 'Normalizing market size to one potential rider, expected receipts are $R(e)=p(e)\\Prb(Y(e)=1)$. Receipts are not profit — the exercise contains no cost equation. Welfare is a third target and needs additional utility structure, including a money scale.' }],
        ['p', { zh: '即便这个“剥到只剩骨架”的比较里也暗含时间维度的选择：下个月改票价，可以合理地假设住宅位置不变；永久性的票价规则则可能改变车辆保有、居住地与机构提供的服务。同一个价格放进这两个环境，并不是同一个政策实验。', en: 'Even this stripped-down comparison contains a choice about time: a fare change next month can plausibly hold residential location fixed, while a permanent fare rule may change car ownership, home location, and the services supplied. The same price in those two environments is not the same policy experiment.' }],
        ['vis', 'curveThroughPoint', { zh: '一个观测、两条曲线：票价翻倍会怎样？', en: 'One observation, two curves: what happens if the fare doubles?' }, { note: { zh: '人工示例（Artificial example，源自教材）。拖动 [[sym:theta]] 沿等价线 $\\alpha=\\beta$ 移动：两条结构都精确复现基线份额 0.5，但在 $p=2$ 处预测相反。', en: 'Artificial example (following the textbook). Drag $\\theta$ along the equivalence line $\\alpha=\\beta$: both structures reproduce the baseline share 0.5 exactly, yet predict opposite outcomes at $p=2$.' } }],
        ['co', 'confusion', { zh: '**“更陡”不等于“更对”。** 在观测点上两条曲线完全重合，分歧只发生在记录保持沉默的地方。更多的样本量、更精的优化器都消不掉这种总体层面的不确定性。', en: '**“Steeper” is not “more correct.”** The two curves coincide exactly at the observed point; they disagree only where the record is silent. More sample size or a better optimizer cannot remove this population-level ambiguity.' }],
        ['co', 'extra', { zh: '**教材练习（computation 部分）**：沿满足 $\\alpha=\\beta$ 的 $\\beta$ 值网格评估份额目标与票款目标，并在 $p=1.1$、$p=1.5$ 与 $p=2$ 处画出这两个目标的识别集。', en: '**Textbook exercise (computation)**: evaluate the share and receipt target along a grid of $\\beta$ values satisfying $\\alpha=\\beta$, and plot the two target identified sets at $p=1.1$, $p=1.5$, and $p=2$.' }]
      ] },
    { id: 's2', t: { zh: '一份预测里的四类问题', en: 'Four questions inside a forecast' },
      bl: [
        ['p', { zh: '同一份公交记录能回答不同的问题，但并不是用同一种证据回答的。开线当天的客流计数描述的是一个已实现的日子；把规律带到另一个普通工作日是“预测”；一次已实施票价变化的效应需要一个能分离票价与其他变化的比较；而对一条尚未存在的地铁的预测，需要一个在“新备选方案”下建模选择行为的模型。', en: 'The transit record can answer several questions, but not with the same evidence. An opening-day count describes a realized day; carrying patterns to another ordinary weekday is prediction; the effect of an implemented fare change needs a comparison that separates the fare from other changes; a forecast for a railway that does not exist yet requires a model of choice under a new alternative.' }],
        ['ul', [
          { zh: '**描述（description）**：$p^0$ 下谁在用公交？需要精确的总体与变量定义。', en: '**Description**: who uses transit at $p^0$? Needs a precise population and variable definitions.' },
          { zh: '**预测（prediction）**：同一环境下的另一个样本会怎样？需要基线环境内的稳定性。', en: '**Prediction**: another sample from the same environment? Requires stability within the baseline regime.' },
          { zh: '**因果处理效应（causal treatment effect）**：已实施票价变化对暴露人群的效应？需要由研究设计提供的变异性。', en: '**Causal treatment effect**: effect of an implemented fare change? Requires variation created or justified by a research design.' },
          { zh: '**结构政策反事实（structural policy counterfactual）**：一个从未被观测到的票价与政策规则下会怎样？需要把观测环境与拟议环境连接起来的行为模型与限制。', en: '**Structural policy counterfactual**: outcomes under an unobserved fare and policy rule? Requires a behavioral model linking the observed and proposed environments.' }
        ]],
        ['co', 'warn', { zh: '**先把目标写下来，再选估计器。** 一个目标陈述应当命名：总体、基线环境、政策环境、时间范围与结果。估计器无法修复一个未定义的目标。', en: '**Write the target before the estimator.** A target statement names the population, baseline environment, policy environment, horizon, and outcome. An estimator cannot repair an undefined target.' }],
        ['p', { zh: '结构模型并不是每个政策问题的默认答案。如果目标是可信变异能够覆盖的局部效应，更窄的设计也许就够了。当问题涉及价格、约束、可行行动、预期或均衡对象的改变——而这些在观测设计中并未直接被覆盖时——更多结构才变得有用。', en: 'A full structural model is not the default answer to every question. If the target is a local effect covered by credible variation, a narrower design may suffice. More structure pays off when the question changes prices, constraints, available actions, expectations, or equilibrium objects that the observed design does not cover directly.' }],
      ] },
    { id: 's3', t: { zh: '结构性对象是“相对于一类政策”的', en: 'Structural objects are relative to a policy class' },
      bl: [
        ['p', { zh: '考虑一个在可行集 $\\mathcal A(e)$ 中选择行动 $a$ 的决策者。政策环境 $e$ 可以进入支付、约束、信息或可行集。记 $\\theta$ 为模型拟跨环境携带的对象的集合，$\\varepsilon$ 为决策者观测到而研究者没有观测到的变量。静态选择问题写为', en: 'Consider an agent choosing $a$ from a feasible set $\\mathcal A(e)$. The policy environment $e$ may enter payoffs, constraints, information, or the feasible set. Let $\\theta$ collect the objects the model carries across environments and $\\varepsilon$ the variables the agent observes but the researcher does not. A static choice problem is' }],
        ['eq', 'a(e,\\theta,\\varepsilon) \\in \\argmax_{a\\in\\mathcal A(e)} u(a,e,\\theta,\\varepsilon)', '静态选择问题', 'Static choice problem'],
        ['co', 'formal', { zh: '**政策环境**：$e\\in\\mathcal E$ 规定分析允许变化的外部条件。**相对于 $\\mathcal E$ 的结构对象**：当政策在 $\\mathcal E$ 内变化时，分析把它当作不变的量。这个定义刻意是相对的：价格在一个练习里由管制给定、在另一个里由厂商优化决定；口味分布在“邻近票价变化”时可以视为稳定，在政策改变人口构成时则要允许变化。', en: '**Policy environment**: $e\\in\\mathcal E$ fixes the external conditions the analysis allows to change. **Structural object relative to $\\mathcal E$**: treated as invariant while policies vary within $\\mathcal E$. The definition is deliberately relative — a price may be regulated in one exercise and firm-chosen in another; a taste distribution may be stable for nearby fare changes but not when policy alters the population.' }],
        ['p', { zh: '结构含量不会随模型规模机械增加。一个命名了政策类与不变性假设的小模型就能支撑一个定义明确的目标；一个参数众多的大系统若缺少闭包（closure）、信息结构或观测过程，仍可能毫无信息量。票价例子中，若服务质量随票款收入变化，光有基线决策规则就不完整——模型还需要服务频率规则、预算条件或其他闭包来源。在市场模型中，闭包可以来自厂商定价与市场出清；在博弈中，它包含均衡概念乃至均衡选择规则。', en: 'Structural content does not increase mechanically with model size. A small model that names its policy class and invariance can support a well-defined target; a large system without closure, information structure, or an observation process can stay uninformative. If service quality responds to fare revenue, the baseline decision rule alone is incomplete — the model needs a service-frequency rule, a budget condition, or another closure source. In market models closure may come from pricing and market clearing; in games, from an equilibrium concept and possibly an equilibrium-selection rule.' }],
        ['co', 'warn', { zh: '**结果 $\\ne$ 原始对象。** 价格、市场份额、进入决策与状态分布通常是所维持环境的“结果”。当政策改变决定它们的方程时，反事实应重新计算结果，而不是把它当作原语固定。', en: '**Outcomes are not automatically primitives.** Prices, market shares, entry, and state distributions are usually outcomes of the maintained environment. When policy changes an equation that determines them, recompute the outcome.' }]
      ] },
    { id: 's4', t: { zh: '从经济问题到被记录下来的观测', en: 'From an economic problem to a recorded observation' },
      bl: [
        ['p', { zh: '结构模型除了经济选择规则还需要一条“观测规则”。决策者可能知道从未进入数据集的信息；研究者观测到的可能是带噪声、被截断、被加总或被选择过的结果记录。票价例子里，$a$ 是通勤者的选择；经济结果 $Y$ 可以是真实选择与支付；被记录变量 $Z$ 可能来自调查、交通卡或行政档案。**似然或矩条件必须匹配 $Z$，而不是研究者从未见过的理想化 $Y$。**', en: 'A structural model needs an observation rule in addition to an economic choice rule. The decision maker may know things that never appear in the data; the researcher may observe a noisy, censored, aggregated, or selected record. In the fare example, $a$ is the commuter choice, $Y$ the economic outcome, and $Z$ the recorded variable from a survey, fare card, or administrative file. **The likelihood or moment condition must match $Z$, not an idealized $Y$.**' }],
        ['p', { zh: '未观测效用项 $\\varepsilon$ 不必是“决策错误”。标准解释是：通勤者知道与选择相关的全部效用，研究者只观测到其中一部分。注意力有限、信念错误或随机考虑只有在它们影响目标时才需要自己的模型。', en: 'The unobserved term $\\varepsilon$ need not represent a decision error. The standard interpretation: the commuter knows the full utility relevant to the choice; the researcher observes only part of it. Limited attention, mistaken beliefs, or random consideration need their own model only when they matter for the target.' }],
        ['co', 'formal', { zh: '动笔做正式估计之前，把“模型卡”填完：主体 / 备选方案 / 时机 / 信息 / 目标函数 / 潜在变量 / 行为规则 / 观测规则 / 政策切入点 / 目标。空着的一行，往往就是数据生成过程中缺失的一块。', en: 'Before formal estimation, complete a model card: agent · alternatives · timing · information · objective · latent variables · behavior rule · observation rule · policy entry point · target. An empty row usually signals a missing piece of the data-generating process.' }]
      ] },
    { id: 's5', t: { zh: '政策目标的识别', en: 'Identification of the policy target' },
      bl: [
        ['p', { zh: '记 $P_0$ 为基线环境 $e^0$ 中可观测量的总体分布。一个以 $\\theta\\in\\Theta$ 为索引的模型在 $e^0$ 下蕴涵分布 $P_{\\theta,e^0}$。两个结构 $\\theta,\\theta\'$ 在 $e^0$ 中**观测等价**，当 $P_{\\theta,e^0}=P_{\\theta\',e^0}$。总体数据可以定位包含真实结构的观测等价类，但不能在类内挑选成员。', en: 'Let $P_0$ be the population distribution of the observables in $e^0$. A model indexed by $\\theta\\in\\Theta$ implies $P_{\\theta,e^0}$. Two structures are observationally equivalent when $P_{\\theta,e^0}=P_{\\theta\',e^0}$. Population data locate the equivalence class containing the truth; they cannot choose among its members.' }],
        ['eq', '\\Theta_I(P_0) := \\{\\theta\\in\\Theta : P_{\\theta,e^0}=P_0\\}', '识别集：与 $P_0$ 相容的全部结构', 'Identified set: all structures inducing $P_0$'],
        ['p', { zh: '**参数识别可能强于政策问题所需。** 记 $\\tau(\\theta,e^1)$ 为结构 $\\theta$ 在拟议环境 $e^1$ 中蕴涵的目标。目标的识别集是 $\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}$：若所有观测等价结构给出同一个 $\\tau$，该目标被点识别。这是总体陈述——要与样本信息、数值行为分开。软件吐出的唯一数字，对下面三类问题一个也回答不了：总体非识别、样本信息有限、数值不稳定。', en: 'Parameter identification can be stronger than the question requires. For a target $\\tau(\\theta,e^1)$, the target identified set is $\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}$; the target is point identified when every equivalent structure gives the same $\\tau$. This is a population statement, distinct from sample information and numerical behavior. A unique number returned by software answers none of: population nonidentification, limited sample information, or numerical instability.' }],
        ['ul', [
          { zh: '**总体非识别** $\\to$ 问：哪条限制或哪种变异能把它们分开？', en: '**Population nonidentification** $\\to$ ask which restriction or variation separates the structures.' },
          { zh: '**样本信息有限** $\\to$ 问：在当前样本量与支撑下目标有多不确定？', en: '**Limited sample information** $\\to$ ask how uncertain the target is at the current sample size and support.' },
          { zh: '**数值不稳定** $\\to$ 问：缩放、导数、容差或换算法是否改变结果？', en: '**Numerical instability** $\\to$ ask whether scaling, derivatives, tolerances, or another algorithm changes the result.' }
        ]]
      ] },
    { id: 's6', t: { zh: '假设什么保持稳定：不变性清单', en: 'What stays fixed: the invariance ledger' },
      bl: [
        ['p', { zh: '从 $e^0$ 到 $e^1$ 的跨越用到的不仅是一条拟合方程。它假设基线的某些对象可以被携带进拟议环境。Marschak（1953）把政策预测建立在“在设想的变动下仍然可用”的结构之上；Lucas（1976）则表明，绑定在某一政策规则上的行为关系在另一规则下可能失效。', en: 'Moving from $e^0$ to $e^1$ uses more than a fitted equation: it assumes selected baseline objects can be carried into the proposed environment. Marschak (1953) built policy prediction on structures that survive contemplated changes; Lucas (1976) showed why behavioral relations tied to one policy rule can fail under another.' }],
        ['ul', [
          { zh: '**稳定的票价敏感度**：把 $\\beta$ 带进新票价（附近的票价变异或可比环境可提供证据；失败则客流、票款、福利皆变）。', en: '**Stable fare sensitivity** carries $\\beta$ to the new fare; nearby variation or comparable environments inform it.' },
          { zh: '**固定的选择集**：保留同一个决策问题（实施记录可查）。', en: '**Fixed choice set** preserves the decision problem (policy records inform it).' },
          { zh: '**固定的服务质量**：把票价与服务分开（频率、可靠性、容量记录）。', en: '**Fixed service quality** separates fare from service (frequency, reliability, capacity records).' },
          { zh: '**稳定的冲击分布**：保留概率映射（留出环境与设定检验）。', en: '**Stable shock distribution** preserves the probability map (holdouts and specification checks).' },
          { zh: '**可比的人群**：保留加总规则（抽样与人口记录）。', en: '**Comparable population** preserves the aggregation rule (sampling records).' }
        ]],
        ['co', 'why', { zh: '不变性清单与泛泛的“局限性”段落不同：它把每个维持对象绑定到一个计算步骤，并写明若该假设失败会破坏什么。政策不变性是主张的一部分——基线证据只能在模型之下估计对象，无法确立它在每种政策下都不变。', en: 'An invariance ledger differs from a generic limitations paragraph: it ties each maintained object to a calculation and states what breaks if it fails. Policy invariance is part of the claim — baseline evidence can estimate an object under the model; it does not establish invariance under every policy.' }],
        ['p', { zh: '如果服务频率依赖收入，反事实就必须把预算与服务规则和需求一起解出；如果拥堵改变出行时间，政策改变的是进入效用的属性；如果厂商定价，模型必须解出定价问题。**反事实计算追随政策所改变的方程。**', en: 'If service frequency depends on revenue, the counterfactual must solve the budget and service rule together with demand; if congestion changes travel time, the policy changes an attribute inside utility; if firms set prices, their problem must be solved. The counterfactual follows the equations the policy changes.' }],
      ] },
    { id: 's7', t: { zh: '什么证据会改变答案', en: 'What evidence would change the answer' },
      bl: [
        ['p', { zh: '票价例子悬而未决，因为观测支撑里只有一个票价。几类额外的证据能收窄政策目标：更多票价点上的份额（尤其接近拟议政策处）；能把票价变化与服务质量、需求冲击分开的变异；频率、可靠性、拥挤与真实选择集的记录；能揭示响应异质性的个人特征或重复选择；扣下不用于估计、专用于检验政策预测的实现变化；以及决定“收入是否改变服务或运力”的制度规则。', en: 'The fare example is unresolved because the observed support contains one fare. Several evidence sources could narrow the policy target: shares at additional fares (especially near the policy); variation separating fare from service quality and demand shocks; records of frequency, reliability, crowding, and the actual choice set; individual characteristics or repeated choices revealing response heterogeneity; an implemented change withheld from estimation; and the institutional rules deciding whether revenue improves service.' }],
        ['co', 'intuition', { zh: '这些来源解决不同的问题：更多价格点不自动带来外生性；工具能隔离价格变异，却不能验证假定的替代模式；留出样本的拟合能揭示失败，却无法证明模型在更远的政策下仍然稳定。', en: 'These sources solve different problems: more price support is not exogeneity; an instrument isolates price variation without validating the substitution pattern; holdout fit reveals failure without proving stability under a farther policy.' }],
        ['p', { zh: '目标也可以收窄。若决策者只需要 $p^0$ 附近小幅调价的响应，一个可信的局部设计也许就够了。当目标还要求未观测的政策、福利、行动变化或设计无法直接提供的内生响应时，结构模型才变得有用。**选择因而依附于 estimand。**', en: 'The target can also be narrowed. A policymaker may need only the local response near $p^0$, where a credible design may suffice. Structure earns its keep when the target also demands unobserved policies, welfare, altered actions, or endogenous responses. The choice is tied to the estimand.' }]
      ] },
    { id: 's8', t: { zh: '桥：为多项 Logit 做准备', en: 'Bridge: preparing the multinomial logit' },
      bl: [
        ['p', { zh: "二元例子在估计之前揭示了缺失的票价响应。第 2 章转向含三个中性标签备选（0、1、2）的独立模拟样本，其完整随机效用设定为", en: "The binary example exposed the missing fare response before estimation. Chapter 2 turns to an independent simulated sample with three neutrally labelled alternatives (0, 1, 2). Its complete random-utility specification is" }],
        ['eq', 'U_{ij}=X_{ij}^{\\top}\\beta+\\varepsilon_{ij},\\qquad j\\in\\{0,1,2\\}', 'MNL 预览：随机效用设定', 'MNL preview: random utility specification'],
        ['p', { zh: '本章留下的问题正是下一章要回答的：哪种冲击分布给出 logit 概率？为什么需要位置与尺度归一化？个人选择如何构成似然与得分？模拟设计里哪个变异估计价格系数？独立冲击带来怎样的替代限制（IIA）？反事实份额、票款收入与消费者剩余如何计算？报告的标准误与 bootstrap 区间衡量的是哪种不确定性？', en: 'The open questions — which shock distribution yields logit probabilities; why location and scale normalizations are needed; how choices build a likelihood and score; which variation estimates the price coefficient; what substitution restriction independent shocks impose; how counterfactual shares, receipts, and consumer surplus are computed; and which uncertainty the reported intervals capture — are answered in Chapter 2, which completes this one model before Chapters 3–6 return to general principles.' }]
      ] },
    { id: 's9', t: { zh: '练习', en: 'Exercises' },
      bl: [
        ['p', { zh: '教材本章的练习分为四组：概念、代数与识别、计算、研究设计。每题给出若干选项，只有一个正确；其余选项的说明指出它错在哪里，正确选项的说明是完整的解析。', en: 'The chapter exercises fall into four groups: concepts, algebra and identification, computation, and research design. Each question offers several options with exactly one correct; the explanations identify the precise error in the others, and the explanation of the correct option is the full solution.' }],
        ['p', { zh: '**概念（Concepts）**', en: '**Concepts**' }],
        ['q', {
          zh: '**1.1（概念）** 把下列每个问题归类为：描述、不变环境下的预测、因果处理效应，或结构性政策反事实。说明措辞中的任何歧义。(a) 上个月有多大比例的通勤者使用了公共交通？(b) 在一个数据中从未观测到的票价下，客流量会如何变化？(c) 一次随机化票价返还的效应是什么？(d) 在相同票价安排下，哪些现有乘客最有可能在下周再次乘坐？',
          en: '**1.1 (Concepts)** Classify each question as description, prediction within an unchanged environment, a causal treatment effect, or a structural policy counterfactual. Explain any ambiguity in the wording. (a) What fraction of commuters used transit last month? (b) How would ridership change under a fare never observed in the data? (c) What was the effect of a randomized fare rebate? (d) Which current riders are most likely to ride again next week under the same fare schedule?'
        }, [
          ['(a) 描述；(b) 结构性政策反事实；(c) 因果处理效应；(d) 不变环境下的预测。',
           '(a) Description; (b) structural policy counterfactual; (c) causal treatment effect; (d) prediction within an unchanged environment.', true,
           '(a) 只问基线环境 $e^0$ 中已实现的一个总体特征，不需要行为模型。(b) “从未在数据中观测到”意味着拟议环境 $e^1$ 落在观测支撑之外，要用行为模型与不变性假设把 $e^0$ 与 $e^1$ 连起来，因此是结构性政策反事实。(c) “随机化”是研究设计创造的变异，问的是已实施干预对暴露人群的效应，属于因果处理效应。(d) 票价安排不变，目标只是同一环境下另一个时间窗口的选择，属于不变环境下的预测。措辞歧义在于：(c) 若问的是把返还扩大到从未实施的人群，就越过已实现处理变成政策反事实；(d) 若下周的服务、人群或票价安排会变，就不再满足“环境不变”。',
           '(a) asks only for a realized population feature of the baseline environment $e^0$ and needs no behavioral model. (b) places the proposed environment $e^1$ outside the observed support, so a behavioral model and invariance assumptions must connect $e^0$ to $e^1$: a structural policy counterfactual. (c) names variation created by the research design and asks for the effect of an implemented intervention on an exposed population: a causal treatment effect. (d) holds the fare schedule fixed and asks about another time window in the same environment: prediction within an unchanged environment. The wording leaves ambiguity: (c) becomes a policy counterfactual if it asks about extending the rebate to a never-treated population, and (d) leaves the unchanged environment if service, population, or the fare schedule changes next week.'],
          ['(a) 不变环境下的预测；(b) 因果处理效应；(c) 结构性政策反事实；(d) 描述。',
           '(a) Prediction within an unchanged environment; (b) causal treatment effect; (c) structural policy counterfactual; (d) description.', false,
           '这是一个循环错位。(a) 没有跨时间或跨样本的推断，只是对已实现记录的汇总，不是预测；(c) 随机化提供的是设计变异，不是重新求解一个新环境下的行为模型；(d) 问的是同一环境下未来的选择，是预测而不是对当前状态的描述。把“涉及票价”当成“反事实”是这里的共同误解。',
           'This rotates every label. (a) makes no cross-sample or forward inference; it summarizes a realized record rather than predicting. (c) uses variation supplied by randomization rather than re-solving behavior in a new environment. (d) asks about future choices under the same environment, which is prediction, not description of the current state. Treating a mention of a fare as a counterfactual is the shared misconception here.'],
          ['四个问题都是结构性政策反事实，因为它们都涉及票价与出行选择。',
           'All four are structural policy counterfactuals because each involves fares and travel choices.', false,
           '问题类型由“需要什么证据”决定，而不是由话题决定。描述与预测不需要把观测环境与一个未观测环境连接起来的行为模型，因而与反事实不同类；把四者合并会让目标陈述失去可检验的内容。',
           'The category is set by the evidence required, not by the topic. Description and prediction do not need a behavioral model connecting the observed and an unobserved environment, so they are not counterfactuals; collapsing the four makes the target statement untestable.'],
          ['(a) 描述；(b) 描述；(c) 不变环境下的预测；(d) 因果处理效应。',
           '(a) Description; (b) description; (c) prediction within an unchanged environment; (d) causal treatment effect.', false,
           '(b) 的关键特征是拟议票价从未被观测，超出观测支撑，单靠描述基线分布无法回答；(c) 随机化返还问的是已实施处理的效应，不是同环境下的重复预测；(d) 同票价下下周的再次乘坐仍是预测。三个标签错位。',
           '(b) is defined by a proposed fare never observed, outside the observed support, so a description of the baseline distribution cannot answer it. (c) asks for the effect of an implemented treatment, not a repeated forecast in the same environment. (d) remains prediction: riding again next week under the same fare schedule. Three labels are misplaced.']
        ]],
        ['q', {
          zh: '**1.2（概念）** 为一项补贴、一次产品下架、一次择校改革或一项准入管制填写一张政策卡。必须包含目标人群与时间范围。',
          en: '**1.2 (Concepts)** Fill in a policy card for a subsidy, product removal, school-choice reform, or entry regulation. Include the population and time horizon.'
        }, [
          ["以“某走廊的公交票价补贴”为例：主体 = 该走廊的通勤者；备选方案 = 公交、小汽车、步行，补贴不改变可行集；时机 = 单次出行前决定；信息 = 乘客知道票价、出行时间与自身偏好；目标函数 = 最大化随机效用；潜在变量 = 未观测的服务质量与偏好冲击；行为规则 = $P_{ij}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$；观测规则 = 交通卡与调查记录的实际出行；政策切入点 = 补贴改变进入效用指数的票价 $p_{ij}$；目标 = 补贴后的乘坐份额与票款；人群 = 该走廊的通勤者；时间范围 = 政策生效后的一个月，住宅位置与车辆保有视为固定。",
           "A completed card for a corridor fare subsidy: agent = commuters in that corridor; alternatives = {transit, car, walk}, unchanged by the subsidy; timing = decided before each trip; information = the rider knows fares, travel time, and own tastes; objective = maximize random utility; latent variables = unobserved service quality and preference shocks; behavior rule = $P_{ij}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$; observation rule = fare-card and survey records of realized trips; policy entry point = the subsidy changes the fare $p_{ij}$ inside the utility index; target = post-subsidy share and receipts; population = corridor commuters; horizon = one month after the policy takes effect, with residential location and car ownership held fixed.", true,
           '一张完整的政策卡必须写明人群与时间范围，因为它们决定哪些对象可被视为不变。把时间范围定在“政策生效后的一个月”，住宅位置与车辆保有才可以合理地保持不变；若改成“长期”，同一个票价就对应另一个政策实验。',
           'A complete card states population and horizon because they determine which objects may be treated as invariant. A one-month horizon makes residential location and car ownership plausible maintained objects; a long-run horizon would make the same fare a different policy experiment.'],
          ['政策卡只需要写出要估计的系数：票价系数 $\\beta_p$，其余各栏留空。',
           'A policy card only needs the coefficient to be estimated: the fare coefficient $\\beta_p$, leaving the other rows empty.', false,
           '这混淆了“模型卡”与“估计目标”。空着的人群、时机、信息与观测规则恰好是数据生成过程中缺失的部分；一个没有人群与时间范围的目标无法被任何估计器修复。',
           'This confuses a model card with an estimation target. The empty rows — population, timing, information, observation rule — are exactly the missing pieces of the data-generating process; a target without population and horizon cannot be repaired by any estimator.'],
          ['人群写成“所有人”，时间范围写成“长期”，但不说明哪些对象保持不变。',
           'Write the population as everyone and the horizon as the long run, without stating which objects stay fixed.', false,
           '这会悄悄改变加总规则与人口构成：长期内居住地、车辆保有与机构服务都会调整，估计出的响应会混入构成变化，政策目标不再是同一个对象。',
           'This silently changes the aggregation rule and population composition: over the long run, residence, car ownership, and services supplied all adjust, so the estimated response mixes behavior with composition and the target is no longer the same object.'],
          ['把“价格”列入维持对象，同时又把补贴作为政策切入点。',
           'List price as a maintained object while also using the subsidy as the policy entry point.', false,
           '政策变量与维持对象不能是同一个东西：补贴恰恰改变价格，若把价格声明为跨环境不变，政策就无从进入模型。政策切入点是价格时，价格必须是被改变的对象，而不是被维持的对象。',
           'A policy variable and a maintained object cannot be the same thing: the subsidy is precisely what changes the price, so declaring price invariant across environments leaves the policy no way into the model. When the entry point is the price, the price is what changes, not what is maintained.']
        ]],
        ['q', {
          zh: '**1.3（概念）** 针对你在 1.2 中填写的政策卡，把每个被命名的对象归类为：政策变量、维持对象、行为、均衡结果，或记录观测。',
          en: '**1.3 (Concepts)** For the card you filled in for 1.2, classify each named object as a policy variable, a maintained object, behavior, an equilibrium outcome, or a recorded observation.'
        }, [
          ['政策变量 = 补贴后的票价；维持对象 = 匹配质量分布、选择集、服务质量规则、人群构成；行为 = 给定状态下的选择规则（logit 概率）；均衡结果 = 若供给会响应则包括服务频率或价格；记录观测 = 交通卡记录的出行与调查数据。',
           'Policy variable = the post-subsidy fare; maintained objects = the match-quality distribution, the choice set, the service-quality rule, the population composition; behavior = the choice rule given the state (logit probabilities); equilibrium outcomes = service frequency or price when supply responds; recorded observations = fare-card trips and survey data.', true,
           '分类标准是“当政策在政策类内变化时，该对象是被改变、被保持、被生成，还是被记录”。补贴直接改变票价；匹配分布与选择集被声明为不变；选择规则由效用与冲击生成；服务频率若由收入决定就是均衡结果；交通卡记录则是观测规则下的记录 $Z$。',
           'The classification question is whether the object is changed, held fixed, generated, or recorded when policy varies within the policy class. The subsidy changes the fare directly; the match distribution and choice set are declared fixed; the choice rule is generated by utilities and shocks; service frequency is an equilibrium outcome if revenue determines it; fare-card trips are the recorded $Z$ under the observation rule.'],
          ['把价格同时列为政策变量与维持对象，因为它在两种环境里都出现。',
           'List price both as a policy variable and as a maintained object, because it appears in both environments.', false,
           '“在两个环境里都出现”不等于“保持不变”。一个对象要么被政策改变，要么被声明为跨环境不变；二者都写，模型就没有说明反事实究竟改了什么。',
           'Appearing in both environments is not the same as staying fixed. An object is either changed by the policy or declared invariant across environments; writing both leaves the counterfactual without a stated change.'],
          ['把未观测的服务质量冲击列为记录观测，因为研究者看不到它。',
           'Classify the unobserved service-quality shock as a recorded observation because the researcher cannot see it.', false,
           '看不见恰恰说明它不是记录观测。记录观测是观测规则下进入数据集的变量 $Z$；未观测冲击是潜在变量，它影响行为但不进入 $Z$，二者在模型到数据的映射上处于不同位置。',
           'Being unseen is precisely why it is not a recorded observation. A recorded observation is the variable $Z$ that enters the dataset under the observation rule; the shock is latent — it drives behavior but does not enter $Z$. The two sit at different points of the model-to-data map.'],
          ['把主体（通勤者）列为政策变量。',
           'Classify the agent (the commuter) as a policy variable.', false,
           '主体是做出选择的人，政策变量是政策可以改变的外部条件。把主体当作政策变量会暗示政策改变“谁在做决定”，而这份政策卡并没有改变人群构成。',
           'The agent is the decision maker; a policy variable is an external condition the policy can change. Calling the agent a policy variable implies the policy changes who decides, whereas this card leaves the population composition fixed.']
        ]],
        ['q', {
          zh: '**1.4（概念）** 各举一例：价格由政策固定，以及价格是内生结果。说明两种情形下反事实计算有何不同。',
          en: '**1.4 (Concepts)** Give one example in which a price is fixed by policy and one in which it is an endogenous outcome. State how the counterfactual calculation differs.'
        }, [
          ['政策固定价格：受管制的地铁票价 $p^1$；反事实直接设定 $p^1$ 并按需求规则重算份额与票款，价格是政策切入点。内生价格：竞争市场中由供给与需求共同决定的价格；反事实必须重新求解市场出清或厂商定价的一阶条件，得到新的均衡价格后再算目标。',
           'Policy-fixed price: a regulated metro fare $p^1$; the counterfactual sets $p^1$ and recomputes shares and receipts from the demand rule, with the price as the policy entry point. Endogenous price: a price determined jointly by supply and demand in a competitive market; the counterfactual must re-solve market clearing or the firm pricing first-order conditions, then compute the target at the new equilibrium price.', true,
           '区别在于政策改变的是“价格的数值”还是“决定价格的方程”。第一种情形里价格是外生输入，模型只需重算 $s(p^1)$；第二种情形里价格是结果，若把它固定为基线值，就等于把一个由方程决定的对象当成原语，正是本章警告的“结果不是自动的原语”。',
           'The difference is whether policy changes the number or the equation that determines the price. In the first case the price is an exogenous input, so the model only recomputes $s(p^1)$; in the second the price is an outcome, and fixing it at the baseline treats an equation-determined object as a primitive — exactly the warning that outcomes are not automatically primitives.'],
          ['两种情形的区别只是把不同的价格数字代入同一个需求公式。',
           'The two cases differ only in which price number is plugged into the same demand formula.', false,
           '这只描述了第一种情形。在内生价格下，改变政策会改变供给与需求的联立解，价格本身是待求量；只替换数字会漏掉均衡的重新求解。',
           'That describes only the first case. With an endogenous price, changing policy changes the joint supply-demand solution and the price is itself an unknown; substituting a number omits the equilibrium re-solve.'],
          ['政策固定价格时也需要解出市场出清，否则反事实不成立。',
           'When policy fixes the price, the counterfactual must still solve market clearing or it does not hold.', false,
           '当价格确实由政策固定时，市场出清不再是决定价格的条件；强行求解会引入模型没有声明的供给方程（closure），属于过度建模。',
           'When policy genuinely fixes the price, market clearing no longer determines it; imposing that equation adds supply-side closure the model never declared — over-modeling rather than a requirement.'],
          ['内生价格情形下把基线价格保持不变即可，因为它是均衡结果。',
           'In the endogenous-price case, hold the baseline price fixed because it is an equilibrium outcome.', false,
           '“是均衡结果”恰恰意味着政策改变后必须重算。把基线均衡价格当作不变，会让反事实沿用旧环境的结果，得到一个内部不一致的比较。',
           'Being an equilibrium outcome is exactly why it must be recomputed after the policy changes. Holding the baseline equilibrium price fixed carries an old-environment outcome into the counterfactual and produces an internally inconsistent comparison.']
        ]],
        ['p', { zh: '**代数与识别（Algebra and identification）**', en: '**Algebra and identification**' }],
        ['q', {
          zh: '**1.5（代数与识别）** 设 $s(p)=\\Lambda(\\alpha-\\beta p)$。当 $s(1)=0.5$ 且 $\\beta>0$ 时，推导 $(\\alpha,\\beta)$ 的识别集。',
          en: '**1.5 (Algebra and identification)** Let $s(p)=\\Lambda(\\alpha-\\beta p)$. Derive the identified set for $(\\alpha,\\beta)$ when $s(1)=0.5$ and $\\beta>0$.'
        }, [
          ['因为 $\\Lambda(0)=0.5$ 且 $\\Lambda$ 严格递增，$\\Lambda(\\alpha-\\beta)=0.5$ 等价于 $\\alpha-\\beta=0$，所以 $\\Theta_I=\\{(\\alpha,\\beta):\\alpha=\\beta,\\ \\beta>0\\}$，即正半条射线。',
           'Because $\\Lambda(0)=0.5$ and $\\Lambda$ is strictly increasing, $\\Lambda(\\alpha-\\beta)=0.5$ is equivalent to $\\alpha-\\beta=0$, so $\\Theta_I=\\{(\\alpha,\\beta):\\alpha=\\beta,\\ \\beta>0\\}$, the positive ray.', true,
           "$\\Lambda(v)=\\frac{e^v}{1+e^v}$ 严格递增且 $\\Lambda(0)=0.5$，于是一个观测把曲线在 $p=1$ 处的取值钉死在 0.5，只给出一个线性限制 $\\alpha=\\beta$。斜率 $\\beta$ 仍然自由：射线上每个点都精确复现基线份额，参数没有被点识别，而目标随 $\\beta$ 变化。",
           "$\\Lambda(v)=\\frac{e^v}{1+e^v}$ is strictly increasing with $\\Lambda(0)=0.5$, so one observation pins the curve at $p=1$ to 0.5 and yields a single linear restriction $\\alpha=\\beta$. The slope $\\beta$ stays free: every point on the ray reproduces the baseline share exactly, so the parameter is not point identified while the target varies with $\\beta$."],
          ['识别集是单点 $(\\alpha,\\beta)=(0.5,0.5)$。',
           'The identified set is the single point $(\\alpha,\\beta)=(0.5,0.5)$.', false,
           '这把一个解当成了整个识别集。任何 $\\beta>0$ 与 $\\alpha=\\beta$ 都给出 $s(1)=0.5$，例如 $(2,2)$ 也满足；观测等价类是整条射线而不是一个点。',
           'This mistakes one solution for the whole identified set. Every $\\beta>0$ with $\\alpha=\\beta$ gives $s(1)=0.5$, for instance $(2,2)$; the observational equivalence class is the whole ray, not a point.'],
          ['识别集是 $\\{(\\alpha,\\beta):\\beta>0\\}$，基线份额不提供任何限制。',
           'The identified set is $\\{(\\alpha,\\beta):\\beta>0\\}$; the baseline share imposes no restriction.', false,
           '这忽略了观测 $s(1)=0.5$。份额把 $\\alpha-\\beta$ 精确地钉在 0，因此并非所有正的 $\\beta$ 组合都相容；把识别集放大到全空间是另一个方向的错误。',
           'This ignores the observation $s(1)=0.5$. The share pins $\\alpha-\\beta$ exactly to zero, so not every pair with positive $\\beta$ is admissible; enlarging the identified set to the whole space errs in the other direction.'],
          ['识别集是 $\\{(\\alpha,\\beta):\\alpha=\\beta,\\ \\beta\\in\\R\\}$，$\\beta$ 的符号不受限制。',
           'The identified set is $\\{(\\alpha,\\beta):\\alpha=\\beta,\\ \\beta\\in\\R\\}$; the sign of $\\beta$ is unrestricted.', false,
           '题目已声明 $\\beta>0$，即票价越高乘坐份额越低；把 $\\beta$ 放宽到全体实数会让份额随价格上升，与所设的符号限制矛盾。',
           'The exercise states $\\beta>0$, so a higher fare lowers the transit share. Widening $\\beta$ to all reals would let the share rise with the fare, contradicting the stated sign restriction.']
        ]],
        ['q', {
          zh: '**1.6（代数与识别）** 设 $\\beta\\in[0.25,2.5]$ 且 $\\alpha=\\beta$，求 $p=2$ 时乘坐份额可能的最小值与最大值，并把结果换算为预期票款的识别集。',
          en: '**1.6 (Algebra and identification)** For $\\beta\\in[0.25,2.5]$ and $\\alpha=\\beta$, find the minimum and maximum possible transit share at $p=2$. Convert the result into an identified set for expected receipts.'
        }, [
          ['份额：$s(2)=\\Lambda(\\alpha-2\\beta)=\\Lambda(-\\beta)$，故 $s(2)\\in[\\Lambda(-2.5),\\Lambda(-0.25)]=[0.0759,0.4378]$。预期票款：市场规模为 1 时 $R(2)=2\\,s(2)\\in[0.1517,0.8756]$。',
           'Share: $s(2)=\\Lambda(\\alpha-2\\beta)=\\Lambda(-\\beta)$, so $s(2)\\in[\\Lambda(-2.5),\\Lambda(-0.25)]=[0.0759,0.4378]$. Expected receipts: with market size normalized to one, $R(2)=2\\,s(2)\\in[0.1517,0.8756]$.', true,
           "在 $\\alpha=\\beta$ 下 $\\alpha-2\\beta=-\\beta$，而 $\\Lambda$ 严格递增、$-\\beta$ 随 $\\beta$ 递减，所以份额在 $\\beta=0.25$ 处最大、在 $\\beta=2.5$ 处最小。数值为 $\\Lambda(-0.25)=\\frac{1}{1+e^{0.25}}=0.437823$ 与 $\\Lambda(-2.5)=\\frac{1}{1+e^{2.5}}=0.075858$。票款目标 $R(e)=p(e)\\Prb(Y(e)=1)$ 再乘价格 2，得 $0.875647$ 与 $0.151716$。",
           "With $\\alpha=\\beta$ the index is $-\\beta$; since $\\Lambda$ is increasing and $-\\beta$ decreases in $\\beta$, the share is largest at $\\beta=0.25$ and smallest at $\\beta=2.5$. Numerically $\\Lambda(-0.25)=\\frac{1}{1+e^{0.25}}=0.437823$ and $\\Lambda(-2.5)=\\frac{1}{1+e^{2.5}}=0.075858$. The receipts target $R(e)=p(e)\\Prb(Y(e)=1)$ multiplies by the price 2, giving $0.875647$ and $0.151716$."],
          ['份额 $[0.0759,0.4378]$，票款也是 $[0.0759,0.4378]$，因为票款与份额是同一个目标。',
           'Share $[0.0759,0.4378]$ and receipts also $[0.0759,0.4378]$, because receipts and share are the same target.', false,
           '票款不是份额：$R=p\\,s$，在 $p=2$ 处必须乘 2。把两者当作同一个数会漏掉价格乘子，也忽略了本章对“票款不是利润、更不是份额”的区分。',
           'Receipts are not the share: $R=p\\,s$, so at $p=2$ the share must be multiplied by 2. Equating them loses the price factor and ignores the distinction that receipts are neither shares nor profit.'],
          ['份额 $[0.5622,0.9241]$。',
           'Share $[0.5622,0.9241]$.', false,
           '这是把指数 $\\alpha-2\\beta$ 误写成 $\\beta$（符号错误）：在 $\\alpha=\\beta$ 下应为 $-\\beta$ 而非 $+\\beta$，因此份额随 $\\beta$ 下降，而不是上升。',
           'This replaces the index $\\alpha-2\\beta$ by $\\beta$, a sign error: with $\\alpha=\\beta$ it must be $-\\beta$, so the share falls rather than rises in $\\beta$.'],
          ['因为 $\\alpha=\\beta$ 已确定，$p=2$ 的份额已点识别，是一个数而不是区间。',
           'Because $\\alpha=\\beta$ is determined, the share at $p=2$ is point identified — a number, not an interval.', false,
           '这把“限制 $\\alpha=\\beta$”误当成把 $\\beta$ 也钉住了。$\\beta$ 仍在 $[0.25,2.5]$ 内自由，映射 $\\beta\\mapsto\\Lambda(-\\beta)$ 严格单调，因此目标是区间而不是单点。',
           'This mistakes the restriction $\\alpha=\\beta$ for pinning $\\beta$ down. Here $\\beta$ still ranges over $[0.25,2.5]$, and since $\\beta\\mapsto\\Lambda(-\\beta)$ is strictly monotone the target is an interval, not a point.']
        ]],
        ['q', {
          zh: '**1.7（代数与识别）** 假设在两个不同票价上观测到份额。在二元 logit 设定下推导 $\\alpha$ 与 $\\beta$。然后加入一个未观测的服务质量项，说明为什么同一套代数在没有额外限制时不再识别因果性的票价响应。',
          en: '**1.7 (Algebra and identification)** Suppose shares are observed at two distinct fares. Derive $\\alpha$ and $\\beta$ under the binary logit specification. Then add an unobserved service-quality term and explain why the same algebra no longer identifies a causal fare response without another restriction.'
        }, [
          ["令 $\\ell(p)=\\log\\frac{s(p)}{1-s(p)}=\\alpha-\\beta p$。在 $p_1\\ne p_2$ 处有 $\\ell_1=\\alpha-\\beta p_1$ 与 $\\ell_2=\\alpha-\\beta p_2$，相减得 $\\beta=\\frac{\\ell_1-\\ell_2}{p_2-p_1}$，回代得 $\\alpha=\\ell_1+\\beta p_1$。若指数变为 $\\alpha-\\beta p+\\gamma q$ 且 $q$ 未观测，两式含三个未知数 $(\\alpha,\\beta,\\gamma)$，解集是一条线而非一个点；并且若 $q$ 与 $p$ 相关，两点斜率 $\\beta$ 会吸收 $\\frac{\\gamma\\,\\Delta q}{\\Delta p}$，因此需要另一条限制（工具、把 $q$ 排除出指数、或 $q$ 的独立变异）才能谈因果票价响应。",
           "Write $\\ell(p)=\\log\\frac{s(p)}{1-s(p)}=\\alpha-\\beta p$. At $p_1\\ne p_2$, $\\ell_1=\\alpha-\\beta p_1$ and $\\ell_2=\\alpha-\\beta p_2$; subtracting gives $\\beta=\\frac{\\ell_1-\\ell_2}{p_2-p_1}$ and back-substitution gives $\\alpha=\\ell_1+\\beta p_1$. With index $\\alpha-\\beta p+\\gamma q$ and unobserved $q$, the two equations contain three unknowns $(\\alpha,\\beta,\\gamma)$, so the solution set is a line rather than a point; and if $q$ covaries with $p$, the two-point slope $\\beta$ absorbs $\\frac{\\gamma\\,\\Delta q}{\\Delta p}$, so a causal fare response needs another restriction: an instrument, exclusion of $q$ from the index, or independent variation in $q$.", true,
           'logit 的优势比把份额变成线性指数，两个票价点恰好给出两条线性方程。加入 $\\gamma q$ 后方程数不变而未知数增加，识别从点退化；而且价格与服务的共同变动会被全部记在 $\\beta$ 上，这正是“更多票价点不等于外生性”。',
           'The logit odds turn shares into a linear index, and two fare points give exactly two linear equations. Adding $\\gamma q$ leaves the equation count unchanged while increasing the unknowns, so identification degrades; and joint movement of price and service is loaded entirely onto $\\beta$. More fare support is not exogeneity.'],
          ['两个观测、两个未知数，所以加入服务质量项后仍然点识别 $\\alpha,\\beta,\\gamma$。',
           'Two observations and two unknowns, so adding a service-quality term still point identifies $\\alpha,\\beta,\\gamma$.', false,
           '观测数不等于方程数：每个票价点只贡献一条线性方程，加入 $\\gamma q$ 后未知数是三个，方程仍是两条。把“两个方程”与“两个未知数”混淆，忽略了两点斜率还会吸收 $q$ 的变动。',
           'Observation count is not equation count: each fare point contributes one linear equation, so with $\\gamma q$ there are three unknowns and still two equations. Confusing two equations with two unknowns also ignores that the two-point slope absorbs movement in $q$.'],
          ['未观测服务质量只是测量噪声，因此 $\\beta$ 仍然一致，无需额外限制。',
           'Unobserved service quality is just measurement noise, so $\\beta$ stays consistent and no further restriction is needed.', false,
           '这是把遗漏变量当成经典测量噪声。$q$ 进入效用指数且与价格相关时，误差项与回归量相关，忽略它带来偏误而非仅损失精度；这正是内生性问题。',
           'This treats an omitted variable as classical measurement noise. When $q$ enters the utility index and is correlated with price, the error is correlated with the regressor, so omitting it biases the estimate rather than merely losing precision — the endogeneity problem.'],
          ['再多观测几个票价点就能恢复因果票价响应，不需要别的限制。',
           'Observing a few more fare points recovers the causal fare response without any further restriction.', false,
           '更多价格支撑能改进拟合与支持，但不提供外生性：只要票价仍在回应未观测的服务质量或需求冲击，增加价格点只是增加内生变异的数量，斜率仍然混入 $q$ 的效应。',
           'More price support improves fit and support but supplies no exogeneity: as long as fares still respond to unobserved service quality or demand shocks, extra price points only add more endogenous variation, and the slope still mixes in the effect of $q$.']
        ]],
        ['q', {
          zh: '**1.8（代数与识别）** 效用指数可以带一个在基线与拟议环境中相同的平移成分 $\\mu$，即 $s(p)=\\Lambda(\\alpha-\\beta p-\\mu)$。请构造两个观测等价、且在 $p=2$ 处给出相同目标的参数取值。解释为什么参数不可识别并不必然导致目标不可识别。',
          en: '**1.8 (Algebra and identification)** The index may carry a location component $\\mu$ that is identical in the baseline and the proposed environment, $s(p)=\\Lambda(\\alpha-\\beta p-\\mu)$. Construct two observationally equivalent parameter values that give the same target at $p=2$. Explain why parameter nonidentification need not imply target nonidentification.'
        }, [
          ['把指数扩展一个在两个环境下完全相同的平移成分 $\\mu$：$s(p)=\\Lambda(\\alpha-\\beta p-\\mu)$。基线观测只识别差 $\\alpha-\\mu$，于是 $(\\alpha,\\beta,\\mu)=(0.5,0.5,0)$ 与 $(1.0,0.5,0.5)$ 都满足 $\\alpha-\\mu=\\beta=0.5$，因而观测等价；两者在 $p=2$ 处都给出 $\\tau=\\Lambda(\\alpha-\\mu-2\\beta)=\\Lambda(-0.5)\\approx0.3775$。',
           'Extend the index by a shift component $\\mu$ that is identical in both environments: $s(p)=\\Lambda(\\alpha-\\beta p-\\mu)$. The baseline observation identifies only the difference $\\alpha-\\mu$, so $(\\alpha,\\beta,\\mu)=(0.5,0.5,0)$ and $(1.0,0.5,0.5)$ both satisfy $\\alpha-\\mu=\\beta=0.5$ and are observationally equivalent; both give $\\tau=\\Lambda(\\alpha-\\mu-2\\beta)=\\Lambda(-0.5)\\approx0.3775$ at $p=2$.', true,
           '参数不可识别指 $\\Theta_I(P_0)$ 含多个点；目标可识别指 $\\tau(\\theta,e^1)$ 在该集合上取同一值。平移成分 $\\mu$ 不被任何份额定值（位置归一化），但它同时进入基线与反事实指数，于是从两者之差中消掉。注意：在只含 $\\alpha,\\beta$ 的版本里识别集恰是射线 $\\alpha=\\beta$，而 $\\Lambda(-\\beta)$ 关于 $\\beta$ 严格单调，所以这个构造必须借助一个观测无法定值的平移成分；它正说明识别是映射 $\\theta\\mapsto P_{\\theta,e^0}$ 的性质，目标可以在等价类上取常值。',
           'Parameter nonidentification means $\\Theta_I(P_0)$ has several points; target identification means $\\tau(\\theta,e^1)$ is constant on that set. The shift $\\mu$ is not pinned down by any share (location normalization) yet enters the baseline and the counterfactual index alike, so it cancels from their difference. Note that in the two-parameter version the equivalence class is exactly the ray $\\alpha=\\beta$ and $\\Lambda(-\\beta)$ is strictly monotone in $\\beta$, so the construction needs a component the observables cannot value. It shows that identification is a property of the map $\\theta\\mapsto P_{\\theta,e^0}$, and a target can be constant on an equivalence class.'],
          ['取 $(\\alpha,\\beta)=(0.5,0.5)$ 与 $(2,2)$：它们观测等价，因此也给出相同目标 $\\Lambda(-2)$。',
           'Take $(\\alpha,\\beta)=(0.5,0.5)$ and $(2,2)$: they are observationally equivalent and therefore give the same target $\\Lambda(-2)$.', false,
           '这两个结构确实观测等价（都给出基线份额 0.5），但目标不同：$\\Lambda(-0.5)\\approx0.3775$ 与 $\\Lambda(-2)\\approx0.1192$，正如教材表格所示。把观测等价误推为目标相等，正是本章要驳斥的论点。',
           'These two structures are indeed observationally equivalent (both give baseline share 0.5) but their targets differ: $\\Lambda(-0.5)\\approx0.3775$ versus $\\Lambda(-2)\\approx0.1192$, as the textbook table shows. Inferring equal targets from observational equivalence is exactly what the chapter refutes.'],
          ['参数不可识别必然意味着目标不可识别，因此只要 $\\Theta_I$ 不是单点，政策问题就没有答案。',
           'Parameter nonidentification necessarily implies target nonidentification, so a policy question has no answer whenever $\\Theta_I$ has more than one point.', false,
           '识别集是否单点与目标是否取常值是两个问题。上面的平移成分就是反例：$\\Theta_I$ 是多点集合，目标却唯一；反过来，$\\Theta_I$ 是单点时目标当然唯一。混淆两者会把可回答的问题误判为不可回答。',
           'Whether the identified set is a singleton and whether the target is constant are two separate questions. The shift component above is a counterexample: $\\Theta_I$ has many points yet the target is unique; conversely, a singleton $\\Theta_I$ trivially gives a unique target. Confusing them mislabels answerable questions as unanswerable.'],
          ['目标被点识别要求 $\\Theta_I$ 是单点。',
           'Point identification of a target requires $\\Theta_I$ to be a singleton.', false,
           '点识别目标的定义是每个观测等价结构给出同一个 $\\tau$，并不要求 $\\Theta_I$ 是单点；目标可以在一个不可识别的参数集合上取常值。要求 $\\Theta_I$ 单点是把参数识别当成目标识别的必要条件，条件过强。',
           'A target is point identified when every observationally equivalent structure gives the same $\\tau$; $\\Theta_I$ need not be a singleton, since the target may be constant on an unidentified parameter set. Requiring a singleton makes parameter identification a necessary condition for target identification, which is too strong.']
        ]],
        ['p', { zh: '**计算（Computation）**', en: '**Computation**' }],
        ['q', {
          zh: '**1.9（计算）** 运行 `code/ch01/scripts/make_textbook_outputs.py`。复现图 `fig:ch01-fare-equivalence`，并核对表 `tab:ch01-fare-counterfactual` 中的每个数字。',
          en: '**1.9 (Computation)** Run `code/ch01/scripts/make_textbook_outputs.py`. Reproduce `fig:ch01-fare-equivalence` and verify every number in `tab:ch01-fare-counterfactual`.'
        }, [
          ['脚本对满足 $\\alpha=\\beta$ 的两个结构 $(0.5,0.5)$ 与 $(2,2)$ 计算份额与票款：基线份额都是 0.500、基线票款都是 0.500；在 $p=2$ 处 $s=\\Lambda(-0.5)\\approx0.378$、$R=2\\times0.378\\approx0.755$，以及 $s=\\Lambda(-2)\\approx0.119$、$R\\approx0.238$。图中两条曲线都穿过 $(1,0.5)$，分歧只出现在记录沉默处。',
           'The script computes shares and receipts for the two structures $(0.5,0.5)$ and $(2,2)$ on the line $\\alpha=\\beta$: baseline share 0.500 and baseline receipts 0.500 for both; at $p=2$, $s=\\Lambda(-0.5)\\approx0.378$ with $R=2\\times0.378\\approx0.755$, and $s=\\Lambda(-2)\\approx0.119$ with $R\\approx0.238$. Both curves pass through $(1,0.5)$ in the figure, and they diverge only where the record is silent.', true,
           '核对的正是“同一基线、相反反事实”：结构越陡，$p=2$ 处预测的份额与票款越低；第一个结构的票款较基线上升，第二个下降。图表是把等价性与目标分歧同时可视化，而不是两次不同的拟合。',
           'What is verified is one baseline with opposing counterfactuals: the steeper structure predicts a lower share and lower receipts at $p=2$, so receipts rise relative to baseline for the first and fall for the second. The figure visualizes equivalence and target divergence together, not two different fits.'],
          ['只要脚本的优化器报告收敛，表格数字就自动被核对通过。',
           'As long as the script reports optimizer convergence, the table numbers are automatically verified.', false,
           '本章的检查对象是数值本身，不是终止标志。收敛只说明求解器停止，不保证表格里的 0.500、0.378、0.755、0.119、0.238 与公式一致；把终止标志当成数值核对会漏掉符号、索引与分母错误。',
           'The object of the check is the numbers, not the termination flag. Convergence says the solver stopped; it does not ensure that 0.500, 0.378, 0.755, 0.119, 0.238 agree with the formulas. Substituting a termination flag for a numerical check misses sign, indexing, and denominator errors.'],
          ['两条曲线在 $p=2$ 处应当收敛到接近的值，因为计算更精确会消除差异。',
           'The two curves should converge to similar values at $p=2$, because a more precise calculation removes the difference.', false,
           '差异是总体层面的非识别，不是数值误差：两个结构在观测点上完全重合，分歧来自 $\\alpha=\\beta$ 射线上的不同 $\\beta$。更精确的计算或更多样本都不会把 $\\Lambda(-0.5)$ 推向 $\\Lambda(-2)$。',
           'The difference is population-level nonidentification, not numerical error: the structures coincide at the observed point and diverge because of different $\\beta$ on the ray $\\alpha=\\beta$. A more precise computation or a larger sample will not move $\\Lambda(-0.5)$ toward $\\Lambda(-2)$.']
        ]],
        ['q', {
          zh: '**1.10（计算）** 在满足 $\\alpha=\\beta$ 的 $\\beta$ 值网格上评估份额目标与票款目标。在 $p=1.1$、$p=1.5$ 与 $p=2$ 处画出这两个目标的识别集。',
          en: '**1.10 (Computation)** Evaluate the share and receipt target along a grid of $\\beta$ values satisfying $\\alpha=\\beta$. Plot the two target identified sets at $p=1.1$, $p=1.5$, and $p=2$.'
        }, [
          ['沿 $\\alpha=\\beta$ 网格有 $s(p)=\\Lambda(\\beta(1-p))$ 与 $R(p)=p\\,s(p)$。取 $\\beta\\in[0.25,2.5]$：$p=1.1$ 时份额 $\\in[0.4378,0.4938]$、票款 $\\in[0.4816,0.5432]$；$p=1.5$ 时份额 $\\in[0.2227,0.4688]$、票款 $\\in[0.3340,0.7032]$；$p=2$ 时份额 $\\in[0.0759,0.4378]$、票款 $\\in[0.1517,0.8756]$。$p=1$ 处集合退化为单点 0.5，离观测票价越远，识别集越宽。',
           'Along the grid $\\alpha=\\beta$, $s(p)=\\Lambda(\\beta(1-p))$ and $R(p)=p\\,s(p)$. For $\\beta\\in[0.25,2.5]$: at $p=1.1$ the share is in $[0.4378,0.4938]$ and receipts in $[0.4816,0.5432]$; at $p=1.5$ the share is in $[0.2227,0.4688]$ and receipts in $[0.3340,0.7032]$; at $p=2$ the share is in $[0.0759,0.4378]$ and receipts in $[0.1517,0.8756]$. At $p=1$ the set collapses to the point 0.5, and it widens as the fare moves away from the observed one.', true,
           '因为 $\\alpha=\\beta$，指数为 $\\beta(1-p)$：$p$ 离 1 越远，同一个 $\\beta$ 的指数绝对值越大，$\\Lambda$ 的斜率差异被放大，于是等价结构之间的分歧（以及票款的放大 $p$）都变大。这正是“外推距离决定识别集宽度”的可视化。',
           'Because $\\alpha=\\beta$ the index is $\\beta(1-p)$: the farther $p$ is from 1, the larger the magnitude of the index for a given $\\beta$, so differences in the slope of $\\Lambda$ are amplified and the disagreement across equivalent structures grows (as does the receipt multiplier $p$). This is the visualization of how extrapolation distance sets the width of the identified set.'],
          ['识别集与 $p$ 无关，因为基线观测固定了 $\\alpha$ 与 $\\beta$ 的关系。',
           'The identified set does not depend on $p$, because the baseline observation fixes the relation between $\\alpha$ and $\\beta$.', false,
           '基线只固定 $\\alpha=\\beta$；目标 $\\Lambda(\\beta(1-p))$ 依赖 $p$。认为关系固定就使目标与 $p$ 无关，忽略了 $p$ 作为指数中 $\\beta$ 的乘子会改变等价类内的离散程度。',
           'The baseline fixes only $\\alpha=\\beta$; the target $\\Lambda(\\beta(1-p))$ depends on $p$. Treating a fixed relation as making the target independent of $p$ ignores that $p$ multiplies $\\beta$ in the index and thus changes the spread inside the equivalence class.'],
          ['每个 $p$ 处的份额目标都被点识别，因为 $\\Lambda$ 是严格单调函数。',
           'The share target is point identified at every $p$ because $\\Lambda$ is strictly monotone.', false,
           '严格单调说明 $\\beta\\mapsto\\Lambda(\\beta(1-p))$ 是一一映射，但 $\\beta$ 本身只在 $[0.25,2.5]$ 上被约束，因此像是一个区间；单调性把区间映成区间，而不是单点。',
           'Strict monotonicity makes $\\beta\\mapsto\\Lambda(\\beta(1-p))$ one-to-one, but $\\beta$ itself only ranges over $[0.25,2.5]$, so the image is an interval. Monotonicity maps an interval to an interval, not to a point.'],
          ['端点方向相反：$p=2$ 的识别集最窄，$p=1.1$ 的最宽。',
           'The endpoints run the other way: the set at $p=2$ is narrowest and the set at $p=1.1$ is widest.', false,
           '端点方向写反了：$p=2$ 处 $\\beta$ 的变动被放大一倍，识别集应最宽、下端点最低（0.0759），而 $p=1.1$ 处最窄。',
           'The endpoints are reversed: at $p=2$ the variation in $\\beta$ is doubled, so the set should be widest with the lowest endpoint (0.0759), while $p=1.1$ gives the narrowest set.']
        ]],
        ['q', {
          zh: '**1.11（计算）** 在效用指数中加入服务质量响应 $q(p)=q_0+\\gamma R(p)$。对若干 $\\gamma$ 值解出客流与票款的不动点。说明是哪个额外假设产生了这项计算。',
          en: '**1.11 (Computation)** Add a service-quality response $q(p)=q_0+\\gamma R(p)$ to the utility index. For several values of $\\gamma$, solve the fixed point for ridership and receipts. State which additional assumption created this calculation.'
        }, [
          ['票款 $R=p\\,s(p)$，而 $s(p)=\\Lambda(\\alpha-\\beta p+\\delta\\,q(p))$，代入得 $R=p\\,\\Lambda(\\alpha-\\beta p+\\delta q_0+\\delta\\gamma R)$：这是 $R=g(R)$ 的不动点方程，用迭代或求根求解，同时得到客流 $s(p)$。额外假设是收拢（closure）：一条把票价收入映射为服务质量的预算或服务规则 $q=q_0+\\gamma R$，以及质量以系数 $\\delta$ 稳定地进入效用。',
           'Receipts are $R=p\\,s(p)$ with $s(p)=\\Lambda(\\alpha-\\beta p+\\delta\\,q(p))$, so $R=p\\,\\Lambda(\\alpha-\\beta p+\\delta q_0+\\delta\\gamma R)$: a fixed-point equation $R=g(R)$ solved by iteration or root finding, which also delivers the ridership $s(p)$. The extra assumption is closure: a budget or service rule $q=q_0+\\gamma R$ mapping fare revenue into service quality, plus a stable coefficient $\\delta$ through which quality enters utility.', true,
           '$q$ 是均衡结果而非原语：一旦服务随票款变化，反事实必须把预算与服务规则同需求一起解出，否则就是在比较两个内部不一致的环境。$\\gamma=0$ 退化为本章的固定服务质量情形；$\\gamma\\ne0$ 时份额与票款互相决定，因此需要不动点。',
           '$q$ is an equilibrium outcome rather than a primitive: once service responds to receipts, the counterfactual must solve the budget and service rule together with demand, or it compares two internally inconsistent environments. $\\gamma=0$ collapses to the fixed-service case of this chapter; with $\\gamma\\ne0$ share and receipts determine each other, hence the fixed point.'],
          ['直接使用基线票款 $R_0$ 代入 $q(p)$ 即可，不需要解不动点。',
           'Simply substitute the baseline receipts $R_0$ into $q(p)$; no fixed point is needed.', false,
           '这正是把结果当原语：政策改变票价后 $R$ 会变，若用旧票款定服务质量，就固定了一个由方程决定的内生对象，得到的份额与票款不自洽。',
           'This treats an outcome as a primitive: receipts change once the fare changes, so using the old receipts to set service quality fixes an equation-determined endogenous object and yields shares and receipts that are mutually inconsistent.'],
          ['额外假设只涉及偏好：效用中要有质量项，与供给或预算无关。',
           'The extra assumption concerns preferences only: utility must contain a quality term, with no supply or budget content.', false,
           '质量项本身是偏好面，但让 $q$ 随 $R$ 变化的方程是一条供给或预算规则，属于闭包。没有它，$q(p)$ 只是外生给定的函数，计算中不会出现不动点。',
           'The quality term is preference-side, but the equation making $q$ depend on $R$ is a supply or budget rule and belongs to closure. Without it, $q(p)$ is an externally given function and no fixed point arises.'],
          ['因为 $\\gamma$ 由研究者选定，它不影响目标，所以可以任意取值。',
           'Because $\\gamma$ is chosen by the researcher it does not affect the target, so any value will do.', false,
           '作为反事实情景参数，$\\gamma$ 决定质量对收入的响应强度，从而改变份额与票款；把它当作无关常数会掩盖“结果随服务规则变化”这一实质。它是否算结构参数要另行论证，但它显然影响目标。',
           'As a counterfactual scenario parameter, $\\gamma$ sets how strongly quality responds to revenue and therefore changes shares and receipts. Treating it as irrelevant hides that the answer depends on the service rule. Whether it counts as a structural parameter is a separate question; its effect on the target is not.']
        ]],
        ['p', { zh: '**研究设计（Research design）**', en: '**Research design**' }],
        ['q', {
          zh: '**1.12（研究设计）** 设计一个能把票价响应与服务质量响应分开的数据收集或研究设计。写明变异来源、观测规则与剩余的维持性不变假设。',
          en: '**1.12 (Research design)** Design a data collection or research design that separates fare and service-quality responses. Name the variation, the observation rule, and the remaining invariance assumptions.'
        }, [
          ['变异：分走廊交错实施的票价调整，并在设计上把服务频率与运力固定；或同时利用两类变异——一个只改变票价的成本冲击，以及一次独立排班的服务变更。观测规则：把交通卡出行记录与车辆定位、排班记录按走廊与日期匹配，得到实际的 $p$、$q$ 与选择。剩余不变假设：稳定的票价敏感度、稳定的冲击分布、可比人群（抽样与人口构成不变）、固定选择集。',
           'Variation: a staggered fare change implemented corridor by corridor, with frequency and capacity held fixed by design; or two sources together — a cost shock that moves fares only, and an independent schedule change. Observation rule: match fare-card trip records to vehicle-location and schedule records by corridor and date to obtain realized $p$, $q$, and choices. Remaining invariance assumptions: stable fare sensitivity, a stable shock distribution, a comparable population (unchanged sampling and composition), and a fixed choice set.', true,
           '设计要做的就是让价格与质量在数据中不共同移动：分段票价提供价格变异，排班记录提供质量变异，两者匹配后才可能把 $\\beta$ 与 $\\delta$ 分开。剩余的假设必须逐条写明，因为政策不变性是主张的一部分，基线证据只能估计模型之下的对象。',
           'The design must keep price and quality from moving together in the data: staggered fares supply price variation and schedule records supply quality variation, and only after matching can $\\beta$ and $\\delta$ be separated. The remaining assumptions must be listed because policy invariance is part of the claim; baseline evidence only estimates an object under the model.'],
          ['直接用同一时点上不同走廊的票价横截面差异，不需要控制服务质量。',
           'Use cross-sectional fare differences across corridors at a point in time without controlling for service quality.', false,
           '票价与服务在走廊间高度相关（高票价走廊往往服务更好），横截面差异会把质量效应记到价格系数上。没有把二者分开的变异，估计出的仍是混合响应。',
           'Fares and service quality are strongly correlated across corridors (higher-fare corridors often have better service), so the cross-sectional difference loads the quality effect onto the price coefficient. Without variation that separates them, the estimate remains a mixture.'],
          ['用一次“票价上涨同时提高发车频率”的前后对比来识别票价效应。',
           'Identify the fare effect from a single before-after comparison in which the fare rose while frequency also rose.', false,
           '两个变化同时发生，前后对比只能识别它们的合并效应；缺少能分离二者的额外变异或限制时，因果票价响应不可识别。',
           'Two changes occur together, so the before-after comparison identifies only their combined effect; without additional variation or a restriction separating them, the causal fare response is not identified.'],
          ['由于票价不能随机分配，不存在任何能把票价与服务分开的设计。',
           'Because fares cannot be randomized, no design can separate fare from service.', false,
           '随机化不是唯一来源：制度性成本冲击、行政规则触发的价格跳变、交错实施等都能提供价格变异；把“不能随机”当成“不可识别”，忽略了准实验设计。',
           'Randomization is not the only source: institutional cost shocks, price jumps triggered by administrative rules, and staggered implementation all provide price variation. Reading cannot randomize as cannot identify overlooks quasi-experimental designs.']
        ]],
        ['q', {
          zh: '**1.13（研究设计）** 选择一个“完整结构模型帮助不大”的局部政策问题。说明更窄的设计能识别什么，以及哪些更广的反事实落在它的范围之外。',
          en: '**1.13 (Research design)** Choose a local policy question for which a full structural model would add little. State what a narrower design can identify and which broader counterfactuals remain outside its scope.'
        }, [
          ['问题：某走廊下个月一次小幅、临时的票价调整对客流的影响。更窄的设计（围绕票价变动日的前后对比或断点设计）识别 $p^0$ 附近可信的局部响应；它无法给出从未观测票价下的客流与票款、永久性票价规则（居住地与车辆保有会调整）、或服务质量与供给内生响应下的反事实。',
           'Question: the ridership effect of a small, temporary fare change on one corridor next month. A narrower design — a before-after contrast or a regression-discontinuity around the change date — identifies a credible local response near $p^0$. It cannot deliver ridership and receipts at a never-observed fare, permanent fare rules (residence and car ownership adjust), or counterfactuals with endogenous service quality and supply response.', true,
           '当目标只要求观测支撑附近的局部效应时，可信设计就够了；一旦目标要求外推、福利、行动变化或内生响应，才需要更多结构。写明“范围之外”的反事实，等于把目标陈述写完整。',
           'When the target is only a local effect near the observed support, a credible design suffices; more structure earns its keep once the target demands extrapolation, welfare, altered actions, or endogenous responses. Naming the out-of-scope counterfactuals completes the target statement.'],
          ['任何政策问题都必须用完整结构模型，否则结论不可信。',
           'Every policy question requires a full structural model, or the conclusion is unreliable.', false,
           '本章明确说完整结构模型不是每个问题的默认答案；当目标是可信变异覆盖的局部效应时，更窄的设计可以识别它。把所有问题都升级为结构模型是过度建模。',
           'The chapter states that a full structural model is not the default answer to every question; when the target is a local effect covered by credible variation, a narrower design identifies it. Upgrading every question to a structural model is over-modeling.'],
          ['上述局部设计同时能给出福利变化与永久政策下的客流。',
           'The local design above also delivers welfare changes and ridership under a permanent policy.', false,
           '局部设计识别的是观测环境附近的响应，不含效用到货币的映射（福利），也不含长期人口与车辆保有的调整；把它说成能回答这些，是把目标范围夸大了。',
           'The local design identifies a response near the observed environment; it contains no utility-to-money mapping (welfare) and no long-run adjustment of population or car ownership. Claiming otherwise exaggerates the scope of the estimand.'],
          ['更窄的设计什么也识别不了，因为没有模型解释机制。',
           'A narrower design identifies nothing because no model explains the mechanism.', false,
           '识别不要求完整的机制模型：可信的设计变异可以识别处理效应或局部响应。把“不能回答所有问题”误读为“什么都不能回答”是另一个极端。',
           'Identification does not require a complete mechanism model: credible design variation can identify a treatment effect or a local response. Reading cannot answer everything as answers nothing is the opposite error.']
        ]],
        ['q', {
          zh: '**1.14（研究设计）** 为 `eq:ch01-mnl-preview` 中的三备选问题准备一页模型卡。要包含价格、匹配质量度量与未观测效用冲击。',
          en: '**1.14 (Research design)** Prepare a one-page model card for the three-alternative choice problem in `eq:ch01-mnl-preview`. Include prices, a match-quality measure, and an unobserved utility shock.'
        }, [
          ["主体 = 每个模拟人；备选 = $\\{0,1,2\\}$，替代 0 是参照常数（不是零价外部选项）；时机 = 单次选择；信息 = 决策者观测 $\\varepsilon_{ij}$，研究者只观测 $X_i$ 与 $Y_i$；目标函数 = 最大化 $U_{ij}=X_{ij}^{\\top}\\beta+\\varepsilon_{ij}$；潜在变量 = 未观测冲击 $\\varepsilon_{ij}$ 与未建模的品味异质性；行为规则 = MNL 概率 $P_{ij}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$；观测规则 = 记录 $X_i$（含匹配质量 $q_{ij}$ 与价格 $p_{ij}$）与选择 $Y_i$；政策切入点 = 价格乘子 $p_{i1}(m)=m p_{i1}$ 进入效用指数；目标 = 反事实份额、预期票款与消费者剩余。",
           "Agent = each simulated person; alternatives = $\\{0,1,2\\}$ with alternative 0 as the reference constant (not a zero-price outside option); timing = one choice; information = the agent observes $\\varepsilon_{ij}$ while the researcher observes only $X_i$ and $Y_i$; objective = maximize $U_{ij}=X_{ij}^{\\top}\\beta+\\varepsilon_{ij}$; latent variables = the unobserved shock $\\varepsilon_{ij}$ and unmodelled taste heterogeneity; behavior rule = the MNL probabilities $P_{ij}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$; observation rule = record $X_i$ (including match quality $q_{ij}$ and price $p_{ij}$) and the choice $Y_i$; policy entry point = a price multiplier $p_{i1}(m)=m p_{i1}$ inside the utility index; target = counterfactual shares, expected receipts, and consumer surplus.", true,
           '模型卡的作用是在估计之前把数据生成过程的每一行填满。把观测规则与政策切入点写清楚，才能区分经济结果 $Y$ 与被记录变量 $Z$，也才能说明反事实改变的是哪一个方程。',
           'A model card fills every row of the data-generating process before estimation. Stating the observation rule and the policy entry point separates the economic outcome $Y$ from the recorded variable $Z$ and identifies which equation the counterfactual changes.'],
          ['把替代 0 写成零价外部选项，因为它的常数被省略了。',
           'Write alternative 0 as a zero-price outside option because its constant is omitted.', false,
           '省略常数只是位置归一化，说明其余常数相对替代 0 解释；模拟器给三个备选都设了正价格，替代 0 并不是零价外部选项。这样写会把模拟设计没有的制度内容强加给它。',
           'Omitting the constant is only location normalization; it makes the other constants relative to alternative 0. The simulator gives all three alternatives positive prices, so alternative 0 is not a zero-price outside option. Writing it as one manufactures institutional content the design does not contain.'],
          ['模型卡只需列出效用函数与估计量，观测规则可以省略。',
           'The card only needs the utility function and the estimator; the observation rule can be omitted.', false,
           '省略观测规则，就无法说明数据里的 $Z$ 与经济结果 $Y$ 是否一致（调查可能漏掉偶发出行者，行政档案可能缺少完整选择集）。似然或矩条件必须匹配 $Z$。',
           'Without the observation rule there is no way to say whether the recorded $Z$ matches the economic outcome $Y$ (a survey may omit occasional riders; an administrative file may lack the full choice set). The likelihood or moment condition must match $Z$.'],
          ['把 $\\varepsilon_{ij}$ 解释为决策错误，因此模型需要额外的“犯错概率”参数。',
           'Interpret $\\varepsilon_{ij}$ as a decision error, so the model needs an extra mistake-probability parameter.', false,
           '标准解释是决策者知道全部相关效用，研究者只观测到其中一部分；未观测冲击不是错误。加入犯错概率会改变模型的经济含义，并引入本章没有声明的额外结构。',
           'The standard interpretation is that the agent knows the full relevant utility while the researcher observes only part of it; the shock is not an error. Adding a mistake probability changes the economics of the model and introduces structure the chapter never declares.']
        ]],
        ['co', 'extra', { zh: '**勘误（本站按改正版呈现）。** 原习题 1.8 要求“构造两个观测等价、且在 $p=2$ 处给出相同目标的参数取值”，但在两参数二元 logit $s(p)=\\Lambda(\\alpha-\\beta p)$ 下该构造并不存在：基线观测把识别集压成射线 $\\alpha=\\beta$，而 $p=2$ 的目标 $\\Lambda(\\alpha-2\\beta)=\\Lambda(-\\beta)$ 关于 $\\beta$ 严格单调，任何两个不同的观测等价取值都给出不同的目标（$(0.5,0.5)$ 给 $0.3775$，$(2,2)$ 给 $0.1192$）。改正版在指数中显式加入一个在基线与拟议环境中相同的平移成分 $\\mu$，即 $s(p)=\\Lambda(\\alpha-\\beta p-\\mu)$，此时 $(\\alpha,\\beta,\\mu)=(0.5,0.5,0)$ 与 $(1.0,0.5,0.5)$ 观测等价且都给出 $\\Lambda(-0.5)\\approx0.3775$。', en: '**Erratum (this site follows the corrected version).** Exercise 1.8 asked to “construct two observationally equivalent parameter values that give the same target at $p=2$”, but in the two-parameter binary logit $s(p)=\\Lambda(\\alpha-\\beta p)$ no such construction exists: the baseline observation collapses the identified set to the ray $\\alpha=\\beta$, and the $p=2$ target $\\Lambda(\\alpha-2\\beta)=\\Lambda(-\\beta)$ is strictly monotone in $\\beta$, so any two distinct observationally equivalent values give different targets ($(0.5,0.5)$ gives $0.3775$, $(2,2)$ gives $0.1192$). The corrected version explicitly adds a location component $\\mu$ identical in the baseline and the proposed environment, $s(p)=\\Lambda(\\alpha-\\beta p-\\mu)$, under which $(\\alpha,\\beta,\\mu)=(0.5,0.5,0)$ and $(1.0,0.5,0.5)$ are observationally equivalent and both give $\\Lambda(-0.5)\\approx0.3775$.' }]
      ] },
    { id: 's10', t: { zh: '注释与延伸阅读', en: 'Notes and further reading' },
      bl: [
        ['p', { zh: '教材的“注释与延伸阅读”给出两条线索。第一条关于政策预测与结构计量：Marschak（1953）给出面向政策预测的经济测量的早期表述；Lucas（1976）研究当被估计的关系随政策规则改变而失效时政策评估的失败；Heckman 与 Vytlacil（2007）以及 Heckman（2010）比较政策评估的因果方法与结构方法。第二条关于结构计量的实践与争论：Reiss 与 Wolak（2007）讨论产业组织中的结构计量实践；Keane（2010）为结构方法给出论证并讨论常见反对意见；Matzkin（2007）综述非参数识别；Wolpin（2013）研究当经济限制微弱或缺失时推断的限度。',
           en: 'The chapter notes and further reading develop two threads. The first concerns policy prediction and structural measurement: Marschak (1953) provides an early formulation of economic measurement for policy prediction; Lucas (1976) studies the failure of policy evaluation when estimated relationships change with the policy rule; Heckman and Vytlacil (2007) and Heckman (2010) compare causal and structural approaches to policy evaluation. The second concerns structural econometric practice and its critics: Reiss and Wolak (2007) survey structural work in industrial organization; Keane (2010) argues for structural approaches and discusses common objections; Matzkin (2007) surveys nonparametric identification; and Wolpin (2013) studies the limits of inference when economic restrictions are weak or absent.' }],
        ['ul', [
          { zh: 'Marschak, J.（1953）《Economic Measurements for Policy and Prediction》，收入 Hood, W. C. 与 Koopmans, T. C. 编《Studies in Econometric Method》，John Wiley & Sons，1–26：给出面向政策预测的经济测量的早期表述，是不变性与政策预测讨论的起点。',
            en: 'Marschak, J. (1953), “Economic Measurements for Policy and Prediction”, in Hood, W. C. and Koopmans, T. C. (eds.), Studies in Econometric Method, John Wiley & Sons, 1–26: an early formulation of economic measurement for policy prediction, the starting point for the invariance and policy-prediction discussion.' },
          { zh: 'Lucas, R. E., Jr.（1976）《Econometric Policy Evaluation: A Critique》，《Carnegie-Rochester Conference Series on Public Policy》1，19–46：说明绑定在某一政策规则上的被估计关系在该规则改变时会失效。',
            en: 'Lucas, R. E., Jr. (1976), “Econometric Policy Evaluation: A Critique”, Carnegie-Rochester Conference Series on Public Policy 1, 19–46: shows why an estimated relationship tied to one policy rule fails when the rule changes.' },
          { zh: 'Heckman, J. J. 与 Vytlacil, E. J.（2007）《Econometric Evaluation of Social Programs, Part I: Causal Models, Structural Models and Econometric Policy Evaluation》，收入《Handbook of Econometrics》第 6B 卷（第 70 章），Elsevier：在同一框架内比较结构模型与因果模型的政策评估。',
            en: 'Heckman, J. J. and Vytlacil, E. J. (2007), “Econometric Evaluation of Social Programs, Part I: Causal Models, Structural Models and Econometric Policy Evaluation”, in Handbook of Econometrics, vol. 6B, ch. 70, Elsevier: compares causal and structural approaches to policy evaluation within one framework.' },
          { zh: 'Heckman, J. J.（2010）《Building Bridges between Structural and Program Evaluation Approaches to Evaluating Policy》，《Journal of Economic Literature》48(2)，356–398：比较因果与结构两种政策评估路径，并讨论二者的衔接。',
            en: 'Heckman, J. J. (2010), “Building Bridges between Structural and Program Evaluation Approaches to Evaluating Policy”, Journal of Economic Literature 48(2), 356–398: compares the two approaches to policy evaluation and discusses how they connect.' },
          { zh: 'Reiss, P. C. 与 Wolak, F. A.（2007）《Structural Econometric Modeling: Rationales and Examples from Industrial Organization》，收入《Handbook of Econometrics》第 6A 卷（第 64 章），Elsevier，4277–4415：讨论产业组织中的结构计量实践。',
            en: 'Reiss, P. C. and Wolak, F. A. (2007), “Structural Econometric Modeling: Rationales and Examples from Industrial Organization”, in Handbook of Econometrics, vol. 6A, ch. 64, Elsevier, 4277–4415: a discussion of structural econometric practice in industrial organization.' },
          { zh: 'Keane, M. P.（2010）《Structural vs. Atheoretic Approaches to Econometrics》，《Journal of Econometrics》156(1)，3–20：为结构方法给出论证，并讨论常见反对意见。',
            en: 'Keane, M. P. (2010), “Structural vs. Atheoretic Approaches to Econometrics”, Journal of Econometrics 156(1), 3–20: presents an argument for structural approaches and discusses common objections.' },
          { zh: 'Matzkin, R. L.（2007）《Nonparametric Identification》，收入《Handbook of Econometrics》第 6B 卷（第 73 章），Elsevier，5307–5368：综述非参数识别。',
            en: 'Matzkin, R. L. (2007), “Nonparametric Identification”, in Handbook of Econometrics, vol. 6B, ch. 73, Elsevier, 5307–5368: surveys nonparametric identification.' },
          { zh: 'Wolpin, K. I.（2013）《The Limits of Inference without Theory》，MIT Press：研究当经济限制微弱或缺失时推断的限度。',
            en: 'Wolpin, K. I. (2013), The Limits of Inference without Theory, MIT Press: studies the limits of inference when economic restrictions are weak or absent.' }
        ]]
      ] }
  ],
  tail: [
    ['co', 'takeaway', { zh: '· 政策预测需要的不只是一条拟合曲线，而是：定义明确的目标、观测规则、识别性变异的来源、以及对“环境变化时什么保持稳定”的说明。\n· 识别是“总体映射在给定假设下是否一一”的性质；估计是样本规则；两者都先于数值。\n· “结构性”永远是相对于一类政策环境的相对称谓。\n· 反事实 = 改变 $e$ 并重新求解模型，而不是按政令改系数。', en: '· A structural answer needs more than a fitted curve: a defined population, an observation rule, identifying variation, and an account of what stays invariant. · Identification is a population property under stated assumptions; estimation is a sample rule; both precede computation. · “Structural” is relative to a policy class. · A counterfactual changes $e$ and re-solves the model — it does not decree new coefficients.' }],
    ['p', { zh: '下一章把同一个模型从效用比较一路带到估计出的反事实。第三至六章再回过头来审视：是哪条限制识别了这个答案？它能否在政策变化后仍然可信？', en: 'The next chapter carries one model from utility comparisons to an estimated counterfactual. Chapters 3–6 then examine which restrictions identify that answer and whether they remain credible when the policy changes.' }]
  ]
};

/* ============================================================ Ch02 */
window.SE_P['02'] = {
  tl: { zh: '当预测遇到检票闸机：多项 Logit', en: 'When the forecast meets the fare gate: multinomial logit' },
  sub: { zh: '从随机效用模型到选择概率、似然、估计与反事实 —— 完整走通一个 MNL 项目。', en: 'From a random utility model to choice probabilities, likelihood, estimation, and counterfactuals — one complete MNL project.' },
  lead: [
    ['lead', { zh: '到 1975 年，BART 已不再是一张规划图上的备选方案。用 1972 年数据估计的多项 Logit（MNL）模型，代入 1975 年通勤者面对的时间与成本后，预测 BART 份额 6.4%，观测份额 6.2%——单独看，是一次干净的命中。同一张表里的第二个比较却没那么好：模型预测公共交通整体份额 21.3%，观测为 18.4%；跨方式替代的分配也有偏，尤其涉及步行可达的备选方案。McFadden 指出两个可能来源：IIA 限制，以及对步行口味异质性刻画不全。**同一个拟合模型，可以一个总量预测得很准，同时在“谁转向了谁”上理解错误。**', en: 'By 1975 BART was no longer an alternative on a planning map. An MNL model estimated on pre-BART (1972) choices and evaluated at 1975 travel times and costs predicted a 6.4% BART share; the observed share was 6.2% — read alone, a clean success. The same table also shows a 21.3% predicted transit share against 18.4% observed, with misplaced cross-mode movement, especially for walk-access alternatives. McFadden pointed to IIA and to incomplete accounts of heterogeneous tastes for walking. One fitted model can forecast one aggregate closely and still misunderstand who switches to what.' }],
    ['co', 'motivation', { zh: '本章的数值练习用模拟样本当实验室（$N=20{,}000$，seed 20260831）：三个中性标签备选、每人有价格与匹配质量的变异。它要检验概率公式、似然、优化器与反事实的实现——**不是对 BART 研究的重建**。', en: 'The numerical project in this chapter uses a simulated sample ($N=20{,}000$, seed 20260831) with three neutral alternatives and person-level variation in price and match quality: a laboratory for the probability formula, the likelihood, the optimizer, and the counterfactual — not a reconstruction of the BART study.' }]
  ],
  secs: [
    { id: 's1', t: { zh: '随机效用模型与两种归一化', en: 'The random utility model and two normalizations' },
      bl: [
        ['p', { zh: '模型给每个人、每个备选一个效用 $U_{ij}=V_{ij}+\\varepsilon_{ij}$，其中 $V_{ij}=X_{ij}^{\\top}\\beta$ 为系统效用；个人选择 $Y_i\\in\\argmax_{j\\in\\{0,1,2\\}}\\{V_{ij}+\\varepsilon_{ij}\\}$。决策者选择时看得到冲击；研究者只观测 $X_i$ 与 $Y_i$。一个系统效用很低却被选中的实现并不等于“犯错”——未观测冲击也进入了比较。模拟设计里 $X_{ij}=(\\ind\\{j=1\\},\\ind\\{j=2\\},q_{ij},p_{ij})^{\\top}$（$q$ 为匹配质量、$p$ 为价格），真实系数 $\\beta_0=(0.6,-0.25,0.9,-1.1)^{\\top}$，价格按构造与效用冲击独立。', en: 'Each person and alternative carries utility $U_{ij}=V_{ij}+\\varepsilon_{ij}$ with $V_{ij}=X_{ij}^{\\top}\\beta$; the person chooses $Y_i\\in\\argmax_{j}\\{V_{ij}+\\varepsilon_{ij}\\}$. The agent observes the shocks; the researcher observes only $X_i$ and $Y_i$. A realized choice with low systematic utility is not a mistake. In the simulated design $X_{ij}=(\\ind\\{j=1\\},\\ind\\{j=2\\},q_{ij},p_{ij})^{\\top}$ (match quality and price) with true $\\beta_0=(0.6,-0.25,0.9,-1.1)^{\\top}$; price is independent of the shock by construction.' }],
        ['p', { zh: '模拟数据的构造细节如下：$q_{ij}$ 独立地抽自标准正态分布；价格的备选特定基准为 $(1.0,1.4,1.8)$，加上标准差为 0.12 的独立正态噪声，并以 0.2 为下界；随后按 MNL 概率抽出选择。这一构造使价格按设计独立于效用冲击。', en: 'The simulated data are constructed as follows: $q_{ij}$ is drawn independently from a standard normal distribution; price has alternative-specific bases $(1.0,1.4,1.8)$ plus independent normal noise with standard deviation 0.12, with a lower bound of 0.2; choices are then drawn from the MNL probabilities. The construction makes price independent of the utility shock by design.' }],
        ['p', { zh: '离散选择只揭示效用的排序，不揭示效用的原点。对任意个人常数 $c_i$，$\\argmax_j\\{U_{ij}+c_i\\}=\\argmax_j U_{ij}$。因此设定中省略备选 0 的常数，备选 1、2 的常数都相对备选 0 解释。', en: 'Discrete choices reveal utility rankings, not an absolute origin. For any person-specific $c_i$, $\\argmax_j\\{U_{ij}+c_i\\}=\\argmax_j U_{ij}$; the specification therefore omits an alternative-0 constant and interprets the other constants relative to it.' }],
        ['co', 'formal', { zh: "**位置不变性**：给每个备选的系统效用加同一个有限常数，不改变任何 MNL 概率（$e^{c_i}$ 从分子分母同时约去）。**尺度归一化**：写 $U=X^{\\top}b+\\sigma e$，选择概率取决于 $\\frac{b}{\\sigma}$；标准 MNL 固定 Type I 极值冲击的尺度，在“归一化效用单位”里估计系数。数据不分别估计冲击方差。", en: "**Location invariance**: adding the same finite number to every alternative’s systematic utility leaves every MNL probability unchanged (the $e^{c_i}$ cancels). **Scale normalization**: with $U=X^{\\top}b+\\sigma e$, probabilities depend on $\\frac{b}{\\sigma}$; standard MNL fixes the scale of the Type-I extreme-value shock and estimates coefficients in that normalized utility unit. The data do not estimate the shock variance separately." }],
        ['p', { zh: '被省略的参照常数与被固定的冲击尺度，移除的是行为上无关的自由度；匹配质量与价格的变异在模拟外生性条件下提供关于剩余斜率的识别。两件事解决不同的问题。', en: 'The omitted reference constant and the fixed shock scale remove behaviorally irrelevant degrees of freedom; variation in match quality and price identifies the remaining slopes under the simulated exogeneity. These two operations solve different problems.' }],
        ['vis', 'logitFlow', { zh: '从效用到概率：指数化 $\\to$ 归一化', en: 'From utility to probability: exponentiate $\\to$ normalize' }, { note: { zh: '把 $V_j$ 抬高时观察概率如何流动；移除备选 2 后观察 0 与 1 之间的比值不变 —— 这就是 IIA。', en: 'Raise a $V_j$ and watch probability flow; remove alternative 2 and see the odds between 0 and 1 stay fixed — that is IIA.' } }]
      ] },
    { id: 's2', t: { zh: '哪种冲击分布给出 logit', en: 'Which shock distribution yields logit' },
      bl: [
        ['p', { zh: "一般概率为 $P_{ij}=\\Prb(\\varepsilon_{ik}-\\varepsilon_{ij}\\le V_{ij}-V_{ik},\\;\\forall k\\ne j\\mid X_i)$。给定完整协变量数组 $X_i$，假设冲击跨备选独立，并具有相同的标准 I 型极值 CDF $F(e)=\\exp\\{-e^{-e}\\}$。这一条件化是所维持外生性假设的一部分。", en: "The general probability is $P_{ij}=\\Prb(\\varepsilon_{ik}-\\varepsilon_{ij}\\le V_{ij}-V_{ik},\\;\\forall k\\ne j\\mid X_i)$. Conditional on the complete covariate array $X_i$, assume the shocks are independent across alternatives with the same standard Type-I extreme-value CDF $F(e)=\\exp\\{-e^{-e}\\}$. Conditioning is part of the maintained exogeneity assumption." }],
        ['eq', 'P_{ij}(\\beta)=\\frac{\\exp(V_{ij})}{\\sum_{k=0}^{2}\\exp(V_{ik})}', '多项 Logit 选择概率（条件 logit，McFadden 1974）', 'Multinomial logit probabilities (conditional logit)'],
        ['p', { zh: "直觉上：两个独立同分布 Gumbel 冲击之差服从 logistic 分布，所以“备选 $j$ 赢过 $k$”的概率是 $\\Lambda(V_{ij}-V_{ik})$ 形式的平滑函数；对全体 $k$ 同时成立的联合事件化简为 softmax。教材证明：先对 $\\varepsilon_{ij}=\\varepsilon$ 取条件，独立性给出被积函数 $\\prod_{k\\ne j}F(\\varepsilon+V_{ij}-V_{ik})f(\\varepsilon)$，代入极值密度 $f(\\varepsilon)=e^{-\\varepsilon}\\exp\\{-e^{-\\varepsilon}\\}$，换元 $t=e^{-\\varepsilon}$ 后积分得 $\\frac{1}{\\sum_k e^{V_{ik}-V_{ij}}}$。", en: "Intuition: the difference of two iid Gumbel shocks is logistic, so “$j$ beats $k$” has a smooth $\\Lambda(V_{ij}-V_{ik})$ form, and the joint event over all $k$ collapses to the softmax. The proof conditions on $\\varepsilon_{ij}=\\varepsilon$, uses independence to write $\\prod_{k\\ne j}F(\\varepsilon+V_{ij}-V_{ik})f(\\varepsilon)$, substitutes the EV density, changes variables to $t=e^{-\\varepsilon}$, and integrates to $\\frac{1}{\\sum_k e^{V_{ik}-V_{ij}}}$." }],
        ['deriv', [
          ['\\Prb(j\\text{ chosen}) = \\int \\prod_{k\\ne j} F(\\varepsilon + V_{ij}-V_{ik})\\, f(\\varepsilon)\\, d\\varepsilon', '对 $\\varepsilon_{ij}=\\varepsilon$ 取条件；独立性让概率相乘。', 'Condition on $\\varepsilon_{ij}=\\varepsilon$; independence turns the joint event into a product.'],
          ['= \\int e^{-\\varepsilon} \\exp\\!\\left\\{-e^{-\\varepsilon}\\sum_k e^{V_{ik}-V_{ij}}\\right\\} d\\varepsilon', '代入 $f(\\varepsilon)=e^{-\\varepsilon}\\exp\\{-e^{-\\varepsilon}\\}$ 并合并指数项。', 'Plug in the EV density and collect terms in the exponent.'],
          ['= \\int_0^\\infty \\exp\\!\\left\\{-t\\sum_k e^{V_{ik}-V_{ij}}\\right\\} dt = \\frac{1}{\\sum_k e^{V_{ik}-V_{ij}}}', '换元 $t=e^{-\\varepsilon}$；这是标准指数积分。', 'Change variables $t=e^{-\\varepsilon}$; the integral is the standard exponential one.'],
          ['P_{ij} = \\frac{\\exp(V_{ij})}{\\sum_k \\exp(V_{ik})}', '分子分母同乘 $e^{V_{ij}}$，得到 softmax 形式。', 'Multiply numerator and denominator by $e^{V_{ij}}$ to reach the softmax form.']
        ]],
        ['co', 'why', { zh: '为什么要执着于“哪种分布”？因为它决定替代结构：冲击跨备选独立 $\\Rightarrow$ 任何两个备选之间的优势比不受第三方影响（IIA）。这不是可以事后忽略的技术细节，而是模型对“谁与谁相近”的实质性主张。', en: 'Why obsess over the shock distribution? Because it determines substitution: independent shocks $\\Rightarrow$ the odds between any two alternatives ignore all others (IIA). That is not a technical footnote; it is the model’s substantive claim about which alternatives are close substitutes.' }],
        ['vis', 'gumbelEV', { zh: 'Gumbel / 极值分布与 logit 的由来', en: 'The extreme-value distribution and where logit comes from' }, { note: { zh: "左图：标准 Type I 极值密度与分布函数；右图：两个独立极值冲击之差的 CDF 恰好是 logistic 曲线 $\\Lambda(v)=\\frac{e^v}{1+e^v}$ —— “差值分布”就是选择概率的二维版本。", en: "Left: standard Type-I EV density and CDF. Right: the CDF of the difference of two iid EV shocks is exactly the logistic curve $\\Lambda(v)=\\frac{e^v}{1+e^v}$ — the difference distribution is the binary choice probability." } }],
        ['p', { zh: "数值上，$V_{ij}$ 很大时直接取指数会溢出。稳定算法先减最大值 $a_i=\\max_j V_{ij}$：$P_{ij}=\\frac{\\exp(V_{ij}-a_i)}{\\sum_k\\exp(V_{ik}-a_i)}$。公共减法不改变概率（位置不变性）。", en: "Direct exponentiation can overflow when some $V_{ij}$ is large. The stable calculation subtracts $a_i=\\max_j V_{ij}$ first: $P_{ij}=\\frac{\\exp(V_{ij}-a_i)}{\\sum_k\\exp(V_{ik}-a_i)}$. The common subtraction leaves probabilities unchanged." }],
        ['p', { zh: '教材给出第一个模拟人的完整数值例子。个人 1 的协变量矩阵为', en: 'The textbook works the first simulated person in full. Person 1’s covariate matrix is' }],
        ['table', {
          head: ['', '$\\ind\\{j=1\\}$', '$\\ind\\{j=2\\}$', '$q_{ij}$', '$p_{ij}$'],
          align: ['left', 'right', 'right', 'right', 'right'],
          rows: [
            ['$X_1$', '0', '0', '-0.31962158', '0.90614247'],
            ['', '1', '0', '-0.26098909', '1.26470281'],
            ['', '0', '1', '0.22137357', '1.81465864']
          ]
        }],
        ['p', { zh: '在 $\\beta_0$ 处，系统效用与选择概率为', en: 'At $\\beta_0$, systematic utilities and probabilities are' }],
        ['table', {
          align: ['left', 'right', 'right', 'right'],
          rows: [
            ['$V_1$', '-1.28441614', '-1.02606327', '-2.04688829'],
            ['$P_1$', '0.36214730', '0.46890674', '0.16894596']
          ]
        }],
        ['p', { zh: '实现的选择是备选 2。它的系统效用是三者中最低的，但它的总效用包含未观测冲击。', en: 'The realized choice is alternative 2. Its systematic utility is the lowest of the three, but its total utility includes the unobserved shock.' }]
      ] },
    { id: 's3', t: { zh: '似然、得分与黑塞矩阵', en: 'The likelihood, score, and Hessian' },
      bl: [
        ['p', { zh: '记 $Y_{ij}=\\ind\\{Y_i=j\\}$。跨个人条件独立给出对数似然', en: 'Let $Y_{ij}=\\ind\\{Y_i=j\\}$. Conditional independence across people gives the log likelihood' }],
        ['eq', '\\ell_N(\\beta)=\\sum_{i=1}^{N}\\sum_{j=0}^{2}Y_{ij}\\log P_{ij}(\\beta)', '对数似然：每个被选中备选的对数概率之和', 'Log likelihood: sum of log probabilities of chosen alternatives'],
        ['p', { zh: '线性系统效用下它化为 $\\ell_N(\\beta)=\\sum_i[X_{iY_i}^{\\top}\\beta-\\log\\sum_j\\exp(X_{ij}^{\\top}\\beta)]$。求导得得分', en: 'With linear systematic utility this becomes $\\ell_N(\\beta)=\\sum_i[X_{iY_i}^{\\top}\\beta-\\log\\sum_j\\exp(X_{ij}^{\\top}\\beta)]$. Differentiation gives the score' }],
        ['eq', '\\nabla_\\beta\\ell_N(\\beta)=\\sum_{i=1}^{N}\\left[X_{iY_i}-\\sum_{j=0}^{2}P_{ij}(\\beta)X_{ij}\\right]', '得分：被选备选的协变量 − 概率加权协变量', 'Score: chosen covariates minus probability-weighted covariates'],
        ['co', 'intuition', { zh: '得分把“实际选择的协变量”与“模型预期的概率加权协变量”相减；在内点极大处，这些差加总为零——模型预测的每个协变量均值恰好等于样本均值。这是估计方程，也是后面 GMM 时刻的种子。', en: 'The score compares the chosen alternative’s covariates with their probability-weighted expectations; at an interior maximum these differences sum to zero, so the model-implied means match the sample means. This is the estimating equation — and the seed of later moment conditions.' }],
        ['p', { zh: '对第一个模拟人，在 $\\beta_0$ 处的负对数似然贡献为 $-\\log(0.16894596)=1.778176$。因为实现的选择是备选 2，个人得分贡献近似为', en: 'For the first simulated person, the negative log-likelihood contribution at $\\beta_0$ is $-\\log(0.16894596)=1.778176$. Because the realized choice is alternative 2, the individual score contribution is approximately' }],
        ['table', {
          rows: [
            ['$(-0.468907, 0.831054, 0.422103, 0.586895)^T$']
          ]
        }],
        ['p', { zh: '黑塞矩阵为 $\\nabla^2_\\beta\\ell_N(\\beta)=-\\sum_i X_i^{\\top}[\\operatorname{diag}(P_i)-P_iP_i^{\\top}]X_i$，其中方括号是分类指示向量的协方差矩阵（半正定）。因此线性 MNL 的对数似然**凹**：数值上通常只有一个峰；严格凹需要没有非零参数方向只对每个人产生公共效用平移。', en: 'The Hessian is $\\nabla^2\\ell_N(\\beta)=-\\sum_i X_i^{\\top}[\\operatorname{diag}(P_i)-P_iP_i^{\\top}]X_i$; the bracket is the covariance of a categorical indicator (PSD), so linear-MNL log likelihood is concave — typically a single peak. Strict concavity fails only if some parameter direction shifts every person’s utilities by a common amount.' }],
        ['co', 'confusion', { zh: '**似然 $\\ne$ 概率。** 概率以参数为条件给出观测的机率并加总为 1；似然以已实现数据为条件、作为参数的函数，不需要加总为 1。最大似然“奖励”的是让已观测数据最可能的参数。', en: '**Likelihood $\\ne$ probability.** Probabilities condition on parameters and sum to one; the likelihood is a function of parameters given realized data and need not sum to one. MLE rewards parameters that make the observed data most probable.' }],
        ['p', { zh: '代码最小化负对数似然并解析地提供负得分。在一个记录在案的参数点上做中心有限差分核对，最大绝对偏差为 $1.80\\times10^{-6}$；回归检验允许 $2\\times10^{-4}$。导数核对比较的是同一公式的两种实现，它不评估经济设定。', en: 'The code minimizes the negative log likelihood and supplies the negative score analytically. A centered finite-difference check at a documented parameter point gives a maximum absolute discrepancy of $1.80\\times10^{-6}$; the regression test allows $2\\times10^{-4}$. A derivative check compares two implementations of the same formula; it does not assess the economic specification.' }]
      ] },
    { id: 's4', t: { zh: '估计：报告不止一个终止标志', en: 'Estimation: reporting more than a termination flag' },
      bl: [
        ['p', { zh: '教材规范运行从零出发，用带解析梯度的 BFGS 最小化负对数似然（梯度容差 $10^{-6}$，迭代上限 2000），12 次迭代收敛；负对数似然 16,597.281940（折合每人 0.829864），最大负得分分量 $8.86\\times10^{-7}$。四个分散起点（零、真值、$(1,-1,.5,-.5)$、$(-2,2,-1,2)$）到达同一目标与参数向量——这只能说明四条被搜索的路径，不是对任意结构模型全局最优的证明。', en: 'The canonical run starts at zero and minimizes negative log likelihood with BFGS and the analytic gradient (tolerance $10^{-6}$, max 2,000 iterations): convergence in 12 iterations, negative log likelihood 16,597.281940 (0.829864 per person), max score component $8.86\\times10^{-7}$. Four dispersed starts reach the same objective and parameters — evidence about four searched paths, not a proof of global optimality.' }],
        ['co', 'why', { zh: '单靠一个终止标志是不够的数值报告。同一目标要从多个起点优化；导数要用中心差分独立核对；报告的记录应保留起点、终点、目标值、得分残差与终止消息。模拟数据还能做“参数恢复”检查——把估计与已知真值比较，可暴露符号、索引、漏掉的备选或分母错误。它不能验证 MNL 对某个观测市场成立。', en: 'A single termination flag is an incomplete report. Optimize from several starts; check derivatives independently; keep starts, endpoints, objectives, score residuals, and messages. Under simulated data, parameter recovery — comparing estimates with the known truth — exposes sign, indexing, omitted-alternative, or denominator errors. It cannot validate MNL for an observed market.' }],
        ['p', { zh: '标准误用观测信息逆矩阵（模拟样本彼此独立、设定正确）。第 5 章在设定不被维持时引入 sandwich 与重抽样替代。', en: 'Standard errors use the inverse observed information under independent observations and a correct specification. Chapter 5 develops sandwich and resampling alternatives when those conditions are not maintained.' }],
        ['co', 'confusion', { zh: '**参数恢复（implementation check）$\\ne$ 经验验证。** 与真值接近只在模拟里可检验；它确认“代码在其自身数据生成过程下行为符合预期”，与“该设定描述了某个真实市场”是两回事。', en: '**Parameter recovery is an implementation check, not empirical validation.** Closeness to the truth is checkable only in simulation; it confirms the code behaves as intended under its own DGP, which is different from the specification describing an observed market.' }]
      ] },
    { id: 's5', t: { zh: 'IIA：一个份额预测准、替代结构却可能错', en: 'IIA: a share forecast can be right while substitution is wrong' },
      bl: [
        ['p', { zh: '观测份额与拟合概率的吻合到数值精度——这种吻合是“预期”的：两个备选常数使份额平衡成为得分条件的一部分。它是好的实现检查，却是很弱的模型评估结果：它不检验政策变化下的替代。标定图（按拟合概率十分位比较平均拟合概率与实现选择频率）给出更细的样本内检查。', en: 'Observed shares and fitted probabilities agree to numerical precision — expected, because the alternative constants make share balance part of the score conditions. Useful as an implementation check, it is a weak assessment result: it does not test substitution under policy change. Calibration by fitted-probability decile gives a finer in-sample check.' }],
        ['eq', '\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})', 'IIA：任意两备选的优势比与第三方无关', 'IIA: the odds between j and k ignore a third alternative'],
        ['co', 'formal', { zh: "这是“独立性”性质的直接推论：优势比只含 $j,k$ 两项。把备选 2 从选择集删除并重新归一化，0 与 1 的优势比不变（对第 1 个模拟人，$\\frac{P_1}{P_0}=1.294796$，即精确比值 $\\frac{0.46890674}{0.36214730}$；删去 2 后重归一化为 $(0.4358,0.5642)$，教材更精确地给出 $(0.435769,0.564231)$，比值仍是 1.294796）。", en: "This is the direct content of independence: the odds involve only $j$ and $k$. Removing alternative 2 and renormalizing leaves the 0-vs-1 odds fixed (for simulated person 1, $\\frac{P_1}{P_0}=1.294796$, i.e. the exact ratio $\\frac{0.46890674}{0.36214730}$; after removal the renormalized probabilities are $(0.4358,0.5642)$, given more precisely in the textbook as $(0.435769,0.564231)$, odds unchanged at 1.294796)." }],
        ['p', { zh: "共同价格系数 $\\beta_p<0$ 时，$\\frac{\\partial P_{ik}}{\\partial p_{ij}}=\\beta_p P_{ik}(\\ind\\{k=j\\}-P_{ij})$：备选 1 涨价，概率按其余备选“现有概率比例”流出——如果你认为备选 2 与备选 1 更像“近亲”（共享未观测冲击），这种成比例替代就不合理。Nested logit、multinomial probit 与随机系数 logit 以不同方式放松冲击或口味结构；第 7 章走随机系数路线。", en: "With a common $\\beta_p<0$, $\\frac{\\partial P_{ik}}{\\partial p_{ij}}=\\beta_p P_{ik}(\\ind\\{k=j\\}-P_{ij})$: probability flows out of the more expensive alternative in proportion to existing probabilities. If similar alternatives share unobserved shocks, this proportional substitution is implausible; nested logit, probit, and random-coefficients logit relax it differently (Chapter 7 takes the random-coefficients route)." }],
        ['vis', 'mnlPrices', { zh: '价格反事实：份额、票款收入与消费者剩余', en: 'Price counterfactual: shares, receipts, and consumer surplus' }, { note: { zh: '浏览器端演示（用教材模拟设计系数），复现模型形状而非书内表格数值。', en: 'Browser-side illustration using the textbook’s simulated coefficients — it reproduces the model’s shape, not the book’s tables.' } }]
      ] },
    { id: 's6', t: { zh: '只看得到份额的市场：简单 Logit 份额反演', en: 'A market seen only through shares: simple logit inversion' },
      bl: [
        ['p', { zh: "假设一个同质市场里所有消费者面对共同平均效用 $\\delta_j$，引入真正的外部选项 $j=0$ 并归一化 $\\delta_0=0$。市场份额为 $s_j=\\frac{e^{\\delta_j}}{1+\\sum_{k\\ge1}e^{\\delta_k}}$，$s_0=\\frac{1}{1+\\sum_k e^{\\delta_k}}$。与外部份额取比再取对数：", en: "Suppose one homogeneous market where consumers share mean utilities $\\delta_j$, with a genuine outside option $j=0$ normalized to $\\delta_0=0$. Shares are $s_j=\\frac{e^{\\delta_j}}{1+\\sum_{k\\ge1}e^{\\delta_k}}$ with $s_0=\\frac{1}{1+\\sum_k e^{\\delta_k}}$. Taking the ratio with the outside share and logs:" }],
        ['eq', '\\delta_j=\\log s_j-\\log s_0', '份额反演：平均效用 = 份额对数差', 'Share inversion: mean utility = log share difference'],
        ['p', { zh: '教材给出的数值例：对 $(s_0,s_1,s_2)=(0.5,0.3,0.2)$，', en: 'The textbook’s numerical example: for $(s_0,s_1,s_2)=(0.5,0.3,0.2)$,' }],
        ['table', {
          align: ['left', 'right', 'right'],
          rows: [
            ['$\\delta_1$', '$\\log(0.3)-\\log(0.5)$', '$-0.510826$'],
            ['$\\delta_2$', '$\\log(0.2)-\\log(0.5)$', '$-0.916291$']
          ]
        }],
        ['p', { zh: '函数 `invert_shares` 与 `logit_shares` 能以机器精度还原输入的份额。', en: 'The functions `invert_shares` and `logit_shares` recover the input shares to machine precision.' }],
        ['co', 'intuition', { zh: '指数函数一一 $\\Rightarrow$ 只要份额严格为正并加总为 1，反演唯一。**严格为正很重要**：有限样本计数可以产生零份额，即使总体概率为正。任意加一个小数再反演，等于按研究者自选的平滑规则改动平均效用。第 7 章的 BLP 回到零份额、未观测质量、内生价格与数值反演。', en: 'The exponential is one-to-one, so inversion is unique whenever shares are strictly positive and sum to one. Strict positivity matters: finite-sample counts can give zero shares even when population probabilities are positive. Adding an arbitrary small number imposes a researcher-chosen smoothing rule on mean utilities. Chapter 7 (BLP) returns to zero shares, unobserved quality, endogenous prices, and numerical inversion.' }],
        ['vis', 'shareInversion', { zh: '份额 $\\to$ 平均效用（并验证往返一致）', en: 'Shares $\\to$ mean utilities (and verify the round trip)' }, { note: { zh: '拖动 $s_1,s_2$（$s_0$ 为外部份额），看反演出的 $\\delta_j$；系统再把它代回份额公式以机器精度还原。', en: 'Drag $s_1,s_2$ (with outside share $s_0$) to see the recovered $\\delta_j$; the system feeds them back through the share formula to machine precision.' } }]
      ] },
    { id: 's7', t: { zh: '反事实与福利：改一个价格之后', en: 'Counterfactual and welfare: after changing one price' },
      bl: [
        ['p', { zh: "让乘子 $m$ 作用于备选 1 的价格：$p_{i1}(m)=mp_{i1}$，其余协变量、可得性、系数与冲击分布全部固定。$j$ 的平均预测份额 $\\bar s_j(m)=\\frac{1}{N}\\sum_i P_{ij}(X_i(m);\\widehat\\beta)$。在教材样本里：涨价 10% 使备选 1 份额从 0.4459 降到 0.4173；预期票款收入从 0.6213 升到 0.6391；价格翻倍则份额降到 0.1974、票款降到 0.5451——票款曲线在这个区间内有内点极大。这是人工样本与拟合设定的结果，不是关于票价定价的一般命题。", en: "Let multiplier $m$ act on alternative 1’s price, $p_{i1}(m)=mp_{i1}$, holding all else fixed; mean predicted share is $\\bar s_j(m)=\\frac{1}{N}\\sum_i P_{ij}(X_i(m);\\widehat\\beta)$. In the textbook sample a 10% increase moves alternative 1’s share from 0.4459 to 0.4173 and expected receipts from 0.6213 to 0.6391; doubling the price gives 0.1974 and 0.5451 — an interior maximum in receipts over this range. A result for this artificial sample, not a general pricing theorem." }],
        ['p', { zh: '货币度量消费者剩余需要更重的结构。把效用写成 $U_{ij}=\\widetilde V_{ij}+\\beta_p p_{ij}+\\varepsilon_{ij}$（$\\beta_p<0$）。在准线性、共同且不变的货币系数、固定极值冲击尺度下，预期最大效用的变化有货币形式', en: 'Money-metric consumer surplus needs more structure. Write $U_{ij}=\\widetilde V_{ij}+\\beta_p p_{ij}+\\varepsilon_{ij}$ ($\\beta_p<0$). Under quasilinearity, a common and invariant money coefficient, and a fixed EV scale, the change in expected maximum utility is' }],
        ['eq', '\\Delta CS_i(m)=\\frac{\\log\\sum_j\\exp V_{ij}(m)-\\log\\sum_j\\exp V_{ij}(1)}{-\\widehat\\beta_p}', 'log-sum 福利公式（MNL 消费者剩余）', 'log-sum welfare formula (MNL consumer surplus)'],
        ['p', { zh: '10% 涨价使平均消费者剩余变化为 $-0.0601$（人工价格单位）。中位数为 $-0.0577$，跨模拟人的第 5 与第 95 百分位分别为 $-0.1159$ 与 $-0.0126$。这些百分位描述横截面异质性，不是置信区间。', en: 'The 10% price increase produces mean consumer surplus change of $-0.0601$ in the artificial price unit. The median is $-0.0577$, and the 5th and 95th percentiles across simulated people are $-0.1159$ and $-0.0126$. These percentiles describe cross-sectional heterogeneity; they are not a confidence interval.' }],
        ['co', 'why', { zh: '这里有一个会反复出现的主题：**行为预测用的是相对效用；福利需要一条把效用换成钱的、被识别且政策不变的映射。** 没有货币系数（或它随收入变化）时，log-sum 公式需要修订。', en: 'A recurring theme: **behavioral prediction uses relative utility; welfare needs an identified, policy-invariant mapping from utility to money.** Without a money coefficient (or with income effects) the log-sum formula must be revised.' }],
        ['ul', [
          { zh: '消费者剩余（CS）测量的是乘车人。社会福利还需要成本、生产者结果、政府账户与外部性——本模型里一个都没有。', en: 'Consumer surplus measures riders. Social welfare would also need costs, producer outcomes, government accounts, and externalities — none appear in this model.' },
          { zh: '跨人百分位（5th/95th）描述横截面异质性，**不是置信区间**。', en: 'Cross-sectional percentiles describe heterogeneity; they are not a confidence interval.' },
          { zh: '票款不是利润（无成本方程），也不是“被融资的服务改善”（无预算规则）。', en: 'Receipts are not profit (no cost equation) nor financed service improvements (no budget rule).' }
        ]]
      ] },
    { id: 's8', t: { zh: '不确定性表里没有的东西', en: 'What the uncertainty table does not contain' },
      bl: [
        ['p', { zh: '教材对 10% 涨价做个体水平非参数 bootstrap：199 个复制（seed 20260902），每个复制重抽完整个人记录并重估模型，记录优化器状态与数值验收规则后再算政策结果。185 个返回原始成功标志，全部 199 个通过预先写好的验收规则（有限输出、概率和为 1 到 $10^{-10}$、价格系数为负、最大得分分量 $<10^{-4}$）。区间很窄，因为人工样本有 20,000 个独立记录。', en: 'The chapter runs an individual-level nonparametric bootstrap for the 10% price increase: 199 replications under seed 20260902, each resampling complete person records, reestimating, and recomputing the policy result under a prespecified numerical acceptance rule. 185 return the raw success flag; all 199 pass the acceptance rule (finite outputs, probabilities summing to one within $10^{-10}$, negative price coefficient, max |score| $<10^{-4}$). The intervals are narrow because the sample has 20,000 independent records.' }],
        ['co', 'warn', { zh: '这些区间**不覆盖**：相关效用冲击、内生价格、错误的选择集、变化中的服务质量或供给响应。那些是模型与政策范围问题，不是对同一维持设定的 bootstrap 复制能回答的。删除 14 个“警告”复制而不诊断，等于按数值方便选择 bootstrap 样本；不检查就保留，则让同一个数值问题悬而未决。', en: 'The intervals do not cover correlated shocks, endogenous prices, an incorrect choice set, changing service quality, or a supply response — model and policy-scope questions, not bootstrap replications of the same maintained specification. Deleting the fourteen warnings without diagnosis selects the sample by numerical convenience; retaining them unchecked leaves the numerical question open.' }],
        ['p', { zh: '第 5 章会系统化这条轨迹：报告的不确定性从概率求值、求导、优化、重抽样到政策计算一路累积；采样随机性、研究者引入的模拟随机性与确定性近似误差要分开处理。', en: 'Chapter 5 systematizes the trail: reported uncertainty accumulates through probability evaluation, differentiation, optimization, resampling, and the policy calculation; sampling randomness, simulation randomness, and deterministic approximation error must be treated separately.' }]
      ] },
    { id: 's9', t: { zh: '练习', en: 'Exercises' },
      bl: [
        ['p', { zh: '教材本章的练习分为四组：概念与解释、推导、代码与诊断、审计。每题给出若干选项，只有一个正确；其余选项的说明指出它错在哪里，正确选项的说明是完整的解析。', en: 'The chapter exercises fall into four groups: concepts and interpretation, derivations, code and diagnostics, and audit. Each question offers several options with exactly one correct; the explanations identify the precise error in the others, and the explanation of the correct option is the full solution.' }],
        ['p', { zh: '**概念与解释（Concepts and interpretation）**', en: '**Concepts and interpretation**' }],
        ['q', {
          zh: '**2.1（概念）** 解释为什么第 1 个模拟人实现的选择可以是备选 2，即使它的系统效用最低。',
          en: '**2.1 (Concepts)** Explain why the first simulated person realized choice can be alternative 2 even though it has the lowest systematic utility.'
        }, [
          ['选择规则是 $Y_i\\in\\argmax_j\\{V_{ij}+\\varepsilon_{ij}\\}$：决策者看得到冲击，研究者看不到。第 1 个人 $V_1=(-1.28441614,-1.02606327,-2.04688829)$，$V_{12}$ 确实最低，但总效用还含 $\\varepsilon_{12}$；只要 $V_{12}+\\varepsilon_{12}$ 超过另外两项，备选 2 就会被选中。MNL 给出的 $P_{12}=0.16894596>0$ 正说明这是模型的正常实现。',
           'The choice rule is $Y_i\\in\\argmax_j\\{V_{ij}+\\varepsilon_{ij}\\}$: the agent sees the shocks and the researcher does not. For person 1, $V_1=(-1.28441614,-1.02606327,-2.04688829)$, so $V_{12}$ is indeed lowest, but total utility also contains $\\varepsilon_{12}$; whenever $V_{12}+\\varepsilon_{12}$ exceeds the other two total utilities, alternative 2 is chosen. The MNL probability $P_{12}=0.16894596>0$ confirms that this is an ordinary realization of the model.', true,
           '系统效用最低只说明可观测部分最低，不说明总效用最低。随机效用模型把选择写成总效用的比较，未观测冲击是效用的一部分而不是误差；因此低 $V$ 备选被选中既不矛盾，也不需要额外机制。',
           'Lowest systematic utility means the lowest observed part, not the lowest total utility. The random utility model compares total utilities, and the unobserved shock is part of utility rather than an error; a low-$V$ alternative being chosen is therefore neither contradictory nor in need of an extra mechanism.'],
          ['说明该个体犯了错误，模型需要额外加入犯错概率。',
           'It shows that the person made a mistake, so the model needs an extra mistake probability.', false,
           '本章明确说低系统效用被选中不意味着犯错。把冲击解释为决策错误会改变模型的经济含义，并引入设计中没有的额外结构。',
           'The chapter states that a low systematic utility being chosen does not imply a mistake. Reading the shock as a decision error changes the economics of the model and adds structure the design does not contain.'],
          ['说明 $-2.04688829$ 其实是三者中最大的系统效用。',
           'It shows that $-2.04688829$ is in fact the largest systematic utility of the three.', false,
           '符号与大小都读错了：在给出的三元组里 $-2.04688829$ 是最小的系统效用。把绝对值大等同于效用高是这里的误读。',
           'The sign and order are misread: in the given triple $-2.04688829$ is the smallest systematic utility. Equating a larger magnitude with higher utility is the error here.'],
          ['说明备选 2 的概率计算有误，应当为 0。',
           'It shows that the probability of alternative 2 is miscalculated and should be zero.', false,
           '只有 $P_{12}=0$ 才意味着永远不被选中；模型给出的 0.16894596 是一个正概率。把低概率当成不可能，是概念错误。',
           'Only $P_{12}=0$ would mean alternative 2 is never chosen; the model reports the positive probability 0.16894596. Treating a low probability as impossible is a conceptual error.']
        ]],
        ['q', {
          zh: '**2.2（概念）** 给三个效用都加上一个个人特定常数，并证明任何 MNL 概率都不变。',
          en: '**2.2 (Concepts)** Add a person-specific constant to all three utilities and prove that no MNL probability changes.'
        }, [
          ['$P_{ij}=\\frac{\\exp(V_{ij}+c_i)}{\\sum_k\\exp(V_{ik}+c_i)}=\\frac{\\exp(c_i)\\exp(V_{ij})}{\\exp(c_i)\\sum_k\\exp(V_{ik})}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$，公共因子 $\\exp(c_i)$ 在分子分母约去，概率不变。这正是位置不变性，也是设定省略替代 0 常数的理由。',
           '$P_{ij}=\\frac{\\exp(V_{ij}+c_i)}{\\sum_k\\exp(V_{ik}+c_i)}=\\frac{\\exp(c_i)\\exp(V_{ij})}{\\exp(c_i)\\sum_k\\exp(V_{ik})}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$: the common factor $\\exp(c_i)$ cancels from numerator and denominator, leaving every probability unchanged. This is location invariance and the reason the specification omits an alternative-0 constant.', true,
           "解析：把概率写成 $P_{ij}=\\frac{\\exp(V_{ij}+c_i)}{\\sum_k\\exp(V_{ik}+c_i)}$，分子提出 $\\exp(c_i)\\exp(V_{ij})$、分母提出 $\\exp(c_i)\\sum_k\\exp(V_{ik})$，公共因子 $\\exp(c_i)$ 约去，剩下 $\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$，这正是 MNL 的概率定义。这一步成立的关键是：$c_i$ 只依赖个人 $i$、对所有备选 $j$ 完全相同，因此它同时出现在分子和分母的每一个求和项里。结论：只有**相对**效用被识别，任意有限公共平移都不改变任何概率、任何优势比，也不改变似然，这正是设定写成效用差、省略替代 0 常数的理由。选项 1 把 $c_i=0$ 当成不变性的必要条件，混淆了一种归一化与不变性本身；选项 2 说似然会变，但概率不变则每个被选备选的对数概率不变，似然的各项、得分与黑塞都不变；选项 3 说优势比会变，而 $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ 根本不含公共常数。",
           "Working through it: write $P_{ij}=\\frac{\\exp(V_{ij}+c_i)}{\\sum_k\\exp(V_{ik}+c_i)}$, factor the numerator as $\\exp(c_i)\\exp(V_{ij})$ and the denominator as $\\exp(c_i)\\sum_k\\exp(V_{ik})$, then cancel the common factor $\\exp(c_i)$ to obtain $\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$, which is exactly the MNL formula. The step works because $c_i$ depends only on the person and is identical across alternatives, so it multiplies the numerator and every denominator term alike. Conclusion: only **relative** utility is identified — any finite common shift leaves every probability, every odds ratio, and the likelihood unchanged, which is why the specification is written in utility differences and omits an alternative-0 constant. Option 1 wrongly makes $c_i=0$ a requirement, confusing one normalization with the premise of invariance; option 2 claims the likelihood changes, but unchanged probabilities leave each chosen alternative's log probability, the score, and the Hessian unchanged; option 3 claims the odds change, yet $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ contains no common constant at all."],
          ['概率只在 $c_i=0$ 时不变。',
           'The probabilities are unchanged only when $c_i=0$.', false,
           '任意有限 $c_i$ 都会被约去，与是否为 0 无关；把 $c_i=0$ 当成必要条件，是把一种归一化当成了不变性的前提。',
           'Any finite $c_i$ cancels regardless of whether it is zero; making $c_i=0$ a requirement mistakes one normalization for the premise of invariance.'],
          ['加常数会改变似然但不改变概率。',
           'Adding the constant changes the likelihood but not the probabilities.', false,
           '概率不变则每个被选备选的对数概率不变，似然的各项、得分与黑塞都不变；位置平移不改变任何观测的概率，因此也不改变似然。',
           'Unchanged probabilities leave each chosen alternative log probability unchanged, so the likelihood terms, score, and Hessian are unchanged; a location shift changes no observed probability and therefore no likelihood.'],
          ['加常数会改变优势比，只是总分母补偿了它。',
           'Adding the constant changes the odds ratios, and the total denominator merely compensates.', false,
           "优势比 $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ 不含任何公共常数，公共平移根本不进入优势比，谈不上补偿。",
           "The odds $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ contain no common constant at all, so a common shift never enters the odds and there is nothing to compensate."]
        ]],
        ['q', {
          zh: '**2.3（概念）** 解释为什么固定 Type I 极值分布的尺度是归一化，而不是关于未观测偏好方差的证据。',
          en: '**2.3 (Concepts)** Explain why fixing the Type I extreme value scale is a normalization rather than evidence about the variance of unobserved preferences.'
        }, [
          ["写 $U_{ij}=X_{ij}^{\\top}b+\\sigma e_{ij}$ 时，选择概率只依赖 $\\frac{b}{\\sigma}$：$\\sigma$ 与 $b$ 以比值出现，数据无法分别估计二者。把极值冲击的尺度固定为 1，是为潜在效用选定单位（在归一化效用单位里报告系数），而不是关于未观测偏好方差大小的证据。",
           "Writing $U_{ij}=X_{ij}^{\\top}b+\\sigma e_{ij}$, the choice probabilities depend on $\\frac{b}{\\sigma}$: because $\\sigma$ and $b$ appear only as a ratio, the data cannot estimate them separately. Fixing the extreme-value scale to one chooses a unit for latent utility and reports coefficients in normalized utility units; it is not evidence about the size of unobserved preference variance.", true,
           '归一化移除的是行为上无关的自由度；它不增加观测变异，也不检验任何关于品味异质性的主张。要谈未观测偏好的方差，需要额外结构（例如随机系数），而不是把尺度固定当成结论。',
           'Normalization removes a behaviorally irrelevant degree of freedom; it adds no observed variation and tests no claim about taste heterogeneity. Saying something about the variance of unobserved preferences requires additional structure, such as random coefficients, rather than a scale convention.'],
          ['固定尺度是一条识别性假设，它增加了可用于估计的变异。',
           'Fixing the scale is an identifying assumption that adds variation available for estimation.', false,
           '识别性假设改变可容许数据生成过程的类别；固定尺度只是选单位，不增加变异。把归一化与识别假设混为一谈，是本章反复警告的错误。',
           'An identifying assumption changes the class of admissible data-generating processes; a scale convention only picks a unit and adds no variation. Confusing normalization with an identifying assumption is the error the chapter repeatedly flags.'],
          ['固定尺度意味着未观测偏好的方差等于极值分布的方差。',
           'Fixing the scale means the variance of unobserved preferences equals the variance of the extreme-value distribution.', false,
           '被固定的是标准化冲击 $e$ 的分布，不是偏好异质性的方差；在本模型里二者是不同的对象。把归一化选择读成关于世界的事实，就是把模型约定当成经验发现。',
           'What is fixed is the distribution of the standardized shock $e$, not the variance of preference heterogeneity; in this model they are distinct objects. Reading a normalization choice as a fact about the world turns a modeling convention into an empirical finding.'],
          ['固定尺度是为了让对数似然成为凹函数。',
           'Fixing the scale is what makes the log likelihood concave.', false,
           '线性 MNL 的凹性来自黑塞中 $\\operatorname{diag}(P_i)-P_iP_i^{\\top}$ 的半正定性，与尺度是否归一化无关。',
           'Concavity of the linear MNL log likelihood comes from the positive semidefiniteness of $\\operatorname{diag}(P_i)-P_iP_i^{\\top}$ in the Hessian and has nothing to do with whether the scale is normalized.']
        ]],
        ['q', {
          zh: '**2.4（概念）** 列出把预期票款收入解释为利润所需要的每一个额外对象。',
          en: '**2.4 (Concepts)** List every additional object needed to interpret expected payment receipts as profit.'
        }, [
          ["至少需要：成本函数（或每个备选的边际成本与固定成本）、把份额或概率映射为数量的市场规模（本模型把它归一化为一位模拟人）、价格设定规则（价格是否由厂商选择）、以及容量或服务约束；若要做福利核算，还需要政府收支与外部性。没有成本方程，$R_1(m)=\\frac{1}{N}\\sum_i P_{i1}(X_i(m);\\hat\\beta)\\,m p_{i1}$ 只是每人预期付款，不是利润。",
           "At least: a cost function (or marginal and fixed cost per alternative), the market size mapping shares into quantities (this model normalizes it to one simulated person), a price-setting rule (whether the firm chooses price), and capacity or service constraints; welfare accounting additionally needs government accounts and externalities. Without a cost equation, $R_1(m)=\\frac{1}{N}\\sum_i P_{i1}(X_i(m);\\hat\\beta)\\,m p_{i1}$ is expected payment per person, not profit.", true,
           '利润等于收入减成本，而本章只有收入侧：路径份额 $\\bar s_1(m)$ 与 $R_1(m)$ 都有，成本侧没有任何对象。把收款当利润，等价于把“成本为零”当成默认而不声明。',
           'Profit is revenue minus cost, and the chapter has only the revenue side: the share path $\\bar s_1(m)$ and $R_1(m)$ are available while no cost-side object appears. Treating receipts as profit silently takes cost to be zero without declaring it.'],
          ['只需要把每次出行的价格相加即可，收款就是利润。',
           'It is enough to add up the price of each trip; receipts are profit.', false,
           '这正是被警告的混淆：收款是转移，利润要扣成本。缺少成本方程时无法从收款推出利润。',
           'This is exactly the flagged confusion: receipts are a transfer, while profit nets out cost. Without a cost equation, profit cannot be derived from receipts.'],
          ['只需要一个贴现率把未来收款折现。',
           'Only a discount rate for future receipts is needed.', false,
           '折现率处理跨期，不处理成本。没有成本侧对象，折现后的收款仍然是收款。',
           'A discount rate handles timing, not costs. Without cost-side objects, discounted receipts are still receipts.'],
          ['因为概率之和为 1，收款自动等于数量加权的利润。',
           'Because probabilities sum to one, receipts automatically equal quantity-weighted profit.', false,
           '概率归一化保证份额之和为 1，与成本无关；把归一化当成利润恒等式是错误推导。',
           'Probability normalization guarantees that shares sum to one and says nothing about cost; turning it into a profit identity is a false derivation.']
        ]],
        ['q', {
          zh: '**2.5（概念）** 解释为什么个体模拟中的备选 0 不应被称为外部选项。',
          en: '**2.5 (Concepts)** Explain why alternative 0 in the individual simulation should not be called an outside option.'
        }, [
          ['在个体模拟中，替代 0 只是效用常数的参照类别：设定省略它的常数，其余常数相对它解释。模拟器给三个备选都设了正价格（基准 1.0、1.4、1.8），并没有编码零价外部商品。把它叫外部选项会强加模拟数据生成过程没有的制度内容。份额反演一节里的 $j=0$ 是另一套数据（同质市场份额）中真正的外部选项，且那里才归一化 $\\delta_0=0$。',
           'In the individual simulation alternative 0 is only the reference category for utility constants: its constant is omitted and the other constants are read relative to it. The simulator gives all three alternatives positive prices (bases 1.0, 1.4, 1.8) and encodes no zero-price outside good. Calling it an outside option manufactures institutional content the simulated data-generating process does not contain. The $j=0$ of the share-inversion section is a genuine outside option in a different data structure (homogeneous market shares), and only there is $\\delta_0=0$ normalized.', true,
           '参照类别与外部选项是两个不同的建模对象：前者是位置归一化的结果，后者是真实的零效用可行备选。混用会让读者以为份额的外部部分有制度含义，并把份额反演与个体模拟的设定错误地等同。',
           'A reference category and an outside option are different modeling objects: the first is a product of location normalization, the second an actual feasible alternative with a normalized payoff. Conflating them suggests institutional meaning for the outside share and wrongly equates the share-inversion setup with the individual simulation.'],
          ['因为它有正价格，所以它一定是外部选项。',
           'Because it has a positive price it must be an outside option.', false,
           '外部选项可以定价也可以不定价，价格本身不决定它是不是外部选项；判断标准是数据生成过程是否把它编码为可行的零效用基准，而这里没有。',
           'An outside option may or may not be priced; price alone does not make one. The test is whether the data-generating process encodes it as a feasible zero-payoff benchmark, and this one does not.'],
          ['因为它的常数被省略，所以它是外部选项。',
           'Because its constant is omitted it is an outside option.', false,
           '省略常数是位置归一化（$\\argmax$ 对公共平移不变），只说明其余常数以它为参照，并不表示它是零价外部商品。',
           'Omitting the constant is location normalization ($\\argmax$ is invariant to a common shift); it only makes the other constants relative to it and does not make it a zero-price outside good.'],
          ['份额反演与个体模拟是同一设定，因此两处的 0 必然是同一个对象。',
           'Share inversion and the individual simulation are the same setup, so the two zeros must be the same object.', false,
           '份额反演假设同质市场、共同平均效用与真正的外部选项；个体模拟有个人层面的匹配质量与价格。把两个数据生成过程混为一谈，会把一个设定下的结论搬到另一个设定。',
           'Share inversion assumes one homogeneous market with common mean utilities and a genuine outside option; the individual simulation has person-level match quality and prices. Merging the two data-generating processes moves a conclusion from one setting into the other.']
        ]],
        ['p', { zh: '**推导（Derivations）**', en: '**Derivations**' }],
        ['q', {
          zh: '**2.6（推导）** 不引用最终的 logit 公式，从 Type I 极值分布推导 `eq:ch02-mnl-probabilities`。',
          en: '**2.6 (Derivations)** Derive `eq:ch02-mnl-probabilities` from the Type I extreme value distribution without citing the final logit formula.'
        }, [
          ["对 $\\varepsilon_{ij}=\\varepsilon$ 取条件，独立性把事件写成乘积：$P_{ij}=\\int\\prod_{k\\ne j}F(\\varepsilon+V_{ij}-V_{ik})f(\\varepsilon)\\,d\\varepsilon$。代入 $F(v)=\\exp\\{-e^{-v}\\}$ 与 $f(\\varepsilon)=e^{-\\varepsilon}\\exp\\{-e^{-\\varepsilon}\\}$，指数部分合并为 $\\exp\\{-e^{-\\varepsilon}\\sum_k e^{V_{ik}-V_{ij}}\\}$。换元 $t=e^{-\\varepsilon}$（$dt=-e^{-\\varepsilon}d\\varepsilon$，极限互换）得 $\\int_0^\\infty\\exp\\{-t\\sum_k e^{V_{ik}-V_{ij}}\\}dt=\\frac{1}{\\sum_k e^{V_{ik}-V_{ij}}}$。分子分母同乘 $e^{V_{ij}}$ 即得 softmax $P_{ij}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$。",
           "Condition on $\\varepsilon_{ij}=\\varepsilon$; independence turns the event into a product: $P_{ij}=\\int\\prod_{k\\ne j}F(\\varepsilon+V_{ij}-V_{ik})f(\\varepsilon)\\,d\\varepsilon$. Substituting $F(v)=\\exp\\{-e^{-v}\\}$ and $f(\\varepsilon)=e^{-\\varepsilon}\\exp\\{-e^{-\\varepsilon}\\}$ collects the exponent into $\\exp\\{-e^{-\\varepsilon}\\sum_k e^{V_{ik}-V_{ij}}\\}$. The change of variables $t=e^{-\\varepsilon}$ (with $dt=-e^{-\\varepsilon}d\\varepsilon$ and reversed limits) gives $\\int_0^\\infty\\exp\\{-t\\sum_k e^{V_{ik}-V_{ij}}\\}dt=\\frac{1}{\\sum_k e^{V_{ik}-V_{ij}}}$. Multiplying numerator and denominator by $e^{V_{ij}}$ yields the softmax $P_{ij}=\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$.", true,
           '关键是先取条件再用独立性，把“同时胜过所有对手”的联合事件化为 CDF 的乘积；换元后积分是标准指数积分。没有这一步，两个极值冲击之差服从 logistic 只给出两两比较，不足以得到联合的 softmax。',
           'The key move is to condition first and then use independence, turning the joint event of beating every rival into a product of CDFs; after the change of variables the integral is the standard exponential one. Without that step, citing the fact that the difference of two extreme-value shocks is logistic gives only a pairwise comparison and cannot deliver the joint softmax.'],
          ['直接引用“两个独立极值冲击之差服从 logistic 分布”，因此 $P_{ij}=\\Lambda(V_{ij}-V_{ik})$ 就是最终公式。',
           'Simply cite that the difference of two independent extreme-value shocks is logistic, so $P_{ij}=\\Lambda(V_{ij}-V_{ik})$ is the final formula.', false,
           '这只给出成对比较的概率，而选择需要同时胜过所有 $k$；跳过联合事件与积分无法得到 softmax。题目明确要求不引用最终公式。',
           'That gives only the pairwise comparison probability, whereas choosing requires beating every $k$ simultaneously; skipping the joint event and the integral cannot produce the softmax. The exercise explicitly forbids citing the final formula.'],
          ['假设 $\\varepsilon_{ij}$ 独立同分布于正态分布，代入后得到 logit 公式。',
           'Assume the $\\varepsilon_{ij}$ are iid normal and substitute to obtain the logit formula.', false,
           '正态冲击给出的是 probit 型的积分，一般没有闭式解，也不会得到 softmax；极值分布才是关键假设。',
           'Normal shocks give a probit-type integral with no closed form and no softmax; the extreme-value distribution is the essential assumption.'],
          ["因为概率必须加总为 1，所以概率必然是 $\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$。",
           "Because probabilities must sum to one, they must be $\\frac{\\exp(V_{ij})}{\\sum_k\\exp(V_{ik})}$.", false,
           '和为 1 只约束归一化常数，不唯一确定函数形式；许多不同的分母都能归一化。softmax 来自极值冲击的分布假设与积分，而不是来自归一化要求。',
           'Summing to one only constrains the normalizing constant and does not pin down the functional form; many different denominators normalize. The softmax comes from the extreme-value distribution and the integral, not from the requirement that probabilities sum to one.']
        ]],
        ['q', {
          zh: '**2.7（推导）** 推导得分与黑塞矩阵。说明在归一化参数空间上严格凹所需的秩条件。',
          en: '**2.7 (Derivations)** Derive the score and Hessian. State the rank condition needed for strict concavity over the normalized parameter space.'
        }, [
          ['线性 $V_{ij}=X_{ij}^{\\top}\\beta$ 时 $\\ell_N=\\sum_i[X_{iY_i}^{\\top}\\beta-\\log\\sum_j\\exp(X_{ij}^{\\top}\\beta)]$，故 $\\nabla_\\beta\\ell_N=\\sum_i[X_{iY_i}-\\sum_j P_{ij}X_{ij}]$。再求导得 $\\nabla^2_\\beta\\ell_N=-\\sum_i X_i^{\\top}[\\operatorname{diag}(P_i)-P_iP_i^{\\top}]X_i$，其中方括号是分类指示向量的协方差矩阵，半正定，故似然凹。严格凹当且仅当不存在非零方向 $d$ 使 $X_{ij}^{\\top}d=c_i$ 对某个人的所有 $j$ 成立，即只产生个人层面的公共效用平移；归一化后的协变量必须不含这种公共平移方向。',
           'With linear $V_{ij}=X_{ij}^{\\top}\\beta$, $\\ell_N=\\sum_i[X_{iY_i}^{\\top}\\beta-\\log\\sum_j\\exp(X_{ij}^{\\top}\\beta)]$, so $\\nabla_\\beta\\ell_N=\\sum_i[X_{iY_i}-\\sum_j P_{ij}X_{ij}]$. Differentiating again gives $\\nabla^2_\\beta\\ell_N=-\\sum_i X_i^{\\top}[\\operatorname{diag}(P_i)-P_iP_i^{\\top}]X_i$; the bracket is the covariance matrix of a categorical indicator, hence positive semidefinite, so the likelihood is concave. It is strictly concave exactly when no nonzero direction $d$ satisfies $X_{ij}^{\\top}d=c_i$ for all $j$ of any person, that is, when no direction shifts a person utilities by a common amount; the normalized covariates must exclude such a common-shift direction.', true,
           '得分把被选协变量与概率加权的期望协变量相减，在内点极大处归零。黑塞的每个个体项是 $-X_i^{\\top}\\operatorname{Cov}(\\mathbf 1_i)X_i$，半正定给出凹性；严格性失效的方向恰好是位置不变性所移除的方向。',
           'The score subtracts probability-weighted expected covariates from the chosen ones and vanishes at an interior maximum. Each individual Hessian term is $-X_i^{\\top}\\operatorname{Cov}(\\mathbf 1_i)X_i$, whose positive semidefiniteness gives concavity; the directions where strictness fails are exactly the common shifts removed by location normalization.'],
          ['黑塞是正定的，因此对数似然是凸函数。',
           'The Hessian is positive definite, so the log likelihood is convex.', false,
           '符号写反了：黑塞为负半定，似然是凹的。把最大化凹函数误当成最小化凸函数会翻转所有收敛与唯一性的结论。',
           'The sign is reversed: the Hessian is negative semidefinite and the likelihood is concave. Reading maximization of a concave function as minimization of a convex one reverses every convergence and uniqueness conclusion.'],
          ['严格凹只要求 $\\sum_i X_i^{\\top}X_i$ 满秩，与公共平移方向无关。',
           'Strict concavity only requires $\\sum_i X_i^{\\top}X_i$ to have full rank, independent of any common-shift direction.', false,
           '协变量外积满秩是常见但不足的条件：只有当不存在非零 $d$ 使 $X_{ij}^{\\top}d$ 对某个人的各备选都相同（公共平移）时严格凹才成立。遗漏这一方向正是位置归一化存在的理由。',
           'Full rank of the covariate outer product is a familiar but insufficient condition: strict concavity also needs the absence of a nonzero $d$ making $X_{ij}^{\\top}d$ identical across the alternatives of some person. Omitting that direction is precisely why location normalization exists.'],
          ['严格凹需要二阶导处处为零。',
           'Strict concavity requires the second derivative to be zero everywhere.', false,
           '二阶导为零对应线性，既不凹也不严格凹；严格凹要求非零方向上二阶导严格为负，即不存在平坦方向。',
           'A zero second derivative means linearity, which is neither concave nor strictly concave; strict concavity requires a strictly negative second derivative in every nonzero direction, that is, no flat directions.']
        ]],
        ['q', {
          zh: '**2.8（推导）** 推导 `eq:ch02-price-derivatives`。证明当 $\\beta_p<0$ 时，某个备选涨价会提高其他备选的概率。',
          en: '**2.8 (Derivations)** Derive `eq:ch02-price-derivatives`. Show that a price increase for one alternative raises the probabilities of the other alternatives when $\\beta_p<0$.'
        }, [
          ["记 $S_i=\\sum_k e^{V_{ik}}$ 与 $V_{ij}=\\tilde V_{ij}+\\beta_p p_{ij}$，则 $\\frac{\\partial V_{ij}}{\\partial p_{ij}}=\\beta_p$。对 $P_{ij}=\\frac{e^{V_{ij}}}{S_i}$ 求导：$\\frac{\\partial P_{ij}}{\\partial p_{ij}}=\\beta_p P_{ij}(1-P_{ij})$；对 $k\\ne j$，$\\frac{\\partial P_{ik}}{\\partial p_{ij}}=-\\beta_p P_{ij}P_{ik}=\\beta_p P_{ik}(\\mathbf 1\\{k=j\\}-P_{ij})$。当 $\\beta_p<0$ 时，$k\\ne j$ 的导数为 $-\\beta_p P_{ij}P_{ik}>0$，即其他备选概率上升，而自身概率下降；各概率之和仍为 1。",
           "Write $S_i=\\sum_k e^{V_{ik}}$ and $V_{ij}=\\tilde V_{ij}+\\beta_p p_{ij}$, so $\\frac{\\partial V_{ij}}{\\partial p_{ij}}=\\beta_p$. Differentiating $P_{ij}=\\frac{e^{V_{ij}}}{S_i}$ gives $\\frac{\\partial P_{ij}}{\\partial p_{ij}}=\\beta_p P_{ij}(1-P_{ij})$ and, for $k\\ne j$, $\\frac{\\partial P_{ik}}{\\partial p_{ij}}=-\\beta_p P_{ij}P_{ik}=\\beta_p P_{ik}(\\mathbf 1\\{k=j\\}-P_{ij})$. When $\\beta_p<0$ the cross derivative is $-\\beta_p P_{ij}P_{ik}>0$, so the other probabilities rise while the own probability falls; the probabilities still sum to one.", true,
           '这是 softmax 的直接求导：自身项含 $\\beta_p(1-P)$，交叉项含 $-\\beta_p P$。负的价格系数使涨价把概率按其余备选的现有概率成比例地推出去，这正是 IIA 的替代含义。',
           'This is direct differentiation of the softmax: the own term carries $\\beta_p(1-P)$ and the cross term carries $-\\beta_p P$. A negative price coefficient pushes probability out of the more expensive alternative in proportion to the other existing probabilities, which is the substitution content of IIA.'],
          ['涨价只降低自身概率，其余备选的概率保持不变。',
           'A price increase lowers only the own probability; the other probabilities stay put.', false,
           '概率必须加总为 1，自身概率下降的部分必须流向其他备选。认为其他概率不变会让总和小于 1，违反归一化。',
           'Probabilities must sum to one, so whatever the own probability loses must flow to the others. Holding them fixed would make the total fall below one and violate normalization.'],
          ['涨价会同时降低所有备选的概率，因为价格进入每个人的效用。',
           'A price increase lowers every probability because price enters each person utility.', false,
           '价格只进入被涨价备选的效用；其他备选的系统效用不变，只会因归一化而获得概率。把价格进入被涨价备选误读为进入所有备选是错误。',
           'The price enters only the utility of the alternative whose price changed; the other systematic utilities are fixed and gain probability through normalization. Reading the price as entering every alternative is the error.'],
          ['当 $\\beta_p<0$ 时涨价会提高自身概率，因为贵的产品显示质量更高。',
           'When $\\beta_p<0$ a price increase raises the own probability because a higher price signals higher quality.', false,
           '模型里价格只通过 $\\beta_p p$ 进入效用；$\\beta_p<0$ 意味着越贵效用越低，自身概率下降。把价格当作质量信号是模型没有的结构。',
           'In this model price enters utility only through $\\beta_p p$; with $\\beta_p<0$ a higher price means lower utility and a lower own probability. Treating price as a quality signal adds structure the model does not have.']
        ]],
        ['q', {
          zh: '**2.9（推导）** 证明删除一个备选不会改变其余备选之间的优势比。',
          en: '**2.9 (Derivations)** Prove that removing one alternative leaves the odds between the remaining alternatives unchanged.'
        }, [
          ["对 $j,k\\ne2$，$\\frac{P_{ij}}{P_{ik}}=\\frac{\\exp(V_{ij})}{\\exp(V_{ik})}=\\exp(V_{ij}-V_{ik})$，与分母无关。删除备选 2 只改变公共分母 $\\sum_{l\\ne2}e^{V_{il}}$，在比值中约去。数值上第 1 个人 $\\frac{P_{11}}{P_{10}}=\\frac{0.46890674}{0.36214730}=1.294796$；删除 2 并重新归一化后为 $(0.435769,0.564231)$，比值仍为 $1.294796$。",
           "For $j,k\\ne2$, $\\frac{P_{ij}}{P_{ik}}=\\frac{\\exp(V_{ij})}{\\exp(V_{ik})}=\\exp(V_{ij}-V_{ik})$, independent of the denominator. Removing alternative 2 changes only the common denominator $\\sum_{l\\ne2}e^{V_{il}}$, which cancels in the ratio. Numerically, for person 1 $\\frac{P_{11}}{P_{10}}=\\frac{0.46890674}{0.36214730}=1.294796$; after removing 2 and renormalizing the pair is $(0.435769,0.564231)$, with the same ratio $1.294796$.", true,
           '证明是优势比的分母相消，不需要概率本身不变；重新归一化给两者乘同一个因子，因此比值不变。这正是 IIA：第三方备选的属性与可得性不进入 $j$ 与 $k$ 之间的相对机会。',
           'The proof is cancellation of the denominator in the odds; the probabilities themselves need not stay the same, since renormalization multiplies both by the same factor. This is IIA: the attributes and availability of a third alternative do not enter the relative chances of $j$ and $k$.'],
          ['删除一个备选会改变分母，因此剩余备选之间的优势比也改变。',
           'Removing an alternative changes the denominator, so the odds between the remaining alternatives change too.', false,
           '分母在比值中相消；分母的改变对分子分母同等作用。把概率变小与比值改变混为一谈。',
           'The denominator cancels in the ratio; a change in it acts equally on numerator and denominator. This confuses smaller probabilities with a changed ratio.'],
          ['优势比不变只在被删除备选的概率为零时成立。',
           'The odds are unchanged only when the removed alternative had probability zero.', false,
           '相消与概率大小无关；备选 2 的概率为正（0.16894596）时结论依然成立。加零概率条件是把代数恒等式误当成极限情形。',
           'The cancellation is independent of the probability level: with alternative 2 having positive probability 0.16894596 the conclusion still holds. Adding a zero-probability condition mistakes an algebraic identity for a limiting case.'],
          ['优势比不变是因为所有概率之和为 1。',
           'The odds are unchanged because all probabilities sum to one.', false,
           "和为 1 是归一化结果，不决定任意两个概率的比值。即使不归一化，$\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ 仍然成立；把归一化当成比值不变的原因，抓错了代数步骤。",
           "Summing to one is a normalization and does not determine the ratio of any two probabilities. Even without normalization $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ holds; attributing constancy to normalization seizes the wrong algebraic step."]
        ]],
        ['q', {
          zh: '**2.10（推导）** 推导同质市场的份额反演，并解释为什么所有份额都必须严格为正。',
          en: '**2.10 (Derivations)** Derive the homogeneous share inversion and explain why all shares must be strictly positive.'
        }, [
          ["由 $s_j=\\frac{e^{\\delta_j}}{1+\\sum_{k\\ge1}e^{\\delta_k}}$ 与 $s_0=\\frac{1}{1+\\sum_{k\\ge1}e^{\\delta_k}}$ 得 $\\frac{s_j}{s_0}=e^{\\delta_j}$，取对数得 $\\delta_j=\\log s_j-\\log s_0$（归一化 $\\delta_0=0$）。指数函数一一，故只要份额严格为正且和为 1，反演唯一。若 $s_j=0$，$\\log s_j$ 无定义，反演不存在；把零份额替换为任意小数，等于按研究者自选的平滑规则改动平均效用，而不是数据揭示的事实。",
           "From $s_j=\\frac{e^{\\delta_j}}{1+\\sum_{k\\ge1}e^{\\delta_k}}$ and $s_0=\\frac{1}{1+\\sum_{k\\ge1}e^{\\delta_k}}$ we get $\\frac{s_j}{s_0}=e^{\\delta_j}$, and taking logs gives $\\delta_j=\\log s_j-\\log s_0$ with $\\delta_0=0$ normalized. The exponential is one-to-one, so inversion is unique whenever shares are strictly positive and sum to one. If $s_j=0$ then $\\log s_j$ is undefined and no inversion exists; replacing a zero share by an arbitrary small number imposes a researcher-chosen smoothing rule on mean utilities rather than revealing a fact from the data.", true,
           '严格为正同时保证对数有定义与比值有定义；它与“有限样本计数可能为零而总体概率为正”这一事实构成张力，说明零份额是数据问题而非“平均效用为负无穷”的证据。数值例 $(0.5,0.3,0.2)$ 给出 $\\delta_1=-0.510826$ 与 $\\delta_2=-0.916291$。',
           'Strict positivity makes both the log and the ratio well defined; it sits in tension with the fact that finite-sample counts can be zero while population probabilities are positive, so a zero share is a data problem rather than evidence of an infinite negative mean utility. The numerical example $(0.5,0.3,0.2)$ gives $\\delta_1=-0.510826$ and $\\delta_2=-0.916291$.'],
          ['零份额没有问题，只要在取对数前统一加上一个很小的常数。',
           'Zero shares are fine as long as a small constant is added before taking logs.', false,
           '加常数等价于施加一条研究者选择的平滑规则，会让反演出的 $\\delta_j$ 依赖该常数，把人为约定混入平均效用；这不是数据识别出的量。',
           'Adding a constant imposes a researcher-chosen smoothing rule and makes the recovered $\\delta_j$ depend on that constant, mixing a convention into mean utilities; it is not an identified quantity.'],
          ['只需要外部份额 $s_0>0$，其余份额可以为零。',
           'Only the outside share $s_0>0$ is needed; the other shares may be zero.', false,
           '每个被反演的 $j$ 都需要 $\\log s_j$；只要 $s_j=0$ 就无法反演该备选。把条件只加在 $s_0$ 上是遗漏。',
           'Every inverted $j$ needs $\\log s_j$; a single $s_j=0$ makes that alternative impossible to invert. Restricting the condition to $s_0$ omits the others.'],
          ['反演必须用数值求根，因为份额方程是非线性的。',
           'Inversion requires numerical root finding because the share equations are nonlinear.', false,
           "取比之后 $\\frac{s_j}{s_0}=e^{\\delta_j}$ 是线性于 $\\delta_j$ 的对数关系，有闭式解；不需要数值求根。",
           "After taking ratios, $\\frac{s_j}{s_0}=e^{\\delta_j}$ is a log-linear relation in $\\delta_j$ with a closed-form solution; numerical root finding is unnecessary."]
        ]],
        ['q', {
          zh: '**2.11（推导）** 在 `eq:ch02-logsum-welfare` 所用的假设下，证明降低某一个价格会（弱）提高消费者剩余。',
          en: '**2.11 (Derivations)** Prove that lowering one price weakly raises consumer surplus under the assumptions used in `eq:ch02-logsum-welfare`.'
        }, [
          ["在 $\\beta_p<0$、准线性、共同且不变的货币系数、固定极值冲击尺度下，$\\Delta CS_i(m)=\\frac{\\log\\sum_j e^{V_{ij}(m)}-\\log\\sum_j e^{V_{ij}(1)}}{-\\hat\\beta_p}$。令 $L_i=\\log\\sum_j e^{V_{ij}}$，则 $\\frac{\\partial L_i}{\\partial V_{ij}}=P_{ij}\\ge0$。降低某个价格 $p_{ij}$ 会使 $V_{ij}$ 上升（因 $\\beta_p<0$），故 $L_i$ 不下降；除以 $-\\hat\\beta_p>0$ 保持符号，于是 $\\Delta CS_i\\ge0$。",
           "Under $\\beta_p<0$, quasilinearity, a common and invariant money coefficient, and a fixed extreme-value scale, $\\Delta CS_i(m)=\\frac{\\log\\sum_j e^{V_{ij}(m)}-\\log\\sum_j e^{V_{ij}(1)}}{-\\hat\\beta_p}$. Let $L_i=\\log\\sum_j e^{V_{ij}}$; then $\\frac{\\partial L_i}{\\partial V_{ij}}=P_{ij}\\ge0$. Lowering a price $p_{ij}$ raises $V_{ij}$ because $\\beta_p<0$, so $L_i$ does not fall; dividing by $-\\hat\\beta_p>0$ preserves the sign, hence $\\Delta CS_i\\ge0$.", true,
           'log-sum 是期望最大效用（相差一个极值常数），它对每个 $V_{ij}$ 的偏导等于选择概率，因此非负。证明只需要“价格下降提高相应系统效用”与“货币系数为负”这两个方向；后者是把效用变化换算成货币时的符号来源。',
           'The log-sum is expected maximum utility up to an extreme-value constant, and its partial derivative with respect to each $V_{ij}$ equals the choice probability, hence is nonnegative. The proof needs only that a lower price raises the corresponding systematic utility and that the money coefficient is negative; the latter supplies the sign when utility is converted to money.'],
          ['消费者剩余会下降，因为更便宜的备选会吸引更多人从而变得拥挤。',
           'Consumer surplus falls because the cheaper alternative attracts more people and becomes congested.', false,
           '模型没有容量或拥挤项，选择集与属性都固定；引入拥挤是模型外的结构。在给定假设下，概率的变化只重新分配选择，不产生负外部性。',
           'The model has no capacity or congestion term and holds the choice set and attributes fixed; introducing congestion adds structure from outside the model. Under the stated assumptions the probability changes only reallocate choices without creating a negative externality.'],
          ['消费者剩余的变化恰好为零，因为概率之和始终为 1。',
           'The consumer surplus change is exactly zero because probabilities always sum to one.', false,
           '和为 1 不意味着福利不变：价格下降改变了被选备选所付的金额与效用水平，log-sum 随之上升。把概率归一化误当成零福利效应。',
           'Summing to one does not make welfare constant: a lower price changes the amount paid and the utility level, so the log-sum rises. This mistakes probability normalization for a zero welfare effect.'],
          ['只要效用是准线性的即可，价格系数的符号与货币系数是否共同都不需要。',
           'Quasilinearity alone suffices; the sign of the price coefficient and whether the money coefficient is common are irrelevant.', false,
           "符号来自 $\\beta_p<0$，把效用换算为货币还要求一条共同且不变的货币系数（$\\frac{1}{-\\beta_p}$）；缺少后者，log-sum 的差无法解释为货币度量。",
           "The sign comes from $\\beta_p<0$, and converting utility to money requires a common and invariant money coefficient ($\\frac{1}{-\\beta_p}$); without it the log-sum difference cannot be read as a money metric."]
        ]],
        ['p', { zh: '**代码与诊断（Code and diagnostics）**', en: '**Code and diagnostics**' }],
        ['q', {
          zh: '**2.12（代码）** 运行 `tests/python/test_ch09_mnl.py`。把每个测试对应到本章的某个方程或主张。',
          en: '**2.12 (Code)** Run `tests/python/test_ch09_mnl.py`. Match each test to an equation or claim in this chapter.'
        }, [
          ['概率与 softmax 测试（`test_probabilities`）对应 `eq:ch02-mnl-probabilities` 与 `eq:ch02-stable-softmax`（前者给出概率为正且和为 1，后者的稳定形式还对公共平移不变）；得分与中心差分测试（`test_gradient`）对应 `eq:ch02-score`（回归容差 $2\\times10^{-4}$）；份额反演往返测试（`test_share_inversion`）对应 `eq:ch02-share-inversion`；参数恢复测试（`test_parameter_recovery`）对应 `eq:ch02-beta-true` 的模拟真值；观测信息与协方差测试（`test_observed_information_and_covariance`）对应 `eq:ch02-hessian`；价格导数测试（`test_price_derivatives`）对应 `eq:ch02-price-derivatives`；福利方向测试（`test_welfare_direction`）对应 `eq:ch02-logsum-welfare`。',
           'The probability and softmax tests (`test_probabilities`) match `eq:ch02-mnl-probabilities` and `eq:ch02-stable-softmax` (the first gives positive probabilities that sum to one; the stable form of the second is additionally invariant to a common shift); the score and centered-difference test (`test_gradient`) matches `eq:ch02-score` (regression tolerance $2\\times10^{-4}$); the share-inversion round trip (`test_share_inversion`) matches `eq:ch02-share-inversion`; parameter recovery (`test_parameter_recovery`) matches the simulated truth in `eq:ch02-beta-true`; the observed-information and covariance test (`test_observed_information_and_covariance`) matches `eq:ch02-hessian`; the price-derivative test (`test_price_derivatives`) matches `eq:ch02-price-derivatives`; and the welfare-direction test (`test_welfare_direction`) matches `eq:ch02-logsum-welfare`.', true,
           "解析：测试文件把本章的每个公式或主张实现为可执行断言，核对时要建立“断言—方程”的对应。概率与稳定 softmax 测试对应 `eq:ch02-mnl-probabilities` 与 `eq:ch02-stable-softmax`：检查 $P_{ij}>0$、$\\sum_j P_{ij}=1$。得分与中心差分测试对应 `eq:ch02-score`：解析梯度应在回归容差 $2\\times10^{-4}$ 内与 $\\frac{\\ell(\\beta+he_k)-\\ell(\\beta-he_k)}{2h}$ 相符。份额反演往返对应 `eq:ch02-share-inversion`（$\\delta\\to s\\to\\delta$），参数恢复（`test_parameter_recovery`）对应 `eq:ch02-beta-true` 的模拟真值，观测信息与协方差测试（`test_observed_information_and_covariance`）对应 `eq:ch02-hessian`（观测信息对称正定，其逆给出协方差，sandwich 协方差同样对称正定），价格导数测试（`test_price_derivatives`）对应 `eq:ch02-price-derivatives`（解析导数与中心差分相符），福利方向测试（`test_welfare_direction`）对应 `eq:ch02-logsum-welfare`（降价使平均 log-sum 福利上升）。结论：这些断言检验的是**代码与公式的一致性**，而不是对某个观测市场的外部有效性。选项 1 把导数核对当成经验有效性证据，是把代码诊断误当设定检验；选项 2 的参数恢复只在模拟自身的数据生成过程下可检验，推不出 MNL 对真实市场成立；选项 3 把 softmax 的代数蕴含当成价格外生性检验。",
           "The test file turns each formula or claim of the chapter into an executable assertion, so the task is to build an assertion-to-equation map. The probability and stable-softmax tests match `eq:ch02-mnl-probabilities` and `eq:ch02-stable-softmax`, checking $P_{ij}>0$, $\\sum_j P_{ij}=1$. The score and centered-difference test matches `eq:ch02-score`: the analytic gradient must agree with $\\frac{\\ell(\\beta+he_k)-\\ell(\\beta-he_k)}{2h}$ within the regression tolerance $2\\times10^{-4}$. The share-inversion round trip matches `eq:ch02-share-inversion`, parameter recovery (`test_parameter_recovery`) matches the simulated truth in `eq:ch02-beta-true`, the observed-information and covariance test (`test_observed_information_and_covariance`) matches `eq:ch02-hessian` (symmetric positive-definite observed information whose inverse gives the covariance, with a symmetric positive-definite sandwich covariance), the price-derivative test (`test_price_derivatives`) matches `eq:ch02-price-derivatives` (analytic derivatives agree with centered differences), and the welfare-direction test (`test_welfare_direction`) matches `eq:ch02-logsum-welfare` (a price cut raises mean log-sum welfare). Conclusion: these assertions verify consistency between the implementation and the formulas, not external validity for an observed market. Option 1 treats the derivative check as evidence of empirical validity, a category error; option 2 forgets that recovery is checkable only under the simulation's own data-generating process; option 3 mistakes an algebraic implication of the softmax for a price-exogeneity test."],
          ['导数检查同时验证了经济设定是否适用于 BART 数据。',
           'The derivative check also validates whether the economic specification applies to the BART data.', false,
           '导数检查比较同一公式的两种实现（解析梯度与有限差分），它评估代码而不评估设定；用它支持经验有效性是范畴错误。',
           'The derivative check compares two implementations of one formula (analytic gradient and finite differences); it assesses the code, not the specification. Using it to support empirical validity is a category error.'],
          ['参数恢复测试证明 MNL 就是观测交通系统的正确模型。',
           'The parameter-recovery test proves that MNL is the correct model for an observed transport system.', false,
           '恢复只在模拟中可检验，它确认代码在自身数据生成过程下行为符合预期；不能推出 MNL 对真实市场成立。',
           'Recovery is checkable only in simulation and confirms that the code behaves as intended under its own data-generating process; it cannot imply that MNL holds for a real market.'],
          ['价格导数测试对应识别问题，因此失败说明数据不满足外生性。',
           'The price-derivative test concerns identification, so its failure shows the data lack exogeneity.', false,
           '价格导数测试核对的是 softmax 概率公式的解析导数，与价格外生性无关；把它当成外生性检验会混淆模型性质与识别假设。',
           'The price-derivative test checks the analytic derivative of the softmax probability formula and has nothing to do with price exogeneity; treating it as an exogeneity test conflates a model property with an identifying assumption.']
        ]],
        ['q', {
          zh: '**2.13（代码）** 从 softmax 分母中删除一个备选，但保持分子不变。记录哪些测试失败，并说明原因。',
          en: '**2.13 (Code)** Remove one alternative from the softmax denominator without changing the numerator. Record which tests fail and why.'
        }, [
          ['设 $V_{i2}$ 仍在分子而分母求和跳过 2。此时各概率不再加总为 1（被删备选的分子项失去分母中的对应项），概率测试失败（概率之和不再为 1）；得分不再归零（份额平衡被破坏），估计与恢复测试失败；份额反演往返测试仍通过（它使用自己的份额归一化，不经过被改动的概率分母）；中心差分梯度测试同样失败：它把由被改动的概率构造的解析得分，与由完整分母构造的似然数值导数相比较，两者不再一致。',
           'Keep $V_{i2}$ in the numerator while the denominator skips 2. The probabilities no longer sum to one, because the removed alternative keeps a numerator term with no matching denominator term, so the probability test fails (the probabilities no longer sum to one); the score no longer sums to zero (share balance breaks), so estimation and recovery fail; the share-inversion round trip still passes because it uses its own share normalization and never the modified probability denominator; and the centered-difference gradient test fails as well, because it compares the analytic score built from the altered probabilities with a numerical derivative of the likelihood built from the full denominator, so the two no longer agree.', true,
           "解析：设分母求和跳过备选 2，而分子仍保留 $\\exp(V_{i2})$。此时 $\\sum_j P_{ij}=1+\\frac{\\exp(V_{i2})}{\\exp(V_{i0})+\\exp(V_{i1})}>1$，因为被删备选有分子项却没有对应的分母项，概率测试失败（概率之和不再为 1）。得分 $\\sum_i(P_{ij}-\\mathbf 1\\{Y_i=j\\})$ 不再归零，份额平衡被破坏，估计与参数恢复测试随之失败。但优势比 $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ 与分母无关；份额反演往返测试不经过该分母，故仍会通过；中心差分测试把由被改动概率构造的解析得分，与由完整分母构造的似然数值导数相比较，两者不再一致，因此同样失败。结论：这个错误会被概率归一化检查、得分平衡检查与中心差分核对同时发现（中心差分的两侧不再共用同一个分母）；只有不经过被改动概率分母的检查（份额反演往返、福利方向）仍会通过。选项 1 说所有测试都失败，忽略了不依赖分母的检查；选项 2 说这只是数值精度问题，而归一化与得分方程是结构性的；选项 3 把“只删分母”等同于重新归一化，但重新归一化会同步处理分子并保持概率之和为 1。",
           "Let the denominator skip alternative 2 while its numerator term $\\exp(V_{i2})$ is kept. Then $\\sum_j P_{ij}=1+\\frac{\\exp(V_{i2})}{\\exp(V_{i0})+\\exp(V_{i1})}>1$, because the removed alternative contributes to the numerator but no longer has a matching denominator term, so the probability test fails (the probabilities no longer sum to one). The score $\\sum_i(P_{ij}-\\mathbf 1\\{Y_i=j\\})$ no longer vanishes, so share balance breaks and estimation and parameter recovery fail. The odds ratio $\\frac{P_{ij}}{P_{ik}}=\\exp(V_{ij}-V_{ik})$ does not involve the probability denominator; the share-inversion round trip never uses that denominator, so it still passes, and the centered-difference test fails too, because it compares the analytic score built from the altered probabilities with a numerical derivative of the likelihood built from the full denominator, so the two sides no longer share the same denominator. Conclusion: the error is caught by the probability-normalization check, the score-balance check, and the centered-difference gradient check alike; only checks that avoid the altered probability denominator (the share-inversion round trip and the welfare-direction test) still pass. Option 1 says everything fails, missing the denominator-free checks; option 2 calls it a precision issue when normalization and the score are structural; option 3 equates trimming only the denominator with renormalization, but renormalization also rescales the numerator and keeps the probabilities summing to one."],
          ['所有测试都会失败，因为概率公式整体错了。',
           'Every test fails because the probability formula is wrong overall.', false,
           '份额反演往返测试等不依赖完整分母的检查仍会通过；笼统地说全部失败掩盖了不同检查覆盖不同对象这一事实。',
           'Checks such as the share-inversion round trip that do not need the complete denominator still pass; saying everything fails hides the fact that different checks cover different objects.'],
          ['只有数值精度测试会失败，模型仍然正确。',
           'Only numerical precision tests fail and the model remains correct.', false,
           '分母缺失不是数值精度问题，而是模型归一化与得分方程的结构性错误：概率不再和为 1、得分不再归零，影响的是估计目标本身。',
           'A missing denominator term is not a precision issue but a structural error in normalization and in the score: probabilities stop summing to one and the score stops vanishing, which affects the estimation target itself.'],
          ['删除分母中的一项等价于重新归一化，因此不会造成任何影响。',
           'Dropping one denominator term is equivalent to renormalizing, so nothing is affected.', false,
           '重新归一化会把分子也做同样处理并保持和为 1；这里只删分母、保留分子，两者不等价，概率之和不再为 1。',
           'Renormalizing treats the numerator consistently and keeps the sum at one; here only the denominator is trimmed while the numerator is kept, so the two are not equivalent and the probabilities no longer sum to one.']
        ]],
        ['q', {
          zh: '**2.14（代码）** 在二十个参数向量上把解析得分与中心差分比较。报告最大绝对偏差与最大相对偏差。',
          en: '**2.14 (Code)** Compare the analytic score with centered finite differences at twenty parameter vectors. Report the largest absolute and relative discrepancy.'
        }, [
          ["对每个参数向量与每个分量，用中心差分 $\\frac{\\ell(\\beta+h e_k)-\\ell(\\beta-h e_k)}{2h}$ 与解析得分比较。教材录入的单点核对给出最大绝对偏差 $1.80\\times10^{-6}$，回归容差为 $2\\times10^{-4}$；在二十个向量上应报告最大绝对偏差与最大相对偏差，并确认落在容差内。相对偏差要在分量接近零时谨慎解释，此时小绝对差可能给出大相对差。",
           "For each parameter vector and component, compare the analytic score with the centered difference $\\frac{\\ell(\\beta+h e_k)-\\ell(\\beta-h e_k)}{2h}$. The documented single-point check gives a maximum absolute discrepancy of $1.80\\times10^{-6}$ against a regression tolerance of $2\\times10^{-4}$; over twenty vectors report both the largest absolute and the largest relative discrepancy and confirm they are within tolerance. A relative discrepancy must be read carefully when a component is near zero, since a small absolute gap can produce a large relative one.", true,
           "解析：对每个参数向量 $\\beta$ 与每个分量 $k$，用中心差分 $\\frac{\\ell(\\beta+he_k)-\\ell(\\beta-he_k)}{2h}$ 逼近 $\\frac{\\partial\\ell}{\\partial\\beta_k}$，再与解析得分逐分量比较，报告二十个向量上的最大绝对偏差与最大相对偏差。中心差分的截断误差阶为 $O(h^2)$：$h$ 过大会放大截断偏差，$h$ 过小会放大舍入噪声，所以必须同时声明步长；教材录入的单点核对给出最大绝对偏差 $1.80\\times10^{-6}$，落在回归容差 $2\\times10^{-4}$ 之内。结论：偏差在容差内说明解析梯度实现正确，超出容差指向**梯度实现**错误而不是经济设定问题；相对偏差在分量接近零时会被放大，必须谨慎解读。选项 1 只看平均偏差，会掩盖个别点或分量的大偏差，而容差是按最大分量设定的；选项 2 要求逐位相等，忽略了有限差分是近似、浮点运算还会舍入；选项 3 用一个很大的 $h$，反而放大了截断误差。",
           "For each parameter vector $\\beta$ and each component $k$, approximate $\\frac{\\partial\\ell}{\\partial\\beta_k}$ by the centered difference $\\frac{\\ell(\\beta+he_k)-\\ell(\\beta-he_k)}{2h}$ and compare it with the analytic score component by component, reporting the largest absolute and the largest relative discrepancy over the twenty vectors. The centered difference has truncation error of order $O(h^2)$, so a large $h$ amplifies truncation bias and a small $h$ amplifies rounding noise; the step must therefore be stated, and the documented single-point check gives a maximum absolute discrepancy of $1.80\\times10^{-6}$ against a regression tolerance of $2\\times10^{-4}$. Conclusion: a discrepancy within tolerance shows the analytic gradient is implemented correctly, whereas exceeding it points to a gradient implementation error rather than to an economic specification problem; a relative discrepancy must be read carefully when a component is near zero. Option 1 looks only at the average and can be fooled by a single point or component, even though the tolerance is set on the maximum; option 2 demands bit-for-bit equality from a finite-difference approximation with floating-point rounding; option 3 uses a very large $h$, which amplifies truncation error."],
          ['只要二十个点的平均偏差很小就通过，无需记录最大偏差。',
           'It passes as long as the average discrepancy over the twenty points is small; the maximum need not be recorded.', false,
           '平均会掩盖个别点或个别分量的大偏差；容差是按最大分量设定的，必须报告最大值，否则局部编码错误可能被平均掉。',
           'Averaging hides large deviations at an individual point or component; the tolerance is set on the maximum component, so the maximum must be reported or a local coding error is averaged away.'],
          ['解析得分与有限差分应当逐位相等。',
           'The analytic score and the finite differences should agree bit for bit.', false,
           '有限差分是近似，浮点运算也有舍入；逐位相等既不可能也不必要，容差正是为了容纳这些误差。',
           'Finite differences are an approximation and floating-point arithmetic rounds; bit-for-bit equality is neither possible nor necessary, and the tolerance exists to absorb those errors.'],
          ['用一个很大的步长 $h$ 以减小舍入误差。',
           'Use a very large step $h$ to reduce rounding error.', false,
           '大 $h$ 会放大截断误差，差分近似导数的偏差反而增大，使核对面值失真。',
           'A large $h$ amplifies truncation error: the bias of the difference approximation to the derivative grows, distorting the comparison.']
        ]],
        ['q', {
          zh: '**2.15（代码）** 从 `tab:ch02-multistart` 中的四个起点估计模型。保留每条终止消息与得分残差。',
          en: '**2.15 (Code)** Estimate the model from the four starting values in `tab:ch02-multistart`. Preserve every termination message and score residual.'
        }, [
          ['四个起点为 $(0,0,0,0)$、模拟真值 $(0.6,-0.25,0.9,-1.1)$、$(1,-1,0.5,-0.5)$ 与 $(-2,2,-1,2)$；四次运行都报 raw success，迭代数分别为 12、7、13、13，目标均为 $16597.281940$，梯度范数分别为 $8.86\\times10^{-7}$、$3.79\\times10^{-7}$、$1.49\\times10^{-7}$、$7.19\\times10^{-8}$，最大 $|\\Delta\\hat\\beta|$ 不超过 $2.44\\times10^{-10}$。报告要保留每个起点的状态、迭代数、目标值与得分残差。',
           'The four starts are $(0,0,0,0)$, the simulated truth $(0.6,-0.25,0.9,-1.1)$, $(1,-1,0.5,-0.5)$, and $(-2,2,-1,2)$; all four runs report raw success with 12, 7, 13, and 13 iterations, the same objective $16597.281940$, gradient norms $8.86\\times10^{-7}$, $3.79\\times10^{-7}$, $1.49\\times10^{-7}$, and $7.19\\times10^{-8}$, and a maximum $|\\Delta\\hat\\beta|$ no larger than $2.44\\times10^{-10}$. The report keeps each start status, iteration count, objective, and score residual.', true,
           '解析：从四个起点 $(0,0,0,0)$、模拟真值 $(0.6,-0.25,0.9,-1.1)$、$(1,-1,0.5,-0.5)$ 与 $(-2,2,-1,2)$ 分别估计，记录每条起点的状态、迭代次数、目标值、最大绝对得分分量与终止消息。教材记录四次都报 raw success，迭代数分别为 12、7、13、13，目标同为 $16597.281940$，梯度范数为 $8.86\\times10^{-7}$、$3.79\\times10^{-7}$、$1.49\\times10^{-7}$、$7.19\\times10^{-8}$，最大 $|\\Delta\\hat\\beta|$ 不超过 $2.44\\times10^{-10}$。结论：多起点记录把“四条**被搜索路径**的证据”与“全局最优的断言”分开——有限个起点只覆盖有限条路径，非凸目标仍可能留有未搜索的盆地。选项 1 由四条起点目标相同就宣布全局最优，越出了有限次搜索能支持的范围；选项 2 删除失败运行，等于按数值方便选择报告样本；选项 3 把梯度范数（一阶条件的满足程度）与估计量的无偏性混为一谈。',
           'Run the four starts $(0,0,0,0)$, the simulated truth $(0.6,-0.25,0.9,-1.1)$, $(1,-1,0.5,-0.5)$, and $(-2,2,-1,2)$, and record for each the status, iteration count, objective, largest absolute score component, and termination message. The chapter records raw success in all four runs with 12, 7, 13, and 13 iterations, the same objective $16597.281940$, gradient norms $8.86\\times10^{-7}$, $3.79\\times10^{-7}$, $1.49\\times10^{-7}$, and $7.19\\times10^{-8}$, and a maximum $|\\Delta\\hat\\beta|$ no larger than $2.44\\times10^{-10}$. Conclusion: a multistart record separates evidence about the four searched paths from any global claim — finitely many starts cover finitely many paths, and a nonconvex objective may still hide an unvisited basin. Option 1 reads agreement across starts as a proof of global optimality, the overreach the chapter explicitly rejects; option 2 deletes failed runs and thereby selects the reported sample by numerical convenience; option 3 confuses the gradient norm, a measure of first-order satisfaction, with the statistical property of unbiasedness.'],
          ['四次都收敛就证明了目标函数全局最优。',
           'Convergence from all four starts proves the objective is globally optimal.', false,
           '有限个起点只覆盖有限条路径；非凸问题可能存在未被搜索到的更优解。把多起点一致当成全局最优证明，是本章明确拒绝的过度推断。',
           'Finitely many starts cover finitely many paths; a nonconvex problem may have a better solution that was never searched. Reading agreement across starts as a proof of global optimality is the overreach the chapter explicitly rejects.'],
          ['只保留 raw success 为真的运行，删除其他运行以保持表格整洁。',
           'Keep only the runs whose raw success is true and delete the others to keep the table tidy.', false,
           '删除失败或异常终止的消息，等于按数值方便选择报告样本；本章要求保留原始终止消息与得分残差，失败的运行也是证据。',
           'Deleting failed or abnormal termination messages selects the reported sample by numerical convenience; the chapter requires the raw messages and score residuals to be preserved, and failed runs are evidence too.'],
          ['因为都用 BFGS，梯度范数小就说明估计量无偏。',
           'Because all runs use BFGS, a small gradient norm implies the estimator is unbiased.', false,
           '梯度范数衡量一阶条件的满足程度，属于数值收敛证据，与估计量的统计性质（无偏性）无关。',
           'A gradient norm measures how well the first-order conditions hold; it is numerical convergence evidence and unrelated to the statistical property of unbiasedness.']
        ]],
        ['q', {
          zh: '**2.16（代码）** 在若干样本量下重复参数恢复练习。把最大参数误差对样本量作图（跨重复样本）。',
          en: '**2.16 (Code)** Repeat the recovery exercise at several sample sizes. Plot the maximum parameter error against sample size over repeated samples.'
        }, [
          ["在几种样本量（例如 $N\\in\\{500,1000,2000,5000,10000,20000\\}$）下，对每个 $N$ 重复若干次独立抽样（不同 seed）、每次重估模型，记录 $\\max_k|\\hat\\beta_k-\\beta_{0k}|$，再把它对 $N$ 作图（通常用双对数）。在正确设定与价格外生下，误差应大致按 $N^{-\\frac{1}{2}}$ 的速率缩小；作图检验的是实现与渐近行为，而不是 MNL 对真实市场的有效性。必须记录 seed、重复次数与固定的数据生成过程。",
           "For several sample sizes, for example $N\\in\\{500,1000,2000,5000,10000,20000\\}$, repeat independent draws (different seeds) at each $N$, reestimate the model, and record $\\max_k|\\hat\\beta_k-\\beta_{0k}|$; then plot it against $N$, usually on log-log axes. Under a correct specification and exogenous prices the error should shrink at roughly $N^{-\\frac{1}{2}}$; the plot tests implementation and asymptotic behavior, not the validity of MNL for a real market. The seeds, the number of replications, and the fixed data-generating process must be recorded.", true,
           '单次抽样的误差是随机的；只有跨重复样本的分布才能显示随 $N$ 缩小的趋势。如果误差不随 $N$ 下降，通常指向编码错误、识别不足或数值问题，而不是“样本还不够”。',
           'The error in a single draw is random; only the distribution across repeated samples reveals a trend with $N$. If the error does not fall with $N$, that usually points to a coding error, weak identification, or a numerical problem rather than insufficient sample size.'],
          ['只要 $N$ 足够大，最大参数误差必须恰好为零。',
           'For large enough $N$ the maximum parameter error must be exactly zero.', false,
           '估计量在有限样本中仍有抽样波动，误差趋于 0 而非等于 0；把一致性误读为有限样本精确是错误。',
           'An estimator still fluctuates across finite samples, so the error tends to zero rather than equalling it; reading consistency as finite-sample exactness is an error.'],
          ['这个练习证明了 MNL 对任何观测交通数据都是正确模型。',
           'This exercise proves MNL is the correct model for any observed transport data.', false,
           '恢复练习的数据来自模拟的数据生成过程；它检验实现，不能验证设定对某个真实市场成立。',
           'The recovery exercise uses data from a simulated data-generating process; it checks the implementation and cannot validate the specification for a real market.'],
          ['每个样本量只抽一次样本即可，误差曲线上的折点就是真实趋势。',
           'One draw per sample size is enough; kinks in the error curve are the true trend.', false,
           '单次抽样无法把抽样噪声与随 $N$ 的系统趋势分开；必须跨重复样本取最大误差的分布，否则把随机波动当成趋势。',
           'A single draw cannot separate sampling noise from a systematic trend in $N$; the distribution of the maximum error across repeated samples is required, or random fluctuation is read as a trend.']
        ]],
        ['q', {
          zh: '**2.17（代码）** 加入一个由备选 1 与 2 共享的冲击，用直接效用最大化模拟选择，并估计 iid MNL。比较加总份额拟合与替代预测。',
          en: '**2.17 (Code)** Add a shock shared by alternatives 1 and 2, simulate choices by direct utility maximization, and estimate the iid MNL. Compare aggregate share fit with substitution predictions.'
        }, [
          ['给备选 1、2 加一个共同冲击（例如 $U_{ij}=V_{ij}+\\xi_i\\mathbf 1\\{j\\in\\{1,2\\}\\}+\\eta_{ij}$），用直接效用最大化抽选择，再按 iid MNL 估计。加总份额通常仍拟合得不错，因为替代常数与斜率吸收了共同冲击的均值效应；但替代预测会错：对备选 1 涨价时，iid MNL 按现有概率比例把概率分给 0 与 2，而真实数据里更多流向共享冲击的备选 2。结论是加总拟合是弱评估，替代预测才是区分两种数据生成过程的地方。',
           'Add a common shock to alternatives 1 and 2, for instance $U_{ij}=V_{ij}+\\xi_i\\mathbf 1\\{j\\in\\{1,2\\}\\}+\\eta_{ij}$, simulate choices by direct utility maximization, and estimate iid MNL. Aggregate shares usually still fit well because the alternative constants and slopes absorb the mean effect of the common shock, but substitution predictions fail: when the price of alternative 1 rises, iid MNL allocates probability to 0 and 2 in proportion to existing probabilities, whereas in the true data more flows to alternative 2, which shares the shock. Aggregate fit is a weak assessment, and substitution predictions are where the two data-generating processes separate.', true,
           '解析：给备选 1、2 加共同冲击，例如 $U_{ij}=V_{ij}+\\xi_i\\mathbf 1\\{j\\in\\{1,2\\}\\}+\\eta_{ij}$，用直接效用最大化抽选择，再按 iid MNL 估计。共同冲击使 1 与 2 的效用同向变动、成为更近的替代品，违反 IIA 的成比例替代；但替代常数与斜率会吸收共同冲击的均值效应，且份额平衡由得分方程机械保证，所以加总份额通常仍拟合良好。结论：加总拟合是弱评估，真正的区分在反事实的转向预测上——对备选 1 涨价时，iid MNL 按现有概率比例把概率分给 0 与 2，而真实数据里更多流向共享冲击的备选 2。选项 1 由份额拟合好推出替代预测正确；选项 2 把参数相对真值的偏误混同于样本内拟合差；选项 3 说共同冲击只改变误差方差，忽略了冲击的协方差结构正是替代模式的来源。',
           'Add a common shock to alternatives 1 and 2, for instance $U_{ij}=V_{ij}+\\xi_i\\mathbf 1\\{j\\in\\{1,2\\}\\}+\\eta_{ij}$, simulate choices by direct utility maximization, and estimate iid MNL. The common shock makes 1 and 2 move together and become closer substitutes, violating the proportional substitution of IIA; nevertheless the alternative constants and slopes absorb its mean effect and share balance is mechanically guaranteed by the score equations, so aggregate shares usually still fit well. Conclusion: aggregate fit is a weak assessment; the two data-generating processes separate on counterfactual diversion — when the price of alternative 1 rises, iid MNL allocates probability to 0 and 2 in proportion to existing probabilities, whereas the true data send more to alternative 2, which shares the shock. Option 1 infers correct substitution from a good share fit; option 2 confuses parameter bias relative to the true process with poor in-sample fit; option 3 says the common shock changes only the error variance, whereas the covariance structure of the shocks is exactly what generates substitution patterns.'],
          ['只要加总份额拟合好，就说明 iid MNL 的替代预测也正确。',
           'A good aggregate share fit implies the iid MNL substitution predictions are also correct.', false,
           '份额拟合由替代常数与斜率机械保证，不检验替代；共同冲击下它会在转向预测上失败，这正是本章的核心论点。',
           'Share fit is mechanically guaranteed by the alternative constants and slopes and does not test substitution; under a common shock it fails on diversion, which is the central point of the chapter.'],
          ['加入共同冲击后 iid MNL 的估计量一定有偏，因此份额拟合必然很差。',
           'With a common shock the iid MNL estimator must be biased, so the share fit must be poor.', false,
           '有偏（相对真实数据生成过程）不等于拟合差；份额通常仍拟合良好。把参数偏误与样本内拟合混为一谈，会误判诊断的含义。',
           'Bias relative to the true data-generating process is not poor fit; shares usually still fit well. Confusing parameter bias with in-sample fit misreads what the diagnostic says.'],
          ['共同冲击只改变误差方差，不改变任何替代模式。',
           'A common shock changes only the error variance and no substitution pattern.', false,
           '冲击的协方差结构正是替代模式的来源；相关冲击会让相似备选更接近，从而改变 IIA 的成比例替代。',
           'The covariance structure of the shocks is exactly what generates substitution patterns; correlated shocks make similar alternatives closer and break proportional IIA substitution.']
        ]],
        ['q', {
          zh: '**2.18（代码）** 复现 `tab:ch02-counterfactual`。核对每个人的反事实概率在每个乘子下都加总为 1。',
          en: '**2.18 (Code)** Reproduce `tab:ch02-counterfactual`. Check that the counterfactual probabilities sum to one for every person and multiplier.'
        }, [
          ['再现 $m\\in\\{1.0,1.1,2.0\\}$ 的三行：份额 $(0.3979,0.4459,0.1562)$、$(0.4178,0.4173,0.1649)$、$(0.5693,0.1974,0.2332)$；预期票款 $0.6213$、$0.6391$、$0.5451$；平均 $\\Delta CS$ 为 $0.0000$、$-0.0601$、$-0.4352$。对每个人、每个 $m$，softmax 分母保证概率和恰为 1（到机器精度）；表中第三行显示的和为 $0.9999$，只是三位小数四舍五入的结果，不是模型错误。',
           'Reproduce the three rows for $m\\in\\{1.0,1.1,2.0\\}$: shares $(0.3979,0.4459,0.1562)$, $(0.4178,0.4173,0.1649)$, $(0.5693,0.1974,0.2332)$; expected receipts $0.6213$, $0.6391$, $0.5451$; mean $\\Delta CS$ of $0.0000$, $-0.0601$, $-0.4352$. For every person and every $m$ the softmax denominator makes the probabilities sum to exactly one up to machine precision; the displayed third row sums to $0.9999$ purely from rounding to three decimals and is not a model error.', true,
           '逐人核对归一化是必要的实现检查：若某个人的概率和偏离 1，说明 $X_i(m)$ 的更新或分母计算有误。表内数字是聚合均值并经过四舍五入，因此不能直接相加判断归一化，必须在个人层面检查。',
           'Checking normalization person by person is a necessary implementation check: a person-level sum away from one would reveal an error in updating $X_i(m)$ or in the denominator. Table entries are rounded aggregate means, so they cannot be summed directly to judge normalization; the check belongs at the person level.'],
          ['第三行份额之和为 $0.9999$，说明反事实计算存在归一化错误。',
           'The third row sums to $0.9999$, which shows a normalization error in the counterfactual.', false,
           '$0.9999$ 是三位小数四舍五入的结果；归一化应在个人层面以机器精度检查。把显示舍入当成模型错误，会误报 bug。',
           '$0.9999$ is the result of rounding to three decimals; normalization is checked person by person at machine precision. Treating display rounding as a model error reports a bug that does not exist.'],
          ['归一化只在 $m=1$ 时成立，因为那时使用的是观测协变量。',
           'Normalization holds only at $m=1$, because only then are the observed covariates used.', false,
           'softmax 对任意 $m$ 都把概率除以同一个分母，因此对每个 $m$ 都归一化；把归一化与是否使用观测协变量联系起来是错误。',
           'For any $m$ the softmax divides probabilities by one common denominator, so normalization holds for every $m$; linking normalization to the use of observed covariates is wrong.'],
          ['应当把三行的份额按列相加来检查归一化。',
           'Normalization should be checked by summing the shares of the three rows down each column.', false,
           '归一化是同一个人的三个备选概率之和，检查应沿行（备选维）而不是沿列（乘子维）。按列相加没有归一化含义。',
           'Normalization is the sum of the three alternative probabilities for one person, so the check runs along a row (the alternative dimension), not down a column (the multiplier dimension). Column sums carry no normalization meaning.']
        ]],
        ['q', {
          zh: '**2.19（代码）** 用另一个事先声明的 seed 重复 bootstrap。报告原始优化器失败与数值验收规则。',
          en: '**2.19 (Code)** Repeat the bootstrap with a different declared seed. Report raw optimizer failures and the numerical acceptance rule.'
        }, [
          ['把 seed 从 20260902 换成另一个事先声明的值，保持相同的个体水平非参数 bootstrap 与复制次数（199）：每个复制重抽完整个人记录并重估，先记录优化器状态与得分残差，再计算 $m=1.1$ 的政策结果。分别报告 raw success 的数量（规范运行是 185/199）与通过事先写好的验收规则的数量（规范运行 199/199：输出有限、价格系数为负、概率和与 1 的差在 $10^{-10}$ 内、最大得分分量小于 $10^{-4}$）。',
           'Replace seed 20260902 with another value declared in advance, keeping the same individual-level nonparametric bootstrap and replication count (199): each replication resamples complete person records and reestimates, recording optimizer status and score residuals before recomputing the $m=1.1$ policy result. Report separately the number of raw successes (185 of 199 in the canonical run) and the number passing the prespecified acceptance rule (199 of 199 there: finite outputs, a negative price coefficient, probabilities summing to one within $10^{-10}$, and a maximum absolute score component below $10^{-4}$).', true,
           '必须把优化器原始成功标志与研究者设定的数值验收规则分开报告，因为两者含义不同：前者是求解器自报状态，后者是对解的性质的检查。绝不能因为没有原始成功标志就静默删除复制。',
           'The raw optimizer success flag and the researcher acceptance rule must be reported separately because they mean different things: the first is the solver self-report, the second a check on the properties of the solution. A replication must never be deleted silently for lacking a raw success flag.'],
          ['只报告通过验收规则的复制数，不报告 raw success。',
           'Report only the number of replications passing the acceptance rule, not the raw successes.', false,
           '这会掩盖 14 个原始标志未成功的复制，让读者以为所有运行都干净；本章明确要求两个计数都报告、失败不静默删除。',
           'This hides the fourteen replications without a raw success flag and suggests that all runs were clean; the chapter requires both counts and forbids silently dropping failures.'],
          ['把未通过 raw success 的复制删除，因为它们不是有效样本。',
           'Delete the replications without raw success because they are not valid samples.', false,
           '删除等于按数值方便选择 bootstrap 样本；未诊断的失败是待解的数值问题，而不是可丢弃的噪声。',
           'Deleting them selects the bootstrap sample by numerical convenience; an undiagnosed failure is an open numerical question, not discardable noise.'],
          ['看到结果后再调整验收规则，使全部复制都通过。',
           'Adjust the acceptance rule after seeing the results so that every replication passes.', false,
           '事后调整验收规则会破坏重抽样程序的可信度；规则必须在看到结果之前预设，否则区间不再是关于该程序的陈述。',
           'Adjusting the rule after seeing results destroys the credibility of the resampling procedure; the rule must be set before results are seen, or the interval no longer describes that procedure.']
        ]],
        ['p', { zh: '**审计（Audit）**', en: '**Audit**' }],
        ['q', {
          zh: '**2.20（审计）** 写一页审计，用三栏列出：模拟器强加的事实、由模拟样本估计的量、以及只在政策计算中使用的假设。',
          en: '**2.20 (Audit)** Write a one-page audit with three columns: facts imposed by the simulator, quantities estimated from the simulated sample, and assumptions used only in the policy calculation.'
        }, [
          ['列 1（模拟器强加）：$\\beta_0=(0.6,-0.25,0.9,-1.1)$；$q_{ij}$ 独立标准正态；价格基准 $(1.0,1.4,1.8)$、独立正态噪声标准差 0.12、下界 0.2；价格与冲击独立；冲击跨备选独立且为 Type I 极值；$N=20{,}000$、seed 20260831。列 2（由模拟样本估计）：$\\hat\\beta$ 与标准误、得分与黑塞、拟合份额、目标 $16597.281940$。列 3（仅政策计算使用）：准线性、共同且不变的货币系数、固定极值尺度、固定选择集与非价格属性、价格外生且无供给、容量、质量或均衡响应、bootstrap 重抽样规则。',
           'Column 1 (imposed by the simulator): $\\beta_0=(0.6,-0.25,0.9,-1.1)$; independent standard normal $q_{ij}$; price bases $(1.0,1.4,1.8)$ with independent normal noise of standard deviation 0.12 and a lower bound of 0.2; price independent of the shocks; independent Type I extreme-value shocks; $N=20{,}000$ and seed 20260831. Column 2 (estimated from the simulated sample): $\\hat\\beta$ and standard errors, score and Hessian, fitted shares, and the objective $16597.281940$. Column 3 (used only in the policy calculation): quasilinearity, a common and invariant money coefficient, a fixed extreme-value scale, a fixed choice set and fixed non-price attributes, an external price with no supply, capacity, quality, or equilibrium response, and the bootstrap resampling rule.', true,
           '三栏分别对应数据生成过程的事实、样本中的估计量、以及反事实额外维护的假设。把三者混在一起，读者就无法判断哪条结论由数据支撑、哪条由模型假设支撑；本章的评估框架正是围绕这一区分建立的。',
           'The three columns separate facts of the data-generating process, quantities estimated from the sample, and assumptions additionally maintained for the counterfactual. Mixing them leaves the reader unable to tell which conclusion is supported by data and which by model assumptions; the assessment framework of the chapter is built on that distinction.'],
          ['把 $\\hat\\beta$ 放进第一栏，因为它是模型的核心对象。',
           'Put $\\hat\\beta$ in the first column because it is the central object of the model.', false,
           '第一栏是模拟器强加的事实，$\\hat\\beta$ 是从样本估计出的量，属于第二栏。混淆两者会让参数恢复看起来像数据事实而非实现检查。',
           'The first column holds facts imposed by the simulator, while $\\hat\\beta$ is estimated from the sample and belongs in the second. Confusing them makes parameter recovery look like a data fact rather than an implementation check.'],
          ['把 IIA 放进第三栏，因为它只在反事实中起作用。',
           'Put IIA in the third column because it matters only in the counterfactual.', false,
           'IIA 由模拟器抽取的独立极值冲击强加（第一栏），并在估计中被维持；它贯穿数据生成、估计与反事实，不是仅政策计算使用的假设。',
           'IIA is imposed by the independent extreme-value shocks drawn by the simulator (column 1) and is maintained in estimation; it runs through data generation, estimation, and the counterfactual, and is not an assumption used only in the policy calculation.'],
          ['只需要两栏：估计出的量与假设。',
           'Only two columns are needed: estimated quantities and assumptions.', false,
           '缺少模拟器强加一栏，就无法说明估计与政策计算在多大程度上继承而非检验了数据生成过程的设定；三栏的区分正是审计的目的。',
           'Without the imposed-by-simulator column there is no way to say how far estimation and policy calculation inherit rather than test the data-generating process; the three-way distinction is the point of the audit.']
        ]],
        ['q', {
          zh: '**2.21（审计）** 把外部设定的价格换成由供给方选择的价格。在重算利润与社会福利之前，列出所需追加的方程。',
          en: '**2.21 (Audit)** Replace the externally set price with a price chosen by a supplier. List the extra equations required before recomputing profit and social welfare.'
        }, [
          ['需要：成本函数（或每个备选的边际成本与固定成本）；把价格映射为数量或份额的需求系统（份额乘以市场规模）；厂商的目标函数与定价一阶条件，例如 $p_j$ 使边际收益等于边际成本，含自身与交叉价格导数，多产品厂商还要处理产品间相互影响；若涉及多个厂商，还需要均衡概念乃至选解规则；福利核算还需消费者剩余加厂商利润、政府收支与外部性。补上这些方程后，才能重解均衡价格并计算利润与福利，而不是把价格当作固定输入。',
           'Required: a cost function (or marginal and fixed cost per alternative); the demand system mapping prices into quantities or shares (shares times market size); the firm objective and pricing first-order conditions, for instance $p_j$ such that marginal revenue equals marginal cost, involving own- and cross-price derivatives, with multi-product interaction for a multi-product firm; an equilibrium concept and possibly a selection rule when several firms are involved; and for welfare, consumer surplus plus producer profit, government accounts, and externalities. Only with these equations can the equilibrium price be re-solved and profit and welfare computed, rather than taking the price as a fixed input.', true,
           "解析：把外生价格换成厂商选择的价格，是把一个**结果**变成由一阶条件决定的内生对象，需要补齐：成本函数（或每个备选的边际成本与固定成本）；把价格映射为份额的需求系统 $s(p)$ 与市场规模；厂商目标函数与定价一阶条件，例如 $p_j$ 使边际收益等于边际成本，含自身与交叉价格导数 $\\frac{\\partial s_k}{\\partial p_j}$，多产品厂商还要处理产品间相互影响；涉及多个厂商时还需要均衡概念乃至选解规则；福利核算还需要消费者剩余、厂商利润、政府收支与外部性。结论：只有补上这些方程才能重解均衡价格并计算利润与福利；没有成本侧对象利润无从定义，多厂商情形下价格也不确定。选项 1 用“边际成本加固定加成”仍需要成本函数，且加成通常是需求弹性的函数、随价格内生变化；选项 2 保持价格固定，把结果当原语，得到的利润数字内部不一致；选项 3 只报消费者 log-sum 福利，会遗漏生产者侧对象。",
           "Replacing an exogenous price by a firm-chosen price turns an outcome into an endogenous object determined by first-order conditions, and the additional equations are: a cost function (or marginal and fixed cost per alternative); the demand system mapping prices into shares $s(p)$ together with market size; the firm objective and its pricing first-order conditions, for instance $p_j$ such that marginal revenue equals marginal cost, involving own and cross derivatives $\\frac{\\partial s_k}{\\partial p_j}$ and multi-product interaction for a multi-product firm; an equilibrium concept, and a selection rule when several firms are involved; and for welfare accounting, consumer surplus, producer profit, government accounts, and externalities. Conclusion: only with these equations can the equilibrium price be re-solved and profit and welfare computed, since without cost-side objects profit is undefined and with several firms the price is indeterminate. Option 1 still needs a cost function, and the markup is typically a function of demand elasticities that varies endogenously with price; option 2 keeps the price fixed and treats an outcome as a primitive, so the profit number is internally inconsistent; option 3 reports consumer log-sum welfare only and omits the producer-side objects."],
          ['只需把价格替换为“边际成本加一个固定加成”，不需要成本函数。',
           'Just replace the price by marginal cost plus a fixed markup; no cost function is needed.', false,
           '固定加成仍然需要边际成本，而边际成本来自成本函数；此外加成通常是需求价格弹性的函数，随价格内生变化。省略成本与需求斜率会把均衡问题当成恒等式。',
           'A fixed markup still needs marginal cost, which comes from a cost function; moreover the markup is typically a function of demand elasticities and varies endogenously with price. Omitting cost and demand slopes turns an equilibrium problem into an identity.'],
          ['价格仍作为外生输入固定，只是额外报告一个利润数字。',
           'Keep the price fixed as an exogenous input and merely report a profit number as well.', false,
           '这正是把结果当原语：厂商定价意味着政策或成本变化后价格会重新决定，固定价格得到的利润数字内部不一致。',
           'This treats an outcome as a primitive: firm pricing means the price is redetermined after a policy or cost change, so a profit number computed at a fixed price is internally inconsistent.'],
          ['只需要消费者的 log-sum 福利，厂商侧不需要额外方程。',
           'Only the consumer log-sum welfare is needed; no extra equations are required on the firm side.', false,
           '厂商选择价格需要成本与定价方程；社会福利用利润或厂商剩余构成，只有消费者剩余会遗漏生产者侧对象。',
           'A firm choosing a price needs cost and pricing equations, and social welfare includes profit or producer surplus; consumer surplus alone omits the producer-side objects.']
        ]],
        ['co', 'extra', { zh: "**站点更正。** 本站原先对练习 2.13 的解析把“只删分母、保留分子”时的概率之和方向写反了。正确结果是 $\\sum_j P_{ij}=1+\\frac{\\exp(V_{i2})}{\\exp(V_{i0})+\\exp(V_{i1})}>1$（被删备选的分子项仍在，而分母变小，故三项之和大于 1），而不是小于 1；归一化、得分与估计测试仍然失败，结论不变。教材原题（“从 softmax 分母中删掉一个备选而不改分子，记录哪些测试失败”）本身没有断言方向。", en: "**Site correction.** The site earlier solution to exercise 2.13 reversed the direction of the probability sum when only the softmax denominator drops an alternative while its numerator is kept. The correct result is $\\sum_j P_{ij}=1+\\frac{\\exp(V_{i2})}{\\exp(V_{i0})+\\exp(V_{i1})}>1$ (the dropped alternative keeps its numerator term while the denominator shrinks, so the three terms sum to more than one), not less than one; the normalization, score, and estimation tests still fail, so the conclusion is unchanged. The printed exercise (“remove one alternative from the softmax denominator without changing the numerator; record which tests fail”) asserted no direction." }]
      ] },
    { id: 's10', t: { zh: '注释与延伸阅读', en: 'Notes and further reading' },
      bl: [
        ['p', { zh: '教材的“注释与延伸阅读”给出本章的三条文献线索，并在末尾说明接下来的四章如何回到这个例子。', en: 'The chapter notes and further reading give three source threads for this chapter and close by explaining how the next four chapters return to the example.' }],
        ['ul', [
          { zh: 'McFadden, D.（1974）《Conditional Logit Analysis of Qualitative Choice Behavior》，收入 Zarembka, P. 编《Frontiers in Econometrics》，Academic Press，105–142：推导条件 logit 选择概率及其计量应用。',
            en: 'McFadden, D. (1974), “Conditional Logit Analysis of Qualitative Choice Behavior”, in Zarembka, P. (ed.), Frontiers in Econometrics, Academic Press, 105–142: derives conditional logit choice probabilities and their econometric use.' },
          { zh: 'Train, K. E.（2009）《Discrete Choice Methods with Simulation》第 2 版，Cambridge University Press：在统一的随机效用框架下发展 logit、嵌套 logit、混合 logit、模拟方法与福利计算。',
            en: 'Train, K. E. (2009), Discrete Choice Methods with Simulation, 2nd ed., Cambridge University Press: develops logit, nested logit, mixed logit, simulation methods, and welfare calculations in a common random utility framework.' },
          { zh: 'McFadden, D.（1989）《A Method of Simulated Moments for Estimation of Discrete Response Models without Numerical Integration》，《Econometrica》57(5)，995–1026：引入离散响应模型的模拟矩方法，用于闭式概率不再可得的情形。',
            en: 'McFadden, D. (1989), “A Method of Simulated Moments for Estimation of Discrete Response Models without Numerical Integration”, Econometrica 57(5), 995–1026: introduces simulated moments for discrete response models, a method used after closed-form probabilities become unavailable.' }
        ]],
        ['p', { zh: '接下来的四章会回到这个例子。第 3 章研究识别与归一化，第 4 章比较估计量接口，第 5 章处理计算与统计不确定性，第 6 章发展模型评估与政策报告。', en: 'The next four chapters return to this example. Chapter 3 studies identification and normalization, Chapter 4 compares estimator interfaces, Chapter 5 treats computation and statistical uncertainty, and Chapter 6 develops model assessment and policy reporting.' }]
      ] }
  ],
  tail: [
    ['co', 'takeaway', { zh: '· 独立 Type I 极值冲击把效用比较变成 logit 概率；归一化移除位置与尺度。\n· 选择构成似然与得分；估计器最小化负对数似然；数值报告需要多起点、导数核对与残差。\n· 份额拟合被得分方程“机械保证”，是弱评估结果；IIA 才是关于替代的实质性主张。\n· 反事实与福利继承了 IIA、准线性、稳定货币系数、固定选择集与无供给响应的全部维持假设。', en: '· Independent Type-I EV shocks turn utility comparisons into logit probabilities; normalization removes location and scale. · Choices form a likelihood and score; estimation minimizes negative log likelihood; numerical reports need multistart, derivative checks, residuals. · Share fit is mechanically guaranteed by the score equations — a weak assessment; IIA is the substantive claim about substitution. · Counterfactuals and welfare inherit every maintained assumption: IIA, quasilinearity, stable money coefficient, fixed choice set, no supply response.' }],
    ['p', { zh: '下一章（第 3 章）回到“1975 年两个比较”并问一个优化器无法回答的总体问题：是哪条变异与哪些限制识别了这个答案？识别先于估计。', en: 'Chapter 3 returns to the 1975 comparisons and asks a population question no optimizer can settle: which variation and which restrictions identified this answer? Identification comes first; the estimator can wait.' }]
  ]
};
