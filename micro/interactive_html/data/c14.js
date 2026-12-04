/* Revised bilingual Chapter14; preserves section and interaction identifiers. */
window.SE_P = window.SE_P || {};
window.SE_P["14"] = {
  "sub": {
    "zh": "1985 年 5 月，Harold Zurcher 合上了那本从 1974 年 12 月一直记到当月的 Madison Metro 维修总账。十年间，他的技工为 162 辆公交记下了里程读数和进厂记录。**这本账不是为计量经济学家设计的**——它是一本在用的维修日记，因为公交车要花钱，而“什么时候翻修发动机”既影响预算也影响排班。Rust (1987) 把这本日记变成了一结构化模型。",
    "en": "In May 1985, Harold Zurcher closed the Madison Metro maintenance ledger that had been running since December 1974. Over those ten years his mechanics had logged odometer readings and shop visits for 162 buses. **The record was not designed for econometricians** — it was a working maintenance diary, kept because buses cost money and decisions about when to overhaul an engine affected the budget and the schedule. Rust (1987) turned that diary into a structural model."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "第 11 章引入了模型，并在 **104 辆**车的处理抽取上用嵌套不动点（NFXP）与 MPEC 做了估计。本章把完整模型走一遍：精确似然、让 NFXP 在大规模下可行的计算架构、作为替代方案的两步 CCP 估计量、从第一原理出发的识别论证，以及让反事实具备经济含义的福利计算。",
        "en": "Chapter 11 introduced the model and estimated it using nested fixed point (NFXP) and MPEC on a processed extract of **104** buses. This chapter works through the full model: the exact likelihood, the computational architecture that makes NFXP practical at scale, the complete two-step CCP estimator as an alternative, the identification argument from first principles, and the welfare calculation that gives the counterfactual its economic content."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "沿用全书的证据纪律：162 辆是原始档案，104 辆 / 8,156 行 / 60 个更换月是本仓库的处理抽取。本章引用的 BBL、MSM、误差界、稀疏性与 NPL 图都标注为 **SIMULATED DATA** 或 **METHOD SCHEMATIC**——**它们是方法演示，不是对 Madison 档案的重新估计**。",
        "en": "Keeping the book’s evidence discipline: 162 buses is the source archive, while 104 buses / 8,156 rows / 60 replacement months is the repository’s processed extract. The BBL, MSM, error-bound, sparsity and NPL figures cited here are labelled **SIMULATED DATA** or **METHOD SCHEMATIC** — **they are method demonstrations, not a re-estimation of the Madison archive**."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "完整模型",
        "en": "The model in full"
      },
      "bl": [
        [
          "p",
          {
            "zh": "状态 $x_t\\in\\{0,\\ldots,89\\}$ 是离散化的发动机累计里程。更换重置发动机状态，而非车辆终身里程表。主体观测状态和私人动作冲击后选择保留或更换。",
            "en": "The state $x_t\\in\\{0,\\ldots,89\\}$ is discretized accumulated engine mileage. Replacement resets this engine state, rather than the bus’s lifetime odometer. The agent observes x and private action shocks before choosing keep or replace."
          }
        ],
        [
          "eq",
          "u(a,x;\\theta)+\\varepsilon_t(a)=\\begin{cases}-c(x;\\theta_c)+\\varepsilon_t(0), & a=0,\\\\ -RC+\\varepsilon_t(1), & a=1,\\end{cases} \\qquad c(x;\\theta_c)=0.001\\,\\theta_c\\,x",
          "流效用：线性保养成本与固定更换成本",
          "Flow utility: a linear maintenance cost and a fixed replacement cost"
        ],
        [
          "eq",
          "a=0:\\ x\\prime=\\min\\{x+j,89\\};\\quad a=1:\\ x\\prime=\\min\\{j,89\\};\\quad j\\in\\{0,\\ldots,4\\},\\ \\sum_jp_j=1",
          "标准五点增量支持与顶部状态合并",
          "Canonical five-point increment support with top-state aggregation"
        ],
        [
          "p",
          {
            "zh": "Zurcher 以贴现因子 $\\beta\\in(0,1)$ 最大化期望贴现效用。整合价值函数的 Bellman 方程为",
            "en": "Zurcher maximizes expected discounted utility with discount factor $\\beta\\in(0,1)$. The Bellman equation for the integrated value function is"
          }
        ],
        [
          "eq",
          "V^*(x)=\\log\\sum_{a\\in\\{0,1\\}}\\exp\\{v(a,x;\\theta)\\}+\\gamma_E, \\qquad \\gamma_E\\approx 0.5772",
          "log-sum 加欧拉–马歇罗尼常数",
          "The log-sum plus the Euler–Mascheroni constant"
        ],
        [
          "eq",
          "v(0,x;\\theta)=-c(x;\\theta_c)+\\beta\\sum_{x'}V^*(x')P(x'\\mid x,0), \\qquad v(1,x;\\theta)=-RC+\\beta\\sum_{x'}V^*(x')P(x'\\mid x,1)",
          "选择专项价值：当期流效用 + 贴现的继续价值",
          "Choice-specific values: current flow utility plus the discounted continuation value"
        ],
        [
          "p",
          {
            "zh": "CCP 为 $P(a\\mid x)=\\frac{\\exp v(a,x)}{\\sum_b\\exp v(b,x)}$。计算概率时减去共同值是安全的，但把 Bellman 选择价值设为零会改变继续价值水平。$\\beta$ 接近一时逐次逼近缓慢，可使用 Newton–Kantorovich 加速。",
            "en": "The CCP is $P(a\\mid x)=\\frac{\\exp v(a,x)}{\\sum_b\\exp v(b,x)}$. Subtracting a common value for evaluating this probability is safe; setting a Bellman choice value to zero would change continuation levels. Near-unit $\\beta$ makes successive approximation slow, so Newton–Kantorovich acceleration can be useful."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**归一化不是细节。** 模型只能识别到效用函数的尺度：Rust 把 I 型极值冲击的方差归一到 $\\frac{\\pi^2}{6}$，从而固定尺度；同时在 $v(0,\\cdot)$ 与 $v(1,\\cdot)$ 上加同一个常数会在对数几率中抵消，因而**不可识别**。对选择概率而言，只有差 $v(1,x)-v(0,x)$ 起作用。",
            "en": "**The normalization is not a detail.** The model is identified only up to the scale of the utility function: Rust normalizes the variance of the Type I extreme-value shock to $\\frac{\\pi^2}{6}$, which fixes the scale; an additive constant applied to both $v(0,\\cdot)$ and $v(1,\\cdot)$ cancels in the log-odds and is **not identified**. Only the difference $v(1,x)-v(0,x)$ matters for choice probabilities."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "设 Gumbel 尺度 $\\sigma=1$，并说明其位置是否中心化。选择概率取决于价值差，但 Bellman 水平仍须遵守所述奖励与冲击位置归一化。",
            "en": "Choose Gumbel scale $\\sigma=1$ and state whether its location is centered. Choice probabilities depend on value differences; Bellman levels still obey the stated reward and shock-location normalization."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "NFXP：计算架构",
        "en": "NFXP: the computational architecture"
      },
      "bl": [
        [
          "p",
          {
            "zh": "嵌套不动点算法的名字来自它的结构：外层优化器在结构参数 $\\theta=(RC,\\theta_c)$ 上搜索，而在**每一个**候选 $\\theta$ 处，内层程序先把不动点 $V^*(\\theta)$ 解出来，再形成似然。两个循环之所以“嵌套”，是因为内层在外的每一步都要跑到收敛。",
            "en": "The nested fixed-point algorithm earns its name from its structure: an outer optimizer searches over the structural parameters $\\theta=(RC,\\theta_c)$, and at **each** candidate $\\theta$ an inner routine solves for the fixed point $V^*(\\theta)$ before forming the likelihood. The loops are nested because the inner loop runs to completion at every step of the outer loop."
          }
        ],
        [
          "eq",
          "\\ell(\\theta)=\\sum_{i=1}^{n}\\sum_{t=1}^{T_i}\\log P(a_{it}\\mid x_{it};\\theta,V^*(\\theta))",
          "外层似然：每个候选参数处都要先解出价值函数",
          "The outer likelihood: the value function is solved at every candidate parameter"
        ],
        [
          "p",
          {
            "zh": "**Newton–Kantorovich 加速**：给定当前迭代 $V^k$，残差 $r^k=TV^k-V^k$，Newton 步求解 $(I-\\beta\\hat P_\\theta)\\delta^k=r^k$ 并令 $V^{k+1}=V^k+\\delta^k$，在不动点附近**二次收敛**。实践中先做少量逐次逼近来预热，再切到 Newton–Kantorovich；最终解必须报告并核对 Bellman 残差 $\\lVert TV^k-V^k\\rVert_\\infty$。",
            "en": "**Newton–Kantorovich acceleration:** given the current iterate $V^k$, the residual is $r^k=TV^k-V^k$ and the Newton step solves $(I-\\beta\\hat P_\\theta)\\delta^k=r^k$ with $V^{k+1}=V^k+\\delta^k$, giving **quadratic convergence** near the fixed point. In practice a few successive-approximation steps warm-start the iterate before switching; the final solution must report and verify the Bellman residual $\\lVert TV^k-V^k\\rVert_\\infty$."
          }
        ],
        [
          "eq",
          "\\frac{\\partial V^*}{\\partial\\theta^{\\top}}=(I-\\beta\\hat P_\\theta)^{-1}\\frac{\\partial(T_\\theta V^*)}{\\partial\\theta^{\\top}}",
          "隐函数微分：用与 Newton 步同一个矩阵",
          "Implicit differentiation: the same matrix as the Newton step"
        ],
        [
          "co",
          "formal",
          {
            "zh": "**一个实现正确的 NFXP 应当满足的清单**：(1) 收敛时 $\\lVert TV^*-V^*\\rVert_\\infty<\\varepsilon_{\\text{inner}}$（例如 $10^{-10}$）；(2) 外层优化器报告的梯度范数充分小；(3) 估计值对初值 $V^0$ **不变**（到数值精度）；(4) NFXP 与 MPEC 的估计至少一致到六位有效数字；(5) 解处的 Hessian **负定**。任何一条不满足都是**信息**：对初值敏感意味着局部最优或似然平坦；NFXP–MPEC 不一致意味着其中一条路径没到全局解。",
            "en": "**A correctly implemented NFXP should satisfy:** (1) $\\lVert TV^*-V^*\\rVert_\\infty<\\varepsilon_{\\text{inner}}$ at convergence (e.g. $10^{-10}$); (2) the outer optimizer reports a small gradient norm; (3) estimates are **invariant** to the starting value $V^0$ up to numerical precision; (4) NFXP and MPEC estimates match to at least six significant digits; (5) the Hessian at the solution is negative definite. Failing any of these is **informative**: non-invariance to starting values signals local optima or a flat likelihood, and NFXP–MPEC disagreement signals a non-global solution in one of the two methods."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "嵌套不动点的收敛判据会移动估计：内层求解在残差降到 $\\tau$ 以下时停止，$\\tau$ 越松，外层 BFGS 看到的似然就越\"平\"，报告出来的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远。这正是本章收敛日志里要写下容差与梯度范数的原因。",
            "en": "The convergence criterion of the nested fixed point moves the estimate: the inner solve stops once its residual falls below $\\tau$, and a looser $\\tau$ leaves the outer BFGS looking at a flatter likelihood, so the reported $\\hat\\theta$ sits further from the true $\\theta^*$. That is why the chapter's convergence log records the tolerance and the gradient norm."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "两步 CCP 作为替代方案",
        "en": "The CCP two-step as an alternative"
      },
      "bl": [
        [
          "p",
          {
            "zh": "第 12 章的 Hotz–Miller 反演直接适用于 Rust 模型，给出一个在计算上很有吸引力的替代方案。两步 CCP 估计量**从不求解 Bellman 方程**：它先非参地估计选择概率，再从均衡限制中恢复结构参数。",
            "en": "The Hotz–Miller inversion from Chapter 12 applies directly to the Rust model and gives a computationally attractive alternative. The two-step CCP estimator **never solves the Bellman equation**: it first estimates choice probabilities nonparametrically, then recovers the structural parameters from the equilibrium restriction."
          }
        ],
        [
          "eq",
          "\\hat p(x)=\\frac{\\sum_{i,t}\\mathbf{1}\\{a_{it}=1,\\ x_{it}=x\\}}{\\sum_{i,t}\\mathbf{1}\\{x_{it}=x\\}}",
          "第一步：按状态计算更换的样本频率",
          "Step one: the sample frequency of replacement in each state"
        ],
        [
          "co",
          "warn",
          {
            "zh": "尾部单元可能支持不足。饱和状态虚拟变量 logit 重现内点单元频率，并不是平滑器。多项式、样条或惩罚池化会改变估计量，需要敏感性检查。",
            "en": "Tail cells may have little support. A saturated logit on state dummies reproduces interior cell frequencies and is not a smoother. Pooling through polynomials, splines or penalties changes the estimator and requires sensitivity checks."
          }
        ],
        [
          "eq",
          "v(1,x;\\theta)-v(0,x;\\theta)=\\log\\hat p(x)-\\log(1-\\hat p(x))=\\operatorname{logit}\\bigl(\\hat p(x)\\bigr)",
          "Hotz–Miller 反演：把选择概率直接变成价值差",
          "The Hotz–Miller inversion: turning choice probabilities straight into a value difference"
        ],
        [
          "eq",
          "-RC+c(x;\\theta_c)+\\beta\\sum_{x'}\\Psi(x';\\hat p)\\left[P(x'\\mid x,1)-P(x'\\mid x,0)\\right]=\\operatorname{logit}\\bigl(\\hat p(x)\\bigr), \\qquad \\Psi(x;\\hat p)=\\log\\hat p(0)-\\log\\hat p(x)",
          "第二步：每个状态一个方程；状态数多于参数数，因此是过度识别的",
          "Step two: one equation per state; with more states than parameters the system is over-identified"
        ],
        [
          "p",
          {
            "zh": "再生模型中，可由更换 CCP 恢复继续价值差。需明确准则与权重矩阵后估计支付限制。两阶段误差可能相关，应使用叠加影响函数协方差或车辆自助法，不能套用普遍加性方差公式。",
            "en": "In the renewal model the continuation differences can be recovered from replacement CCPs. Estimate the payoff restrictions with a stated criterion and weight matrix. First-stage and second-stage errors can be correlated, so use a stacked influence-function covariance or a bus bootstrap rather than a universal additive variance formula."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**什么时候用哪一个**：状态空间很大、$\\beta$ 接近 1（Bellman 不动点很贵）、或研究者希望对“哪些参数可分离”施加更少结构时，CCP 更可取；样本很小（第一步 CCP 不精确）、推断需要满效率、或支付函数与转移法则共享参数时，NFXP 更可取。",
            "en": "**When to prefer which:** CCP is preferable when the state space is large, when $\\beta$ is close to one (making the Bellman fixed point expensive), or when the researcher wants to impose less structure on which parameters are separable; NFXP is preferable when the sample is small (first-stage CCPs are imprecise), when full efficiency is needed for inference, or when the payoff function and transition law share parameters."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（本站按改正版呈现）。** 本节原先把 Hotz–Miller 第二步的对数几率方程写成 $RC-c(x;\\theta_c)+\\beta\\sum_{x'}\\Psi(x';\\hat p)[P(x'\\mid x,1)-P(x'\\mid x,0)]=\\operatorname{logit}\\hat p(x)$，并定义 $\\Psi(x;\\hat p)=-\\gamma_E-\\log(1-\\hat p(x))$。这两处都不对：(a) 由 $\\operatorname{logit}\\hat p(x)=v(1,x)-v(0,x)$ 与 $u(1,x)-u(0,x)=-RC+c(x;\\theta_c)$，支付项应为 $-RC+c(x;\\theta_c)$；(b) 进入继续价值差的是 $V^*(x')-V^*(0)$，而不是由 keep 概率构造的 $\\gamma_E-\\log(1-\\hat p)$ 形式的量。在 Rust 模型中更换把里程重置到与当前状态无关的分布，故 $v(1,x)$ 与 $x$ 无关，$V^*(x)=v(1,x)+\\gamma_E-\\log\\hat p(x)$，于是 $\\Psi(x;\\hat p)=\\log\\hat p(0)-\\log\\hat p(x)$（任一状态无关常数在 $\\sum(P_1-P_0)=0$ 下抵消）。数值验证（六状态、$u(0,x)=-\\theta_c x$、$u(1,x)=-RC$、$\\beta=0.9999$、$\\theta_c=2.63$、$RC=9.76$）：改正后的方程在每个状态处都与对数几率精确相等，而原式在 $x=0$ 处给出 $9.44$，对数几率却是 $-6.32$。",
            "en": "**Erratum (this site follows the corrected version).** This section originally wrote the Hotz–Miller step-two log-odds equation as $RC-c(x;\\theta_c)+\\beta\\sum_{x'}\\Psi(x';\\hat p)[P(x'\\mid x,1)-P(x'\\mid x,0)]=\\operatorname{logit}\\hat p(x)$ with $\\Psi(x;\\hat p)=-\\gamma_E-\\log(1-\\hat p(x))$. Both are wrong: (a) from $\\operatorname{logit}\\hat p(x)=v(1,x)-v(0,x)$ and $u(1,x)-u(0,x)=-RC+c(x;\\theta_c)$, the payoff term must be $-RC+c(x;\\theta_c)$; and (b) the continuation difference involves $V^*(x')-V^*(0)$, not a quantity built from the keep probability as $\\gamma_E-\\log(1-\\hat p)$. In the Rust model replacement resets mileage to a distribution independent of the current state, so $v(1,x)$ does not depend on $x$ and $V^*(x)=v(1,x)+\\gamma_E-\\log\\hat p(x)$, giving $\\Psi(x;\\hat p)=\\log\\hat p(0)-\\log\\hat p(x)$ (any state-independent constant cancels because $\\sum(P_1-P_0)=0$). Numerical check (six states, $u(0,x)=-\\theta_c x$, $u(1,x)=-RC$, $\\beta=0.9999$, $\\theta_c=2.63$, $RC=9.76$): the corrected equation matches the log-odds exactly in every state, whereas the original gave $9.44$ at $x=0$ against a log-odds of $-6.32$."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "从第一原理出发的识别",
        "en": "Identification from first principles"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Rust 模型要识别两个支付参数：更换成本 $RC$ 与保养成本系数 $\\theta_c$。两者都通过流效用进入价值函数，也都影响条件选择概率。识别论证靠三件东西：logit 冲击假定、转移法则、以及里程状态上的变异。",
            "en": "The Rust model identifies two payoff parameters: the replacement cost $RC$ and the maintenance cost coefficient $\\theta_c$. Both enter the value function through the flow utility and both affect the conditional choice probabilities. The argument rests on three elements: the logit shock assumption, the transition law, and the variation in mileage states."
          }
        ],
        [
          "p",
          {
            "zh": "x=0 时保留与更换转移行精确相同。c(0)=0 时，对数胜算等于 −RC，并非近似的正成本。其他状态恢复 $\\Psi(x)=\\log p(0)-\\log p(x)$，再使用相应支付限制。",
            "en": "At x=0 the keep and replacement transition rows coincide exactly. With c(0)=0, the log-odds equal −RC, not an approximate positive cost. Elsewhere recover $\\Psi(x)=\\log p(0)-\\log p(x)$ and use the resulting payoff restrictions."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "指定再生模型的点识别需要已知 $\\beta$ 与冲击尺度、正确转移、内部且有支持的 CCP，以及支付设计矩阵满列秩。仅有两个任意内部概率不足够。",
            "en": "Point identification in the specified renewal model requires known $\\beta$ and shock scale, correct transitions, interior supported CCPs and full column rank of the payoff design. Two arbitrary interior probabilities alone do not suffice."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "已执行的公交估计固定 $\\beta=0.9999$。若要估计贴现，加入 $\\beta$ 后的支付到 CCP 映射必须具有完整局部秩；给定 $\\beta$ 能识别成本，并不证明扩展后的秩条件。应检查剖面似然及成本函数敏感性。把全部支付和 Gumbel 尺度同时乘以 $\\lambda>0$，在 $\\beta$ 不变时会保持 CCP 不变。单位冲击尺度固定相对支付单位，不会自动识别贴现。运行成本为 $0.001\\theta_cx$。90 个网格状态提供可能的选择限制，其信息量取决于状态支持、转移与导数秩，不能仅靠状态数宣布过度识别。",
            "en": "The executed bus estimates fix $\\beta=0.9999$. Estimating discounting would require the augmented payoff-to-CCP map to have full local rank; identifying costs conditional on $\\beta$ does not establish that rank. Profile likelihood and cost-function sensitivity assess how much information the stationary sample supplies. Multiplying all payoffs and the Gumbel scale by the same $\\lambda>0$ preserves CCPs with $\\beta$ held fixed. Unit shock scale fixes relative payoff units, not discounting. The running cost is $0.001\\theta_cx$. A 90-state grid supplies possible choice restrictions, whose information depends on supported cells, transitions, and derivative rank. Counting 90 states does not establish overidentification."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "尺度等价保持 $\\beta$ 不变：同时缩放全部流量支付和冲击尺度，会保持标准化价值差不变。改变 $\\beta$ 并缩放成本不是这个等价关系。平稳选择能否识别未知的 $\\beta$，仍须单独检查秩与支持。",
            "en": "The scale equivalence holds with $\\beta$ fixed: scaling all flow payoffs and shock scale together leaves normalized value differences unchanged. Moving $\\beta$ while rescaling costs is not that equivalence. Whether stationary choices identify an unknown $\\beta$ remains a separate rank and support question."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "更新结构中的秩结论是在已知贴现、转移、冲击尺度及更换支付限制下识别两个成本系数。一般动态模型还允许其他观测等价。函数形式可以收窄模型类，但写成参数模型并不证明每个新增参数都已识别。",
            "en": "The renewal rank result identifies the two cost coefficients conditional on known discounting, transitions, shock scale, and the reset-payoff restriction. An unrestricted dynamic model leaves additional observational equivalences. Functional forms can narrow that class, but a parametric label does not prove identification of every added parameter."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "福利分析",
        "en": "Welfare analysis"
      },
      "bl": [
        [
          "p",
          {
            "zh": "估计出的模型可以算福利。问题不只是“给定他的成本，Zurcher 的更换规则是否最优”，而是“当更换成本或保养成本函数改变时，他的期望终身效用会怎样变化”。这就是结构模型的反事实内容。在 I 型极值冲击假定下，从状态 $x$ 出发的期望终身效用是 $W(x;\\theta)=V^*(x;\\theta)$，它已经包含了对未来冲击与状态转移的期望。",
            "en": "The estimated model can compute welfare. The question is not only whether Zurcher’s rule is optimal given his costs, but what happens to his expected lifetime utility when the replacement cost or maintenance cost function changes. That is the counterfactual content of the structural model. Under the Type I extreme-value shock assumption the expected lifetime utility starting from state $x$ is $W(x;\\theta)=V^*(x;\\theta)$, which already includes the expectation over future shocks and state transitions."
          }
        ],
        [
          "eq",
          "V^*(x;\\theta,RC^0)+\\Delta=V^*(x;\\theta,RC^1) \\;\\Rightarrow\\; \\Delta(x;\\theta)=V^*(x;\\theta,RC^1)-V^*(x;\\theta,RC^0)",
          "补偿变差：在新参数下重新求解 Bellman 方程",
          "Compensating variation: re-solving the Bellman equation under the new parameters"
        ],
        [
          "p",
          {
            "zh": "价值差以归一化效用单位表示。换算美元需要独立规定货币边际效用或支付尺度锚点；线性维护成本不会使换算系数自动等于一。",
            "en": "The value difference is in normalized utility units. Dollar conversion needs an independently specified marginal utility of money or payoff-scale anchor; linear maintenance costs do not set that conversion to one."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "终身福利比较使用一个明确初始分布 $\\mu_0$：$\\bar\\Delta=\\sum_x\\mu_0(x)[V_1(x)-V_0(x)]$。分别计算的平稳流量均值回答另一种长期问题。里程状态间收益排序是需要检查的模型预测，而非普遍结论。",
            "en": "For a lifetime welfare comparison use one stated initial distribution $\\mu_0$: $\\bar\\Delta=\\sum_x\\mu_0(x)[V_1(x)-V_0(x)]$. Separately computed stationary flow means answer a different long-run question. Benefits across mileage states are model predictions to check, not a universal ordering."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**强制更换规则的反事实**：要求里程超过阈值 $\\bar x$ 就必须更换，等价于**收窄动作空间**（此时 $x_t\\geq\\bar x$ 时不分私人冲击一律 $a_t=1$）。在约束动作空间下求解 Bellman 方程得到 $V^*_{\\text{forced}}$，福利变化 $\\Delta_{\\text{forced}}=V^*_{\\text{forced}}-V^*$ **必然非正**——约束不可能优于无约束最优；损失的大小取决于该阈值规则**在多大程度上逼近**最优策略。",
            "en": "**Counterfactual: a mandatory replacement rule.** Requiring replacement whenever mileage exceeds a threshold $\\bar x$ constrains the action space (under it, $a_t=1$ whenever $x_t\\geq\\bar x$, regardless of the private shock). Solving the Bellman equation under the constrained action space gives $V^*_{\\text{forced}}$, and the welfare change $\\Delta_{\\text{forced}}=V^*_{\\text{forced}}-V^*$ is **necessarily non-positive** — a constraint cannot improve on the unconstrained optimum; the size of the loss depends on how well the threshold rule **approximates** the optimal policy."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "扩展与推广",
        "en": "Extensions and generalizations"
      },
      "bl": [
        [
          "p",
          {
            "zh": "额外动作保留 logit 价值差反演，但需要支付限制和秩条件。持久潜在类型必须在整段历史似然之外积分，不能逐期重抽。类型特定的选择、转移与初始状态规律都有关。",
            "en": "Additional actions preserve logit value-difference inversion but need payoff restrictions and rank. Persistent latent types must be integrated outside the likelihood of an entire history, rather than redrawn each period. Type-specific choice, transition and initial-state laws matter."
          }
        ],
        [
          "eq",
          "L_i=\\sum_k\\pi_k\\prod_tP_k(a_{it}\\mid x_{it})P_k(x_{i,t+1}\\mid x_{it},a_{it})",
          "整段历史的持久类型混合",
          "A persistent-type mixture of complete histories"
        ],
        [
          "p",
          {
            "zh": "仅连续状态不足以使用 EGM：EGM 反演的是连续控制的 Euler 条件。十年按月决策有 120 期，需要明确终值与逆向归纳。序列相关不可观测量需要潜在转移规律与路径积分；Norets（2009）提供贝叶斯计算处理。",
            "en": "A continuous state alone does not justify EGM: EGM inverts an Euler condition for a continuous control. A finite monthly horizon of ten years has 120 decision periods and requires a stated terminal value and backward induction. Serially correlated unobservables require a latent transition law and path integration; Norets (2009) provides a Bayesian computational treatment."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "worked",
          "14.1"
        ],
        [
          "worked",
          "14.2"
        ],
        [
          "worked",
          "14.3"
        ],
        [
          "worked",
          "14.4"
        ],
        [
          "worked",
          "14.5"
        ],
        [
          "worked",
          "14.6"
        ],
        [
          "worked",
          "14.7"
        ],
        [
          "worked",
          "14.8"
        ],
        [
          "worked",
          "14.9"
        ],
        [
          "worked",
          "14.10"
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "注记与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Rust (1987) 仍是原始文献。这篇论文之所以著名，不仅因为模型本身，还因为它对数据来源、计算选择与实证证据边界都异常透明。完整的 Madison Metro 维修档案见 Rust 的数据附录；本书使用的教学用处理抽取覆盖第 1–4 组（groups 1–4），记录在 `data/ch14/processed/rust_bus_panel.csv`。",
            "en": "Rust (1987) remains the original reference. The paper is notable not only for the model but for its unusual transparency about data provenance, computational choices, and the limits of the empirical evidence. The full Madison Metro maintenance archive is described in Rust’s data appendix; the processed teaching extract used in this book covers groups 1–4, as documented in `data/ch14/processed/rust_bus_panel.csv`."
          }
        ],
        [
          "p",
          {
            "zh": "此处描述的嵌套不动点算法沿袭 Rust (1994)，它给出了计算架构上最清晰的表述。Su and Judd (2012) 建立了 NFXP 与 MPEC 之间的形式等价，并说明在某些参数配置下约束优化形式的求解速度优势。Iskhakov, Lee, Rust, Schjerning, and Seo (2016) 做了仔细的比较，表明性能差距在很大程度上取决于实现细节。",
            "en": "The nested fixed-point algorithm as described here follows Rust (1994), which provides the cleanest treatment of the computational architecture. Su and Judd (2012) establish the formal equivalence between NFXP and MPEC and demonstrate the speed advantage of the constrained optimization formulation in certain parameter configurations. Iskhakov, Lee, Rust, Schjerning, and Seo (2016) provide a careful comparison showing that the performance gap depends heavily on implementation details."
          }
        ],
        [
          "p",
          {
            "zh": "Hotz and Miller (1993) 提出了 CCP 反演方法。Aguirregabiria and Mira (2002) 发展了嵌套伪似然（NPL）估计量，它把 CCP 估计量迭代推向 MLE。Arcidiacono and Miller (2011) 用 EM 算法把 CCP 估计扩展到含有限未观测异质性的模型。",
            "en": "Hotz and Miller (1993) introduced the CCP inversion method. Aguirregabiria and Mira (2002) developed the nested pseudo-likelihood estimator, which iterates the CCP estimator toward the MLE. Arcidiacono and Miller (2011) extended CCP estimation to models with finite unobserved heterogeneity using an EM algorithm."
          }
        ],
        [
          "p",
          {
            "zh": "关于识别：Magnac and Thesmar (2002) 给出了动态离散选择模型最干净的一般非参识别结果。Rust (1994) 讨论了贴现因子可识别的条件，并证明在平稳模型中一般需要额外限制。这一针对**一般非参模型类**的结论，与本章第 4 节对**参数化 Rust 模型**的识别论证并不冲突：后者维护 logit 冲击、线性成本与已知转移法则，并已归一化冲击尺度。",
            "en": "On identification: Magnac and Thesmar (2002) give the cleanest general nonparametric identification results for dynamic discrete-choice models. Rust (1994) discusses the conditions under which the discount factor is identified and shows that in stationary models it generally is not without additional restrictions. That general **nonparametric** result for the unrestricted model class does not conflict with the identification argument for the **parametric Rust model** in Section 4 of this chapter, which maintains logit shocks, a linear cost function, a known transition law, and a normalized shock scale."
          }
        ],
        [
          "p",
          {
            "zh": "连续状态的扩展方面：Carroll (2006) 为储蓄问题引入了内生网格法。Iskhakov et al. (2017) 把它推广到离散–连续问题，Druedahl and Jørgensen (2017) 给出了最优连续选择依赖于离散动作时的 DC-EGM 算法。",
            "en": "For extensions to continuous states, Carroll (2006) introduced the endogenous grid method for savings problems. Iskhakov et al. (2017) extended it to discrete-continuous problems, and Druedahl and Jørgensen (2017) provide the DC-EGM algorithm for problems where the optimal continuous choice depends on the discrete action."
          }
        ],
        [
          "p",
          {
            "zh": "本章代码位于 `code/ch14/`。主估计入口是 `code/ch14/scripts/run_all.py`。工具链还会转换 Iskhakov、Schjerning 与 Rust 课程材料中其余的演示脚本。`code/ch14/structest/bbl.py` 实现了 Bajari, Benkard, and Levin (2007) 的矩不等式准则：第一阶段的策略围绕更换阈值被扰动，当某个扰动改进了该策略时，相应的参数向量被拒绝。`code/ch14/structest/msm.py` 实现了模拟矩方法，以求解模型的平稳分布作为基准矩。脚本 `run_bbl.py`、`run_msm.py`、`run_errorbound.py`、`run_sparsity.py` 与 `run_npl_sim.py` 复现相应的课程图，并写入 `results/ch14/`。",
            "en": "Code for this chapter is in `code/ch14/`. The main estimation entry point is `code/ch14/scripts/run_all.py`. The toolchain also converts the remaining demonstration scripts from the course materials of Iskhakov, Schjerning, and Rust. `code/ch14/structest/bbl.py` implements the Bajari, Benkard, and Levin (2007) moment-inequality criterion: the first-stage policy is perturbed around the replacement threshold, and a parameter vector is rejected when some perturbation improves on that policy. `code/ch14/structest/msm.py` implements the method of simulated moments with the stationary distribution of the solved model as the benchmark moments. The scripts `run_bbl.py`, `run_msm.py`, `run_errorbound.py`, `run_sparsity.py`, and `run_npl_sim.py` reproduce the corresponding course figures and write them to `results/ch14/`."
          }
        ],
        [
          "p",
          {
            "zh": "**图中所报告的数字**",
            "en": "**Numbers reported in the figures**"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**模拟数据（BBL）**：公交问题的 BBL 矩不等式准则。面板 (a) 画出第一阶段策略以及构成这些不等式的四十个阈值扰动。面板 (b) 在更换成本与运营成本的 $20\\times20$ 网格上画出准则；标记点是真实的 $(c, RC)$ 组合，准则在该点等于零。",
              "en": "**Simulated data (BBL)**: the BBL moment-inequality criterion for the bus problem. Panel (a) draws the first-stage policy and the forty threshold perturbations that form the inequalities. Panel (b) draws the criterion over a $20\\times20$ grid of replacement and operating cost parameters; the marker is the true $(c, RC)$ pair, at which the criterion equals zero."
            },
            {
              "zh": "**模拟数据（MSM）**：公交问题的模拟矩方法。面板 (a) 把基于求解的里程矩与由 1,000 条、每条 1,000 期的模拟公交历史列出的矩叠在一起。面板 (b) 在以真实参数为中心（标记点）的 $20\\times20$ 网格上画出 MSM 准则。",
              "en": "**Simulated data (MSM)**: the method of simulated moments for the bus problem. Panel (a) overlays the solution-based mileage moments with the moments tabulated from 1,000 simulated bus histories of 1,000 periods each. Panel (b) draws the MSM criterion over a $20\\times20$ grid centered on the true parameters (marker)."
            },
            {
              "zh": "误差界图：认证的无穷范数界为当期 Bellman 残差除以 $(1-\\beta)$，对五个贴现因子展示迭代路径。该界不同于相邻迭代差。",
              "en": "Error-bound figure: the certified sup-norm bound is the current Bellman residual divided by $(1-\\beta)$,  shown over iterations for five discount factors. The bound differs from the successive-iterate gap."
            },
            {
              "zh": "稀疏性图：实际十状态 MPEC 约束 Jacobian 有 95 个非零元。72 元 Hessian 面板是示意模板，并非验证的似然 Hessian。转移与 Bellman 导数面板使用实际五点核。",
              "en": "Sparsity figure: the actual ten-state MPEC constraint Jacobian has 95 nonzero entries. The 72-entry Hessian panel is an illustrative stencil, not a verified likelihood Hessian. The transition and Bellman derivative panels use the actual five-point kernel."
            },
            {
              "zh": "**模拟数据（NPL）**：来自 5,000 辆模拟公交、119 期的 NPL 蒙特卡洛结果。曲线分别是初始的柔性 logit CCP、最后一次 NPL 外层迭代、策略迭代算子 $\\Psi$ 的不动点，以及 Bellman 算子 $\\Gamma$ 的不动点。两个不动点一致到十二位小数。",
              "en": "**Simulated data (NPL)**: NPL Monte Carlo results from 5,000 simulated buses over 119 periods. The curves are the initial flexible-logit CCP, the last NPL outer-loop evaluation, the fixed point of the policy-iteration operator $\\Psi$, and the fixed point of the Bellman operator $\\Gamma$. The two fixed points agree to twelve decimal places."
            }
          ]
        ]
      ]
    }
  ],
  "tail": [
    [
      "co",
      "takeaway",
      {
        "zh": "再生限制支持精确低状态支付识别及 CCP 继续价值差。尺度、转移支持与秩仍是假设。实现和收敛一致时 NFXP 与 MPEC 求解同一约束模型；需检查梯度、残差与第一阶段不确定性。",
        "en": "The renewal restriction permits exact low-state payoff identification and CCP continuation differences. Scale, transition support and rank remain assumptions. NFXP and MPEC solve the same constrained model when implemented and converged consistently; gradients, residuals and first-stage uncertainty must be checked."
      }
    ]
  ]
};
