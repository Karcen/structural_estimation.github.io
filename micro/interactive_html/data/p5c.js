/* Revised bilingual Chapter16; preserves section and interaction identifiers. */
window.SE_P = window.SE_P || {};
window.SE_P["16"] = {
  "sub": {
    "zh": "把离散与连续选择放进同一个动态问题：劳动参与 $\\to$ 工时、储蓄 $\\to$ 消费等序列结构，值的尖点，以及用 DC-EGM 求解联合取舍。",
    "en": "Putting a discrete and a continuous choice into one dynamic problem — participate-then-hours, save-then-spend sequences — the resulting kinks in value, and DC-EGM for the joint decision."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "上一章结束于 CCP 方法把“给定政策的价值”当作一次线性求解。那一整类选择集仍是离散的。但大量经济决策把一个离散部件和一个连续部件焊在一起：要不要进入劳动力市场、进入了做几个小时；买不买耐用品、买了买哪个质量档。两个部件互相咬合——连续件的最优解取决于已经做出离散件，而离散件的价值取决于随后会接什么连续件。这一章把这个“离散+连续”结构放回动态决策，并正面处理随之而来的计算问题：连续状态让标准网格值迭代灾难性地变慢。",
        "en": "The previous chapter ended with CCP methods treating the value of a fixed policy as a single linear solve — but that entire class kept every choice set discrete. Most economic decisions, though, weld a discrete part to a continuous one: enter the labor market and then choose hours; buy a durable and then pick its quality. These parts interlock — the continuous optimum depends on the discrete choice, and the value of the discrete choice depends on the continuous choices that follow. This chapter puts that discrete-plus-continuous structure into dynamic decisions and confronts the computation that continuous states make standard grid methods scale badly."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "为什么会难：两个问题纠缠。其一，多干一小时的边际价值取决于资产怎么演化，而资产演化又取决于此前是否在工作。其二，“要不要参与”取决于参与所开启的整条未来工时路径的价值。参与与工时由同一组结构参数联合决定——更真实，却更难过估计。",
        "en": "Why it is hard: the two margins tangle. The marginal value of an extra hour depends on assets, which evolve differently with and without work; and the participation decision turns on the value of the entire future hours path that participation unlocks. Participation and hours are jointly determined by the same structural parameters — more realistic, and harder to estimate."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "模型与时序",
        "en": "Model and timing"
      },
      "bl": [
        [
          "p",
          {
            "zh": "主体生活于离散时间，期初观察到状态 $x_t$（资产、人力资本、生产率冲击、人口特征等可观测支付相关变量）。每期做两个选择：离散的 $d_t\\in\\mathcal D=\\{0,\\dots,D\\}$ 和连续 $c_t\\in\\mathcal C(d_t)$；劳动供给里 $d_t$ 指是否参与、$c_t=h_t$ 是工时，$\\mathcal C(0)=\\{0\\}$、$\\mathcal C(1)=[0,\\bar h]$。",
            "en": "Time is discrete and the agent begins each period with a state $x_t$ — assets, human capital, productivity shocks, demographics. Two choices are made: a discrete $d_t\\in\\mathcal D=\\{0,\\dots,D\\}$ and a continuous $c_t\\in\\mathcal C(d_t)$; in the labor supply case $d$ indicates participation, $c_t=h_t$ hours, with $\\mathcal C(0)=\\{0\\}$ and $\\mathcal C(1)=[0,\\bar h]$."
          }
        ],
        [
          "eq",
          "U_t=u(d_t,c_t,x_t;\\theta)+\\varepsilon_t(d_t)",
          "流量效用：连续行动不再吃加性冲击",
          "Flow utility: only the discrete action draws an additive shock"
        ],
        [
          "p",
          {
            "zh": "所述 logit 设定中的动作冲击 $\\varepsilon_t(d)$ 独立同分布、服从 I 型极值分布，并独立于观测状态。给定动作后，加性动作冲击不影响连续选择的最优解。该解仍可能落在约束边界，或有多个候选解；平滑性与内部性需要另外的条件。若连续结果含观测噪声，似然还须明确观测误差模型。",
            "en": "Action-specific shocks $\\varepsilon_t(d)$ are i.i.d. Type I extreme value under the stated logit specification and independent of observed states. An additive action shock does not affect the continuous optimum conditional on that action. This optimum can still lie at a constraint or have competing solutions; smoothness and interiority require separate conditions. A likelihood for noisy continuous outcomes also needs an explicit observation-error model."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "期初观察 $x_t$；抽取并观察所有 $\\varepsilon_t(d)$；选离散 $d_t$；条件于 $d_t$ 选 $c_t\\in\\mathcal C(d_t)$；实现流量效用；状态转移 $x_{t+1}\\sim P(\\cdot\\mid x_t,d_t,c_t)$。",
              "en": "Observe $x_t$; draw shocks; choose $d_t$; then $c_t$; collect the flow; transition the state."
            },
            {
              "zh": "顺序要紧：先离散后连续。当 $c_t$ 直接决定 $x_{t+1}$（储蓄、投资），连续件就成为状态转移的控制变量。",
              "en": "Order matters: the discrete choice precedes the continuous one. When $c_t$ sets the next state, the continuous choice is the control of the transition."
            }
          ]
        ],
        [
          "eq",
          "V^*(x)=\\log\\sum_{d\\in\\mathcal D}\\exp\\bigl\\{W(d,x;\\theta)\\bigr\\}+\\gamma_E,\\quad W(d,x;\\theta)=\\max_{c\\in\\mathcal C(d)}\\bigl\\{u(d,c,x;\\theta)+\\beta\\mathbb E[V^*(x\\prime)\\mid x,d,c]\\bigr\\}",
          "选择特有值的 log-sum：CCP 与积分值都从 $W(d,x;\\theta)$ 来",
          "Log-sum structure over $W(d,x;\\theta)$ drives the CCPs and the ex-ante value"
        ],
        [
          "p",
          {
            "zh": "先于连续选择的选择特有值含 $\\varepsilon(d)$；不含它的“纯连续最优值”记为 $W(d,x;\\theta)$。极值假设下事前值是指数和的 log、离散 CCP 是 $W(d,x;\\theta)$ 的多项选择概率。$c^*(d,x)$ 满足一阶条件 $\\frac{\\partial u}{\\partial c}+\\beta\\mathbb E[(\\frac{\\partial V^*}{\\partial x\\prime})(\\frac{\\partial x\\prime}{\\partial c})\\mid\\cdot]=0$——当 $c_t$ 决定下一步状态时这一项非零，把当前连续选择接到整个未来值函数，是 DDCC 计算挑战的核心。",
            "en": "The choice-specific value placed before the continuous move carries $\\varepsilon(d)$; its shock-free part is $W(d,x;\\theta)$. Under extreme value, the ex-ante value is the log-sum and the discrete CCP is the multinomial probability built from $W(d,x;\\theta)$. The continuous optimum obeys a first-order condition linking current marginal utility to the expected marginal value of the induced state — nonzero whenever $c_t$ shapes the next state, and the heart of the difficulty."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "log-sum 里的常数 $\\gamma_E\\approx 0.5772$ 是 Euler–Mascheroni 常数；不含冲击的连续最优值 $W(d,x;\\theta)$ 正是离散概率的来源：$P(d\\mid x;\\theta)=\\frac{\\exp\\{W(d,x;\\theta)\\}}{\\sum_{d\\prime\\in\\mathcal D}\\exp\\{W(d\\prime,x;\\theta)\\}}$。",
            "en": "The additive constant in the log-sum is the Euler–Mascheroni constant $\\gamma_E \\approx 0.5772$; the shock-free continuous optimum $W(d,x;\\theta)$ in turn delivers the multinomial discrete probabilities $P(d\\mid x;\\theta)=\\frac{\\exp\\{W(d,x;\\theta)\\}}{\\sum_{d\\prime\\in\\mathcal D}\\exp\\{W(d\\prime,x;\\theta)\\}}$."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "给定离散行动下的连续选择与 EGM",
        "en": "The continuous choice and EGM given the discrete action"
      },
      "bl": [
        [
          "p",
          {
            "zh": "符号取决于连续控制。控制为下期资产时，当期效用随之下降，−u_a′ 是机会成本；为消费时边际效用为正；为工时时，收入与负效用都进入。控制影响转移时须使用链式法则。",
            "en": "The sign depends on the continuous control. If it is next assets, current utility falls with that control and −u_a′ is the opportunity cost. If it is consumption, marginal utility is positive; if it is hours, both income and disutility enter. Apply the chain rule to any control-dependent transition."
          }
        ],
        [
          "eq",
          "-\\frac{\\partial u}{\\partial c}(d,c,x;\\theta)=\\beta\\,\\mathbb E\\bigl[\\frac{\\partial V^*}{\\partial a}\\,(c,z\\prime)\\mid z\\bigr]",
          "欧拉条件：右端在 $a\\prime=c$ 处取值",
          "Euler condition with the right side at $a\\prime=c$"
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（教材与本站均已按改正版呈现）。** 原书在同一节先写一阶条件为 $-\\frac{\\partial u}{\\partial c}=\\beta\\mathbb E[\\frac{\\partial V^*}{\\partial a}]$，随后又把 EGM 条件写成 $u_c=\\beta\\mathbb E[\\frac{\\partial V^*}{\\partial a}]$，两者差一个负号——根源是 $c$ 既被当作连续选择（$a\\prime$）又被当作当期消费。上文已统一：$u$ 写成连续选择 $c$ 的函数，故 $\\frac{\\partial u}{\\partial c}<0$、$-\\frac{\\partial u}{\\partial c}$ 是放弃消费的边际效用，两处都取 $-u_c=\\beta\\mathbb E[\\frac{\\partial V^*}{\\partial a}]$。",
            "en": "**Erratum (source and site now follow the corrected version).** Within this section the source first wrote the first-order condition as $-\\frac{\\partial u}{\\partial c}=\\beta\\mathbb E[\\frac{\\partial V^*}{\\partial a}]$ and then wrote the EGM condition as $u_c=\\beta\\mathbb E[\\frac{\\partial V^*}{\\partial a}]$ — opposite signs, because $c$ served both as the continuous choice ($a\\prime$) and as current consumption. The text above now uses a single convention: $u$ is written as a function of the continuous choice $c$, so $\\frac{\\partial u}{\\partial c}<0$ and $-\\frac{\\partial u}{\\partial c}$ is the marginal utility of foregone consumption, and both places read $-u_c=\\beta\\mathbb E[\\frac{\\partial V^*}{\\partial a}]$."
          }
        ],
        [
          "co",
          "why",
          {
            "zh": "为什么标准网格法慢：修一个状态网格、在各点插值 $V^*$ 及导数、用数值求根找 $c^*(d,x)$——每个网格点、每个离散行动、每轮值迭代都要重复求根。Carroll (2006) 指出可把问题反转：不同“对每个 $x$ 的最优 $c$”，而问“对每个 $c$，怎样的 $x$ 令它最优”。一次求值、不必求根，得到内生网格——内生网格法（EGM）。",
            "en": "Why standard grids are slow: fix a grid on the state, interpolate $V^*$ and its derivative, and solve the first-order condition by root-finding at every point and every action, each value iteration. Carroll (2006) inverted the problem: instead of asking the optimal $c$ for each $x$, ask for each $c$ which $x$ makes it optimal. That evaluation replaces root-finding and yields a policy on an endogenous grid — the endogenous grid method (EGM)."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "固定连续行动网格 $\\{c^1,\\dots,c^n\\}$。对每个 $c^j$ 用当前 $V^*$ 迭代算右端期望边际价值 RHS$^j$。",
              "en": "Fix a grid on the continuous action; for each $c^j$ compute the expected marginal value from the current iterate."
            },
            {
              "zh": "反演一阶条件，恢复使 $c^j$ 最优的状态 $x^j$。若有闭式或精确制表的逆函数，可以省去标量求根。单调性保证相关支持上的可逆性，但不保证反演只需一次求值。",
              "en": "Invert the first-order condition to recover the state $x^j$ at which $c^j$ is optimal. A closed-form or accurately tabulated inverse can avoid a scalar root search. Monotonicity gives invertibility on the relevant support, but does not by itself make inversion one evaluation."
            },
            {
              "zh": "得政策函数上的点 $(x^j,c^j)$，即内生网格。",
              "en": "The pairs $(x^j,c^j)$ are points of the policy on an endogenous grid."
            }
          ]
        ],
        [
          "co",
          "confusion",
          {
            "zh": "EGM 需要给定分支下可逆的边际效用或 Euler 关系，并非一般要求转移规律可逆。联合工时/储蓄选择可能需要额外方程或数值反演。",
            "en": "EGM requires an invertible marginal-utility or Euler relation conditional on the branch, not an invertible transition law as a general theorem. Joint hours/saving choices may require additional equations or numerical inversion."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "DC-EGM：处理尖点",
        "en": "DC-EGM: handling the kinks"
      },
      "bl": [
        [
          "p",
          {
            "zh": "同一离散动作内部，非凹性可能产生折叠内生网格及竞争的连续控制区段。应在该动作内部构造上包络，保留最佳连续解。有限期限采用逆向归纳，平稳问题则需独立数值收敛检查。",
            "en": "Within a discrete action, nonconcavity can generate folded endogenous grids and competing continuous-control segments. Build an upper envelope within that action to retain the best continuous solution. Finite horizon uses backward induction; stationary problems require their own numerical convergence checks."
          }
        ],
        [
          "eq",
          "V(x)=\\lambda\\log\\sum_d\\exp(\\frac{W_d(x)}{\\lambda})",
          "正偏好尺度用 logsum 合并所有离散分支",
          "Positive taste scale combines all discrete branches through logsum"
        ],
        [
          "p",
          {
            "zh": "不能仅因确定性价值较低就删除离散分支：正偏好冲击下其 CCP 仍可为正。确定性 max 在并列处可能有折点，分支价值平滑时 logsum 会平滑并列，但不保证全局凹性或消除动作内非凸性。",
            "en": "Do not discard a discrete branch simply because its deterministic value is lower: with positive taste shocks its CCP can still be positive. A deterministic max can kink at a tie; logsum smooths that tie when branch values are smooth. It does not guarantee global concavity or remove within-action nonconvexity."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "估计：似然、FIML 与两步法",
        "en": "Estimation: likelihood, FIML and two-step"
      },
      "bl": [
        [
          "p",
          {
            "zh": "观测到一个纵列面板 $(x_{it},d_{it},c_{it})$。对 $d_{it}=0$ 的主体，连续件要么不可观测、要么约束为零。似然因子分解为离散件乘条件连续件：参与者的贡献是 $P(d_{it}\\mid x_{it};\\theta)\\cdot f(c_{it}\\mid d_{it},x_{it};\\theta)$，非参与者则只乘 $P(d_{it}\\mid x_{it};\\theta)$（若连续件对 $d_{it}$ 确定，$f$ 退化为 0/1；实务上加测量误差或连续一阶条件里的连续不可观测量让似然不退化）。",
            "en": "The data are a panel $(x_{it},d_{it},c_{it})$. For $d=0$ the continuous choice is unobserved or pinned at zero, so the likelihood factorizes: participants contribute a discrete probability times a conditional continuous density, non-participants only the discrete probability. When the continuous choice is deterministic given $(d,x)$ the density is degenerate, so measurement error or continuous unobservables are added to keep the likelihood non-degenerate."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "FIML 在每个候选参数处，使用已求解的连续政策与价值函数计算似然。有限期模型采用向后递推，并检查积分与插值精度；平稳模型还须控制不动点残差。导数同时穿过政策和价值。应按模型采用有限期敏感度递推或满足正则条件的隐式导数，再与数值差分核对。",
            "en": "At each trial parameter, FIML evaluates the likelihood using the solved continuous policies and value functions. A finite-horizon model uses backward induction with integration and interpolation checks; a stationary model also needs a controlled fixed-point residual. Derivatives pass through both policies and values. Use finite-horizon sensitivity recursions or regular implicit derivatives as appropriate, and check them against numerical differences."
          }
        ],
        [
          "co",
          "why",
          {
            "zh": "连续选择依赖继续价值边际时，两步法需要的不止离散 CCP。应指定已识别的连续政策或边际价值对象、条件矩及测量/选择处理，并用叠加协方差或自助法计入两阶段。",
            "en": "A two-step method needs more than discrete CCPs when continuous choices depend on marginal continuation values. Specify the identified continuous policy or marginal-value object, conditional moments and treatment of measurement/selection. Account for both stages with a stacked covariance or bootstrap."
          }
        ],
        [
          "eq",
          "\\psi_i^\\theta=-A^{-1}(s_{2i}+C\\psi_{1i})",
          "一般叠加影响函数；不存在普遍 FIML 加第一阶段恒等式",
          "Generic stacked influence; no universal FIML-plus-first-stage identity"
        ],
        [
          "p",
          {
            "en": "A practical FIML implementation solves the model, evaluates the observation likelihood and updates parameters. For stationary iteration, choose residual tolerances from discounting, likelihood sensitivity and outer optimization precision. No universal1e−8 tolerance is sufficient. Finite-horizon backward induction needs quadrature, interpolation and envelope checks at each age. Warm-start gains should be measured with matched final accuracy.",
            "zh": "FIML 实现先求解模型，再评价观测似然并更新参数。稳态迭代的残差容差需依据贴现、似然敏感性及外层优化精度选取，不能认为统一 1e−8 对所有模型都足够。有限期向后递归需检查每个年龄的求积、插值及包络精度。暖启动收益应在相同最终精度下实测。"
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "识别：连续数据带来的新信息与选择问题",
        "en": "Identification: new information and the selection problem"
      },
      "bl": [
        [
          "co",
          "motivation",
          {
            "zh": "选择问题的经典解法是 Tobit：Tobin (1958) 让一个潜变量在主体参与时越过门槛，同一组参数既管参与边界、又管给定参与下的工时水平。它内部一致，但限制很强——要求同一指数函数同时决定离散与连续结果，并排除了对参与边际的异质反应。",
            "en": "The classic answer to selection is the Tobit model: Tobin (1958) had a latent variable cross a threshold when the agent participates, with the same parameters governing both the participation boundary and the level of hours given participation. It is internally consistent but imposes strong restrictions — one index function for both the discrete and the continuous outcome, and no heterogeneous response to the participation margin."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "在冲击分布限制下，CCP 反演识别离散动作价值差。恢复流量支付还需要贴现、转移与基准支付限制。连续选择增加 Euler 或最优性限制，但识别曲率或工资弹性仍需有支持的外生变化或有效控制，以及对选择与潜在连续结果的观测模型。观测工时对工资的斜率不能直接当作偏好弹性。",
            "en": "CCP inversion identifies discrete-action value differences under the shock restriction. Flow payoffs also require discounting, transition, and baseline-payoff restrictions. Continuous choices add Euler or optimality restrictions, but learning curvature or wage elasticities needs supported, exogenous variation or valid controls and an observation model for selection and latent continuous outcomes. An observed hours--wage slope alone is not a preference elasticity."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "工时只在参与者中观测。静态逆 Mills 校正的一致性取决于分布、排除与抽样假设。结构联合似然在给定潜在误差和转移模型下同时描述参与与工时。使用同一个 Bellman 方程把该选择机制纳入模型，并不证明参数已识别或机制正确。",
            "en": "Hours are observed among participants. A static inverse-Mills correction is consistent only under its distribution, exclusion, and sampling assumptions. A structural joint likelihood models participation and hours together under specified latent errors and transitions. Using one Bellman equation incorporates that selection mechanism; it does not establish parameter identification or validate the mechanism."
          }
        ],
        [
          "p",
          {
            "zh": "排除变量必须移动参与而不改变条件工时问题。非准线性模型中，非劳动收入一般会改变边际效用及最优工时。固定工作成本仅在明确支付、收入与转移假设下才是候选。",
            "en": "An exclusion must shift participation while leaving the conditional hours problem unchanged. Nonlabor income generally changes marginal utility and thus optimal hours in non-quasilinear models. A fixed work cost is a candidate only under explicit payoff, income and transition assumptions."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "两者都没有，可能只得更小/集的识别：若参与概率不覆盖抬出整条工时分布所需的全范围连续结果，曲率参数的识别集是集合而非点。DDCC 中的集合识别尚未被充分刻画——现有的有限视界动态离散选择结果（如 Taber 2000）只是起点，因为连续政策函数要跟值函数联合识别。",
            "en": "Absent both, identification may degrade to a set: if the participation probability does not sweep the full range of continuous outcomes needed to trace the entire hours distribution, the identified set for the curvature parameters is a proper set, not a point. Set identification in DDCC models is not yet fully characterized — existing results for finite-horizon dynamic discrete choice (e.g., Taber 2000) only start, since the continuous policy is an extra object identified jointly with the value functions."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "集合识别仍有内容：Manski (1990, 1995) 在很弱的假设下刻画了回归模型与选择模型的偏识别（partial identification），说明即使参数不能点识别，数据仍给出识别集；DDCC 要做的正是把这类界推广到与连续政策函数联合识别的情形。",
            "en": "Set identification is not an empty conclusion: Manski (1990, 1995) characterized partial identification of regression and selection models under weak assumptions, showing the data still bound the parameter set even when it is not a point; the DDCC task is to extend those bounds to a continuous policy identified jointly with the value functions."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "应用：Deaton 缓冲存量模型",
        "en": "Application: the Deaton buffer-stock model"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章的劳动供给模型带一个离散行动和一个连续行动。去掉离散行动后，DC-EGM 退化为单个连续控制变量的内生网格法。本节把这一退化算法用到 Deaton (1991) 的消费–储蓄模型——缓冲存量储蓄的标准实验室——并与第 11、14 章 Rust 模型的有限状态机器对照。代码遵循 Iskhakov、Jorgensen、Rust 与 Schjerning (2017) 课程材料里的 `model_deaton.m`，Python 译本为 `code/ch16/deaton.py`。",
            "en": "The labor-supply model of this chapter carries one discrete action and one continuous action. When the discrete action is removed, the DC-EGM algorithm reduces to the endogenous grid method for a single continuous control. This section applies that reduced algorithm to the consumption-savings model of Deaton (1991) — the standard laboratory for buffer-stock saving — and compares the result with the finite-state machinery of the Rust model in Chapters 11 and 14. The code follows `model_deaton.m` in the course materials of Iskhakov, Jorgensen, Rust, and Schjerning (2017); the Python translation is `code/ch16/deaton.py`."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**设定**：家庭活 $T=25$ 期，第 $t$ 期期初带着财富 $w_t$ 进入，选择消费 $c_t$，把储蓄 $w_t-c_t$ 带到下期；资产以利率 $r$ 生息，劳动收入在每期期初到达。收入对数正态，$\\iota_0=0.75$、$\\iota_1=0.04$、$\\iota_2=0.0004$、$\\sigma=0.25$，于是收入沿年龄呈驼峰形（在乘性冲击周围）。财富演化 $w_{t+1}=(1+r)(w_t-c_t)+y_{t+1}$，并受借贷约束 $c_t\\le w_t$（储蓄非负）。效用为 CRRA（校准取 $\\theta=1$，即对数效用），家庭以 $\\beta=0.95$ 贴现，终期条件 $c_T=w_T$：最后一期不留任何东西。",
            "en": "**Setup.** A household lives for $T = 25$ periods and enters period $t$ with wealth $w_t$, chooses consumption $c_t$, and carries savings $w_t - c_t$ into the next period; assets earn interest at rate $r$ and labor income arrives at the start of each period. Income is lognormal with $\\iota_0 = 0.75$, $\\iota_1 = 0.04$, $\\iota_2 = 0.0004$, and $\\sigma = 0.25$, giving a hump-shaped age profile around a multiplicative shock. Wealth evolution and the borrowing constraint, CRRA utility (calibrated at $\\theta = 1$, log utility), the discount factor $\\beta = 0.95$, and the terminal condition $c_T = w_T$ complete the setup: nothing is left after the last period."
          }
        ],
        [
          "eq",
          "y_t=\\exp\\left(\\iota_0+\\iota_1\\,\\mathrm{age}_t-\\iota_2\\,\\mathrm{age}_t^2+\\varepsilon_t\\right),\\quad \\varepsilon_t\\sim\\mathcal{N}(0,\\sigma^2);\\qquad w_{t+1}=(1+r)(w_t-c_t)+y_{t+1}",
          "收入过程与预算约束",
          "Income process and budget constraint"
        ],
        [
          "eq",
          "u(c)=\\begin{cases}\\frac{c^{1-\\theta}-1}{1-\\theta},&\\theta\\ne1\\\\\\log c,&\\theta=1\\end{cases};\\qquad V_t(w_t)=\\max_{0\\le c_t\\le w_t}\\left\\{u(c_t)+\\beta\\,\\mathbb{E}_t\\left[V_{t+1}\\bigl((1+r)(w_t-c_t)+y_{t+1}\\bigr)\\right]\\right\\},\\quad V_{T+1}\\equiv 0",
          "CRRA 效用与 Deaton 模型的 Bellman 方程",
          "CRRA utility and the Bellman equation of the Deaton model"
        ],
        [
          "p",
          {
            "zh": "25 期 Deaton 检查点从终值向后求解。对数效用在零处无界，紧致财富网格本身不能提供有界函数压缩论证。借贷约束在现金资源较少时限制消费。",
            "en": "The 25-period Deaton checkpoint is solved backward from its terminal condition. Log utility is unbounded at zero, so a compact wealth grid does not by itself provide a bounded-function contraction argument. The borrowing constraint limits consumption when cash on hand is low."
          }
        ],
        [
          "co",
          "derivation",
          {
            "zh": "**EGM 是 DC-EGM 的单行动极限**：DC-EGM 的循环每个离散行动带一条欧拉方程，再通过选择概率把离散选择积掉；只剩一个行动时循环坍缩为内生网格法。内点最优的一阶条件 $u^{\\prime}(c_t)=\\beta(1+r)\\,\\mathbb{E}_t[u^{\\prime}(c_{t+1}(w_{t+1}))]$，EGM 把它反演：固定储蓄 $s=w_t-c_t$ 的网格，对每个储蓄点由预算约束算下期财富，在下期政策 $c_{t+1}(\\cdot)$ 上求值，用 Gauss–Legendre 求积对 $\\varepsilon_{t+1}$ 取期望，再由边际效用反演得到 $c_t$；每个储蓄点给出内生财富网格上的一点 $w_t=s+c_t$。把角点 $c_t=w_t$（零储蓄）加在原点，使借贷约束在低财富处精确。从 $c_T(w)=w$ 后向推进一遍即得全部政策函数——无求根、无值空间不动点迭代。",
            "en": "**EGM as the single-action limit of DC-EGM.** The DC-EGM loop carries one Euler equation per discrete action and integrates the discrete choice out through the choice probabilities; with a single action the loop collapses to the endogenous grid method. The interior optimum satisfies $u^{\\prime}(c_t)=\\beta(1+r)\\,\\mathbb{E}_t[u^{\\prime}(c_{t+1}(w_{t+1}))]$, which EGM inverts: fix a grid of savings $s=w_t-c_t$, compute next-period wealth from the budget constraint, evaluate next period policy $c_{t+1}(\\cdot)$ at those points, form the expectation over $\\varepsilon_{t+1}$ by Gauss–Legendre quadrature, and invert marginal utility to obtain $c_t$. Each savings point yields a point on the endogenous wealth grid, $w_t = s + c_t$; the corner $c_t = w_t$ (zero savings) is added at the origin so the borrowing constraint is exact at low wealth. Proceeding backward from $c_T(w)=w$ delivers all policy functions in one pass, without a root finder and without a fixed-point iteration in the value space."
          }
        ],
        [
          "p",
          {
            "zh": "这里不会出现 DC-EGM 的上包络麻烦：单连续行动下值函数凹、内生网格单调、没有折返区。第 14 章的退休模型带真正的工作–退休选择，才把包络步重新引回来。",
            "en": "The DC-EGM complication of the upper envelope over a non-concave value function does not arise here. With one continuous action the value function is concave, the endogenous grid is monotone, and no bend-back region appears. The retirement model of Chapter 14, which has a genuine work-or-retire choice, restores the envelope step."
          }
        ],
        [
          "p",
          {
            "zh": "**解与模拟**：消费规则随年龄变化——年轻家庭只消费财富的一小部分、为收入的驼峰储蓄，政策随视界缩短而向 $45^\\circ$ 线变平；值函数继承效用函数的凹性。EGM 解用两种方式检验：在内生网格上重算欧拉方程（达到求积精度）；以及在对数间距财富网格上独立的网格值迭代（每个消费最优由欧拉方程标量求根得到）复现 EGM 政策到网格插值误差以内。令 $\\sigma=0$、$\\beta(1+r)=1$，代码还复现闭式年金解：消费等于财富与未来收入的现值除以年金因子，模拟路径是平的。",
            "en": "**Solution and simulation.** Consumption rules vary by age — young households consume a small share of wealth and save against the hump in income, and the policy flattens toward the $45^\\circ$ line as the horizon shortens; value functions inherit the concavity of utility. The EGM solution is checked two ways: re-evaluating the Euler equation on the endogenous grid, where it holds to quadrature accuracy, and reproducing the EGM policy with an independent value-function-iteration solver on a log-spaced wealth grid, with each consumption optimum found by a scalar root of the Euler equation, to within grid interpolation error. With $\\sigma = 0$ and $\\beta(1+r) = 1$ the code also recovers the closed-form annuity: consumption equals the present value of wealth and future income divided by the annuity factor, and simulated paths are flat."
          }
        ],
        [
          "p",
          {
            "zh": "政策图展示全部 25 个模型期的消费与价值，从第 1 期、20 岁逐渐加深至第 25 期、44 岁；线型区分第 1、10、20、25 期。45° 线下方差距是储蓄，混合生命周期与风险动机。应对比确定性或均值保持风险基准来分离预防性储蓄。历史图使用指定收入规律与随机种子。",
            "en": "The policy figure shows consumption and value for all 25 model periods, shading from period 1, age 20, to period 25, age 44; line styles identify periods 1, 10, 20 and 25. The gap below the 45° line is saving, which combines lifecycle and risk motives. Isolate precautionary saving by comparing with a deterministic or mean-preserving-risk benchmark. The history figure uses the stated income law and seed."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "两模型都通过价值与政策求动态选择，但有限期限 Deaton 使用逆向归纳，平稳 Rust 使用不动点。EGM 利用可逆的连续控制 Euler 方程，不能简单视为所有 Bellman 迭代的连续状态版本。",
            "en": "Both models solve dynamic choices with a value and policy, but the finite-horizon Deaton problem uses backward induction while stationary Rust uses a fixed point. EGM exploits an invertible continuous-control Euler equation; it is not simply the continuous-state version of every Bellman iteration."
          }
        ],
        [
          "q",
          {
            "zh": "自测：两期对数效用模型中，终期消费为 $c_2=w_2$，收入 $y_2$ 已知。推导第1期Euler方程及消费政策，构造固定储蓄s对应的内生财富网格，并找出借贷约束的绑定区域及其随 $y_2$ 的变化。",
            "en": "Self-check. For two periods with log utility, known $y_2$ and terminal consumption $c_2=w_2$, derive the period-1 Euler equation and policy. Construct the endogenous wealth grid from fixed savings s and find how the borrowing-constrained region changes with $y_2$."
          },
          [
            [
              "$c_1=\\min\\{w_1,\\frac{w_1+\\frac{y_2}{R}}{1+\\beta}\\}$，$R=1+r$；较高 $y_2$ 扩大约束区。",
              "$c_1=\\min\\{w_1,\\frac{w_1+\\frac{y_2}{R}}{1+\\beta}\\}$, $R=1+r$; higher $y_2$ expands the constrained region.",
              true,
              "由 $s=w_1-c_1$ 与 $c_2=Rs+y_2$，内点Euler方程为 $\\frac{1}{c_1}=\\frac{\\beta R}{Rs+y_2}$，故内点消费是 $\\frac{w_1+\\frac{y_2}{R}}{1+\\beta}$，再施加 $c_1\\le w_1$。固定s时 $c_1(s)=\\frac{Rs+y_2}{\\beta R}$、$w_1(s)=s+c_1(s)$，这些点落在同一内点政策上。若 $y_2\\ge0$，约束区为 $w_1\\le\\frac{y_2}{\\beta R}$；未来收入越高越想借款，约束区越大。$y_2=0$ 时消费比例为 $\\frac{1}{1+\\beta}$。",
              "From $s=w_1-c_1$ and $c_2=Rs+y_2$, the interior Euler equation is $\\frac{1}{c_1}=\\frac{\\beta R}{Rs+y_2}$, giving consumption $\\frac{w_1+\\frac{y_2}{R}}{1+\\beta}$ before imposing $c_1\\le w_1$. At fixed s, set $c_1(s)=\\frac{Rs+y_2}{\\beta R}$ and $w_1(s)=s+c_1(s)$; these points trace the interior policy. For $y_2\\ge0$, borrowing binds at $w_1\\le\\frac{y_2}{\\beta R}$. Higher future income increases desired borrowing and expands this region. When $y_2=0$, the consumption fraction is $\\frac{1}{1+\\beta}$."
            ],
            [
              "一般内点消费的分母为 $1+\\beta R$。",
              "The general interior consumption denominator is $1+\\beta R$.",
              false,
              "将预算代入对数Euler 方程后 $R$ 在相关项中消去，分母为 $1+\\beta$。",
              "Substituting the budget into the log Euler equation cancels $R$ in the relevant terms; the denominator is $1+\\beta$."
            ],
            [
              "未来收入上升会缩小借贷约束区。",
              "Higher future income shrinks the borrowing-constrained region.",
              false,
              "阈值 $y_2/(\\beta R)$ 随 $y_2$ 上升；更高未来收入增加今日借款意愿。",
              "The threshold $y_2/(\\beta R)$ rises with future income, which increases the desire to borrow today."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "自测：用 `code/ch16/deaton.py` 比较 $\\sigma=0$ 和 $0.25$，风险版本将对数收入截距减去 $\\frac{\\sigma^2}{2}$ 以保持期望收入。说明如何在共同财富网格比较第1期政策、记录差异与约束重合及最大缺口，并从谨慎性解释内点储蓄反应。",
            "en": "Self-check. Compare $\\sigma=0$ and $0.25$ in `code/ch16/deaton.py`, subtracting $\\frac{\\sigma^2}{2}$ from risky log income to hold its mean fixed. Explain the common-grid policy comparison, binding-constraint coincidences and maximum gap, and relate interior saving to prudence."
          },
          [
            [
              "保持收入均值和数值网格一致；正谨慎性提高风险下的预期边际效用，约束区可保持消费不变。",
              "Hold mean income and numerical grids fixed; prudence raises expected marginal utility under risk, while binding constraints can leave consumption unchanged.",
              true,
              "保持财富网格、期限、求积节点和其余参数相同，并在风险版本中心化对数收入。将两条政策插值到同一财富点，保存有符号消费差、重合区及缺口最大位置，数值大小须由所述运行给出。对数效用满足 $u^{\\prime\\prime\\prime}(c)=\\frac{2}{c^3}>0$，$\\frac{1}{c}$ 为凸函数；固定储蓄下的均值保持消费风险提高预期边际效用，使通常凹问题的内点选择增加储蓄。借贷约束可令两者都取 $c=w$，因此不要求所有财富点上严格下降。",
              "Keep the wealth grid, horizon, quadrature and remaining parameters identical, centering risky log income. Interpolate both policies at common wealth points and save the signed consumption difference, coincidence region and maximum-gap location; numerical sizes require that declared run. Log utility has $u^{\\prime\\prime\\prime}(c)=\\frac{2}{c^3}>0$ and convex marginal utility $\\frac{1}{c}$. At fixed saving, mean-preserving consumption risk raises expected marginal utility and increases interior saving in the usual concave problem. A binding borrowing constraint can leave both policies at $c=w$, so strict decline at every wealth point is not imposed."
            ],
            [
              "只改变 $\\sigma$ 而不调整收入截距，也是在比较均值保持风险。",
              "Changing only $\\sigma$ while keeping the log-income intercept fixed is a mean-preserving risk comparison.",
              false,
              "对数正态均值含 $\\exp(\\sigma^2/2)$，所以必须中心化截距来保持收入均值。",
              "A lognormal mean contains $\\exp(\\sigma^2/2)$, so the intercept must be centered to hold mean income fixed."
            ],
            [
              "风险增加使所有财富点消费严格下降，约束无需检查。",
              "Risk makes consumption strictly lower at every wealth point, so constraints need no check.",
              false,
              "约束区可使两条政策都等于全部现有财富，须根据实际共同网格比较报告。",
              "A binding constraint can make both policies consume all current wealth; report the actual common-grid comparison."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "自测：在基准25期模型中模拟500户，报告某年龄财富低于1的家庭比例和终期财富中位数。说明记录时点、所需种子及初始分布，并解释 $\\beta(1+r)<1$ 时仍可能持有正财富。",
            "en": "Self-check. Simulate 500 households in the baseline 25-period model. Report the share whose wealth falls below 1 at some age and median terminal wealth. State recording timing, seed and initial distribution, and explain positive balances when $\\beta(1+r)<1$."
          },
          [
            [
              "用每期消费前财富计算路径最低值；终期中位数指进入终期的财富。",
              "Use wealth before each period’s consumption for path minima; terminal median means wealth entering the final period.",
              true,
              "先求解 $\\beta=0.95$、$r=0.05$、$\\sigma=0.25$ 的政策，再明确初始财富分布和模拟种子。记录消费前 $w_{it}$，比例为 $500^{-1}\\sum_i\\mathbf1\\{\\min_{1\\le t\\le25}w_{it}<1\\}$，终期统计为 $\\operatorname{median}_i w_{i,25}$。终期消费全部资源后的资产是零，是不同统计量。$\\beta(1+r)=0.9975$ 体现确定性内点的不耐心，但收入风险、不能借贷和正收入仍支持预防性余额。缺少种子及初始条件时不能给出可复现数值。",
              "First solve the policies at $\\beta=0.95$, $r=0.05$ and $\\sigma=0.25$, then declare the initial-wealth distribution and simulation seed. Record pre-consumption $w_{it}$; compute $500^{-1}\\sum_i\\mathbf1\\{\\min_{1\\le t\\le25}w_{it}<1\\}$ and $\\operatorname{median}_i w_{i,25}$. Assets after consuming all terminal resources are zero and are a different statistic. Although $\\beta(1+r)=0.9975$ implies impatience at a deterministic interior allocation, income risk, no borrowing and positive income support precautionary balances. A reproducible numerical report needs both the seed and initial conditions."
            ],
            [
              "终期全部消费后的零资产中位数就是题目所问终期财富。",
              "Median zero assets after terminal consumption are the terminal-wealth statistic requested.",
              false,
              "应先声明财富记录时点；本题统计进入终期的消费前财富。",
              "Declare recording timing first; the requested statistic here is pre-consumption wealth entering the terminal period."
            ],
            [
              "$\\beta R < 1$ 意味着模型中任何时期的财富都必须等于零。",
              "$\\beta R < 1$ requires zero wealth in every period.",
              false,
              "不耐心并未消除收入风险及借贷约束，正收入和预防性储蓄仍可产生正现金持有。",
              "Impatience does not remove income risk or borrowing constraints; positive income and precautionary saving can still produce positive cash balances."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**延伸阅读**：Deaton (1991) 陈述缓冲存量问题及其预防性逻辑；Carroll (2006) 给出本节所用形式的内生网格法；Iskhakov、Jorgensen、Rust 与 Schjerning (2017) 把该方法放进 DC-EGM 框架，并提供本节所译的原始 `model_deaton.m`。",
            "en": "**Reading.** Deaton (1991) states the buffer-stock problem and its precautionary logic. Carroll (2006) introduces the endogenous grid method in the form used here. Iskhakov, Jorgensen, Rust, and Schjerning (2017) place the method inside the DC-EGM framework and supply the original `model_deaton.m` code that this section translates."
          }
        ],
        [
          "p",
          {
            "zh": "**两期恒等式核对。** 由 $c_2=R(w_1-c_1)+y_2$ 与对数Euler方程得到 $c_1=\\frac{Rw_1+y_2}{R(1+\\beta)}$，再施加借贷约束。取 $r=0.05$、$\\beta=0.95$、$w_1=1$、$y_2=0$，消费为0.512821；取 $r=1$、$\\beta=1$ 为0.5。",
            "en": "**Two-period identity check.** Combining $c_2=R(w_1-c_1)+y_2$ with the log Euler equation gives $c_1=\\frac{Rw_1+y_2}{R(1+\\beta)}$, before imposing the borrowing constraint. At $r=0.05$, $\\beta=0.95$, $w_1=1$ and $y_2=0$, consumption is 0.512821; at $r=1$ and $\\beta=1$, it is 0.5."
          }
        ],
        [
          "vis",
          "aiyagariWealth",
          {
            "zh": "Deaton 缓冲存量模型的核心机制，用一个可解的不完备市场储蓄模型画出来：借贷约束 $a_{\\min}$ 与贴现因子 $\\beta$ 决定政策函数，政策函数决定财富分布，而分布在约束附近的堆积正是「缓冲存量」与高边际消费倾向的来源。",
            "en": "The mechanism behind Deaton's buffer-stock model, drawn with a solvable incomplete-markets savings model: the borrowing limit $a_{\\min}$ and the discount factor $\\beta$ set the policy function, the policy function sets the wealth distribution, and the pile-up of mass at the constraint is exactly what buffer-stock saving and a high marginal propensity to consume come from."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "习题与文献注记",
        "en": "Exercises and bibliographic notes"
      },
      "bl": [
        [
          "p",
          {
            "zh": "动态离散–连续选择模型的文献依托三条主线：结构劳动供给、生命周期储蓄与算法发展。",
            "en": "The literature on dynamic discrete-continuous choice models draws on three main threads: structural labor supply, life-cycle savings, and algorithm development."
          }
        ],
        [
          "p",
          {
            "zh": "**劳动供给。** Eckstein 与 Wolpin (1989) 建立了最早的女性劳动供给动态结构模型之一，同时含参与和工时选择，在 NLSY 数据上估计。Keane 与 Wolpin (1997) 把它扩展到带连续工资结果的职业选择模型。这些早期论文用网格搜索而非 EGM 解连续选择，限制了能处理的状态空间。Blundell 与 MaCurdy (1999) 综述静态与动态劳动供给文献，特别关注识别与选择。",
            "en": "**Labor supply.** Eckstein and Wolpin (1989) built one of the first dynamic structural models of female labor supply with both participation and hours choices, estimating it on NLSY data. Keane and Wolpin (1997) extended this to an occupational choice model with continuous wage outcomes. These early papers solved the continuous choice by grid search rather than EGM, which limited the state space they could handle. Blundell and MaCurdy (1999) survey the static and dynamic labor supply literature with particular attention to identification and selection."
          }
        ],
        [
          "p",
          {
            "zh": "**选择与识别。** Heckman (1979) 提出以他命名的样本选择校正，证明误差联合正态下逆 Mills 比吸收选择偏差；他的 1990 年综述与 Heckman 和 Honore (1990) 探讨选择模型的非参数识别。动态结构语境下，Rust (1994) 在其结构估计综述里讨论了选择问题，指出动态模型通过均衡参与概率在内部处理选择。",
            "en": "**Selection and identification.** Heckman (1979) introduced the sample selection correction that bears his name and showed that the inverse Mills ratio absorbs the selection bias under joint normality of the errors. His 1990 survey and Heckman and Honore (1990) explore nonparametric identification of selection models. In the dynamic structural context, the selection problem was discussed by Rust (1994) in his survey of structural estimation; he noted that the dynamic model handles selection internally through the equilibrium participation probability."
          }
        ],
        [
          "p",
          {
            "en": "Carroll introduced EGM for consumption-saving problems. DC-EGM forms the envelope of feasible continuous candidates within each discrete action, then integrates the discrete alternatives. Conditional nonconcavity can create folded endogenous grids. Zero taste shocks can also create action-switching kinks; positive extreme-value shocks instead give a logsum across optimized action values. These are distinct steps, and smoothing does not prove within-action concavity.",
            "zh": "Carroll 为消费储蓄问题引入 EGM。DC-EGM 在每个离散动作内构造可行连续候选的包络，再积掉离散选择。条件非凹性可造成内生网格折返。零口味冲击也可造成动作切换尖点，正极值冲击则对优化后的动作价值取 logsum。这是不同步骤，平滑并不证明动作内凹性。"
          }
        ],
        [
          "p",
          {
            "zh": "在所述内部选择、信息与创新假设下，连续控制的 Euler 限制在真值处条件期望为零，单个实现残差不必为零。约束绑定时要使用 Euler 不等式和互补松弛。两步估计除了离散价值差，还须恢复边际继续价值，并传播全部第一阶段不确定性。",
            "en": "The continuous-control Euler restriction is zero in conditional expectation at truth under the stated interior-choice, information, and innovation assumptions. A realized residual need not be zero. Binding constraints require Euler inequalities and complementary slackness. A two-step estimator must recover the marginal continuation value in addition to discrete value differences and propagate all first-stage uncertainty."
          }
        ],
        [
          "worked",
          "16.1"
        ],
        [
          "worked",
          "16.2"
        ],
        [
          "worked",
          "16.3"
        ],
        [
          "worked",
          "16.4"
        ],
        [
          "worked",
          "16.5"
        ],
        [
          "worked",
          "16.6"
        ],
        [
          "worked",
          "16.7"
        ],
        [
          "worked",
          "16.8"
        ],
        [
          "worked",
          "16.9"
        ],
        [
          "worked",
          "16.10"
        ]
      ]
    }
  ],
  "tail": []
};
