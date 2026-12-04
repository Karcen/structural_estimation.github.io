/* Bilingual Chapter 18. */
window.SE_P=window.SE_P||{};
window.SE_P["18"] = {
  "sub": {
    "en": "A carrier changes its own future position and rivals’ incentives when it opens or closes a route. Dynamic estimation must link observed histories to strategies and their equilibrium consistency.",
    "zh": "承运人开关航线会改变自身未来地位及对手激励。动态估计需要把观测历史与策略及其均衡一致性连接起来。"
  },
  "lead": [
    [
      "p",
      {
        "en": "The capacity-investment game is a simulated structural laboratory. The airline application now constructs observed T-100 histories, fits descriptive service probabilities and evaluates held-out predictions.",
        "zh": "容量投资博弈是模拟结构实验。航空应用现已构造观测 T-100 历史，拟合描述性服务概率并评估留出预测。"
      }
    ],
    [
      "p",
      {
        "zh": "第 11 章 Rust 更换模型使用依动作变化的转移核。动态博弈还把对手内生动作分布纳入支付与转移。",
        "en": "The Rust replacement model in Chapter 11 conditions on an action-dependent transition kernel. Dynamic games additionally integrate rivals’ endogenous action distributions into payoffs and transitions."
      }
    ],
    [
      "co",
      "prereq",
      {
        "en": "The observed teaching frame contains five reporting carriers, ten airports and all 90 directed pairs over March 2013–February 2014. The simulated capacity game supplies known payoffs for checking estimation. We ask how rival policies enter continuation values, what supported restrictions identify payoffs, and how equilibrium selection affects the observable strategy profile.",
        "zh": "观测教学框架覆盖2013年3月至2014年2月、五个报告承运人、十个机场及全部90个有向机场对。模拟容量博弈提供已知支付，用来检验估计程序。本章讨论对手政策如何进入继续价值、哪些有支持的限制识别支付，以及均衡选择如何影响可观测策略剖面。"
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "单主体框架为什么不够",
        "en": "Why the single-agent framework is not enough"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Rust 模型展示了当一个决策者面对**外生**转移法则 $P(x'\\mid x,a)$ 时如何求解动态规划：里程累积，保养成本上升，更换重置时钟，**没有其他代理人的策略进入 Bellman 方程**。动态博弈把外生转移法则换成**内生**的：航空公司 $i$ 的转移依赖于对手的完整动作向量。",
            "en": "The Rust model showed how a single decision maker solves a dynamic program when the transition law $P(x'\\mid x,a)$ is **exogenous** to the agent’s choices: mileage accumulates, maintenance costs rise, replacement resets the clock, and **no other agent’s strategy enters the Bellman equation**. Dynamic games replace the exogenous transition law with an **endogenous** one: airline $i$’s transition depends on the full vector of rivals’ actions."
          }
        ],
        [
          "eq",
          "x_{i,t+1}\\sim P_\\theta\\bigl(x_{i,t+1}\\mid\\omega_{it},\\,\\mathbf s_t,\\,a_{it},\\,\\mathbf a_{-it}\\bigr)",
          "内生转移：一条航线上的经验只有在该公司“留下”时才累积，而“留下”是否有利可图取决于有多少对手也留下",
          "The endogenous transition: experience accumulates only if the firm stays, and whether staying is profitable depends on how many rivals also stay"
        ],
        [
          "co",
          "confusion",
          {
            "zh": "这种内生性造出了区分动态博弈与动态规划的**不动点问题**：每个代理人解一个 Bellman 方程，但该方程包含对**对手动作**的期望，而对手动作依赖于对手的价值函数，后者又依赖于第一个代理人的策略。均衡要求**一致性**——每个代理人的策略必须在给定其他所有人策略时最优。",
            "en": "This endogeneity creates the **fixed-point problem** that distinguishes dynamic games from dynamic programming: each agent solves a Bellman equation, but that equation contains expectations over **rivals’ actions**, which depend on rivals’ value functions, which in turn depend on the first agent’s strategy. Equilibrium requires **consistency** — each agent’s strategy must be optimal given the strategies of all others."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "Ericson–Pakes 在 Markov 策略下研究动态投资、进入与退出。两步法避免在每个候选参数求新均衡：AM（2007）使用 NPL，BBL（2007）使用揭示偏好不等式，PSD（2008）使用基于均衡条件的渐近最小二乘。",
            "en": "Ericson–Pakes studies dynamic investment, entry and exit under Markov strategies. Two-step methods avoid solving a new equilibrium at every candidate: AM (2007) uses NPL, BBL (2007) uses revealed-preference inequalities, and PSD (2008) uses asymptotic least squares based on equilibrium conditions."
          }
        ],
        [
          "co",
          "extra",
          {
            "en": "Markov strategies condition on the maintained state. A relevant public history, experience stock or observed regime belongs in that state when firms use it to decide. The state specification determines the strategies admitted by the model.",
            "zh": "Markov策略以维持的状态为条件。若企业决策利用公共历史、经验存量或观测到的制度，这些信息应纳入状态；状态设定决定模型允许的策略。"
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "马尔可夫完美均衡",
        "en": "Markov-perfect equilibrium"
      },
      "bl": [
        [
          "p",
          {
            "en": "MPE specifies strategies as functions of the maintained current state and private action shocks. With $N$ firms, the public state contains the information needed to forecast rivals’ policies and transitions. Each firm receives $\\pi_i(a_i,\\omega_i,\\mathbf s,\\mathbf a_{-i};\\theta)+\\varepsilon_i(a_i)$ and optimizes against those policies.",
            "zh": "MPE把策略写成当前维持状态与私人动作冲击的函数。对于N家企业，公共状态应包含预测对手政策与转移所需的信息。每家企业获得流支付与动作冲击之和，并给定对手政策求最优决策。"
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "MPE 是策略剖面 $\\boldsymbol\\sigma$，使每个 $\\sigma_i$ 在**任何**子博弈中都成为 $\\boldsymbol\\sigma_{-i}$ 的最优反应。整合价值函数在动作上取最大、在私人冲击上取期望，而其中的**继续价值依赖于 $\\boldsymbol\\sigma_{-i}$**：对手策略决定了 $\\mathbf a_{-i}$ 的分布，后者同时进入个体与行业转移。于是 MPE 的要求就是一个不动点条件：**$\\boldsymbol\\sigma$ 必须是它自己的最优反应**。",
            "en": "An MPE is a strategy profile $\\boldsymbol\\sigma$ such that each $\\sigma_i$ is a best response to $\\boldsymbol\\sigma_{-i}$ in **every** subgame. The integrated value function maximizes over actions and takes expectations over private shocks, and its **continuation value depends on $\\boldsymbol\\sigma_{-i}$**: rivals’ strategies determine the distribution of $\\mathbf a_{-i}$, which enters both the firm and industry transitions. The MPE requirement is therefore a fixed-point condition: **$\\boldsymbol\\sigma$ must be a best response to itself**."
          }
        ],
        [
          "co",
          "formal",
          {
            "en": "Theorem 18.1 uses a finite nonempty complete public state space, finite nonempty action sets, fixed stochastic joint state transitions, bounded deterministic payoffs and $0\\le\\beta<1$. At every state the private shock vector has finite $E\\max_a|\\varepsilon_i(a)|$, and each pairwise shock difference is atomless. Shock vectors are independent across firms and dates, with a fixed conditional law, and independent of next-state innovations given the public state and actions. Under these conditions a stationary equilibrium in CCPs exists.",
            "zh": "定理18.1要求完整公共状态空间有限且非空、联合状态随机转移核固定、动作集合有限且非空、确定性支付有界，且 $0\\le\\beta<1$。在每个状态，私人冲击向量满足 $E\\max_a|\\varepsilon_i(a)|<\\infty$，任意两个动作的冲击差均无原子。冲击向量在企业间、日期间独立，条件分布固定，且给定公共状态与动作后独立于下一期状态创新。在这些条件下，CCP的平稳均衡存在。"
          }
        ],
        [
          "deriv",
          [
            [
              "q_{-i}(a_{-i}\\mid x)=\\prod_{j\\ne i}p_j(a_j\\mid x)",
              "记x为完整公共状态。对手独立动作的概率是策略概率的乘积；将原始支付和联合转移按此加权，得到对手策略的有限连续平均。策略单纯形的乘积非空、紧且凸。",
              "Let x be the complete public state. Independent rival actions have these product weights. Averaging primitive profits and the joint transition gives finite continuous functions of rivals’ policies. The product of policy simplices is nonempty, compact and convex."
            ],
            [
              "(T_i^qV)(x)=E_{\\varepsilon_i\\mid x}\\max_a\\{\\bar\\pi_i^q(x,a)+\\varepsilon_i(a)+\\beta P_i^q(a)V\\}",
              "q固定对手策略，$P_i^q(a)V$表示随机转移行与价值向量的乘积。最大冲击可积，故该映射将有限价值映为有限价值。",
              "Here q fixes rivals’ policies, and $P_i^q(a)V$ multiplies a stochastic transition row by the value vector. Integrability of the maximum shock makes the value finite."
            ],
            [
              "\\|T_i^qV-T_i^qW\\|_\\infty\\le\\beta\\|V-W\\|_\\infty",
              "随机转移行不能放大上确界范数；最大值也不会将逐动作扰动放大。由第10章的收缩证明，对每个对手策略均有唯一有限最优反应价值$V_i^q$。",
              "Stochastic rows do not amplify the sup norm, and taking a maximum does not amplify actionwise perturbations. Chapter 10’s contraction argument supplies a unique finite optimal-response value $V_i^q$."
            ],
            [
              "(1-\\beta)\\|V_i^p-V_i^q\\|_\\infty\\le\\|T_i^pV_i^q-T_i^qV_i^q\\|_\\infty",
              "在两固定点之差中加减$T_i^pV_i^q$，再用三角不等式和收缩界。固定q，当p趋近q时，右侧由有限支付及转移平均的连续性趋零。因此价值及确定性动作价值连续。",
              "Add and subtract $T_i^pV_i^q$ between the two fixed points, then apply the triangle and contraction bounds. For fixed q, continuity of the finite payoff and transition averages sends the right side to zero as p approaches q. Values and deterministic action values are therefore continuous."
            ],
            [
              "B_i(p)(a\\mid x)=E[\\mathbf1\\{a\\text{ is optimal}\\}\\mid x],\\qquad p^*=B(p^*)",
              "平局要求某个冲击差等于一个确定数。无原子性和有限动作对数使平局概率为零；动作价值连续，故选择示性除零概率集合外逐点收敛。示性有界，由支配收敛得最优反应概率B连续。B将非空紧凸有限维策略空间映入自身，Brouwer定理给出固定点；该点上每家企业在每个状态均对对手最优。此结论没有保证唯一性或迭代算法收敛。",
              "A tie requires a shock difference to equal one deterministic number. Atomlessness and finitely many action pairs give zero tie probability. Continuity of action values then gives almost-sure convergence of choice indicators; boundedness and dominated convergence make the response probabilities B continuous. Brouwer gives a fixed point of this self-map of the nonempty compact convex finite-dimensional policy space. Every firm is optimal against its rivals at every state. Neither uniqueness nor convergence of an iteration follows."
            ]
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "私人冲击平滑 CCP，但不保证均衡唯一。不同均衡的 CCP 剖面及相应价值都可能不同。完整最优反应不动点收敛后，仍需检查残差才能认证均衡。",
            "en": "Private shocks smooth CCPs but do not ensure equilibrium uniqueness. Both CCP profiles and their associated values can differ across equilibria. A converged full best-response fixed point establishes an equilibrium only after residuals are checked."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "私人冲击与条件选择概率",
        "en": "Private shocks and conditional choice probabilities"
      },
      "bl": [
        [
          "p",
          {
            "zh": "独立单位尺度 Gumbel 动作冲击给出 logit CCP 与 logsum 积分价值；冲击均值的 Euler 常数为 0.5772。Hotz–Miller 可由内部 CCP 恢复选择价值差，但反演并未给出动态博弈唯一性定理。",
            "en": "Independent unit-scale Gumbel action shocks imply logit CCPs and a logsum integrated value, with Euler constant 0.5772 in the shock mean. Hotz–Miller recovers choice-value differences from interior CCPs. This inversion does not supply a uniqueness theorem for dynamic games."
          }
        ],
        [
          "eq",
          "v_i(a)-v_i(a_0)=\\log p_i(a)-\\log p_i(a_0)",
          "CCP 在维持冲击尺度下揭示价值差",
          "CCPs reveal differences conditional on the maintained shock scale"
        ],
        [
          "p",
          {
            "zh": "若完整政策映射有经过验证的小于一 Lipschitz 常数，可推出唯一性。仅 logit 斜率不足够，因为策略支付与继续效应会乘以该斜率。AM（2002）研究单主体政策迭代估计量，而非博弈唯一性。",
            "en": "Uniqueness follows if the full policy map has a verified Lipschitz constant below one. Logit slope alone is insufficient because strategic payoff and continuation effects multiply it. AM (2002) concerns a single-agent policy-iteration estimator, not game uniqueness."
          }
        ],
        [
          "eq",
          "p=\\operatorname{logistic}(-3+6p)",
          "平滑且满支持的冲击模型也有三个对称不动点",
          "A smooth full-support shock model with three symmetric fixed points"
        ],
        [
          "p",
          {
            "zh": "该静态映射已有三个根；任意策略效应下 $\\beta$ 趋零不能保证唯一。未归一化冲击尺度不能由未解释选择变异与支付尺度分别识别。双峰行为本身不能证明均衡多重。",
            "en": "The static map already has three roots; taking $\\beta$ to zero does not guarantee uniqueness for arbitrary strategic effects. An unnormalized shock scale is not separately identified from payoff scale by unexplained choice variation. Bimodal behavior alone does not prove equilibrium multiplicity."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "均衡作为策略空间中的不动点",
        "en": "Equilibrium as a fixed point in policy space"
      },
      "bl": [
        [
          "eq",
          "V_i^p=(I-\\beta Q^p)^{-1}[\\bar\\pi_i^p(\\theta)+\\gamma_E-\\sum_ap_i(a)\\log p_i(a)]",
          "含所选冲击奖励的固定政策评估",
          "Fixed-policy evaluation with the selected-shock reward"
        ],
        [
          "p",
          {
            "zh": "固定全部政策给出线性价值解。一次政策改进使用该价值；完整最优反应则在固定对手下求企业最优 Bellman 问题。在维持条件下，二者均衡不动点相同，但路径与成本不同。",
            "en": "Holding all policies fixed gives a linear value solve. A single policy-improvement step uses that value; a full best response solves the firm’s optimal Bellman problem against fixed rivals. Their fixed points coincide at equilibrium under the maintained conditions, but their paths and costs differ."
          }
        ],
        [
          "p",
          {
            "en": "Proposition 18.3 separates local statistical consistency from algorithm convergence. Let $z=(\\theta,p)$ and let $G_n(z)$ stack the sample parameter equations and policy residual. On a compact neighborhood $\\mathcal N$, suppose $G_n$ converges uniformly in probability to a continuous $G$ with unique zero $z_0$. A selected approximate root is consistent if $\\Pr(\\hat z_n\\in\\mathcal N)\\to1$ and $\\|G_n(\\hat z_n)\\|\\to_p0$. The first-stage estimates must justify this uniform limit; isolation alone supplies neither a continuous solution branch nor attraction of the NPL iteration. Kasahara and Shimotsu (2012) study local convergence of sequential fixed-point estimators.",
            "zh": "命题18.3区分局部统计一致性与算法收敛。记 $z=(\\theta,p)$，以 $G_n(z)$ 叠加样本参数方程及策略残差。在紧邻域 $\\mathcal N$ 上，假设 $G_n$ 依概率一致收敛到连续映射 $G$，且其唯一零点为 $z_0$。若选定近似根满足 $\\Pr(\\hat z_n\\in\\mathcal N)\\to1$ 及 $\\|G_n(\\hat z_n)\\|\\to_p0$，则估计一致。首阶段估计须支持这一一致极限；孤立性本身不保证解分支连续或NPL迭代吸引该解。Kasahara与Shimotsu（2012）分析序贯固定点估计的局部收敛。"
          }
        ],
        [
          "deriv",
          [
            [
              "c_\\epsilon=\\min_{z\\in\\mathcal N:\\|z-z_0\\|\\ge\\epsilon}\\|G(z)\\|>0",
              "固定任意正 $\\varepsilon$。若所列集合为空，结论直接成立；否则该集合紧，由连续性及唯一零点条件，其最小残差严格为正。",
              "Fix any positive epsilon. If this set is empty the claim is immediate; otherwise compactness, continuity and the unique zero give a strictly positive minimum residual."
            ],
            [
              "c_\\epsilon\\le\\|G(\\hat z_n)\\|\\le\\sup_{z\\in\\mathcal N}\\|G(z)-G_n(z)\\|+\\|G_n(\\hat z_n)\\|",
              "在估计落入该邻域、且离真值至少 $\\varepsilon$ 的事件上，先用分离下界，再加减样本映射并用三角不等式。右端两项均依概率趋零，故该事件概率趋零。",
              "On the event that the estimate lies in the neighborhood at distance at least epsilon from the truth, use the separation bound, add and subtract the sample map, and apply the triangle inequality. Both right-hand terms vanish in probability, so the event probability tends to zero."
            ],
            [
              "\\Pr(\\|\\hat z_n-z_0\\|\\ge\\epsilon)\\le\\Pr(\\hat z_n\\notin\\mathcal N)+o(1)\\longrightarrow0",
              "选根条件又使估计落在邻域外的概率趋零，故得到一致性。这没有证明迭代从任意初值收敛，也没有证明全局似然最优。",
              "The selection condition makes the probability of falling outside the neighborhood vanish as well, proving consistency. This proves neither convergence from an arbitrary start nor a global likelihood optimum."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "两步估计：揭示偏好不等式（BBL）",
        "en": "Two-step estimation: revealed-preference inequalities"
      },
      "bl": [
        [
          "p",
          {
            "zh": "BBL 在同一对手政策下评估固定观测政策与固定偏离，并包括所选冲击奖励。在每个候选参数重新优化自身行为，会使最优价值按构造支配全部偏离，破坏识别比较。",
            "en": "BBL evaluates a fixed observed policy and fixed deviations against the same rival policies. Include selected-shock rewards. Reoptimizing own behavior at each candidate makes the optimized value dominate every deviation by construction and destroys the identifying comparison."
          }
        ],
        [
          "eq",
          "\\Delta V_{ik}(\\theta)=V_i(\\hat p_i,\\hat p_{-i};\\theta)-V_i(\\tilde p_i^k,\\hat p_{-i};\\theta)\\geq0,\\quad Q(\\theta)=\\sum_{ik}\\max(0,-\\Delta V_{ik})^2",
          "有符号价值不等式及违反准则",
          "Signed value inequalities and their violation criterion"
        ],
        [
          "p",
          {
            "zh": "可行时有限状态线性政策评估可避免前向模拟噪声。仅有限偏离下，零违反区域是外集合，不自动为尖锐识别集合。第一阶段不确定性与市场相关仍需推断。",
            "en": "Finite-state linear policy evaluation avoids forward-simulation noise where feasible. With only finitely many deviations, the zero-violation region is an outer set, not automatically a sharp identified set. First-stage uncertainty and market dependence still require inference."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "识别与均衡选择",
        "en": "Identification and equilibrium selection"
      },
      "bl": [
        [
          "p",
          {
            "zh": "应区分支付变异与均衡选择。对手状态及当期动作通常影响自身利润，不能仅因属于对手就视为排除工具。必须明确有效排除及支持/秩条件。",
            "en": "Separate payoff variation from equilibrium selection. Rival states and current actions generally affect own profits and are not excluded instruments merely because they are rivals’ variables. A valid exclusion and support/rank conditions must be specified."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**多重均衡造成非识别**：两个不同的参数向量 $\\theta$ 与 $\\theta'$ 可能通过**选择不同均衡**来合理化同一组观测 CCP。最朴素的例子是协调博弈：两家企业选择是否投资，同时投资时各得 $\\theta_i+\\theta_c$（$\\theta_c>0$ 是协调溢价），只有一家投资时该企业单独得到 $\\theta_i$。当 $\\theta_1,\\theta_2<0<\\theta_i+\\theta_c$（即单独投资无利可图，但协调溢价大到足以让同时投资有利可图）时，存在 $(1,1)$ 与 $(0,0)$ 两个纯策略均衡；观测到 $(1,1)$ 既与“$\\theta_c$ 很大”一致，也**与另一组参数 $\\theta_c=0$、$\\theta_i>0$（此时 $(1,1)$ 是唯一均衡、两家只是各自独立地投资）一致**。没有能移动“玩哪个均衡”的变异，就无法把协调溢价与独立投资激励分开。",
            "en": "**Multiplicity creates non-identification:** two different parameter vectors $\\theta$ and $\\theta'$ may rationalise the same observed CCPs by **selecting different equilibria**. The simplest example is a coordination game: two firms choose whether to invest, both investing pays each $\\theta_i+\\theta_c$ (a coordination premium $\\theta_c>0$), and investing alone pays $\\theta_i$. With $\\theta_1,\\theta_2<0<\\theta_i+\\theta_c$ there are two pure-strategy equilibria, $(1,1)$ and $(0,0)$; observing $(1,1)$ is consistent both with a large $\\theta_c$ and with **a different parameter vector having $\\theta_c=0$ and $\\theta_i>0$, under which $(1,1)$ is the unique equilibrium and the firms invest for independent reasons**. Without variation that shifts which equilibrium is played, the coordination premium cannot be separated from the standalone investment incentive."
          }
        ],
        [
          "co",
          "extra",
          {
            "en": "Two strict coordination equilibria require $\\theta_i<0<\\theta_i+\\theta_c$: standalone investment loses money, while joint investment earns the coordination premium. Variation in standalone returns or coordinated behavior can distinguish these incentives.",
            "zh": "两个严格协调均衡需要单独投资亏损、共同投资盈利，即 $\\theta_i < 0 < \\theta_i + \\theta_c$。独立收益或协调行为的变异有助于区分两种激励。"
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "任何选择规则都需显式建模。行为聚类可能来自异质性、状态动态、冲击或多重均衡。制度内反演需该制度对应连贯选定均衡并有充分支持；视觉分群本身不能提供一致性。",
            "en": "Model any selection rule explicitly. Clustering of behavior may reflect heterogeneity, state dynamics or shocks as well as multiple equilibria. Within-regime inversion requires the regime to correspond to a coherent selected equilibrium and sufficient support; consistency is not supplied by visually separating clusters."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "模拟算例：动态双寡头投资",
        "en": "Simulated example: dynamic duopoly investment"
      },
      "bl": [
        [
          "p",
          {
            "en": "Simulated data. The full panel has 1,000 markets,50 periods and 100,000 firm-period rows, seed 20260101. Investment is followed by independent one-unit obsolescence with probability.5; the known EV1 scale is 10. Three count-weighted log-odds minimum-distance updates give(1.9768,.4769,7.9639), with 200 market-bootstrap standard errors(.0249,.0482,.1699).",
            "zh": "模拟数据。完整面板含1,000个市场、50期及100,000个企业期观测，种子20260101。先投资，再以.5概率独立损失一单位容量，已知EV1尺度为10。三次计数加权对数胜算最小距离更新给出(1.9768,.4769,7.9639)，200次市场自举标准误为(.0249,.0482,.1699)。"
          }
        ],
        [
          "p",
          {
            "en": "All 25 cells are visited, with counts 2210–8284; (4,4)contains 2304 rows, or 2.304%. The invariant state probabilities range.0192–.0876. The state distribution is broad and recurrent, with more mass at intermediate capacities.",
            "zh": "25个状态格全部被访问，计数介于2210–8284；(4,4)有2304个观测，占2.304%。不变状态概率范围为.0192–.0876。状态支持广泛且常返，中间容量的质量更高。"
          }
        ],
        [
          "table",
          {
            "head": [
              {
                "en": "Own / rival capacity",
                "zh": "自身 / 对手容量"
              },
              "0",
              "1",
              "2",
              "3",
              "4"
            ],
            "align": [
              "left",
              "right",
              "right",
              "right",
              "right",
              "right"
            ],
            "rows": [
              [
                "0",
                "2380",
                "2447",
                "3811",
                "5290",
                "3011"
              ],
              [
                "1",
                "2447",
                "2210",
                "3555",
                "4583",
                "2611"
              ],
              [
                "2",
                "3811",
                "3555",
                "5070",
                "6572",
                "3618"
              ],
              [
                "3",
                "5290",
                "4583",
                "6572",
                "8284",
                "4378"
              ],
              [
                "4",
                "3011",
                "2611",
                "3618",
                "4378",
                "2304"
              ]
            ],
            "capEn": "Simulated data. Counts by own and rival capacity, seed 20260101.",
            "capZh": "模拟数据。按自身与对手容量统计的计数，种子20260101。"
          }
        ],
        [
          "p",
          {
            "en": "The MPE takes 8 updates at tolerance 1e-10; its returned best-response residual is 2.98e-13. Initial profiles.1,.5,.9 locate the same branch within 4.6e-13. All 603 point/bootstrap optimizer calls and 2100 Monte Carlo calls report success; maximum projected scores are 7.94e-7 and 8.14e-7.",
            "zh": "MPE在1e-10容差下用8次更新，返回最优反应残差2.98e-13。初始剖面.1、.5、.9定位相同分支，距离小于4.6e-13。点估计/自举的603次优化与Monte Carlo的2100次优化全部报告成功，最大投影梯度分别为7.94e-7与8.14e-7。"
          }
        ],
        [
          "p",
          {
            "en": "Two firms observe current capacities and private action shocks, choose binary investment, earn profit at current capacity, install subject to a cap of four, then independently lose one unit with probability $\\delta$. A new unit at zero can be lost in the same period; investment at the cap does not prevent a loss.",
            "zh": "两家企业观察当前容量与私人动作冲击，选择二元投资，按当前容量取得利润，在容量上限四以内安装新单位，随后各自以 $\\delta$ 概率独立损失一单位。在零容量新装的单位可能当期损失，在上限投资也不能阻止损失。"
          }
        ],
        [
          "eq",
          "\\pi_i(a_{it},\\omega_{it},\\omega_{-i,t};\\theta)=\\theta_0\\omega_{it}-\\theta_2 a_{it}-\\theta_1\\omega_{-i,t}a_{it}",
          "流利润",
          "Flow profit"
        ],
        [
          "ul",
          [
            {
              "zh": "$\\theta_0>0$：自身产能收益（更高产能降低成本）。",
              "en": "$\\theta_0>0$: own-capacity benefit (higher capacity reduces costs)."
            },
            {
              "zh": "$\\theta_1>0$：竞争外部性（对手产能**只在企业行动时**损害盈利能力，因为它以 $a_{it}$ 相乘进入流利润）。",
              "en": "$\\theta_1>0$: competitive externality (the rival’s capacity hurts profitability **only when the firm is active**, since it enters the flow profit multiplied by $a_{it}$)."
            },
            {
              "zh": "$\\theta_2>0$：投资成本。",
              "en": "$\\theta_2>0$: investment cost."
            }
          ]
        ],
        [
          "eq",
          "\\omega_{i,t+1}=\\max\\{\\min(\\omega_{it}+a_{it},4)-d_{it},0\\},\\qquad d_{it}\\sim\\operatorname{Bernoulli}(\\delta)",
          "先投资，再独立损失；$\\delta=.5$",
          "Investment precedes independent obsolescence; $\\delta=.5$"
        ],
        [
          "p",
          {
            "en": "The parameters are $(\\theta_0,\\theta_1,\\theta_2)=(2,.5,8)$, $\\beta=.95$, $\\delta=.5$, and known EV1 scale $\\sigma_\\varepsilon=10$. Payoff coefficients are in these profit units. Initial capacities are independent uniform draws on $\\{0,1,2,3,4\\}$.",
            "zh": "参数为 $(\\theta_0,\\theta_1,\\theta_2)=(2,.5,8)$、$\\beta=.95$、$\\delta=.5$，以及已知 EV1 尺度 $\\sigma_\\varepsilon=10$。支付系数以这些利润单位计量。初始容量独立均匀抽自{0,1,2,3,4}。"
          }
        ],
        [
          "p",
          {
            "en": "Against fixed rivals, Howard evaluation and logit improvement solve the own Bellman problem. Use $V=\\sigma_\\varepsilon[\\log\\sum_a\\exp(\\frac{v_a}{\\sigma_\\varepsilon})+\\gamma]$ and $p=\\Lambda[\\frac{v_1-v_0}{\\sigma_\\varepsilon}]$. Both own and rival losses enter the continuation expectation.",
            "zh": "给定对手，Howard政策评估与logit改进求解自身Bellman问题。整合价值为 $\\sigma_\\varepsilon[\\log\\sum\\exp(v_a/\\sigma_\\varepsilon)+\\gamma]$，CCP 为 $\\Lambda[(v_1-v_0)/\\sigma_\\varepsilon]$。继续价值期望同时整合自身和对手的损失。"
          }
        ],
        [
          "p",
          {
            "en": "Stage one uses $\\hat p=\\frac{s+\\frac{1}{2}}{n+1}$ in each cell. All 25 cells in this panel contain both actions, so raw frequencies are also interior. Count weighting gives each cell influence proportional to its observations.",
            "zh": "第一阶段逐格使用p̂=(s+1/2)/(n+1)。本面板的25格都包含两种动作，原始频率也都在内部。计数权重使每格影响与观测数成比例。"
          }
        ],
        [
          "co",
          "extra",
          {
            "en": "Broad state support comes from independent obsolescence, calibrated investment incentives, and known shock dispersion. This changes the transition law as well as the cost and shock scale. The resulting distribution has unequal probabilities across states.",
            "zh": "广泛支持来自独立折旧、校准投资激励和已知冲击离散度。这同时改变转移法则、成本与冲击尺度。所得状态概率仍然不同。"
          }
        ],
        [
          "table",
          {
            "head": [
              "$\\omega_1\\backslash\\omega_2$",
              "$0$",
              "$1$",
              "$2$",
              "$3$",
              "$4$"
            ],
            "align": [
              "left",
              "right",
              "right",
              "right",
              "right",
              "right"
            ],
            "capZh": "模拟数据。已知DGP参数下的均衡投资概率。",
            "capEn": "Simulated data. Equilibrium investment probabilities at the known DGP parameters.",
            "rows": [
              [
                "$0$",
                "0.4310",
                "0.4166",
                "0.4018",
                "0.3877",
                "0.3750"
              ],
              [
                "$1$",
                "0.6107",
                "0.5964",
                "0.5809",
                "0.5658",
                "0.5521"
              ],
              [
                "$2$",
                "0.6412",
                "0.6308",
                "0.6199",
                "0.6082",
                "0.5963"
              ],
              [
                "$3$",
                "0.5567",
                "0.5479",
                "0.5392",
                "0.5296",
                "0.5184"
              ],
              [
                "$4$",
                "0.3100",
                "0.2994",
                "0.2891",
                "0.2789",
                "0.2689"
              ]
            ]
          }
        ],
        [
          "p",
          {
            "en": "Investment peaks at own capacity two and declines with rival capacity within each row. At the cap both actions have the same transition, giving $p(1\\mid4,w_j)=\\Lambda[\\frac{-8-.5w_j}{10}]$, from.3100 at rival stock zero to.2689 at four.",
            "zh": "投资在自身容量二处达到最高，并在每行随对手容量下降。容量上限两动作有相同转移，故$p(1\\mid 4,w_j)=\\Lambda[(-8-.5w_j)/10]$，从对手零容量时的.3100降至四时的.2689。"
          }
        ],
        [
          "co",
          "extra",
          {
            "en": "The rival-capacity term multiplies investment in flow profit: $-\\theta_1\\omega_{-i}a_i$. Its variation enters action-value differences. The known shock scale anchors the payoff units used in the log-odds restriction.",
            "zh": "流利润的对手容量项与投资相乘：$-\\theta_1\\omega_{-i}a_i$。其变异进入动作价值差。已知冲击尺度固定对数胜算限制中的支付单位。"
          }
        ],
        [
          "p",
          {
            "en": "Fit $h=\\frac{-\\theta_2-\\theta_1w_j+\\beta(P_1-P_0)V}{10}$ to data log odds with cell-count weights, then update rival policies. The main driver uses three such minimum-distance updates. The reference NPL exercise instead maximizes the fixed-profile pseudo-likelihood and makes one policy improvement.",
            "zh": "把 $h=[-\\theta_2-\\theta_1 w_j+\\beta(P_1-P_0)V]/10$ 与数据对数胜算作计数加权拟合，再更新对手政策。主驱动做三次最小距离更新。参考NPL练习则最大化固定剖面的伪似然，并进行一次政策改进。"
          }
        ],
        [
          "p",
          {
            "en": "BBL evaluates fixed observed and pure-deviation policies, with selected-shock reward $10(\\gamma+\\text{entropy})$. The step .25 grid searches $\\theta_0\\in[.25,4]$, $\\theta_1\\in[.25,2]$, $\\theta_2\\in[.25,20]$: 10240 points. Of these 8436 have criterion below 1e-6, reaching every coordinate boundary; truth has criterion zero under estimated and population policies. Three pure deviations therefore leave weak restrictions. Statistical confidence regions additionally need first-stage uncertainty.",
            "zh": "BBL固定观测政策与纯偏离政策进行评估，选中冲击奖励为 $10(\\gamma+\\text{entropy})$。步长 .25 网格搜索 $\\theta_0\\in[.25,4]$、$\\theta_1\\in[.25,2]$、$\\theta_2\\in[.25,20]$，共10240点；其中8436点准则低于1e-6，触及所有坐标边界，估计与总体政策在真值的准则均为零。因此三种纯偏离留下较弱限制，统计置信区域还需第一阶段不确定性。"
          }
        ],
        [
          "p",
          {
            "en": "Simulated data. The first Monte Carlo comparison changes smoothing and weights jointly. Later comparisons keep these choices fixed and increase market count. There are 200 replications in each of the first three designs and 100 in the largest, with 50 periods andthree MD updates throughout.",
            "zh": "模拟数据。首组Monte Carlo比较同时改变平滑与权重。后续比较固定两项设置并增加市场数。前三组各200次，最大组100次，全部为50期与三次MD更新。"
          }
        ],
        [
          "table",
          {
            "head": [
              "design",
              "$\\hat\\theta_0$",
              "$\\hat\\theta_1$",
              "$\\hat\\theta_2$"
            ],
            "align": [
              "left",
              "right",
              "right",
              "right"
            ],
            "capZh": "模拟数据。Monte Carlo均值与RMSE，重复次数200/200/200/100。",
            "capEn": "Simulated data. Monte Carlo means and RMSE, 200/200/200/100 replications.",
            "rows": [
              [
                "N=100, raw frequencies",
                "1.99 (0.09)",
                "0.52 (0.16)",
                "7.93 (0.54)"
              ],
              [
                "N=100, Laplace",
                "1.99 (0.09)",
                "0.51 (0.15)",
                "7.93 (0.53)"
              ],
              [
                "N=1000, Laplace",
                "2.00 (0.03)",
                "0.50 (0.05)",
                "8.00 (0.17)"
              ],
              [
                "N=10000, Laplace",
                "2.00 (0.01)",
                "0.50 (0.01)",
                "8.01 (0.06)"
              ],
              [
                "truth",
                "2.00",
                "0.50",
                "8.00"
              ]
            ]
          }
        ],
        [
          "p",
          {
            "en": "The raw/equal-cell and smoothed/count-weighted designs at 100 markets have RMSE(.0892,.1560,.5447) and(.0874,.1489,.5330). With smoothing and weights held fixed,1000 markets give(.0269,.0529,.1727) and 10000 give(.0089,.0136,.0580). All 700estimates are finite and below the magnitude cutoff.",
            "zh": "100市场的原始/等格权重与平滑/计数权重设计，RMSE分别为(.0892,.1560,.5447)与(.0874,.1489,.5330)。固定平滑与权重后，1000市场给(.0269,.0529,.1727)，10000给(.0089,.0136,.0580)。700个估计均有限且低于量级截断。"
          }
        ],
        [
          "co",
          "takeaway",
          {
            "en": "Policy equations and deviation inequalities use different information. In this design the log-odds estimator uses dense recurrent cells, while three pure deviations leave a broad BBL zero region. The Monte Carlo records the resulting estimation errors.",
            "zh": "政策等式与偏离不等式使用不同信息。本设计中对数胜算估计量使用稠密常返格，三种纯偏离则留下宽BBL零区域。Monte Carlo记录由此产生的估计误差。"
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "en": "Observed airline service and transition support",
        "zh": "观测航空服务及状态转移支持"
      },
      "bl": [
        [
          "p",
          {
            "en": "The retained National Transportation Library BTS release labelled February 2014 covers March 2013–February 2014: 342,550 legacy 27-field records. The checksum-pinned raw ZIP, acquisition record and full pipeline remain offline. Scheduled class F leaves 258,362 rows; selected airport segments leave 10,844; five selected reporting carriers leave 7,518. These reporting codes are neither ownership groups nor ticket-marketing identities.",
            "zh": "保留的国家交通图书馆 BTS“2014 年 2 月”档案覆盖 2013 年 3 月至 2014 年 2 月，共 342,550 条旧式 27 字段记录。原 ZIP、获取记录及完整管线均可离线使用。定期 F 类留下 258,362 行，指定机场航段留下 10,844 行，5 个报告承运人留下 7,518 行。报告代码并非所有权集团或售票品牌。"
          }
        ],
        [
          "p",
          {
            "en": "The retained member is `dd.db28ds.201303.201402.asc`; its SHA-256 and the ZIP checksum are verified. The January 2020 field-layout change must not be substituted for this legacy schema.",
            "zh": "保留成员为 `dd.db28ds.201303.201402.asc`，核对其 SHA-256 及 ZIP 校验和。不能用 2020 年 1 月之后改变的字段布局代替这个旧式模式。"
          }
        ],
        [
          "p",
          {
            "en": "The fixed frame lists ATL, BOS, DEN, DFW, LAX, MIA, MSP, ORD, PHX and SFO, with AA, DL, UA, US and WN. All $10\\times 9=90$ directed pairs, five carriers and twelve months give 5,400 rows. Aggregate aircraft/entity cells before defining presence as departures $\\ge 1$. March has 450 left-censored rows; 4,950 have observed lags. A missing record means recorded absence conditional on archive completeness, not feasible entry.",
            "zh": "固定范围包括 ATL、BOS、DEN、DFW、LAX、MIA、MSP、ORD、PHX、SFO，以及 AA、DL、UA、US、WN。保留所有 $10\\times 9=90$ 个有向机场对、5 个承运人及 12 个月，共 5,400 行。先加总机型/实体单元，再以起飞次数 $\\ge 1$ 定义存在。3 月 450 行左删失；4,950 行有已观测滞后。缺记录只表示档案完整性条件下的记录缺席，不能证明进入可行。"
          }
        ],
        [
          "table",
          {
            "head": [
              {
                "en": "Threshold",
                "zh": "阈值"
              },
              {
                "en": "Presence rows",
                "zh": "存在行"
              },
              {
                "en": "Entries / exposure",
                "zh": "进入/暴露"
              },
              {
                "en": "Exits / exposure",
                "zh": "退出/暴露"
              }
            ],
            "rows": [
              [
                "1",
                "2,131",
                "84 / 3,004",
                "75 / 1,946"
              ],
              [
                "15",
                "1,992",
                "17 / 3,124",
                "16 / 1,826"
              ],
              [
                "30",
                "1,874",
                "31 / 3,222",
                "47 / 1,728"
              ]
            ]
          }
        ],
        [
          "p",
          {
            "en": "At threshold one, monthly recorded entry and exit rates are 2.80% and 3.85%. They measure transitions of records, not identified sunk-cost actions. April–November supplies 3,600 training rows, December–February 1,350 held-out rows. The predictive logit uses lagged own service, lagged selected rivals, training-standardized log distance, annual sine/cosine terms and carrier indicators. Its fixed penalty is one, excluding the intercept.",
            "zh": "阈值为 1 时，月度记录进入与退出率为 2.80% 和 3.85%，并非识别出的沉没成本行动。4–11 月有 3,600 个训练行，12–2 月有 1,350 个留出行。预测 logit 使用自身滞后服务、选定对手滞后数、训练样本标准化的对数距离、年度正弦/余弦及承运人指标；固定惩罚为 1，截距除外。"
          }
        ],
        [
          "p",
          {
            "en": "Lagged-own and rival index coefficients are 6.403 and -0.589. Eight iterations give score norm below $2\\times 10^{-12}$. Across 199 seeded resamples of 45 unordered airport pairs, conditional 2.5/97.5 percentiles are 5.540/7.099 and -1.026/-0.311. Only 153 raw optimizer flags report success; all scores meet $10^{-5}$, maximum $2.61\\times 10^{-6}$. Retaining both flags and scores makes the acceptance criterion auditable. Shared carrier/network shocks limit independent-route sampling interpretation.",
            "zh": "自身及对手滞后指数系数为 6.403、-0.589；8 次迭代的 score 范数小于 $2\\times 10^{-12}$。对 45 个无向机场对做 199 次固定种子重抽样，条件 2.5/97.5 分位点分别为 5.540/7.099、-1.026/-0.311。只有 153 个优化器原始成功标志，但全部 score 满足 $10^{-5}$，最大 $2.61\\times 10^{-6}$；标志和 score 均保留。共同承运人/网络冲击限制独立航线抽样解释。"
          }
        ],
        [
          "table",
          {
            "head": [
              {
                "en": "Predictor",
                "zh": "预测器"
              },
              {
                "en": "Log loss",
                "zh": "对数损失"
              },
              {
                "en": "Brier",
                "zh": "Brier"
              },
              {
                "en": "Accuracy",
                "zh": "准确率"
              }
            ],
            "rows": [
              [
                "Regularized logit",
                "0.1638",
                "0.0379",
                "0.9600"
              ],
              [
                "Training presence",
                "0.6731",
                "0.2400",
                "0.6000"
              ],
              [
                "Smoothed persistence",
                "0.1939",
                "0.0393",
                "0.9600"
              ]
            ]
          }
        ],
        [
          "p",
          {
            "en": "The persistence baseline uses 0.01+0.98 a(t-1), hence probabilities 0.01/0.99. Every method is a one-month conditional prediction using observed history, not a recursive three-month forecast. Logit improves probability scores without changing persistence accuracy.",
            "zh": "持续性基线使用 0.01+0.98a(t-1)，即概率 0.01/0.99。所有方法均依据观测历史做一个月的条件预测，并非递归三个月预测。Logit 改善概率评分，准确率与持续性相同。"
          }
        ],
        [
          "eq",
          "\\pi_{irt}=a_{irt}[\\theta_0+\\theta_1\\log\\mathrm{pop}_r+\\theta_2\\log\\mathrm{dist}_r-\\theta_3n_{-i,rt}+\\theta_4\\mathrm{experience}_{irt}-\\theta_5(1-\\mathrm{incumbent}_{irt})]",
          "对手动作条件下的候选指数；并非估计美元利润",
          "Candidate index conditional on rival actions; not an estimated dollar profit"
        ],
        [
          "p",
          {
            "en": "Traffic lacks fares and financial information. The structural payoff equation remains a specification requiring feasible entrants, longer experience histories, ownership, demand and cost covariates, transitions, identification and equilibrium-selection treatment. The predictive rival coefficient is not a causal profit effect. No airline merger or welfare estimate is reported.",
            "zh": "交通数据没有票价和财务信息。结构支付方程仍是待落成的设定，需要潜在进入者、较长经验历史、所有权、需求与成本变量、转移、识别及均衡选择处理。预测中的对手系数并非因果利润效应。本例未报告航空合并或福利估计。"
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "计算",
        "en": "Computation"
      },
      "bl": [
        [
          "co",
          "formal",
          {
            "zh": "**均衡的策略迭代**：基本算法在 CCP 剖面 $\\mathbf{p}=(p_1,\\dots,p_N)$ 上迭代。先以 $\\mathbf{p}^{(0)}$（例如均匀概率，或来自数据）初始化；对 $k=0,1,2,\\dots$ 直到收敛，对每家企业 $i=1,\\dots,N$ 计算继续价值 $W_i(a,\\omega_i,\\mathbf{s};\\mathbf{p}^{(k)})$ 与整合价值 $V_i(\\omega_i,\\mathbf{s};\\mathbf{p}^{(k)})$，并用最优反应算子更新 CCP；随后检查收敛 $\\|\\mathbf{p}^{(k+1)}-\\mathbf{p}^{(k)}\\|<\\epsilon$，返回 $\\mathbf{p}^{(k+1)}$。",
            "en": "**Policy iteration for equilibrium:** the basic algorithm iterates on the profile of CCPs $\\mathbf{p}=(p_1,\\dots,p_N)$. Initialize $\\mathbf{p}^{(0)}$ (e.g., uniform probabilities, or from data); for $k=0,1,2,\\dots$ until convergence, for each firm $i=1,\\dots,N$ compute continuation values $W_i(a,\\omega_i,\\mathbf{s};\\mathbf{p}^{(k)})$ and integrated values $V_i(\\omega_i,\\mathbf{s};\\mathbf{p}^{(k)})$ and update CCPs via the best-response operator; then check convergence $\\|\\mathbf{p}^{(k+1)}-\\mathbf{p}^{(k)}\\|<\\epsilon$ and return $\\mathbf{p}^{(k+1)}$."
          }
        ],
        [
          "p",
          {
            "zh": "**利用稀疏性与对称性**：当企业事前对称（支付函数与转移法则相同）时，$p_i=p$ 的**对称均衡**是自然的选择，利用它可把状态空间从 $\\Omega^N$ 收缩为一个汇总统计量（例如 $\\omega$ 在企业间的经验分布，或每个状态层级上的企业计数）。但**事前对称并不保证均衡对称**：对称的动态博弈也可以存在非对称的 CCP 均衡，因此限定 $p_i=p$ 是一种**均衡选择**，应当明确报告。若转移只依赖自身动作，则对 $\\mathbf{a}_{-i}$ 的积分只影响 $\\mathbf{s}'$ 而不影响 $\\omega'_i$，于是 $\\mathbf{s}'$ 的分布每轮只需预计算一次。给定 $\\mathbf{p}^{(k)}$ 逐企业更新 CCP 是**天然并行**的，在 $N$ 大时随处理器数量接近线性加速。",
            "en": "**Exploiting sparsity and symmetry:** when firms are ex ante symmetric (identical payoff functions and transition laws), the **symmetric** equilibrium $p_i=p$ is the natural selection, and exploiting it collapses the state space from $\\Omega^N$ to a summary statistic (e.g., the empirical distribution of $\\omega$ across firms, or the count of firms at each state level). Symmetry of the primitives does not guarantee a symmetric equilibrium, however: symmetric dynamic games can have asymmetric CCP equilibria, so restricting to $p_i=p$ is an equilibrium selection and should be reported as such. If the transition depends only on own action, the integral over $\\mathbf{a}_{-i}$ affects only $\\mathbf{s}'$ not $\\omega'_i$, so the $\\mathbf{s}'$ distribution can be precomputed once per iteration. Updating CCPs for each firm given $\\mathbf{p}^{(k)}$ is **embarrassingly parallel**, providing near-linear speedup in the number of processors when $N$ is large."
          }
        ],
        [
          "p",
          {
            "zh": "Anderson 加速从近期迭代外推；Walker–Ni（2011）研究该数值方法，并未提供动态博弈 50–80% 基准。应测量指定模型实际残差与时间。接近平坦的映射是强压缩，而非弱压缩。",
            "en": "Anderson acceleration extrapolates from recent iterates; Walker–Ni (2011) studies this numerical method rather than supplying a 50–80% dynamic-game benchmark. Measure its actual residual and wall time for the stated model. A near-flat map is strongly, rather than weakly, contractive."
          }
        ],
        [
          "p",
          {
            "zh": "应检查返回政策残差，而非仅步长差。迭代达到上限时求解器必须拒绝，不能悄悄返回未经认证的最优反应。容量价值及 MPE 程序现已检查这些条件。多初值探索选择，但不证明全局唯一。",
            "en": "Check the residual at the returned policies, not only a step difference. A solver must reject an exhausted iteration limit; it must not silently return an unsupported best response. Capacity value and MPE routines now check these conditions. Multiple starting points explore selection but do not prove global uniqueness."
          }
        ],
        [
          "p",
          {
            "en": "Method schematic. For S states and A joint actions, summing over all N firms gives a full-enumeration NFXP count $O(K_{\\text{iter}} S A N K_{\\text{opt}})$. The stated inputs give $50\\times 10^4\\times 10^2\\times 5\\times 100=2.5\\times 10^{10}$ operation units. A forward BBL enumeration gives $500\\times 50\\times 5\\times 5\\times 100=6.25\\times 10^7$. NPL additionally counts parameter optimization, policy evaluations and policy updates; these counts describe the chosen enumeration, while measured runtimes also depend on the solver and reuse.",
            "zh": "方法示意。对于 $S$ 个状态与 $A$ 个联合动作，对全部 $N$ 家企业求和的完全枚举 NFXP 运算量为 $O(K_{\\text{iter}} S A N K_{\\text{opt}})$，给定输入为 $50\\times 10^4\\times 10^2\\times 5\\times 100=2.5\\times 10^{10}$。前向 BBL 枚举为 $500\\times 50\\times 5\\times 5\\times 100=6.25\\times 10^7$。NPL还需计入参数优化、政策评估与更新。这些数字描述指定枚举，实际时间还取决于求解器与复用。"
          }
        ],
        [
          "co",
          "extra",
          {
            "en": "Method schematic. The stated full-enumeration inputs give $2.5\\times 10^{10}$ operation units for NFXP and $6.25\\times 10^7$ for BBL. NPL also counts parameter optimization, fixed-policy evaluation and CCP updates. Actual runtimes depend on sparsity, linear algebra and reuse; compare matched objectives and residual tolerances.",
            "zh": "方法示意。给定完全枚举输入，NFXP 为 $2.5\\times 10^{10}$ 运算单位，BBL 为 $6.25\\times 10^7$。NPL还需计入参数优化、固定政策评估与CCP更新。实际时间取决于稀疏性、线性代数及复用，应在相同目标与残差容差下比较。"
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "求解器容差决定了你停在哪里：均衡计算在不动点残差（或梯度）降到 $\\tau$ 以下时停止，$\\tau$ 越松，报告出来的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远。这与本节讨论的 Anderson 加速、$10^{-6}/10^{-8}$ 容差是同一件事。",
            "en": "The solver tolerance decides where you stop: the equilibrium computation halts once the fixed-point residual (or gradient) falls below $\\tau$, and a looser $\\tau$ leaves the reported $\\hat\\theta$ further from the true $\\theta^*$. This is the same issue as the Anderson acceleration and the $10^{-6}/10^{-8}$ tolerances discussed in this section."
          }
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "验证",
        "en": "Validation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "应验证均衡残差、优化状态、CCP 拟合、留出进入退出及转移预测、支持和选择稳健性。第一阶段拟合不是机械结构拟合。样本量不同时使用平均对数评分，并以独立市场/历史单位自助抽样。",
            "en": "Validate equilibrium residuals, optimizer status, CCP fit, held-out entry/exit and transition predictions, support, and robustness to selection. First-stage fit is not mechanical structural fit. Use average log scores for unequal sample sizes and bootstrap at the independent market/history unit."
          }
        ],
        [
          "p",
          {
            "zh": "支付幅度在与会计成本比较前需货币尺度。政策映射局部谱半径是局部稳定性诊断，不是全局唯一证明。行为聚类本身不能确立多重均衡。",
            "en": "Payoff magnitude needs a money scale before comparison with accounting costs. A local policy-map spectral radius is a local stability diagnostic, not a global uniqueness proof. Behavioral clusters alone do not establish multiple equilibria."
          }
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "练习：计算、反事实与均衡多重性",
        "en": "Exercises: computation, counterfactuals and multiplicity"
      },
      "bl": [
        [
          "worked",
          "18.1"
        ],
        [
          "worked",
          "18.2"
        ],
        [
          "worked",
          "18.3"
        ],
        [
          "worked",
          "18.4"
        ],
        [
          "worked",
          "18.5"
        ],
        [
          "worked",
          "18.6"
        ],
        [
          "worked",
          "18.7"
        ],
        [
          "worked",
          "18.8"
        ],
        [
          "worked",
          "18.9"
        ],
        [
          "worked",
          "18.10"
        ],
        [
          "worked",
          "18.11"
        ],
        [
          "worked",
          "18.12"
        ],
        [
          "worked",
          "18.13"
        ],
        [
          "worked",
          "18.14"
        ],
        [
          "worked",
          "18.15"
        ],
        [
          "worked",
          "18.16"
        ],
        [
          "worked",
          "18.17"
        ],
        [
          "worked",
          "18.18"
        ],
        [
          "worked",
          "18.19"
        ],
        [
          "worked",
          "18.20"
        ],
        [
          "worked",
          "18.21"
        ],
        [
          "worked",
          "18.22"
        ],
        [
          "worked",
          "18.23"
        ]
      ]
    },
    {
      "id": "s12",
      "t": {
        "zh": "笔记与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "BBL（2007）给出揭示偏好不等式，PSD（2008）研究 ALS 均衡估计，AM（2002）给出单主体政策迭代渐近理论。Ryan（2012）研究波特兰水泥与 1990 年清洁空气法；Igami（2017）研究硬盘创新与蚕食，Ryan–Tucker 研究企业内视频通话采用。",
            "en": "BBL (2007) gives revealed-preference inequalities; PSD (2008) develops ALS equilibrium estimation; AM (2002) gives single-agent policy-iteration asymptotics. Ryan (2012) studies Portland cement and the 1990 Clean Air Act. Igami (2017) studies hard-disk-drive innovation and cannibalization; Ryan–Tucker studies within-firm videocalling adoption."
          }
        ],
        [
          "p",
          {
            "en": "The capacity module is `code/ch18/capacity_game.py`; full simulation and Monte Carlo drivers are in `code/ch18/scripts/`. The reference calculations in `code/ch18/capacity_reference.py` are paired with the full simulation notebook. The observed T-100 pipeline is `code/ch18/t100_observed.py`, using its checksum-pinned archive and processed service panel.",
            "zh": "容量模块为`code/ch18/capacity_game.py`，完整模拟与Monte Carlo驱动在`code/ch18/scripts/`。`code/ch18/capacity_reference.py`的参考计算与完整模拟notebook配对。观测T-100流水线为`code/ch18/t100_observed.py`，使用校验和固定的档案与处理后的服务面板。"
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
        "zh": "动态博弈在动态优化上增加政策一致性与均衡选择。满支持冲击平滑选择，但不保证唯一。固定政策价值、正确符号不等式、支持及第一阶段不确定性决定估计量含义。",
        "en": "Dynamic games add policy consistency and equilibrium selection to dynamic optimization. Full-support shocks smooth choices without guaranteeing uniqueness. Fixed-policy values, properly signed inequalities, support and first-stage uncertainty determine the estimator’s meaning."
      }
    ]
  ]
};
