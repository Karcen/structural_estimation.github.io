/* Bilingual chapter 09; preserved lesson and interaction identifiers. */
window.SE_P=window.SE_P||{};
window.SE_P["09"] = {
  "sub": {
    "zh": "一块航线牌只记录实际发生的市场结构，不记录每家承运人预期的进入利润，也不记录在同样的需求、成本与机场存在下**另一组承运人**是否也构成纳什均衡。当一项政策同时改变多家企业的进入激励时，这些缺失的结果就开始要命。",
    "en": "A route board records the market structure that occurred. It does not record the profit each carrier expected from entering, nor whether **another set of carriers** could also have been a Nash equilibrium under the same demand, costs, and airport presence. Those missing outcomes matter once a policy moves several firms’ entry incentives at once."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "在 Ciliberto 与 Tamer (2009) 研究的航空数据里，一个“市场”是两座机场之间的一条航线；记录说明 American、Delta、United、Southwest 或别家是否服务该市场。对达拉斯 Love Field 出发的市场，这条记录旁边还站着一条不寻常的法律边界：Wright 修正案限制了 Love Field 的航线服务，而它在 2006 年的部分废止改变了承运人可提供的航线。",
        "en": "In the airline data studied by Ciliberto and Tamer (2009), a market is a trip between two airports, and the record says whether American, Delta, United, Southwest, or another carrier serves it. For markets out of Dallas Love Field, the record sits beside an unusual legal boundary: the Wright Amendment restricted service from Love Field, and its partial repeal in 2006 altered the routes carriers could offer."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "考虑一个只有两家潜在承运人的市场。**说法 A**：只有承运人 1 能盈利进入。**说法 B**：任何一家单独进入都能盈利，但谁都不想跟在对手后面进入。两种说法都能产生观测到的剖面 $(1,0)$——却对“补贴、新增登机口配额、或取消航线限制会产生什么效果”给出**不同的陈述**。这正是静态进入博弈的核心困难。",
        "en": "Consider a market with two potential carriers. **Account A:** only Carrier 1 could profitably enter. **Account B:** either carrier could enter alone, but neither wants to enter behind the other. Both accounts can produce the observed profile $(1,0)$ — yet they make **different statements** about the effect of a subsidy, a new gate allocation, or the removal of a route restriction. That is the core difficulty of static entry games."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "本章沿用全书的证据纪律：达拉斯 Love 的制度背景与 Wright 修正案练习来自 Ciliberto–Tamer (2009)；本仓库的代码是**两企业教学模型**，使用模拟支付冲击，既不加载航空数据，也不复现该文的估计。均衡地图来自 `code/ch12/static_game.py`，基准利润指标 $0.2$、竞争效应 $1.0$，标注为 **EXACT MODEL CLASSIFICATION**；市场频率实验使用模拟正态支付冲击，标注为 **SIMULATED DATA**。",
        "en": "This chapter keeps the book’s evidence discipline: the Dallas Love setting and the Wright Amendment exercise come from Ciliberto–Tamer (2009), while the repository code is a **two-firm teaching model** with simulated payoff shocks that neither loads airline data nor reproduces that paper’s estimates. The equilibrium map comes from `code/ch12/static_game.py` with base-profit indices $0.2$ and competition effect $1.0$ and is labelled **EXACT MODEL CLASSIFICATION**; the market-frequency experiment uses simulated normal payoff shocks and is labelled **SIMULATED DATA**."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "双承运人市场",
        "en": "A two-carrier market"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把企业编号为 $i\\in{1,2}$，每家企业选择 $A_i\\in{0,1}$，$1$ 表示进入、$0$ 表示不进。记对手动作为 $A_{-i}$，企业 $i$ 的支付为",
            "en": "Index firms by $i\\in{1,2}$. Each firm chooses $A_i\\in{0,1}$, where $1$ means entry and $0$ means staying out. Let $A_{-i}$ denote the rival’s action. Firm $i$’s payoff is"
          }
        ],
        [
          "eq",
          "\\pi_i(A_i,A_{-i})=A_i\\left(\\kappa_i-\\Delta A_{-i}+\\varepsilon_i\\right),\\qquad \\Delta>0",
          "进入支付：基准利润减去对手在位造成的损失",
          "Entry payoff: base profit minus the loss from a rival being present"
        ],
        [
          "p",
          {
            "zh": "指标 $\\kappa_i=x_i^{\\top}\\beta$ 收集可观测的独立进入利润决定因素；$\\varepsilon_i$ 是两家企业在行动前都观察到、但研究者观察不到的项；$\\Delta$ 是对手在场时利润的下降幅度。不进则支付为零。",
            "en": "The index $\\kappa_i=x_i^{\\top}\\beta$ contains observed determinants of stand-alone entry profit. The term $\\varepsilon_i$ is observed by both firms before they act but not by the researcher, and $\\Delta$ is the fall in profit when the rival is present. Staying out yields zero."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "**为什么这个博弈对局中人“完全”、对研究者“不完全”**：企业之间是**完全信息**——双方都看到已实现的支付冲击与彼此的支付函数；但研究者看不到 $\\varepsilon=(\\varepsilon_1,\\varepsilon_2)$，所以从研究者的角度是**不完全信息**。均衡概念是纯策略纳什均衡（PSNE）。这个“两个视角”的区分是本章全部识别困难的源头。",
            "en": "**Why the game is complete for the players but incomplete for the researcher:** firms have **complete information** — both observe the realized payoff shocks and each other’s payoff functions — but the researcher does not observe $\\varepsilon=(\\varepsilon_1,\\varepsilon_2)$, so the game is **incomplete from the researcher’s perspective**. The equilibrium concept is pure-strategy Nash equilibrium (PSNE). This two-perspective distinction is the source of every identification difficulty in the chapter."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "对已实现的 $(x,\\varepsilon)$，动作剖面 $a=(a_1,a_2)$ 是 PSNE，当且仅当没有企业能通过单独改变自己的动作而获益（对手动作固定）：$\\pi_i(a_i,a_{-i})\\geq\\pi_i(1-a_i,a_{-i})$，$i=1,2$。",
            "en": "For realized $(x,\\varepsilon)$, an action profile $a=(a_1,a_2)$ is a PSNE when neither firm gains by changing its own action while holding the rival’s action fixed: $\\pi_i(a_i,a_{-i})\\geq\\pi_i(1-a_i,a_{-i})$ for $i=1,2$."
          }
        ],
        [
          "p",
          {
            "zh": "记 $\\mathcal E_\\theta(x,\\varepsilon)$ 为参数 $\\theta=(\\beta^{\\top},\\Delta,\\gamma^{\\top})^{\\top}$ 下的 PSNE 集合，其中 $\\gamma$ 索引支付冲击的联合分布。这个映射取值可以是多个剖面，因此它是**对应（correspondence）**而不是函数——这一点后面会决定我们能说什么、不能说什么。",
            "en": "Let $\\mathcal E_\\theta(x,\\varepsilon)$ be the set of PSNE under parameter $\\theta=(\\beta^{\\top},\\Delta,\\gamma^{\\top})^{\\top}$, where $\\gamma$ indexes the joint distribution of payoff shocks. The mapping can return more than one profile, so it is an equilibrium **correspondence** rather than a function — a fact that will decide what we can and cannot claim."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "四个剖面，四组不等式",
        "en": "Four profiles, four sets of inequalities"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把“无人愿意单独偏离”逐一写出来，就得到四个剖面各自的不等式组。它们是模型原始参数与观测进入剖面之间的唯一桥梁。",
            "en": "Writing out “no one wants to deviate unilaterally” for each case gives one inequality system per profile. These are the only link between model primitives and observed entry profiles."
          }
        ],
        [
          "p",
          {
            "zh": "$(0,0)$ 是均衡，当两家企业单独进入都不划算：",
            "en": "The profile $(0,0)$ is an equilibrium when neither firm would profit from entering alone:"
          }
        ],
        [
          "eq",
          "\\kappa_1+\\varepsilon_1\\leq 0,\\qquad \\kappa_2+\\varepsilon_2\\leq 0"
        ],
        [
          "p",
          {
            "zh": "$(1,0)$ 要求企业 1 愿意进入、且企业 2 面对在位者时愿意退出：",
            "en": "The profile $(1,0)$ requires Firm 1 to prefer entry and Firm 2 to prefer staying out against an incumbent:"
          }
        ],
        [
          "eq",
          "\\kappa_1+\\varepsilon_1\\geq 0,\\qquad \\kappa_2-\\Delta+\\varepsilon_2\\leq 0"
        ],
        [
          "p",
          {
            "zh": "同理，$(0,1)$ 是均衡当",
            "en": "Likewise, $(0,1)$ is an equilibrium when"
          }
        ],
        [
          "eq",
          "\\kappa_1-\\Delta+\\varepsilon_1\\leq 0,\\qquad \\kappa_2+\\varepsilon_2\\geq 0"
        ],
        [
          "p",
          {
            "zh": "两家都进入，当各自在竞争下仍获得非负支付：",
            "en": "Both firms enter when each earns a nonnegative payoff despite competition:"
          }
        ],
        [
          "eq",
          "\\kappa_1-\\Delta+\\varepsilon_1\\geq 0,\\qquad \\kappa_2-\\Delta+\\varepsilon_2\\geq 0"
        ],
        [
          "co",
          "warn",
          {
            "zh": "这些不等式**可以重叠**。重叠是策略替代（strategic substitution）的经济特征，不是均衡求解器的数值故障——不要试图用“修正 Bug”的方式把它消掉，那等于悄悄改变模型。",
            "en": "These inequalities **can overlap**. The overlap is an economic feature of strategic substitution, not a numerical failure of the equilibrium enumerator — do not try to “fix” it away, because that silently changes the model."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "有两个均衡的矩形",
        "en": "The rectangle with two equilibria"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把 $(1,0)$ 与 $(0,1)$ 的条件取交集，就得到多重均衡的充要区域：",
            "en": "Intersecting the conditions for $(1,0)$ and $(0,1)$ gives the exact region of multiplicity:"
          }
        ],
        [
          "eq",
          "-\\kappa_i\\leq \\varepsilon_i\\leq \\Delta-\\kappa_i,\\qquad i=1,2",
          "多重均衡矩形：每家“对手不进我就进、对手进我就不进”",
          "The multiplicity rectangle: each wants to enter if the rival stays out, and to stay out if the rival enters"
        ],
        [
          "p",
          {
            "zh": "在这个矩形内部，每家企业都希望**对手不进时进入、对手进入时不进**，于是模型预测的是一个集合而非一个点：$\\mathcal E_\\theta(x,\\varepsilon)=\\{(1,0),(0,1)\\}$。",
            "en": "Inside this rectangle, each firm wants to **enter if the rival stays out and stay out if the rival enters**, so the model predicts a set rather than a point: $\\mathcal E_\\theta(x,\\varepsilon)=\\{(1,0),(0,1)\\}$."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "支付冲击连续时，恰好落在边界上的概率为零，所以用弱不等号还是严格不等号并不改变概率。保留**弱**不等号的好处是：它描述的是完整的对应，把最优反应条件一直留在眼前，便于检查和教学。",
            "en": "With continuous payoff shocks, hitting a boundary exactly has probability zero, so weak and strict inequalities agree in probability. Keeping the **weak** inequalities is still useful: they describe the complete correspondence and keep the best-response conditions visible for checking and teaching."
          }
        ],
        [
          "p",
          {
            "zh": "生成的地图固定 $\\kappa_1=\\kappa_2=0.2$、$\\Delta=1.0$。因此多重均衡发生在 $-0.2\\leq\\varepsilon_1\\leq 0.8$ 且 $-0.2\\leq\\varepsilon_2\\leq 0.8$。在 $\\varepsilon=(0.2,0.5)$，两个非对称剖面都满足最优反应不等式；在 $\\varepsilon=(-1.0,-0.5)$，两家都不进入。地图的彩色区域在 $(\\varepsilon_1,\\varepsilon_2)\\in[-1.4,1.4]^2$ 上用 $181\\times181$ 网格逐点分类，中央矩形同时包含 $(1,0)$ 与 $(0,1)$；这是对模型的确定性分类，不是抽样市场数据。",
            "en": "The generated map fixes $\\kappa_1=\\kappa_2=0.2$ and $\\Delta=1.0$, so multiplicity occurs for $-0.2\\leq\\varepsilon_1\\leq 0.8$ and $-0.2\\leq\\varepsilon_2\\leq 0.8$. At $\\varepsilon=(0.2,0.5)$ both asymmetric profiles satisfy their best-response inequalities; at $\\varepsilon=(-1.0,-0.5)$ neither firm enters. The colored regions classify a $181$ by $181$ grid over $(\\varepsilon_1,\\varepsilon_2)\\in[-1.4,1.4]^2$, and the central rectangle contains both $(1,0)$ and $(0,1)$; it is a deterministic classification of the model, not sampled market data."
          }
        ],
        [
          "vis",
          "entryCorrespondence",
          {
            "zh": "移动 $\\kappa_1,\\kappa_2,\\Delta$，观察均衡对应的区域如何移动。阴影矩形就是多重均衡区：在其中任何一点，$(1,0)$ 与 $(0,1)$ **同时**是纯策略纳什均衡——模型只给出一个集合，而不是一个结果。",
            "en": "Move $\\kappa_1,\\kappa_2,\\Delta$ and watch the regions of the equilibrium correspondence move. The shaded rectangle is the multiplicity region: at any point inside it, $(1,0)$ and $(0,1)$ are **simultaneously** pure-strategy Nash equilibria — the model delivers a set, not an outcome."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "应逐一检验所有单边偏离来分类区域。在多重均衡矩形的严格内部，均衡集恰为 $\\{(1,0),(0,1)\\}$。采用弱最优反应时，左下角还允许 $(0,0)$，右上角还允许 $(1,1)$。连续冲击给这些边界事件零概率；确定性网格与边界测试仍必须保留它们。",
            "en": "Classify regions by testing every unilateral deviation. In the strict interior of the multiplicity rectangle the equilibrium set is exactly $\\{(1,0),(0,1)\\}$. With weak best responses, its lower corner also admits $(0,0)$ and its upper corner also admits $(1,1)$. Continuous shocks assign these boundary events probability zero; deterministic grid and boundary tests must nevertheless retain them."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "选择规则补全数据生成过程",
        "en": "A selection rule completes the data-generating process"
      },
      "bl": [
        [
          "p",
          {
            "zh": "均衡对应本身**没有**给多重均衡区内的观测剖面分配任何概率。要给观测剖面一个完整概率，必须再补一个均衡选择（equilibrium-selection）机制。例如设 $\\lambda(x,\\varepsilon)\\in[0,1]$ 为两个非对称剖面都是均衡时、选择 $(1,0)$ 的条件概率，则选到 $(0,1)$ 的概率为 $1-\\lambda(x,\\varepsilon)$。",
            "en": "The equilibrium correspondence alone assigns **no** probability to the observed profile inside the multiplicity region. A complete probability model needs an equilibrium-selection mechanism. For example, let $\\lambda(x,\\varepsilon)\\in[0,1]$ be the conditional probability of selecting $(1,0)$ when both asymmetric profiles are equilibria; the probability of $(0,1)$ in that region is then $1-\\lambda(x,\\varepsilon)$."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**“优化器返回列表里的第一个均衡”不是无害的实现细节**。它也是一种选择规则——只不过其排序依据是**软件约定**，而不是企业对如何协调的经济叙述。如果你的估计结果依赖于遍历顺序，那这个依赖本身就是要报告的内容。",
            "en": "**“The optimizer returns the first equilibrium in a list” is not a harmless implementation detail.** It is also a selection rule — one whose ordering comes from a **software convention** rather than an economic account of how firms coordinate. If your estimates depend on the enumeration order, that dependence is part of what must be reported."
          }
        ],
        [
          "p",
          {
            "zh": "常数 $\\lambda$ 简单到可以做模拟，但它同时是一个**实质性限制**：真实的机场存在、在位者身份、企业身份或事前协调过程，都可能让选择依赖于市场与支付实现。若不指定选择，计量模型作为数据生成过程（DGP）就是**不完整的**；它仍然能限制结果概率，但只能依赖那些“选择无从发挥”的事件与“某剖面至少可选”的事件。",
            "en": "A constant $\\lambda$ is simple enough to simulate, but it is also a **substantive restriction**: airport presence, incumbent status, firm identity, or a pre-play coordination process could all make selection depend on the market and the payoff realization. Without a specified selection rule the econometric model is **incomplete as a data-generating process (DGP)**; it can still restrict outcome probabilities, but only through events where selection has no discretion and events where a profile is at least available."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "不指定选择机制时的概率界",
        "en": "Probability bounds without a selection mechanism"
      },
      "bl": [
        [
          "p",
          {
            "zh": "记 $Y\\in\\{(0,0),(1,0),(0,1),(1,1)\\}$ 为观测到的市场结构。对剖面 $a$ 定义“唯一均衡”概率与“是否属于均衡集”的概率：",
            "en": "Let $Y\\in\\{(0,0),(1,0),(0,1),(1,1)\\}$ denote the observed market structure. For profile $a$, define the “unique equilibrium” probability and the “belongs to the equilibrium set” probability:"
          }
        ],
        [
          "eq",
          "\\begin{aligned} L_a(x;\\theta)&:=\\Prb_\\theta\\left(\\mathcal E_\\theta(x,\\varepsilon)=\\{a\\}\\mid X=x\\right), \\\\ U_a(x;\\theta)&:=\\Prb_\\theta\\left(a\\in\\mathcal E_\\theta(x,\\varepsilon)\\mid X=x\\right). \\end{aligned}",
          "下界 = 唯一均衡的概率；上界 = 属于均衡集的概率",
          "Lower bound = probability that $a$ is the unique equilibrium; upper bound = probability that $a$ belongs to the equilibrium set"
        ],
        [
          "p",
          {
            "zh": "当 $a$ 是唯一均衡时它必被观测到；当 $a$ 被观测到时它必属于均衡集。因此任何支撑在均衡对应上的选择机制都满足",
            "en": "Whenever $a$ is the unique equilibrium it must be observed, and whenever $a$ is observed under the model it must belong to the equilibrium set. Hence every selection mechanism supported on the equilibrium correspondence satisfies"
          }
        ],
        [
          "eq",
          "L_a(x;\\theta)\\leq \\Prb(Y=a\\mid X=x)\\leq U_a(x;\\theta)",
          "必要概率界（双不等）",
          "The necessary probability bounds"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**这里用词决定结论的强度**。上式给出的是**必要条件**：它能把参数值排除掉，但除非另证充分性，满足这些界的参数值只构成一个**外区（outer region）**，而不是锐识别集（sharp identified set）。把它叫作“识别集”，等于断言每个被保留的参数都能在某个可容许选择机制下生成观测分布——而上式只证明了反面。此外，逐个结果的边际界未必能施加一个联合选择分布所需的**全部联合限制**。",
            "en": "**Word choice here decides how strong the conclusion is.** The inequalities above are **necessary** conditions: they can rule parameter values out, but unless sufficiency is established, the values satisfying them form an **outer region**, not the sharp identified set. Calling it an identified set would claim that every retained value can generate the observed distribution under some admissible selection mechanism — and the inequalities have only shown the reverse. Separate outcome-by-outcome bounds may also fail to impose all the **joint** restrictions implied by a single selection distribution over the full correspondence."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "从条件界到矩不等式",
        "en": "From conditional bounds to moment inequalities"
      },
      "bl": [
        [
          "p",
          {
            "zh": "取 $Z(X)$ 为非负工具变量或协变量空间区域的示性变量向量。上界蕴含",
            "en": "Let $Z(X)$ be a nonnegative instrument or a vector of indicators for regions of the covariate space. The upper bound implies"
          }
        ],
        [
          "eq",
          "\\mathbb{E}\\left[ Z(X)\\left\\{ \\mathbf{1}(Y=a) - \\mathbf{1}\\bigl(a\\in\\mathcal E_\\theta(X,\\varepsilon)\\bigr) \\right\\} \\right] \\leq 0",
          "上界矩不等式：“观测到它”不能比“它可选”更常有",
          "Upper moment inequality: observing a profile cannot be more frequent than its availability"
        ],
        [
          "p",
          {
            "zh": "下界蕴含",
            "en": "The lower bound implies"
          }
        ],
        [
          "eq",
          "\\mathbb{E}\\left[ Z(X)\\left\\{ \\mathbf{1}\\bigl(\\mathcal E_\\theta(X,\\varepsilon)=\\{a\\}\\bigr) - \\mathbf{1}(Y=a) \\right\\} \\right] \\leq 0",
          "下界矩不等式：“唯一均衡”不能比“被观测到”更常有",
          "Lower moment inequality: being the unique equilibrium cannot be more frequent than being observed"
        ],
        [
          "p",
          {
            "zh": "简单冲击分布下，可解析计算涉及 $\\varepsilon$ 的概率。使用**共同模拟抽样**（common simulation draws）时，各参数点共用同一组随机输入，近似误差随被积函数变化。所选分布及其相关结构是模型设定的一部分。允许 $\\varepsilon_1$ 与 $\\varepsilon_2$ 相关，会改变多重均衡矩形中的概率质量，最优反应不等式保持不变。",
            "en": "In practice, probabilities involving $\\varepsilon$ may be evaluated analytically for a simple shock distribution, or approximated with **common simulation draws**. Each parameter value uses the same random inputs; its integration error depends on the corresponding integrand. The chosen distribution and its correlation structure are part of the maintained model: allowing $\\varepsilon_1$ and $\\varepsilon_2$ to be correlated can change the probability mass assigned to the multiplicity rectangle **without changing** the best-response inequalities."
          }
        ],
        [
          "p",
          {
            "zh": "对无条件的教学情形，设样本频率为 $\\widehat p_a$，一个样本判据是",
            "en": "For an unconditional teaching case with sample frequency $\\widehat p_a$, one sample criterion is"
          }
        ],
        [
          "eq",
          "Q_N(\\theta):=\\sum_a\\left[ \\bigl(L_a(\\theta)-\\widehat p_a\\bigr)_+^2 + \\bigl(\\widehat p_a-U_a(\\theta)\\bigr)_+^2 \\right],\\qquad r_+:=\\max\\{r,0\\}",
          "违反量判据：为零意味着没有一条样本不等式被违反",
          "A violation criterion: zero means none of the sample inequalities is violated"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**$Q_N=0$ 只是“没有被违反”**，不是“参数正确”。由于抽样波动，置信区域一般不能仅由精确的零点集定义。矩不等式的推断取决于**哪些矩在候选参数处绑定**：远低于零的矩几乎不提供反对该点的证据，而接近零的矩决定了极限分布与临界值（参见 Pakes 等，2015）。把 $Q_N$ 的零点集直接当作识别集报告，是把“未拒绝”偷换成了“可识别”。",
            "en": "**$Q_N=0$ only means “not violated”**, not “correct”. Because of sampling variation, a confidence region generally cannot be defined by the exact zero set alone. Inference with moment inequalities depends on **which moments bind** at a candidate parameter: a moment far below zero contributes little evidence against that point, while a moment near zero determines the limiting distribution and the critical value (see Pakes et al., 2015). Reporting the zero set of $Q_N$ as an identified set swaps “not rejected” for “identified”."
          }
        ]
      ]
    },
    {
      "id": "selection-workshop",
      "t": {
        "en": "Calculate the selection mass before estimating it",
        "zh": "先计算均衡选择的概率质量"
      },
      "bl": [
        [
          "eq",
          "a_i=\\Phi(-\\kappa_i),\\quad b_i=\\Phi(\\Delta-\\kappa_i),\\quad \\mu=(b_1-a_1)(b_2-a_2)",
          "独立正态冲击的区域概率",
          "Independent normal shock region masses"
        ],
        [
          "eq",
          "p_{00}=a_1a_2,\\quad p_{11}=(1-b_1)(1-b_2),\\quad L_{10}=(1-a_1)b_2-\\mu,\\quad L_{01}=b_1(1-a_2)-\\mu",
          "唯一与非对称区域的概率",
          "Unique and asymmetric region probabilities"
        ],
        [
          "eq",
          "p_{10}=L_{10}+\\lambda\\mu,\\quad p_{01}=L_{01}+(1-\\lambda)\\mu",
          "同一选择机制的概率分配",
          "A single selection allocation"
        ],
        [
          "p",
          {
            "en": "In this two-firm, one-multiplicity-region model at fixed covariates, the unique-outcome probabilities, adding-up and $L_{10} \\le p_{10} \\le L_{10} + \\mu$ are jointly sufficient: when $\\mu > 0$, $\\lambda = (p_{10} - L_{10})/\\mu$ constructs the selection rule. For $\\mu = 0$, all probabilities are fixed. Separate bounds in richer overlapping correspondences may still define only an outer region.",
            "zh": "在固定协变量的这个两企业、单一多重区域模型中，唯一结果概率、加总约束及 $L_{10} \\le p_{10} \\le L_{10} + \\mu$ 联合充分：$\\mu > 0$ 时，$\\lambda = (p_{10} - L_{10})/\\mu$ 构造出选择规则。$\\mu = 0$ 时全部概率固定。更复杂的重叠均衡对应中，单独概率界仍可能只是外部区域。"
          }
        ],
        [
          "eq",
          "\\Pr(\\text{any service})=1-p_{00},\\quad \\mathbb E[N]=1-p_{00}+p_{11}",
          "固定参数下不依赖选择的目标",
          "Selection-free targets at fixed parameters"
        ],
        [
          "p",
          {
            "en": "At $\\kappa=(0.15,-0.05)$, $\\Delta=0.9$, varying $\\lambda$ changes Carrier 1 presence while any-service stays fixed. A subsidy $s$ to Firm 1 changes any-service to $1-\\Phi(-\\kappa_1-s)\\Phi(-\\kappa_2)$. Parameter uncertainty remains; carrier-identity targets additionally need selection treatment. A market bootstrap retains negatively correlated outcome frequencies.",
            "zh": "在 $\\kappa=(0.15,-0.05)$、$\\Delta=0.9$ 时，改变 $\\lambda$ 会改变承运人 1 的存在概率，但任一服务概率不变。给企业 1 的补贴 $s$ 使任一服务概率变为 $1-\\Phi(-\\kappa_1-s)\\Phi(-\\kappa_2)$。参数不确定性仍存在；承运人身份目标还需处理选择。市场 bootstrap 保留结果频率之间的负相关。"
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "一个已完成的模拟市场总体",
        "en": "A worked simulated market population"
      },
      "bl": [
        [
          "p",
          {
            "zh": "代码用种子 991 抽取 100,000 对独立标准正态支付冲击，令基准利润指标 $\\kappa=(0.15,-0.05)$、竞争效应 $\\Delta=0.9$。对每个模拟市场枚举全部四个剖面并记录 PSNE 集合。**唯一均衡频率**给出下界，**属于均衡集的频率**给出上界。模拟得到的多重均衡率为 $0.10218$。选择实验在双重均衡区以概率 $0.8$ 选 $(1,0)$，种子 123。",
            "en": "The code draws 100,000 independent pairs of standard normal payoff shocks with seed 991, setting base-profit indices $\\kappa=(0.15,-0.05)$ and competition effect $\\Delta=0.9$. For each simulated market it enumerates all four profiles and records the PSNE set. **Unique-equilibrium frequencies** give the lower bounds; **equilibrium-membership frequencies** give the upper bounds. The simulated multiplicity rate is $0.10218$. The selection experiment chooses $(1,0)$ with probability $0.8$ in the two-equilibrium region, using seed 123."
          }
        ],
        [
          "table",
          {
            "head": [
              {
                "zh": "结果",
                "en": "outcome"
              },
              {
                "zh": "下界",
                "en": "lower bound"
              },
              {
                "zh": "选中频率",
                "en": "selected freq"
              },
              {
                "zh": "上界",
                "en": "upper bound"
              }
            ],
            "align": [
              "left",
              "right",
              "right",
              "right"
            ],
            "capZh": "模拟数据 —— 100,000 个双企业市场，支付冲击种子 991，选择种子 123",
            "capEn": "SIMULATED DATA — 100,000 two-firm markets, payoff-shock seed 991, selection seed 123",
            "rows": [
              [
                "$(0,0)$",
                "0.22929",
                "0.22929",
                "0.22929"
              ],
              [
                "$(1,0)$",
                "0.36100",
                "0.44396",
                "0.46318"
              ],
              [
                "$(0,1)$",
                "0.26862",
                "0.28784",
                "0.37080"
              ],
              [
                "$(1,1)$",
                "0.03891",
                "0.03891",
                "0.03891"
              ]
            ]
          }
        ],
        [
          "ul",
          [
            {
              "zh": "在模拟的连续冲击分布下，多重均衡改变非对称结果概率。$(0,0)$ 或 $(1,1)$ 与其他均衡共存的边界事件概率为零，因此本实验中两者的选中频率等于上下界。",
              "en": "Under the simulated continuous shock distribution, multiplicity changes the asymmetric outcome probabilities. The boundary events at which $(0,0)$ or $(1,1)$ coexist with another equilibrium have probability zero, so their selected frequencies equal the lower and upper bounds in this experiment."
            },
            {
              "zh": "$(1,0)$ 的选中频率更靠近它的**上界**，因为模拟在多重均衡区给该剖面分配了 $0.8$ 的选择概率。",
              "en": "The selected frequency of $(1,0)$ sits closer to its **upper** bound because the simulation assigns that profile a selection probability of $0.8$ in the multiplicity region."
            },
            {
              "zh": "每个选中频率都落在它自己的无选择区间内——这正是练习 9.14 要求你用声明的种子去核验的那件事。",
              "en": "Every selected frequency lies inside its own selection-free interval — exactly what exercise 9.14 asks you to verify with the declared seeds."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "这个计算使用的是**真实模拟参数与已知冲击分布**，它**没有**从选中频率中估计 $\\theta$。它检验的是枚举逻辑与三类事件（唯一均衡、被选中结果、属于均衡集）之间的逻辑关系。参数恢复练习检验的是实现是否在模拟 DGP 下正确；它**不**建立该设定的经验有效性。",
            "en": "This calculation uses the **true simulated parameters and the known shock distribution**; it does **not** estimate $\\theta$ from the selected frequencies. It checks enumeration and the logical relation between unique-equilibrium events, selected outcomes, and equilibrium-membership events. The parameter-recovery exercise checks the implementation under the simulated DGP; it does **not** establish the empirical validity of the specification."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "竞争改变模糊区域的大小",
        "en": "Competition changes the size of the ambiguous region"
      },
      "bl": [
        [
          "p",
          {
            "zh": "多重均衡矩形每一侧的宽度都是 $\\Delta$。竞争效应越大，“每家都想单独进入但不想同时进入”的支付冲击集合就越大。在独立连续冲击、对称固定指标的例子里，因此多重均衡的概率随 $\\Delta$ 上升。",
            "en": "The width of each side of the multiplicity rectangle is $\\Delta$. A larger competitive effect expands the set of payoff shocks for which each firm wants to enter alone but not together. Under independent continuous shocks in the symmetric fixed-index example, the probability of multiplicity therefore rises with $\\Delta$."
          }
        ],
        [
          "p",
          {
            "zh": "测试套件用 80,000 对标准正态冲击、种子 88 说明该结果。在 $\\kappa=(0,0)$ 时，模拟的多重均衡概率在 $\\Delta=0.4$ 为 $0.02370$，在 $\\Delta=1.0$ 为 $0.11611$。",
            "en": "The test suite illustrates the result with 80,000 standard normal shock pairs and seed 88. At $\\kappa=(0,0)$ the simulated multiplicity probability is $0.02370$ when $\\Delta=0.4$ and $0.11611$ when $\\Delta=1.0$."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "这解释了为什么**强策略替代会让单个观测到的市场结构变得不那么有信息量**：更多实现允许两个非对称均衡，于是结果概率中更大的份额取决于选择——而选择恰恰是数据里看不到的部分。",
            "en": "This explains why **strong strategic substitution can make a single observed market structure less informative** about stand-alone profitability: more realizations admit two asymmetric equilibria, so a larger share of the outcome probability depends on selection — precisely the part the data do not reveal."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "这两个数字是**指定参数下的模拟频率**，不是航企竞争效应的估计。请勿在报告中引用为“航空业竞争效应约为 $0.4$ 到 $1.0$”。",
            "en": "These two numbers are **simulation frequencies at specified parameters**, not estimates of airline competitive effects. Do not cite them as evidence that “airline competition effects are about 0.4 to 1.0”."
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "政策改变对应关系",
        "en": "A policy changes the correspondence"
      },
      "bl": [
        [
          "p",
          {
            "zh": "假设一项政策给企业 1 的进入支付增加补贴 $s$，则其基准利润指标变为 $\\kappa_1+s$。反事实均衡集是",
            "en": "Suppose a policy adds subsidy $s$ to Firm 1’s entry payoff, so its base-profit index becomes $\\kappa_1+s$. The counterfactual equilibrium set is"
          }
        ],
        [
          "eq",
          "\\mathcal E_\\theta^{cf}(x,\\varepsilon;s):=\\mathcal E_\\theta\\bigl((\\kappa_1+s,\\kappa_2),\\Delta,\\varepsilon\\bigr)",
          "反事实对应：在补贴后的新指标下重新求全部最优反应",
          "The counterfactual correspondence: recompute all best responses under the subsidized indices"
        ],
        [
          "p",
          {
            "zh": "研究者必须**重新计算全部最优反应**。把观测到的企业 1 的 $0$ 机械地改成 $1$、同时固定企业 2 的动作，可能得到一个**不是**反事实均衡的剖面。",
            "en": "The researcher must **recompute all best responses**. Mechanically changing an observed zero to one for Firm 1 while leaving Firm 2’s action fixed can produce a profile that is **not** a counterfactual equilibrium."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "政策可以**把唯一结果变成多重均衡集**。在本仓库的测试里，冲击 $(-0.2,0.3)$、指标 $(0,0)$、$\\Delta=1$ 给出唯一剖面 $(0,1)$；把企业 1 的指标提高 $0.5$ 后，均衡集变成 $\\{(1,0),(0,1)\\}$，而 $(1,1)$ 仍然在集外。也就是说，补贴带来的政策结论是一个**集合**，而不是一句“进入变为 1”。",
            "en": "A policy can **turn a unique outcome into a multiple-equilibrium set**. In the repository test, shocks $(-0.2,0.3)$, indices $(0,0)$, and $\\Delta=1$ yield the unique profile $(0,1)$; raising Firm 1’s index by $0.5$ changes the equilibrium set to $\\{(1,0),(0,1)\\}$, while $(1,1)$ remains outside. The subsidy’s policy conclusion is therefore a **set**, not the sentence “entry flips to 1”."
          }
        ],
        [
          "p",
          {
            "zh": "若选择机制未指定，政策概率通常仍然是集合值。记 $q$ 为可容许选择规则，对一个目标 $T$（例如“至少一家企业服务该市场”的概率），报告的政策集应同时涵盖参数与选择的不确定：",
            "en": "If selection is unspecified, a policy probability usually remains set valued. Let $q$ denote an admissible selection rule. For a target $T$ — such as the probability that at least one firm serves the market — the reported policy set should account for parameter and selection uncertainty:"
          }
        ],
        [
          "eq",
          "\\mathcal T^{cf}:=\\left\\{ T(\\theta,q;s): \\theta\\in\\Theta_{\\mathrm{outer}},\\ q\\in\\mathcal Q(\\theta) \\right\\}",
          "政策集：外区参数 $\\times$ 可容许选择规则",
          "The policy set: outer-region parameters times admissible selection rules"
        ],
        [
          "co",
          "warn",
          {
            "zh": "这里 $\\Theta_{\\mathrm{outer}}$ 是**必要条件不等式**保留的参数区域，**不是锐识别集**。用外区会让政策集比锐范围更宽。这种保守性应当**明说**，而不是藏在脚注里——否则读者会把区间宽度误读为纯粹的计算误差。",
            "en": "Here $\\Theta_{\\mathrm{outer}}$ is the parameter region retained by **necessary inequalities**, **not** a sharp identified set. Using an outer region can widen the policy set beyond the sharp range. That conservatism should be **stated**, not buried in a footnote — otherwise readers misread the width of the interval as pure computational slack."
          }
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "赖特修正案与政策边界",
        "en": "The Wright Amendment and the policy boundary"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Ciliberto 与 Tamer (2009) 把这一套逻辑的多企业版本用于达拉斯 Love 出发的市场。他们的政策练习从 **93 个市场**中移除赖特限制，并重新计算预测的市场结构。模型预期废止会增加由 Love Field 服务的市场数。该文把这一练习描述为**短期、模型内**预测，并报告估计集内参数变化下的范围。",
            "en": "Ciliberto and Tamer (2009) apply a many-firm version of this logic to markets out of Dallas Love. Their policy exercise removes the Wright restriction from **93 markets** and recomputes predicted market structures. The model predicts that repeal increases the number of markets served from Love Field. The paper describes the exercise as a **short-run within-model** prediction and reports ranges across parameters in the estimated set."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "本仓库的两企业代码**无法复现**那个结果。它缺少航空数据、企业身份、机场存在、市场协变量、相关冲击，以及该文的估计过程。赖特修正案出现在本章，是因为它是一个真实的、均衡对应确实要紧的决策；前面的人工补贴只展示逻辑如何运转。",
            "en": "The two-player code in this repository **cannot reproduce** that result. It lacks the airline data, firm identities, airport presence, market covariates, correlated shocks, and the paper’s estimation procedure. The Wright Amendment belongs in the chapter because it states a real decision for which the equilibrium correspondence matters; the artificial subsidy shows only how the logic works."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "另一层限制：改变机场存在或承运人网络的政也可能改变那些在短期进入方程里被当作**固定**的协变量。要把视野拉长，就需要一个网络调整模型，而静态博弈不提供这种反应。",
            "en": "A further limitation: a policy that changes airport presence or a carrier’s network can also change covariates treated as **fixed** in a short-run entry equation. Extending the horizon then requires a model of network adjustment, which the static game does not supply."
          }
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "进入结论会在哪里失效",
        "en": "Where the entry conclusion can fail"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**信息结构**：完全信息假设要求企业观察到彼此进入决策相关的支付冲击。若企业持有私人信息，均衡概念与概率映射都会改变。观测到的时序、航线公告与制度规则，应当用来决定选哪一种。",
            "en": "**Information structure:** complete information requires firms to observe the payoff shocks relevant to each other’s entry decisions. If firms instead hold private information, the equilibrium concept and the probability mapping both change. Observed timing, route announcements, and institutional rules should inform that choice."
          }
        ],
        [
          "p",
          {
            "zh": "**静态性**：模型把每个市场当作企业已达成均衡。而航空进入涉及沉没成本、重复互动、容量与网络互补性。若这些力量主导了政策反应，单期支付方程可以拟合截面，却错过反事实。",
            "en": "**Static timing:** the model treats each market as if firms have reached an equilibrium. Airline entry can involve sunk costs, repeated interaction, capacity, and network complementarities. If those forces drive the policy response, a one-period payoff equation can fit the cross-section yet miss the counterfactual."
          }
        ],
        [
          "p",
          {
            "zh": "**冲击分布具有识别力量**：正态性、企业间独立性、尺度归一化都会改变分配给每个均衡区域的概率。在一个分布下稳定的优化，并不等于评估了替代分布。",
            "en": "**The shock distribution carries identifying force:** normality, independence across firms, and scale normalization all affect the probability assigned to every equilibrium region. Stable optimization under one distribution is not an assessment of alternatives."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**“选择机制不会随政策改变”是一个未声明的假设**。从受管制市场估出的选择规则，在航线限制被取消后没有理由保持不变。无选择界避开了这一外推，但代价是政策集可能很宽——**那个宽度本身就是答案的一部分**，不应被当成需要隐藏的缺陷。",
            "en": "**“The selection mechanism stays invariant after the policy” is an unstated assumption.** A rule estimated from regulated markets need not remain invariant when a route restriction is removed. Selection-free bounds avoid one extrapolation, but they can leave a wide policy set — and **that width is part of the answer**, not a defect to be hidden."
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
            "zh": "**解读（Interpretation）**：先分清博弈内部的信息结构、均衡集与选择机制各自的角色。",
            "en": "**Interpretation:** first separate the information structure inside the game, the equilibrium set, and the role of the selection mechanism."
          }
        ],
        [
          "q",
          {
            "zh": "**9.1** 解释：企业如何能在一个完全信息博弈中行动，而研究者却面对未观测的支付冲击？",
            "en": "**9.1** Explain how firms can play a complete-information game while the researcher faces unobserved payoff shocks."
          },
          [
            [
              "冲击 $\\varepsilon$ 在两家企业行动前被共同观测：企业知道彼此的支付函数与实现值，所以市场内部是完全信息；研究者看不到 $\\varepsilon$，不确定的是研究者，模型对研究者是 $\\mathcal E_\\theta(x,\\varepsilon)$ 这一确定性对应。",
              "The shock $\\varepsilon$ is observed by both firms before they act: each knows the other’s payoff function and the realized values, so the game inside a market has complete information; the researcher does not observe $\\varepsilon$, so the uncertainty is the researcher’s and the model is a deterministic correspondence $\\mathcal E_\\theta(x,\\varepsilon)$.",
              true,
              "正确。完全信息描述的是**决策者之间**的信息关系，而不是决策者与计量学者之间的关系。$\\varepsilon$ 是共同知识，因此可以使用纯策略纳什均衡；研究者的不完全信息表现为 $\\varepsilon$ 的联合分布 $\\gamma$，它只影响各均衡集被实现的**概率**，不影响给定 $\\varepsilon$ 时哪些剖面是均衡。把两者混淆会误以为企业面对不确定性，从而错误地改用贝叶斯博弈。",
              "Correct. Complete information describes the informational relation **among the decision makers**, not between them and the econometrician. $\\varepsilon$ is common knowledge, which licenses pure-strategy Nash equilibrium; the researcher’s incomplete information appears as the joint distribution $\\gamma$ of $\\varepsilon$, which governs the probability that each equilibrium set is realized but not which profiles are equilibria at a given $\\varepsilon$. Conflating the two wrongly implies firms face uncertainty and would call for a Bayesian game."
            ],
            [
              "企业同样面对不完全信息，只是用期望支付最大化。",
              "Firms face incomplete information too, and simply maximize expected payoff.",
              false,
              "企业观测到实现的冲击；只有研究者不观测。企业不需要对 $\\varepsilon$ 取期望。",
              "Firms observe the realized shocks; only the researcher does not. Firms do not need to take expectations over $\\varepsilon$."
            ],
            [
              "$\\varepsilon$ 是私人信号，因此均衡概念必须是贝叶斯纳什。",
              "$\\varepsilon$ is a private signal, so the equilibrium concept must be Bayesian Nash.",
              false,
              "模型假设冲击被彼此观测，这正是可以使用 PSNE（而不是贝叶斯博弈）的原因。",
              "The model assumes the shocks are mutually observed, which is exactly why PSNE, not a Bayesian game, is the equilibrium concept."
            ],
            [
              "研究者观测不到 $\\varepsilon$，所以模型给不出任何可检验含义。",
              "Since the researcher cannot observe $\\varepsilon$, the model yields no testable implications.",
              false,
              "$\\varepsilon$ 的分布把模型映射为各结果剖面的概率，从而给出概率界与矩不等式，这些是可检验的。",
              "The distribution of $\\varepsilon$ maps the model to probabilities over outcome profiles, which deliver testable probability bounds and moment inequalities."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.2** 对观测到的剖面 $(1,0)$：当它是唯一均衡时研究者学到什么，与当 $(0,1)$ 也是均衡时学到什么，二者有何不同？",
            "en": "**9.2** For an observed profile $(1,0)$, compare what the researcher learns when it is unique with what is learned when $(0,1)$ is also an equilibrium."
          },
          [
            [
              "唯一时模型无需选择机制就预测 $(1,0)$，观测直接对应唯一均衡事件（给出下界 $L_a$）；$(0,1)$ 也是均衡时，观测只说明 $\\varepsilon$ 落在多重均衡矩形内并由某个选择机制选中了 $(1,0)$，模型只能给出区间 $[L_a,U_a]$。",
              "When unique, the model predicts $(1,0)$ without any selection rule and the observation corresponds to the unique-equilibrium event, giving the lower bound $L_a$; when $(0,1)$ is also an equilibrium, the observation only says $\\varepsilon$ lies in the multiplicity rectangle and some selection rule chose $(1,0)$, so the model gives only the interval $[L_a,U_a]$.",
              true,
              "正确。唯一性让数据与事件 $\\{\\mathcal E_\\theta(x,\\varepsilon)=\\{a\\}\\}$ 一一对应，这是下界 $L_a$ 的来源；多重性意味着同一 $\\varepsilon$ 可以产生两个剖面，观测只约束“$a$ 属于均衡集”，这是上界 $U_a$ 的来源，而区间内的具体值取决于选择机制 $\\lambda$。因此同一个观测剖面在两种情况下承载的识别信息强度截然不同，报告时必须区分。",
              "Correct. Uniqueness makes the data correspond one-to-one with the event $\\{\\mathcal E_\\theta(x,\\varepsilon)=\\{a\\}\\}$, the source of the lower bound $L_a$; multiplicity means one $\\varepsilon$ can generate two profiles, so the observation only constrains “$a$ belongs to the equilibrium set”, the source of the upper bound $U_a$, and where inside the interval the probability lies depends on the selection rule $\\lambda$. The same observed profile therefore carries very different identifying content in the two cases, and reports must distinguish them."
            ],
            [
              "两种情况完全相同，因为观测到的都是 $(1,0)$。",
              "The two cases are identical, because $(1,0)$ is observed in both.",
              false,
              "不同的是模型是否需要选择机制才能给出预测，这直接决定观测是点预测还是区间约束。",
              "What differs is whether the model needs a selection mechanism to make a prediction, which determines whether the observation is a point prediction or an interval restriction."
            ],
            [
              "多重均衡下 $(1,0)$ 的概率更高，因为有更多机会被选中。",
              "Under multiplicity $(1,0)$ is more likely, because there are more chances to be selected.",
              false,
              "多重性只会加宽区间，并不提高该剖面的概率。",
              "Multiplicity only widens the interval; it does not raise the probability of that profile."
            ],
            [
              "多重均衡下无法得到任何界。",
              "Under multiplicity no bounds can be obtained at all.",
              false,
              "“属于均衡集”这一事件仍然给出上界，只是不再给出点预测。",
              "Membership in the equilibrium set still supplies an upper bound; only the point prediction is lost."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.3** 给出 $\\Delta$ 的经济解释，并说明它的尺度为什么依赖 $\\varepsilon_i$ 的归一化。",
            "en": "**9.3** Give an economic interpretation of $\\Delta$ and explain why its scale depends on the normalization of $\\varepsilon_i$."
          },
          [
            [
              "$\\Delta>0$ 是**竞争效应**：对手进入使企业 $i$ 的支付下降 $\\Delta$，即战略替代的强度。它只在相对于 $\\kappa$ 与 $\\varepsilon$ 的尺度时才有意义：均衡集只依赖 $\\kappa_i+\\varepsilon_i$ 与 $\\kappa_i-\\Delta+\\varepsilon_i$，若把 $\\varepsilon$ 与 $\\kappa,\\Delta$ 同比例缩放，均衡集不变，因此必须对 $\\varepsilon$ 的尺度做归一化。",
              "$\\Delta>0$ is the **competition effect**: the rival’s entry lowers Firm $i$’s payoff by $\\Delta$, i.e. the strength of strategic substitution. It is meaningful only relative to the scale of $\\kappa$ and $\\varepsilon$: the equilibrium set depends only on $\\kappa_i+\\varepsilon_i$ and $\\kappa_i-\\Delta+\\varepsilon_i$, so scaling $\\varepsilon$, $\\kappa$ and $\\Delta$ by a common factor leaves it unchanged, which is why the scale of $\\varepsilon$ must be normalized.",
              true,
              "正确。均衡条件是比较 $\\kappa_i+\\varepsilon_i$ 与 $0$、以及 $\\kappa_i-\\Delta+\\varepsilon_i$ 与 $0$；这些比较在同比例缩放下不变，因此 $\\Delta$ 的**数值**没有独立含义，只有它相对于冲击尺度（例如取 $\\mathrm{Var}(\\varepsilon_i)=1$）的比值可识别。这也解释了为什么冲击分布的正态性、独立性与尺度归一化都会影响分配给每个均衡区域的概率。",
              "Correct. The equilibrium conditions compare $\\kappa_i+\\varepsilon_i$ and $\\kappa_i-\\Delta+\\varepsilon_i$ with zero; these comparisons are invariant to a common rescaling, so the **number** $\\Delta$ carries no separate meaning — only its ratio to the shock scale (for instance with $\\mathrm{Var}(\\varepsilon_i)=1$) is identified. This also explains why normality, independence and scale normalization of the shock distribution all affect the probability assigned to each equilibrium region."
            ],
            [
              "$\\Delta$ 是固定成本，与竞争无关。",
              "$\\Delta$ is a fixed cost and has nothing to do with competition.",
              false,
              "它是竞争对手在场导致的支付下降，属于战略替代参数，而不是与进入决策无关的固定成本。",
              "It is the payoff reduction caused by the rival’s presence, a strategic-substitution parameter rather than a fixed cost independent of the entry decision."
            ],
            [
              "$\\Delta$ 的数值本身可识别，所以不需要归一化。",
              "The number $\\Delta$ is identified on its own, so no normalization is needed.",
              false,
              "均衡集对 $\\kappa,\\Delta,\\varepsilon$ 的共同缩放不变，因此只有相对量被钉住。",
              "The equilibrium set is invariant to a common rescaling of $\\kappa,\\Delta,\\varepsilon$, so only relative magnitudes are pinned down."
            ],
            [
              "$\\Delta<0$ 表示战略互补，与本模型无关。",
              "$\\Delta<0$ would mean strategic complements, which is irrelevant here.",
              false,
              "模型假设 $\\Delta>0$；负值定义的是另一个模型，不是无关的模型。",
              "The model assumes $\\Delta>0$; a negative value defines a different model, not an irrelevant one."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.4** 解释：为什么“取软件返回的第一个均衡”本身就是一种均衡选择规则。",
            "en": "**9.4** Explain why taking the first equilibrium returned by software is an equilibrium-selection rule."
          },
          [
            [
              "按固定顺序返回第一个均衡，等于在多重均衡区域里给某个剖面赋予选择概率 1、其余为 0：它是一个**退化的选择机制**，与常数 $\\lambda$ 一样是实质性限制。",
              "Returning the first equilibrium in a fixed list assigns selection probability one to one profile and zero to the rest inside the multiplicity region: it is a **degenerate selection mechanism**, and like a constant $\\lambda$ it is a substantive restriction.",
              true,
              "正确。选择机制的定义就是在 $\\mathcal E_\\theta(x,\\varepsilon)$ 含多个剖面时给出条件概率；枚举器的排序把这件事做完了，只是依据是软件约定（列表顺序、求解器实现）而不是经济协调过程。它会直接决定多重均衡区域的观测频率，从而影响 $\\hat p_a$、矩不等式与政策预测。因此不指定选择并不等于“没有假设”——默认顺序也是一种假设，只是未声明。",
              "Correct. A selection mechanism is by definition the conditional probability assigned when $\\mathcal E_\\theta(x,\\varepsilon)$ contains several profiles; the enumerator’s ordering does exactly that, only on a software convention (list order, solver implementation) rather than an economic coordination process. It directly determines observed frequencies inside the multiplicity region and hence $\\hat p_a$, the moment inequalities and the policy predictions. Leaving selection unspecified is therefore not “no assumption” — the default ordering is one, merely unstated."
            ],
            [
              "它只是数值实现细节，不影响模型含义。",
              "It is only a numerical implementation detail with no effect on the model.",
              false,
              "它在多重均衡区域赋予概率，因而改变数据生成过程与矩，属于模型内容而不是实现细节。",
              "It assigns probability inside the multiplicity region and therefore changes the data-generating process and the moments; it is model content, not an implementation detail."
            ],
            [
              "它等价于随机均匀选择，因为列表顺序是任意的。",
              "It is equivalent to uniform random selection, because the list order is arbitrary.",
              false,
              "固定顺序是退化的（概率为 1），不是均匀的；任意不等于等概率。",
              "A fixed order is degenerate (probability one), not uniform; arbitrary does not mean equiprobable."
            ],
            [
              "只要报告了使用的是哪个求解器，就不需要声明选择机制。",
              "Reporting which solver was used removes the need to state a selection mechanism.",
              false,
              "报告工具只记录了约定，并没有提供经济上的选择解释，也没有消除它对结果的影响。",
              "Reporting the tool documents the convention but supplies no economic account of selection and does not remove its effect on results."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.5** 陈述把选择机制从受管制航线搬到废止后的航线所需要的那条政策不变性主张。",
            "en": "**9.5** State the policy-invariance claim required to carry a selection mechanism from regulated routes to routes after repeal."
          },
          [
            [
              "需要声明：选择机制 $\\lambda(x,\\varepsilon)$（或更一般的 $q$）在政策前后**保持不变**——受管制市场里协调到某个剖面的过程，在限制取消后仍以同一方式运作。这是关于政策不变性的实质假设。",
              "The claim is that the selection mechanism $\\lambda(x,\\varepsilon)$ (or the more general $q$) is **invariant** to the policy — the process that coordinated on a profile in regulated markets still operates the same way after the restriction is lifted. This is a substantive policy-invariance assumption.",
              true,
              "正确。只有把估计自受管制市场的选择规则原样搬到取消限制后的市场，政策反事实才是一个点；否则 $\\lambda$ 必须随制度变化重新推导。赖特修正案恰好改变了 incumbent 身份、机场存在与航线限制，这些都可能进入选择规则，所以不变性值得怀疑。无选择概率界放弃了这一外推，代价是政策集更宽——宽度本身就是结论的一部分。",
              "Correct. Only by carrying the selection rule estimated on regulated markets unchanged to post-repeal markets does the policy counterfactual become a point; otherwise $\\lambda$ must be re-derived as the institution changes. The Wright Amendment changes incumbent status, airport presence and route restrictions, any of which can enter the selection rule, so invariance is doubtful. Selection-free bounds abandon that extrapolation at the cost of a wider policy set — and that width is part of the answer."
            ],
            [
              "只需要假设均衡是纯策略的。",
              "Only the assumption that equilibria are pure-strategy is needed.",
              false,
              "PSNE 已被假设；它并不决定多重均衡区域内会被选中哪一个。",
              "PSNE is already assumed; it does not determine which profile is selected inside the multiplicity region."
            ],
            [
              "只要参数估计不变，选择机制就可以随政策改变。",
              "As long as parameter estimates are unchanged, the selection mechanism may change with the policy.",
              false,
              "改变选择会改变政策概率，即使参数固定；不变性正是需要额外承担的那条主张。",
              "Changing selection changes the policy probability even with fixed parameters; invariance is exactly the extra claim that must be made."
            ],
            [
              "无选择概率界也需要选择机制在政策后不变。",
              "Selection-free probability bounds also require the selection mechanism to be invariant after the policy.",
              false,
              "概率界正是为了不必指定选择而设计的，因此不要求其不变性。",
              "The bounds are designed precisely so that selection need not be specified, so they do not require its invariance."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**推导（Derivations）**：从单方面偏离出发，写出不等式、多重均衡矩形、概率界与矩不等式。",
            "en": "**Derivations:** start from unilateral deviations and derive the inequalities, the multiplicity rectangle, the probability bounds and the moment inequalities."
          }
        ],
        [
          "q",
          {
            "zh": "**9.6** 从单方面偏离出发，推导 $(0,0)$、$(1,0)$、$(0,1)$、$(1,1)$ 四个剖面的均衡条件。",
            "en": "**9.6** Derive the equilibrium conditions for $(0,0)$, $(1,0)$, $(0,1)$ and $(1,1)$ from unilateral deviations."
          },
          [
            [
              "$(0,0)$ 要求 $\\kappa_i+\\varepsilon_i\\leq0$；$(1,0)$ 要求 $\\kappa_1+\\varepsilon_1\\geq0$ 且 $\\kappa_2-\\Delta+\\varepsilon_2\\leq0$；$(0,1)$ 要求 $\\kappa_1-\\Delta+\\varepsilon_1\\leq0$ 且 $\\kappa_2+\\varepsilon_2\\geq0$；$(1,1)$ 要求 $\\kappa_i-\\Delta+\\varepsilon_i\\geq0$（$i=1,2$）。",
              "$(0,0)$ requires $\\kappa_i+\\varepsilon_i\\leq0$; $(1,0)$ requires $\\kappa_1+\\varepsilon_1\\geq0$ and $\\kappa_2-\\Delta+\\varepsilon_2\\leq0$; $(0,1)$ requires $\\kappa_1-\\Delta+\\varepsilon_1\\leq0$ and $\\kappa_2+\\varepsilon_2\\geq0$; $(1,1)$ requires $\\kappa_i-\\Delta+\\varepsilon_i\\geq0$ for $i=1,2$.",
              true,
              "正确。定义式 $\\pi_i(a_i,a_{-i})\\geq\\pi_i(1-a_i,a_{-i})$ 在对手行动固定时比较进入与不进入。例如在 $(1,0)$ 中，企业 1 的偏离是退出：$\\kappa_1+\\varepsilon_1\\geq0$；企业 2 的偏离是进入：$0\\geq\\kappa_2-\\Delta+\\varepsilon_2$。注意进入时要面对竞争对手，所以支付里出现 $-\\Delta$；不进入的支付恒为 0。四条不等式正是模型原语与观测剖面之间的联结。",
              "Correct. The definition $\\pi_i(a_i,a_{-i})\\geq\\pi_i(1-a_i,a_{-i})$ compares entering with staying out for each firm while the rival’s action is held fixed. In $(1,0)$, for instance, Firm 1 deviates by exiting, giving $\\kappa_1+\\varepsilon_1\\geq0$, and Firm 2 deviates by entering, giving $0\\geq\\kappa_2-\\Delta+\\varepsilon_2$. Note that entering faces the rival and therefore carries $-\\Delta$, while staying out pays zero identically. These four inequalities are the link between the model primitives and the observed profiles."
            ],
            [
              "$(1,0)$ 要求两家都满足 $\\kappa_i+\\varepsilon_i\\geq0$，因为两家都想进入。",
              "$(1,0)$ requires $\\kappa_i+\\varepsilon_i\\geq0$ for both firms, because both want to enter.",
              false,
              "企业 2 面对在位者时宁可退出，对应的是 $\\kappa_2-\\Delta+\\varepsilon_2\\leq0$。",
              "Firm 2 prefers to stay out against an incumbent, which is $\\kappa_2-\\Delta+\\varepsilon_2\\leq0$."
            ],
            [
              "只需检查联合偏离，单方面偏离不足以构成均衡。",
              "Only joint deviations need checking; unilateral deviations are not enough for equilibrium.",
              false,
              "纳什均衡的定义正是“没有利可图的单方面偏离”，所以逐家检查进入与退出的偏离是全部要求。",
              "Nash equilibrium is defined by the absence of a profitable unilateral deviation, so checking each firm’s enter/exit deviation is exactly what is required."
            ],
            [
              "$(0,0)$ 的均衡条件是 $\\kappa_i+\\varepsilon_i\\geq0$。",
              "The equilibrium condition for $(0,0)$ is $\\kappa_i+\\varepsilon_i\\geq0$.",
              false,
              "这会使得在 $(0,0)$ 下进入是有利可图的；正确方向恰好相反。",
              "That would make entry profitable at $(0,0)$; the correct inequality goes the other way."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.7** 对 $(1,0)$ 与 $(0,1)$ 的条件取交集，推导多重均衡矩形。",
            "en": "**9.7** Intersect the conditions for $(1,0)$ and $(0,1)$ to derive the multiplicity rectangle."
          },
          [
            [
              "$(1,0)$ 给出 $\\varepsilon_1\\geq-\\kappa_1$、$\\varepsilon_2\\leq\\Delta-\\kappa_2$；$(0,1)$ 给出 $\\varepsilon_1\\leq\\Delta-\\kappa_1$、$\\varepsilon_2\\geq-\\kappa_2$。交集为 $-\\kappa_i\\leq\\varepsilon_i\\leq\\Delta-\\kappa_i$（$i=1,2$），每边宽度 $\\Delta$；$\\kappa=(0.2,0.2)$、$\\Delta=1.0$ 时即 $-0.2\\leq\\varepsilon_i\\leq0.8$。",
              "$(1,0)$ gives $\\varepsilon_1\\geq-\\kappa_1$ and $\\varepsilon_2\\leq\\Delta-\\kappa_2$; $(0,1)$ gives $\\varepsilon_1\\leq\\Delta-\\kappa_1$ and $\\varepsilon_2\\geq-\\kappa_2$. The intersection is $-\\kappa_i\\leq\\varepsilon_i\\leq\\Delta-\\kappa_i$ for $i=1,2$, a rectangle of width $\\Delta$ on each side; with $\\kappa=(0.2,0.2)$ and $\\Delta=1.0$ this is $-0.2\\leq\\varepsilon_i\\leq0.8$.",
              true,
              "正确。矩形的经济含义是：每家企业单独进入都值得（$\\varepsilon_i\\geq-\\kappa_i$），但一旦对手进入就不值得（$\\varepsilon_i\\leq\\Delta-\\kappa_i$），于是两条非对称剖面同时是均衡。宽度正好等于竞争效应 $\\Delta$——竞争越强，多重均衡区域越大，同一观测市场的识别信息越依赖选择机制。",
              "Correct. Economically the rectangle says each firm would enter alone ($\\varepsilon_i\\geq-\\kappa_i$) but would not want to face the rival ($\\varepsilon_i\\leq\\Delta-\\kappa_i$), so both asymmetric profiles are equilibria at once. Its width equals the competition effect $\\Delta$: stronger substitution enlarges the multiplicity region and makes the identifying content of an observed market depend more on the selection mechanism."
            ],
            [
              "两个条件相交后得到 $\\kappa_i\\leq\\varepsilon_i\\leq\\Delta+\\kappa_i$。",
              "Intersecting the two conditions gives $\\kappa_i\\leq\\varepsilon_i\\leq\\Delta+\\kappa_i$.",
              false,
              "上下界分别是 $-\\kappa_i$ 与 $\\Delta-\\kappa_i$；常数的符号由偏离不等式的方向决定。",
              "The limits are $-\\kappa_i$ and $\\Delta-\\kappa_i$; the signs of the constants come from the direction of the deviation inequalities."
            ],
            [
              "矩形宽度是 $2\\Delta$，因为两侧各展宽一次。",
              "The rectangle has width $2\\Delta$, because each side is widened once.",
              false,
              "每边长度是 $\\Delta$，从 $-\\kappa_i$ 到 $\\Delta-\\kappa_i$。",
              "Each side has length $\\Delta$, running from $-\\kappa_i$ to $\\Delta-\\kappa_i$."
            ],
            [
              "多重均衡区域与 $\\Delta$ 无关，只由 $\\kappa$ 决定。",
              "The multiplicity region does not depend on $\\Delta$, only on $\\kappa$.",
              false,
              "上界是 $\\Delta-\\kappa_i$，所以宽度恰好等于 $\\Delta$。",
              "The upper limit is $\\Delta-\\kappa_i$, so the width is exactly $\\Delta$."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.8** 证明无选择机制下的必要概率界 $L_a(x;\\theta)\\leq\\Prb(Y=a\\mid X=x)\\leq U_a(x;\\theta)$。",
            "en": "**9.8** Prove the necessary probability bounds $L_a(x;\\theta)\\leq\\Prb(Y=a\\mid X=x)\\leq U_a(x;\\theta)$ without a selection mechanism."
          },
          [
            [
              "设 $q$ 是支撑在 $\\mathcal E_\\theta(x,\\varepsilon)$ 上的任意选择分布：若 $\\mathcal E_\\theta=\\{a\\}$ 则 $q(a)=1$，故 $\\Prb(Y=a)\\geq L_a$；又因 $Y\\in\\mathcal E_\\theta$ 几乎必然，$\\Prb(Y=a)\\leq U_a$。",
              "Let $q$ be any selection distribution supported on $\\mathcal E_\\theta(x,\\varepsilon)$: if $\\mathcal E_\\theta=\\{a\\}$ then $q(a)=1$, so $\\Prb(Y=a)\\geq L_a$; and since $Y\\in\\mathcal E_\\theta$ almost surely, $\\Prb(Y=a)\\leq U_a$.",
              true,
              "正确。证明只用两条逻辑：唯一均衡必须被观测到（给下界），观测到的剖面必须属于均衡集（给上界）。它对**任何**选择机制都成立，所以是必要条件，不需要知道 $\\lambda$。也因为不涉及各结果之间的联合约束，它不保证界内的每个向量都能由某个单一选择分布实现——这正是它只给出外区的原因。",
              "Correct. The proof uses only two facts: a unique equilibrium must be observed (lower bound), and an observed profile must belong to the equilibrium set (upper bound). It holds for **every** selection mechanism, so it is necessary and does not require knowing $\\lambda$. Precisely because it imposes no joint restriction across outcomes, it does not guarantee that every vector inside the bounds is generated by a single selection distribution — which is why it yields only an outer region."
            ],
            [
              "下界来自 $q(a)=0$，因为非唯一均衡可能不被选中。",
              "The lower bound comes from $q(a)=0$, because a non-unique equilibrium may fail to be selected.",
              false,
              "下界来自唯一均衡事件，在那里 $q(a)=1$。",
              "The lower bound comes from the unique-equilibrium event, where $q(a)=1$."
            ],
            [
              "上界来自 $\\Prb(Y\\neq a)$，方向相反。",
              "The upper bound comes from $\\Prb(Y\\neq a)$, with the inequality reversed.",
              false,
              "上界来自“属于均衡集”这一事件 $a\\in\\mathcal E_\\theta$。",
              "The upper bound follows from the membership event $a\\in\\mathcal E_\\theta$."
            ],
            [
              "该证明需要假设选择概率 $\\lambda$ 恒定。",
              "The proof requires the selection probability $\\lambda$ to be constant.",
              false,
              "论证对任意可容许的 $q$ 都成立；恒定是额外的限制，不是证明的前提。",
              "The argument holds for arbitrary admissible $q$; constancy is an extra restriction, not a premise of the proof."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.9** 解释为什么逐项的必要界不足以建立联合充分性，并构造一个边际界可行、但不存在任何单一联合选择分布的抽象例子。",
            "en": "**9.9** Explain why separate necessary bounds need not establish joint sufficiency. Construct a simple abstract example in which marginal bounds are feasible but no single joint selection distribution exists."
          },
          [
            [
              "因为逐剖面的界不施加**联合**约束。反例：只有两个状态、概率各 $\\frac{1}{2}$，且两个状态的均衡集都是 $\\{a,b\\}$。于是 $L_a=L_b=0$、$U_a=U_b=1$，边际界允许 $\\Prb(Y=a)=\\Prb(Y=b)=0$；但必有一个被选中，任何单一选择分布都要求 $\\Prb(Y=a)+\\Prb(Y=b)=1$，该向量不可实现。",
              "Because outcome-by-outcome bounds impose no **joint** restriction. Counterexample: two states with probability $\\frac{1}{2}$ each, and in both states the equilibrium set is $\\{a,b\\}$. Then $L_a=L_b=0$ and $U_a=U_b=1$, so the marginal bounds admit $\\Prb(Y=a)=\\Prb(Y=b)=0$; but one of the two must be selected, so any single selection distribution requires $\\Prb(Y=a)+\\Prb(Y=b)=1$ and that vector is infeasible.",
              true,
              "正确。这个例子说明“逐项可行”不等于“联合可行”：界只检查每个 $\\Prb(Y=a)$ 是否落在自己的区间内，而不检查这些概率是否来自同一个选择分布。因此由必要界得到的参数集是**外区**，不是锐识别集；要得到锐集必须补上跨剖面的联合约束（例如显式建模 $\\lambda$，或证明任何可行边际都能被某个 $q$ 实现）。",
              "Correct. The example shows that item-by-item feasibility is not joint feasibility: the bounds only check whether each $\\Prb(Y=a)$ lies in its own interval, not whether those probabilities come from one selection distribution. Hence the parameter set delivered by necessary bounds is an **outer region**, not a sharp identified set; sharpness requires adding the joint restrictions across profiles (for instance by modeling $\\lambda$ explicitly, or by proving that every feasible marginal vector is generated by some $q$)."
            ],
            [
              "不存在这样的例子，因为逐项界总是联合可行的。",
              "No such example exists, because marginal feasibility always implies joint feasibility.",
              false,
              "两状态例子正是被边际可行性掩盖的联合不可行。",
              "The two-state example is exactly a joint infeasibility hidden by marginal feasibility."
            ],
            [
              "只要把界收紧到 $[0,\\frac{1}{2}]$ 就能恢复锐性。",
              "Tightening the bounds to $[0,\\frac{1}{2}]$ restores sharpness.",
              false,
              "换一组界可以改变外区，但在一般情况下并不证明联合充分性。",
              "Choosing different bounds changes the outer region but does not in general prove joint sufficiency."
            ],
            [
              "联合可行性由冲击独立性保证。",
              "Joint feasibility is guaranteed by independence of the shocks.",
              false,
              "冲击独立性决定均衡事件的概率，与是否存在单一选择分布无关。",
              "Independence of shocks governs the probabilities of equilibrium events, not the existence of a single selection distribution."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.10** 从条件概率界推导无条件矩不等式（上界与下界各一条）。",
            "en": "**9.10** Derive the unconditional moment inequalities from the conditional bounds."
          },
          [
            [
              "对上界乘以非负工具 $Z(X)$ 并取期望得 $\\E[Z(X)\\{\\ind(Y=a)-\\ind(a\\in\\mathcal E_\\theta(X,\\varepsilon))\\}]\\leq0$；对下界同法得 $\\E[Z(X)\\{\\ind(\\mathcal E_\\theta(X,\\varepsilon)=\\{a\\})-\\ind(Y=a)\\}]\\leq0$。",
              "Multiplying the upper bound by a nonnegative instrument $Z(X)$ and taking expectations gives $\\E[Z(X)\\{\\ind(Y=a)-\\ind(a\\in\\mathcal E_\\theta(X,\\varepsilon))\\}]\\leq0$; treating the lower bound the same way gives $\\E[Z(X)\\{\\ind(\\mathcal E_\\theta(X,\\varepsilon)=\\{a\\})-\\ind(Y=a)\\}]\\leq0$.",
              true,
              "正确。推导分两步：先把条件概率不等式改写成条件期望不等式（例如 $\\E[\\ind(Y=a)\\mid X=x]\\leq\\Prb(a\\in\\mathcal E_\\theta\\mid X=x)$），再乘上非负的 $Z(X)$ 并取无条件期望。$Z$ 取示性函数时就是子样本上的不等式；取一般非负工具则给出更多矩。概率项 $L_a,U_a$ 由 $\\varepsilon$ 的分布计算（解析或共同模拟抽样），其分布与相关结构属于维护模型。",
              "Correct. The derivation has two steps: first rewrite the conditional probability inequality as a conditional expectation inequality (for instance $\\E[\\ind(Y=a)\\mid X=x]\\leq\\Prb(a\\in\\mathcal E_\\theta\\mid X=x)$), then multiply by the nonnegative $Z(X)$ and take unconditional expectations. With $Z$ an indicator this is an inequality on a subsample; a general nonnegative instrument yields additional moments. The probability terms $L_a,U_a$ are computed from the distribution of $\\varepsilon$ analytically or by common simulation draws, and that distribution and its correlation structure are part of the maintained model."
            ],
            [
              "不需要 $Z$ 非负，任何工具变量都可以。",
              "$Z$ need not be nonnegative; any instrument will do.",
              false,
              "非负性正是取期望后不等式方向得以保持的原因。",
              "Nonnegativity is exactly what preserves the direction of the inequality after taking expectations."
            ],
            [
              "矩不等式直接比较 $\\hat p_a$ 与观测频率，不涉及 $L_a,U_a$。",
              "The moment inequalities compare $\\hat p_a$ with observed frequencies and do not involve $L_a,U_a$.",
              false,
              "模型一侧的对象正是 $L_a,U_a$；样本频率只以样本 analogues 的形式进入。",
              "The model-side objects are $L_a,U_a$; sample frequencies enter only as their sample analogues."
            ],
            [
              "取期望会引入额外假设，所以应停留在条件界。",
              "Taking expectations introduces extra assumptions, so one should stay with the conditional bounds.",
              false,
              "取期望只是用工具做投影，并不添加行为假设。",
              "Taking expectations is a projection using the instrument; it adds no behavioral assumption."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.11** 对独立标准正态冲击，把多重均衡概率写成正态分布函数之差乘积的形式。",
            "en": "**9.11** For independent standard normal shocks, write the multiplicity probability as a product of normal CDF differences."
          },
          [
            [
              "在 $\\varepsilon_1,\\varepsilon_2$ 独立标准正态下，多重均衡概率为 $\\left[\\Phi(\\Delta-\\kappa_1)-\\Phi(-\\kappa_1)\\right]\\left[\\Phi(\\Delta-\\kappa_2)-\\Phi(-\\kappa_2)\\right]$；$\\kappa=(0,0)$ 时简化为 $\\left[\\Phi(\\Delta)-\\frac{1}{2}\\right]^2$。",
              "With independent standard normal shocks the multiplicity probability is $\\left[\\Phi(\\Delta-\\kappa_1)-\\Phi(-\\kappa_1)\\right]\\left[\\Phi(\\Delta-\\kappa_2)-\\Phi(-\\kappa_2)\\right]$, which at $\\kappa=(0,0)$ simplifies to $\\left[\\Phi(\\Delta)-\\frac{1}{2}\\right]^2$.",
              true,
              "正确。矩形条件 $-\\kappa_i\\leq\\varepsilon_i\\leq\\Delta-\\kappa_i$ 对两家企业分别给出一维区间，独立性使联合概率成为两个正态分布函数之差（即各自区间的概率）的乘积。例如 $\\Delta=1$ 时 $(0.8413-0.5)^2\\approx0.1165$，与种子 88 下 80,000 次模拟得到的 $0.11611$ 接近；$\\Delta=0.4$ 时 $(0.6554-0.5)^2\\approx0.0242$，模拟为 $0.02370$。差异是抽样误差，不是公式错误。",
              "Correct. The rectangle conditions $-\\kappa_i\\leq\\varepsilon_i\\leq\\Delta-\\kappa_i$ give one-dimensional intervals for each firm, and independence makes the joint probability the product of two normal CDF differences, i.e. the probability of each interval. For $\\Delta=1$, for example, $(0.8413-0.5)^2\\approx0.1165$, close to the 80,000-draw frequency of $0.11611$ under seed 88; at $\\Delta=0.4$, $(0.6554-0.5)^2\\approx0.0242$ against $0.02370$ simulated. The gaps are sampling error, not a formula error."
            ],
            [
              "多重均衡概率等于 $\\Phi(\\Delta-\\kappa_1)\\Phi(\\Delta-\\kappa_2)$，因为没有下界。",
              "The multiplicity probability equals $\\Phi(\\Delta-\\kappa_1)\\Phi(\\Delta-\\kappa_2)$, because there is no lower limit.",
              false,
              "必须减去下界对应的作用，即 $\\Phi(-\\kappa_i)$。",
              "The lower limit must be subtracted, which is the role of $\\Phi(-\\kappa_i)$."
            ],
            [
              "由于相关结构未知，正态下也无法写出闭式。",
              "Because the correlation structure is unknown, no closed form exists even under normality.",
              false,
              "在独立性下该概率是有限个正态分布函数之差的产品，有闭式。",
              "Under independence the probability is a finite product of normal CDF differences, which is a closed form."
            ],
            [
              "该概率与 $\\Delta$ 无关，因为 $\\Delta$ 只移动上界。",
              "The probability is independent of $\\Delta$, because $\\Delta$ only shifts the upper limit.",
              false,
              "移动上界会改变区间长度，因此该概率随 $\\Delta$ 上升。",
              "Moving the upper limit changes the interval length, so the probability rises with $\\Delta$."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**计算与可复现性（Computation and reproducibility）**：把上面的对应关系放进代码，并记录种子、抽样单位与临界值规则。",
            "en": "**Computation and reproducibility:** put the correspondences above into code and record seeds, sampling units and critical-value rules."
          }
        ],
        [
          "q",
          {
            "zh": "**9.12** 运行 `tests/python/test_ch12_static_game.py`。把每个测试对应到本章的均衡条件、概率界或政策操作。",
            "en": "**9.12** Run `tests/python/test_ch12_static_game.py`. Match each test to an equilibrium condition, bound, or policy operation in the chapter."
          },
          [
            [
              "均衡枚举测试逐个检查四个剖面的单方面偏离（均衡条件）；概率界测试核对表中每个“选中频率”落在无选择区间 $[L_a,U_a]$ 内（必要概率界）；竞争实验检查多重均衡概率随 $\\Delta$ 上升（竞争效应）；补贴实验重新计算 $\\kappa_1+s$ 下的均衡集（政策操作）。",
              "The equilibrium-enumeration test checks each of the four profiles against unilateral deviations (the equilibrium conditions); the probability-bound test checks that every selected frequency in the table lies inside its selection-free interval $[L_a,U_a]$ (the necessary bounds); the competition experiment checks that the multiplicity probability rises with $\\Delta$ (the competition effect); the subsidy experiment recomputes the equilibrium set under $\\kappa_1+s$ (the policy operation).",
              true,
              "正确。每一类检验对应本章的一个逻辑环节，而不是笼统的“代码能跑”：枚举对应最优反应定义，区间对应必要概率界，$\\Delta$ 实验对应多重均衡矩形宽度，补贴对应政策反事实对应关系。把对应关系写清楚，才能判断某个测试通过意味着哪一条论证被验证——例如界测试通过只说明频率落在区间内，不说明参数被识别。",
              "Correct. Each group maps to one logical step of the chapter rather than to a vague “the code runs”: enumeration maps to the best-response definition, the interval check to the necessary bounds, the $\\Delta$ experiment to the width of the multiplicity rectangle, and the subsidy to the policy counterfactual correspondence. Making these mappings explicit is what lets a passing test mean something specific — the bound test passing shows only that frequencies lie inside their intervals, not that parameters are identified."
            ],
            [
              "所有测试都在估计 $\\theta$，只是目标函数不同。",
              "All the tests estimate $\\theta$, merely with different objective functions.",
              false,
              "这些测试使用已知的模拟参数，检验的是运算，而不是估计。",
              "These tests use known simulated parameters; they verify operations, not estimation."
            ],
            [
              "测试只覆盖均衡枚举，概率界与政策由理论保证。",
              "The tests cover only equilibrium enumeration; bounds and policy are guaranteed by theory.",
              false,
              "测试套件包含界与政策检查，正因为它们也是需要检验的代码路径。",
              "The suite includes bound and policy checks precisely because those are code paths that need testing too."
            ],
            [
              "通过测试即证明模型对航空数据有效。",
              "Passing the tests proves the model is valid for the airline data.",
              false,
              "测试在维护的两企业模拟 DGP 下运行，不接触航空数据。",
              "The tests run under a maintained two-firm simulated DGP and do not touch the airline data."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.13** 复现均衡对应图。通过对所有单方面偏离的检验来核对每个网格点，而不是使用硬编码区域。",
            "en": "**9.13** Reproduce the entry-correspondence figure. Check every grid point by testing all unilateral deviations rather than using hard-coded regions."
          },
          [
            [
              "在 $181\\times181$ 的 $(\\varepsilon_1,\\varepsilon_2)\\in[-1.4,1.4]^2$ 网格上，对每个点枚举四个剖面并逐一检验两家企业的单方面偏离（四条不等式），由结果着色，而不是预先画矩形；这样得到固定参数 $\\kappa_1=\\kappa_2=0.2$、$\\Delta=1.0$ 下的**精确模型分类**。",
              "On a $181\\times181$ grid over $(\\varepsilon_1,\\varepsilon_2)\\in[-1.4,1.4]^2$, enumerate the four profiles at every point and test each firm’s unilateral deviations (the four inequalities), coloring each point from the result rather than drawing regions by hand; this gives an **exact model classification** for the fixed parameters $\\kappa_1=\\kappa_2=0.2$ and $\\Delta=1.0$.",
              true,
              "正确。硬编码区域会掩盖枚举器中的错误：若偏离检验写错，画出的图仍可能“看起来对”。逐点检验可以复核中心矩形正是 $-0.2\\leq\\varepsilon_1\\leq0.8$、$-0.2\\leq\\varepsilon_2\\leq0.8$，且其中同时包含 $(1,0)$ 与 $(0,1)$；在 $(0.2,0.5)$ 处两个非对称剖面都满足最优反应，在 $(-1.0,-0.5)$ 处两家都不进入。它是模型分类图，不是市场数据。",
              "Correct. Hard-coded regions would hide errors in the enumerator: a mis-specified deviation test could still produce a plausible-looking picture. Point-by-point testing verifies that the central rectangle is exactly $-0.2\\leq\\varepsilon_1\\leq0.8$ and $-0.2\\leq\\varepsilon_2\\leq0.8$, that it contains both $(1,0)$ and $(0,1)$, that at $(0.2,0.5)$ both asymmetric profiles satisfy best responses, and that at $(-1.0,-0.5)$ neither firm enters. It is a model-classification figure, not market data."
            ],
            [
              "可以直接按矩形条件着色，因为矩形与枚举等价且更快。",
              "One may color directly by the rectangle conditions, because that is equivalent to enumeration and faster.",
              false,
              "那等于把结论当作前提；本练习的目的正是独立检验枚举器。",
              "That assumes the conclusion instead of testing it; the point of the exercise is to verify the enumerator independently."
            ],
            [
              "网格越粗越好，$181\\times181$ 只是历史遗留。",
              "A coarser grid is better; $181\\times181$ is a historical accident.",
              false,
              "分辨率决定边界显示的清晰程度，这个约定是可复现配方的一部分。",
              "Resolution determines how cleanly boundaries appear; the convention is part of the reproducible recipe."
            ],
            [
              "该图使用了估计的 $\\kappa$ 与 $\\Delta$，因此可以作为实证结论。",
              "The figure uses estimated $\\kappa$ and $\\Delta$, so it can support empirical conclusions.",
              false,
              "$\\kappa$ 与 $\\Delta$ 是固定输入而非估计量；图是模型分类，不是估计结果。",
              "$\\kappa$ and $\\Delta$ are fixed inputs, not estimates; the figure is a model classification, not an estimation result."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.14** 用声明的种子复现概率界表，验证每个选中频率都落在其无选择区间内。",
            "en": "**9.14** Reproduce the bounds table with the declared seeds. Verify every selected frequency lies within its selection-free interval."
          },
          [
            [
              "表由 100,000 个市场、冲击种子 991、选择种子 123 生成：$(0,0)$ 区间 $[0.22929,0.22929]$、选中 $0.22929$；$(1,0)$ 区间 $[0.36100,0.46318]$、选中 $0.44396$；$(0,1)$ 区间 $[0.26862,0.37080]$、选中 $0.28784$；$(1,1)$ 区间 $[0.03891,0.03891]$、选中 $0.03891$。每行都满足 $L_a\\leq\\hat p_a\\leq U_a$。",
              "The table comes from 100,000 markets with shock seed 991 and selection seed 123: $(0,0)$ has interval $[0.22929,0.22929]$ with selected frequency $0.22929$; $(1,0)$ has $[0.36100,0.46318]$ with $0.44396$; $(0,1)$ has $[0.26862,0.37080]$ with $0.28784$; $(1,1)$ has $[0.03891,0.03891]$ with $0.03891$. Every row satisfies $L_a\\leq\\hat p_a\\leq U_a$.",
              true,
              "正确。下界是“唯一均衡”的频率，上界是“属于均衡集”的频率；两者由同一批模拟市场给出，因此可以逐行核对。$(0,0)$ 与 $(1,1)$ 的两端相等，因为在该战略替代模型里它们一旦出现就是唯一的；多重性只让两个非对称结果的区间变宽。这个练习使用**真参数与已知冲击分布**，不估计 $\\theta$。",
              "Correct. The lower bound is the unique-equilibrium frequency and the upper bound the equilibrium-membership frequency, both from the same simulated markets, so the check is row by row. The two bounds coincide for $(0,0)$ and $(1,1)$ because in this strategic-substitutes model those profiles are unique whenever they occur; multiplicity widens only the two asymmetric intervals. The exercise uses the **true parameters and the known shock distribution** and does not estimate $\\theta$."
            ],
            [
              "只要选中频率落在区间外就说明代码有错。",
              "Any selected frequency outside its interval proves the code is wrong.",
              false,
              "区间由同一批模拟抽样得到；超出区间说明逻辑有误，而不是抽样失败。",
              "The interval comes from the same simulation draws; a violation would signal a logic error rather than sampling failure."
            ],
            [
              "两个相等端点的行说明模拟没有随机性。",
              "The rows with equal bounds show the simulation has no randomness.",
              false,
              "两端相等反映这些剖面在出现时唯一，与是否存在随机性无关。",
              "Equal bounds reflect uniqueness of those profiles when they occur, which has nothing to do with randomness."
            ],
            [
              "$(1,0)$ 的选中频率应等于其下界，因为选择概率是 0.8。",
              "The selected frequency of $(1,0)$ should equal its lower bound, because the selection probability is 0.8.",
              false,
              "$0.8$ 的选择把频率推向下界之上、朝上界靠拢。",
              "A selection probability of 0.8 pushes the frequency above the lower bound and toward the upper bound."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.15** 把多重均衡区域的选择概率从 0.8 改为 0.2。报告哪些结果频率会移动、哪些保持不变。",
            "en": "**9.15** Change the multiplicity selection probability from 0.8 to 0.2. Report which outcome frequencies move and which remain fixed."
          },
          [
            [
              "只有 $(1,0)$ 与 $(0,1)$ 移动：$(1,0)$ 下落、$(0,1)$ 上升；$(0,0)$ 与 $(1,1)$ 完全不变，因为它们在出现时总是唯一均衡，下界等于上界，选择机制对它们没有自由裁量权。",
              "Only $(1,0)$ and $(0,1)$ move: $(1,0)$ falls and $(0,1)$ rises; $(0,0)$ and $(1,1)$ are unchanged because they are always the unique equilibrium when they occur, their lower and upper bounds coincide, and selection has no discretion over them.",
              true,
              "正确。选择机制只在两个非对称剖面同时是均衡时才起作用，因此只有那一块概率质量在二者之间重新分配；总质量守恒，多重均衡的**概率**本身不变（它由冲击分布与 $\\Delta$ 决定，与被选中哪一个无关）。这也说明频率的可变性来源：不在选择区域里的结果对选择假设不敏感，而在区域里的结果高度敏感——这正是无选择界存在的理由。",
              "Correct. Selection operates only where the two asymmetric profiles are both equilibria, so only that block of probability mass is reallocated between them; total mass is preserved and the **probability** of multiplicity itself is unchanged, being determined by the shock distribution and $\\Delta$ rather than by which profile is chosen. This also identifies the source of variability: outcomes outside the selection region are insensitive to the selection assumption while those inside are highly sensitive — exactly why selection-free bounds exist."
            ],
            [
              "四个频率都会改变，因为选择机制影响整个 DGP。",
              "All four frequencies change, because the selection mechanism affects the whole DGP.",
              false,
              "选择机制对唯一均衡的剖面没有自由裁量权。",
              "Selection has no discretion over unique-equilibrium profiles."
            ],
            [
              "$(0,0)$ 的频率会下降，因为选择更偏向 $(0,1)$。",
              "The frequency of $(0,0)$ falls, because selection favors $(0,1)$.",
              false,
              "$(0,0)$ 的质量来自两家都不想进入的实现，不受选择概率影响。",
              "The mass of $(0,0)$ comes from realizations where neither firm wants to enter and is untouched by the selection probability."
            ],
            [
              "多重均衡概率也会随 $\\lambda$ 改变。",
              "The multiplicity probability also changes with $\\lambda$.",
              false,
              "多重性是均衡集的性质，不是选择概率的性质。",
              "Multiplicity is a property of the equilibrium set, not of the selection probability."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.16** 对 $\\Delta$ 的网格重复多重均衡实验。把模拟频率与解析正态分布函数表达式比较。",
            "en": "**9.16** Repeat the multiplicity experiment for a grid of $\\Delta$ values. Compare simulation frequencies with the analytic normal-CDF expression."
          },
          [
            [
              "多重均衡概率随 $\\Delta$ 上升；$\\kappa=(0,0)$、独立标准正态下理论值为 $[\\Phi(\\Delta)-0.5]^2$。模拟频率与解析式只差抽样误差：$\\Delta=0.4$ 时模拟 $0.02370$ 对理论约 $0.0242$，$\\Delta=1.0$ 时模拟 $0.11611$ 对理论约 $0.1165$。",
              "The multiplicity probability rises with $\\Delta$; with $\\kappa=(0,0)$ and independent standard normals the analytic value is $[\\Phi(\\Delta)-0.5]^2$. Simulated frequencies differ only by sampling error: at $\\Delta=0.4$ the simulation gives $0.02370$ against about $0.0242$, and at $\\Delta=1.0$ it gives $0.11611$ against about $0.1165$.",
              true,
              "正确。比较的意义在于用一条已知的解析曲线校准模拟器：若模拟频率系统偏离 $[\\Phi(\\Delta)-0.5]^2$，枚举或概率计算就有错误。经济上，$\\Delta$ 是矩形每边的宽度，竞争效应越强，越多冲击实现落在“单独进入值得、面对对手不值得”的区域，于是同一观测市场更可能对应两个均衡，识别更依赖选择机制。",
              "Correct. The point of the comparison is to calibrate the simulator against a known analytic curve: a systematic departure of simulated frequencies from $[\\Phi(\\Delta)-0.5]^2$ would signal an error in enumeration or probability computation. Economically, $\\Delta$ is the width of each side of the rectangle, so a stronger competition effect puts more shock realizations in the region where entering alone pays but facing the rival does not; the same observed market is then more likely to admit two equilibria and identification depends more on selection."
            ],
            [
              "理论值应为 $\\Phi(\\Delta)-0.5$，不需要平方。",
              "The analytic value should be $\\Phi(\\Delta)-0.5$, without squaring.",
              false,
              "两家企业都必须落在各自区间内，独立性把两个概率相乘。",
              "Both firms must lie in their intervals, and independence multiplies the two probabilities."
            ],
            [
              "模拟频率应随 $\\Delta$ 下降，因为竞争更激烈大家都想退出。",
              "The simulated frequency should fall with $\\Delta$, because stronger competition makes everyone want to exit.",
              false,
              "矩形随 $\\Delta$ 变宽，所以多重均衡概率上升。",
              "The rectangle widens with $\\Delta$, so the multiplicity probability rises."
            ],
            [
              "两者不应一致，因为模拟用正态而理论假设均匀。",
              "The two should not agree, because the simulation uses normals while the theory assumes uniforms.",
              false,
              "两者都用标准正态；解析式就是正态分布函数之差。",
              "Both use standard normals; the analytic expression is a difference of normal CDFs."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.17** 在 $(\\kappa_1,\\kappa_2,\\Delta)$ 上构造网格并计算违反判据，把零违反集合标记为外区。",
            "en": "**9.17** Construct a grid over $(\\kappa_1,\\kappa_2,\\Delta)$ and evaluate the violation criterion. Label the zero-violation set an outer region."
          },
          [
            [
              "在每个点计算 $Q_N(\\theta)=\\sum_a\\left[\\left(L_a(\\theta)-\\hat p_a\\right)_+^2+\\left(\\hat p_a-U_a(\\theta)\\right)_+^2\\right]$；$Q_N=0$ 表示没有样本不等式被违反，该零集可标为**外区**。",
              "At each point compute $Q_N(\\theta)=\\sum_a\\left[\\left(L_a(\\theta)-\\hat p_a\\right)_+^2+\\left(\\hat p_a-U_a(\\theta)\\right)_+^2\\right]$; $Q_N=0$ means no sample inequality is violated and that zero set can be labelled an **outer region**.",
              true,
              "正确。$L_a,U_a$ 是由必要条件导出的界，$Q_N$ 只是把“每个观测频率落在自己的界内”写成一个惩罚和；$Q_N=0$ 等价于所有界都被满足。由于必要界不保证联合充分性，零集是外区而不是锐识别集；又因为存在抽样变异，精确零集一般也不能直接当作置信区域，需要额外的临界值规则。",
              "Correct. $L_a,U_a$ are bounds derived from necessary conditions and $Q_N$ merely writes “every observed frequency lies inside its own bounds” as a penalized sum; $Q_N=0$ is equivalent to all bounds being satisfied. Because necessary bounds do not guarantee joint sufficiency, the zero set is an outer region rather than the sharp identified set; and because sampling variation is present, the exact zero set is generally not a confidence region either — an additional critical-value rule is needed."
            ],
            [
              "$Q_N=0$ 表示 $\\theta$ 就是真参数。",
              "$Q_N=0$ means $\\theta$ is the true parameter.",
              false,
              "零违反只表示没有被这些不等式排除，不表示参数为真。",
              "Zero violation means only that the inequalities do not reject the point, not that it is the true parameter."
            ],
            [
              "$Q_N$ 越小拟合越好，可直接取最小点作为点估计。",
              "A smaller $Q_N$ means a better fit, so the minimiser can be taken as a point estimate.",
              false,
              "该判据是违反程度的度量，而不是能唯一识别最小点的距离。",
              "The criterion measures violation rather than being a distance with a uniquely identified minimiser."
            ],
            [
              "零集就是锐识别集，因为用了所有四个结果。",
              "The zero set is the sharp identified set, because all four outcomes are used.",
              false,
              "使用全部结果并不提供锐性所需的联合约束。",
              "Using all outcomes does not supply the joint restrictions needed for sharpness."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.18** 在参数值之间加入共同模拟抽样，并与每个取值都重新抽样的结果比较判据的平滑程度。",
            "en": "**9.18** Add common simulation draws across parameter values. Compare the smoothness of the violation criterion with fresh draws at every value."
          },
          [
            [
              "在参数值之间使用**共同随机数**可以消掉大量模拟噪声，使 $Q_N(\\theta)$ 随 $\\theta$ 更平滑、零集边界更稳定；在每一点用独立新抽样会把模拟噪声混入参数比较，制造虚假的违反与锯齿状边界，也可能掩盖真实的违反。",
              "Using **common random numbers** across parameter values cancels much simulation noise, making $Q_N(\\theta)$ smoother in $\\theta$ and the boundary of the zero set more stable; drawing fresh shocks independently at every point mixes simulation noise into comparisons across parameters, creating spurious violations and jagged boundaries and potentially masking real ones.",
              true,
              "正确。$L_a,U_a$ 依赖对 $\\varepsilon$ 的模拟；若每个 $\\theta$ 用不同抽样，$Q_N$ 的差异同时包含参数效应与抽样噪声，两个相邻点的比较没有意义。共同抽样让同一批冲击贯穿整个网格，差异主要来自 $\\theta$。但要注意：这只减少**模拟**方差，不能替代抽样推断，也不改变必要界只给出外区这一事实。",
              "Correct. $L_a,U_a$ depend on simulated $\\varepsilon$; with different draws at each $\\theta$, differences in $Q_N$ mix parameter effects with simulation noise and comparisons between neighboring points are meaningless. Common draws carry one set of shocks across the grid so that differences come mainly from $\\theta$. Note, however, that this reduces **simulation** variance only: it neither replaces sampling inference nor changes the fact that necessary bounds deliver an outer region."
            ],
            [
              "共同抽样会引入相关性，使 $Q_N$ 有偏。",
              "Common draws introduce correlation and bias $Q_N$.",
              false,
              "它引入的是模拟噪声之间的相关，而不是判据总体值的偏倚。",
              "It introduces correlation among simulation noises, not bias in the population value of the criterion."
            ],
            [
              "新抽样更好，因为每次都是独立证据。",
              "Fresh draws are better, because each value then has independent evidence.",
              false,
              "当目标是在 $\\theta$ 之间比较判据时，跨 $\\theta$ 的独立性并没有帮助。",
              "When the goal is to compare the criterion across $\\theta$, independence across $\\theta$ does not help."
            ],
            [
              "共同抽样可以消除抽样不确定性，因此无需置信区域。",
              "Common draws eliminate sampling uncertainty, so no confidence region is needed.",
              false,
              "它只消除模拟噪声，不消除 $\\hat p_a$ 的抽样变异。",
              "It removes simulation noise only, not the sampling variability of $\\hat p_a$."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.19** 对模拟市场做自助，并用声明的临界值规则构造置信区域。记录在边界附近哪些矩在绑定。",
            "en": "**9.19** Bootstrap simulated markets and construct a confidence region using a declared critical-value rule. Record which moments bind near the boundary."
          },
          [
            [
              "以**市场**为抽样单位做自助：有放回重抽市场、重算 $\\hat p_a$ 与 $Q_N$，再用明确声明的临界值规则构造置信区域；接近边界时起作用的是那些在候选参数处**接近零**（即 $L_a\\approx\\hat p_a$ 或 $\\hat p_a\\approx U_a$）的矩，远离零的矩几乎不提供反对该点的证据、对临界值影响很小。",
              "Bootstrap with the **market** as the sampling unit: resample markets with replacement, recompute $\\hat p_a$ and $Q_N$, and build a confidence region from a declared critical-value rule; near the boundary the binding moments are those **close to zero** at the candidate parameter (i.e. $L_a\\approx\\hat p_a$ or $\\hat p_a\\approx U_a$), while moments far below zero contribute little evidence against the point and barely affect the critical value.",
              true,
              "正确。抽样单位是市场，因为同一市场的均衡结果不能拆成独立观测；重抽时要连同协变量与结果一起重抽。哪些矩在绑定决定临界值：在零集内部所有矩都明显为负、临界值小；在边界上只有部分矩接近零，必须使用考虑绑定集合的规则（如 Pakes 等讨论的矩不等式推断），否则区间会偏窄。报告还应记录哪些矩在边界附近绑定。",
              "Correct. The sampling unit is the market, since equilibrium outcomes within one market cannot be split into independent observations; resampling must carry covariates and outcomes together. Which moments bind determines the critical value: inside the zero set all moments are clearly negative and the critical value is small, while at the boundary only some moments are near zero, so a rule that accounts for the binding set (the moment-inequality inference discussed by Pakes et al.) is required or the region will be too narrow. The report should also record which moments bind near the boundary."
            ],
            [
              "应以企业或结果为抽样单位，因为每个市场只有四个结果。",
              "Firms or outcomes should be the sampling unit, because each market has only four outcomes.",
              false,
              "这些单位不是独立抽取；市场才是观测单位。",
              "Those units are not independent draws; the market is the unit of observation."
            ],
            [
              "所有矩都同等重要，临界值不需区分是否绑定。",
              "All moments matter equally and the critical value need not distinguish binding ones.",
              false,
              "远离零的矩证据很少；把它们都当作绑定会高估临界值。",
              "Moments far below zero carry little evidence, and treating them all as binding would overstate the critical value."
            ],
            [
              "自助时只重抽 $\\hat p_a$、保持 $L_a,U_a$ 固定即可。",
              "It suffices to resample $\\hat p_a$ while holding $L_a,U_a$ fixed.",
              false,
              "界依赖 $\\theta$；要对参数区域做推断，必须重算整个判据。",
              "The bounds depend on $\\theta$; inference about the parameter region requires recomputing the whole criterion."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**反事实报告（Counterfactual report）**：政策改变的是均衡对应本身，而不是单个观测动作。",
            "en": "**Counterfactual report:** a policy changes the equilibrium correspondence itself, not a single observed action."
          }
        ],
        [
          "q",
          {
            "zh": "**9.20** 复现补贴例子：说明为什么机械地改变企业 1 的动作会得到错误的对象。",
            "en": "**9.20** Reproduce the subsidy example. Explain why mechanically changing Firm 1’s action would produce the wrong object."
          },
          [
            [
              "在 $\\varepsilon=(-0.2,0.3)$、$\\kappa=(0,0)$、$\\Delta=1$ 下 $(0,1)$ 唯一；把企业 1 的指数提高 $0.5$ 后 $\\kappa_1+\\varepsilon_1=0.3\\geq0$ 且 $\\kappa_2-1+\\varepsilon_2=-0.7\\leq0$，故 $(1,0)$ 也进入均衡集，而 $(0,1)$ 仍满足 $\\kappa_1-1+\\varepsilon_1=-0.7\\leq0$、$\\kappa_2+\\varepsilon_2=0.3\\geq0$，于是均衡集变为 $\\{(1,0),(0,1)\\}$。机械地把企业 1 的动作从 $0$ 改成 $1$ 会得到 $(1,1)$，它不是反事实均衡。",
              "With $\\varepsilon=(-0.2,0.3)$, $\\kappa=(0,0)$ and $\\Delta=1$, $(0,1)$ is unique; raising Firm 1’s index by $0.5$ gives $\\kappa_1+\\varepsilon_1=0.3\\geq0$ and $\\kappa_2-1+\\varepsilon_2=-0.7\\leq0$, so $(1,0)$ also enters the equilibrium set, while $(0,1)$ still satisfies $\\kappa_1-1+\\varepsilon_1=-0.7\\leq0$ and $\\kappa_2+\\varepsilon_2=0.3\\geq0$; the equilibrium set becomes $\\{(1,0),(0,1)\\}$. Mechanically switching Firm 1’s action from $0$ to $1$ would produce $(1,1)$, which is not a counterfactual equilibrium.",
              true,
              "正确。政策反事实的正确对象是重新求解的对应关系 $\\mathcal E_\\theta^{cf}(x,\\varepsilon;s)=\\mathcal E_\\theta((\\kappa_1+s,\\kappa_2),\\Delta,\\varepsilon)$：补贴改变企业 1 的最优反应，也可能改变企业 2 的，因此必须重新检查全部偏离。机械改动作则固定了企业 2 的选择，既不检查企业 2 是否仍愿意留在市场里，也不说明多重均衡下会被选中的是哪一个——政策概率因此在没有选择机制时仍是集合值。",
              "Correct. The right object for the policy counterfactual is the recomputed correspondence $\\mathcal E_\\theta^{cf}(x,\\varepsilon;s)=\\mathcal E_\\theta((\\kappa_1+s,\\kappa_2),\\Delta,\\varepsilon)$: the subsidy changes Firm 1’s best response and can change Firm 2’s, so every deviation must be rechecked. Mechanically editing the action holds Firm 2 fixed, neither checking whether Firm 2 still wants to be in the market nor saying which profile is selected under multiplicity — so without a selection mechanism the policy probability remains set valued."
            ],
            [
              "补贴后 $(1,1)$ 会成为均衡，因为两家都更有动力进入。",
              "After the subsidy $(1,1)$ becomes an equilibrium, because both firms have more incentive to enter.",
              false,
              "补贴只提高 $\\kappa_1$；企业 2 面对进入者仍要损失 $\\Delta$。",
              "The subsidy raises only $\\kappa_1$; Firm 2 still loses $\\Delta$ against an entrant."
            ],
            [
              "直接改变动作即可，因为 $\\varepsilon$ 不变。",
              "Editing the action directly is enough, because $\\varepsilon$ does not change.",
              false,
              "$\\varepsilon$ 不变，但最优反应不等式改变了；均衡集必须重新求解。",
              "$\\varepsilon$ is unchanged but the best-response inequalities are not; the equilibrium set must be recomputed."
            ],
            [
              "补贴后均衡集仍是唯一的 $(0,1)$，因为企业 2 已经在市场里。",
              "After the subsidy the equilibrium set is still the unique $(0,1)$, because Firm 2 is already in the market.",
              false,
              "企业 1 现在发现进入有利可图，因此 $(1,0)$ 被加入。",
              "Firm 1 now finds entry profitable, so $(1,0)$ is added."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.21** 对模拟外区中的每个参数，计算补贴后“至少一家企业进入”的概率上界与下界，并把参数不确定与选择不确定分开。",
            "en": "**9.21** For every parameter in a simulated outer region, compute lower and upper probabilities that at least one firm enters after a subsidy. Separate parameter uncertainty from selection uncertainty."
          },
          [
            [
              "对每个 $\\theta\\in\\Theta_{\\mathrm{outer}}$ 与每个可容许选择规则 $q\\in\\mathcal Q(\\theta)$ 计算目标 $T(\\theta,q;s)$（例如至少一家进入的概率 $=1-\\Prb(0,0)$），先在固定 $\\theta$ 上对 $q$ 取下确界与上确界，再对 $\\theta$ 取并集；两条宽度分别对应**选择不确定**与**参数不确定**。",
              "For every $\\theta\\in\\Theta_{\\mathrm{outer}}$ and every admissible selection rule $q\\in\\mathcal Q(\\theta)$ compute the target $T(\\theta,q;s)$ — for instance the probability that at least one firm enters, $1-\\Prb(0,0)$ — then take the infimum and supremum over $q$ at fixed $\\theta$, and union over $\\theta$; the two widths correspond to **selection uncertainty** and **parameter uncertainty**.",
              true,
              "正确。集合 $\\mathcal T^{cf}=\\{T(\\theta,q;s):\\theta\\in\\Theta_{\\mathrm{outer}},q\\in\\mathcal Q(\\theta)\\}$ 同时含两类不确定：给定 $\\theta$ 时因选择未定带来的宽度，以及 $\\theta$ 在外区里变动带来的宽度。把它们混成一个总区间会让读者无法判断哪一部分来自识别不足、哪一部分来自选择假设。还要声明 $\\Theta_{\\mathrm{outer}}$ 是必要界保留的外区，用它会使政策集比锐范围更宽。",
              "Correct. The set $\\mathcal T^{cf}=\\{T(\\theta,q;s):\\theta\\in\\Theta_{\\mathrm{outer}},q\\in\\mathcal Q(\\theta)\\}$ contains two kinds of uncertainty: the width from undetermined selection at a fixed $\\theta$, and the width from $\\theta$ varying inside the outer region. Merging them into one overall interval leaves a reader unable to tell which part comes from weak identification and which from the selection assumption. It must also be stated that $\\Theta_{\\mathrm{outer}}$ is retained by necessary bounds and therefore makes the policy set wider than the sharp range."
            ],
            [
              "只要报告一个点，用估计的选择概率 $\\lambda=0.8$ 即可。",
              "Reporting a point using the estimated selection probability $\\lambda=0.8$ is enough.",
              false,
              "$\\lambda=0.8$ 是模拟中选定的值，不是估计量；把它当点会隐藏选择不确定。",
              "$\\lambda=0.8$ was chosen for a simulation, not estimated; treating it as a point hides selection uncertainty."
            ],
            [
              "外层只需对 $\\theta$ 取极值，选择规则固定。",
              "It suffices to take extremes over $\\theta$ with the selection rule fixed.",
              false,
              "选择是与参数并列的另一类不确定性，也必须变动。",
              "Selection is a separate source of ambiguity alongside parameters and must be varied too."
            ],
            [
              "外区越宽说明模型越好，因为它更稳健。",
              "A wider outer region means a better model, because it is more robust.",
              false,
              "宽度反映必要条件的识别内容有限，而不是模型质量。",
              "Width reflects weak identifying content from necessary conditions, not model quality."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**9.22** 就赖特修正案练习写一份一页备忘录，标明哪些陈述来自 Ciliberto 与 Tamer（2009）、哪些是本地模拟结果、以及两企业模型省略了哪些机制。",
            "en": "**9.22** Write a one-page memo on the Wright Amendment exercise. Mark statements sourced from Ciliberto and Tamer (2009), results from the local simulation, and mechanisms the two-player model omits."
          },
          [
            [
              "来自 Ciliberto 与 Tamer（2009）：达拉斯 Love 设定、赖特修正案、93 个市场、废止提高服务市场数、以及“短期模型内预测、报告估计集内范围”。本地模拟结果：两企业模型、$\\kappa=(0.15,-0.05)$、$\\Delta=0.9$、100,000 个市场、种子 991、多重均衡率 $0.10218$、概率界表与补贴例子。省略项：航空数据、企业身份、机场存在、市场协变量、相关冲击、多企业进入、该文的估计与推断，以及沉没成本、网络调整与选择机制的政策不变性。",
              "From Ciliberto and Tamer (2009): the Dallas Love setting, the Wright Amendment, the 93 markets, the finding that repeal increases the number of markets served, and the “short-run within-model prediction with ranges across the estimated set”. Local simulation results: the two-firm model, $\\kappa=(0.15,-0.05)$, $\\Delta=0.9$, the 100,000 markets, seed 991, the multiplicity rate $0.10218$, the bounds table and the subsidy example. Omissions: the airline data, firm identities, airport presence, market covariates, correlated shocks, many-firm entry, the paper’s estimation and inference, and sunk costs, network adjustment and policy invariance of selection.",
              true,
              "正确。把三类陈述分开是这份备忘录的全部要点：文献来源提供制度事实与已发表的实证结论；本地模拟只说明两企业模型内部的逻辑如何运转；省略项决定本地结果能外推到什么程度。特别是赖特修正案的政策练习属于原文，两企业代码缺少数据与程序，不能复现“废止增加服务市场数”的结论，只能展示对应关系如何随补贴变动。",
              "Correct. Separating the three kinds of statement is the whole point of the memo: the literature supplies institutional facts and published empirical conclusions; the local simulation shows only how the logic works inside the two-firm model; and the omissions determine how far the local results can travel. In particular the Wright Amendment policy exercise belongs to the paper — the two-firm code lacks the data and procedure, cannot reproduce the finding that repeal increases the number of markets served, and can only illustrate how the correspondence moves with a subsidy."
            ],
            [
              "可以把本地补贴例子与原文的 93 个市场结果放在同一段，因为都是政策反事实。",
              "The local subsidy example and the paper’s 93-market result can go in the same paragraph, because both are policy counterfactuals.",
              false,
              "两者在数据、模型与证据地位上都不同；混在一起会高估本地练习。",
              "They differ in data, model and evidential status; conflating them overstates the local exercise."
            ],
            [
              "只要标注“模拟”即可，不必区分哪些结论来自文献。",
              "Labelling everything “simulated” is enough; there is no need to separate statements taken from the literature.",
              false,
              "制度事实与已发表估计的来源与“是否为模拟”是两回事。",
              "The provenance of institutional facts and published estimates is independent of whether something is simulated."
            ],
            [
              "两企业模型既然省略了网络调整，其政策结论就不应报告。",
              "Since the two-firm model omits network adjustment, its policy conclusions should not be reported at all.",
              false,
              "在说明省略项的前提下，它的模型内逻辑仍有信息量，不应因此被完全丢弃。",
              "Once the omissions are stated, its within-model logic remains informative and need not be discarded."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s13",
      "t": {
        "zh": "注释与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**注释与延伸阅读（Notes and further reading）**",
            "en": "**Notes and further reading**"
          }
        ],
        [
          "p",
          {
            "en": "Matching markets require an allocation that is feasible for both sides. In Choo and Siow’s (2006) “Who Marries Whom and Why,” transfers redistribute a match’s joint payoff between its partners. In the large-market formulation, positive match and single counts recover systematic joint surplus relative to singlehood under separable preferences, independent unit-scale Type I extreme-value heterogeneity, and market clearing. This does not separately identify each partner’s preferences or bargaining share. A population counterfactual must resolve both sides’ matching conditions.",
            "zh": "匹配市场要求配置对双方都可行。Choo 与 Siow（2006）的《Who Marries Whom and Why》（谁与谁结婚，以及为什么）允许双方通过转移重新分配一段匹配的联合收益。在其大市场模型中，若匹配人数与单身人数均为正，结合可分离偏好、独立且单位尺度的 I 型极值异质性及市场出清，可恢复相对单身的系统性联合剩余。这一对象有别于每位伴侣各自的偏好或议价份额。人口结构变化的反事实需要重新求解双方的匹配条件。"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "Bresnahan、Reiss（1991）用进入阈值研究集中市场的竞争。",
              "en": "Bresnahan and Reiss (1991) use entry thresholds to study competition in concentrated markets."
            },
            {
              "zh": "Tamer（2003）研究具有多重均衡的不完全同时离散反应模型。",
              "en": "Tamer (2003) studies incomplete simultaneous discrete-response models with multiple equilibria."
            },
            {
              "zh": "Ciliberto、Tamer（2009）发展并应用集合估计方法研究异质航空进入与赖特修正案。",
              "en": "Ciliberto and Tamer (2009) develop and apply a set-estimation approach to heterogeneous airline entry and the Wright Amendment."
            },
            {
              "zh": "Pakes 等（2015）给出矩不等式方法及其应用。",
              "en": "Pakes et al. (2015) present moment-inequality methods and applications."
            },
            {
              "zh": "部分识别的更广泛叙述见 Tamer（2010）与 Kline、Tamer（2023）。",
              "en": "Broader accounts of partial identification appear in Tamer (2010) and Kline and Tamer (2023)."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "本地模型保持两家企业、二元进入、战略替代与正态模拟冲击；这些限制让均衡区域可见。",
            "en": "The local model keeps two firms, binary entry, strategic substitutes, and normal simulated shocks; those restrictions make the equilibrium regions visible."
          }
        ],
        [
          "p",
          {
            "zh": "一个真实的航空应用还需要：有来源的市场构造、企业特异利润移动项、经过辩护的信息结构、冲击分布、集合估计量、推断，以及对选择的反事实处理。",
            "en": "An observed airline application would require sourced market construction, firm-specific profit shifters, a defended information structure, a shock distribution, a set estimator, inference, and a counterfactual treatment of selection."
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
        "zh": "**本章要点**：观测到的航线牌只记录了一个动作剖面；支付模型把协变量与未观测冲击映射为满足纯策略最优反应的剖面**集合**。集合只有一个元素时，模型无需选择规则就能预测结果；有两个元素时，一个完整的概率模型必须补上选择机制。不指定选择时，“唯一均衡”与“属于均衡集”两类事件给出**概率界**：它们能排除参数值，但在证明锐性之前，被保留的集合只是**外区**。一项航线政策会移动均衡地图上的每一条边界，所以反事实必须重新计算对应关系。（本章中的所有数值结果都是模拟结果，不估计任何航企行为。）",
        "en": "**Key takeaways:** an observed route board records one action profile; the payoff model maps covariates and unobserved shocks into a **set** of profiles satisfying pure-strategy best responses. When that set has one element the model predicts the outcome without a selection rule; when it has two, a complete probability model needs a selection mechanism. Without selection, unique-equilibrium and equilibrium-membership events give **probability bounds**: they can reject parameter values, but until sharpness is established the retained set is only an **outer region**. A route policy moves every boundary in the equilibrium map, so the counterfactual must recompute the correspondence. (Every numerical result in this chapter is simulated; none estimates airline behavior.)"
      }
    ],
    [
      "q",
      {
        "zh": "若剖面 $a$ 属于均衡集但**不是**唯一均衡，且我们没有指定选择机制，关于 $a$ 的观测概率最准确的陈述是？",
        "en": "If profile $a$ belongs to the equilibrium set but is **not** the unique equilibrium, and no selection mechanism is specified, which statement about the probability of observing $a$ is most accurate?"
      },
      [
        [
          "它必须等于零，因为模型无法确定选到它",
          "It must equal zero, because the model cannot determine that it is selected",
          false,
          "非唯一不等于不可能被选中；选择机制正是在这些情形下发挥作用。",
          "Being non-unique does not make it impossible to be selected; the selection mechanism is exactly what operates in those cases."
        ],
        [
          "它必然落在 $L_a(x;\\theta)$ 与 $U_a(x;\\theta)$ 之间，但区间具体值取决于选择机制",
          "It necessarily lies between $L_a(x;\\theta)$ and $U_a(x;\\theta)$, with the exact value depending on the selection mechanism",
          true,
          "这正是否定选择机制时能得到的**必要**概率界；它不证明任何落在界内的值都能实现（即不证明锐性）。",
          "That is the **necessary** bound available without specifying selection; it does not prove that every value inside the bound is attainable (i.e. it is not a sharpness result)."
        ],
        [
          "它必须等于上界 $U_a(x;\\theta)$",
          "It must equal the upper bound $U_a(x;\\theta)$",
          false,
          "上界只说明“可能被观测到”的上限，不是其概率值本身。",
          "The upper bound caps how often it can be observed; it is not the probability itself."
        ],
        [
          "模型对它的概率不能施加任何限制",
          "The model cannot impose any restriction on its probability",
          false,
          "模型确实给出了非平凡的下界与上界；有信息量，只不过不是点值。",
          "The model does deliver non-trivial lower and upper bounds; there is information, just not a point value."
        ]
      ]
    ]
  ]
};
