/* data/c12.js — Part V · Ch.12: Reading value from a policy:
   conditional choice probabilities. Defines window.SE_P['12'].
   Source: latex/chapters/ch12/main.tex */
window.SE_P = window.SE_P || {};
window.SE_P["12"] = {
  "sub": {
    "zh": "处理后的 Madison 教学抽取里，被占用的最高里程区间只有 **27** 个月度决策，其中 **3** 次是更换；观测比例为 $0.1111$，远高于里程分布中段，对应的 95% Wilson 区间是从 $0.0385$ 到 $0.2806$。远看，这像一个随里程上升的更换政策；近看，最后那个点只靠**三次动作**支撑，而最低的两个区间包含成千上万个决策、**一次更换都没有**。",
    "en": "The highest occupied mileage bin in the processed Madison teaching extract contains **27** monthly decisions, three of which are replacements; the observed fraction is $0.1111$, far above the middle of the mileage distribution, and its 95% Wilson interval runs from $0.0385$ to $0.2806$. From a distance the pattern resembles a replacement policy rising with mileage; up close the final point rests on **three actions**, while the two lowest bins contain thousands of decisions and **no replacements at all**."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "有若干种解释仍然同时可能：总体更换概率也许在高里程处**急剧上升**；最后那个比例偏高，也可能只是因为 27 个观测留下了可观的抽样波动；而一个**粗粒度的状态**还可能把历史、线路或车况不同的公交混在一起。一条平滑的结构曲线可以出于以上任何一种原因穿过这份记录。",
        "en": "Several accounts remain possible at once. The population replacement probability may rise **sharply** at high mileage; the last fraction may be high simply because 27 observations leave substantial sampling variation; and a **coarse state** may pool buses with different histories, routes, or condition. A smooth structural curve can pass through this record for any of those reasons."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "要把这些解释区分开，所需要的信息**不在比例本身里**：它包含每个概率背后的决策数、相邻状态的模式、车内的历史、动作之后的转移、以及在替代状态定义下的稳定性。它还包含把**概率**换成**价值比较**的那些限制。Hotz 与 Miller (1993) 提供了让这次转换显式化的方法：**条件选择概率（CCP）**可以被当作中间性的结构对象——在给定冲击分布下，它们揭示选择专项价值差；动态问题依然存在，但最优政策的一部分可以在选定支付参数**之前**先被估计出来。",
        "en": "The traces needed to tell those accounts apart are **not contained in the fraction alone**: they include the number of decisions behind each probability, the neighboring-state pattern, within-bus histories, post-action transitions, and stability under alternative state definitions. They also include the restrictions that convert a **probability** into a **value comparison**. Hotz and Miller (1993) supplied a way to make that conversion explicit: **conditional choice probabilities (CCPs)** can be treated as intermediate structural objects — under a maintained shock distribution they reveal choice-specific value differences, and part of the optimal policy can be estimated **before** the payoff parameters are chosen."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "策略对象",
        "en": "The policy object"
      },
      "bl": [
        [
          "p",
          {
            "zh": "设有限状态 $X_t\\in\\mathcal X$、动作 $D_t\\in\\mathcal D=\\{0,1,\\ldots,J\\}$，其中动作 $0$ 是参照动作。确定性选择专项价值为",
            "en": "Let the finite state be $X_t\\in\\mathcal X$ and the action be $D_t\\in\\mathcal D=\\{0,1,\\ldots,J\\}$, with action $0$ as the reference action. The deterministic choice-specific value is"
          }
        ],
        [
          "eq",
          "v_d(x;\\theta,V)=u_d(x;\\theta)+\\beta\\sum_{x'}P_d(x,x')V(x')",
          "选择专项价值：当期效用 + 贴现的继续价值",
          "Choice-specific value: current utility plus the discounted continuation value"
        ],
        [
          "p",
          {
            "zh": "给定充分状态后，动作冲击为相互独立、中心化且共同尺度为一的 I 型极值抽样。给定状态与动作后，下一期状态创新条件独立于当期冲击。所维持的代理人信念使用声明的转移法则。由此得到的最优 CCP 为",
            "en": "Conditional on the sufficient state, action shocks are independent centered Type-I extreme-value draws with common scale one. Next-state innovations are conditionally independent of these current shocks given the state and action. The maintained agent beliefs use the stated transition law. The resulting optimal CCPs are"
          }
        ],
        [
          "eq",
          "p_d(x;\\theta)=\\frac{\\exp\\{v_d(x;\\theta,V_\\theta)\\}}{\\sum_{j\\in\\mathcal D}\\exp\\{v_j(x;\\theta,V_\\theta)\\}}"
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**这是总体条件概率，不是样本里的单元格频率。** 有限样本中的格子频率只有在特定的状态划分与抽样设计下才是它的估计量。当状态是连续或高维的，就必须用参数模型、筛（sieve）、核函数、树或其他概率估计量来**替代**原始频率——把频率直接当成 CCP，等于把一个估计问题悄悄变成了定义。",
            "en": "**This policy is a population conditional probability, not a sample cell frequency.** The cell frequency in a finite sample is an estimator of it only under a particular state partition and sampling design. When the state is continuous or high-dimensional, a parametric model, sieve, kernel, tree, or another probability estimator must **replace** raw frequencies — treating frequencies as the CCP turns an estimation problem into a definition."
          }
        ],
        [
          "co",
          "prereq",
          {
            "zh": "**代码边界**：`code/ch15/ccp_tools.py` 实现了概率反演、策略诱导的转移、固定策略评价、最优反应映射，以及有限状态二元模型的策略迭代。它的范围**到此为止**。一个完整的实证估计器还需要：第一步概率模型、平滑或修剪规则、第二步判据，以及不确定性计算。",
            "en": "**The code boundary:** `code/ch15/ccp_tools.py` implements probability inversion, policy-induced transitions, fixed-policy evaluation, a best-response map, and policy iteration for a finite-state binary model. Its scope **ends there**. A complete empirical estimator would also require a first-stage probability model, smoothing or trimming rules, a second-stage criterion, and an uncertainty calculation."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "Hotz–Miller 反演",
        "en": "Hotz-Miller inversion"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把动作 $d$ 的 CCP 除以参照动作的 CCP，共同的 softmax 分母就消掉了；取对数得到价值差。",
            "en": "Divide the CCP for action $d$ by the CCP for the reference action: the common softmax denominator cancels, and taking logs gives the value difference."
          }
        ],
        [
          "eq",
          "\\Delta v_d(x):=v_d(x)-v_0(x)=\\log p_d(x)-\\log p_0(x)",
          "Hotz–Miller 反演：CCP 的对数几率等于相对选择专项价值"
        ],
        [
          "co",
          "formal",
          {
            "zh": "**命题（CCP 识别相对选择专项价值）**：在状态 $x$ 处，设每个 CCP 严格落在 $0$ 与 $1$ 之间、概率之和为 $1$，且可加冲击服从所维护的单位尺度 Type-I 极值分布。则 CCP 向量**唯一决定**每一个价值差 $v_d(x)-v_0(x)$；但它**不决定**所有选择专项价值共享的那个公共可加水平。证明：上式给出每个非参照动作的一个几率比，取对数即得所述差额；给所有选择专项价值加同一个数既不改几率比也不改 CCP，故其公共水平不受当期选择的限制。",
            "en": "**Proposition (CCPs identify relative choice-specific values):** at a state $x$, suppose every CCP is strictly between zero and one, the probabilities sum to one, and the additive shocks follow the maintained unit-scale Type-I extreme-value distribution. Then the CCP vector **uniquely determines** every value difference $v_d(x)-v_0(x)$, but **not** the common additive level shared by all choice-specific values. Proof: the identity above gives one odds ratio for every nonreference action, and its logarithm yields the stated difference; adding the same number to all choice-specific values changes neither the odds ratios nor the CCPs, so their common level remains unrestricted by current choices."
          }
        ],
        [
          "p",
          {
            "zh": "对二元的“保留—更换”决策，设 $p_1(x)$ 为更换概率，则 $v_1(x)-v_0(x)=\\log\\dfrac{p_1(x)}{1-p_1(x)}$。**这个式子还原的是一个总价值差，而不是把当期更换成本与“重置里程的未来价值”分开。**",
            "en": "For a binary keep-replace decision, let $p_1(x)$ be the replacement probability; then $v_1(x)-v_0(x)=\\log\\dfrac{p_1(x)}{1-p_1(x)}$. **The equation recovers a total value difference, not a separation of current replacement cost from the future value of resetting mileage.**"
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "最后一个区间经反演之后",
        "en": "What the last bin becomes after inversion"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把最后那个分箱频率直接当作 CCP 使用，得到 $\\widehat{\\Delta v}=\\log\\frac{\\frac{3}{27}}{\\frac{24}{27}}=-2.0794$。由于对数几率单调，把 Wilson 端点变换过去得到 $[-3.2173,-0.9416]$。**这是一个对某个合并区间做变换后的描述性区间，不是更换成本参数的置信区间。**数值敏感性可以从导数直接看出来：$\\dfrac{\\partial\\Delta v(p)}{\\partial p}=\\dfrac{1}{p(1-p)}$。在 $p=0.5$ 处局部放大因子是 4，在 $p=0.1111$ 处约为 10.1，在 $p=0.01$ 处约为 101——**同样的概率误差，在边界附近会造成大得多的价值差误差**。",
            "en": "Using the final binned frequency as if it were a CCP gives $\\widehat{\\Delta v}=\\log\\frac{\\frac{3}{27}}{\\frac{24}{27}}=-2.0794$. Because log-odds is monotone, transforming the Wilson endpoints gives $[-3.2173,-0.9416]$. **This is a transformed descriptive interval for one pooled bin, not a confidence interval for a replacement-cost parameter.** The numerical sensitivity is visible from the derivative, $\\dfrac{\\partial\\Delta v(p)}{\\partial p}=\\dfrac{1}{p(1-p)}$: at $p=0.5$ the local amplification factor is 4, at $p=0.1111$ it is about 10.1, and at $p=0.01$ it is about 101 — **the same probability error produces a much larger value-difference error near the boundary.**"
          }
        ],
        [
          "vis",
          "oddsAmplification",
          {
            "zh": "拖动概率 $p$，看对数几率 $\\Delta v=\\log\\frac{p}{1-p}$ 的**局部放大因子** $\\frac{1}{p(1-p)}$ 如何在两端急剧上升。标记点是最末区间：$\\frac{3}{27}=0.1111$，$\\Delta v=-2.0794$，其 Wilson 区间 $[0.0385,0.2806]$ 经变换后变成 $[-3.2173,-0.9416]$。",
            "en": "Drag the probability $p$ and watch the **local amplification factor** $\\frac{1}{p(1-p)}$ of the log-odds $\\Delta v=\\log\\frac{p}{1-p}$ climb steeply toward both ends. The marker is the final bin: $\\frac{3}{27}=0.1111$, $\\Delta v=-2.0794$, whose Wilson interval $[0.0385,0.2806]$ transforms to $[-3.2173,-0.9416]$."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "零更换区间**更严重**：频率为零的对数几率是负无穷。把它截断在 $0.001$ 会产生 $-6.9068$，截断在 $0.01$ 则产生 $-4.5951$。两个值之所以有限，是因为**分析者提供了一个下限**——这个下限是估计量的一部分，必须出现在敏感性记录里，而不是藏在代码里。",
            "en": "The zero-replacement bins are **more severe**: a raw frequency of zero has log-odds minus infinity. Clipping it to $0.001$ produces $-6.9068$, while clipping it to $0.01$ produces $-4.5951$. Both values are finite because **the analyst supplied a floor**, which is part of the estimator and must appear in the sensitivity record rather than hiding in the code."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "评价一个策略",
        "en": "Evaluating a policy"
      },
      "bl": [
        [
          "p",
          {
            "zh": "CCP 反演恢复价值差。继续价值评价还需要价值水平。下述带熵调整的固定策略公式，通过相互独立、中心化单位尺度极值冲击，选择最大 $\\log p_d(x)+\\varepsilon_d$ 来实施内点 $p$。此时 $\\mathbb E[\\varepsilon_d\\mid d\\text{ chosen},x]=-\\log p_d(x)$。若动作独立于冲击随机抽取，就没有这项熵剩余。",
            "en": "CCP inversion recovers value differences. Continuation evaluation also needs a value level. The entropy-adjusted fixed-policy formula below implements an interior $p$ by choosing the largest $\\log p_d(x)+\\varepsilon_d$ with independent centered unit-scale extreme-value shocks. Then $\\mathbb E[\\varepsilon_d\\mid d\\text{ chosen},x]=-\\log p_d(x)$. Drawing actions independently of the shocks would remove this entropy surplus."
          }
        ],
        [
          "eq",
          "P^p(x,x') := \\sum_{d}p_d(x)P_d(x,x'), \\quad H(p)(x) := -\\sum_{d}p_d(x)\\log p_d(x), \\quad r^p(x)=\\sum_d p_d(x)u_d(x)+H(p)(x)"
        ],
        [
          "p",
          {
            "zh": "从此一直执行 $p$ 的价值满足 $V_\\theta^p=r_\\theta^p+\\beta P^pV_\\theta^p$，其唯一解为 $V_\\theta^p=(I-\\beta P^p)^{-1}r_\\theta^p$（行随机矩阵的谱半径为 1，故 $\\rho(\\beta P^p)<1$）。",
            "en": "The value of following $p$ from now on solves $V_\\theta^p=r_\\theta^p+\\beta P^pV_\\theta^p$, with unique solution $V_\\theta^p=(I-\\beta P^p)^{-1}r_\\theta^p$ (a row-stochastic matrix has spectral radius one, so $\\rho(\\beta P^p)<1$)."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "**Neumann 级数给出了经济解释**：每一个幂 $(P^p)^s$ 把当前状态在固定策略下向前推进 $s$ 期；策略评价把贴现后的流支付与冲击剩余，沿这些未来状态分布加总起来。",
            "en": "**The Neumann series gives the economic interpretation:** each power $(P^p)^s$ propagates current states $s$ periods forward under the fixed policy, and policy evaluation sums the discounted flow payoffs and shock surplus along those future state distributions."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "一个两状态的实现检查",
        "en": "A two-state implementation check"
      },
      "bl": [
        [
          "p",
          {
            "zh": "仓库的测试模型有两个状态、两个动作。保留转移为 $P_0=\\begin{pmatrix}0.8&0.2\\\\0.1&0.9\\end{pmatrix}$、$P_1=\\begin{pmatrix}0.95&0.05\\\\0.7&0.3\\end{pmatrix}$，流效用 $u_0=(0,-0.6)^{\\top}$、$u_1=(-2,-1.2)^{\\top}$，$\\beta=0.92$——这是**人工计算**，不是对公交面板的简化。",
            "en": "The repository test model has two states and two actions. Its keep transitions are $P_0=\\begin{pmatrix}0.8&0.2\\\\0.1&0.9\\end{pmatrix}$ and $P_1=\\begin{pmatrix}0.95&0.05\\\\0.7&0.3\\end{pmatrix}$, with $u_0=(0,-0.6)^{\\top}$, $u_1=(-2,-1.2)^{\\top}$, and $\\beta=0.92$ in an **artificial calculation**, not a reduction of the bus panel."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "评价试验策略 $p_1=(0.2,0.7)^{\\top}$ 得到 $V^p=(-0.1386,-0.8514)^{\\top}$，线性系统残差在显示精度下为零。",
              "en": "Evaluating the trial replacement policy $p_1=(0.2,0.7)^{\\top}$ gives $V^p=(-0.1386,-0.8514)^{\\top}$, with the linear-system residual equal to zero at displayed precision."
            },
            {
              "zh": "**一次**策略改进给出更换概率 $(0.1299,0.4486)^{\\top}$——因此原试验策略**不是**最优反应不动点。",
              "en": "**One** policy-improvement step gives replacement probabilities $(0.1299,0.4486)^{\\top}$ — so the original trial policy is **not** a best-response fixed point."
            },
            {
              "zh": "改从 $p_1=(0.5,0.5)^{\\top}$ 出发，测试过的策略迭代在**六次**更新后到达 $p_1^{\\star}=(0.126993,\\ 0.422811)^{\\top}$，策略残差低于 $6\\times10^{-17}$。",
              "en": "Starting instead from $p_1=(0.5,0.5)^{\\top}$, the tested policy-iteration routine reaches $p_1^{\\star}=(0.126993,\\ 0.422811)^{\\top}$ in **six** updates, returning a policy residual below $6\\times10^{-17}$."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "这个练习检验的是**已知人工原始参数**下的策略评价与改进。它**没有估计任何支付参数**。",
            "en": "This exercise checks policy evaluation and improvement for **known artificial primitives**. It **estimates no payoff parameter**."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（复现）**：复现“两状态实现检查”中的两个状态价值与概率；把 $\\beta$ 从 $0.92$ 改为 $0.99$，比较策略评价的敏感性。",
            "en": "**Exercise (replication).** Reproduce the two-state values and probabilities in the two-state implementation check; change $\\beta$ from 0.92 to 0.99 and compare the policy-evaluation sensitivity."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "从还原的价值到支付参数",
        "en": "From recovered values to payoff parameters"
      },
      "bl": [
        [
          "p",
          {
            "zh": "设流效用对参数线性：$u_d(x;\\theta)=z_d(x)^{\\top}\\theta$。给定第一步策略 $p$，记 $Z^p(x):=\\sum_d p_d(x)z_d(x)$，则策略价值 $V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ 对 $\\theta$ **仿射**。对每个非参照动作，最优性要求“反演得到的价值差”等于“结构价值差”，把各动作与各支撑状态堆叠起来便可写成 $\\delta(p)=b(p,P)+A(p,P)\\theta$。",
            "en": "Suppose flow utility is linear in parameters, $u_d(x;\\theta)=z_d(x)^{\\top}\\theta$. Given a first-stage policy $p$, define $Z^p(x):=\\sum_d p_d(x)z_d(x)$; then the policy value $V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ is **affine** in $\\theta$. For every nonreference action optimality requires the inverted value difference to equal the structural difference, and stacking the restrictions over actions and supported states gives $\\delta(p)=b(p,P)+A(p,P)\\theta$."
          }
        ],
        [
          "eq",
          "\\widehat\\theta_{\\mathrm{CCP}}=\\argmin_{\\theta\\in\\Theta}\\left[\\widehat\\delta-\\widehat b-\\widehat A\\theta\\right]^{\\top}W_N\\left[\\widehat\\delta-\\widehat b-\\widehat A\\theta\\right]",
          "最小距离第二步；$W_N$ 是声明的正定权重矩阵",
          "A minimum-distance second step, with $W_N$ a declared positive definite weighting matrix"
        ],
        [
          "co",
          "formal",
          {
            "zh": "**命题（线性 CCP 识别）**：固定冲击分布与尺度、贴现因子，以及带参照限制的可容许支付函数族。$A(p^\\star,\\mathcal P^\\star)$ 满列秩时，总体对象在该函数族内识别 $\\theta$。若非零 $a$ 满足 $Aa=0$，且 $\\theta$ 与 $\\theta+a$ 均可容许，则限制不能区分二者。仅有指向参数空间之外的零方向，不能确立欠识别。",
            "en": "**Proposition (linear CCP identification):** fix the shock law and scale, discount factor, and admissible payoff family with its reference restrictions. Full column rank of $A(p^\\star,\\mathcal P^\\star)$ identifies $\\theta$ from the population objects within that family. If $Aa=0$ for nonzero $a$ and both $\\theta$ and $\\theta+a$ are admissible, the restrictions cannot distinguish them. A null direction pointing outside the parameter space alone does not establish nonidentification."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "第一步进入了不确定性",
        "en": "The first stage enters the uncertainty"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把第一步对象写成 $\\eta=(p,P)$，第二步样本条件为 $\\widehat g_N(\\widehat\\theta,\\widehat\\eta)=0$。围绕总体值展开得到 $0\\approx\\widehat g_N(\\theta_0,\\eta_0)+G_\\theta(\\widehat\\theta-\\theta_0)+G_\\eta(\\widehat\\eta-\\eta_0)$。**最后一项把 CCP 与转移的误差传进支付估计**；在概率边界附近，放大因子 $\\frac{1}{p(1-p)}$ 可以让这种传导变得很大。",
            "en": "Write the first-stage object as $\\eta=(p,P)$ and the second-stage sample condition as $\\widehat g_N(\\widehat\\theta,\\widehat\\eta)=0$. An expansion around the population values gives $0\\approx\\widehat g_N(\\theta_0,\\eta_0)+G_\\theta(\\widehat\\theta-\\theta_0)+G_\\eta(\\widehat\\eta-\\eta_0)$. **The last term transmits CCP and transition error into the payoff estimate**, and near a probability boundary the amplification $\\frac{1}{p(1-p)}$ can make that transmission large."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**只 bootstrap 第二步、把 $\\widehat p$ 固定住，会漏掉最显眼的那部分不确定性**——也就是稀疏单元格里的不确定性。完整 bootstrap 应当重复整条链：重抽决策主体、重建面板对象、估计转移与 CCP、施加全部修剪/平滑规则、估计 $\\theta$、再重算目标。重抽样单位要跟随抽样过程：对公交数据而言，自然的聚类是**车辆**，而不是单个月度行；而且在只有 104 个聚类、60 个更换月的情况下，有限样本行为本身也值得直接考察。",
            "en": "**Bootstrapping only the second step while holding $\\widehat p$ fixed omits the most visible part of the uncertainty** — the uncertainty in the sparse cells. A full bootstrap should repeat the entire sequence: resample decision makers, reconstruct the panel objects, estimate transitions and CCPs, apply all trimming or smoothing rules, estimate $\\theta$, and recompute the target. The resampling unit follows the sampling process: for the bus application the natural clusters are **buses** rather than individual monthly rows, and with only 104 clusters and 60 replacement months, finite-sample behavior deserves direct investigation."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "嵌套伪似然会更新策略",
        "en": "Nested pseudo-likelihood updates the policy"
      },
      "bl": [
        [
          "p",
          {
            "zh": "两步估计器在估计 $\\theta$ 时把第一步策略**固定住**。嵌套伪似然（NPL）则交替进行参数估计与策略更新（Aguirregabiria–Mira, 2002）：$\\theta^{(k)}=\\argmax_\\theta Q_N(\\theta,p^{(k-1)})$，$p^{(k)}=\\Psi(\\theta^{(k)},p^{(k-1)})$。",
            "en": "A two-step estimator holds the first-stage policy **fixed** while estimating $\\theta$. The nested pseudo-likelihood (NPL) algorithm instead alternates parameter estimation and policy updating (Aguirregabiria–Mira, 2002): $\\theta^{(k)}=\\argmax_\\theta Q_N(\\theta,p^{(k-1)})$, then $p^{(k)}=\\Psi(\\theta^{(k)},p^{(k-1)})$."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "在 NPL 不动点处，参数是在给定策略下最大化伪似然，且策略在模型的最优反应映射下**自我重现**。**参数只变化很小，并不能证明这个条件成立**——实现还必须报告策略残差，例如 $\\lVert p^{(k)}-\\Psi(\\theta^{(k)},p^{(k)})\\rVert_\\infty$。`ccp_tools.py` 里的策略迭代固定住支付，只对第**二**行逻辑做了人工模型的检验；它**不**在处理后的公交数据上执行第一行，因此**不是** NPL 估计器。",
            "en": "At an NPL fixed point the parameter maximizes the pseudo-likelihood given the policy, and the policy reproduces itself under the model’s best-response map. **A small change in the parameter does not certify that condition** — the implementation must also report a policy residual such as $\\lVert p^{(k)}-\\Psi(\\theta^{(k)},p^{(k)})\\rVert_\\infty$. The policy-iteration routine in `ccp_tools.py` holds payoffs fixed and checks only the **second** line for an artificial model; it does **not** execute the first line on the processed bus data and is therefore **not** an NPL estimator."
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "穿过同一模型的几条路线",
        "en": "Routes through the same model"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "**NFXP** — 动态限制：在每个 $\\theta$ 处求解最优 Bellman 方程；主要计算对象：似然内部的 $V_\\theta$；不可跳过的诊断：Bellman 残差与外层得分。",
              "en": "**NFXP** — dynamic restriction: solve the optimal Bellman equation at each $\\theta$; main computed object: $V_\\theta$ inside the likelihood; diagnostic that cannot be skipped: Bellman residual and outer score."
            },
            {
              "zh": "**MPEC** — 动态限制：把 Bellman 方程写成等式约束；主要计算对象：联合的 $(\\theta,V)$；不可跳过的诊断：约束残差与最优性条件。",
              "en": "**MPEC** — dynamic restriction: impose the Bellman equation as equality constraints; main computed object: the joint $(\\theta,V)$; diagnostic that cannot be skipped: constraint residual and optimality conditions."
            },
            {
              "zh": "**两步 CCP** — 动态限制：先估计策略，再评价它；主要计算对象：$(\\widehat p,\\widehat P,V_\\theta^{\\widehat p})$；不可跳过的诊断：概率支撑与第一步敏感性。",
              "en": "**两步 CCP** — dynamic restriction: estimate the policy, then evaluate it; main computed object: $(\\widehat p,\\widehat P,V_\\theta^{\\widehat p})$; diagnostic that cannot be skipped: probability support and first-stage sensitivity."
            },
            {
              "zh": "**NPL** — 动态限制：交替更新支付参数与策略；主要计算对象：$(\\theta^{(k)},p^{(k)})$；不可跳过的诊断：参数与策略的不动点残差。",
              "en": "**NPL** — dynamic restriction: alternate payoff and policy updates; main computed object: $(\\theta^{(k)},p^{(k)})$; diagnostic that cannot be skipped: parameter and policy fixed-point residuals."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "NFXP 与 MPEC 在施加同一个唯一 Bellman 解、且都达到全局最优时数学等价（第 11 章）。两步 CCP 改变了样本判据，因为一个**估计出来的**策略作为生成对象进入；NPL 又增添了反复的策略更新。因此即使所有方法都从同一个维护经济模型出发，**有限样本估计仍可能不同**。任何排名都取决于状态空间、样本、导数实现、求解器、容差与目标；上面的示意只记录计算接口。",
            "en": "NFXP and MPEC are mathematically equivalent when they impose the same unique Bellman solution and reach global optima (Chapter 11). Two-step CCP changes the sample criterion because an **estimated** policy enters as a generated object, and NPL adds repeated policy updates. Finite-sample estimates can therefore differ even when all methods begin from the same maintained economic model. Any ranking depends on the state space, sample, derivative implementation, solver, tolerance, and target; the schematic records computational interfaces only."
          }
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "反事实仍然需要一个最优策略",
        "en": "The counterfactual still needs an optimal policy"
      },
      "bl": [
        [
          "p",
          {
            "zh": "第一步策略 $\\widehat p$ 描述的是**观测环境**中的行为，它**不是**政策不变的原始参数。设反事实支付与转移为 $u^{cf}$、$P^{cf}$，则反事实策略必须满足 $p^{cf}=\\Psi(\\widehat\\theta,p^{cf};u^{cf},P^{cf})$；等价的，分析者可以直接解反事实 Bellman 方程并形成新的 CCP。",
            "en": "The first-stage policy $\\widehat p$ describes behavior in the **observed environment**; it is **not** a policy-invariant primitive. Let the counterfactual payoffs and transitions be $u^{cf}$ and $P^{cf}$; the counterfactual policy must satisfy $p^{cf}=\\Psi(\\widehat\\theta,p^{cf};u^{cf},P^{cf})$. Equivalently, the analyst can solve the counterfactual Bellman equation directly and form new CCPs."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**把 $\\widehat p$ 固定住，计算的是“在新支付下强迫旧行为”的价值，而不是政策对最优更换的影响。** 这是本章最容易混淆、后果也最严重的一处：它看起来像反事实，实际上回答的是另一个问题。",
            "en": "**Holding $\\widehat p$ fixed calculates the value of forcing the old behavior under new payoffs, not the effect of the policy on optimal replacement.** This is the most easily confused and most consequential step in the chapter: it looks like a counterfactual but answers a different question."
          }
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "CCP 路线会在哪里失效",
        "en": "Where the CCP route can fail"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "**稀疏的“状态 $\\times$ 动作”支撑**是最显眼的失效点。零单元格使直接反演**无定义**；截断、合并或平滑提供了有限概率，但同时提供了**记录之外的识别形状**。",
              "en": "**Sparse state-action support** is the visible failure point. Zero cells make direct inversion **undefined**; clipping, pooling, or smoothing supplies finite probabilities, but also supplies identifying shape **outside the local record**."
            },
            {
              "zh": "**状态仍可能不充分**：若遗漏了持续性车况，观测到的 CCP 就是在把不同继续价值的车辆的政策**做平均**；对这个混合体做反演，不必能还原任何单一类型的价值差。",
              "en": "**The state can still be insufficient:** if persistent condition is omitted, the observed CCP averages policies for buses with different continuation values, and inverting that mixture need not recover the value difference of any one type."
            },
            {
              "zh": "**极值分布承载的东西不止于计算便利**：它提供了对数几率反演与熵调整。换一个冲击分布，这两个对象都会改变。",
              "en": "**The extreme-value distribution carries more than computational convenience:** it supplies the log-odds inversion and the entropy adjustment. A different shock distribution changes both objects."
            },
            {
              "zh": "**第一步诊断应当盯住“经对数几率之后的概率误差”及其反事实传导**，而不是分类准确率。在更换稀少的样本里，一个分类器可以几乎处处预测“保留”、拿到很高的准确率，却把小概率的更换概率估得足够差，从而**动摇结构价值**。",
              "en": "**First-stage diagnostics should target probability errors after log-odds and counterfactual propagation**, not classification accuracy. In a sample with rare replacements a classifier can predict keep almost everywhere, achieve high accuracy, and still estimate the small replacement probabilities poorly enough to **destabilize structural values**."
            }
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "一个很小的策略评价残差只验证了**线性求解**。实证来源、支付识别与反事实重优化各自需要**单独的**检验——三者不能互相替代。",
            "en": "A small policy-evaluation residual verifies the **linear solve** only. Empirical provenance, payoff identification, and counterfactual reoptimization each require **separate** checks; none substitutes for another."
          }
        ]
      ]
    },
    {
      "id": "s12",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章练习按原文分为三组：**解释**（第 12.1–12.6 题）、**推导**（第 12.7–12.13 题）与**计算与可复现性**（第 12.14–12.20 题）。编号在各组内连续；每题都是一个交互式选择题，正确选项的解析给出完整的推理或推导，干扰项则说明它具体错在哪里。",
            "en": "The chapter's exercises fall into three groups: **Interpretation** (12.1–12.6), **Derivation** (12.7–12.13), and **Computation and reproducibility** (12.14–12.20). Numbering is continuous within each group; every item is an interactive question whose correct option carries the full reasoning or derivation, and whose distractors state exactly why they fail."
          }
        ],
        [
          "p",
          {
            "zh": "**解释**",
            "en": "**Interpretation**"
          }
        ],
        [
          "q",
          {
            "zh": "**12.1** 解释：为什么比例 $\\frac{3}{27}$ 本身**不能**作为“人口更换政策在高里程处急剧上升”的证据？",
            "en": "**12.1** Explain why the fraction $\\frac{3}{27}$ is not, by itself, evidence of a sharply rising population replacement policy."
          },
          [
            [
              "因为这 27 个决策只给出 $\\hat p=\\frac{3}{27}=0.1111$，其 95% Wilson 区间是 $[0.0385,0.2806]$，区间很宽，抽样波动本身就能产生这个比例；而且这个格子把历史、线路、车况不同的公交**混在一起**，$\\frac{3}{27}$ 只是一个合并单元格的频率，不是人口政策曲线。最低的两个里程区间包含成千上万个决策、**一次更换都没有**，所以“随里程急剧上升”的形态并没有被记录支持；区分人口上升、27 个观测的抽样波动与粗状态混合，需要每个概率背后的决策数、相邻状态的模式与车内历史。",
              "Because the 27 decisions give only $\\hat p=\\frac{3}{27}=0.1111$ with a 95\\% Wilson interval of $[0.0385,0.2806]$ — the interval is very wide, so sampling variation alone can produce that fraction; and the cell **pools** buses with different histories, routes, and condition, so $\\frac{3}{27}$ is the frequency of one pooled cell, not a population policy curve. The two lowest mileage bins contain thousands of decisions and **no replacements at all**, so a shape that rises sharply with mileage is not supported by the record; separating a genuine population rise from sampling variation and coarse-state pooling requires the number of decisions behind each probability, the neighboring-state pattern, and within-bus histories.",
              true,
              "点估计 $0.1111$ 与区间 $[0.0385,0.2806]$ 一起说明：这个格子只包含 27 个决策，区间跨越了将近一个数量级；频率又来自一个合并了异质车辆的粗状态。两者叠加，使 $\\frac{3}{27}$ 无法把“人口概率真的上升”与“抽样波动”或“混合”区分开。",
              "The point estimate $0.1111$ together with the interval $[0.0385,0.2806]$ shows that the cell rests on 27 decisions and that the interval spans nearly an order of magnitude; the frequency also comes from a coarse state that pools heterogeneous buses. Together these make $\\frac{3}{27}$ unable to separate a genuine population rise from sampling variation or pooling."
            ],
            [
              "因为 $\\frac{3}{27}$ 是**有偏**估计：小样本比例会系统性低估人口更换概率。",
              "Because $\\frac{3}{27}$ is a **biased** estimator: a small-sample fraction systematically underestimates the population replacement probability.",
              false,
              "单元格频率在给定状态划分与抽样设计下是人口 CCP 的**无偏**估计。问题不在偏差，而在**方差**（只有 27 个观测）与“频率不等于人口政策”的解释。",
              "The cell frequency is an **unbiased** estimator of the population CCP under a given state partition and sampling design. The problem is **variance** (only 27 decisions) and the interpretation that a frequency is not a population policy, not bias."
            ],
            [
              "因为 27 个决策太少，根本不能计算比例。",
              "Because 27 decisions are too few for a fraction to be computed at all.",
              false,
              "$\\frac{3}{27}=0.1111$ 是良定义的，当然可以计算。关键是这样本量下的**精度**，以及该格子**混入了异质车辆**，而不是比例的定义。",
              "$\\frac{3}{27}=0.1111$ is well defined and perfectly computable. The issue is **precision** at this sample size and the fact that the cell **pools heterogeneous buses**, not the definition of a fraction."
            ],
            [
              "因为 $0.1111$ 小于 $0.5$，说明更换概率其实在随里程**下降**。",
              "Because $0.1111$ is below $0.5$, which shows the replacement probability actually **falls** with mileage.",
              false,
              "更换是稀有事件，人口更换概率本来就在低水平；把“低于 $0.5$”读成下降混淆了**水平**与**趋势**。而且与更低里程区间的零更换相比，$0.1111$ 是这份记录里**最高**的频率。",
              "Replacement is a rare event, so the population replacement probability is naturally low; reading “below $0.5$” as a decline confuses a **level** with a **trend**. And compared with the zero-replacement lower bins, $0.1111$ is the **highest** frequency in this record."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.2** 区分**人口 CCP**、**单元格频率估计量**与**截断后的第一步概率**。",
            "en": "**12.2** Distinguish a population CCP, a cell-frequency estimator, and a clipped first-stage probability."
          },
          [
            [
              "人口 CCP $p_d(x)$ 是在维护的极值冲击分布与状态充分性下由 $p_d(x)=\\frac{\\exp\\{v_d(x)\\}}{\\sum_j\\exp\\{v_j(x)\\}}$ 定义的**总体条件概率**；单元格频率只是它在特定状态划分与抽样设计下的**一个估计量**，带抽样误差、随划分改变，连续或高维状态下必须换成参数模型、筛、核或树；截断则是在频率为零或过小时**人为给一个下限**，它是估计器的一部分，提供了记录之外的识别形状，必须写进敏感性记录。",
              "The population CCP $p_d(x)$ is the **population conditional probability** defined by $p_d(x)=\\frac{\\exp\\{v_d(x)\\}}{\\sum_j\\exp\\{v_j(x)\\}}$ under the maintained extreme-value shock distribution and state sufficiency; the cell frequency is only **one estimator** of it under a particular state partition and sampling design, carrying sampling error and changing with the partition, and must be replaced by a parametric model, sieve, kernel, or tree when the state is continuous or high dimensional; clipping **imposes a floor** on zero or very small frequencies, is part of the estimator, supplies identifying shape outside the record, and must be recorded in the sensitivity record.",
              true,
              "三者的层次是：总体对象（模型定义的 CCP）$\\to$ 有限样本估计量（特定划分下的频率）$\\to$ 对估计量的人为修正（截断或平滑）。截断改变了估计量的性质并引入记录之外的形状，因此不能当作无关紧要的数值技巧。",
              "The layering is: population object (the model's CCP), finite-sample estimator (the frequency under a given partition), and an imposed modification of that estimator (clipping or smoothing). Clipping changes the estimator's properties and injects shape from outside the record, so it is not a neutral numerical trick."
            ],
            [
              "三者是同一件事的三种叫法：人口 CCP 就是单元格频率，截断只是把零换成一个很小的数，不改变结论。",
              "The three are synonyms: the population CCP is the cell frequency, and clipping merely replaces a zero by a small number without changing conclusions.",
              false,
              "人口 CCP 是模型对象，频率是样本估计量，二者只在特定划分与抽样设计下对应；而截断确实会把 $\\Delta v$ 从无定义变成有限值，因此会改变结论的量级，不是无害的改名。",
              "The population CCP is a model object while the frequency is a sample estimator; they correspond only under a particular partition and sampling design, and clipping genuinely turns an undefined $\\Delta v$ into a finite value, changing the magnitude of conclusions rather than merely renaming them."
            ],
            [
              "截断的目标是让第二步的策略评价残差变小，因此它属于第二步的工具。",
              "Clipping targets a smaller second-stage policy-evaluation residual, so it belongs to the second step.",
              false,
              "截断作用于**第一步概率**，其后果经对数几率与第二步限制传导；它并不以第二步残差为目标，残差小也不验证第一步概率是否可信。",
              "Clipping acts on the **first-stage probabilities**, and its consequences propagate through log-odds into the second-stage restrictions; it does not target the second-stage residual, and a small residual does not certify the first-stage probabilities."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.3** 解释：为什么 Hotz–Miller 反演能恢复一个**价值差**，却不能恢复**更换成本参数**？",
            "en": "**12.3** Explain why Hotz-Miller inversion recovers a value difference but not a replacement-cost parameter."
          },
          [
            [
              "反演给出的是总价值差 $v_1(x)-v_0(x)=\\log\\{\\frac{p_1(x)}{1-p_1(x)}\\}=u_1(x)-u_0(x)+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}V$：它把**当期成本差**与**重置里程的未来价值**加在一起，并不知道各占多少。命题还说明 CCP 只确定**相对**价值——给所有 $v_d$ 加同一常数不改变任何 CCP，公共水平也不被识别。要分离成本，需要第二步的线性限制与 $A(p,P)$ 的满列秩等额外结构。",
              "Inversion delivers the total value difference $v_1(x)-v_0(x)=\\log\\{\\frac{p_1(x)}{1-p_1(x)}\\}=u_1(x)-u_0(x)+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}V$: it **adds together** the current cost difference and the future value of resetting mileage without saying how much each contributes. The proposition also shows CCPs identify only **relative** values — adding a constant to every $v_d$ changes no CCP, so the common level is unidentified. Separating the cost requires extra structure: the second-stage linear restrictions and full column rank of $A(p,P)$.",
              true,
              "解析：Hotz–Miller 反演把 CCP 变成价值差 $v_1(x)-v_0(x)=\\log\\{\\frac{p_1(x)}{1-p_1(x)}\\}=u_1(x)-u_0(x)+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}V$。这是一个**标量方程**，右端把当期成本差 $u_1-u_0$ 与重置里程的未来价值 $\\beta\\{P_1-P_0\\}V$ 加在一起，方程只确定两者的**和**，不说各占多少。命题还说明 CCP 只确定**相对**价值：给所有 $v_d$ 加同一常数不改变任何 CCP，因此公共水平也不被识别。结论：要分离成本，需要第二步的线性限制与 $A(p,P)$ 的满列秩等额外结构。选项 1 归因于冲击分布未知，但本章**维护**单位尺度 Type-I 极值冲击，正是它给出对数几率反演；选项 2 归因于 $\\beta$ 不被识别，而识别命题把 $\\beta$ 与效用尺度、位置、冲击分布一同固定，即使 $\\beta$ 已知也只有一个方程；选项 3 说成本非线性进入价值函数，但在线性流效用 $u_d(x;\\theta)=z_d(x)^{\\top}\\theta$ 下成本线性进入，第二步限制也是线性的。",
              "Hotz-Miller inversion turns CCPs into a value difference, $v_1(x)-v_0(x)=\\log\\{\\frac{p_1(x)}{1-p_1(x)}\\}=u_1(x)-u_0(x)+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}V$. This is a single scalar equation whose right side adds the current cost difference $u_1-u_0$ to the future value of resetting mileage, $\\beta\\{P_1-P_0\\}V$, so it pins down only their sum and says nothing about how much each contributes. The proposition also shows that CCPs identify only relative values, since adding a constant to every $v_d$ changes no CCP, leaving the common level unidentified. Conclusion: separating the cost needs extra structure, namely the second-stage linear restrictions together with full column rank of $A(p,P)$. Option 1 blames an unknown shock distribution, but the chapter maintains unit-scale Type-I extreme-value shocks and that distribution is exactly what yields the log-odds inversion; option 2 blames $\\beta$, which the identification proposition fixes together with the utility scale, location, and shock distribution, and even a known $\\beta$ leaves only one equation; option 3 says the cost enters nonlinearly, yet under linear flow utility $u_d(x;\\theta)=z_d(x)^{\\top}\\theta$ the cost enters linearly and the second-stage restriction is linear too."
            ],
            [
              "因为冲击的分布未知，所以无法把概率换算成价值。",
              "Because the shock distribution is unknown, probabilities cannot be converted into values.",
              false,
              "本章**维护**单位尺度 Type-I 极值冲击；正是这个分布给出了对数几率反演与熵调整。障碍不是冲击分布未知，而是反演得到的是价值**差**且只是总和。",
              "The chapter **maintains** unit-scale Type-I extreme-value shocks; that distribution is exactly what yields the log-odds inversion and the entropy adjustment. The obstacle is not an unknown shock distribution but that inversion returns a value **difference**, and only a sum."
            ],
            [
              "因为贴现因子 $\\beta$ 不被识别，所以成本也不被识别。",
              "Because the discount factor $\\beta$ is not identified, the cost is not identified either.",
              false,
              "在本章的识别命题中 $\\beta$ 被**固定**（与效用尺度、位置和冲击分布一同维护），因此障碍不在 $\\beta$；即使 $\\beta$ 已知，单个 CCP 仍只给出当期成本与未来价值之和。",
              "In the chapter's identification proposition $\\beta$ is **fixed** (maintained together with the utility scale, location, and shock distribution), so $\\beta$ is not the obstacle; even with $\\beta$ known, a CCP still yields only the sum of the current cost and the future value."
            ],
            [
              "因为更换成本以**非线性**方式进入价值函数。",
              "Because the replacement cost enters the value function **nonlinearly**.",
              false,
              "在线性流效用 $u_d(x;\\theta)=z_d(x)^{\\top}\\theta$ 下成本是线性进入的，第二步限制本身也是线性的；问题在于反演只给一个方程，而方程左端把当期与未来两部分合在了一起。",
              "Under linear flow utility $u_d(x;\\theta)=z_d(x)^{\\top}\\theta$ the cost enters linearly and the second-stage restriction is itself linear; the issue is that inversion gives one equation whose left side aggregates the current and future components."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.4** 某个分类器在公交月度样本上把“保留”预测对了 $99.3\\%$。解释：为什么这个准确率可以掩盖一个很差的 CCP 第一步？",
            "en": "**12.4** A classifier predicts keep correctly for $99.3\\%$ of bus-months. Explain why this accuracy measure can conceal a poor CCP first stage."
          },
          [
            [
              "更换本来就很稀有，把所有观测都预测为“保留”就能得到高准确率，而小概率的更换概率可以被估得极差；结构价值恰恰由这些小概率**经对数几率**决定，而 $\\frac{\\partial\\Delta v}{\\partial p}=\\frac{1}{p(1-p)}$ 在 $p\\to0$ 时约为 $\\frac{1}{p}$，同样的概率误差会被放大成很大的价值差误差。",
              "Replacements are rare, so predicting keep everywhere already gives high accuracy while the small replacement probabilities can be estimated very poorly; structural values are driven by exactly those small probabilities **through the log-odds**, and $\\frac{\\partial\\Delta v}{\\partial p}=\\frac{1}{p(1-p)}$ is about $\\frac{1}{p}$ as $p\\to0$, so the same probability error is amplified into a much larger value-difference error.",
              true,
              "解析：更换是稀有事件，把全部公交月度都预测为“保留”就能得到 $99.3\\%$ 的准确率，所以准确率在**类别不平衡**下对更换类别的误差几乎不敏感，而被估得极差的正是小概率的更换概率。结构价值恰恰由这些小概率**经对数几率**决定，$\\Delta v=\\log\\{\\frac{p_1}{1-p_1}\\}$，其导数 $\\frac{\\partial\\Delta v}{\\partial p}=\\frac{1}{p(1-p)}$ 在 $p\\to0$ 时约为 $\\frac{1}{p}$，于是同样的概率误差在 $p$ 小时被放大成很大的价值差误差。结论：第一步诊断应盯住经对数几率之后的概率误差及其反事实传导，而不是总体准确率。选项 1 说这是样本内对样本外的问题，但即便报告样本外准确率，稀有性仍使该指标不敏感；选项 2 说准确率不区分两类，它确实混合了两类，但真正致命的是稀有性；选项 3 说应改用极大似然，换估计量也不会改变这个诊断指标的盲区。",
              "Replacements are rare, so predicting keep for every bus-month already yields $99.3\\%$ accuracy, which makes accuracy under class imbalance almost insensitive to errors on the replacement class — and the replacement probability is precisely the quantity estimated poorly. Structural values are driven by those small probabilities through the log-odds, $\\Delta v=\\log\\{\\frac{p_1}{1-p_1}\\}$, whose derivative $\\frac{\\partial\\Delta v}{\\partial p}=\\frac{1}{p(1-p)}$ behaves like $\\frac{1}{p}$ as $p\\to0$, so the same probability error is amplified into a much larger value-difference error. Conclusion: the first stage must be diagnosed on probability error after the log-odds transformation and on its propagation into the counterfactual, not on overall accuracy. Option 1 raises in-sample versus out-of-sample, but even an out-of-sample accuracy stays insensitive because the class is rare; option 2 notes that accuracy mixes the two classes, which is true but not the fatal feature, since rarity alone already delivers $99.3\\%$; option 3 proposes maximum likelihood instead of a classifier, yet changing the estimator does not remove the blind spot of an accuracy-based diagnostic."
            ],
            [
              "因为准确率是**样本内**指标，而我们需要样本外指标。",
              "Because accuracy is an **in-sample** measure while out-of-sample measures are needed.",
              false,
              "样本内与样本外是另一个议题；即便报告样本外准确率，类别稀有仍然使这个指标对更换概率的小误差**不敏感**。",
              "In-sample versus out-of-sample is a separate issue; even out-of-sample accuracy stays **insensitive** to small errors in the replacement probability because the class is rare."
            ],
            [
              "因为准确率没有区分“保留”与“更换”两类。",
              "Because accuracy does not distinguish the keep and replace classes.",
              false,
              "准确率确实把两类混在一起，但真正致命的是**稀有性**：把所有观测预测为保留即可拿到 $99.3\\%$，所以这个指标本身无法揭示更换概率的估计质量。",
              "Accuracy does mix the two classes, but the fatal feature is **rarity**: predicting keep everywhere already reaches $99.3\\%$, so the metric cannot reveal the quality of the estimated replacement probability."
            ],
            [
              "因为第一步应该用极大似然而不是分类器。",
              "Because the first stage should use maximum likelihood rather than a classifier.",
              false,
              "用什么估计量是次要的；只要诊断指标仍是准确率，换估计量也不会暴露小概率处的误差。问题在**诊断指标**与**对数几率放大**，不在估计方法的名字。",
              "Which estimator is used is secondary; as long as the diagnostic remains accuracy, changing the estimator will not expose error in the small probabilities. The problem lies in the **diagnostic** and in the **log-odds amplification**, not in the estimator's name."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.5** 当给定的政策对候选支付参数**并非最优**时，说明策略评价计算的到底是什么。",
            "en": "**12.5** State what policy evaluation computes when the supplied policy is not optimal for the candidate payoff parameters."
          },
          [
            [
              "它计算**固定策略价值** $V_\\theta^p=(I-\\beta P^p)^{-1}r_\\theta^p$，其中 $P^p(x,x')=\\sum_d p_d(x)P_d(x,x')$、$r_\\theta^p(x)=\\sum_d p_d(x)u_d(x;\\theta)+H(p)(x)$：也就是“永远执行这个（可能并非最优的）策略 $p$”的价值，而不是最优价值 $V_\\theta$。若 $p$ 不是 $\\theta$ 下的最优反应，一般有 $V_\\theta^p\\le V_\\theta$，差额就是执行该策略相对于最优行为的福利损失；策略改进步给出 $p'=\\Psi(\\theta,p)$。",
              "It computes the **fixed-policy value** $V_\\theta^p=(I-\\beta P^p)^{-1}r_\\theta^p$, where $P^p(x,x')=\\sum_d p_d(x)P_d(x,x')$ and $r_\\theta^p(x)=\\sum_d p_d(x)u_d(x;\\theta)+H(p)(x)$: the value of following this (possibly non-optimal) policy $p$ forever, not the optimal value $V_\\theta$. If $p$ is not the best response under $\\theta$, then $V_\\theta^p\\le V_\\theta$ in general, and the gap is the welfare loss of the policy relative to optimal behavior; one policy-improvement step gives $p'=\\Psi(\\theta,p)$.",
              true,
              "策略评价求解式 $(I-\\beta P^p)V=r^p$，它完全由**给定**的 $p$、$u$、$P$ 决定，不执行最大化；因此即使 $p$ 不是最优反应，价值仍然良定义且唯一。",
              "Policy evaluation solves $(I-\\beta P^p)V=r^p$, which is fully determined by the **given** $p$, $u$, and $P$ and performs no maximization; hence the value is well defined and unique even when $p$ is not a best response."
            ],
            [
              "它计算候选支付参数下的**最优**价值 $V_\\theta$，因为策略评价内部已经做了最大化。",
              "It computes the **optimal** value $V_\\theta$ under the candidate payoff parameters, because policy evaluation maximizes internally.",
              false,
              "策略评价**不**做最大化：它只解线性系统。要在给定 $\\theta$ 下得到最优价值，需要再做策略改进或直接解 Bellman 方程；两者的差正是非最优策略的福利损失。",
              "Policy evaluation does **not** maximize: it only solves a linear system. Getting the optimal value at a given $\\theta$ requires policy improvement or a direct Bellman solve; the difference between the two is exactly the welfare loss of the non-optimal policy."
            ],
            [
              "它是无效的：给定的政策不是最优反应时，$V_\\theta^p$ 没有定义。",
              "It is invalid: when the given policy is not a best response, $V_\\theta^p$ is undefined.",
              false,
              "只要 $P^p$ 行随机且 $\\beta\\in(0,1)$，$(I-\\beta P^p)^{-1}$ 就存在，$V_\\theta^p$ 对**任意**固定策略都有定义且唯一；非最优只意味着它不是最优值。",
              "As long as $P^p$ is row stochastic and $\\beta\\in(0,1)$, $(I-\\beta P^p)^{-1}$ exists and $V_\\theta^p$ is defined and unique for **any** fixed policy; being non-optimal only means it is not the optimal value."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.6** 解释：在改变更换成本之后仍**固定观测 CCP**，为什么回答的是错误的反事实问题？",
            "en": "**12.6** Explain why holding the observed CCP fixed after changing replacement cost answers the wrong counterfactual question."
          },
          [
            [
              "因为 $\\hat p$ 描述的是**观测环境**中的行为，它不是政策不变的原始对象。反事实政策必须满足 $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$：在新的 $u^{cf}$、$P^{cf}$ 下重新求最优反应并找不动点。把 $\\hat p$ 固定住，计算的是“在新支付下强迫旧行为”的价值，也就是一个固定策略评价，而不是政策对**最优**更换的影响。",
              "Because $\\hat p$ describes behavior in the **observed environment** and is not a policy-invariant primitive. The counterfactual policy must satisfy $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$: re-optimize the best response under the new $u^{cf}$ and $P^{cf}$ and find its fixed point. Holding $\\hat p$ fixed computes the value of forcing the old behavior under new payoffs — a fixed-policy evaluation — not the effect of the policy on **optimal** replacement.",
              true,
              "解析：CCP 是**行为**，不是政策不变的原始对象：$\\hat p$ 描述的是**观测环境**中的最优行为，环境一变它就会变。正确的反事实对象是 $p^{cf}$ 本身，必须解最优反应映射的不动点 $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$，即在新的 $u^{cf}$、$P^{cf}$ 下重新求最优反应。若把 $\\hat p$ 固定，计算的其实是“在新支付下强迫旧行为”的价值，也就是一个**固定策略评价**，而不是政策对**最优**更换的影响。结论：固定 $\\hat p$ 在逻辑上回答了另一个问题——即使 $\\hat p$ 恰好等于总体值也一样。选项 1 归因于抽样误差，而抽样误差是推断问题（应把第一步不确定性传导到最终目标），与这里的逻辑错误不同；选项 2 说反事实需要新数据，其实解 $p^{cf}=\\Psi(\\cdot)$ 或新的 Bellman 方程即可，不需要新数据；选项 3 说成本变化只影响转移概率，但成本是**当期支付**的一部分，直接进入价值差与最优反应。",
              "The CCP is behavior, not a policy-invariant primitive: $\\hat p$ describes optimal behavior in the observed environment and changes when the environment changes. The correct counterfactual object is $p^{cf}$ itself, obtained by solving the best-response fixed point $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$, that is by re-optimizing under the new $u^{cf}$ and $P^{cf}$. Holding $\\hat p$ fixed instead computes the value of forcing the old behavior under the new payoffs, which is a fixed-policy evaluation rather than the effect of the policy on optimal replacement. Conclusion: fixing $\\hat p$ answers a logically different question, and it would do so even if $\\hat p$ equalled the population value exactly. Option 1 attributes the error to sampling error, which is an inference problem handled by propagating first-stage uncertainty into the final target; option 2 says new data are required, whereas solving $p^{cf}=\\Psi(\\cdot)$ or the new Bellman equation suffices; option 3 says the cost change affects only transition probabilities, but the cost is part of the current payoff and enters the value difference and the best response directly."
            ],
            [
              "因为 $\\hat p$ 是估计出来的、带有抽样误差，所以固定它会错。",
              "Because $\\hat p$ is estimated with sampling error, so fixing it is wrong.",
              false,
              "抽样误差是一个**推断**问题（应通过把第一步不确定性传导到最终目标来处理）；即使 $\\hat p$ 恰好等于人口值，固定它在**逻辑上**仍然回答的是强迫旧行为的问题。",
              "Sampling error is an **inference** problem (handled by propagating first-stage uncertainty into the final target); even if $\\hat p$ equalled the population value exactly, fixing it would still answer the logically different question of forcing the old behavior."
            ],
            [
              "因为反事实需要新的观测数据才能计算。",
              "Because the counterfactual requires new data to be computed.",
              false,
              "反事实可以在维护模型内计算：解 $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$ 或直接解新的 Bellman 方程即可，不需要新数据；需要的只是**重新优化**。",
              "The counterfactual can be computed within the maintained model by solving $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$ or the new Bellman equation; no new data are needed, only **re-optimization**."
            ],
            [
              "因为更换成本的变化只影响转移概率，不影响 CCP。",
              "Because a change in replacement cost only affects transition probabilities, not the CCP.",
              false,
              "成本是**当期支付**的一部分，直接进入价值差与最优反应；它当然会改变最优 CCP。把它当成只作用于转移，正好颠倒了本章的机制。",
              "The cost is part of the **current payoff** and enters the value difference and the best response directly; it certainly changes the optimal CCP. Treating it as acting only on transitions inverts the chapter's mechanism."
            ]
          ]
        ],

        [
          "p",
          {
            "zh": "**推导**",
            "en": "**Derivation**"
          }
        ],
        [
          "q",
          {
            "zh": "**12.7** 对 $J+1$ 个动作推导反演式 $\\Delta v_d(x)=v_d(x)-v_0(x)=\\log p_d(x)-\\log p_0(x)$，并证明命题“CCP 识别相对选择专项价值”。",
            "en": "**12.7** Derive the inversion $\\Delta v_d(x)=v_d(x)-v_0(x)=\\log p_d(x)-\\log p_0(x)$ for $J+1$ actions and prove the proposition that CCPs identify relative choice-specific values."
          },
          [
            [
              "对每个非参照动作 $d=1,\\ldots,J$，用 $\\frac{p_d(x)}{p_0(x)}=\\frac{\\exp\\{v_d(x)\\}}{\\exp\\{v_0(x)\\}}$，因为共同的 softmax 分母 $\\sum_j\\exp\\{v_j(x)\\}$ 相消；取对数即得 $\\Delta v_d(x)=\\log p_d(x)-\\log p_0(x)$。所有 CCP 严格在 $(0,1)$ 内保证对数有定义，求和为 1 保证 $p_0>0$；$(J+1)$ 个动作给出 $J$ 个独立的几率比，因此 CCP 向量唯一确定全部价值差。若把同一常数 $c$ 加到所有 $v_d(x)$ 上，几率比与 CCP 都不变，所以**公共水平不被识别**——这正是命题的两部分。",
              "For each non-reference action $d=1,\\ldots,J$, use $\\frac{p_d(x)}{p_0(x)}=\\frac{\\exp\\{v_d(x)\\}}{\\exp\\{v_0(x)\\}}$, because the common softmax denominator $\\sum_j\\exp\\{v_j(x)\\}$ cancels; taking logs gives $\\Delta v_d(x)=\\log p_d(x)-\\log p_0(x)$. All CCPs strictly inside $(0,1)$ make the logs defined, and the probabilities summing to one guarantees $p_0>0$; the $(J+1)$ actions give $J$ independent odds ratios, so the CCP vector uniquely determines every value difference. Adding a common constant $c$ to all $v_d(x)$ leaves every odds ratio and every CCP unchanged, so the **common level is unidentified** — exactly the two halves of the proposition.",
              true,
              "关键是“共同分母相消”与“取对数”两步：几率比把价值差从指数里释放出来；而加同一常数不改变几率比，说明水平不可识别。$J+1$ 个动作提供 $J$ 个信息独立的差值方程。",
              "The two key steps are cancellation of the common denominator and taking logs: the odds ratio releases the value difference from the exponential, while invariance to a common additive constant shows the level is unidentified. The $J+1$ actions provide $J$ informationally independent difference equations."
            ],
            [
              "由 $\\frac{p_d(x)}{p_0(x)}=\\exp\\{v_d(x)-v_0(x)\\}$ 直接得到 $\\frac{p_d(x)}{p_0(x)}=v_d(x)-v_0(x)$，无需取对数。",
              "From $\\frac{p_d(x)}{p_0(x)}=\\exp\\{v_d(x)-v_0(x)\\}$ it follows directly that $\\frac{p_d(x)}{p_0(x)}=v_d(x)-v_0(x)$ without taking logs.",
              false,
              "这一步遗漏了**取对数**：指数关系 $\\frac{p_d}{p_0}=\\exp\\{\\Delta v_d\\}$ 只有在取对数后才变成 $\\Delta v_d=\\log p_d-\\log p_0$。少了对数，反演出的对象就不是价值差。",
              "This step omits **taking logs**: the exponential relation $\\frac{p_d}{p_0}=\\exp\\{\\Delta v_d\\}$ becomes $\\Delta v_d=\\log p_d-\\log p_0$ only after a log transform. Without it the inverted object is not the value difference."
            ],
            [
              "把参照动作的价值归一化为 $v_0(x)=0$，就可以同时识别价值差与公共水平。",
              "Normalizing the reference value to $v_0(x)=0$ identifies both the value differences and the common level.",
              false,
              "令 $v_0(x)=0$ 只是选定了一个计算基准；它把“相对”价值变成了“以参照动作为零”的相对量，仍然**没有**任何 CCP 信息来确定所有选择专项价值共享的那个水平。归一化消除的是记法冗余，不是识别问题。",
              "Setting $v_0(x)=0$ merely picks a computational baseline; it converts relative values into values measured from the reference action and still uses **no** CCP information to pin down the level shared by all choice-specific values. The normalization removes notational redundancy, not the identification problem."
            ],
            [
              "因为 $J+1$ 个动作只有 $J$ 个独立概率，方程数少于未知量个数，所以 CCP 无法识别任何价值差。",
              "Because $J+1$ actions give only $J$ independent probabilities, there are fewer equations than unknowns, so CCPs identify no value difference at all.",
              false,
              "未知量是 $J$ 个**价值差** $\\Delta v_d$（水平已按惯例归一），而 $J$ 个非参照动作恰好提供 $J$ 个独立的几率比方程，方程数等于待识别的差值个数；真正不被识别的是公共水平，不是差值。",
              "The unknowns are the $J$ **value differences** $\\Delta v_d$ (the level being normalized by convention), and the $J$ non-reference actions supply exactly $J$ independent odds-ratio equations, matching the number of differences to identify; what is unidentified is the common level, not the differences."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.8** 把最后那个格子的 Wilson 区间 $[0.0385,0.2806]$ 通过对数几率变换，并核对 $\\widehat{\\Delta v}=\\log\\{\\frac{\\frac{3}{27}}{\\frac{24}{27}}\\}=-2.0794$ 与变换后区间 $[-3.2173,-0.9416]$。",
            "en": "**12.8** Transform the final-bin Wilson interval $[0.0385,0.2806]$ through log-odds and verify $\\widehat{\\Delta v}=\\log\\{\\frac{\\frac{3}{27}}{\\frac{24}{27}}\\}=-2.0794$ and the transformed interval $[-3.2173,-0.9416]$."
          },
          [
            [
              "$\\frac{3}{27}=\\frac{1}{9}$，故 $\\widehat{\\Delta v}=\\log\\{\\frac{\\frac{3}{27}}{\\frac{24}{27}}\\}=\\log(\\frac{1}{8})=-\\log 8=-2.0794$。对数几率 $\\Delta v(p)=\\log[\\frac{p}{1-p}]$ 是 $p$ 的**单调增**函数，所以 Wilson 区间的两个端点分别映射到变换后区间的端点：$\\log(\\frac{0.0385}{0.9615})=-3.2173$（用未四舍五入的端点 $0.038518$）与 $\\log(\\frac{0.2806}{0.7194})=-0.9416$。因此变换后区间为 $[-3.2173,-0.9416]$；它是**一个合并单元格的描述性变换区间**，不是更换成本参数的置信区间。",
              "$\\frac{3}{27}=\\frac{1}{9}$, so $\\widehat{\\Delta v}=\\log\\{\\frac{\\frac{3}{27}}{\\frac{24}{27}}\\}=\\log(\\frac{1}{8})=-\\log 8=-2.0794$. The log-odds $\\Delta v(p)=\\log[\\frac{p}{1-p}]$ is **monotone increasing** in $p$, so the two Wilson endpoints map to the endpoints of the transformed interval: $\\log(\\frac{0.0385}{0.9615})=-3.2173$ (using the unrounded endpoint $0.038518$) and $\\log(\\frac{0.2806}{0.7194})=-0.9416$. The transformed interval is therefore $[-3.2173,-0.9416]$; it is a **descriptive transformed interval for one pooled cell**, not a confidence interval for a replacement-cost parameter.",
              true,
              "单调变换保持区间的端点对应关系，所以只需把两个 Wilson 端点代入 $\\log[\\frac{p}{1-p}]$。核对 $\\log(\\frac{1}{8})=-2.0794$ 与两个端点值即可确认原文的三个数。",
              "A monotone transform preserves the endpoint correspondence, so it suffices to substitute the two Wilson endpoints into $\\log[\\frac{p}{1-p}]$. Checking $\\log(\\frac{1}{8})=-2.0794$ and the two endpoint values confirms the source's three numbers."
            ],
            [
              "变换后区间是 $[-0.9416,-3.2173]$，因为较小的概率对应较大的对数几率。",
              "The transformed interval is $[-0.9416,-3.2173]$, because a smaller probability corresponds to a larger log-odds.",
              false,
              "方向说反了：$\\log[\\frac{p}{1-p}]$ 随 $p$ **递增**，所以较小的概率 $0.0385$ 给出**更小**的对数值 $-3.2173$。区间端点不能交换，否则违反单调性。",
              "The direction is reversed: $\\log[\\frac{p}{1-p}]$ **increases** in $p$, so the smaller probability $0.0385$ gives the **smaller** value $-3.2173$. The endpoints cannot be swapped without violating monotonicity."
            ],
            [
              "$\\widehat{\\Delta v}=+2.0794$，因为 $\\frac{24}{3}=8$ 且 $\\log 8=2.0794$。",
              "$\\widehat{\\Delta v}=+2.0794$, because $\\frac{24}{3}=8$ and $\\log 8=2.0794$.",
              false,
              "$\\frac{24}{3}=8$ 算的是**保留对更换**的比值，即 $\\frac{p_0}{p_1}$；更换对保留的价值差是 $\\log(\\frac{p_1}{p_0})=\\log(\\frac{1}{8})=-2.0794$。取错分子分母会得到一个符号相反的答案。",
              "$\\frac{24}{3}=8$ is the **keep-to-replace** ratio $\\frac{p_0}{p_1}$; the replacement-versus-keep value difference is $\\log(\\frac{p_1}{p_0})=\\log(\\frac{1}{8})=-2.0794$. Using the wrong numerator gives an answer with the opposite sign."
            ],
            [
              "因为这个区间是对数几率变换得到的，所以它就是更换成本参数的 $95\\%$ 置信区间。",
              "Because the interval comes from a log-odds transform, it is a $95\\%$ confidence interval for the replacement-cost parameter.",
              false,
              "变换只把一个**合并单元格的频率区间**搬到价值差刻度上；它没有包含第一步的模型、第二步的限制，也没有把该参数与未来价值分离，所以不能读成成本参数的置信区间。",
              "The transform merely moves a **pooled-cell frequency interval** onto the value-difference scale; it involves neither a first-stage model nor a second-stage restriction and does not separate the cost from future value, so it cannot be read as a confidence interval for the cost parameter."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.9** 用 Neumann 级数证明固定策略价值的唯一性命题，并解释第 $s$ 项的含义。",
            "en": "**12.9** Prove the unique fixed-policy value proposition using the Neumann series and interpret the $s$th term."
          },
          [
            [
              "因为 $P^p$ 行随机，$\\rho(P^p)=1$，故 $\\rho(\\beta P^p)=\\beta<1$，于是 $(I-\\beta P^p)^{-1}=\\sum_{s=0}^{\\infty}\\beta^s(P^p)^s$ 收敛；把它作用到 $V=r^p+\\beta P^pV$ 两侧即得 $V=(I-\\beta P^p)^{-1}r_\\theta^p$，且逆算子存在唯一，故解唯一。第 $s$ 项 $\\beta^s(P^p)^s r_\\theta^p(x)$ 的含义是：状态从现在出发按固定策略 $p$ 经过 $s$ 期传播到分布 $(P^p)^s(x,\\cdot)$ 后，在那一期获得的期望回报（当期效用加熵 $H(p)$）的贴现值；求和就是沿未来状态分布的贴现流。",
              "Because $P^p$ is row stochastic, $\\rho(P^p)=1$, hence $\\rho(\\beta P^p)=\\beta<1$, so $(I-\\beta P^p)^{-1}=\\sum_{s=0}^{\\infty}\\beta^s(P^p)^s$ converges; applying it to $V=r^p+\\beta P^pV$ gives $V=(I-\\beta P^p)^{-1}r_\\theta^p$, and since the inverse exists and is unique the solution is unique. The $s$th term $\\beta^s(P^p)^s r_\\theta^p(x)$ is the discounted expected return (current utility plus entropy $H(p)$) earned in period $s$, where $(P^p)^s(x,\\cdot)$ propagates the state forward $s$ periods under the fixed policy $p$; the sum is the discounted flow along the future state distributions.",
              true,
              "证明只用两件事：行随机矩阵的谱半径为 1，以及 $\\rho(\\beta P^p)=\\beta<1$ 使 Neumann 级数收敛。解释第 $s$ 项时要把**状态传播** $(P^p)^s$ 与**当期回报** $r^p$（含熵）分开说清楚。",
              "The proof uses only two facts: a row-stochastic matrix has spectral radius one, and $\\rho(\\beta P^p)=\\beta<1$ makes the Neumann series converge. Interpreting the $s$th term requires separating **state propagation** $(P^p)^s$ from the **one-period return** $r^p$ (including entropy)."
            ],
            [
              "Neumann 级数给出的是**最优**价值 $V_\\theta$，因为逐项传播已经隐含了对动作的最大化。",
              "The Neumann series gives the **optimal** value $V_\\theta$, because term-by-term propagation already implies maximization over actions.",
              false,
              "级数里的 $P^p$ 与 $r^p$ 都由**固定**策略 $p$ 构造，没有任何 $\\max_d$ 或 $\\Psi$ 运算；它算的是固定策略价值。最优价值需要策略改进或直接解 Bellman 方程。",
              "Both $P^p$ and $r^p$ in the series are built from the **fixed** policy $p$ and involve no $\\max_d$ or $\\Psi$; the series computes the fixed-policy value. The optimal value requires policy improvement or a direct Bellman solve."
            ],
            [
              "级数收敛要求 $P^p$ 是**对称**矩阵，否则 $(I-\\beta P^p)^{-1}$ 可能不存在。",
              "Convergence of the series requires $P^p$ to be **symmetric**; otherwise $(I-\\beta P^p)^{-1}$ may fail to exist.",
              false,
              "收敛只需要行随机性与 $\\beta\\in(0,1)$：任何矩阵都满足 $\\rho(\\beta P^p)=\\beta\\rho(P^p)\\le\\beta<1$，对称性完全不需要。",
              "Convergence needs only row stochasticity and $\\beta\\in(0,1)$: for any matrix $\\rho(\\beta P^p)=\\beta\\rho(P^p)\\le\\beta<1$, and symmetry is not required at all."
            ],
            [
              "第 $s$ 项只包含当期效用 $\\sum_d p_d(x)u_d(x)$，熵项 $H(p)$ 不属于级数。",
              "The $s$th term contains only the current utility $\\sum_d p_d(x)u_d(x)$, and the entropy term $H(p)$ is not part of the series.",
              false,
              "熵项是期望单期回报 $r^p(x)=\\sum_d p_d(x)u_d(x;\\theta)+H(p)(x)$ 的一部分，因此在每一期的项里都以 $\\beta^s(P^p)^s H(p)$ 的形式出现，不能省略。",
              "The entropy term is part of the expected one-period return $r^p(x)=\\sum_d p_d(x)u_d(x;\\theta)+H(p)(x)$ and therefore appears in every period's term as $\\beta^s(P^p)^s H(p)$; it cannot be dropped."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.10** 从 $V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ 出发，为“固定更换成本加线性里程斜率”的二元更换模型推导矩阵 $A(p,P)$。",
            "en": "**12.10** Starting from $V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$, derive the matrix $A(p,P)$ for a binary replacement model with a fixed cost and a linear mileage slope."
          },
          [
            [
              "取 $d\\in\\{0,1\\}$、$\\theta=(\\theta_0,\\theta_1)$，令固定更换成本进入 $u_1(x)=-\\theta_0$、里程斜率进入 $u_0(x)=-\\theta_1x$，即 $z_1(x)=(-1,0)$、$z_0(x)=(0,-x)$。则 $Z^p(x)=\\big(-p_1(x),\\,-p_0(x)x\\big)$，而 $V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ 对 $\\theta$ 仿射。第二条限制为 $\\delta(x)=\\log\\frac{p_1(x)}{p_0(x)}=-\\theta_0+\\theta_1x+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}V_\\theta^p$。对 $\\theta$ 求导得 $A(x,\\cdot)=\\big[-1,\\,x\\big]+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}(I-\\beta P^p)^{-1}\\big[-p_1(\\cdot),\\,-p_0(\\cdot)(\\cdot)\\big]$，常数项为 $b(x)=\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}(I-\\beta P^p)^{-1}H(p)$。第二项记录继续价值对 $\\theta$ 的**内生响应**，不能省略。",
              "Take $d\\in\\{0,1\\}$ and $\\theta=(\\theta_0,\\theta_1)$, with the fixed replacement cost entering $u_1(x)=-\\theta_0$ and the mileage slope entering $u_0(x)=-\\theta_1x$, so $z_1(x)=(-1,0)$ and $z_0(x)=(0,-x)$. Then $Z^p(x)=\\big(-p_1(x),\\,-p_0(x)x\\big)$, and $V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ is affine in $\\theta$. The second restriction is $\\delta(x)=\\log\\frac{p_1(x)}{p_0(x)}=-\\theta_0+\\theta_1x+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}V_\\theta^p$. Differentiating in $\\theta$ gives $A(x,\\cdot)=\\big[-1,\\,x\\big]+\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}(I-\\beta P^p)^{-1}\\big[-p_1(\\cdot),\\,-p_0(\\cdot)(\\cdot)\\big]$, with constant term $b(x)=\\beta\\{P_1(x,\\cdot)-P_0(x,\\cdot)\\}(I-\\beta P^p)^{-1}H(p)$. The second term records the **endogenous response** of continuation value to $\\theta$ and cannot be dropped.",
              true,
              "推导由三步组成：写出 $z_d$ 使 $u_d=z_d^{\\top}\\theta$；用 $Z^p\\theta$ 把 $V^p$ 对 $\\theta$ 的仿射性显式化；对第二条限制求导。导数的第一块是当期效用差 $[-1,x]$，第二块是 $\\beta(P_1-P_0)(I-\\beta P^p)^{-1}Z^p$。",
              "The derivation has three steps: write $z_d$ so that $u_d=z_d^{\\top}\\theta$; use $Z^p\\theta$ to make the affine dependence of $V^p$ on $\\theta$ explicit; differentiate the second restriction. The derivative's first block is the current utility difference $[-1,x]$, the second is $\\beta(P_1-P_0)(I-\\beta P^p)^{-1}Z^p$."
            ],
            [
              "$A$ 的第 $x$ 行就是当期效用差的导数 $[-1,\\,x]$，因为继续价值 $V_\\theta^p$ 不依赖 $\\theta$。",
              "Row $x$ of $A$ is just the derivative of the current utility difference, $[-1,\\,x]$, because the continuation value $V_\\theta^p$ does not depend on $\\theta$.",
              false,
              "$V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ 明确**依赖** $\\theta$，所以 $\\beta(P_1-P_0)V_\\theta^p$ 也依赖 $\\theta$；丢掉这一项等于假设参数不改变未来价值，会低估设计变异并导致错误的识别结论。",
              "$V_\\theta^p=(I-\\beta P^p)^{-1}\\{Z^p\\theta+H(p)\\}$ **does** depend on $\\theta$, so $\\beta(P_1-P_0)V_\\theta^p$ depends on $\\theta$ too; dropping it assumes parameters do not change future values, understates design variation, and leads to wrong identification conclusions."
            ],
            [
              "第二块应为 $\\beta P^p(I-\\beta P^p)^{-1}H(p)$，因为未来价值按策略诱导转移 $P^p$ 传播。",
              "The second block should be $\\beta P^p(I-\\beta P^p)^{-1}H(p)$, because future values propagate through the policy-induced transition $P^p$.",
              false,
              "价值差限制里出现的是**动作专项**转移之差 $P_1(x,\\cdot)-P_0(x,\\cdot)$，而不是混合后的 $P^p$；$P^p$ 只出现在 $(I-\\beta P^p)^{-1}$ 中，且 $H(p)$ 属于常数项 $b$，不进 $A$。",
              "The value-difference restriction features the **action-specific** transition difference $P_1(x,\\cdot)-P_0(x,\\cdot)$, not the mixture $P^p$; $P^p$ appears only inside $(I-\\beta P^p)^{-1}$, and $H(p)$ belongs to the constant term $b$, not to $A$."
            ],
            [
              "每个状态的 $A$ 行都相同，等于 $[-1,\\,\\bar x]$，其中 $\\bar x$ 是平均里程。",
              "Every state's row of $A$ is identical, equal to $[-1,\\,\\bar x]$ with $\\bar x$ the average mileage.",
              false,
              "里程斜率项是 $\\theta_1x$，所以第 $x$ 行含 $x$ 本身；行间**必须**有差异，否则设计矩阵退化、$A$ 不满秩，$\\theta$ 也就无法识别。",
              "The mileage-slope term is $\\theta_1x$, so row $x$ contains $x$ itself; rows **must** differ across states, otherwise the design degenerates, $A$ loses full column rank, and $\\theta$ cannot be identified."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.11** 证明线性 CCP 表示的识别命题，并构造一个使 $A$ 的列共线的两参数例子。",
            "en": "**12.11** Prove the identification proposition for the linear CCP representation and construct a two-parameter example in which the columns of $A$ are collinear."
          },
          [
            [
              "若 $A(p^\\star,\\mathcal P^\\star)$ 满列秩，线性系统 $A\\theta=\\delta-b$ 至多有一个解，故 $\\theta$ 在维护模型内点识别；若存在 $a\\ne0$ 使 $Aa=0$，且 $\\theta$ 与 $\\theta+a$ 均可容许，且 $\\theta$ 与 $\\theta+a$ 均可容许，则 $A(\\theta+a)=A\\theta$，两组参数给出**完全相同**的价值差与 CCP，无法区分。共线例子：两个状态、$\\theta=(\\theta_0,\\theta_1)$，取 $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$，第二列恰为第一列的 $2$ 倍，$a=(-2,1)^{\\top}$ 满足 $Aa=0$；此时 CCP 只能识别组合 $\\theta_0+2\\theta_1$，在不受限的 $\\theta\\in\\mathbb R^2$ 下在不受限的 $\\theta\\in\\mathbb R^2$ 下识别集是一条直线而不是一个点。",
              "If $A(p^\\star,\\mathcal P^\\star)$ has full column rank, the linear system $A\\theta=\\delta-b$ has at most one solution, so $\\theta$ is point identified within the maintained model; if some $a\\ne0$ satisfies $Aa=0$, and both $\\theta$ and $\\theta+a$ are admissible, and both $\\theta$ and $\\theta+a$ are admissible, then $A(\\theta+a)=A\\theta$, and the two parameter vectors produce **identical** value differences and CCPs and cannot be distinguished. Collinear example: two states and $\\theta=(\\theta_0,\\theta_1)$ with $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$; the second column is exactly twice the first, $a=(-2,1)^{\\top}$ satisfies $Aa=0$, and the CCPs identify only the combination $\\theta_0+2\\theta_1$, so with unrestricted $\\theta\\in\\mathbb R^2$ the identified set is a line rather than a point.",
              true,
              "证明就是把“线性系统有唯一解”与“零空间非平凡”两件事分别对上识别与不识别。构造共线只需让两列成比例，例如第二列为第一列的 $2$ 倍，此时唯一的识别对象是列的线性组合 $\\theta_0+2\\theta_1$。",
              "The proof pairs the two linear-algebra facts with the two identification conclusions. Constructing collinearity only requires proportional columns, e.g. the second twice the first; the sole identified object is then the combination $\\theta_0+2\\theta_1$."
            ],
            [
              "只要状态数不少于参数个数，$A$ 就自动满列秩，因此 $\\theta$ 总是被识别。",
              "As long as the number of states is at least the number of parameters, $A$ automatically has full column rank, so $\\theta$ is always identified.",
              false,
              "行数不少于列数只是**必要条件**；满列秩还要求列之间线性无关。上面的 $2\\times2$ 例子行数等于列数却仍然秩亏，说明计数不能替代秩条件。",
              "Having at least as many rows as columns is only **necessary**; full column rank additionally requires linearly independent columns. The $2\\times2$ example above has equal rows and columns yet is rank deficient, showing that counting cannot substitute for the rank condition."
            ],
            [
              "若 $Aa=0$ 有非零解，则 $\\theta$ 的任何分量都不被识别。",
              "If $Aa=0$ has a nonzero solution, then no component of $\\theta$ is identified.",
              false,
              "零空间非平凡意味着识别集是一条直线，直线上的**某个线性组合**（与零空间正交的方向）仍然被识别；例如 $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$ 时 $\\theta_0+2\\theta_1$ 完全确定，只有沿 $(-2,1)$ 方向的分量不可识别。",
              "A nontrivial null space means the identified set is a line, and some **linear combination** (the direction orthogonal to the null space) is still identified; for $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$ the combination $\\theta_0+2\\theta_1$ is fully determined and only the component along $(-2,1)$ is unidentified."
            ],
            [
              "共线只会影响第二步的最小距离目标值，不会影响 CCP，因此对识别没有后果。",
              "Collinearity affects only the value of the second-stage minimum-distance objective and not the CCPs, so it has no identification consequence.",
              false,
              "共线正意味着存在 $a\\ne0$ 使 $A(\\theta+a)=A\\theta$，于是**同一组 CCP 与价值差**由两组参数产生；识别失败恰恰来自这种观测等价，与目标值的大小无关。",
              "Collinearity means there is an $a\\ne0$ with $A(\\theta+a)=A\\theta$, so **the same CCPs and value differences** arise from two parameter vectors; identification fails through exactly this observational equivalence, independently of the objective's value."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.12** 推导两步估计的展开式 $0\\approx\\hat g_N(\\theta_0,\\eta_0)+G_\\theta(\\hat\\theta-\\theta_0)+G_\\eta(\\hat\\eta-\\eta_0)$，并指出把第一步 CCP 当作已知时被省略的项。",
            "en": "**12.12** Derive the two-step expansion $0\\approx\\hat g_N(\\theta_0,\\eta_0)+G_\\theta(\\hat\\theta-\\theta_0)+G_\\eta(\\hat\\eta-\\eta_0)$ and identify the term omitted when first-stage CCPs are treated as known."
          },
          [
            [
              "把样本条件 $\\hat g_N(\\hat\\theta,\\hat\\eta)=0$ 在总体值 $(\\theta_0,\\eta_0)$ 处一阶展开得 $0\\approx\\hat g_N(\\theta_0,\\eta_0)+G_\\theta(\\hat\\theta-\\theta_0)+G_\\eta(\\hat\\eta-\\eta_0)$，其中 $G_\\theta=\\frac{\\partial g}{\\partial\\theta'}$、$G_\\eta=\\frac{\\partial g}{\\partial\\eta'}$；解出 $\\hat\\theta-\\theta_0\\approx-G_\\theta^{-1}\\{\\hat g_N(\\theta_0,\\eta_0)+G_\\eta(\\hat\\eta-\\eta_0)\\}$。若把第一步当作**已知**，就等于丢掉 $G_\\eta(\\hat\\eta-\\eta_0)$——即生成的 CCP 与转移估计误差向支付估计的传导。$\\hat\\eta$ 虽然一致，这一项在 $\\sqrt N$ 阶上并不消失，而且在对数几率导数 $\\frac{1}{p(1-p)}$ 很大处会被放大。",
              "Expand the sample condition $\\hat g_N(\\hat\\theta,\\hat\\eta)=0$ around the population values $(\\theta_0,\\eta_0)$ to first order: $0\\approx\\hat g_N(\\theta_0,\\eta_0)+G_\\theta(\\hat\\theta-\\theta_0)+G_\\eta(\\hat\\eta-\\eta_0)$, where $G_\\theta=\\frac{\\partial g}{\\partial\\theta'}$ and $G_\\eta=\\frac{\\partial g}{\\partial\\eta'}$; solving gives $\\hat\\theta-\\theta_0\\approx-G_\\theta^{-1}\\{\\hat g_N(\\theta_0,\\eta_0)+G_\\eta(\\hat\\eta-\\eta_0)\\}$. Treating the first stage as **known** drops $G_\\eta(\\hat\\eta-\\eta_0)$ — the transmission of generated CCP and transition error into the payoff estimate. Even though $\\hat\\eta$ is consistent, this term does not vanish at order $\\sqrt N$, and it is amplified where the log-odds derivative $\\frac{1}{p(1-p)}$ is large.",
              true,
              "展开式把估计误差分成三块：样本矩波动、参数直接响应、以及第一步生成对象误差的传导。已知第一步只删掉第三块 $G_\\eta(\\hat\\eta-\\eta_0)$，而一致性并不使它在 $\\sqrt N$ 阶上为零。",
              "The expansion splits estimation error into three pieces: sample-moment fluctuation, direct parameter response, and transmission of first-stage generated-object error. Treating the first stage as known deletes only the third piece $G_\\eta(\\hat\\eta-\\eta_0)$, and consistency does not make it zero at order $\\sqrt N$."
            ],
            [
              "被省略的项是 $G_\\theta(\\hat\\theta-\\theta_0)$，因为已知第一步后不再需要参数的一阶条件。",
              "The omitted term is $G_\\theta(\\hat\\theta-\\theta_0)$, because the parameter's first-order condition is no longer needed once the first stage is known.",
              false,
              "$G_\\theta(\\hat\\theta-\\theta_0)$ 是**参数**对样本条件的直接影响，任何情形下都保留；已知第一步只能删除生成对象那一项 $G_\\eta(\\hat\\eta-\\eta_0)$。",
              "$G_\\theta(\\hat\\theta-\\theta_0)$ is the **parameter's** direct effect on the sample condition and is retained in every case; knowing the first stage can only delete the generated-object term $G_\\eta(\\hat\\eta-\\eta_0)$."
            ],
            [
              "被省略的只是一阶展开的余项，因此当样本足够大时已知第一步的方差计算仍然正确。",
              "What is omitted is only the remainder of the first-order expansion, so the known-first-stage variance formula is still correct in large samples.",
              false,
              "省略的是**一阶项** $G_\\eta(\\hat\\eta-\\eta_0)$，它与主项同阶，不是余项；它对应的方差贡献不会随 $N$ 消失，因此在稀疏格子处会被严重低估。",
              "The omitted object is the **first-order term** $G_\\eta(\\hat\\eta-\\eta_0)$, which is of the same order as the leading term, not a remainder; its variance contribution does not vanish with $N$ and is badly understated in sparse cells."
            ],
            [
              "因为 $\\hat\\eta$ 是一致的，所以 $G_\\eta(\\hat\\eta-\\eta_0)$ 依概率趋于零，可以在 $\\sqrt N$ 意义下省略。",
              "Because $\\hat\\eta$ is consistent, $G_\\eta(\\hat\\eta-\\eta_0)$ converges in probability to zero and can be neglected at order $\\sqrt N$.",
              false,
              "一致性说的是 $\\hat\\eta\\to\\eta_0$，但 $\\sqrt N(\\hat\\eta-\\eta_0)$ 收敛到一个**非退化**分布；因此 $G_\\eta(\\hat\\eta-\\eta_0)$ 的 $\\sqrt N$ 缩放极限非零，正是需要传导到最终方差里的项。",
              "Consistency says $\\hat\\eta\\to\\eta_0$, but $\\sqrt N(\\hat\\eta-\\eta_0)$ converges to a **non-degenerate** distribution; hence the $\\sqrt N$-scaled limit of $G_\\eta(\\hat\\eta-\\eta_0)$ is nonzero and is exactly the term that must be propagated into the final variance."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.13** 写出 NPL 的不动点条件，并解释为什么 $\\theta^{(k)}$ 变化很小**并不**意味着策略残差很小。",
            "en": "**12.13** Write the NPL fixed-point conditions and explain why a small change in $\\theta^{(k)}$ does not imply a small policy residual."
          },
          [
            [
              "NPL 不动点 $(\\theta^\\star,p^\\star)$ 由两条条件定义：$\\theta^\\star=\\arg\\max_\\theta Q_N(\\theta,p^\\star)$（参数在给定政策下最大化伪似然）与 $p^\\star=\\Psi(\\theta^\\star,p^\\star)$（政策在模型最优反应映射下自我复制）。算法是**分块**更新：$\\theta^{(k)}$ 可能几乎不动（例如 $Q_N$ 在 $\\theta$ 方向很平坦，或参数步已收敛），而 $p$ 仍远离给定 $\\theta$ 的最优反应。两条残差是不同的对象，因此必须显式报告 $\\lVert p^{(k)}-\\Psi(\\theta^{(k)},p^{(k)})\\rVert_\\infty$，不能从参数序列的稳定性推断政策不动点。",
              "The NPL fixed point $(\\theta^\\star,p^\\star)$ is defined by two conditions: $\\theta^\\star=\\arg\\max_\\theta Q_N(\\theta,p^\\star)$ (the parameter maximizes the pseudo-likelihood given the policy) and $p^\\star=\\Psi(\\theta^\\star,p^\\star)$ (the policy reproduces itself under the model's best-response map). The algorithm updates **blockwise**: $\\theta^{(k)}$ may barely move (for instance when $Q_N$ is flat in $\\theta$, or the parameter step has converged) while $p$ remains far from the best response to the given $\\theta$. The two residuals are different objects, so $\\lVert p^{(k)}-\\Psi(\\theta^{(k)},p^{(k)})\\rVert_\\infty$ must be reported explicitly; policy fixed-point convergence cannot be inferred from stability of the parameter sequence.",
              true,
              "不动点有两条独立条件，算法也是分块迭代；参数方向收敛与政策方向收敛是两件事，$Q_N$ 在 $\\theta$ 方向的平坦或参数步的停滞都会让 $\\theta$ 几乎不变而政策残差依然很大。",
              "The fixed point has two independent conditions and the algorithm iterates blockwise; convergence in the parameter direction and in the policy direction are distinct, and either a flat $Q_N$ in $\\theta$ or a stalled parameter step can leave $\\theta$ nearly unchanged while the policy residual stays large."
            ],
            [
              "因为 $\\Psi$ 连续，$\\theta^{(k)}$ 的小变化必然使 $\\Psi(\\theta^{(k)},p^{(k)})$ 变化很小，所以策略残差也小。",
              "Because $\\Psi$ is continuous, a small change in $\\theta^{(k)}$ necessarily makes $\\Psi(\\theta^{(k)},p^{(k)})$ change little, so the policy residual is also small.",
              false,
              "连续性只给出“$\\theta$ 变化小 $\\Rightarrow$ 最优反应变化小”，但残差衡量的是**当前政策**与最优反应之差，不是两期最优反应之差。$p^{(k)}$ 完全可以停在远离 $\\Psi(\\theta^{(k)},p^{(k)})$ 的地方。",
              "Continuity only gives that a small $\\theta$ change implies a small change in the best response, but the residual measures the gap between the **current policy** and the best response, not the change in the best response across iterations. $p^{(k)}$ can sit far from $\\Psi(\\theta^{(k)},p^{(k)})$."
            ],
            [
              "NPL 不动点只要求 $Q_N$ 对 $\\theta$ 的一阶条件成立，政策方程只是计算 $p^{(k)}$ 的中间步骤。",
              "The NPL fixed point only requires the first-order condition of $Q_N$ in $\\theta$; the policy equation is merely an intermediate step for computing $p^{(k)}$.",
              false,
              "伪似然的一阶条件只对应第一条；若不同时满足 $p=\\Psi(\\theta,p)$，算法停在一个参数最优但不是政策最优反应的点上，这正是 NPL 需要报告的第二种残差。",
              "The pseudo-likelihood first-order condition corresponds only to the first line; without $p=\\Psi(\\theta,p)$ the algorithm stops where the parameter is optimal but the policy is not a best response, which is exactly the second residual NPL must report."
            ],
            [
              "策略残差可以直接由 $\\lVert\\theta^{(k)}-\\theta^{(k-1)}\\rVert$ 读出，因此无需另行计算。",
              "The policy residual can be read directly from $\\lVert\\theta^{(k)}-\\theta^{(k-1)}\\rVert$, so no separate computation is needed.",
              false,
              "参数步长是**参数空间**的距离，策略残差是**政策空间**的距离 $\\lVert p-\\Psi(\\theta,p)\\rVert_\\infty$；两者量纲与含义都不同，只有当最优反应映射的局部 Lipschitz 界已知时才能相互约束。",
              "The parameter step is a distance in **parameter space** while the policy residual is a distance in **policy space** $\\lVert p-\\Psi(\\theta,p)\\rVert_\\infty$; they differ in units and meaning, and can bound each other only if a local Lipschitz bound for the best-response map is known."
            ]
          ]
        ],

        [
          "p",
          {
            "zh": "**计算与可复现性**",
            "en": "**Computation and reproducibility**"
          }
        ],
        [
          "q",
          {
            "zh": "**12.14** 运行 `tests/python/test_ch15_ccp.py`，把每个测试对应到**反演、转移构造、策略评价、策略改进**或**边界敏感性**之一。",
            "en": "**12.14** Run `tests/python/test_ch15_ccp.py` and match each test to inversion, transition construction, policy evaluation, policy improvement, or boundary sensitivity."
          },
          [
            [
              "测试覆盖五类对象：**反演**（对数几率往返、$v_1-v_0=\\log[\\frac{p_1}{1-p_1}]$ 与 softmax 的一致性）、**转移构造**（$P^p$ 行随机并按 $P^p=\\sum_d p_d P_d$ 由行动转移混合）、**策略评价**（线性系统 $V=(I-\\beta P^p)^{-1}r^p$ 的残差）、**策略改进/策略迭代**（最优反应给出的 $p_1^\\star$ 与残差低于 $6\\times10^{-17}$）、**边界敏感性**（零频率与截断规则下的对数几率）。这套测试验证的是变换与策略评价，**不估计**任何支付参数。",
              "The suite covers five objects: **inversion** (log-odds round trips and consistency with $v_1-v_0=\\log[\\frac{p_1}{1-p_1}]$ and the softmax), **transition construction** ($P^p$ row stochastic and assembled as $P^p=\\sum_d p_d P_d$ from the action-specific laws), **policy evaluation** (residual of the linear system $V=(I-\\beta P^p)^{-1}r^p$), **policy improvement/policy iteration** (the best-response $p_1^\\star$ with residual below $6\\times10^{-17}$), and **boundary sensitivity** (log-odds under zero frequencies and clipping rules). The suite verifies transformations and policy evaluation and **estimates no** payoff parameter.",
              true,
              "解析：把每条断言对回本章对象即可完成分类。**反演**：对数几率往返、$v_1-v_0=\\log[\\frac{p_1}{1-p_1}]$ 与 softmax 的一致性，检验指数与对数互逆、概率被正确换算为价值差。**转移构造**：$P^p$ 行随机且按 $P^p=\\sum_d p_d P_d$ 由行动转移混合。**策略评价**：线性系统 $V=(I-\\beta P^p)^{-1}r^p$ 的残差。**策略改进/策略迭代**：最优反应给出的 $p_1^\\star$ 与残差低于 $6\\times10^{-17}$。**边界敏感性**：零频率与截断规则下的对数几率。结论：这套测试验证的是变换与策略评价，**不估计**任何支付参数。选项 1 说它为公交面板估计了支付参数并据此比较 NFXP 与两步 CCP，但测试只用**已知人工原始参数**、也不在公交数据上运行；选项 2 说它验证识别，而识别命题是依赖总体对象 $p^\\star,\\mathcal{P}^\\star$ 的**分析性**结果，测试既不构造也不检验 $A$ 的秩；选项 3 说它比较运行时间，而本地 CCP 代码只实现变换与策略评价，不是完整估计器。",
              "Match each assertion back to the chapter's objects. Inversion: log-odds round trips and consistency of $v_1-v_0=\\log[\\frac{p_1}{1-p_1}]$ with the softmax, testing that exponentials and logs invert each other and that probabilities are converted into value differences. Transition construction: $P^p$ is row stochastic and assembled as $P^p=\\sum_d p_d P_d$ from the action-specific laws. Policy evaluation: the residual of the linear system $V=(I-\\beta P^p)^{-1}r^p$. Policy improvement and policy iteration: the best-response $p_1^\\star$ with residual below $6\\times10^{-17}$. Boundary sensitivity: log-odds under zero frequencies and clipping rules. Conclusion: the suite verifies transformations and policy evaluation and estimates no payoff parameter. Option 1 says it estimates payoff parameters for the bus panel and supports comparing NFXP with two-step CCP, but it uses known artificial primitives and does not run on the bus data; option 2 says it verifies identification, yet identification is an analytical result about the population objects $p^\\star$ and $\\mathcal{P}^\\star$, and the code neither constructs nor tests the rank of $A$; option 3 says it ranks estimators by runtime, but the local CCP code is not a complete estimator."
            ],
            [
              "这套测试为处理后的公交面板**估计**了支付参数，因此可以据此比较 NFXP 与两步 CCP。",
              "The suite **estimates** payoff parameters for the processed bus panel, so it supports comparing NFXP with two-step CCP.",
              false,
              "测试只用**已知人工原始参数**做策略评价与改进，不估计任何支付参数，也不在公交数据上运行，因此不支持估计器比较。",
              "The suite uses **known artificial primitives** for policy evaluation and improvement only; it estimates no payoff parameter and does not run on the bus data, so it does not support an estimator comparison."
            ],
            [
              "测试验证的是**识别**：它确认 $A(p,P)$ 满列秩，从而 $\\theta$ 被点识别。",
              "The suite verifies **identification**: it confirms that $A(p,P)$ has full column rank and hence that $\\theta$ is point identified.",
              false,
              "识别命题是**分析性**结果，依赖总体对象 $p^\\star,\\mathcal P^\\star$；测试代码只检查有限状态的数值变换与残差，不构造也不检验 $A$ 的秩。",
              "The identification proposition is an **analytical** result about the population objects $p^\\star,\\mathcal P^\\star$; the test code checks numerical transformations and residuals in a finite state space and neither constructs nor tests the rank of $A$."
            ],
            [
              "测试比较 NFXP、MPEC、两步 CCP 与 NPL 的**运行时间**，用来给出估计器排名。",
              "The suite compares the **runtime** of NFXP, MPEC, two-step CCP, and NPL to rank the estimators.",
              false,
              "仓库里的 CCP 代码只实现变换与策略评价，**不是**完整估计器；测试中没有运行时竞赛，也没有实证估计器排名。",
              "The repository's CCP code implements transformations and policy evaluation only and is **not** a complete estimator; there is no runtime horse race and no empirical estimator ranking in the tests."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.15** 复现两状态模型中的价值与概率：$P_0=\\begin{pmatrix}0.8&0.2\\\\0.1&0.9\\end{pmatrix}$、$P_1=\\begin{pmatrix}0.95&0.05\\\\0.7&0.3\\end{pmatrix}$，$u_0=(0,-0.6)^{\\top}$、$u_1=(-2,-1.2)^{\\top}$、$\\beta=0.92$，试验政策 $p_1=(0.2,0.7)^{\\top}$，已知 $V^p=(-0.1386,-0.8514)^{\\top}$。把 $\\beta$ 改为 $0.99$，比较策略评价的敏感性。",
            "en": "**12.15** Reproduce the values and probabilities in the two-state model: $P_0=\\begin{pmatrix}0.8&0.2\\\\0.1&0.9\\end{pmatrix}$, $P_1=\\begin{pmatrix}0.95&0.05\\\\0.7&0.3\\end{pmatrix}$, $u_0=(0,-0.6)^{\\top}$, $u_1=(-2,-1.2)^{\\top}$, $\\beta=0.92$, trial policy $p_1=(0.2,0.7)^{\\top}$, with $V^p=(-0.1386,-0.8514)^{\\top}$. Change $\\beta$ to $0.99$ and compare the policy-evaluation sensitivity."
          },
          [
            [
              "$P^p=\\begin{pmatrix}0.83&0.17\\\\0.52&0.48\\end{pmatrix}$ 与 $r^p=(0.1004,-0.4091)^{\\top}$（含熵 $H(0.2)=0.5004$、$H(0.7)=0.6109$）**不**依赖 $\\beta$，但 $V^p=(I-\\beta P^p)^{-1}r^p$ 依赖。把 $\\beta$ 从 $0.92$ 升到 $0.99$ 就是加大 Neumann 级数 $\\sum_s\\beta^s(P^p)^s$ 的后期权重，使 $(I-\\beta P^p)$ 更接近奇异；数值上 $V^p$ 从 $(-0.1386,-0.8514)^{\\top}$ 变到约 $(-2.3325,-3.0676)^{\\top}$，量级放大约 $17$ 到 $3.6$ 倍不等（两个状态的放大倍数不同，因为它们在 $P^p$ 下的持续性与回报流不同）。因此策略评价对 $\\beta$ 高度敏感，必须与估计出的 $\\beta$ 的不确定性一起报告。",
              "$P^p=\\begin{pmatrix}0.83&0.17\\\\0.52&0.48\\end{pmatrix}$ and $r^p=(0.1004,-0.4091)^{\\top}$ (including entropy $H(0.2)=0.5004$ and $H(0.7)=0.6109$) do **not** depend on $\\beta$, but $V^p=(I-\\beta P^p)^{-1}r^p$ does. Raising $\\beta$ from $0.92$ to $0.99$ increases the weight on the later terms of the Neumann series $\\sum_s\\beta^s(P^p)^s$ and moves $(I-\\beta P^p)$ closer to singular; numerically $V^p$ moves from $(-0.1386,-0.8514)^{\\top}$ to about $(-2.3325,-3.0676)^{\\top}$, with magnitudes enlarged by factors ranging from roughly $17$ to $3.6$ across the two states (they differ because persistence and reward flows under $P^p$ differ). Policy evaluation is therefore highly sensitive to $\\beta$ and must be reported together with the uncertainty in the estimated $\\beta$.",
              true,
              "先算 $P^p$ 与 $r^p$，确认它们不含 $\\beta$；再解 $(I-\\beta P^p)V=r^p$ 两次。$\\beta=0.92$ 复现原文 $(-0.1386,-0.8514)$，$\\beta=0.99$ 给出约 $(-2.33,-3.07)$，说明价值对贴现因子的敏感性远大于线性放大。",
              "First compute $P^p$ and $r^p$ and note they contain no $\\beta$; then solve $(I-\\beta P^p)V=r^p$ twice. $\\beta=0.92$ reproduces the source's $(-0.1386,-0.8514)$ and $\\beta=0.99$ gives about $(-2.33,-3.07)$, showing that value sensitivity to the discount factor far exceeds linear amplification."
            ],
            [
              "结果不变，因为 $P^p$ 和 $r^p$ 都不含 $\\beta$，所以 $V^p$ 也不含 $\\beta$。",
              "The result is unchanged: $P^p$ and $r^p$ contain no $\\beta$, so $V^p$ contains no $\\beta$ either.",
              false,
              "$P^p$、$r^p$ 不含 $\\beta$ 是对的，但价值是 $V^p=(I-\\beta P^p)^{-1}r^p$，逆矩阵**显含** $\\beta$。把系数与解混为一谈会漏掉整条贴现通道。",
              "It is true that $P^p$ and $r^p$ contain no $\\beta$, but the value is $V^p=(I-\\beta P^p)^{-1}r^p$ and the inverse **explicitly** depends on $\\beta$. Confusing the coefficients with the solution omits the entire discounting channel."
            ],
            [
              "$\\beta$ 只通过熵 $H(p)$ 进入，因此改变 $\\beta$ 只改变单期回报而不改变贴现。",
              "$\\beta$ enters only through the entropy $H(p)$, so changing $\\beta$ alters the one-period return but not discounting.",
              false,
              "熵项与 $\\beta$ 无关，它是 $r^p$ 的一部分；$\\beta$ 的唯一入口是 Bellman 方程里的 $\\beta P^pV$，也就是贴现的继续价值。这个选项把两者的角色完全颠倒了。",
              "The entropy term is independent of $\\beta$ and is part of $r^p$; $\\beta$'s only entry point is $\\beta P^pV$ in the Bellman equation, i.e. the discounted continuation value. This option reverses the two roles entirely."
            ],
            [
              "策略改进一步给出的 $p_1^\\star$ 与 $\\beta$ 无关，所以无需重新计算改进概率。",
              "The policy-improvement step's $p_1^\\star$ is independent of $\\beta$, so the improved probabilities need not be recomputed.",
              false,
              "最优反应比较的是含 $\\beta(P_d-P_0)V_\\theta^p$ 的选择专项价值，而 $V_\\theta^p$ 依赖 $\\beta$；因此 $\\beta$ 改变后改进概率 $p_1^\\star$ 也会改变。",
              "The best response compares choice-specific values containing $\\beta(P_d-P_0)V_\\theta^p$, and $V_\\theta^p$ depends on $\\beta$; hence the improved probabilities $p_1^\\star$ change when $\\beta$ changes."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.16** 用 `results/shared/rust_teaching_extract_bins.csv`，把**原始频率反演**与**三条声明的平滑或截断规则**比较，画出各规则下的价值差并保留格子计数。",
            "en": "**12.16** Using `results/shared/rust_teaching_extract_bins.csv`, compare **raw-frequency inversion** with **three declared smoothing or clipping rules**, plot the resulting value differences, and retain bin counts."
          },
          [
            [
              "最高格子有 27 个决策、3 次更换（$\\hat p=\\frac{3}{27}$），原始频率反演得到 $\\Delta v=-2.0794$；两条最低格子有成千上万个决策、**零次更换**，原始反演给出无定义的（对数几率负无穷）值。三条声明的规则可以取：截断到 $0.001$（零格子 $\\Delta v=\\log(\\frac{0.001}{0.999})=-6.9068$）、截断到 $0.01$（$\\Delta v=\\log(\\frac{0.01}{0.99})=-4.5951$）、以及加一平滑 $\\tilde p=\\frac{r+1}{n+2}$（最高格子 $\\frac{3+1}{27+2}=\\frac{4}{29}=0.1379$，$\\Delta v=\\log(\\frac{0.1379}{0.8621})=-1.8326$）。把每条规则的 $\\Delta v$ 对里程作图画在一起，并**保留每个格子的计数**：零格子的存在与最高格子的 27 个决策正是敏感性的来源，而截断下限是估计器的一部分，必须与结果一同报告。",
              "The highest bin has 27 decisions and 3 replacements ($\\hat p=\\frac{3}{27}$), so raw-frequency inversion gives $\\Delta v=-2.0794$; the two lowest bins have thousands of decisions and **zero replacements**, where raw inversion is undefined (log-odds minus infinity). Three declared rules could be: clip to $0.001$ (zero cells give $\\Delta v=\\log(\\frac{0.001}{0.999})=-6.9068$), clip to $0.01$ ($\\Delta v=\\log(\\frac{0.01}{0.99})=-4.5951$), and add-one smoothing $\\tilde p=\\frac{r+1}{n+2}$ (the top bin gives $\\frac{3+1}{27+2}=\\frac{4}{29}=0.1379$ and $\\Delta v=\\log(\\frac{0.1379}{0.8621})=-1.8326$). Plot $\\Delta v$ against mileage for every rule and **retain the count in each bin**: the zero cells and the 27 decisions in the top bin are the source of the sensitivity, and the clipping floor is part of the estimator and must be reported with the results.",
              true,
              "题目要求三件事：对零格子声明规则、把各规则的 $\\Delta v$ 画在一起、并保留计数。规则不同会改变零格子与低计数格子的 $\\Delta v$ 量级，因此图必须与计数表和声明的下限一起读。",
              "The exercise asks for three things: a declared rule for the zero cells, all rules' $\\Delta v$ plotted together, and retained counts. Different rules change the magnitude of $\\Delta v$ at the zero and low-count cells, so the plot must be read together with the count table and the declared floor."
            ],
            [
              "截断只影响零格子，内点格子的 $\\Delta v$ 完全不受规则选择影响，因此比较规则没有必要。",
              "Clipping affects only the zero cells, and interior cells' $\\Delta v$ is completely unaffected by the rule choice, so comparing rules is unnecessary.",
              false,
              "加一平滑会同时改变**所有**格子（包括最高格子的 $\\frac{3}{27}\\to\\frac{4}{29}$），而且平滑/截断的选择还会影响第二阶段的 $\\hat A$、$\\hat b$；因此规则选择贯穿整条估计链，必须显式比较。",
              "Add-one smoothing changes **every** cell (including the top bin's $\\frac{3}{27}\\to\\frac{4}{29}$), and the choice of smoothing or clipping also feeds into the second-stage $\\hat A$ and $\\hat b$; the rule therefore propagates through the whole estimation chain and must be compared explicitly."
            ],
            [
              "三种规则在大样本下都一致，所以可以任选其一而不影响价值差图；只需报告原始频率。",
              "All three rules are consistent in large samples, so any one may be chosen without affecting the value-difference plot; only the raw frequencies need to be reported.",
              false,
              "一致性说的是随样本量增大趋同，但低里程格子在小样本中**没有更换**，一致性对当前样本内的 $\\Delta v$ 没有帮助；而且原始频率在这些格子上根本无定义，无法单独报告。",
              "Consistency concerns agreement as the sample grows, but the low-mileage cells contain **no replacements** in this sample, so consistency does not help the in-sample $\\Delta v$; moreover the raw frequency is simply undefined in those cells and cannot be reported alone."
            ],
            [
              "应当选择使第二步目标函数最小的那条规则，因为目标值最小说明估计最好。",
              "One should pick the rule that minimizes the second-stage objective, because a smaller objective value means a better estimate.",
              false,
              "第二步目标值可以被规则选择机械地压低，却不代表概率估计更可信；规则必须**先声明**再估计，并且其后果要作为敏感性报告，而不是拿目标值事后挑选。",
              "The second-stage objective can be mechanically reduced by the rule choice without making the probability estimates more credible; the rule must be **declared before** estimation, and its consequences reported as sensitivity rather than selected after the fact on the objective value."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.17** 复现方法路线示意图（`fig:ch12-method-routes`），并确认运行时或参数估计都没有进入该图的源数据。",
            "en": "**12.17** Reproduce the method-routes schematic (`fig:ch12-method-routes`) and confirm that no runtime or parameter estimate enters the figure's source data."
          },
          [
            [
              "这是一张**方法示意图**：源数据只包含三条路线的名称、各自的动态限制、主要计算对象与不可省略的诊断量（NFXP 的 Bellman 残差与外层得分、MPEC 的约束残差与最优性条件、两步 CCP 的概率支撑与第一步敏感性、NPL 的参数与政策不动点残差）。图中**不含**任何运行时测量，也不含实证估计器排名；本地 CCP 代码只是策略评价演示，不是完整估计器。逐项核对源数据即可确认没有 runtime 或参数估计进入。",
              "This is a **method schematic**: its source data contain only the route names, their dynamic restrictions, their main computed objects, and the diagnostics that cannot be skipped (NFXP's Bellman residual and outer score, MPEC's constraint residual and optimality conditions, two-step CCP's probability support and first-stage sensitivity, NPL's parameter and policy fixed-point residuals). The figure contains **no** runtime measurements and no empirical estimator ranking; the local CCP code is a policy-evaluation demonstration, not a complete estimator. Checking the source data item by item confirms that no runtime or parameter estimate enters.",
              true,
              "解析：先看图的类型：`fig:ch12-method-routes` 是一张**方法示意图**，源数据只包含三条路线的名称、各自的动态限制、主要计算对象，以及不可省略的诊断量——NFXP 的 Bellman 残差与外层得分、MPEC 的约束残差与最优性条件、两步 CCP 的概率支撑与第一步敏感性、NPL 的参数与政策不动点残差。逐项核对即可确认源数据里没有运行时列，也没有估计参数：图中**不含**任何运行时测量与实证估计器排名，本地 CCP 代码只是策略评价演示，不是完整估计器。结论：把图中每个元素与上表的“主要计算对象/诊断量”对齐即可完成核对，任何速度或数值精度结论都超出源数据支持。选项 1 说图中按运行时间排名；选项 2 说它使用了公交面板估计出的支付参数，而图是纯示意的、不读取任何估计参数；选项 3 说出现相同的方法名称就等于比较数值精度，而精度比较需要统一的样本、容差与目标，这些都不在图中，也不在源数据里。",
              "The figure is a method schematic, and its source data contain only the route names, their dynamic restrictions, their main computed objects, and the diagnostics that cannot be skipped: NFXP's Bellman residual and outer score, MPEC's constraint residual and optimality conditions, two-step CCP's probability support and first-stage sensitivity, and NPL's parameter and policy fixed-point residuals. Checking the source data item by item confirms that no runtime column and no estimated parameter enter: the figure contains no runtime measurement and no empirical estimator ranking, and the local CCP code is a policy-evaluation demonstration rather than a complete estimator. Conclusion: aligning each element of the figure with the table's main computed objects and diagnostics completes the check, and any statement about speed or numerical accuracy exceeds what the source data support. Option 1 says the figure ranks methods by runtime; option 2 says it uses payoff parameters estimated from the bus panel, whereas the figure is purely schematic and reads no estimated parameter; option 3 says that identical method names amount to a comparison of numerical accuracy, which would need a common sample, tolerance, and target that are absent from both the figure and its source data."
            ],
            [
              "图中按运行时间对 NFXP、MPEC 与两步 CCP 排名，因此可以用来说明哪种方法更快。",
              "The figure ranks NFXP, MPEC, and two-step CCP by runtime, so it shows which method is faster.",
              false,
              "图题明确说明它**不含运行时测量、也不含实证估计器排名**；任何速度结论都超出了源数据支持的范围。",
              "The caption states explicitly that the figure contains **no runtime measurements and no empirical estimator ranking**; any speed conclusion exceeds what the source data support."
            ],
            [
              "图中使用了处理后的公交面板估计出的支付参数，因此它同时是一张实证结果图。",
              "The figure uses payoff parameters estimated from the processed bus panel, so it is also an empirical results figure.",
              false,
              "图是**纯示意**的，不读取任何估计参数；本地代码只验证变换与策略评价，无法给出公交面板的支付估计。",
              "The figure is **purely schematic** and reads no estimated parameter; the local code verifies transformations and policy evaluation only and cannot produce payoff estimates for the bus panel."
            ],
            [
              "只要图中出现相同的三种方法名称，就说明它比较了它们的数值精度。",
              "As long as the same three method names appear, the figure compares their numerical accuracy.",
              false,
              "名称只表示路线分类；比较数值精度需要统一的样本、容差与目标，而这些都不在图中，也不在源数据里。",
              "The names only classify the routes; comparing numerical accuracy would require a common sample, tolerance, and target, none of which are in the figure or its source data."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.18** **设计**（但不要标注为已完成）一个用于处理后的公交面板的完整两步 CCP 估计器：指定第一步、转移估计量、第二阶段判据、权重矩阵与车辆层面的自助。",
            "en": "**12.18** **Design** (but do not mislabel as completed) a full two-step CCP estimator for the processed bus panel: specify the first stage, transition estimator, second-stage criterion, weighting matrix, and bus-level bootstrap."
          },
          [
            [
              "**第一步**：在里程格子与可观测状态上参数化 $p_1(x)$（logit 或筛），并**声明**对零/稀疏格子的截断或合并规则。**转移估计**：按行动分别估计 $\\hat P_d(x,x')$（经验频率），对稀疏行施加声明过的平滑。**第二阶段**：用 $\\hat\\theta=\\arg\\min_\\theta(\\hat\\delta-\\hat b-\\hat A\\theta)^{\\top}W_N(\\hat\\delta-\\hat b-\\hat A\\theta)$，其中 $\\hat\\delta=\\log[\\frac{\\hat p}{1-\\hat p}]$，$\\hat A,\\hat b$ 由 $\\hat p,\\hat P,(I-\\beta\\hat P^p)^{-1}$ 构造。**权重矩阵**：先取 $W_N=I$，再用影响函数或两步展开构造最优权重。**不确定性**：以**公交**为聚类做整条流水线的自助——重抽车辆、重建面板对象、重估转移与 CCP、施加同一截断/平滑、重估 $\\theta$ 与目标。该文件必须标注为**设计**，不得写成已完成的结果。",
              "**First stage**: parameterize $p_1(x)$ on mileage bins and observable states (logit or sieve) and **declare** the clipping or pooling rule for zero and sparse cells. **Transition estimator**: estimate $\\hat P_d(x,x')$ by action (empirical frequencies) with a declared smoothing applied to sparse rows. **Second stage**: $\\hat\\theta=\\arg\\min_\\theta(\\hat\\delta-\\hat b-\\hat A\\theta)^{\\top}W_N(\\hat\\delta-\\hat b-\\hat A\\theta)$, where $\\hat\\delta=\\log[\\frac{\\hat p}{1-\\hat p}]$ and $\\hat A,\\hat b$ are built from $\\hat p,\\hat P,(I-\\beta\\hat P^p)^{-1}$. **Weighting matrix**: start with $W_N=I$, then use influence functions or the two-step expansion for the optimal weight. **Uncertainty**: bootstrap the **entire** pipeline with buses as clusters — resample vehicles, rebuild the panel objects, re-estimate transitions and CCPs, apply the same clipping or smoothing, and re-estimate $\\theta$ and the target. The write-up must be labelled a **design**, not a completed result.",
              true,
              "设计的五个组件必须逐一落地，并且每一步都声明规则；自助的单位由抽样过程决定，公交面板的自然聚类是**车辆**（104 个聚类、60 个更换月），不是月度行。整条流水线都要重复，包括截断规则。",
              "The five components must each be pinned down with declared rules; the resampling unit follows the sampling process, and the natural clusters in the bus panel are **buses** (104 clusters, 60 replacement months), not monthly rows. The entire pipeline, including the clipping rule, must be repeated."
            ],
            [
              "把设计标注为已完成，因为 `code/ch15/ccp_tools.py` 已经实现了反演、固定策略评价与策略迭代。",
              "Label the design as completed, because `code/ch15/ccp_tools.py` already implements inversion, fixed-policy evaluation, and policy iteration.",
              false,
              "本地代码只覆盖**变换与策略评价**，缺少第一步概率模型、第二阶段判据与不确定性计算；把设计写成已完成就是任务明令禁止的**误标**。",
              "The local code covers **transformations and policy evaluation** only and lacks a first-stage probability model, a second-stage criterion, and an uncertainty calculation; presenting the design as completed is the **mislabeling** the exercise forbids."
            ],
            [
              "自助应当重抽**月度决策行**，因为每个行都是一次独立的观测。",
              "The bootstrap should resample **monthly decision rows**, because each row is an independent observation.",
              false,
              "重抽单位应跟随**抽样过程**：月度行在车辆内相关，车辆才是自然聚类；重抽行会低估不确定性，忽略车辆内的序列相关。",
              "The resampling unit must follow the **sampling process**: monthly rows are correlated within a bus, so buses are the natural clusters; resampling rows understates uncertainty by ignoring within-bus serial correlation."
            ],
            [
              "在自助中可以固定 $\\hat p$ 与 $\\hat P$，只重估第二阶段，以节省计算。",
              "In the bootstrap one may fix $\\hat p$ and $\\hat P$ and re-estimate only the second stage, to save computation.",
              false,
              "固定第一步恰好丢掉了稀疏格子处最显眼的不确定性，也就是两步展开中的 $G_\\eta(\\hat\\eta-\\eta_0)$ 项；这正是本章反复强调必须保留的部分。",
              "Fixing the first stage discards exactly the uncertainty most visible in the sparse cells, namely the $G_\\eta(\\hat\\eta-\\eta_0)$ term of the two-step expansion; the chapter repeatedly stresses that this part must be retained."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.19** 在原始参数已知的模拟数据上实现上一题的估计器，并**分别**检查参数恢复、策略评价残差与覆盖率。",
            "en": "**12.19** On simulated data with known primitives, implement the estimator from the previous exercise and check parameter recovery, policy-evaluation residuals, and coverage separately."
          },
          [
            [
              "从已知 $\\theta_0$ 生成数据与选择（按 logit CCP 抽动作），走完整条流水线得到 $\\hat\\theta$，然后**分别**报告三件事：①参数恢复——$\\hat\\theta$ 相对 $\\theta_0$ 的偏差与 RMSE；②策略评价残差——$\\lVert V-(I-\\beta P^p)^{-1}r^p\\rVert$，它只验证线性求解；③覆盖率——在重复样本上构造的 $\\theta$ 置信区间覆盖 $\\theta_0$ 的频率。三者不能互相替代：残差小不证明识别正确，覆盖率也不是样本内拟合优度。",
              "Generate data and choices from a known $\\theta_0$ (drawing actions from the logit CCPs), run the entire pipeline to obtain $\\hat\\theta$, and report three things **separately**: (i) parameter recovery — bias and RMSE of $\\hat\\theta$ relative to $\\theta_0$; (ii) policy-evaluation residual — $\\lVert V-(I-\\beta P^p)^{-1}r^p\\rVert$, which verifies the linear solve only; (iii) coverage — the frequency with which confidence intervals for $\\theta$ constructed over repeated samples contain $\\theta_0$. The three cannot substitute for one another: a small residual does not prove identification is correct, and coverage is not an in-sample goodness of fit.",
              true,
              "解析：从已知 $\\theta_0$ 生成数据与选择（按 logit CCP 抽动作），走完整条流水线得到 $\\hat\\theta$，然后**分别**报告三件事。①**参数恢复**：$\\hat\\theta$ 相对 $\\theta_0$ 的偏差与 RMSE，回答估计是否对准真值。②**策略评价残差**：$\\lVert V-(I-\\beta P^p)^{-1}r^p\\rVert$，它只验证给定政策下的线性求解是否收敛。③**覆盖率**：在重复样本上构造的 $\\theta$ 置信区间覆盖 $\\theta_0$ 的频率，回答区间在重复抽样下是否正确。结论：三者不能互相替代——残差小不证明识别正确，覆盖率也不是样本内拟合优度；模拟环境的价值正是可以逐个核对。选项 1 由残差小推出识别正确并省略覆盖率；选项 2 只报覆盖率，而覆盖率好但偏差大（区间过宽）或残差大（求解失败）都可能发生；选项 3 说残差与 $A(p,P)$ 的秩直接相关，但残差是**给定政策**下解 $(I-\\beta P^p)V=r^p$ 的收敛度量，识别需要对第二步限制求导并检查秩。",
              "Generate data and choices from a known $\\theta_0$ by drawing actions from the logit CCPs, run the entire pipeline to obtain $\\hat\\theta$, and report three things separately. (i) Parameter recovery: the bias and RMSE of $\\hat\\theta$ relative to $\\theta_0$, which asks whether the estimator targets the truth. (ii) Policy-evaluation residual: $\\lVert V-(I-\\beta P^p)^{-1}r^p\\rVert$, which verifies only that the linear solve converged for the given policy. (iii) Coverage: the frequency with which confidence intervals for $\\theta$ constructed over repeated samples contain $\\theta_0$, which asks whether the interval is correct under repeated sampling. Conclusion: the three cannot substitute for one another — a small residual does not prove identification is correct, and coverage is not an in-sample goodness of fit; the value of a simulated environment is precisely that each can be checked independently. Option 1 infers correct identification from a small residual and skips coverage; option 2 reports coverage only, although good coverage with large bias or a failed solve is possible; option 3 links the residual to the rank of $A(p,P)$, whereas the residual measures convergence of $(I-\\beta P^p)V=r^p$ at a given policy and identification requires differentiating the second-stage restriction and checking its rank."
            ],
            [
              "只要策略评价残差足够小，就说明估计器识别正确、参数恢复良好，无需再看覆盖率。",
              "As long as the policy-evaluation residual is small enough, the estimator is correctly identified and recovers parameters well, so coverage need not be examined.",
              false,
              "残差只说明给定 $p$ 的线性系统被正确求解；识别与覆盖率是另外两个问题，模拟练习要求**分别**检查，正是因为它们可以彼此独立地失败。",
              "The residual only shows that the linear system was solved correctly for a given $p$; identification and coverage are separate questions, and the exercise requires checking them **separately** precisely because they can fail independently."
            ],
            [
              "覆盖率是最重要的指标，因此只需报告覆盖率，参数偏差与残差可以省略。",
              "Coverage is the most important metric, so only coverage need be reported and parameter bias and the residual may be omitted.",
              false,
              "覆盖率良好但偏差大（区间过宽）或残差大（求解失败）都可能发生；省略另外两项会掩盖具体的失败模式。",
              "Good coverage with large bias (very wide intervals) or a large residual (a failed solve) are both possible; omitting the other two hides the specific failure mode."
            ],
            [
              "策略评价残差可以作为识别是否正确的证据，因为它与 $A(p,P)$ 的秩直接相关。",
              "The policy-evaluation residual is evidence that identification is correct, because it is directly related to the rank of $A(p,P)$.",
              false,
              "残差是在**给定政策**下解 $(I-\\beta P^p)V=r^p$ 的收敛度量，与设计矩阵 $A$ 的秩无关；识别需要对第二步限制求导并检查秩。",
              "The residual measures convergence of $(I-\\beta P^p)V=r^p$ for a **given policy** and is unrelated to the rank of the design matrix $A$; identification requires differentiating the second-stage restriction and checking its rank."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**12.20** 用模拟模型在**递增的样本量**下比较 NFXP 与两步 CCP 的反事实，保持经济模型固定，并报告第一步敏感性而不只是运行时间。",
            "en": "**12.20** Use the simulated model to compare NFXP and two-step CCP counterfactuals under increasing sample sizes, hold the economic model fixed, and report first-stage sensitivity rather than only elapsed time."
          },
          [
            [
              "对每个样本量 $N$，分别用 NFXP 与两步 CCP 得到 $\\hat\\theta$，再解反事实 $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$，并比较反事实政策、诱导的状态路径与（在遍历性下的）不变分布。在适当识别与正则条件下，两种方法可以对同一总体目标一致，但渐近方差与有限样本估计不必相同，因为两步法的估计政策是**生成对象**；因此除了随 $N$ 的趋势，还必须报告**第一步敏感性**——截断/平滑规则与边界 CCP 误差如何改变反事实——而不是只报运行时间。",
              "For each sample size $N$, obtain $\\hat\\theta$ by NFXP and by two-step CCP, then solve the counterfactual $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$, and compare the counterfactual policy, the induced state path, and (under ergodicity) the invariant distribution. Under suitable identification and regularity conditions both methods can be consistent for the same population target, with potentially different asymptotic variances and finite-sample estimates because the two-step method's policy is a **generated object**; hence, besides the trend in $N$, one must report **first-stage sensitivity** — how trimming or smoothing rules and boundary CCP error change the counterfactual — not only elapsed time.",
              true,
              "解析：对每个样本量 $N$，分别用 NFXP 与两步 CCP 得到 $\\hat\\theta$，再解反事实 $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$，比较反事实政策、诱导的状态路径与（在遍历性下的）不变分布；整个比较中**保持经济模型固定**，只改变估计方法与样本量。在适当识别与正则条件下，两种方法可以对同一总体目标一致，但渐近方差与有限样本估计不必相同，因为两步法把估计政策当作**生成对象**代入，而不是在每个 $\\theta$ 上解 Bellman 方程。因此除随 $N$ 的趋势外，还必须报告**第一步敏感性**——截断/平滑规则与边界 CCP 误差如何改变反事实——因为额外不确定性正来自第一步。结论：运行时间不是经济证据，评价对象是参数恢复与反事实稳定性。选项 1 按运行时间排名，但本地代码只支持变换与策略评价、不支持运行时竞赛；选项 2 认为有限样本必须完全相同，把共同的一致性目标误当成有限样本相等；选项 3 给两步 CCP 换一个更丰富的模型，违反了“保持经济模型固定”的要求。",
              "For each sample size $N$, obtain $\\hat\\theta$ by NFXP and by two-step CCP, then solve the counterfactual $p^{cf}=\\Psi(\\hat\\theta,p^{cf};u^{cf},P^{cf})$ and compare the counterfactual policy, the induced state path, and, under ergodicity, the invariant distribution; the economic model is held fixed throughout, so only the estimator and the sample size vary. Under suitable identification and regularity conditions both methods can be consistent for the same population target, while their asymptotic variances need not coincide. They can also differ in finite samples because the two-step method inserts an estimated policy as a generated object. Hence, besides the trend in $N$, one must report first-stage sensitivity — how trimming or smoothing rules and boundary CCP error change the counterfactual — since the extra uncertainty comes from the first stage. Conclusion: elapsed time is not economic evidence; the objects being compared are parameter recovery and counterfactual stability. Option 1 ranks by runtime, but the local code supports transformations and policy evaluation only and not a runtime horse race; option 2 expects exact finite-sample equality, confusing a common consistent target with finite-sample equality; option 3 gives the two-step method a richer economic model, violating the requirement to hold the model fixed."
            ],
            [
              "应当按运行时间给两种方法排名，因为更快的估计器在实际反事实计算中总是更好。",
              "One should rank the two methods by runtime, because the faster estimator is always better in practical counterfactual work.",
              false,
              "本章明确说明本地代码只支持变换与策略评价，**不**支持运行时竞赛；经济结论必须建立在参数恢复与反事实稳定性上，运行时间不是目标。",
              "The chapter states that the local code supports transformations and policy evaluation only and **not** a runtime horse race; economic conclusions must rest on parameter recovery and counterfactual stability, not on elapsed time."
            ],
            [
              "在有限样本中两种方法应当给出**完全相同**的反事实，所以任何差异都说明代码有错。",
              "In finite samples the two methods should give **exactly identical** counterfactuals, so any difference indicates a coding error.",
              false,
              "共同的一致性目标不保证相同的渐近方差或有限样本估计：两步法把估计政策作为生成对象代入，NFXP 则在每个 $\\theta$ 上解 Bellman 方程；两者在有限样本可以不同，而这种差异正是要量化报告的对象。",
              "Asymptotic equivalence is not finite-sample equality: the two-step method inserts an estimated policy as a generated object while NFXP solves the Bellman equation at each $\\theta$; they can differ in finite samples, and that difference is exactly what is to be quantified."
            ],
            [
              "为了让比较公平，应当让两步 CCP 使用一个更丰富的经济模型，以补偿它额外的不确定性。",
              "To make the comparison fair, the two-step CCP method should use a richer economic model to compensate for its extra uncertainty.",
              false,
              "题目要求**保持经济模型固定**；改变模型会使比较失去意义，因为差异将同时包含模型与估计方法两方面的变化。",
              "The exercise requires the economic model to be **held fixed**; changing it makes the comparison meaningless because differences would then mix changes in the model with changes in the estimation method."
            ]
          ]
        ]
      ]
    }

,
    {
      "id": "s13",
      "t": {
        "zh": "注记与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**Hotz 与 Miller (1993)**，*Conditional Choice Probabilities and the Estimation of Dynamic Models*，*The Review of Economic Studies* 60(3)：497–529。该文建立了动态模型的条件选择概率（CCP）反演方法，并发展了围绕条件选择概率构造的估计量。",
            "en": "**Hotz and Miller (1993)**, *Conditional Choice Probabilities and the Estimation of Dynamic Models*, *The Review of Economic Studies* 60(3): 497–529. It establishes the CCP inversion approach for dynamic models and develops estimators built around conditional choice probabilities."
          }
        ],
        [
          "p",
          {
            "zh": "**Aguirregabiria 与 Mira (2002)**，*Swapping the Nested Fixed Point Algorithm: A Class of Estimators for Discrete Markov Decision Models*，*Econometrica* 70(4)：1519–1543。该文发展了嵌套伪似然（NPL）估计量，其在参数更新与政策更新之间交替迭代。",
            "en": "**Aguirregabiria and Mira (2002)**, *Swapping the Nested Fixed Point Algorithm: A Class of Estimators for Discrete Markov Decision Models*, *Econometrica* 70(4): 1519–1543. It develops nested pseudo-likelihood estimators that alternate parameter and policy updates."
          }
        ],
        [
          "p",
          {
            "zh": "**Rust (1987)**，*Optimal Replacement of GMC Bus Engines: An Empirical Model of Harold Zurcher*，*Econometrica* 55(5)：999–1033。该文提供了贯穿最后几章的公交更换模型与 NFXP 基准。",
            "en": "**Rust (1987)**, *Optimal Replacement of GMC Bus Engines: An Empirical Model of Harold Zurcher*, *Econometrica* 55(5): 999–1033. It supplies the bus replacement model and the NFXP benchmark used throughout the final chapters."
          }
        ],
        [
          "p",
          {
            "zh": "**Su 与 Judd (2012)**，*Constrained Optimization Approaches to Estimation of Structural Models*，*Econometrica* 80(5)：2213–2230。该文给出约束优化表述，澄清了方法比较中的 MPEC 路线。",
            "en": "**Su and Judd (2012)**, *Constrained Optimization Approaches to Estimation of Structural Models*, *Econometrica* 80(5): 2213–2230. It presents constrained optimization formulations that clarify the MPEC route in the method comparison."
          }
        ],
        [
          "p",
          {
            "zh": "**Newey 与 McFadden (1994)**，*Large Sample Estimation and Hypothesis Testing*，*Handbook of Econometrics* 第 4 卷（Engle 与 McFadden 编）第 36 章：2111–2245，Elsevier。该文给出极值估计与多步估计的一般大样本结果，包括被估计的冗余对象所起的作用。",
            "en": "**Newey and McFadden (1994)**, *Large Sample Estimation and Hypothesis Testing*, *Handbook of Econometrics*, vol. 4 (Engle and McFadden, eds.), ch. 36: 2111–2245, Elsevier. It provides general large-sample results for extremum and multi-step estimation, including the role of estimated nuisance objects."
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
        "zh": "27 个决策中的 3 次更换给出比例 $0.1111$；在动态 logit 假设下，它对应“更换对保留”的价值差 $-2.0794$。宽阔的变换后区间反映了小概率的不确定性；低里程零单元格要求声明汇集、平滑或修剪规则。在所维持的极值分布及尺度归一化下，内点 CCP 反演恢复相对总价值，固定策略评价再通过线性系统给出继续价值。在线性流效用与满秩设计下，明确的第二步判据可以利用这些对象识别支付参数。第一步 CCP 与转移误差必须进入最终参数及政策的不确定性计算。本地代码只在已知原始对象上验证变换与策略评价，并未拟合完整的经验 CCP 估计器，也不能据此排名估计器速度。第 10 章研究这些路线共有的信息与归一化限制；本章下半部分进一步处理估计及策略迭代。",
        "en": "Three replacements among 27 decisions give a fraction of $0.1111$ and, under dynamic logit, a replacement-versus-keep value difference of $-2.0794$. The wide transformed interval reflects uncertainty in a small probability; low-mileage zero cells require a declared pooling, smoothing, or trimming rule. Under the maintained extreme-value distribution and scale normalization, interior CCP inversion recovers relative total values, and fixed-policy evaluation supplies continuation values through a linear system. With linear flow utility and a full-rank design, a stated second-stage criterion can use these objects to identify payoffs. First-stage CCP and transition errors must enter parameter and policy uncertainty. The local code checks transformations and policy evaluation on known primitives, without fitting a complete empirical CCP estimator or supporting an estimator speed ranking. Chapter 10 examines the shared information and normalization restrictions; the second half of this chapter develops estimation and policy iteration further."
      }
    ],
    [
      "q",
      {
        "zh": "某个分类器在公交月度样本上把“保留”预测对了 $99.3\\%$。为什么这个准确率**不能**说明它是个好的 CCP 第一步？",
        "en": "A classifier predicts keep correctly for $99.3\\%$ of bus-months. Why does that accuracy **not** imply it is a good CCP first stage?"
      },
      [
        [
          "因为准确率没有区分“保留”与“更换”两类",
          "Because accuracy does not distinguish the keep and replace classes",
          false,
          "这说法方向不对：准确率**确实**把两类混在一起，但真正致命的是更换本来就很稀有——**罕见类别的错误几乎不影响总体准确率**。",
          "That is the wrong framing: accuracy does mix the classes, but the fatal issue is that replacements are rare, so **errors on the rare class barely move overall accuracy**."
        ],
        [
          "因为更换很稀有，把所有观测都预测为“保留”就能得到高准确率，而真正的更换概率可以被估得极差——而结构价值恰恰由这些小概率经对数几率决定",
          "Because replacements are rare, predicting keep everywhere already yields high accuracy, while the small replacement probabilities can be estimated poorly — and structural values are driven by exactly those small probabilities through the log-odds",
          true,
          "这正对应 $\\frac{1}{p(1-p)}$ 的放大：在 $p$ 很小处，同样的概率误差会造成大得多的价值差误差。",
          "This is exactly the $\\frac{1}{p(1-p)}$ amplification: where $p$ is small, the same probability error produces a much larger value-difference error."
        ],
        [
          "因为准确率是样本内指标，而我们需要样本外指标",
          "Because accuracy is an in-sample measure while we need out-of-sample measures",
          false,
          "样本内/外是另一个议题；这里的核心是**类别稀有性**使准确率这个指标本身不敏感。",
          "In-sample versus out-of-sample is a different issue; here the point is that **class rarity** makes accuracy itself an insensitive metric."
        ],
        [
          "因为第一步应该用似然而不是分类器",
          "Because the first stage should use a likelihood rather than a classifier",
          false,
          "用什么估计量是次要的；即使换了估计量，只要诊断指标仍是准确率，问题依旧存在。",
          "Which estimator is used is secondary; the problem persists as long as the diagnostic remains accuracy."
        ]
      ]
    ]
  ]
};
