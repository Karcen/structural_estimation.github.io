/* Bilingual lesson corrections synchronized with the audited English chapter. */
window.SE_P = window.SE_P || {};
window.SE_P["19"] = {
  "sub": {
    "zh": "Olley 与 Pakes（1996）研究电信设备工厂的内生投资与退出。本章把代理变量识别与包含进入、退出及平稳质量分布的产业模型相连。",
    "en": "Olley and Pakes (1996) study telecommunications equipment plants with endogenous investment and exit. This chapter connects proxy-variable identification to an industry model with entry, exit and a stationary mass distribution."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "Olley 与 Pakes（1996）研究了电信设备产业 1974–1987 年的表现，背景包括 1984 年 1 月的 AT&T 分拆。其工厂面板记录了显著的进入与退出（[NBER 原论文](https://www.nber.org/papers/w3977)）。存活与投入选择都对生产率内生。高资本对应更低的退出阈值，不能单独决定 OLS 资本系数偏差的方向。回归含劳动时，相关的是剔除劳动影响后的资本与生产率的协方差；选择与投入决策可能改变其符号。平衡面板还额外条件于未来存活。",
        "en": "Olley and Pakes (1996) study telecommunications-equipment industry performance over 1974–1987 against the background of the January 1984 AT&T divestiture. Their plant panel records substantial entry and exit ([original NBER paper](https://www.nber.org/papers/w3977)). Survival and input choice are endogenous to productivity. A lower exit threshold at higher capital does not determine the OLS capital bias. With labor in the regression, the relevant covariance uses capital residualized on labor; selection and input choice can change its sign. A balanced panel conditions on future survival as well."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "解决它需要一个关于企业动态决策（退出、投资、雇佣）的模型，以及一个**条件于这些决策**而不是忽略它们的估计策略。本章从第一原理发展那个模型与策略。",
        "en": "Solving it requires a model of the firm’s dynamic decisions — exit, investment, and employment — and an estimation strategy that **conditions on** those decisions rather than ignoring them. This chapter develops that model and strategy from first principles."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "产业动态与 OLS 偏误",
        "en": "Industry dynamics and the OLS bias"
      },
      "bl": [
        [
          "p",
          {
            "zh": "观测单位通常是**工厂**而非企业。面板记录每家工厂 $i$ 在 $t$ 年的产出 $Y_{it}$、资本 $K_{it}$、劳动 $L_{it}$、中间投入 $M_{it}$，以及存活指示 $S_{it}\\in\\{0,1\\}$（在 $t+1$ 期仍被观测到则为 1）。每一期存在三个子总体：**在位者**（$t-1$ 与 $t$ 都在，其历史识别调整成本与学习效应）、**进入者**（$t$ 期首次出现）、**退出者**（$t$ 期在、$t+1$ 期不在；**退出不可逆**）。",
            "en": "The unit of observation is usually the **plant** rather than the firm. The panel records, for each plant $i$ in year $t$, output $Y_{it}$, capital $K_{it}$, labor $L_{it}$, intermediate inputs $M_{it}$, and a survival indicator $S_{it}\\in\\{0,1\\}$ (equal to one if the plant is observed in $t+1$). Three subpopulations matter at each date: **incumbents** (present in both $t-1$ and $t$, whose histories identify adjustment costs and learning), **entrants** (observed first in $t$), and **exiters** (present in $t$, absent in $t+1$; **exit is irreversible**)."
          }
        ],
        [
          "eq",
          "y_{it}=\\beta_K k_{it}+\\beta_L l_{it}+\\omega_{it}+\\varepsilon_{it}",
          "小写为对数；$\\omega_{it}$ 是对计量经济学家不可观测的 TFP，$\\varepsilon_{it}$ 是白噪声测量误差",
          "Lowercase letters denote logs; $\\omega_{it}$ is TFP unobserved by the econometrician and $\\varepsilon_{it}$ is white-noise measurement error"
        ],
        [
          "p",
          {
            "zh": "工厂的测得生产率可能显著不同，但分位差距的大小与持续性取决于产业、度量及抽样设计。这里未建立普遍2:1 比率，也未排除测量误差。内生投入可使生产率与资本及劳动相关；OLS 偏差取决于残差化后的解释变量与维持的误差假设。",
            "en": "Plants can differ substantially in measured productivity, but the size and persistence of a percentile gap depend on the industry, measure and sampling design. No universal2:1 ratio or measurement-artifact exclusion is established here. Endogenous input choices can correlate productivity with capital and labor; OLS bias then depends on the residualized regressors and maintained error assumptions."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "存活与投入选择都对生产率内生。高资本对应更低的退出阈值，不能单独决定 OLS 资本系数偏差的方向。回归含劳动时，相关的是剔除劳动影响后的资本与生产率的协方差；选择与投入决策可能改变其符号。平衡面板还额外条件于未来存活。",
            "en": "Survival and input choice are endogenous to productivity. A lower exit threshold at higher capital does not determine the OLS capital bias. With labor in the regression, the relevant covariance uses capital residualized on labor; selection and input choice can change its sign. A balanced panel conditions on future survival as well."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "动态选择还影响**总量统计**：随着时间推移，低生产率工厂退出、高生产率存活，因此**即使没有任何一家工厂自身改善**，总体的平均生产率也会上升。把产业层面生产率的上升全部归于\"厂内技术进步\"，就把**选择驱动的构成变化**与真实技术进步混为一谈——要拆开二者，必须显式地建模退出概率对工厂状态的依赖。",
            "en": "Dynamic selection also affects **aggregate statistics**: over time unproductive plants exit and more productive ones survive, so the average productivity of the population rises **even if no individual plant improves**. Attributing rising industry-level productivity entirely to within-plant improvement conflates **selection-driven compositional change** with genuine technological progress; decomposing the two requires explicitly modeling exit probabilities as functions of plant state variables."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "存活与投入选择都对生产率内生。高资本对应更低的退出阈值，不能单独决定 OLS 资本系数偏差的方向。回归含劳动时，相关的是剔除劳动影响后的资本与生产率的协方差；选择与投入决策可能改变其符号。平衡面板还额外条件于未来存活。",
            "en": "Survival and input choice are endogenous to productivity. A lower exit threshold at higher capital does not determine the OLS capital bias. With labor in the regression, the relevant covariance uses capital residualized on labor; selection and input choice can change its sign. A balanced panel conditions on future survival as well."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "动态模型中的企业状态与时序",
        "en": "Firm state variables and the timing of decisions"
      },
      "bl": [
        [
          "p",
          {
            "zh": "每期期初，工厂由两个状态变量刻画：资本存量 $K_{it}$ 与生产率 $\\omega_{it}$。**资本是预定变量**——它在过去的期数里安装，因调整成本或交付时滞而无法瞬时调整；**生产率被厂长观测到，却不为计量经济学家所见**。资本按 $K_{i,t+1}=(1-\\delta)K_{it}+I_{it}$ 累积（$\\delta$ 为折旧率，$I_{it}\\geq0$）。注意：$t$ 期选择的投资到 **$t+1$** 期才成为生产性资本，这个**一期交付时滞**把投资决策与当期生产决策分开，也是 $K_{it}$ 具有预定性的来源。",
            "en": "At the beginning of period $t$, a plant is characterized by two state variables: its capital stock $K_{it}$ and its productivity $\\omega_{it}$. **Capital is predetermined** — installed in prior periods and not instantaneously adjustable because of adjustment costs or delivery lags — while **productivity is observed by the plant manager but not by the econometrician**. Capital accumulates as $K_{i,t+1}=(1-\\delta)K_{it}+I_{it}$ with depreciation $\\delta$ and $I_{it}\\geq0$. Note that investment chosen in $t$ becomes productive capital only in **$t+1$**: this **one-period delivery lag** separates the investment decision from current production and is the source of capital’s predetermined character."
          }
        ],
        [
          "eq",
          "\\omega_{i,t+1}=\\rho\\omega_{it}+\\eta_{i,t+1}",
          "生产率的一阶马尔可夫（AR(1)）演化；$\\eta$ 均值为零且在 $t$ 期信息下独立",
          "Productivity follows a first-order Markov (AR(1)) process; $\\eta$ is mean-zero and independent of information available at date $t$"
        ],
        [
          "co",
          "formal",
          {
            "zh": "生产率一阶 Markov 过程是所维持的时序限制；所列 AR(1) 只是教学特例。投入工具必须先于当期创新；内生退出还要求使用选择后的条件均值。Markov 假设本身不保证工具有效，也不保证秩条件。",
            "en": "A first-order Markov productivity law is the maintained timing restriction. The displayed AR(1) is a teaching specialization. Input instruments must precede the current innovation; endogenous exit additionally requires the selected conditional mean. Markovness alone supplies neither instrument validity nor a rank condition."
          }
        ],
        [
          "p",
          {
            "zh": "第 t 期工厂观察资本与生产率，选择当期经营 $D_{it}$，并在经营条件下选择投资。灵活投入响应已知生产率，投资在 t+1 成为资本。下期观测 $S_{it}$ 是不同变量，在下一次生产率抽样后决定。",
            "en": "At date t the plant observes current capital and productivity, chooses current operation $D_{it}$, and chooses investment conditional on operation. Flexible inputs respond to observed productivity; investment becomes capital in t+1. Next-period observation $S_{it}$ is a separate variable, determined after the next productivity draw."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（本站按改正版呈现）。** 教材 02_firm_state.tex 的\"每个状态变量的作用\"一节原先把退出方向写反了：它称高资本工厂在负向生产率冲击后**更可能**退出（低资本工厂反而更可能继续）。由 $V$ 对 $K$ 递增、$V(K,\\underline\\omega(K))=\\Phi$ 得 $\\underline\\omega'(K)=-\\frac{V_K}{V_\\omega}<0$：阈值随资本**递减**，因此是**低资本**工厂更可能退出，存活样本削掉的是\"低生产率 + 低资本\"的观测。本站正文、练习与解析均按此方向呈现。",
            "en": "**Erratum (this site follows the corrected version).** The source's \"The Role of Each State Variable\" subsection (02_firm_state.tex) reversed the exit direction: it claimed that after a negative productivity shock **high**-capital plants are *more* likely to exit (and low-capital plants more likely to continue). Since $V$ is increasing in $K$ and $V(K,\\underline\\omega(K))=\\Phi$, we have $\\underline\\omega'(K)=-\\frac{V_K}{V_\\omega}<0$: the threshold is **decreasing** in capital, so it is **low**-capital plants that exit, and the survivor sample drops the low-productivity, **low**-capital observations. The text, exercises and solutions on this site all follow the corrected direction."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "退出、进入与产业均衡",
        "en": "Exit, entry, and industry equilibrium"
      },
      "bl": [
        [
          "p",
          {
            "zh": "用 $D_{it}=\\mathbf1[V(K_{it},\\omega_{it})\\ge\\Phi]$ 表示当期经营，用 $S_{it}=1$ 表示在 $t+1$ 被观测到。给定状态，当期经营是确定的；下一期存活取决于下一次生产率抽样与预定资本。$P_{it}=\\Pr(S_{it}=1\\mid K_{it},I_{it},D_{it}=1)$ 为下期创新的截断提供指标，并非新的当期生产率代理。",
            "en": "Use $D_{it}=\\mathbf1[V(K_{it},\\omega_{it})\\ge\\Phi]$ for current operation and $S_{it}=1$ for observation in $t+1$. Current operation is deterministic given the state. Next-period survival depends on the next productivity draw and predetermined capital, with $P_{it}=\\Pr(S_{it}=1\\mid K_{it},I_{it},D_{it}=1)$. This probability indexes truncation of the next innovation; it is not a new current productivity proxy."
          }
        ],
        [
          "eq",
          "\\int V(\\bar K,\\omega_0)\\,dG_0(\\omega_0)=c_e",
          "自由进入条件：潜在进入者支付沉没成本 $c_e$，换取从 $G_0$ 抽取初始生产率 $\\omega_0$ 的权利",
          "The free-entry condition: a potential entrant pays a sunk cost $c_e$ for the right to draw initial productivity $\\omega_0$ from $G_0$"
        ],
        [
          "co",
          "formal",
          {
            "zh": "平稳产业同时满足退出规则、有正进入量时的自由进入边际及质量平衡方程。企业质量还取决于需求和平衡，不能仅由进入等式决定。条件于生存会改变生产率分布，但某个系数是否有偏及偏误方向取决于其偏协方差。所述门槛限制下，下一期生存概率为选择后的生产率转移提供指标。",
            "en": "A stationary industry combines an exit rule, free entry at an active entry margin, and a mass-balance equation. Demand and that balance help determine the mass of firms; entry equality alone does not. Conditioning on survival can change the productivity distribution, but whether it biases a particular coefficient and in which direction depends on its partial covariance. The next-survival probability indexes the selected productivity transition under the stated cutoff restrictions."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "存活与投入选择都对生产率内生。高资本对应更低的退出阈值，不能单独决定 OLS 资本系数偏差的方向。回归含劳动时，相关的是剔除劳动影响后的资本与生产率的协方差；选择与投入决策可能改变其符号。平衡面板还额外条件于未来存活。",
            "en": "Survival and input choice are endogenous to productivity. A lower exit threshold at higher capital does not determine the OLS capital bias. With labor in the regression, the relevant covariance uses capital residualized on labor; selection and input choice can change its sign. A balanced panel conditions on future survival as well."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "投资作为生产率的信号",
        "en": "Investment as a signal of productivity"
      },
      "bl": [
        [
          "p",
          {
            "zh": "正投资样本中的投资可观测；生产率对计量者潜在、对经理可观测。在控制全部相关成本移动因素后，若标量政策 I=i(K,omega) 严格递增，便可反演并把生产率写作控制变量的函数。仅竞争资本品市场并不证明所需的单交叉及严格单调条件。",
            "en": "Investment is observed on the positive-investment sample; productivity is latent to the econometrician and observed by the manager. Under a scalar strictly increasing policy I=i(K,omega), conditional on all relevant cost shifters, investment can be inverted to recover productivity as a function of controls. Competitive capital-goods markets alone do not prove the required single-crossing/strict-monotonicity condition."
          }
        ],
        [
          "eq",
          "\\omega_{it}=\\mathfrak i^{-1}(K_{it},I_{it})\\equiv\\phi(K_{it},I_{it})",
          "反演：把可观测量 $(K_{it},I_{it})$ 映射到不可观测的生产率",
          "The inversion: mapping observables $(K_{it},I_{it})$ to unobserved productivity"
        ],
        [
          "eq",
          "y_{it}=\\beta_L l_{it}+\\Phi(K_{it},I_{it})+\\varepsilon_{it},\\qquad \\Phi(K_{it},I_{it})\\equiv\\beta_K k_{it}+\\phi(K_{it},I_{it})",
          "第一阶段：资本系数与生产率代理被吸收进同一个未知函数 $\\Phi$",
          "The first stage: the capital coefficient and the productivity proxy are absorbed into a single unknown function $\\Phi$"
        ],
        [
          "co",
          "warn",
          {
            "zh": "投资反演要求正投资、严格单调性及对潜在成本移动因素的控制。部分线性第一阶段识别劳动系数，需要给定 $(K,I)$ 后的劳动变动与暂时性产出误差的条件均值独立性。若劳动由同一控制变量确定，第一阶段不能识别其系数，应使用 ACF 创新矩。存活信息进入选择后的生产率演化 $g^s(\\omega_{t-1},P_{t-1})$，并非仅给当期产出回归加一个参数。",
            "en": "Investment inversion requires positive, strictly monotone investment and control of latent cost shifters. Labor is identified in the partial-linear first stage only with variation conditional on $(K,I)$ and a mean-independent transitory output error. If labor is a deterministic function of these controls, its coefficient is not identified there; use ACF innovation moments. Survival information enters the selected productivity evolution $g^s(\\omega_{t-1},P_{t-1})$, not merely an extra argument of the current output regression."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "三阶段估计与资本系数的 GMM 识别",
        "en": "Three-stage estimation and GMM identification"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "第一阶段在正投资支持上估计拟合控制 $\\hat\\Phi(k,i)$。部分线性劳动系数需要条件变动及暂时性产出误差的条件均值独立性，否则使用 ACF 联合创新矩。另行估计下期存活，必要时用一减退出概率。",
              "en": "Stage one estimates the fitted control $\\hat\\Phi(k,i)$ on the positive-investment support. A partial-linear labor coefficient requires conditional variation and mean-independent transitory output error; otherwise use ACF joint innovation moments. Estimate next-period survival separately, complementing an exit probability when necessary."
            },
            {
              "zh": "每个候选参数下，用拟合控制构造生产率，并在相邻存活观测上估计 $g^s(\\hat\\omega_{t-1},\\hat P_{t-1})$。选择后的创新为 $\\hat\\omega_t-\\hat g^s(\\hat\\omega_{t-1},\\hat P_{t-1})$。无内生选择时才可直接使用无条件 Markov 均值。",
              "en": "For each candidate, form productivity from the fitted control and estimate $g^s(\\hat\\omega_{t-1},\\hat P_{t-1})$ on adjacent surviving observations. The selected innovation is $\\hat\\omega_t-\\hat g^s(\\hat\\omega_{t-1},\\hat P_{t-1})$. The unconditional Markov mean is suitable only without endogenous selection."
            },
            {
              "zh": "在规定时序与选择后条件均值下，使用预定资本及有效滞后投入作为所选样本的创新工具。识别还需要秩；正交本身不会识别系数。不确定性计算须考虑生成的控制变量。",
              "en": "Use predetermined capital and valid lagged inputs as innovation instruments on the selected sample, under the specified timing and selected conditional mean. Identification also needs rank; orthogonality alone does not identify a coefficient. Account for generated controls in uncertainty calculations."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "**三阶段估计量的标准误必须计入\"生成回归元\"**：第二、三阶段的 $\\hat\\Phi$ 与 $\\hat\\omega$ 都是估计出来的，第一阶段又是非参数的。标准做法是**工厂层面的分块 bootstrap**，重抽整条工厂历史以保留时序结构——独立重抽单个厂年会把相依性当成信息（这正是本书在别处反复强调的同一条纪律）。",
            "en": "**Standard errors for the three-stage estimator must account for generated regressors:** the $\\hat\\Phi$ and $\\hat\\omega$ used in stages two and three are themselves estimated, and the first stage is nonparametric. The standard approach is a **plant-level block bootstrap** that resamples entire plant histories to preserve the time-series structure — resampling individual plant-years independently would treat dependence as information, the same discipline this book stresses elsewhere."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "三阶段估计的资本系数来自 GMM 的数值解，而数值解停在容差处：$\\tau$ 越松，报告的 $\\hat\\beta_K$ 离真正的 $\\beta^*$ 越远。Olley–Pakes 的选择问题之外，还叠着一层「优化器在哪里停下」的问题。",
            "en": "The capital coefficient in the three-stage estimator comes from a numerical GMM solution, and that solution stops at a tolerance: a looser $\\tau$ leaves the reported $\\hat\\beta_K$ further from the true $\\beta^*$. On top of the Olley–Pakes selection problem sits the separate question of where the optimiser stopped."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "平稳分布、LP 变体与 ACF 批评",
        "en": "Stationary distribution, the LP variant, and the ACF critique"
      },
      "bl": [
        [
          "p",
          {
            "zh": "将 $\\mu$ 定义为当期退出前、包含进入者的质量测度，则 $\\mu(B)=mG_0(B)+\\int D(\\omega)P(B\\mid\\omega)\\mu(d\\omega)$。在位者转移 $T$ 是次随机矩阵；行向量质量满足 $\\mu=mG_0+\\mu T$，当 $\\rho(T)<1$ 时得 $\\mu=mG_0(I-T)^{-1}$。50 个资本网格点与 50 个生产率网格点组合成 2500 个状态，需要 $2500\\times 2500$ 转移矩阵；稀疏结构可减少存储及矩阵乘法成本。特征值一的特征向量算法只适用于另行用进入者补足退出并标准化的随机转移。退出后的口径还须同时限制进入者与目的状态。",
            "en": "Define $\\mu$ before current exit, including entrants. Then $\\mu(B)=mG_0(B)+\\int D(\\omega)P(B\\mid\\omega)\\mu(d\\omega)$. The incumbent transition $T$ is substochastic. Row-vector masses solve $\\mu=mG_0+\\mu T$, hence $\\mu=mG_0(I-T)^{-1}$ when $\\rho(T)<1$. Combining 50 capital nodes with 50 productivity nodes gives 2500 states and a $2500\\times 2500$ transition matrix; sparsity can reduce storage and multiplication costs. An eigenvector-one calculation applies only to a separately normalized stochastic transition that replaces exits. A post-exit convention must also restrict entrant and destination states."
          }
        ],
        [
          "eq",
          "Y=\\int\\!\\int D(K,\\omega)Y(K,\\omega)\\,\\mu(dK,d\\omega),\\qquad \\log\\mathrm{TFP}=\\log Y-\\beta_K\\log\\bar K-\\beta_L\\log\\bar L",
          "总量产出与总量 TFP：高生产率工厂同时也是大工厂，故总量 TFP 同时反映平均生产率与**配置效率**",
          "Aggregate output and aggregate TFP: high-productivity plants are also large, so aggregate TFP reflects both average productivity and the **allocative efficiency**"
        ],
        [
          "co",
          "extra",
          {
            "zh": "**Levinsohn–Petrin (2003) 变体**：投资数据常常是**块状的**——很多工厂在某一年报告零投资，这违反 OP 反演所需的严格单调性。LP 改用**中间投入**（材料）作为生产率的代理，识别假设是材料需求 $M_{it}=m(K_{it},\\omega_{it})$ 对 $\\omega$ 严格递增（在竞争性投入市场下成立），其余步骤与 OP 完全相同。材料数据更易获得、也更少块状，因此 LP 在应用工作中更为常见。",
            "en": "**The Levinsohn–Petrin (2003) variant:** investment data are often **lumpy** — many plants report zero investment in a given year, violating the strict monotonicity required for the OP inversion. LP instead uses **intermediate inputs** (materials) as the productivity proxy, with the identifying assumption that materials demand $M_{it}=m(K_{it},\\omega_{it})$ is strictly increasing in $\\omega$ (which holds under competitive input markets); the rest of the procedure is identical to OP. Materials data are more widely available and less lumpy, making LP the more common choice in applied work."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**Ackerberg–Caves–Frazer (2015) 的批评**：若最优劳动需求 $l^*_{it}=\\ell(K_{it},\\omega_{it})$ 是状态的确定性函数，而 $\\omega_{it}$ 又是 $(K_{it},I_{it})$ 的确定性函数，那么 $l_{it}$ 在第一阶段与那个非参数成分**共线**——当劳动完全弹性时，$\\beta_L$ **不能**从第一阶段变异中识别。ACF 的修法是把 $\\beta_L$ 的识别移到第二、三阶段，靠矩条件而非劳动的条件变异：$\\mathrm E[\\eta_{it}(\\beta_K,\\beta_L)\\cdot k_{it}]=0$ 与 $\\mathrm E[\\eta_{it}(\\beta_K,\\beta_L)\\cdot l_{i,t-1}]=0$（滞后劳动相对当期生产率新息是预定的）。ACF 估计量如今已是生产函数估计的标准做法。",
            "en": "**The Ackerberg–Caves–Frazer (2015) critique:** if optimal labor demand $l^*_{it}=\\ell(K_{it},\\omega_{it})$ is a deterministic function of the state, and $\\omega_{it}$ is itself deterministic in $(K_{it},I_{it})$, then $l_{it}$ is **collinear** with the nonparametric component in the first stage — so when labor is fully flexible $\\beta_L$ **cannot** be identified from first-stage variation. The ACF fix moves $\\beta_L$ identification to stages two and three, where it comes from moment conditions rather than conditional variation in labor: $\\mathrm E[\\eta_{it}(\\beta_K,\\beta_L)\\cdot k_{it}]=0$ and $\\mathrm E[\\eta_{it}(\\beta_K,\\beta_L)\\cdot l_{i,t-1}]=0$ (lagged labor is predetermined relative to the current productivity innovation). The ACF estimator is now standard practice in production function estimation."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "注记与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Chen 等人的 Top1000 应用在 code/ch19/chen_2025/ 中有部分求解代码，复现实证最优值及发表矩所需的原参数和数据输入缺失。保留测试检查有界的计算恒等式，不认证发表估计。链接的两状态进入与退出例子是独立人工基准。",
            "en": "The Chen et al. Top1000 application has partial solver code in code/ch19/chen_2025/. Original parameter/data inputs needed to reproduce the empirical optimum and published moments are absent. Retained tests check bounded computational identities, not certification of the published estimates. The linked two-state entry/exit example is a separate artificial benchmark."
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
          "worked",
          "19.1"
        ],
        [
          "worked",
          "19.2"
        ],
        [
          "worked",
          "19.3"
        ],
        [
          "worked",
          "19.4"
        ],
        [
          "worked",
          "19.5"
        ],
        [
          "worked",
          "19.6"
        ],
        [
          "worked",
          "19.7"
        ],
        [
          "worked",
          "19.8"
        ],
        [
          "worked",
          "19.9"
        ]
      ]
    }
  ],
  "tail": [
    [
      "co",
      "takeaway",
      {
        "zh": "代理反演、时序、选择后的生产率动态与秩条件共同支持估计。第一阶段需要拟合的控制函数，而不是含暂时噪声的观测残差。平稳工厂质量通过进入流量与次随机在位者转移的平衡求解。总产出用水平，总体对数 TFP 残差是定义，不是精确聚合定理。配对的两状态例子演示质量核算；缺失的 Top1000 复现输入使 Chen 等人的实证应用无法获得复现认证。",
        "en": "Proxy inversion, timing, selected productivity dynamics and rank conditions jointly support estimation. The first-stage object is the fitted control, not an observation residual containing transitory noise. Stationary firm masses solve an entry-flow balance with a substochastic incumbent transition. Aggregate output is in levels; the aggregate log TFP residual is a definition, not an exact aggregation theorem. The paired two-state benchmark illustrates mass accounting; the missing Top1000 replication inputs prevent certification of the Chen et al. empirical application."
      }
    ],
    [
      "q",
      {
        "zh": "为什么在这个框架里，资本系数 $\\beta_K$ 在第一阶段**无法**单独识别，而劳动系数 $\\beta_L$ 可以？",
        "en": "Why, in this framework, is the capital coefficient $\\beta_K$ **not** separately identified in the first stage while the labor coefficient $\\beta_L$ is?"
      },
      [
        [
          "因为资本比劳动更难测量",
          "Because capital is harder to measure than labor",
          false,
          "测量难度是另一个议题；这里的问题是识别结构——$\\beta_K$ 被并入了一个未知函数，不是因为资本测不准。",
          "Measurement difficulty is a separate issue; the problem here is identification structure — $\\beta_K$ is merged into an unknown function, not mis-measured."
        ],
        [
          "复合函数 $\\Phi(k,i)$ 吸收资本系数；劳动系数需要独立的条件变动与外生的暂时误差。仅在生产率之后选择劳动并不足够。",
          "The composite $\\Phi(k,i)$ absorbs the capital coefficient; labor requires independent conditional variation and an exogenous transitory error. Timing after productivity alone is insufficient.",
          true,
          "复合函数 $\\Phi(k,i)$ 吸收资本系数；劳动系数需要独立的条件变动与外生的暂时误差。仅在生产率之后选择劳动并不足够。",
          "The composite $\\Phi(k,i)$ absorbs the capital coefficient; labor requires independent conditional variation and an exogenous transitory error. Timing after productivity alone is insufficient."
        ],
        [
          "因为资本偏离了严格外生假设",
          "Because capital violates strict exogeneity",
          false,
          "恰恰相反：资本是**预定**的（在 $\\eta$ 实现前选定），这正是后面矩条件能成立的原因；问题在于它与 $\\phi$ 共入一个函数。",
          "On the contrary: capital is **predetermined** (chosen before $\\eta$ is realized), which is precisely what makes the later moment condition valid; the issue is that it enters the same function as $\\phi$."
        ],
        [
          "因为第一阶段样本只包含存活工厂",
          "Because the first stage uses only surviving plants",
          false,
          "存活选择确实会造成偏误，OP 用存活概率作控制函数处理它；但这不是 $\\beta_K$ 在第一阶段不可识别的**原因**。",
          "Survivor selection does cause bias and OP handles it with the survival-probability control function, but that is not the **reason** $\\beta_K$ is unidentified in the first stage."
        ]
      ]
    ]
  ]
};
