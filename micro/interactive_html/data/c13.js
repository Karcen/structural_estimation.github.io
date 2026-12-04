/* data/c13.js — Part V · Ch.13: Recursive Choice as an Empirical Model.
   Defines window.SE_P['13'].
   Source: latex/chapters/ch13/main.tex
   and the ten section files in latex/chapters/ch13/. */window.SE_P = window.SE_P || {};
window.SE_P["13"] = {
  "sub": {
    "zh": "第 11 章处理后的公交抽取提供了一个具体应用。本章重建一般框架：选择数据揭示什么、哪些限制识别支付，以及计算必须保留什么。",
    "en": "The processed bus extract in Chapter 11 supplies a concrete application. This chapter reconstructs the general framework: what choice data reveal, what restrictions identify payoffs, and what computation must preserve."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "公交记录展示了里程与更换历史，却没有记录经理的主观转移信念或目标函数。动态模型把这些观测与信息、时序、成本和未来状态的明确假设结合起来。",
        "en": "The bus records show mileage and replacement histories. They do not record the manager’s subjective transition beliefs or objective function. A dynamic model uses these observations together with explicit assumptions about information, timing, costs, and future states."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "这是一个**动态离散选择**问题：动作是离散的（大修或保养）；驱动决策的状态（自上次更换以来的累积里程）随时间的演化**取决于选了哪个动作**；当天支付取决于当天状态与动作，明天的状态分布也取决于它。高里程的车今天保养更贵，而且**除非大修，明天会更贵**。于是代理人的问题不是最大化当期支付，而是最大化当期与贴现未来支付之和——所选策略必须把“今天的选择如何移动明天的处境”算进去。",
        "en": "This is a **dynamic discrete-choice** problem. The action is discrete (overhaul or maintain); the state that drives the decision — accumulated mileage since the last engine replacement — changes over time in a way that **depends on which action was taken**; the payoff today depends on the state today and the action taken, but so does the distribution of states tomorrow. A high-mileage bus costs more to maintain today and will cost more tomorrow **unless it is overhauled**. The agent’s problem is therefore not to maximize current payoff but to maximize the sum of current and discounted future payoffs, choosing a policy that accounts for how today’s choice shifts tomorrow’s situation."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "第 10 章提供 Bellman 基础，第 11–12 章展示 Rust 似然与 CCP 变换。本章把这些计算放入经验模型的信息集、信念、递归识别、归一化和福利框架。第 11–14 章进一步处理单主体模型的实施与经济扩展，第 16 章转向策略相互依赖。",
        "en": "Chapter 10 supplies the Bellman foundations, and Chapters 11–12 illustrate the Rust likelihood and CCP transformations. This chapter places those calculations within an empirical framework for information, beliefs, recursive identification, normalization, and welfare. Chapters 11–14 develop single-agent implementation and economic extensions; Chapter 16 turns to strategic interaction."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "必须反复作出的决策",
        "en": "A decision that has to be made again"
      },
      "bl": [
        [
          "p",
          {
            "zh": "静态选择只需要比较当前备选：观测选择集、评估各选项的即时支付、挑最好的。在动态问题里，**今天的动作改变明天的状态**，所以当期支付与由此得到的继续价值必须被联合比较。是否更换发动机、工人是接受工作还是转换职业、家庭今年是否多储蓄——都具有这种跨期联系。",
            "en": "Static choice requires only comparing current alternatives: observe the choice set, evaluate each option’s immediate payoff, pick the best. In a dynamic problem, **today’s action changes tomorrow’s state**, so the current payoff and the continuation value of the resulting state must be compared jointly. Whether to replace a bus engine, whether a worker takes a job or switches occupation, whether a household saves more this year — all exhibit this intertemporal linkage."
          }
        ],
        [
          "p",
          {
            "zh": "每期开始时，决策者观察 $x_t$ 与当期动作专项冲击 $\\varepsilon_t$，选择 $a_t$，获得 $u(a_t,x_t;\\theta)+\\varepsilon_t(a_t)$，随后按 $P_\\theta(\\cdot\\mid x_t,a_t)$ 抽取 $x_{t+1}$。模型假设给定 $(x_t,a_t)$ 后，下一期状态创新独立于当期支付冲击及更早历史，并假设代理人知道所维持的转移法则。这些假设支撑继续价值的期望；账册本身不能确立它们。",
            "en": "At the start of period $t$, the decision maker observes $x_t$ and the current action-specific shocks $\\varepsilon_t$, chooses $a_t$, receives $u(a_t,x_t;\\theta)+\\varepsilon_t(a_t)$, and then draws $x_{t+1}$ from $P_\\theta(\\cdot\\mid x_t,a_t)$. The model assumes that, conditional on $(x_t,a_t)$, next-period state innovations are independent of the current payoff shocks and earlier history. The agent knows the maintained transition law. These assumptions supply the continuation expectation; the ledger alone does not establish them."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**定义（经验状态）**：$x_t$ 概括决定当期支付及未来支付相关状态的条件分布所需的持续性信息。某个分量可以只通过未来转移起作用。动作前观察到的暂时冲击由 $\\varepsilon_t$ 单独表示。",
            "en": "**Definition (empirical state):** $x_t$ summarizes the persistent information needed for current payoffs and the conditional law of future payoff-relevant states. A component can matter only through future transitions. Transitory shocks observed before the action are represented separately by $\\varepsilon_t$."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**把数据里所有滞后变量都塞进状态，并不会自动得到马尔可夫模型。** 如果遗漏了持续性的**未观测异质性**，两辆观测里程相同的车可能因潜在机况不同而面对不同的未来风险；反过来，把无关历史放进状态，只会扩大状态空间而**不增加识别信息**。每一个动态结构估计都以“状态设计问题”开始，而这个选择直接决定识别、计算与解释。",
            "en": "**Including all lagged variables from the data does not automatically yield a Markov model.** If persistent **unobserved heterogeneity** is omitted, two buses with the same observed mileage may have different future risk due to latent engine condition; conversely, including irrelevant history expands the state space **without adding identifying information**. Every dynamic structural estimation exercise begins as a state-design problem, and that choice has direct consequences for identification, computation, and interpretation."
          }
        ],
        [
          "p",
          {
            "zh": "所维持的时序是观察 $(x_t,\\varepsilon_t)$、选择 $a_t$、获得当期支付、再转移。改变信息结构或冲击时点，就需要改变 Bellman 方程。将这一时序用于公交应用，是对所记录决策的模型解释，不是里程记录已证实的事实。",
            "en": "The maintained timing is observe $(x_t,\\varepsilon_t)$, choose $a_t$, receive the current payoff, then transition. Different information or shock timing requires a different Bellman equation. Applying this timing to the bus application is a modeling interpretation of the recorded decisions, not a fact established by the mileage record."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "Bellman 算子与价值函数",
        "en": "The Bellman operator and its value function"
      },
      "bl": [
        [
          "p",
          {
            "zh": "在无限期平稳环境中，把**整合价值函数** $V(x)$ 定义为“观测到状态之后、但尚未观测到当期动作专项冲击之前”的期望最优价值。对冲击分布 $F_\\varepsilon$，Bellman 算子是",
            "en": "In an infinite-horizon stationary environment, define the **integrated value function** $V(x)$ as the expected optimal value after observing the state but before observing the current action-specific shocks. For shock distribution $F_\\varepsilon$, the Bellman operator is"
          }
        ],
        [
          "eq",
          "(TV)(x)=\\mathbb{E}_\\varepsilon\\left[\\max_{a\\in\\mathcal A(x)}\\left\\{u(a,x;\\theta)+\\varepsilon(a)+\\beta\\mathbb{E}[V(x\\prime)\\mid x,a]\\right\\}\\right]",
          "整合 Bellman 算子：先对冲击取期望，再对动作取最大",
          "The integrated Bellman operator: expectation over shocks outside, maximization over actions inside"
        ],
        [
          "co",
          "formal",
          {
            "zh": "**定理（Bellman 压缩）**：设每个状态有有限且非空的动作集，当期流效用与冲击的期望最大值一致有界，$0<\\beta<1$，且每个转移都是概率核。则 $T$ 把有界函数映射为有界函数，并在 sup 范数下以 $\\beta$ 为模压缩。利用 $|\\max_a q_a-\\max_a r_a|\\le\\max_a|q_a-r_a|$ 和概率核的界，得到 $\\|TV-TW\\|_\\infty\\le\\beta\\|V-W\\|_\\infty$。Banach 定理给出唯一不动点及从任意有界起点出发的收敛。",
            "en": "**Theorem (Bellman contraction):** suppose each state has a finite nonempty action set, the expected maximum of current flow utility and shocks is uniformly bounded, $0<\\beta<1$, and each transition is a probability kernel. Then $T$ maps bounded functions into bounded functions and is a contraction with modulus $\\beta$ in the sup norm. The inequality $|\\max_a q_a-\\max_a r_a|\\le\\max_a|q_a-r_a|$ and the probability-kernel bound give $\\|TV-TW\\|_\\infty\\le\\beta\\|V-W\\|_\\infty$. Banach’s theorem supplies a unique fixed point and convergence from any bounded start."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "该定理在给定原始对象后确立唯一价值。它并不从数据识别这些原始对象，也不排除最优动作并列。数值计算仍需检查近似误差与 Bellman 残差。在连续且独立的极值冲击下，并列的概率为零，因此给定原始对象时模型隐含唯一 CCP。",
            "en": "The theorem establishes a unique value for fixed primitives. It does not identify those primitives from data or rule out tied optimal actions. Numerical work must still check approximation and Bellman residuals. Under continuous independent extreme-value shocks, ties occur with probability zero and the model implies unique CCPs for fixed primitives."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "选择专项价值与效用表示",
        "en": "Choice-specific values and utility representation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "选择专项价值将确定性的当期支付与继续价值分开。其绝对水平和整合价值都不是直接观测。维持冲击分布后，内点选择概率识别相对选择专项价值；水平还需要支付限制与动态方程。",
            "en": "Choice-specific values separate the deterministic current payoff from continuation value. Neither their absolute levels nor the integrated value are directly observed. Under a maintained shock distribution, interior choice probabilities identify relative choice-specific values; levels require additional payoff restrictions and the dynamic equations."
          }
        ],
        [
          "eq",
          "v(a,x;\\theta)=u(a,x;\\theta)+\\beta\\int V^*(x\\prime)\\,\\mathrm{d}P_\\theta(x\\prime\\mid x,a)",
          "选择专项价值：当期流效用 + 转移核下的继续价值",
          "Choice-specific value: current flow utility plus the continuation value under the transition kernel"
        ],
        [
          "p",
          {
            "zh": "转移期望使 $v(a,x;\\theta)$ 同时依赖流支付与未来价值。与规范 Python 代码一致，采用相互独立、单位尺度且中心化为均值零的 I 型极值冲击。其整合最大值具有 log-sum 形式",
            "en": "The transition expectation makes $v(a,x;\\theta)$ depend on both flow payoffs and future values. Use independent unit-scale Type-I extreme-value shocks centered to have mean zero, as in the canonical Python code. Their integrated maximum has the log-sum form"
          }
        ],
        [
          "eq",
          "V^*(x)=\\log\\sum_{a\\in\\mathcal A(x)}\\exp\\{v(a,x;\\theta)\\}",
          "中心化极值冲击的 log-sum；未中心化冲击使价值增加 $\\frac{\\gamma_{\\mathrm E}}{1-\\beta}$，不改变 CCP",
          "Log-sum with centered extreme-value shocks; uncentered shocks raise values by $\\frac{\\gamma_{\\mathrm E}}{1-\\beta}$ and leave CCPs unchanged"
        ],
        [
          "co",
          "formal",
          {
            "zh": "**二元相对价值表示**：定义 $\\Delta v(x)=v(1,x)-v(0,x)$，则 $P(1\\mid x)=\\frac{1}{1+\\exp\\{-\\Delta v(x)\\}}$。用 $(0,\\Delta v)$ 表示当期选择比较不改变概率。但在 Bellman 方程内直接将结构性 $v(0,x)$ 置零是另一种操作，一般会改变继续价值。动态位置变换还必须调整流支付。",
            "en": "**Binary relative-value representation:** define $\\Delta v(x)=v(1,x)-v(0,x)$, so $P(1\\mid x)=\\frac{1}{1+\\exp\\{-\\Delta v(x)\\}}$. Representing current choice comparisons by $(0,\\Delta v)$ is harmless. Setting the structural $v(0,x)$ to zero inside the Bellman equation is a different operation and generally changes continuation values. Dynamic location transformations must also adjust flow payoffs."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "观测 CCP 限制的是支付差与继续价值差之和。识别流支付需要限制可容许的支付函数、数据支撑及动态设计的秩。只移动转移而不直接改变当期支付的变量可以提供帮助，但这种排除是可选设计之一，并非普遍必要条件。",
            "en": "Observed CCPs restrict payoff differences plus continuation differences. Identifying flow payoffs requires restrictions on their admissible functions, support, and rank of the resulting dynamic design. A variable that shifts transitions without directly shifting current payoffs can help, but such an exclusion is one possible design rather than a universal necessary condition."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "观测转移能够恢复什么",
        "en": "What observed transitions can recover"
      },
      "bl": [
        [
          "p",
          {
            "zh": "转移核 $P_\\theta(x\\prime\\mid x,a)$ 在动态结构模型里做两件事：一是把当前状态与动作转成下一期状态的概率分布，给价值函数以跨期内容；二是在估计中必须能从观测到的状态序列里被还原。这两个角色构成一个约束：**状态变量必须既在经济上充分，又在统计上跨期可观测**。",
            "en": "The transition kernel $P_\\theta(x\\prime\\mid x,a)$ does two jobs: it converts the current state and action into a distribution over next-period states, giving the value function its intertemporal content; and in estimation it must be recoverable from observed state sequences. These two roles create a constraint: **the state variable must be both economically sufficient and statistically observable across periods**."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "状态完全观测且充分时，总体条件转移法则在有数据支撑的状态—动作对上识别。有限状态的单元格频率可估计它，却不能揭示未访问单元格。参数化转移可由 $\\theta_P$ 索引。连续状态在适当光滑性与支撑下也可使用非参数方法，但维数与稀疏数据会增加估计难度。潜在状态需要测量与过滤模型。",
            "en": "With fully observed sufficient states, the population conditional transition law is identified on supported state-action pairs. Finite-state cell frequencies estimate it; they provide no information for unvisited cells. A parameterized law may be indexed by $\\theta_P$. Continuous states permit nonparametric methods under suitable smoothness and support, though dimension and sparse data make estimation harder. Latent states require a measurement and filtering model."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**定义（转移—支付可分离性）**：若存在不相交的参数向量 $\\theta_u$ 与 $\\theta_P$，使 $u(a,x;\\theta)=u(a,x;\\theta_u)$ 且 $P(x\\prime\\mid x,a;\\theta)=P(x\\prime\\mid x,a;\\theta_P)$，其中 $\\theta=(\\theta_u,\\theta_P)$，则称该动态离散选择模型具有**转移—支付可分离性**。",
            "en": "**Definition (transition-payoff separability):** a dynamic discrete-choice model exhibits **transition-payoff separability** if there exist disjoint parameter vectors $\\theta_u$ and $\\theta_P$ such that $u(a,x;\\theta)=u(a,x;\\theta_u)$ and $P(x\\prime\\mid x,a;\\theta)=P(x\\prime\\mid x,a;\\theta_P)$, with $\\theta=(\\theta_u,\\theta_P)$."
          }
        ],
        [
          "p",
          {
            "zh": "在 Rust 的公交发动机模型里，里程累积的转移概率既不依赖更换成本 $\\theta_{\\mathrm{RC}}$ 也不依赖保养成本系数，因此可以在**第一步**单独估出，与支付函数分开。可分离性成立时，$\\theta_P$ 可以仅凭观测到的状态序列用极大似然估计，**完全不需要求解 Bellman 方程**，这既降低计算负担也改善数值稳定性。",
            "en": "In Rust’s bus engine model the transition probabilities for mileage accumulation depend on neither the replacement cost $\\theta_{\\mathrm{RC}}$ nor the maintenance cost coefficient, and can therefore be estimated **separately** from the payoff function in a first step. When separability holds, $\\theta_P$ can be estimated by maximum likelihood from the observed state sequence alone, **without solving the Bellman equation at all**, which reduces the computational burden and can improve numerical stability."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**可分离性必须明确指定。** 观测到的努力选择可以影响转移，而不导致支付参数与转移参数重叠。参数确有重叠时，估计必须通过似然、联合矩或其他一致的判据保留联合限制。NFXP 与 MPEC 是计算表述，并不是不可分离性强制要求的方法。",
            "en": "**Separability must be specified.** An observed effort choice can affect the transition without making payoff and transition parameters overlap. When parameters do overlap, estimation must respect their joint restrictions, using likelihood, joint moments, or another coherent criterion. NFXP and MPEC are computational formulations, not consequences forced by nonseparability."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "观测路径的似然",
        "en": "A likelihood for an observed path"
      },
      "bl": [
        [
          "p",
          {
            "zh": "条件于每个代理人的初始状态。假设当期冲击在给定完整状态后跨动作独立，服从所维持的极值分布，跨代理人与时期独立，并条件独立于下一期状态创新。路径似然结合选择概率与观测转移。若动作观测到 $T$ 而转移只观测到 $T-1$，应保留最后一期选择贡献。",
            "en": "Condition on each agent’s initial state. Assume current shocks are independently distributed across actions with the maintained extreme-value law conditional on the complete state, independent across agents and periods, and conditionally independent of next-state innovations. The path likelihood then combines choice probabilities with observed transitions. If actions are observed through $T$ but transitions only through $T-1$, retain the final choice contribution."
          }
        ],
        [
          "eq",
          "\\ell_i(\\theta)=\\sum_{t=0}^{T}\\log P(a_{it}\\mid x_{it};\\theta)+\\sum_{t=0}^{T-1}\\log P_\\theta(x_{i,t+1}\\mid x_{it},a_{it})",
          "条件于初始状态的路径对数似然；$\\ell(\\theta)=\\sum_i\\ell_i(\\theta)$",
          "Path log-likelihood conditional on the initial state; $\\ell(\\theta)=\\sum_i\\ell_i(\\theta)$"
        ],
        [
          "p",
          {
            "zh": "选择项需要动态一致的选择专项价值。NFXP 通过 Bellman 求解计算这些价值；CCP 与约束表述则以不同方式组织同一组限制。转移参数可分离时，单独最大化转移项可得到第一阶段估计量。但选择也可能包含转移参数的信息，因此它不必等于联合完全信息极大似然。",
            "en": "The choice term requires dynamically consistent choice-specific values. NFXP computes them with a Bellman solve; CCP and constrained formulations organize the same restrictions differently. With separable transition parameters, maximizing the transition term alone supplies a first-stage estimator. It need not equal joint full-information maximum likelihood, because choices can also carry information about transition parameters."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "两阶段估计必须将转移估计的不确定性传入支付与政策推断，并保留阶段间协方差。忽略这一贡献可能向任一方向扭曲不确定性。Bootstrap 应重抽独立代理人的完整路径，并重复两阶段；重抽月度行会破坏所维持的依赖结构。",
            "en": "A two-stage estimator must propagate transition-estimation uncertainty into payoff and policy inference, including covariance between stages. Ignoring that contribution can distort uncertainty in either direction. A bootstrap should resample independent agents with their whole paths and repeat both stages; resampling monthly rows destroys the maintained dependence structure."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "状态设计决定经验模型",
        "en": "State design determines the empirical model"
      },
      "bl": [
        [
          "p",
          {
            "zh": "指定状态变量**不是**“真正建模工作之前的数据预处理步骤”。它是那个对识别、计算与解释影响最直接的建模决定。有效状态必须**同时**支撑期内支付与转移法则；马尔可夫假设要求条件于 $(x_t,a_t)$，下一期状态 $x_{t+1}$ 与全部历史 $(x_s,a_s)_{s<t}$ 独立。**若这一条件独立在数据中不成立，所指定的状态就是错的。**",
            "en": "Specifying the state variable is **not** a data-preprocessing step that precedes the real modeling work. It is the modeling decision with the most direct consequences for identification, computation, and interpretation. A valid state must **simultaneously** support the within-period payoff and the transition law; the Markov assumption requires that, conditional on $(x_t,a_t)$, the next-period state $x_{t+1}$ is independent of all history $(x_s,a_s)_{s<t}$. **If that conditional independence fails in the data, the specified state is incorrect.**"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**遗漏与支付相关的持续性变量**会制造虚假动态：若保养成本取决于与观测里程相关但未被其完全捕获的潜在磨损，估出的保养成本函数会把磨损效应**归给里程**，估出的策略函数是真实策略与该遗漏变量的混合，反事实预测随之有偏。",
              "en": "**Omitting a payoff-relevant persistent variable** creates spurious dynamics: if maintenance costs depend on latent wear correlated with observed mileage but not fully captured by it, the estimated cost function attributes the wear effect **to mileage**, the estimated policy is a mixture of the true policy and the agent’s response to the omitted variable, and counterfactual predictions are biased."
            },
            {
              "zh": "**把无关历史纳入状态**会膨胀状态空间、减少每个单元的观测数；在有限样本下，经验 CCP 与转移频率都更噪，**识别没有改善而方差上升**。",
              "en": "**Including irrelevant history** inflates the state space and reduces observations per cell; in finite samples the empirical CCPs and transition frequencies become noisier, **increasing variance without improving identification**."
            },
            {
              "zh": "**未观测异质性**大概是最常见的状态误设：若代理人在研究者观察不到的方式上**持续**不同，且这种差异同时影响选择与未来状态，则维持的条件独立假设失效。常见补救是有限混合、随机效应与相关随机系数——每一种都增加一个潜在离散或连续状态，必须在似然中积分掉，计算成本随异质性设定的丰富程度上升。",
              "en": "**Unobserved heterogeneity** is perhaps the most common form of state misspecification: if agents differ **persistently** in a way the researcher does not observe, and that difference affects both choices and future states, the maintained conditional-independence assumption fails. Standard remedies are finite mixture models, random effects, and correlated random coefficients — each adds a latent discrete or continuous state that must be integrated out of the likelihood, at a computational cost that grows with the richness of the specification."
            }
          ]
        ],
        [
          "co",
          "intuition",
          {
            "zh": "独立的暂时冲击本身就会使同一状态的代理人作出不同选择。这种离散程度不能确立持续异质性。给定拟定状态后仍有持续的个体选择模式或可预测的历史依赖，才可能支持更丰富的状态或潜在类型模型；其信息与抽样假设仍须明确。",
            "en": "Independent transitory shocks already generate different choices among agents at the same state. Such dispersion does not establish persistent heterogeneity. Persistent agent-specific choice patterns or predictable history dependence after conditioning on the proposed state can instead motivate a richer state or latent-type model; its information and sampling assumptions still need to be stated."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "当自然状态是连续的，网格化 Bellman 迭代就必须离散化。**网格点的数量决定精度与计算之间的权衡**：更粗的网格更快，但可能丢掉动作切换阈值附近的重要变异。标准检查是验证**细化网格时选择概率与价值函数的变化可忽略**，并把网格敏感性**显式报告**出来。",
            "en": "When the natural state is continuous, discretization is necessary for grid-based Bellman iteration. The number of grid points determines the accuracy-computation trade-off: a coarser grid is faster but may lose economically important variation near the action-switching threshold. The standard check is to verify that the choice probabilities and value function change negligibly when the grid is refined, and to **report the grid sensitivity explicitly**."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "如何区分支付、转移与贴现",
        "en": "What separates payoffs, transitions, and discounting"
      },
      "bl": [
        [
          "p",
          {
            "zh": "识别问题是观测选择与转移能否区分可容许的流支付、贴现和转移法则。当期动作可以改变未来状态。静态估计一般会把继续价值差误归于当期支付，除非继续价值差为零，或已被所维持的支付设定正确吸收。 Magnac 与 Thesmar（2002）分析这种不受限支付下的欠识别；第 11 章研究更受限的成本模型。",
            "en": "The identification question is whether the observed choices and transitions distinguish admissible flow payoffs, discounting, and transition laws. Current actions may change future states. A static estimator then generally misattributes continuation-value differences to current payoffs, unless those continuation differences vanish or are correctly absorbed by the maintained payoff specification. Magnac and Thesmar (2002) analyze this unrestricted-payoff underidentification; Chapter 11 studies a more restricted cost model."
          }
        ],
        [
          "eq",
          "\\log P(a\\mid x;\\theta)-\\log P(a\\prime\\mid x;\\theta)=[u(a,x;\\theta)-u(a\\prime,x;\\theta)]+\\beta[\\mathbb{E}V^*(x\\prime|x,a)-\\mathbb{E}V^*(x\\prime|x,a\\prime)]",
          "对数几率识别的是选择专项价值之差，而非当期支付之差",
          "The log odds identify differences in choice-specific values, not differences in current payoffs"
        ],
        [
          "p",
          {
            "zh": "对数几率识别相对选择专项价值。分开流支付与继续价值成分，需要使动态支付设计在可容许参数集合上为单射的限制。转移排除、已知支付成分、有限期限制或满秩参数设计都可能提供这种限制，但必须在所声明的模型中论证其充分性。",
            "en": "Log odds identify relative choice-specific values. Separating their flow and continuation components requires restrictions that make the dynamic payoff design injective on the admissible parameter set. Transition exclusions, known payoff components, finite-horizon restrictions, or a full-rank parametric design can supply such restrictions; their sufficiency must be demonstrated in the stated model."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**命题（动作无关的吸收状态）**：若每个动作均满足 $P(x^*\\mid x^*,a)=1$，则 $x^*$ 处继续价值对动作相同。该状态的观测对数几率在归一化冲击单位下识别当期支付差。这一局部结果本身不能识别其他状态的支付或贴现。",
            "en": "**Proposition (action-independent absorbing state):** if $P(x^*\\mid x^*,a)=1$ for every action, continuation value at $x^*$ is common across actions. The observed log odds identify current payoff differences at that state in normalized shock units. This local result does not by itself identify payoffs or discounting at other states."
          }
        ],
        [
          "p",
          {
            "zh": "更换是重置，而非吸收状态。更换后公交仍可再次累积里程，保留与更换一般对应不同的转移行。重启结构可以简化继续价值计算，却不能使其差消失。",
            "en": "Replacement is a reset, not an absorbing state. A bus can accumulate mileage again after replacement, and keeping and replacing generally imply different transition rows. The restart structure can simplify continuation calculations, but it does not make their difference vanish."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**不受限支付下的贴现欠识别**：固定有支撑的内点 CCP $p_a$ 与转移矩阵 $P_a$，采用中心化单位尺度极值冲击，并令 $u_0=0$。对每个可容许的 $\\beta$，定义 $V_\\beta=(I-\\beta P_0)^{-1}[-\\log p_0]$ 及 $u_{a,\\beta}=\\log p_a+V_\\beta-\\beta P_aV_\\beta$。则 $v_{a,\\beta}=\\log p_a+V_\\beta$ 满足 Bellman 方程并生成同一组 CCP。因此当其他支付函数不受限时，固定参照支付与冲击尺度仍不能识别 $\\beta$。受限的成本函数族可能打破这种等价；必须在该函数族内检查识别。校准还必须与模型时期一致。",
            "en": "**Discount underidentification with unrestricted payoffs:** fix supported interior CCPs $p_a$ and transition matrices $P_a$, use centered unit-scale extreme-value shocks, and impose $u_0=0$. For every admissible $\\beta$, define $V_\\beta=(I-\\beta P_0)^{-1}[-\\log p_0]$ and $u_{a,\\beta}=\\log p_a+V_\\beta-\\beta P_aV_\\beta$. Then $v_{a,\\beta}=\\log p_a+V_\\beta$ satisfies the Bellman equation and reproduces the same CCPs. Thus even a fixed reference payoff and shock scale do not identify $\\beta$ when other payoff functions are unrestricted. A restricted cost family can break this equivalence; identification must then be assessed within that family. Calibration must match the model period."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**动态位置与尺度**：对有界状态势函数 $h$，变换 $\\widetilde u_a=u_a+\\beta P_ah-h$ 得到 $\\widetilde V=V-h$，并保留 CCP。直接从所有当期支付减去 $u_0(x)$，一般并未实施这种变换。因此在反事实中保持参照支付不变是实质性假设。另将所有支付与冲击尺度同时乘以同一正数，也会在固定 $\\beta$ 下保留 CCP。这是不同的等价关系；二者均不能确立贴现识别。",
            "en": "**Dynamic location and scale:** for a bounded state potential $h$, the transformation $\\widetilde u_a=u_a+\\beta P_ah-h$ gives $\\widetilde V=V-h$ and preserves CCPs. Directly subtracting $u_0(x)$ from all current payoffs generally does not implement this transformation. Maintaining a reference payoff under a counterfactual is therefore substantive. Separately, multiplying every payoff and the shock scale by the same positive constant preserves CCPs with $\\beta$ fixed. These are distinct equivalences; neither establishes identification of discounting."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "三种计算接口",
        "en": "Three computational interfaces"
      },
      "bl": [
        [
          "p",
          {
            "zh": "NFXP 在参数搜索内反复求解最优 Bellman 方程。CCP 方法反演相对选择价值，并在估计的固定策略下评价继续价值。它们可避免反复求解最优 Bellman 方程，却仍需动态一致的继续价值计算。",
            "en": "NFXP repeatedly solves the optimal Bellman equation inside parameter search. CCP methods invert relative choice values and evaluate continuation values under an estimated fixed policy. They can avoid repeated optimal Bellman solves, but still require dynamically consistent continuation calculations."
          }
        ],
        [
          "p",
          {
            "zh": "NFXP 在每个候选参数处求解 $V^*=TV^*(\\theta)$ 并评价选择似然。在满足正则可微条件的参数处，隐函数敏感度满足 $(I-T_V)\\partial_\\theta V=T_\\theta$。这需要额外求解线性系统；各参数导数之间可复用分解。使用梯度的区域必须满足光滑性与求解精度条件。",
            "en": "At each candidate parameter, NFXP solves $V^*=TV^*(\\theta)$ and evaluates the choice likelihood. At regular differentiable parameters, implicit sensitivities solve $(I-T_V)\\partial_\\theta V=T_\\theta$. This is an additional linear-system solve; a factorization can be reused across parameter derivatives. Smoothness and solver accuracy must hold where gradients are used."
          }
        ],
        [
          "p",
          {
            "zh": "计算负担正比于外层优化器所需的 Bellman 求解次数，后者随 $\\theta$ 的维数与似然评估次数增长。**当 $\\beta$ 接近 1 时压缩模接近 1、逐次逼近收敛缓慢**，Newton–Kantorovich 方法通过在不动点附近取得二次收敛来降低成本。",
            "en": "The computational burden is proportional to the number of Bellman solves the outer optimizer requires, which scales with the dimension of $\\theta$ and the number of likelihood evaluations. **With $\\beta$ close to one the contraction modulus is close to one and successive-approximation convergence is slow**; the Newton–Kantorovich method reduces this cost through quadratic convergence near the fixed point."
          }
        ],
        [
          "p",
          {
            "zh": "在所维持的单位尺度极值分布下，$v_a-v_0=\\log p_a-\\log p_0$。这一反演无需最优 Bellman 求解即可识别相对价值。给定第一步 $\\widehat p$，支付估计可对非参照动作使用矩条件 $\\mathbb E[h(X)\\{\\mathbf1(A=a)-\\Psi_a(X;\\theta,\\widehat p)\\}]=0$，其中 $\\Psi$ 包含固定策略继续价值评价。仅有无条件残差均值不必能识别支付参数，还需要支撑、动态设计的秩、有信息的判据及适当的第一步正则条件。",
            "en": "Under the maintained unit-scale extreme-value law, $v_a-v_0=\\log p_a-\\log p_0$. This inversion identifies relative values without an optimal Bellman solve. Given a first-stage $\\widehat p$, a payoff estimator can use moments $\\mathbb E[h(X)\\{\\mathbf1(A=a)-\\Psi_a(X;\\theta,\\widehat p)\\}]=0$ for nonreference actions, where $\\Psi$ includes fixed-policy continuation evaluation. Unconditional residual means alone need not identify the payoff parameters. Support, dynamic-design rank, an informative criterion, and appropriate first-stage regularity are required."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "第一步 CCP 一致只是整体一致性的一个条件：转移估计、识别、判据收敛及所需的收敛率与正则条件同样重要。简单两步判据可能不如正确设定的完全信息 MLE 有效。两者的方差都随样本量缩小，但相对渐近效率差距不必消失；它取决于加权与正交性。",
            "en": "A consistent first-stage CCP estimate is only one ingredient of consistency: transition estimates, identification, criterion convergence, and the required rate and regularity conditions also matter. A simple two-step criterion can be less efficient than correctly specified full-information MLE. Both variances shrink with sample size, but their relative asymptotic efficiency gap need not disappear; weighting and orthogonality determine it."
          }
        ],
        [
          "p",
          {
            "zh": "**MPEC** 在约束 $V=TV(\\theta)$ 下联合估计 $(\\widehat\\theta,\\widehat V)$。若似然、可行参数集合和精确 Bellman 限制相同，其全局最优解与 NFXP 相符。有限容差、局部最优、稀疏性与条件数决定实际表现；任何一种表述都不普遍更快。",
            "en": "**MPEC** estimates the pair $(\\widehat\\theta,\\widehat V)$ jointly subject to $V=TV(\\theta)$. With the same likelihood, feasible parameter set, and exact Bellman restriction, its global optima match those of NFXP. Finite tolerances, local optima, sparsity, and conditioning determine practical performance; neither formulation has a universal speed advantage."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "内层 Bellman 容差改变外层优化器所看到的似然近似。它对参数估计的影响取决于曲率与数值条件；放宽容差不必总使判据变平或使估计朝同一方向移动。应跨容差比较最终似然、得分、Bellman 残差与政策目标。",
            "en": "The inner Bellman tolerance changes the likelihood approximation seen by the outer optimizer. Its effect on parameter estimates depends on curvature and numerical conditioning; a looser tolerance need not always flatten the criterion or shift the estimate in one direction. Compare final likelihoods, scores, Bellman residuals, and policy targets across tolerances."
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "重解改变后的环境",
        "en": "Re-solving a changed environment"
      },
      "bl": [
        [
          "p",
          {
            "zh": "反事实需指定政策类、改变的原始对象与假定不变的对象，再求解改变后的决策问题。基线拟合不能确立偏好、技术、信息或参照支付在观测环境之外仍然不变。提前宣布的未来政策可能需要非平稳求解。",
            "en": "A counterfactual specifies a policy class, the primitives it changes, and those assumed invariant, then solves the altered decision problem. Estimated baseline fit does not establish that preferences, technology, information, or reference payoffs remain invariant outside the observed setting. An announced future policy may require a nonstationary solution."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**成本敏感性**：将估计的更换成本指数改变 20%，需要重解 Bellman 方程与诱导状态分布。将其解释为价格或补贴政策，还需要金钱到效用的映射，以及关于不变成本成分的主张。",
              "en": "**Cost sensitivity:** a 20% change in the estimated replacement-cost index re-solves the Bellman equation and induced state distribution. Interpreting it as a price or subsidy policy additionally requires a money-to-utility mapping and a claim about the invariant cost components."
            },
            {
              "zh": "**转移法则改变**：改动 $P(x\\prime\\mid x,a)$ 并重新求解，代表经济环境的变化（新技术、改变的折旧率、或制度变迁）。因为继续价值依赖转移法则，价值函数随之改变。",
              "en": "**Transition law change:** alter $P(x\\prime\\mid x,a)$ and re-solve. This represents changes in the economic environment — new technology, changed depreciation rates, or altered institutions. The value function changes because the continuation value depends on the transition law."
            },
            {
              "zh": "**政策实验**：对动作施加约束或补贴并重新求解，例如“里程超过阈值就必须更换”，或在低里程处补贴更换。模型预测行为反应与新政策下的福利变化。",
              "en": "**Policy experiment:** impose a constraint or subsidy on actions and re-solve — for example, require replacement whenever mileage exceeds a threshold, or subsidize replacement at low mileage. The model predicts the behavioral response and the welfare change under the new policy."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "反事实预测继承状态、支付、信息与支撑假设。在中心化极值冲击与共同正货币系数 $\\alpha$ 下，初始状态价值增益对应的有符号一次性货币量为 $\\frac{V^{cf}-V^0}{\\alpha}$。若每个未来时期都支付相同转移，则金额为 $\\frac{(1-\\beta)(V^{cf}-V^0)}{\\alpha}$。收入效应或流动性约束需要更丰富的状态，并单独求解补偿方程。连续独立冲击在给定单主体原始对象后生成唯一 CCP；博弈还需要均衡选择规则。",
            "en": "Counterfactual predictions inherit state, payoff, information, and support assumptions. For centered extreme-value shocks and a common positive money coefficient $\\alpha$, a signed one-time money measure of an initial-state value gain is $\\frac{V^{cf}-V^0}{\\alpha}$. An equal transfer in every future period instead equals $\\frac{(1-\\beta)(V^{cf}-V^0)}{\\alpha}$. Income effects or liquidity constraints require a richer state and a separately solved compensation equation. Continuous independent shocks yield unique CCPs for fixed single-agent primitives; games additionally require an equilibrium-selection rule."
          }
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "从单个决策者到策略环境",
        "en": "From one decision maker to strategic environments"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章（与第 10–12 章）发展的是**单主体**动态离散选择模型：一个优化者、一个按既定的转移法则演化的状态、以及一个有唯一不动点的 Bellman 方程。这套架构能处理一大类实证问题：更换与保养决策、职业选择、上学决策、家庭储蓄。",
            "en": "This chapter (with Chapters 10–12) develops the **single-agent** dynamic discrete-choice model: one optimizer, a state that evolves according to a transition law the optimizer takes as given, and a Bellman equation with a unique fixed point. This architecture handles a large class of empirical problems, including replacement and maintenance decisions, occupational choice, schooling, and household savings."
          }
        ],
        [
          "co",
          "motivation",
          {
            "zh": "单主体转移是可以依赖自身动作的原始条件分布。在动态博弈中，转移概率或支付还可依赖对手策略。在连续独立极值冲击下，固定单主体原始对象产生唯一 CCP；策略反馈则可能产生多个均衡 CCP 剖面。第 16 章研究马尔可夫完美均衡：每个策略给定其他策略后最优，且所有策略联合一致。",
            "en": "Single-agent transitions are primitive conditional laws that can depend on the agent’s action. In a dynamic game, transition probabilities or payoffs can also depend on rivals’ strategies. With continuous independent extreme-value shocks, fixed single-agent primitives imply unique CCPs; strategic feedback can instead produce multiple equilibrium CCP profiles. Chapter 16 studies Markov-perfect equilibrium, where each strategy is optimal given the others and all strategies are jointly consistent."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（贴现校准）**：在明确受限的支付函数族内比较 $\\beta\\in\\{0.95,0.80\\}$，剖出其他参数，并说明哪些限制使比较有信息。随后用前述公式构造观测等价的不受限支付。说明时期是年还是月：与年因子 $0.95$ 对应的月因子为 $0.95^{\\frac{1}{12}}$。",
            "en": "**Exercise (discount calibration):** compare $\\beta\\in\\{0.95,0.80\\}$ in a stated restricted payoff family, profile other parameters, and explain which restrictions make the comparison informative. Then construct observationally equivalent unrestricted payoffs using the formula above. State whether the period is annual or monthly: a monthly factor corresponding to annual $0.95$ is $0.95^{\\frac{1}{12}}$."
          }
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "习题",
        "en": "Exercises"
      },
      "bl": [
        [
          "worked",
          "13.1"
        ],
        [
          "worked",
          "13.2"
        ],
        [
          "worked",
          "13.3"
        ],
        [
          "worked",
          "13.4"
        ],
        [
          "worked",
          "13.5"
        ],
        [
          "worked",
          "13.6"
        ],
        [
          "worked",
          "13.7"
        ],
        [
          "worked",
          "13.8"
        ],
        [
          "worked",
          "13.9"
        ],
        [
          "worked",
          "13.10"
        ]
      ]
    },
    {
      "id": "s12",
      "t": {
        "zh": "文献注记与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Rust（1987）把有限状态动态选择模型连接到公交维修历史，并构造嵌套不动点似然。Hotz 与 Miller（1993）从条件选择概率恢复选择专项价值差。Magnac 与 Thesmar（2002）刻画识别所需的效用与贴现限制。将三者合读：转移与观测法则定义经验模型，概率反演给出价值表示，而识别限制在观测等价的原始对象中作出区分。",
            "en": "Rust (1987) links a finite-state dynamic choice model to maintenance histories and the nested fixed-point likelihood. Hotz and Miller (1993) recover choice-specific value differences from conditional choice probabilities. Magnac and Thesmar (2002) characterize the utility and discount-factor restrictions needed for identification. Read these contributions together: transition and observation laws define the empirical model, inversion supplies a representation, and identifying restrictions distinguish observationally equivalent primitives."
          }
        ]
      ]
    }
  ],
  "tail": [
    [
      "co",
      "takeaway",
      {
        "zh": "在流效用有界、$\\beta\\in(0,1)$、转移为概率核时，整合 Bellman 算子给出唯一价值不动点。这个解的唯一性并未解决支付识别：观测 CCP 限制相对选择专项价值，分离当期支付与继续价值需要限制可容许的支付函数及足够的支撑和秩。转移排除、已知支付或有限时域限制可以提供识别信息，但其充分性必须在具体模型中证明。平稳数据与不受限支付允许不同贴现因子产生相同策略；位置与冲击尺度约定也必须明确。NFXP、CCP 与 MPEC 重组同一组动态限制，不能仅凭方法名称判断速度或效率。政策计算需要保持支付的经济含义、重求改变后的环境，并区分一次补偿与逐期补偿。第 11–14 章发展单主体扩展；第 16 章加入对手反应，支付识别还须同时处理均衡选择。",
        "en": "With bounded flow utility, $\\beta\\in(0,1)$, and a probability kernel, the integrated Bellman operator has a unique value fixed point. Uniqueness of this solution leaves payoff identification unresolved: observed CCPs restrict relative choice-specific values, while separating current payoffs from continuation values requires restrictions on admissible payoff functions and sufficient support and rank. Transition exclusions, known payoffs, or finite-horizon restrictions can supply identifying information, but their sufficiency must be proved in the stated model. Stationary data with unrestricted payoffs allow different discount factors to generate the same policy; location and shock-scale conventions must also be explicit. NFXP, CCP, and MPEC organize the same dynamic restrictions, without an automatic ordering of speed or efficiency. A policy calculation must preserve the economic meaning of payoffs, solve the changed environment, and distinguish compensation paid once from compensation paid each period. Chapters 11–14 develop single-agent extensions; Chapter 16 adds rivals' responses, requiring payoff identification and equilibrium selection to be addressed together."
      }
    ],
    [
      "q",
      {
        "zh": "在 I 型极值冲击下，观测到的对数几率 $\\log P(a\\mid x)-\\log P(a\\prime\\mid x)$ **直接识别**的是什么？",
        "en": "Under Type-I extreme-value shocks, what do the observed log odds $\\log P(a\\mid x)-\\log P(a\\prime\\mid x)$ **directly identify**?"
      },
      [
        [
          "当期流效用之差 $u(a,x)-u(a\\prime,x)$",
          "The difference in current flow utilities $u(a,x)-u(a\\prime,x)$",
          false,
          "只有在继续价值差不随动作变化的特殊状态（如命题中的终端状态）上才如此；一般情况下继续价值项仍在里面。",
          "Only at special states where the continuation-value difference does not vary with the action (such as the proposition’s terminal states); in general the continuation-value term remains inside."
        ],
        [
          "选择专项价值之差 $v(a,x)-v(a\\prime,x)$，它同时包含当期支付差与贴现的继续价值差",
          "The difference in choice-specific values $v(a,x)-v(a\\prime,x)$, which contains both the current payoff difference and the discounted continuation-value difference",
          true,
          "这正是对数几率所识别的对象。要再拆开，需要“移动继续价值而保持当期支付不变”（或反之）的额外变异。",
          "This is exactly what the log odds identify. Separating it further requires additional variation that moves the continuation value while holding the current payoff fixed, or vice versa."
        ],
        [
          "贴现因子 $\\beta$",
          "The discount factor $\\beta$",
          false,
          "恰恰相反：对数几率识别的是选择专项价值之差，而不是 $\\beta$。注意 $\\beta$ 并不参与尺度等价——精确的等价发生在支付尺度与**冲击尺度**之间（$\\beta$ 固定）；$\\beta$ 之所以难以从平稳数据中识别，是这类数据对它的信息很弱（一般需附加限制），而不是因为它可以与支付尺度互换。",
          "The opposite: the log odds identify the difference in choice-specific values, not $\\beta$. Note that $\\beta$ does not enter the scale equivalence — the exact equivalence is between the payoff scale and the **shock scale**, with $\\beta$ fixed. $\\beta$ is hard to identify from stationary data because such data carry little information about it (additional restrictions are generally needed), not because it can be traded against the payoff scale."
        ],
        [
          "转移法则 $P(x\\prime\\mid x,a)$",
          "The transition law $P(x\\prime\\mid x,a)$",
          false,
          "当状态被完全观测时，转移法则从状态序列的条件频率识别，与对数几率无关；两者做的是不同的工作。",
          "When the state is fully observed the transition law is identified from conditional frequencies in the state sequence, independent of the log odds; the two do different jobs."
        ]
      ]
    ]
  ]
};
