/* Revised bilingual Chapter15; preserves section and interaction identifiers. */
window.SE_P = window.SE_P || {};
window.SE_P["15"] = {
  "sub": {
    "zh": "把 CCP、两步法与 NPL 讲透：Hotz–Miller 反演重述、政策评估作为第一原语，以及让 CCP 随参数收敛到 MLE 的嵌套伪似然算法。",
    "en": "CCP methods made rigorous: the Hotz–Miller inversion restated, policy evaluation as the computational primitive, and nested pseudo-likelihood that pushes the CCP estimates toward the MLE."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "在 1990 年代中期，估计动态离散选择模型的研究者遇到一堵实际的墙：嵌套不动点算法要求在外层优化器的每一步都求解一次贝尔曼方程。对于状态空间大或参数多的模型，这意味着每次估计运行要做上千次完整的动态规划求解；一个含 200 个状态、参数向量为 10 维的模型，在当时的硬件上可能要跑好几天。",
        "en": "In the mid-1990s, researchers estimating dynamic discrete-choice models faced a practical wall. The nested fixed-point algorithm required solving a Bellman equation at every step of the outer optimizer. For models with large state spaces or many parameters, this meant thousands of full dynamic programming solves per estimation run. A 200-state model with a 10-dimensional parameter vector could take days on hardware that was then standard."
      }
    ],
    [
      "lead",
      {
        "zh": "Hotz 与 Miller（1993）找到了一条绕过这堵墙的路。如果联结选择概率与价值函数的均衡条件在总体上成立，那么价值函数本身就可以写成选择概率的函数；直接从数据估计出的观测选择频率，携带了足够的信息来还原结构支付参数，而**完全不必求解贝尔曼方程**。估计问题于是从一个不动点计算塌缩成一个回归。",
        "en": "Hotz and Miller (1993) found a way around the wall. If the equilibrium conditions that link choice probabilities to value functions hold in the population, then the value functions themselves can be expressed as functions of the choice probabilities. The observed choice frequencies, estimated directly from the data, carry enough information to recover the structural payoff parameters without ever solving the Bellman equation. The estimation problem collapses from a fixed-point computation to a regression."
      }
    ],
    [
      "lead",
      {
        "zh": "上一章看到两种估计量殊途同归：NFXP 把贝尔曼不动点嵌进优化，两步 CCP 用“一次线性求解”换掉它、代价是把 CCP 钉在第一步的非参数估计上。本章回答后续问题：为何两步 CCP 一致但不完全有效、第一步抽样误差如何传播、以及如何迭代把 CCP 重新校准到与参数一致——在不解贝尔曼的前提下逼近极大似然效率。底层只有一件事：照某个行为政策走下去的价值是一次线性求解，不是要迭代的非线性不动点。",
        "en": "The last chapter showed two estimators meeting on the same object: NFXP nests a Bellman fixed point inside optimization, while the two-step CCP trades it for a single linear solve at the price of pinning the CCPs to a first-stage nonparametric estimate. This chapter asks what comes next: why the CCP two-step is consistent but not fully efficient, how first-stage sampling error propagates, and how iteration re-calibrates the CCPs to the parameters to approach the MLE without solving Bellman. Underneath lies one fact: the value of following a policy is one linear solve, not a nonlinear fixed point."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "主线张力：Hotz–Miller 反演能用数据读出值函数差，却把“估计 CCP”和“估计参数”割成两段，让第一步噪声流进第二步。估计量只在如何控制这段误差上分道，本章要把这几条线串起来。",
        "en": "The thread: the Hotz–Miller inversion reads value differences from the data but splits estimation into a first CCP stage and a second parameter stage, letting first-stage noise leak onward. The methods differ only in how they control that propagation."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "Hotz–Miller 反演重述",
        "en": "The Hotz–Miller inversion restated"
      },
      "bl": [
        [
          "p",
          {
            "zh": "有限状态 $\\mathcal X$、选择集 $\\mathcal A=\\{0,\\dots,J\\}$。加性可分 $u(a,x,\\varepsilon)=\\bar u(a,x;\\theta)+\\varepsilon_a$ 下选择概率是条件值 $v(a,x;\\theta)=\\bar u(a,x;\\theta)+\\beta\\sum_{x\\prime}V^*(x\\prime)P(x\\prime\\mid x,a)$ 的多项 logit。两概率之比消去分母，二元情形成 Hotz–Miller 反演。",
            "en": "With finite states $\\mathcal X$ and choice set $\\mathcal A=\\{0,\\dots,J\\}$, additive separability $u(a,x,\\varepsilon)=\\bar u(a,x;\\theta)+\\varepsilon_a$ yields a multinomial logit in the conditional values $v(a,x;\\theta)$, whose ratios cancel the denominator; the binary case is the Hotz–Miller inversion."
          }
        ],
        [
          "eq",
          "v(1,x;\\theta)-v(0,x;\\theta)=\\log p(1\\mid x)-\\log p(0\\mid x)=\\log\\frac{p(1\\mid x)}{1-p(1\\mid x)}",
          "值差等于可读出的对数成败比",
          "Value difference equals the observable log-odds"
        ],
        [
          "p",
          {
            "zh": "最优政策由三对方程同时刻画：**反演** $v(a,x)-v(a\\prime,x)=\\log p(a\\mid x)-\\log p(a\\prime\\mid x)$；**值函数** $V^*(x)=\\sum_a p(a\\mid x)[v(a,x)+\\gamma_E-\\log p(a\\mid x)]$（$\\gamma_E\\approx0.5772$）；**贝尔曼** $v(a,x)=\\bar u(a,x;\\theta)+\\beta\\sum_{x\\prime}V^*(x\\prime)P(x\\prime\\mid x,a)$。",
            "en": "The optimal policy is pinned by three equations: **inversion** $v(a,x)-v(a\\prime,x)=\\log p(a\\mid x)-\\log p(a\\prime\\mid x)$; **value** $V^*(x)=\\sum_a p(a\\mid x)[v(a,x)+\\gamma_E-\\log p(a\\mid x)]$ with $\\gamma_E\\approx0.5772$; **Bellman** for each conditional value."
          }
        ],
        [
          "co",
          "why",
          {
            "zh": "反演的计算意义：动态规划通常要先有 $\\theta$ 才能迭代 $V^*$。反演打破这个环——前两方程把 $V^*$ 写成可非参数估计的 CCP 的函数，代入第三方程就成了只含 $\\theta$ 的矩条件，无贝尔曼计算。代价：第一步 $\\hat p$ 的误差传播进第二步，正是本章要处理的。",
            "en": "Why it matters computationally: dynamic programming needs $\\theta$ before iterating $V^*$. The inversion breaks the loop — two equations write $V^*$ as a function of the CCPs, estimated nonparametrically, and the third becomes moment conditions in $\\theta$ alone. The price is that first-stage error in $\\hat p$ propagates into the second stage."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "作为计算原语的政策评估",
        "en": "Policy evaluation as the computational primitive"
      },
      "bl": [
        [
          "p",
          {
            "zh": "CCP 类估计的计算主角不是最优值函数，而是“照某个行为政策走”的价值。令 $\\sigma:\\mathcal X\\to\\Delta(\\mathcal A)$ 为把每个状态映到一个行动分布上的行为政策——估计里它通常就是第一步估出的 CCP，反映数据里的真实行为、而不必是任何 $\\theta$ 下的最优。从状态 $x$ 出发照 $\\sigma$ 永远走下去的期望贴现流量和即为该政策的价值 $V^\\sigma(x)$。",
            "en": "The central object in CCP-based estimation is not the optimal value function but the value of following a particular behavioral policy. Let $\\sigma:\\mathcal X\\to\\Delta(\\mathcal A)$ map each state to a distribution over actions; in estimation $\\sigma$ is typically the first-stage CCP estimates, which reflect actual behavior rather than the optimum for any particular $\\theta$. The value $V^\\sigma(x)$ of following $\\sigma$ forever from $x$ is the expected discounted sum of flows."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "固定阈值/logit 政策的奖励为 $u^p(x;\\theta)=\\sum_ap(a\\mid x)\\bar u(a,x;\\theta)+\\gamma_E-\\sum_ap(a\\mid x)\\log p(a\\mid x)$，其转移为政策加权 $P$。每个候选 $\\theta$ 都需求线性系统，支付奖励不能跨候选固定。",
            "en": "The fixed threshold/logit policy has reward $u^p(x;\\theta)=\\sum_ap(a\\mid x)\\bar u(a,x;\\theta)+\\gamma_E-\\sum_ap(a\\mid x)\\log p(a\\mid x)$. Its transition is the policy-weighted $P$. Solve the linear system at each candidate $\\theta$; the payoff reward is not fixed across candidates."
          }
        ],
        [
          "eq",
          "V^\\sigma=(I-\\beta P^\\sigma)^{-1}u^\\sigma",
          "政策值 = 一次矩阵求逆；$\\beta<1$ 且 $P^\\sigma$ 随机时 $I-\\beta P^\\sigma$ 可逆",
          "The policy value is a single matrix inversion; invertible whenever $\\beta<1$"
        ],
        [
          "p",
          {
            "zh": "这与求最优值有根本区别：$V^*$ 要求非线性贝尔曼算子的不动点、通常迭代到收敛；$V^\\sigma$ 一次线性求解即得，与折扣因子或支付复杂度无关。Rust 模型 $|\\mathcal X|=90$，数值上又快又稳。极值冲击（尺度一）下 logit 政策 $\\sigma(a\\mid x)=p(a\\mid x)$ 的期望流量用熵表示",
            "en": "This is a fundamental difference from computing $V^*$: the latter is the fixed point of a nonlinear Bellman operator and generally demands iteration to convergence, whereas $V^\\sigma$ is obtained in one linear solve regardless of the discount factor or payoff complexity — fast and numerically stable for the $90$-state Rust model. Under Type I extreme-value shocks of scale one, the expected flow of the logit policy has a convenient entropy form."
          }
        ],
        [
          "eq",
          "u^\\sigma(x)=\\sum_a p(a\\mid x)\\bar u(a,x;\\theta)+\\gamma_E-\\sum_a p(a\\mid x)\\log p(a\\mid x)",
          "熵表示：末两项只依赖 CCP、与 $\\theta$ 无关",
          "Entropy form: the last terms depend only on the CCPs"
        ],
        [
          "co",
          "intuition",
          {
            "zh": "可分性是两步法的引擎：右端除第一项外全由第一步 CCP 决定、不含结构参数 $\\theta$。于是延续值可以放心地用第一步 $\\hat p$ 去近似，把 $\\theta$ 单独留给第二步去估。",
            "en": "Separability is the engine of the two-step estimator: everything on the right beyond the first term is fixed by the first-stage CCPs, with no $\\theta$, so the continuation value can be proxied by $\\hat p$ while leaving $\\theta$ to the second stage."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "嵌套伪似然（NPL）算法",
        "en": "The nested pseudo-likelihood (NPL) algorithm"
      },
      "bl": [
        [
          "p",
          {
            "zh": "NPL 交替进行固定政策评价、伪似然优化与政策更新，从估计的 CCP 出发寻找政策和结构参数的一致性。在满足条件的单人模型中，固定有限迭代次数具有相同的一阶渐近分布；增加更新可以改变有限样本表现，但没有普遍的效率排序。",
            "en": "NPL alternates fixed-policy evaluation, pseudo-likelihood optimization, and a policy update. It starts from estimated CCPs and seeks consistency between policies and structural parameters. In the regular single-agent construction, fixed finite iteration counts share a first-order asymptotic distribution; extra updates can change finite-sample behavior, without a universal efficiency ordering."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "每个候选 $\\theta$ 都用含熵奖励及转移评估固定政策。",
              "en": "For each candidate $\\theta$, evaluate the fixed policy using its entropy-inclusive reward and transition."
            },
            {
              "zh": "使用相应候选价值最大化伪似然。",
              "en": "Maximize the pseudo-likelihood using the corresponding candidate value."
            },
            {
              "zh": "更新 CCP，并检查政策与优化残差。",
              "en": "Update CCPs and check policy and optimizer residuals."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "在单主体零 Jacobian 结果及正则条件下，NPL 不动点满足似然一阶条件。它是驻点，不自动是全局 MLE。数值收敛本身不能证明一致性、识别或全局优化。",
            "en": "An NPL fixed point satisfies the likelihood first-order conditions under the single-agent zero-Jacobian result and regularity. It is a stationary solution, not automatically the global MLE. Numerical convergence alone does not establish consistency, identification or global optimization."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "在正则单主体 AM（2002）条件下，所有固定有限 $K\\ge 1$ 的政策迭代估计量具有相同一阶渐近分布。有限样本与数值收敛仍可不同，动态博弈一般不继承此结果。",
            "en": "Under the regular single-agent AM (2002) conditions, all fixed finite $K\\ge 1$ policy-iteration estimators share the same first-order asymptotic distribution. Finite-sample behavior and numerical convergence can differ. Dynamic games do not generally inherit this result."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "NPL 的不动点要在某个容差处停下：$\\tau$ 越松，报告出来的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远。这说明为什么估计值必须和收敛判据一起报告——两层固定点各有自己的容差，而它们都会传进最终估计。",
            "en": "The NPL fixed point stops at some tolerance: a looser $\\tau$ leaves the reported $\\hat\\theta$ further from the true $\\theta^*$. That is why an estimate belongs beside its convergence criterion — a nested pseudo-likelihood has two tolerances, and both propagate into the final number."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "NPL 估计量的一致性与效率",
        "en": "Consistency and efficiency of NPL estimators"
      },
      "bl": [
        [
          "p",
          {
            "zh": "当政策评价满足正则条件、样本目标一致收敛且正确设定的总体准则具有唯一识别的最大值时，第一阶段一致性支持 $K=1$ 估计量的一致性。连续性再支持固定有限更新次数上的归纳。样本数值不动点收敛，本身不证明这些统计条件。",
            "en": "Consistency of the first stage supports consistency of the $K=1$ estimator when policy evaluation is regular, the sample objective converges uniformly, and the correctly specified population criterion has a uniquely identified maximizer. Continuity then supports induction across fixed finite updates. A converged numerical sample fixed point alone does not establish these statistical conditions."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "零 Jacobian 性质在其条件下消除了对初始 CCP 估计的一阶敏感性，并不意味着每多一次迭代都会提高效率。条件外应使用叠加协方差，或以独立抽样单位重估两阶段。",
            "en": "The zero-Jacobian property removes first-order sensitivity to the initial CCP estimate under its stated conditions. It does not imply an efficiency gain at every extra iteration. Outside those conditions use a stacked covariance or resample both stages at the independent sampling unit."
          }
        ],
        [
          "eq",
          "\\psi_i^{\\theta}=-A^{-1}(s_{2i}+C\\psi_{1i}),\\quad\\operatorname{Avar}(\\hat\\theta)=E[\\psi_i^{\\theta}\\psi_i^{\\theta\\top}]",
          "叠加影响函数包含阶段间协方差",
          "Stacked influence function includes cross-stage covariance"
        ],
        [
          "p",
          {
            "zh": "另一条路是 bootstrap：在公交而非单观测层面重抽样，每样本重跑两阶段，用 $\\hat\\theta^*_b-\\hat\\theta$ 的经验分布造置信区间——因为它反映了单车内部的序列相关。Madison 104 辆公交足够。$K=1$ 时与 Murphy–Topel 大体一致，$K$ 高时更简单可靠。",
            "en": "Alternatively, resample at the bus level (the natural unit of independence in the Rust data) rather than individual observations, re-estimate both stages per sample, and use the distribution of $\\hat\\theta^*_b-\\hat\\theta$ for intervals. The 104 buses suffice; it agrees with Murphy–Topel at $K=1$ and is simplest at higher $K$."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "CCP 方法对数据和识别的要求",
        "en": "What CCP methods require from the data"
      },
      "bl": [
        [
          "p",
          {
            "zh": "根本要求是每个状态的选择概率都能非参数估计。Rust 90 个里程状态、8156 观测、约 3% 更换率：尾端大量状态更换很少，样本频数一致但方差很大；少数取到 0 或 1 的状态也成问题——对数成败比没有定义、也不含辨识信息。惯用做法是剔除 0/1 状态，或用 $\\hat p(x)=\\frac{r+\\alpha}{n_x+2\\alpha}$（$\\alpha>0$）避免精确的 0 或 1。",
            "en": "The fundamental requirement is a nonparametric estimate of the choice probability at every state. Across Rust’s 90 states, 8,156 observations and a ~3 percent replacement rate, many tail states have few replacements, so the sample frequency is consistent but highly variable; states at 0 or 1 are also problematic because the log-odds is undefined and they carry no identifying variation. Common fixes trim those states or use the shrinkage $\\hat p(x)=\\frac{r+\\alpha}{n_x+2\\alpha}$ to avoid exact zeros and ones."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "支持稀疏时可用池化、核、样条或惩罚 sieve。饱和虚拟变量 logit 等于内部单元频率，仍可能产生边界失败，本身不提供收缩。",
            "en": "Use pooling, kernels, splines or penalized sieves when support is sparse. A saturated dummy logit equals interior cell frequencies and still permits boundary failures; it supplies no shrinkage by itself."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "CCP 方法不放松对 $\\theta$ 的识别。支付参数仍要靠“激励移位而不直接移状态”的变异来识别——Rust 里 $RC$ 由更换决策跨里程的截面变异识别；若某支付相关协变量在状态内没有变异，系数在任意样本量下都不可识别。CCP 只是用非参数第一步替代完整贝尔曼求解，换的是计算、不是识别。",
            "en": "CCP methods do not relax identification of $\\theta$. Payoff parameters still need variation that shifts the incentive without shifting the state directly — in Rust, $RC$ is pinned by cross-sectional variation in replacement across mileage; a payoff covariate with no within-state variation is unidentified at any sample size. CCP merely substitutes a nonparametric first stage for the full Bellman solution: it replaces computation, not identification."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "有待复现的匹配 Rust 比较",
        "en": "A matched Rust comparison to reproduce"
      },
      "bl": [
        [
          "p",
          {
            "en": "The executed matched checkpoints use 8,156 observations, 104 buses, 90 states and $\\beta=.9999$. NFXP yields $(9.755719, 2.627614)$; eight NPL updates yield $(9.755724, 2.627616)$, with mean log likelihood $-.036813409900$ for both. Their paired scripts and clean-kernel notebooks supply the recorded outputs. The eighth successive CCP change is $1.24\\times 10^{-6}$; a small change alone is not a global convergence certificate.",
            "zh": "已执行的匹配检查点使用 8,156 条观测、104 辆车、90 状态及 $\\beta=.9999$。NFXP 得 $(9.755719, 2.627614)$，八次 NPL 更新得 $(9.755724, 2.627616)$，两者平均对数似然为 $-.036813409900$。配对脚本和全新内核 notebook 提供已记录输出。第八次 CCP 变化为 $1.24\\times 10^{-6}$，较小更新量本身不是全局收敛认证。"
          }
        ],
        [
          "p",
          {
            "en": "The earlier table near RC=11.8 lacked matching estimator and covariance code and is withdrawn. The recorded checkpoints supply neither standard errors nor an efficiency ranking. A fair comparison holds transition estimation, scale, sample and stopping tolerances fixed, accounts for shared-bus dependence, and records actual numerical cost. Saturated state dummies do not smooth observed cell frequencies.",
            "zh": "旧表中 RC 约为 11.8 的数值缺少匹配估计及协方差代码，现已撤回。已记录检查点并未提供标准误或效率排序。公平比较需固定转移估计、尺度、样本和停止容差，处理共同公交样本的相关性，并记录实际数值成本。饱和状态虚拟变量不会平滑格点频率。"
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "注记与参考文献",
        "en": "Notes and references"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**Hotz 与 Miller（1993）**：值函数差等于选择概率对数成败比这一反演结果由 Hotz 与 Miller（1993）建立。他们的论文表明，在 I 型极值冲击下，从 CCP 到价值函数的映射是一对一的，为后续所有两步估计方法提供了识别基础。原始应用是职业选择，但这一理论结果完全一般。该 1993 年的论文还引入了用灵活的第一步非参数估计来避开贝尔曼计算的想法——在 Rust（1987）之后的实证工作中，贝尔曼计算一直是首要的计算瓶颈。",
            "en": "**Hotz and Miller (1993).** The inversion result that value function differences equal log-odds of choice probabilities was established by Hotz and Miller (1993). Their paper showed that the mapping from CCPs to value functions is one-to-one under Type I extreme value shocks, providing the identification foundation for all subsequent two-step estimation methods in dynamic discrete choice. The original application was to occupational choice, but the theoretical result is entirely general. The 1993 paper also introduced the idea of using flexible first-stage nonparametric estimates to avoid Bellman computation, which had been the primary computational bottleneck in empirical work following Rust (1987)."
          }
        ],
        [
          "p",
          {
            "zh": "Pesendorfer 与 Schmidt-Dengler（2008）推导均衡方程系统及采用不同权重矩阵的渐近最小二乘估计。有效权重结论有其正则条件，并不证明单人 NPL 每增加一次更新都会提高效率，也不是对选择规则稳健的矩不等式估计。",
            "en": "Pesendorfer and Schmidt-Dengler (2008) derive an equilibrium equation system and asymptotic least-squares estimators with different weighting matrices. Their efficient weighting argument has its own regularity conditions. It does not establish a monotone efficiency gain at each extra single-agent NPL update or a selection-robust inequality estimator."
          }
        ],
        [
          "p",
          {
            "zh": "**Arcidiacono 与 Miller（2011）**：他们把 CCP 方法扩展到含未观测异质性的情形。当代理人有未观测类型时，简单的 Hotz–Miller 反演不能直接适用，因为 CCP 是各类型的混合。他们提出的有限依赖性（finite dependence）给出了条件：只要转移法则具有类似 Rust 更新假设的重生结构，即使存在潜在类型，值函数差仍可用可观测 CCP 表示。该文包含一个带持续未观测类型的劳动参与应用。",
            "en": "**Arcidiacono and Miller (2011).** They extend the CCP approach to accommodate unobserved heterogeneity. When agents have unobserved types, the simple Hotz-Miller inversion does not directly apply because the CCPs are mixtures over types. Their finite dependence property provides conditions under which the value function differences can still be expressed in terms of observable CCPs even in the presence of latent types, provided the transition law has a regenerating structure similar to Rust’s renewal assumption. The paper includes an application to labor force participation with persistent unobserved types."
          }
        ],
        [
          "p",
          {
            "zh": "**伴随复现**：伴随代码用 Python 工具链复现 Aguirregabiria 与 Mira（2007）的蒙特卡洛练习。`code/ch15/am_2007_replication.py` 实现了五厂商进入博弈、用最优反应迭代求均衡、模拟、第一步频数与灵活 logit 选择概率，以及带条件 logit 伪似然的 $K$ 步 NPL 估计量。`code/ch15/npl_methods.py` 汇集了 Psi 算子、不动点迭代与收敛诊断。脚本 `code/ch15/make_figures_ch15.py` 绘制 NPL 收敛路径，并给出两步与 NPL 估计的蒙特卡洛比较。",
            "en": "**Companion replication.** The companion code reproduces the Aguirregabiria and Mira (2007) Monte Carlo exercise with the Python toolchain. `code/ch15/am_2007_replication.py` implements the five-player entry game, the equilibrium computation by best-response iteration, simulation, first-stage frequency and flexible-logit choice probabilities, and the K-step NPL estimator with a conditional-logit pseudo-likelihood. `code/ch15/npl_methods.py` collects the Psi operator, the fixed-point iteration, and convergence diagnostics. The script `code/ch15/make_figures_ch15.py` draws the NPL convergence path and a Monte Carlo comparison of the two-step and NPL estimates."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "en": "The questions below examine policy evaluation, estimation, numerical convergence, and inference. The retained five-player calculation is the synthetic design used in textbook Exercise 12.28.",
            "zh": "下面的习题考察策略评价、估计、数值收敛与推断。保留的五参与者计算是教材习题 15.8 使用的合成设计。"
          }
        ],
        [
          "q",
          {
            "zh": "**政策评估作为线性系统。** 在 $\\mathcal X=\\{1,\\ldots,S\\}$ 上取 $\\beta\\in(0,1)$，令 $p$ 为单位 Gumbel 冲击下固定的 logit 阈值政策。定义 $P^p(s,s')=\\sum_a p(a\\mid s)P(s'\\mid s,a)$ 与 $r^p(s)=\\sum_a p(a\\mid s)\\bar u(a,s;\\theta)+\\gamma_E-\\sum_a p(a\\mid s)\\log p(a\\mid s)$。证明其价值满足 $(I-\\beta P^p)V^p=r^p$。解释为何解的唯一性不需要不可约、$\\beta=1$ 时有什么变化，以及动作独立于冲击的外生随机政策为何只使用普通预期流量支付。",
            "en": "**Policy evaluation as a linear system.** On $\\mathcal X=\\{1,\\ldots,S\\}$ with $\\beta\\in(0,1)$, let $p$ be a fixed logit-threshold policy under unit Gumbel shocks. Define $P^p(s,s')=\\sum_a p(a\\mid s)P(s'\\mid s,a)$ and $r^p(s)=\\sum_a p(a\\mid s)\\bar u(a,s;\\theta)+\\gamma_E-\\sum_a p(a\\mid s)\\log p(a\\mid s)$. Show that its value satisfies $(I-\\beta P^p)V^p=r^p$. Explain why the solution is unique without irreducibility, what changes at $\\beta=1$, and why an exogenously randomized action independent of shocks instead uses the ordinary expected flow payoff."
          },
          [
            [
              "固定 logit 阈值政策有含熵线性奖励；$\\beta<1$ 时可逆 $I-\\beta P$。",
              "A fixed logit-threshold policy has an entropy-inclusive linear reward. Invert $I-\\beta P$ when $\\beta<1$.",
              true,
              "动作独立于偏好冲击的外生随机政策使用普通预期支付；logit CCP 表示的阈值政策还需 $\\gamma_E-\\sum p\\log p$。可逆性来自 $\\rho(\\beta P)<1$，不需不可约。$\\beta=1$ 需另一平均奖励或暂态形式。",
              "For exogenously randomized actions independent of taste shocks, use the ordinary expected payoff. For the threshold policy represented by logit CCPs, add $\\gamma_E-\\sum p\\log p$. Invertibility follows from $\\rho(\\beta P)<1$ and does not require irreducibility. $\\beta=1$ needs a different average-reward or transient formulation."
            ],
            [
              "不可约性是 $(I-\\beta P^{\\sigma})$ 可逆的必要条件：只有链不可约时 $1$ 才不是 $P^{\\sigma}$ 的特征值，从而 $\\beta<1$ 才保证可逆；若链可约，$I-\\beta P^{\\sigma}$ 必有零特征值，政策价值只能取伪逆解。",
              "Irreducibility is necessary for invertibility: only an irreducible chain keeps $1$ from being an eigenvalue of $P^{\\sigma}$, so only then does $\\beta<1$ guarantee invertibility; for a reducible chain $I-\\beta P^{\\sigma}$ must have a zero eigenvalue and the policy value requires a pseudo-inverse.",
              false,
              "动作独立于偏好冲击的外生随机政策使用普通预期支付；logit CCP 表示的阈值政策还需 $\\gamma_E-\\sum p\\log p$。可逆性来自 $\\rho(\\beta P)<1$，不需不可约。$\\beta=1$ 需另一平均奖励或暂态形式。",
              "For exogenously randomized actions independent of taste shocks, use the ordinary expected payoff. For the threshold policy represented by logit CCPs, add $\\gamma_E-\\sum p\\log p$. Invertibility follows from $\\rho(\\beta P)<1$ and does not require irreducibility. $\\beta=1$ needs a different average-reward or transient formulation."
            ],
            [
              "解存在但不唯一：$\\beta<1$ 时 $I-\\beta P^{\\sigma}$ 的零空间由平稳分布张成，必须用 Moore–Penrose 伪逆 $(I-\\beta P^{\\sigma})^{+}$ 才能选出唯一解。",
              "A solution exists but is not unique: when $\\beta<1$ the null space of $I-\\beta P^{\\sigma}$ is spanned by the stationary distribution, and only the Moore–Penrose pseudo-inverse $(I-\\beta P^{\\sigma})^{+}$ selects the solution.",
              false,
              "动作独立于偏好冲击的外生随机政策使用普通预期支付；logit CCP 表示的阈值政策还需 $\\gamma_E-\\sum p\\log p$。可逆性来自 $\\rho(\\beta P)<1$，不需不可约。$\\beta=1$ 需另一平均奖励或暂态形式。",
              "For exogenously randomized actions independent of taste shocks, use the ordinary expected payoff. For the threshold policy represented by logit CCPs, add $\\gamma_E-\\sum p\\log p$. Invertibility follows from $\\rho(\\beta P)<1$ and does not require irreducibility. $\\beta=1$ needs a different average-reward or transient formulation."
            ],
            [
              "只要 $\\beta<1$，即使 $\\sigma$ 下的链有吸收类，$V^{\\sigma}$ 也必然发散，因为吸收类内的期望贴现流量和 $\\sum_t\\beta^t c$ 没有上界。",
              "Even with $\\beta<1$, if the chain under $\\sigma$ has absorbing classes then $V^{\\sigma}$ must diverge, because the discounted flow sum $\\sum_t\\beta^t c$ inside an absorbing class is unbounded.",
              false,
              "动作独立于偏好冲击的外生随机政策使用普通预期支付；logit CCP 表示的阈值政策还需 $\\gamma_E-\\sum p\\log p$。可逆性来自 $\\rho(\\beta P)<1$，不需不可约。$\\beta=1$ 需另一平均奖励或暂态形式。",
              "For exogenously randomized actions independent of taste shocks, use the ordinary expected payoff. For the threshold policy represented by logit CCPs, add $\\gamma_E-\\sum p\\log p$. Invertibility follows from $\\rho(\\beta P)<1$ and does not require irreducibility. $\\beta=1$ needs a different average-reward or transient formulation."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**NPL 不动点条件。** 令 $\\Lambda:\\mathcal P\\to\\mathcal P$ 为由一轮政策评估与伪似然最大化定义的 NPL 映射：$\\Lambda(p)=\\tilde p(\\cdot;\\hat\\theta(p))$，其中 $\\hat\\theta(p)$ 最大化 $\\ell(\\theta;V^p)$，$V^p=(I-\\beta P^p)^{-1}u^p(\\theta)$。写出伪似然最大化步的一阶条件。证明在不动点 $p^*=\\Lambda(p^*)$ 处，这些一阶条件与完整极大似然估计量的一阶条件一致。包络定理在此推导中起什么作用？对支付函数 $\\bar u$ 施加什么条件能保证伪似然对每个 $p$ 有唯一最大点？",
            "en": "**NPL fixed-point condition.** Let $\\Lambda:\\mathcal P\\to\\mathcal P$ be the NPL map defined by one round of policy evaluation and pseudo-likelihood maximization: $\\Lambda(p)=\\tilde{p}(\\cdot;\\hat{\\theta}(p))$, where $\\hat{\\theta}(p)$ maximizes $\\ell(\\theta;V^p)$ and $V^p=(I-\\beta P^p)^{-1}u^p(\\theta)$. Write out the first-order conditions of the pseudo-likelihood maximization step. Show that at a fixed point $p^*=\\Lambda(p^*)$, these first-order conditions coincide with those of the full maximum likelihood estimator. What is the role of the Envelope Theorem in this derivation? Under what conditions on the payoff function $\\bar{u}$ does the pseudo-likelihood have a unique maximizer for each $p$?"
          },
          [
            [
              "对候选政策价值关于 $\\theta$ 求导，并在不动点使用单主体零 Jacobian 性质。",
              "Differentiate the candidate policy value in $\\theta$ and use the single-agent zero-Jacobian property at the fixed point.",
              true,
              "即使 $p$ 固定，$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ 仍随 $\\theta$ 变化。AM 条件下最优政策处 $D_p\\Psi=0$，使不动点伪分数与完整似然分数一致。仅一点值相等不能保证导数相等或全局 MLE。线性支付与满秩设计可给固定政策伪似然凹性。",
              "$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ varies with $\\theta$ even when $p$ is fixed. At the optimal policy $D_p\\Psi=0$ under the AM conditions, so the fixed-point pseudo-score matches the full likelihood score. Equality at one point alone does not establish equality of derivatives or a global MLE. Linear utilities and full-rank payoff design can give concavity of the fixed-policy pseudo-likelihood."
            ],
            [
              "包络定理在这里不起作用：不动点处必须显式对 $\\hat\\theta(p)$ 求导，因为 $\\hat\\theta$ 随 $p$ 变化，这一项正是效率损失的来源，省略它会得到错误的一阶条件。",
              "The Envelope Theorem plays no role here: at the fixed point one must differentiate $\\hat{\\theta}(p)$ explicitly, since $\\hat{\\theta}$ moves with $p$ and that term is the source of the efficiency loss; dropping it gives wrong first-order conditions.",
              false,
              "即使 $p$ 固定，$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ 仍随 $\\theta$ 变化。AM 条件下最优政策处 $D_p\\Psi=0$，使不动点伪分数与完整似然分数一致。仅一点值相等不能保证导数相等或全局 MLE。线性支付与满秩设计可给固定政策伪似然凹性。",
              "$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ varies with $\\theta$ even when $p$ is fixed. At the optimal policy $D_p\\Psi=0$ under the AM conditions, so the fixed-point pseudo-score matches the full likelihood score. Equality at one point alone does not establish equality of derivatives or a global MLE. Linear utilities and full-rank payoff design can give concavity of the fixed-policy pseudo-likelihood."
            ],
            [
              "伪似然的一阶条件与 MLE 一阶条件一致对所有 $p$ 都成立，不需要不动点条件；因此 NPL 只需迭代一轮就等价于极大似然。",
              "The pseudo-likelihood first-order conditions coincide with the MLE conditions for every $p$, with no fixed-point requirement; hence one NPL round is already equivalent to maximum likelihood.",
              false,
              "即使 $p$ 固定，$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ 仍随 $\\theta$ 变化。AM 条件下最优政策处 $D_p\\Psi=0$，使不动点伪分数与完整似然分数一致。仅一点值相等不能保证导数相等或全局 MLE。线性支付与满秩设计可给固定政策伪似然凹性。",
              "$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ varies with $\\theta$ even when $p$ is fixed. At the optimal policy $D_p\\Psi=0$ under the AM conditions, so the fixed-point pseudo-score matches the full likelihood score. Equality at one point alone does not establish equality of derivatives or a global MLE. Linear utilities and full-rank payoff design can give concavity of the fixed-policy pseudo-likelihood."
            ],
            [
              "唯一性对任意支付函数都成立，因为多项 logit 伪似然总是严格凹的。",
              "Uniqueness holds for any payoff function, because a multinomial logit pseudo-likelihood is always strictly concave.",
              false,
              "即使 $p$ 固定，$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ 仍随 $\\theta$ 变化。AM 条件下最优政策处 $D_p\\Psi=0$，使不动点伪分数与完整似然分数一致。仅一点值相等不能保证导数相等或全局 MLE。线性支付与满秩设计可给固定政策伪似然凹性。",
              "$V^p(\\theta)=(I-\\beta P^p)^{-1}u^p(\\theta)$ varies with $\\theta$ even when $p$ is fixed. At the optimal policy $D_p\\Psi=0$ under the AM conditions, so the fixed-point pseudo-score matches the full likelihood score. Equality at one point alone does not establish equality of derivatives or a global MLE. Linear utilities and full-rank payoff design can give concavity of the fixed-policy pseudo-likelihood."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**$K=1$ 的 CCP 估计量的一致性。** 设第一阶段估计量 $\\hat p^{(0)}$ 满足 $\\hat p^{(0)}(a\\mid x)\\xrightarrow{p}p_0(a\\mid x)$（$n\\to\\infty$），其中 $p_0$ 是 $\\theta_0$ 下真实的条件选择概率。设 $\\hat\\theta^{(1)}$ 是在 $\\hat p^{(0)}$ 处做一轮政策评估得到的伪 MLE。给出 $\\hat\\theta^{(1)}\\xrightarrow{p}\\theta_0$ 的梗概证明。你的论证要指出：(a) $\\hat\\theta^{(1)}$ 在极限中瞄准的总体目标函数；(b) 在识别下为什么该总体目标在 $\\theta_0$ 处唯一最大；(c) 第一阶段 $\\hat p^{(0)}$ 的一致性用在哪里。若模型设定错误，论证在哪里断裂？",
            "en": "**Consistency of the $K=1$ CCP estimator.** Let $\\hat{p}^{(0)}$ be a first-stage estimator satisfying $\\hat{p}^{(0)}(a\\mid x)\\xrightarrow{p}p_0(a\\mid x)$ as $n\\to\\infty$, where $p_0$ is the true conditional choice probability under $\\theta_0$. Let $\\hat{\\theta}^{(1)}$ be the pseudo-MLE from one round of policy evaluation at $\\hat{p}^{(0)}$. Provide a sketch proof that $\\hat{\\theta}^{(1)}\\xrightarrow{p}\\theta_0$. Your argument should identify (a) the population objective that $\\hat{\\theta}^{(1)}$ targets in the limit, (b) why that population objective is uniquely maximized at $\\theta_0$ under identification, and (c) how the consistency of $\\hat{p}^{(0)}$ is used. Where does the argument break down if the model is misspecified?"
          },
          [
            [
              "准则统一收敛及唯一识别总体最大点给出一致性。",
              "Uniform criterion convergence and a uniquely identified population maximizer yield consistency.",
              true,
              "极限伪准则在每个候选使用 $V^{p_0}(\\theta)$，并非处处固定 $V^*(\\theta_0)$。$\\theta_0$ 时包含观测 $p_0$；识别、支持及统一大数律支持极值估计论证。误设时针对伪真值，不会因此自动使数值算法无效。",
              "The limiting pseudo-objective uses $V^{p_0}(\\theta)$ at every candidate, not $V^*(\\theta_0)$ held fixed everywhere. It nests observed $p_0$ at $\\theta_0$; identification, support and uniform laws let an extremum argument apply. Misspecification targets a pseudo-true value and does not make the numeric algorithm invalid by itself."
            ],
            [
              "一致性需要 $\\hat p^{(0)}$ 是参数化且 $\\sqrt n$ 相合的第一步；仅有相合性不够，因为第二步的极限目标函数会随第一步的收敛速度改变。",
              "Consistency requires $\\hat{p}^{(0)}$ to be a parametric, $\\sqrt n$-consistent first stage; mere consistency is not enough, because the second-stage limit objective changes with the convergence rate of the first stage.",
              false,
              "极限伪准则在每个候选使用 $V^{p_0}(\\theta)$，并非处处固定 $V^*(\\theta_0)$。$\\theta_0$ 时包含观测 $p_0$；识别、支持及统一大数律支持极值估计论证。误设时针对伪真值，不会因此自动使数值算法无效。",
              "The limiting pseudo-objective uses $V^{p_0}(\\theta)$ at every candidate, not $V^*(\\theta_0)$ held fixed everywhere. It nests observed $p_0$ at $\\theta_0$; identification, support and uniform laws let an extremum argument apply. Misspecification targets a pseudo-true value and does not make the numeric algorithm invalid by itself."
            ],
            [
              "总体目标就是真实似然 $\\mathbb E[\\log p(a\\mid x;\\theta)]$，它总在 $\\theta_0$ 处最大，所以识别假设是多余的。",
              "The population objective is just the true likelihood $\\mathbb E[\\log p(a\\mid x;\\theta)]$, which is always maximized at $\\theta_0$, so the identification assumption is redundant.",
              false,
              "极限伪准则在每个候选使用 $V^{p_0}(\\theta)$，并非处处固定 $V^*(\\theta_0)$。$\\theta_0$ 时包含观测 $p_0$；识别、支持及统一大数律支持极值估计论证。误设时针对伪真值，不会因此自动使数值算法无效。",
              "The limiting pseudo-objective uses $V^{p_0}(\\theta)$ at every candidate, not $V^*(\\theta_0)$ held fixed everywhere. It nests observed $p_0$ at $\\theta_0$; identification, support and uniform laws let an extremum argument apply. Misspecification targets a pseudo-true value and does not make the numeric algorithm invalid by itself."
            ],
            [
              "设定错误时论证完全不受影响：$\\hat p^{(0)}$ 仍相合于某个极限，极值估计量一致性定理照常给出一个极限最大点，因此估计量仍然相合。",
              "Under misspecification the argument is unaffected: $\\hat{p}^{(0)}$ still converges to some limit, the extremum-estimator consistency theorem still delivers a limit maximizer, and the estimator is still consistent.",
              false,
              "极限伪准则在每个候选使用 $V^{p_0}(\\theta)$，并非处处固定 $V^*(\\theta_0)$。$\\theta_0$ 时包含观测 $p_0$；识别、支持及统一大数律支持极值估计论证。误设时针对伪真值，不会因此自动使数值算法无效。",
              "The limiting pseudo-objective uses $V^{p_0}(\\theta)$ at every candidate, not $V^*(\\theta_0)$ held fixed everywhere. It nests observed $p_0$ at $\\theta_0$; identification, support and uniform laws let an extremum argument apply. Misspecification targets a pseudo-true value and does not make the numeric algorithm invalid by itself."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Implement NPL on the processed Rust extract with $\\beta=0.9999$. Compare a saturated state-dummy first stage with the documented polynomial-logit pooling rule. Explain their support and separation limits and evaluate the policy value at every candidate parameter.",
            "zh": "在处理后的 Rust 样本上固定 $\\beta=0.9999$，实现 NPL。比较饱和状态虚拟变量与已记录的多项式 logit 汇集规则，解释支持及完全分离限制，并在每个候选参数下计算策略价值。"
          },
          [
            [
              "饱和虚拟变量 logit 不提供平滑。候选支付、熵与策略价值必须在参数优化内部计算。",
              "A saturated dummy logit does not smooth. Candidate payoffs, entropy and policy values must be evaluated inside parameter optimization.",
              true,
              "内点饱和 logit 的格点预测等于样本频率，全零或全一格点会完全分离，未访问格点没有已识别系数。需明确汇集或正则规则。固定 $p$ 后，每个 $\\theta$ 都要解 $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ 并形成 $\\Psi(p,\\theta)$。最大化后更新 $p$，与改变 $\\theta$ 却固定 $V$ 是不同算法。应同时报告相邻更新差及最终策略映射残差。",
              "Interior saturated-logit cell predictions equal observed frequencies; all-zero or all-one cells have separation, and unvisited cells have no identified coefficient. Pooling or regularization must be specified. At fixed $p$, solve $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ for each $\\theta$ and form $\\Psi(p,\\theta)$. Updating $p$ after maximization differs from holding $V$ fixed while $\\theta$ changes. Report both successive changes and the final policy-map residual."
            ],
            [
              "因为 NPL 要迭代到 MLE，必须在每一轮内部用值迭代把最优贝尔曼不动点解到收敛，否则政策评估给出的 $V^{(k)}$ 不是最优价值函数，伪似然就没有意义。",
              "Since NPL iterates toward the MLE, each round must solve the optimal Bellman fixed point to convergence by value iteration; otherwise the policy value $V^{(k)}$ is not the optimal value function and the pseudo-likelihood is meaningless.",
              false,
              "内点饱和 logit 的格点预测等于样本频率，全零或全一格点会完全分离，未访问格点没有已识别系数。需明确汇集或正则规则。固定 $p$ 后，每个 $\\theta$ 都要解 $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ 并形成 $\\Psi(p,\\theta)$。最大化后更新 $p$，与改变 $\\theta$ 却固定 $V$ 是不同算法。应同时报告相邻更新差及最终策略映射残差。",
              "Interior saturated-logit cell predictions equal observed frequencies; all-zero or all-one cells have separation, and unvisited cells have no identified coefficient. Pooling or regularization must be specified. At fixed $p$, solve $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ for each $\\theta$ and form $\\Psi(p,\\theta)$. Updating $p$ after maximization differs from holding $V$ fixed while $\\theta$ changes. Report both successive changes and the final policy-map residual."
            ],
            [
              "初始 $\\hat p^{(0)}$ 必须满足 $\\hat p^{(0)}=\\tilde p(\\cdot;\\hat\\theta^{(0)})$，否则第一步伪似然的一阶条件不成立，因此用状态虚拟变量上的 logit 初始化是无效的。",
              "The initial $\\hat{p}^{(0)}$ must satisfy $\\hat{p}^{(0)}=\\tilde{p}(\\cdot;\\hat{\\theta}^{(0)})$; otherwise the first pseudo-likelihood first-order conditions fail, so initializing with a logit on state dummies is invalid.",
              false,
              "内点饱和 logit 的格点预测等于样本频率，全零或全一格点会完全分离，未访问格点没有已识别系数。需明确汇集或正则规则。固定 $p$ 后，每个 $\\theta$ 都要解 $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ 并形成 $\\Psi(p,\\theta)$。最大化后更新 $p$，与改变 $\\theta$ 却固定 $V$ 是不同算法。应同时报告相邻更新差及最终策略映射残差。",
              "Interior saturated-logit cell predictions equal observed frequencies; all-zero or all-one cells have separation, and unvisited cells have no identified coefficient. Pooling or regularization must be specified. At fixed $p$, solve $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ for each $\\theta$ and form $\\Psi(p,\\theta)$. Updating $p$ after maximization differs from holding $V$ fixed while $\\theta$ changes. Report both successive changes and the final policy-map residual."
            ],
            [
              "$\\beta=0.9999$ 太接近 1，$I-\\beta P^{(k-1)}$ 接近奇异，所以必须把 $\\beta$ 与 $(RC,\\theta_c)$ 一起估计才能实现 NPL。",
              "$\\beta=0.9999$ is too close to one, so $I-\\beta P^{(k-1)}$ is nearly singular; NPL therefore requires estimating $\\beta$ jointly with $(RC,\\theta_c)$.",
              false,
              "内点饱和 logit 的格点预测等于样本频率，全零或全一格点会完全分离，未访问格点没有已识别系数。需明确汇集或正则规则。固定 $p$ 后，每个 $\\theta$ 都要解 $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ 并形成 $\\Psi(p,\\theta)$。最大化后更新 $p$，与改变 $\\theta$ 却固定 $V$ 是不同算法。应同时报告相邻更新差及最终策略映射残差。",
              "Interior saturated-logit cell predictions equal observed frequencies; all-zero or all-one cells have separation, and unvisited cells have no identified coefficient. Pooling or regularization must be specified. At fixed $p$, solve $(I-\\beta P^p)V^p(\\theta)=u^p(\\theta)+\\gamma_E-\\sum p\\log p$ for each $\\theta$ and form $\\Psi(p,\\theta)$. Updating $p$ after maximization differs from holding $V$ fixed while $\\theta$ changes. Report both successive changes and the final policy-map residual."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "（承上题）报告 $\\hat\\theta^{(k)}=(\\widehat{RC}^{(k)},\\hat\\theta_c^{(k)})$，$k = 1, 2, 3, 4, 5$。",
            "en": "(Continuing the previous item) Report $\\hat{\\theta}^{(k)}=(\\widehat{RC}^{(k)},\\hat{\\theta}_c^{(k)})$ for $k = 1, 2, 3, 4, 5$."
          },
          [
            [
              "使用匹配标准实现计算并报告路径、残差与不确定性。",
              "Compute and report the path from the matched canonical implementation, with residuals and uncertainty.",
              true,
              "每次迭代应保存参数估计、候选对数似然、政策残差及优化器状态，并固定样本与转移核。应报告真实运行序列，不能复制缺少生成记录的旧表。固定有限 K 的渐近等价不保证有限样本估计完全相同，也不保证任意初值收敛。",
              "At each iteration save the parameter estimate, candidate log-likelihood, policy residual and optimizer status under one fixed sample and transition kernel. Report the actual sequence, not the older unsupported table. A fixed finite-K asymptotic equivalence result does not guarantee identical finite-sample estimates or convergence from arbitrary starts."
            ],
            [
              "$k=1$ 没有定义：第 1 轮政策评估需要 $\\hat\\theta^{(0)}$，而初始化只给了 $\\hat p^{(0)}$，所以 NPL 必须从 $k=2$ 才开始报告。",
              "$k=1$ is undefined: the first policy evaluation needs $\\hat{\\theta}^{(0)}$ but the initialization supplies only $\\hat{p}^{(0)}$, so NPL reporting must start at $k=2$.",
              false,
              "每次迭代应保存参数估计、候选对数似然、政策残差及优化器状态，并固定样本与转移核。应报告真实运行序列，不能复制缺少生成记录的旧表。固定有限 K 的渐近等价不保证有限样本估计完全相同，也不保证任意初值收敛。",
              "At each iteration save the parameter estimate, candidate log-likelihood, policy residual and optimizer status under one fixed sample and transition kernel. Report the actual sequence, not the older unsupported table. A fixed finite-K asymptotic equivalence result does not guarantee identical finite-sample estimates or convergence from arbitrary starts."
            ],
            [
              "$\\hat\\theta^{(k)}$ 不收敛：$\\beta=0.9999$ 使 $(I-\\beta P)^{-1}$ 把价值放大约 $\\frac{1}{1-\\beta}=10^{4}$ 倍，序列会随 $k$ 发散。",
              "$\\hat{\\theta}^{(k)}$ does not converge: $\\beta=0.9999$ makes $(I-\\beta P)^{-1}$ amplify values by about $\\frac{1}{1-\\beta}=10^{4}$, so the sequence diverges with $k$.",
              false,
              "每次迭代应保存参数估计、候选对数似然、政策残差及优化器状态，并固定样本与转移核。应报告真实运行序列，不能复制缺少生成记录的旧表。固定有限 K 的渐近等价不保证有限样本估计完全相同，也不保证任意初值收敛。",
              "At each iteration save the parameter estimate, candidate log-likelihood, policy residual and optimizer status under one fixed sample and transition kernel. Report the actual sequence, not the older unsupported table. A fixed finite-K asymptotic equivalence result does not guarantee identical finite-sample estimates or convergence from arbitrary starts."
            ],
            [
              "收敛后的 NPL 估计必然与 $k=1$ 的两步估计完全相同，因为更新步只改变 CCP 而不改变 $\\theta$ 的目标函数，所以五轮报告的是同一个数。",
              "The converged NPL estimate must equal the $k=1$ two-step estimate exactly, because the update step only changes the CCPs and not the objective in $\\theta$; all five rounds therefore report the same number.",
              false,
              "每次迭代应保存参数估计、候选对数似然、政策残差及优化器状态，并固定样本与转移核。应报告真实运行序列，不能复制缺少生成记录的旧表。固定有限 K 的渐近等价不保证有限样本估计完全相同，也不保证任意初值收敛。",
              "At each iteration save the parameter estimate, candidate log-likelihood, policy residual and optimizer status under one fixed sample and transition kernel. Report the actual sequence, not the older unsupported table. A fixed finite-K asymptotic equivalence result does not guarantee identical finite-sample estimates or convergence from arbitrary starts."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Plot the successive policy differences and the final policy-map residual across NPL iterations. Assess whether this run supports geometric convergence; do not assume a global convergence rate.",
            "zh": "绘制 NPL 迭代的相邻政策差与最终政策映射残差。判断本次运行是否支持几何收敛，不预设全局收敛速率。"
          },
          [
            [
              "使用匹配标准实现计算并报告路径、残差与不确定性。",
              "Compute and report the path from the matched canonical implementation, with residuals and uncertainty.",
              true,
              "应同时画 $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ 与 $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$。阻尼下小步长仍可伴随较大不动点残差。半对数图直线段只说明本次运行，不能证明全局定理。还应比较指定初值并记录失败；单主体零 Jacobian 是总体的局部性质。",
              "Plot both $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ and $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$. A small step under damping can coexist with a large fixed-point residual. A straight semilog segment is evidence about this run, not a global theorem. Repeat specified starts and report failures; the single-agent zero-Jacobian result is a local population property."
            ],
            [
              "残差必然单调递减到零，否则说明代码有错，因为 $\\Lambda$ 在概率单纯形这个紧凸集上是整体压缩映射。",
              "The residual must decrease monotonically to zero or the code is wrong, since $\\Lambda$ is a global contraction on the compact convex probability simplex.",
              false,
              "应同时画 $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ 与 $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$。阻尼下小步长仍可伴随较大不动点残差。半对数图直线段只说明本次运行，不能证明全局定理。还应比较指定初值并记录失败；单主体零 Jacobian 是总体的局部性质。",
              "Plot both $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ and $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$. A small step under damping can coexist with a large fixed-point residual. A straight semilog segment is evidence about this run, not a global theorem. Repeat specified starts and report failures; the single-agent zero-Jacobian result is a local population property."
            ],
            [
              "用 $\\infty$-范数画图没有意义：只有欧氏范数能显示收敛，因为 $P^{\\sigma}$ 是随机矩阵、其 $\\infty$-范数恒为 1。",
              "Plotting the $\\infty$-norm is meaningless: only the Euclidean norm can display convergence, because $P^{\\sigma}$ is stochastic and its $\\infty$-norm is always one.",
              false,
              "应同时画 $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ 与 $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$。阻尼下小步长仍可伴随较大不动点残差。半对数图直线段只说明本次运行，不能证明全局定理。还应比较指定初值并记录失败；单主体零 Jacobian 是总体的局部性质。",
              "Plot both $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ and $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$. A small step under damping can coexist with a large fixed-point residual. A straight semilog segment is evidence about this run, not a global theorem. Repeat specified starts and report failures; the single-agent zero-Jacobian result is a local population property."
            ],
            [
              "几何收敛要求 $\\rho=0$，即雅可比 $\\frac{\\partial\\Lambda}{\\partial p}$ 是幂零的，所以图上应看到残差在某一步之后精确变成 0。",
              "Geometric convergence requires $\\rho=0$, i.e. a nilpotent Jacobian $\\frac{\\partial\\Lambda}{\\partial p}$, so the plot should show the residual becoming exactly zero after some step.",
              false,
              "应同时画 $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ 与 $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$。阻尼下小步长仍可伴随较大不动点残差。半对数图直线段只说明本次运行，不能证明全局定理。还应比较指定初值并记录失败；单主体零 Jacobian 是总体的局部性质。",
              "Plot both $\\lVert p^{(k)}-p^{(k-1)}\\rVert_\\infty$ and $\\lVert\\Psi(p^{(k)},\\theta^{(k)})-p^{(k)}\\rVert_\\infty$. A small step under damping can coexist with a large fixed-point residual. A straight semilog segment is evidence about this run, not a global theorem. Repeat specified starts and report failures; the single-agent zero-Jacobian result is a local population property."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "（承上题）把收敛的 NPL 估计与本节实证例在本抽取上计算的 NFXP 基准比较。差异是否在一个标准误之内？",
            "en": "(Continuing the previous item) Compare the converged NPL estimates to the NFXP benchmark computed on this extract. Are the differences within one standard error?"
          },
          [
            [
              "使用匹配标准实现计算并报告路径、残差与不确定性。",
              "Compute and report the path from the matched canonical implementation, with residuals and uncertainty.",
              true,
              "两方法需使用相同观测、动作时序、五点里程核、归一化冲击尺度及 0.001 运行成本约定，并比较准则与残差。一标准误内的比较需要估计差的协方差，包含共同样本依赖，不能只比较各自的边际标准误。旧表没有当前运行证据。",
              "Use the same observations, action timing, five-point mileage kernel, normalized shock scale and 0.001 running-cost convention for both methods. Compare objective values and residuals as well as estimates. A one-standard-error comparison requires the covariance of the difference, including shared-sample dependence; separate marginal standard errors alone are insufficient."
            ],
            [
              "不是：差异超过一个标准误，因为第一步 CCP 的抽样误差是 $O(1)$ 的，第二步估计有非消失偏差。",
              "No: the differences exceed one standard error, because first-stage CCP sampling error is $O(1)$ and the second-stage estimator has a non-vanishing bias.",
              false,
              "两方法需使用相同观测、动作时序、五点里程核、归一化冲击尺度及 0.001 运行成本约定，并比较准则与残差。一标准误内的比较需要估计差的协方差，包含共同样本依赖，不能只比较各自的边际标准误。旧表没有当前运行证据。",
              "Use the same observations, action timing, five-point mileage kernel, normalized shock scale and 0.001 running-cost convention for both methods. Compare objective values and residuals as well as estimates. A one-standard-error comparison requires the covariance of the difference, including shared-sample dependence; separate marginal standard errors alone are insufficient."
            ],
            [
              "不能比较：NPL/CCP 与 NFXP 是两个不同的估计量，其标准误定义不同，因此“一个标准误之内”这个判断没有意义。",
              "They cannot be compared: NPL/CCP and NFXP are different estimators with differently defined standard errors, so the “within one standard error” comparison is meaningless.",
              false,
              "两方法需使用相同观测、动作时序、五点里程核、归一化冲击尺度及 0.001 运行成本约定，并比较准则与残差。一标准误内的比较需要估计差的协方差，包含共同样本依赖，不能只比较各自的边际标准误。旧表没有当前运行证据。",
              "Use the same observations, action timing, five-point mileage kernel, normalized shock scale and 0.001 running-cost convention for both methods. Compare objective values and residuals as well as estimates. A one-standard-error comparison requires the covariance of the difference, including shared-sample dependence; separate marginal standard errors alone are insufficient."
            ],
            [
              "差异应恰好等于效率损失：两法点估计的差就是标准误之差，所以两个点估计必然不同。",
              "The difference should equal the efficiency loss exactly: the gap in point estimates is the gap in standard errors, so the two point estimates must differ.",
              false,
              "两方法需使用相同观测、动作时序、五点里程核、归一化冲击尺度及 0.001 运行成本约定，并比较准则与残差。一标准误内的比较需要估计差的协方差，包含共同样本依赖，不能只比较各自的边际标准误。旧表没有当前运行证据。",
              "Use the same observations, action timing, five-point mileage kernel, normalized shock scale and 0.001 running-cost convention for both methods. Compare objective values and residuals as well as estimates. A one-standard-error comparison requires the covariance of the difference, including shared-sample dependence; separate marginal standard errors alone are insufficient."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "（承上题）如果用 $\\hat p^{(0)}(a\\mid x)=0.5$ 对所有 $x$ 初始化，收敛所需迭代次数会怎样变化？这说明 NPL 对初始化的敏感性如何？",
            "en": "(Continuing the previous item) How does the number of iterations to convergence change if you initialize with $\\hat{p}^{(0)}(a\\mid x)=0.5$ for all $x$? What does this tell you about the sensitivity of NPL to initialization?"
          },
          [
            [
              "使用匹配标准实现计算并报告路径、残差与不确定性。",
              "Compute and report the path from the matched canonical implementation, with residuals and uncertainty.",
              true,
              "用所有动作概率 .5 初始化，保持优化设置一致，记录真实迭代数、最终准则与政策残差，再与经验 CCP 初值比较。迭代增减取决于实现和样本；得到接近估计不证明唯一全局极值，也不能保证每个初值都收敛，需记录失败和容差。",
              "Initialize all action probabilities at .5, retain the same optimization settings, and record actual iterations, final objective and policy residual. Compare against the empirical-CCP initialization. More or fewer iterations is implementation- and sample-dependent; reaching similar estimates does not certify a unique global maximum or convergence for every start."
            ],
            [
              "算法会失败：0.5 的均匀政策不满足 Hotz–Miller 反演，$\\hat p^{(0)}$ 必须取在 0 或 1 的边界上算法才有定义。",
              "The algorithm fails: a uniform 0.5 policy does not satisfy the Hotz–Miller inversion, and $\\hat{p}^{(0)}$ must lie on the boundary 0 or 1 for the algorithm to be defined.",
              false,
              "用所有动作概率 .5 初始化，保持优化设置一致，记录真实迭代数、最终准则与政策残差，再与经验 CCP 初值比较。迭代增减取决于实现和样本；得到接近估计不证明唯一全局极值，也不能保证每个初值都收敛，需记录失败和容差。",
              "Initialize all action probabilities at .5, retain the same optimization settings, and record actual iterations, final objective and policy residual. Compare against the empirical-CCP initialization. More or fewer iterations is implementation- and sample-dependent; reaching similar estimates does not certify a unique global maximum or convergence for every start."
            ],
            [
              "迭代次数与初始化无关，因为 NPL 是压缩映射、压缩模数为 $\\beta$，任何初始点的收敛速率都由 $\\beta$ 决定。",
              "The iteration count is independent of the initialization because NPL is a contraction with modulus $\\beta$, so every starting point converges at a rate set by $\\beta$.",
              false,
              "用所有动作概率 .5 初始化，保持优化设置一致，记录真实迭代数、最终准则与政策残差，再与经验 CCP 初值比较。迭代增减取决于实现和样本；得到接近估计不证明唯一全局极值，也不能保证每个初值都收敛，需记录失败和容差。",
              "Initialize all action probabilities at .5, retain the same optimization settings, and record actual iterations, final objective and policy residual. Compare against the empirical-CCP initialization. More or fewer iterations is implementation- and sample-dependent; reaching similar estimates does not certify a unique global maximum or convergence for every start."
            ],
            [
              "从 0.5 出发会收敛到一个“换一半公交”的伪不动点，因为 $p\\equiv0.5$ 是 $\\Lambda$ 的不动点。",
              "Starting at 0.5 converges to a spurious “replace half the buses” fixed point, because $p\\equiv0.5$ is a fixed point of $\\Lambda$.",
              false,
              "用所有动作概率 .5 初始化，保持优化设置一致，记录真实迭代数、最终准则与政策残差，再与经验 CCP 初值比较。迭代增减取决于实现和样本；得到接近估计不证明唯一全局极值，也不能保证每个初值都收敛，需记录失败和容差。",
              "Initialize all action probabilities at .5, retain the same optimization settings, and record actual iterations, final objective and policy residual. Compare against the empirical-CCP initialization. More or fewer iterations is implementation- and sample-dependent; reaching similar estimates does not certify a unique global maximum or convergence for every start."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "For a differentiable, single-valued NPL map, distinguish local attraction, instability and the inconclusive unit-root case using the Jacobian spectral radius. How does the AM single-agent population zero-Jacobian result limit generic convergence claims?",
            "zh": "对可微且单值的 NPL 映射，用 Jacobian 谱半径区分局部吸引、不稳定和单位根下无法判定的情形。AM 单人总体零 Jacobian 结果怎样限制泛化收敛判断？"
          },
          [
            [
              "$\\rho<1$ 给局部吸引，$\\rho>1$ 给不稳定，$\\rho=1$ 需要高阶分析。",
              "$\\rho<1$ gives local attraction; $\\rho>1$ gives instability; $\\rho=1$ needs higher-order analysis.",
              true,
              "连续可微映射在不动点的谱半径小于一时，可在某个等价范数下局部收缩。单位圆外特征值意味着不稳定；稳定流形上的特殊初值仍可能收敛，但不使该点一般地吸引。谱半径等于一不能直接判断。在 AM 单人总体正则条件下，最优点的策略改进导数为零，$\\beta$ 接近一并不会自动破坏这种抵消。样本映射、误设、弱识别及博弈都需另外检查。",
              "With continuous derivatives and a fixed point, $\\rho<1$ gives a contraction in a suitable equivalent norm locally. An eigenvalue outside the unit circle makes the point unstable; special starting paths on a stable manifold do not make it generally attracting. $\\rho=1$ is inconclusive. Under AM single-agent population regularity, the policy-improvement derivative vanishes at the optimum; $\\beta$ near one alone does not overturn that cancellation. Sample maps, misspecification, weak identification or games require separate diagnostics."
            ],
            [
              "NPL 不可能不收敛：$\\Lambda$ 把紧凸的概率单纯形映入自身，Brouwer 不动点定理保证迭代收敛到不动点。",
              "NPL cannot fail to converge: $\\Lambda$ maps the compact convex probability simplex into itself, so Brouwer guarantees that the iteration converges to a fixed point.",
              false,
              "连续可微映射在不动点的谱半径小于一时，可在某个等价范数下局部收缩。单位圆外特征值意味着不稳定；稳定流形上的特殊初值仍可能收敛，但不使该点一般地吸引。谱半径等于一不能直接判断。在 AM 单人总体正则条件下，最优点的策略改进导数为零，$\\beta$ 接近一并不会自动破坏这种抵消。样本映射、误设、弱识别及博弈都需另外检查。",
              "With continuous derivatives and a fixed point, $\\rho<1$ gives a contraction in a suitable equivalent norm locally. An eigenvalue outside the unit circle makes the point unstable; special starting paths on a stable manifold do not make it generally attracting. $\\rho=1$ is inconclusive. Under AM single-agent population regularity, the policy-improvement derivative vanishes at the optimum; $\\beta$ near one alone does not overturn that cancellation. Sample maps, misspecification, weak identification or games require separate diagnostics."
            ],
            [
              "NPL 是全局压缩、压缩模数为 $\\beta<1$，所以只要 $\\beta<1$ 就必然收敛，与参数值和第一步质量无关。",
              "NPL is a global contraction with modulus $\\beta<1$, so it always converges whenever $\\beta<1$, independently of parameter values or first-stage quality.",
              false,
              "连续可微映射在不动点的谱半径小于一时，可在某个等价范数下局部收缩。单位圆外特征值意味着不稳定；稳定流形上的特殊初值仍可能收敛，但不使该点一般地吸引。谱半径等于一不能直接判断。在 AM 单人总体正则条件下，最优点的策略改进导数为零，$\\beta$ 接近一并不会自动破坏这种抵消。样本映射、误设、弱识别及博弈都需另外检查。",
              "With continuous derivatives and a fixed point, $\\rho<1$ gives a contraction in a suitable equivalent norm locally. An eigenvalue outside the unit circle makes the point unstable; special starting paths on a stable manifold do not make it generally attracting. $\\rho=1$ is inconclusive. Under AM single-agent population regularity, the policy-improvement derivative vanishes at the optimum; $\\beta$ near one alone does not overturn that cancellation. Sample maps, misspecification, weak identification or games require separate diagnostics."
            ],
            [
              "只有 $\\beta>1$ 时才可能不收敛；本章模型 $\\beta\\in(0,1)$，所以 NPL 在任何数据上都必然收敛。",
              "Divergence requires $\\beta>1$; since the chapter assumes $\\beta\\in(0,1)$, NPL must converge on any dataset.",
              false,
              "连续可微映射在不动点的谱半径小于一时，可在某个等价范数下局部收缩。单位圆外特征值意味着不稳定；稳定流形上的特殊初值仍可能收敛，但不使该点一般地吸引。谱半径等于一不能直接判断。在 AM 单人总体正则条件下，最优点的策略改进导数为零，$\\beta$ 接近一并不会自动破坏这种抵消。样本映射、误设、弱识别及博弈都需另外检查。",
              "With continuous derivatives and a fixed point, $\\rho<1$ gives a contraction in a suitable equivalent norm locally. An eigenvalue outside the unit circle makes the point unstable; special starting paths on a stable manifold do not make it generally attracting. $\\rho=1$ is inconclusive. Under AM single-agent population regularity, the policy-improvement derivative vanishes at the optimum; $\\beta$ near one alone does not overturn that cancellation. Sample maps, misspecification, weak identification or games require separate diagnostics."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "For a two-state binary-action model with specified payoffs, transitions and sample, derive $\\Lambda(p)=\\Psi(p,\\widehat\\theta(p))$ and its total Jacobian, including the entropy reward and the candidate-value parameter derivative. Can a spectral-radius threshold be determined from $\\beta$ alone?",
            "zh": "在支付、转移及样本明确的两状态二元动作模型中，推导 $\\Lambda(p)=\\Psi(p,\\widehat\\theta(p))$ 的总 Jacobian，包含熵奖励及候选价值对参数的导数。能否只用 $\\beta$ 判定谱半径门槛？"
          },
          [
            [
              "$D_p\\Lambda=\\Psi_p+\\Psi_\\theta D_p\\widehat\\theta$；正则内点最优下 $D_p\\widehat\\theta=-\\ell_{\\theta\\theta}^{-1}\\ell_{\\theta p}$。",
              "$D_p\\Lambda=\\Psi_p+\\Psi_\\theta D_p\\widehat\\theta$; under a regular interior optimum $D_p\\widehat\\theta=-\\ell_{\\theta\\theta}^{-1}\\ell_{\\theta p}$.",
              true,
              "定义包含熵的奖励 $r^p(\\theta)$、转移 $P^p$ 和 $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$。微分策略评价得 $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$，其中 $dr$ 包含熵及参数变化。已知 $\\theta$ 时，二元 logit 将支付加继续价值之差映射为 $\\Psi$。估计 $\\theta$ 时，$\\Psi$ 的参数导数包含 $V^p_\\theta$。极值映射的导数要求 $\\ell_{\\theta\\theta}$ 非奇异。没有支付、转移和目标函数就没有数值门槛，也不能忽略总体最优策略处的导数抵消。",
              "Define the entropy-inclusive reward $r^p(\\theta)$, $P^p$ and $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$. Differentiating policy evaluation gives $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$, where $dr$ includes entropy and parameter changes. For known $\\theta$, a binary logit maps the payoff-plus-continuation difference into $\\Psi$. With estimated $\\theta$, its $\\theta$ derivative includes $V^p_\\theta$. The argmax derivative requires nonsingular $\\ell_{\\theta\\theta}$. No numerical threshold follows without payoffs, transitions and objective. The population optimal-policy cancellation must not be discarded."
            ],
            [
              "$\\Lambda$ 的雅可比就是 $\\beta P^{\\sigma}$，因此谱半径大于 1 当且仅当 $\\beta>1$；在两状态模型里 $\\rho=\\beta<1$，永远不会超过 1。",
              "The Jacobian of $\\Lambda$ is just $\\beta P^{\\sigma}$, so the spectral radius exceeds one if and only if $\\beta>1$; in the two-state model $\\rho=\\beta<1$, so it never does.",
              false,
              "定义包含熵的奖励 $r^p(\\theta)$、转移 $P^p$ 和 $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$。微分策略评价得 $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$，其中 $dr$ 包含熵及参数变化。已知 $\\theta$ 时，二元 logit 将支付加继续价值之差映射为 $\\Psi$。估计 $\\theta$ 时，$\\Psi$ 的参数导数包含 $V^p_\\theta$。极值映射的导数要求 $\\ell_{\\theta\\theta}$ 非奇异。没有支付、转移和目标函数就没有数值门槛，也不能忽略总体最优策略处的导数抵消。",
              "Define the entropy-inclusive reward $r^p(\\theta)$, $P^p$ and $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$. Differentiating policy evaluation gives $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$, where $dr$ includes entropy and parameter changes. For known $\\theta$, a binary logit maps the payoff-plus-continuation difference into $\\Psi$. With estimated $\\theta$, its $\\theta$ derivative includes $V^p_\\theta$. The argmax derivative requires nonsingular $\\ell_{\\theta\\theta}$. No numerical threshold follows without payoffs, transitions and objective. The population optimal-policy cancellation must not be discarded."
            ],
            [
              "因为 logit 映射的导数满足 $q(1-q)\\le\\frac{1}{4}$，$\\Lambda$ 的雅可比范数总小于 $\\frac{\\beta}{4}<1$，所以谱半径永远小于 1，两状态模型不可能发散。",
              "Because the logit derivative satisfies $q(1-q)\\le\\frac{1}{4}$, the Jacobian of $\\Lambda$ always has norm below $\\frac{\\beta}{4}<1$, so the spectral radius is always below one and the two-state model cannot diverge.",
              false,
              "定义包含熵的奖励 $r^p(\\theta)$、转移 $P^p$ 和 $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$。微分策略评价得 $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$，其中 $dr$ 包含熵及参数变化。已知 $\\theta$ 时，二元 logit 将支付加继续价值之差映射为 $\\Psi$。估计 $\\theta$ 时，$\\Psi$ 的参数导数包含 $V^p_\\theta$。极值映射的导数要求 $\\ell_{\\theta\\theta}$ 非奇异。没有支付、转移和目标函数就没有数值门槛，也不能忽略总体最优策略处的导数抵消。",
              "Define the entropy-inclusive reward $r^p(\\theta)$, $P^p$ and $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$. Differentiating policy evaluation gives $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$, where $dr$ includes entropy and parameter changes. For known $\\theta$, a binary logit maps the payoff-plus-continuation difference into $\\Psi$. With estimated $\\theta$, its $\\theta$ derivative includes $V^p_\\theta$. The argmax derivative requires nonsingular $\\ell_{\\theta\\theta}$. No numerical threshold follows without payoffs, transitions and objective. The population optimal-policy cancellation must not be discarded."
            ],
            [
              "$\\rho>1$ 当且仅当两状态链在政策 $\\sigma=\\hat p$ 下不可约；只要链不可约，$\\Lambda$ 就是压缩映射。",
              "$\\rho>1$ if and only if the two-state chain under $\\sigma=\\hat{p}$ is irreducible; whenever the chain is irreducible, $\\Lambda$ is a contraction.",
              false,
              "定义包含熵的奖励 $r^p(\\theta)$、转移 $P^p$ 和 $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$。微分策略评价得 $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$，其中 $dr$ 包含熵及参数变化。已知 $\\theta$ 时，二元 logit 将支付加继续价值之差映射为 $\\Psi$。估计 $\\theta$ 时，$\\Psi$ 的参数导数包含 $V^p_\\theta$。极值映射的导数要求 $\\ell_{\\theta\\theta}$ 非奇异。没有支付、转移和目标函数就没有数值门槛，也不能忽略总体最优策略处的导数抵消。",
              "Define the entropy-inclusive reward $r^p(\\theta)$, $P^p$ and $V^p(\\theta)=(I-\\beta P^p)^{-1}r^p(\\theta)$. Differentiating policy evaluation gives $(I-\\beta P^p)dV=dr+\\beta(dP^p)V$, where $dr$ includes entropy and parameter changes. For known $\\theta$, a binary logit maps the payoff-plus-continuation difference into $\\Psi$. With estimated $\\theta$, its $\\theta$ derivative includes $V^p_\\theta$. The argmax derivative requires nonsingular $\\ell_{\\theta\\theta}$. No numerical threshold follows without payoffs, transitions and objective. The population optimal-policy cancellation must not be discarded."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Explain when a finite-sample NPL map can have several fixed points. State the hypotheses needed for Brouwer existence and what convergence establishes about a likelihood maximum.",
            "zh": "解释有限样本 NPL 映射为何可能有多个不动点，说明 Brouwer 存在性所需条件，以及收敛对似然最大值究竟证明什么。"
          },
          [
            [
              "正则收敛不动点可对应似然驻点；全局最优及唯一性需要另外证据。",
              "A converged regular fixed point can be a likelihood stationary point; global optimality and uniqueness need separate evidence.",
              true,
              "策略评价与伪似然极值之间的非线性反馈可能产生多个零点。Brouwer 要求非空紧凸集合上的连续、单值、自映射；任意不连续或多值的极值映射不满足该定理。正则单人不动点的得分等价证明驻点，并不证明负曲率或唯一全局最大值。应比较已检查解的真实似然，报告初值、残差及可行曲率。有限次数多初值计算不能认证全局最优。",
              "Nonlinear feedback between policy evaluation and the pseudo-likelihood argmax can produce multiple zeros. Brouwer requires a continuous single-valued self-map of a nonempty compact convex set; an arbitrary discontinuous or multivalued argmax does not satisfy this theorem. Score equivalence at a regular single-agent fixed point establishes stationarity, not negative curvature or a unique global maximum. Compare the true likelihood across checked solutions and report starts, residuals and feasible curvature. Finite multiple starts cannot certify global optimality."
            ],
            [
              "多重不动点不可能出现：$\\Lambda$ 在 $p_0$ 邻域内是压缩映射，而压缩映射的不动点唯一，所以全空间也只有一个不动点。",
              "Multiple fixed points cannot occur: $\\Lambda$ is a contraction in a neighborhood of $p_0$, and a contraction has a unique fixed point, so there is only one on the whole space.",
              false,
              "策略评价与伪似然极值之间的非线性反馈可能产生多个零点。Brouwer 要求非空紧凸集合上的连续、单值、自映射；任意不连续或多值的极值映射不满足该定理。正则单人不动点的得分等价证明驻点，并不证明负曲率或唯一全局最大值。应比较已检查解的真实似然，报告初值、残差及可行曲率。有限次数多初值计算不能认证全局最优。",
              "Nonlinear feedback between policy evaluation and the pseudo-likelihood argmax can produce multiple zeros. Brouwer requires a continuous single-valued self-map of a nonempty compact convex set; an arbitrary discontinuous or multivalued argmax does not satisfy this theorem. Score equivalence at a regular single-agent fixed point establishes stationarity, not negative curvature or a unique global maximum. Compare the true likelihood across checked solutions and report starts, residuals and feasible curvature. Finite multiple starts cannot certify global optimality."
            ],
            [
              "多重不动点说明模型不可识别：$\\theta$ 与 $p$ 之间的映射不是一对一的，因此任何 NPL 不动点都没有结构解释。",
              "Multiple fixed points mean the model is unidentified: the map between $\\theta$ and $p$ is not one-to-one, so no NPL fixed point has a structural interpretation.",
              false,
              "策略评价与伪似然极值之间的非线性反馈可能产生多个零点。Brouwer 要求非空紧凸集合上的连续、单值、自映射；任意不连续或多值的极值映射不满足该定理。正则单人不动点的得分等价证明驻点，并不证明负曲率或唯一全局最大值。应比较已检查解的真实似然，报告初值、残差及可行曲率。有限次数多初值计算不能认证全局最优。",
              "Nonlinear feedback between policy evaluation and the pseudo-likelihood argmax can produce multiple zeros. Brouwer requires a continuous single-valued self-map of a nonempty compact convex set; an arbitrary discontinuous or multivalued argmax does not satisfy this theorem. Score equivalence at a regular single-agent fixed point establishes stationarity, not negative curvature or a unique global maximum. Compare the true likelihood across checked solutions and report starts, residuals and feasible curvature. Finite multiple starts cannot certify global optimality."
            ],
            [
              "所有不动点都是全局 MLE，因为定理说每个不动点都满足 MLE 的一阶条件，而一阶条件刻画 MLE。",
              "Every fixed point is the global MLE, since the theorem says each fixed point satisfies the MLE first-order conditions and the first-order conditions characterize the MLE.",
              false,
              "策略评价与伪似然极值之间的非线性反馈可能产生多个零点。Brouwer 要求非空紧凸集合上的连续、单值、自映射；任意不连续或多值的极值映射不满足该定理。正则单人不动点的得分等价证明驻点，并不证明负曲率或唯一全局最大值。应比较已检查解的真实似然，报告初值、残差及可行曲率。有限次数多初值计算不能认证全局最优。",
              "Nonlinear feedback between policy evaluation and the pseudo-likelihood argmax can produce multiple zeros. Brouwer requires a continuous single-valued self-map of a nonempty compact convex set; an arbitrary discontinuous or multivalued argmax does not satisfy this theorem. Score equivalence at a regular single-agent fixed point establishes stationarity, not negative curvature or a unique global maximum. Compare the true likelihood across checked solutions and report starts, residuals and feasible curvature. Finite multiple starts cannot certify global optimality."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Design several feasible NPL initializations and diagnostic checks. Distinguish a useful consistent first-stage start from a finite-sample convergence guarantee, and local optimality from global optimality.",
            "zh": "设计多个可行 NPL 初值及诊断，区分有用的一致首阶段初值与有限样本收敛保证，并区分局部及全局最优。"
          },
          [
            [
              "使用明确汇集规则、内点扰动及匹配的 NFXP 检查，检验正确策略残差与真实似然。",
              "Use documented pooling, interior perturbations and matched NFXP checks; inspect the correct policy residual and the true likelihood.",
              true,
              "一致首阶段渐近接近总体策略，但给定样本下不一定已位于收缩邻域。可尝试汇集后的经验概率、0.5 和已记录内点扰动。需检查 $\\lVert(I-\\beta P)V-r\\rVert$、$\\lVert\\Psi(p,\\theta)-p\\rVert$ 及真实似然得分。仅伪似然 Hessian 为负不能证明完整求解似然的曲率。与 NFXP 一致且似然高于其他已检查初值支持当前结果，但没有额外结构就不是全局认证。",
              "A consistent first stage approaches the population policy asymptotically; it need not already lie in a contraction neighborhood in a given sample. Try pooled empirical probabilities, .5 and documented interior perturbations. Verify $\\lVert(I-\\beta P)V-r\\rVert$, $\\lVert\\Psi(p,\\theta)-p\\rVert$ and the true likelihood score. A negative pseudo-likelihood Hessian alone does not establish curvature of the fully solved likelihood. Agreement with NFXP and a larger likelihood than other checked starts support this result, but are not a global certificate without additional structure."
            ],
            [
              "把初始化取在单纯形边界（$\\hat p^{(0)}=0$ 或 $1$）上，这样 $\\Lambda$ 的雅可比中 $q(1-q)=0$，迭代变成线性、必定收敛到全局 MLE。",
              "Initialize on the boundary of the simplex ($\\hat{p}^{(0)}=0$ or $1$) so that $q(1-q)=0$ in the Jacobian of $\\Lambda$; the iteration becomes linear and must converge to the global MLE.",
              false,
              "一致首阶段渐近接近总体策略，但给定样本下不一定已位于收缩邻域。可尝试汇集后的经验概率、0.5 和已记录内点扰动。需检查 $\\lVert(I-\\beta P)V-r\\rVert$、$\\lVert\\Psi(p,\\theta)-p\\rVert$ 及真实似然得分。仅伪似然 Hessian 为负不能证明完整求解似然的曲率。与 NFXP 一致且似然高于其他已检查初值支持当前结果，但没有额外结构就不是全局认证。",
              "A consistent first stage approaches the population policy asymptotically; it need not already lie in a contraction neighborhood in a given sample. Try pooled empirical probabilities, .5 and documented interior perturbations. Verify $\\lVert(I-\\beta P)V-r\\rVert$, $\\lVert\\Psi(p,\\theta)-p\\rVert$ and the true likelihood score. A negative pseudo-likelihood Hessian alone does not establish curvature of the fully solved likelihood. Agreement with NFXP and a larger likelihood than other checked starts support this result, but are not a global certificate without additional structure."
            ],
            [
              "不需要特别策略：只要迭代收敛，极限点就是全局 MLE，因为 $\\Lambda$ 的每个不动点都满足 MLE 一阶条件。",
              "No special strategy is needed: convergence alone implies the global MLE, because every fixed point of $\\Lambda$ satisfies the MLE first-order conditions.",
              false,
              "一致首阶段渐近接近总体策略，但给定样本下不一定已位于收缩邻域。可尝试汇集后的经验概率、0.5 和已记录内点扰动。需检查 $\\lVert(I-\\beta P)V-r\\rVert$、$\\lVert\\Psi(p,\\theta)-p\\rVert$ 及真实似然得分。仅伪似然 Hessian 为负不能证明完整求解似然的曲率。与 NFXP 一致且似然高于其他已检查初值支持当前结果，但没有额外结构就不是全局认证。",
              "A consistent first stage approaches the population policy asymptotically; it need not already lie in a contraction neighborhood in a given sample. Try pooled empirical probabilities, .5 and documented interior perturbations. Verify $\\lVert(I-\\beta P)V-r\\rVert$, $\\lVert\\Psi(p,\\theta)-p\\rVert$ and the true likelihood score. A negative pseudo-likelihood Hessian alone does not establish curvature of the fully solved likelihood. Agreement with NFXP and a larger likelihood than other checked starts support this result, but are not a global certificate without additional structure."
            ],
            [
              "把收敛容差 $\\epsilon$ 调得更小就能排除伪不动点，因为伪不动点处的残差不会随迭代降到很小的值。",
              "Tightening the tolerance $\\epsilon$ rules out spurious fixed points, because the residual at a spurious fixed point never becomes very small.",
              false,
              "一致首阶段渐近接近总体策略，但给定样本下不一定已位于收缩邻域。可尝试汇集后的经验概率、0.5 和已记录内点扰动。需检查 $\\lVert(I-\\beta P)V-r\\rVert$、$\\lVert\\Psi(p,\\theta)-p\\rVert$ 及真实似然得分。仅伪似然 Hessian 为负不能证明完整求解似然的曲率。与 NFXP 一致且似然高于其他已检查初值支持当前结果，但没有额外结构就不是全局认证。",
              "A consistent first stage approaches the population policy asymptotically; it need not already lie in a contraction neighborhood in a given sample. Try pooled empirical probabilities, .5 and documented interior perturbations. Verify $\\lVert(I-\\beta P)V-r\\rVert$, $\\lVert\\Psi(p,\\theta)-p\\rVert$ and the true likelihood score. A negative pseudo-likelihood Hessian alone does not establish curvature of the fully solved likelihood. Agreement with NFXP and a larger likelihood than other checked starts support this result, but are not a global certificate without additional structure."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Textbook Exercise 12.28: the retained synthetic NPL run.** The five-player teaching design has generating fixed cost $-1.9$ and market-size coefficient $1.0$. Its retained outputs contain an update trace and twenty paired replications of the first firm's ten-update and initial two-step fixed-cost estimates. (a) Report successive coefficient changes, contracting-phase change ratios, and the final distance to truth. (b) Assess geometric convergence in the last five updates and explain what a small successive change measures. (c) Compute the paired mean difference, standard deviation and $t$ statistic, and each estimator's mean absolute error. (d) Do these results establish a first-order efficiency ranking? Identify the single-agent equivalence conditions absent from this design.",
            "zh": "**教材习题 15.8：保留的合成 NPL 运行。** 五参与者教学设计的生成固定成本为 $-1.9$，市场规模系数为 $1.0$。保留输出包含更新轨迹，以及对第一家企业固定成本的十次更新估计和初始两步估计进行的二十次成对重复。(a) 报告各系数逐次变化、收缩阶段的变化比率，以及最终值与真值的距离。(b) 判断最后五次更新是否支持几何收敛，并解释较小的逐次变化衡量什么。(c) 计算成对差值的均值、标准差与 $t$ 统计量，以及各估计量的平均绝对误差。(d) 这些结果是否确立一阶效率排序？指出该设计不满足的单主体等价条件。"
          },
          [
            [
              "小更新检验映射收敛；效率结论还需要正确的模型与渐近条件。",
              "Small updates test map convergence; an efficiency result needs the appropriate model and asymptotic conditions.",
              true,
              "(a) 第一次更新使固定成本变化 $-0.084888$、市场规模系数变化 $-0.010989$；第二次分别为 $-0.000960$、$+0.001654$；第三次为 $-4.76\\times10^{-5}$、$-9.99\\times10^{-5}$；第四次为 $-4.35\\times10^{-8}$、$+2.64\\times10^{-6}$。最后一次变化为 $8.4\\times10^{-12}$ 和 $-1.9\\times10^{-11}$。最终固定成本比生成值高 $0.4810$，市场规模系数比生成值高 $0.0264$。\n\n(b) 最大参数变化从 $8.49\\times10^{-2}$，降至第四次的 $2.64\\times10^{-6}$ 和第十次的 $1.87\\times10^{-11}$。收缩阶段的比率为 $0.0195$、$0.0604$、$0.0264$、$0.0923$、$0.0676$、$0.0838$，前五个平均为 $0.0533$。最后五个比率为 $0.0676$、$0.0838$、$0.0886$、$0.6177$、$0.2469$。接近数值噪声水平时，舍入与符号变化主导这些比率。较小更新衡量映射的收敛，并不确立一致性；固定点与生成固定成本仍相差 $0.481$。\n\n(c) 十次更新估计减去两步估计的成对差值，均值为 $-0.12013$、标准差为 $0.08096$、中位数为 $-0.12170$，成对 $t=-6.64$。十次更新与两步估计的平均绝对误差分别为 $0.38816$、$0.50829$；离散程度为 $0.15503$、$0.20976$。\n\n(d) 这些是一个合成博弈设计的保留结果。平均绝对误差混合偏差和方差，两种估计也都离真值较远。有限面板行为、正则化与更新次数都会影响比较。单主体等价结果要求正规的单主体模型及真实最优策略处的零 Jacobian 性质；五参与者博弈不继承该论证。轨迹和成对重复结果见第 12 章资源索引。本题读取这些输出，不执行新的模拟。",
              "(a) The first update changes fixed cost by $-0.084888$ and market size by $-0.010989$; the second changes them by $-0.000960$ and $+0.001654$; the third by $-4.76\\times10^{-5}$ and $-9.99\\times10^{-5}$; and the fourth by $-4.35\\times10^{-8}$ and $+2.64\\times10^{-6}$. The final changes are $8.4\\times10^{-12}$ and $-1.9\\times10^{-11}$. The final fixed cost is $0.4810$ above its generating value and the market-size coefficient is $0.0264$ above its generating value.\n\n(b) The largest change falls from $8.49\\times10^{-2}$ to $2.64\\times10^{-6}$ at update four and $1.87\\times10^{-11}$ at update ten. The contracting-phase ratios are $0.0195$, $0.0604$, $0.0264$, $0.0923$, $0.0676$, and $0.0838$; the first five average $0.0533$. The last five ratios are $0.0676$, $0.0838$, $0.0886$, $0.6177$, and $0.2469$. Round-off and sign changes dominate near the numerical-noise floor. A small update measures convergence of the map; it does not establish consistency, as the fixed point remains $0.481$ from the generating fixed cost.\n\n(c) The ten-update-minus-two-step difference has mean $-0.12013$, standard deviation $0.08096$, median $-0.12170$, and paired $t=-6.64$. Mean absolute errors are $0.38816$ for ten updates and $0.50829$ for two steps; their dispersions are $0.15503$ and $0.20976$.\n\n(d) These are retained results for one synthetic game. Mean absolute error combines bias and variance, and both estimates remain far from truth. Finite-panel behavior, regularization, and update count affect this comparison. The single-agent equivalence result requires its regular single-agent model and the zero-Jacobian property at the true optimal policy; a five-player game does not inherit that argument. The trace and paired replications are listed in the Chapter 12 repository entry. This exercise reads those outputs and runs no new simulation."
            ],
            [
              "最后更新接近零，已经证明估计一致且比两步估计一阶有效。",
              "A nearly zero last update proves consistency and first-order efficiency over two steps.",
              false,
              "(a) 第一次更新使固定成本变化 $-0.084888$、市场规模系数变化 $-0.010989$；第二次分别为 $-0.000960$、$+0.001654$；第三次为 $-4.76\\times10^{-5}$、$-9.99\\times10^{-5}$；第四次为 $-4.35\\times10^{-8}$、$+2.64\\times10^{-6}$。最后一次变化为 $8.4\\times10^{-12}$ 和 $-1.9\\times10^{-11}$。最终固定成本比生成值高 $0.4810$，市场规模系数比生成值高 $0.0264$。\n\n(b) 最大参数变化从 $8.49\\times10^{-2}$，降至第四次的 $2.64\\times10^{-6}$ 和第十次的 $1.87\\times10^{-11}$。收缩阶段的比率为 $0.0195$、$0.0604$、$0.0264$、$0.0923$、$0.0676$、$0.0838$，前五个平均为 $0.0533$。最后五个比率为 $0.0676$、$0.0838$、$0.0886$、$0.6177$、$0.2469$。接近数值噪声水平时，舍入与符号变化主导这些比率。较小更新衡量映射的收敛，并不确立一致性；固定点与生成固定成本仍相差 $0.481$。\n\n(c) 十次更新估计减去两步估计的成对差值，均值为 $-0.12013$、标准差为 $0.08096$、中位数为 $-0.12170$，成对 $t=-6.64$。十次更新与两步估计的平均绝对误差分别为 $0.38816$、$0.50829$；离散程度为 $0.15503$、$0.20976$。\n\n(d) 这些是一个合成博弈设计的保留结果。平均绝对误差混合偏差和方差，两种估计也都离真值较远。有限面板行为、正则化与更新次数都会影响比较。单主体等价结果要求正规的单主体模型及真实最优策略处的零 Jacobian 性质；五参与者博弈不继承该论证。轨迹和成对重复结果见第 12 章资源索引。本题读取这些输出，不执行新的模拟。",
              "(a) The first update changes fixed cost by $-0.084888$ and market size by $-0.010989$; the second changes them by $-0.000960$ and $+0.001654$; the third by $-4.76\\times10^{-5}$ and $-9.99\\times10^{-5}$; and the fourth by $-4.35\\times10^{-8}$ and $+2.64\\times10^{-6}$. The final changes are $8.4\\times10^{-12}$ and $-1.9\\times10^{-11}$. The final fixed cost is $0.4810$ above its generating value and the market-size coefficient is $0.0264$ above its generating value.\n\n(b) The largest change falls from $8.49\\times10^{-2}$ to $2.64\\times10^{-6}$ at update four and $1.87\\times10^{-11}$ at update ten. The contracting-phase ratios are $0.0195$, $0.0604$, $0.0264$, $0.0923$, $0.0676$, and $0.0838$; the first five average $0.0533$. The last five ratios are $0.0676$, $0.0838$, $0.0886$, $0.6177$, and $0.2469$. Round-off and sign changes dominate near the numerical-noise floor. A small update measures convergence of the map; it does not establish consistency, as the fixed point remains $0.481$ from the generating fixed cost.\n\n(c) The ten-update-minus-two-step difference has mean $-0.12013$, standard deviation $0.08096$, median $-0.12170$, and paired $t=-6.64$. Mean absolute errors are $0.38816$ for ten updates and $0.50829$ for two steps; their dispersions are $0.15503$ and $0.20976$.\n\n(d) These are retained results for one synthetic game. Mean absolute error combines bias and variance, and both estimates remain far from truth. Finite-panel behavior, regularization, and update count affect this comparison. The single-agent equivalence result requires its regular single-agent model and the zero-Jacobian property at the true optimal policy; a five-player game does not inherit that argument. The trace and paired replications are listed in the Chapter 12 repository entry. This exercise reads those outputs and runs no new simulation."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "注记与参考文献（续）",
        "en": "Notes and references (continued)"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**Aguirregabiria 与 Mira（2002）**：嵌套伪似然算法由 Aguirregabiria 与 Mira（2002）提出。他们的贡献在于证明：在 CCP 空间里迭代两步过程会产生一个不动点迭代，其吸引子恰与极大似然的一阶条件一致。该 2002 年的论文给出了任意迭代次数 $K$ 下 NPL 估计量的一致性与渐近正态性证明，刻画了跨 $K$ 的效率排序，并讨论了 NPL 映射为压缩映射的条件。Aguirregabiria 与 Mira（2007）的后续论文把该方法推广到动态博弈，并给出 NPL 相对 NFXP 有限样本表现的蒙特卡洛证据。",
            "en": "**Aguirregabiria and Mira (2002).** The nested pseudo-likelihood algorithm was introduced by Aguirregabiria and Mira (2002). Their contribution was to show that iterating the two-step procedure in the space of CCPs produces a fixed-point iteration whose attractors coincide with the maximum likelihood first-order conditions. The 2002 paper provides the consistency and asymptotic normality proofs for NPL estimators at any iteration count $K$, characterizes the efficiency ordering across $K$, and discusses conditions under which the NPL map is a contraction. A follow-up paper by Aguirregabiria and Mira (2007) extends the approach to dynamic games and provides Monte Carlo evidence on the finite-sample performance of NPL relative to NFXP."
          }
        ],
        [
          "p",
          {
            "zh": "**计算软件**：若干软件包实现了本章涵盖的方法。`DDCMethods.jl` 是一个 Julia 包，为单代理模型提供 NFXP、两步 CCP 估计量与 NPL 算法的实现；它直接使用政策评估的线性求解，而不是贝尔曼迭代。`PyDDC` 是一个面向动态离散选择估计的 Python 包，支持通过基函数近似连续状态。两个包都以 Rust 公交引擎数据作为内置示例。",
            "en": "**Computational software.** Several packages implement the methods covered in this chapter. `DDCMethods.jl` is a Julia package that provides implementations of NFXP, the two-step CCP estimator, and the NPL algorithm for single-agent models; it uses the policy evaluation linear solve directly rather than Bellman iteration. `PyDDC` is a Python package oriented toward dynamic discrete choice estimation with support for continuous state approximation via basis functions. Both packages include the Rust bus engine data as a bundled example."
          }
        ],
        [
          "p",
          {
            "zh": "**延伸阅读**：Hotz 与 Miller（1993）以及 Aguirregabiria 与 Mira（2002）是本章的主要理论参考文献。Rust（1994）综述了动态离散选择模型的计算版图，并把 NFXP 与 CCP 方法放在相互对照的位置上。Pakes、Ostrovsky 与 Berry（2007）以及 Bajari、Benkard 与 Levin（2007）把相关思想应用到动态博弈，在那里避免均衡计算带来的计算节省比单代理情形更为显著。Arcidiacono 与 Ellickson（2011）综述了支持更新框架之外 CCP 估计的更广泛一类有限依赖条件。",
            "en": "**Further reading.** Hotz and Miller (1993) and Aguirregabiria and Mira (2002) are the primary theoretical references for this chapter. Rust (1994) reviews the computational landscape for dynamic discrete choice models and situates NFXP and CCP methods relative to each other. Pakes, Ostrovsky, and Berry (2007) and Bajari, Benkard, and Levin (2007) apply related ideas to dynamic games, where the computational savings from avoiding equilibrium computation are even more pronounced than in the single-agent case. Arcidiacono and Ellickson (2011) survey the broader class of finite dependence conditions that support CCP estimation beyond the renewal framework."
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
        "zh": "政策评估包括所选冲击的熵奖励，并随候选支付重新计算。NPL 一致性、渐近效率与数值收敛是不同结论；正则单主体 AM 结果给出每个固定有限 K 相同的一阶分布。",
        "en": "Policy evaluation includes the selected-shock entropy reward and is recomputed for each candidate payoff. NPL consistency, asymptotic efficiency and numerical convergence are separate statements; the regular single-agent AM result gives equal first-order distributions at every fixed finite K."
      }
    ]
  ]
};
