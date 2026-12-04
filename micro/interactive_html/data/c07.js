/* Bilingual chapter 07; preserved lesson and interaction identifiers. */
window.SE_P=window.SE_P||{};
window.SE_P["07"] = {
  "sub": {
    "zh": "1990 年的汽车表格里，每格写着“列产品涨价 1000 美元后，行产品的份额变化百分之几”。它像一份买家流动记录——却没有一行属于那个“在两辆车之间犹豫、最后只买一辆”的人。",
    "en": "The 1990 automobile tables report, cell by cell, the percentage change in the row car’s share after a USD 1,000 rise in the column car’s price. It looks like a record of buyer movements — yet no row belongs to the person who considered two cars and bought one."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "把 Mazda 323、Nissan Sentra、Ford Escort、Honda Accord、BMW 735i 的功率重量比、空调、油耗、尺寸与价格排进一张表；下一张把同样的车排成行与列，每个格子报告“列产品涨价 1000 美元后行产品份额的估计百分比变化”。这张矩阵看起来像买家流动的档案，但里面没有一行属于那个“考虑了两辆车、只买了一辆”的人。",
        "en": "Place horsepower per weight, air conditioning, fuel economy, size, and price for a Mazda 323, a Nissan Sentra, a Ford Escort, a Honda Accord, and a BMW 735i beside one another; the next table arranges the same cars down the rows and across the columns, each cell reporting the estimated percentage change in the row car’s share after a USD 1,000 rise in the column car’s price. The matrix looks like a record of buyer movements, but there is no row for the person who considered two cars and bought one of them."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "为什么这个缺失在改价时就要命：销量能告诉我们观测价格下有多少人买了 Mazda 323，却**不能**告诉我们其中有多少人会转向 Sentra（另一辆小车）、又有多少人干脆离开新车市场。需求模型负责补上这些缺失的流动；而它的替代模式随后进入加成、合并效应、税收与产品进入的计算。",
        "en": "Why the omission matters the moment a price changes: sales tell us how many buyers chose the Mazda 323 at the observed prices, but not how many of those buyers would move to the Sentra — another small car — or leave the new-car market. A demand model supplies those missing movements, and its substitution pattern then enters markups, merger effects, taxes, and product entry."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "两套说法可以复现同一组观测份额。同质 logit 下，人只通过独立的随机冲击彼此不同，失去的买家大致按**其余选项的份额**成比例流出；随机系数需求下，人对**可观测特征**的偏好也不同——在乎油耗或尺寸的买家会流向属性相近的产品。仅凭基线份额，无法在这两套说法之间做选择。",
        "en": "Two accounts can reproduce the same observed shares. Under homogeneous logit, people differ only through independent choice shocks, so lost buyers leave a product in proportions governed largely by the shares of the remaining options. Under random-coefficients demand, people also differ in their tastes for observed characteristics, so buyers who care about fuel economy or size can move toward products with similar attributes. Baseline shares alone do not choose between these accounts."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "市场记录里到底有什么",
        "en": "What the market record contains"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把市场记为 $m=1,\\dots,M$、产品记为 $j=1,\\dots,J_m$，外部选项编号 $0$。差异化产品数据集通常含数量 $q_{jm}$、价格 $p_{jm}$、可观测需求特征 $x_{jm}$、潜在成本移动者 $w_{jm}$ 与厂商标识 $f(j,m)$。给定声明的市场规模 $H_m$，内部份额为",
            "en": "Index markets by $m=1,\\dots,M$ and products by $j=1,\\dots,J_m$, with the outside option numbered $0$. A differentiated-products data set usually contains quantity $q_{jm}$, price $p_{jm}$, observed demand characteristics $x_{jm}$, potential cost shifters $w_{jm}$, and a firm identifier $f(j,m)$. Given a stated market size $H_m$, the inside share is"
          }
        ],
        [
          "eq",
          "s_{jm}^{obs}:=\\frac{q_{jm}}{H_m},\\qquad s_{0m}^{obs}:=1-\\sum_{j=1}^{J_m}s_{jm}^{obs}",
          "观测份额与外部份额",
          "Observed inside and outside shares"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**市场规模是测量过程的一部分**，不是中性记账。改变 $H_m$ 会改变外部份额、从份额反演出的平均效用，以及估计出的价格响应。“市场”的定义负担同样重：全国年度市场可能把买家从不在同一时间地点比较的产品混在一起；过窄的市场又会产出大量零份额。**这两个选择都无法在估计之后靠给输出换个标签来弥补。**",
            "en": "**Market size is part of the measurement process**, not neutral bookkeeping. Changing $H_m$ changes the outside share, the mean utility recovered from shares, and the estimated price response. The definition of a market carries the same burden: a national annual market may pool products buyers never compared at the same time or place, while a very narrow market yields many zero shares. Neither choice can be repaired after estimation by relabeling the output."
          }
        ],
        [
          "p",
          {
            "zh": "这条记录还留下了部分**未测的产品质量**。一个价格可以高，是因为产品制造成本高、因为买家看重某个未被记录的属性、或者因为厂商有市场势力。需求方程必须先容许一个未观测的产品特征，研究者才谈得上去问“价格对这个特征是否外生”。",
            "en": "The observed record also leaves product quality partly unmeasured. A price can be high because a product is costly to make, because buyers value an unrecorded feature, or because a firm has market power. The demand equation must allow an unobserved product characteristic before the researcher can ask whether price is exogenous with respect to it."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "个体效用与加总份额",
        "en": "Individual utility and aggregate shares"
      },
      "bl": [
        [
          "p",
          {
            "zh": "消费者 $i$ 从市场 $m$ 中产品 $j$ 得到的效用分解为三部分：平均效用 $\\delta_{jm}$、消费者特异的偏离 $\\mu_{ijm}(\\theta_2)$，以及特异的随机冲击 $\\varepsilon_{ijm}$。外部效用归一化为 $u_{i0m}=\\varepsilon_{i0m}$。平均效用方程把价格与可观测特征接到未观测质量 $\\xi_{jm}$ 上。",
            "en": "Consumer $i$’s utility from product $j$ in market $m$ splits into three parts: mean utility $\\delta_{jm}$, a consumer-specific deviation $\\mu_{ijm}(\\theta_2)$, and an idiosyncratic shock $\\varepsilon_{ijm}$. Outside utility is normalized to $u_{i0m}=\\varepsilon_{i0m}$. The mean-utility equation links price and observed characteristics to unobserved quality $\\xi_{jm}$."
          }
        ],
        [
          "eq",
          "u_{ijm}=\\delta_{jm}+\\mu_{ijm}(\\theta_2)+\\varepsilon_{ijm}",
          "效用三分：平均、个体偏离、随机冲击",
          "Utility in three parts: mean, individual deviation, shock"
        ],
        [
          "eq",
          "\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}",
          "平均效用：符号约定下 $\\alpha>0$ 是价格的边际负效用",
          "Mean utility; $\\alpha>0$ is the mean marginal disutility of price"
        ],
        [
          "p",
          {
            "zh": "常见的随机系数设定把个体偏离写成可观测特征与两类个体类型的交互：$\\nu_i$ 取自归一化分布（**均值为零、尺度归一**），$d_i$ 是可得的人口特征。$\\theta_2$ 收集 $\\Sigma$ 与 $\\Pi$ 的自由元素。**若价格进入 $x_{2,jm}$，消费者就在价格敏感度上也彼此不同**——这正是把“缺失的替代矩阵”做出来的机制。",
            "en": "A common random-coefficients specification writes the individual deviation as interactions between observed characteristics and two kinds of consumer type: $\\nu_i$ drawn from a normalized distribution (mean zero, scale normalized) and $d_i$ containing observed demographics. $\\theta_2$ collects the free elements of $\\Sigma$ and $\\Pi$. If price belongs to $x_{2,jm}$, consumers also differ in price sensitivity — the mechanism that builds the missing substitution matrix."
          }
        ],
        [
          "eq",
          "\\mu_{ijm}(\\theta_2)=x_{2,jm}^{\\top}\\Sigma\\nu_i+x_{2,jm}^{\\top}\\Pi d_i",
          "随机系数：特征与个体类型的交互",
          "Random coefficients: characteristics interacted with consumer type"
        ],
        [
          "co",
          "formal",
          {
            "zh": "**假设（选择冲击与消费者抽样）**：条件于 $(x_m,p_m,\\xi_m,\\nu_i,d_i)$，冲击 $\\{\\varepsilon_{ijm}\\}_{j=0}^{J_m}$ 独立、服从尺度归一为 1 的 I 型极值分布；分布 $F_{\\nu,d}$ 描述市场 $m$ 中可选择的消费者。在此假设下条件选择概率有闭合 logit 形式，而份额是它对消费者异质性的**积分**。",
            "en": "**Assumption (choice shocks and consumer sampling):** conditional on $(x_m,p_m,\\xi_m,\\nu_i,d_i)$, the shocks $\\{\\varepsilon_{ijm}\\}_{j=0}^{J_m}$ are independent Type I extreme value with scale normalized to one, and $F_{\\nu,d}$ describes the consumers who can choose in market $m$. Under this assumption the conditional choice probability is closed-form logit, and the share is its **integral** over consumer heterogeneity."
          }
        ],
        [
          "eq",
          "P_{ijm}(\\delta_m,\\theta_2)=\\frac{\\exp\\{\\delta_{jm}+\\mu_{ijm}(\\theta_2)\\}}{1+\\sum_{k=1}^{J_m}\\exp\\{\\delta_{km}+\\mu_{ikm}(\\theta_2)\\}}",
          "给定个体类型的条件选择概率",
          "Conditional choice probability for a given consumer type"
        ],
        [
          "eq",
          "s_{jm}(\\delta_m,\\theta_2)=\\int P_{ijm}(\\delta_m,\\theta_2)\\,dF_{\\nu,d}(\\nu,d)",
          "加总份额＝个体概率对异质性的积分",
          "Aggregate share: the individual probability integrated over heterogeneity"
        ],
        [
          "co",
          "intuition",
          {
            "zh": "**积分正是个体异质性抵达加总数据的地方。** 没有微观选择数据时，研究者只观测到上式的左边，看不到积分里面的那些概率。因此**不同的口味分布可以拟合同一组份额，却在一次涨价上给出不同答案**——这就是本章全部张力的来源。",
            "en": "**The integral is where individual heterogeneity reaches aggregate data.** With no micro choice data the researcher observes only the left-hand side, not the probabilities inside the integral. Different taste distributions can therefore fit the same shares and still disagree about a price change — the source of the whole chapter’s tension."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "先反演平均效用，再谈需求参数",
        "en": "Mean utility is recovered before demand parameters"
      },
      "bl": [
        [
          "p",
          {
            "zh": "固定一个候选的 $\\theta_2$。此时观测份额**定义**了那个能让模型复现它们的平均效用向量。逐市场构造映射 $\\mathcal T_{jm}$，其在不动点处后两项产品对产品相互抵消，于是模型份额等于观测份额。",
            "en": "Fix a candidate value of $\\theta_2$. The observed shares then **define** the mean utility vector that makes the model reproduce them. Per market, build the mapping $\\mathcal T_{jm}$; at a fixed point its last two terms cancel product by product, so the model shares equal the observed shares."
          }
        ],
        [
          "eq",
          "\\mathcal T_{jm}(\\delta_m;\\theta_2):=\\delta_{jm}+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)",
          "Berry 压缩映射",
          "The Berry contraction mapping"
        ],
        [
          "deriv",
          [
            [
              "\\delta_m^{(r+1)}=\\mathcal T_m(\\delta_m^{(r)};\\theta_2)",
              "从 $\\delta_m^{(0)}$ 出发迭代，直到对数份额残差低于声明的容差。",
              "Iterate from $\\delta_m^{(0)}$ until the log-share residual falls below the declared tolerance."
            ],
            [
              "s_{jm}(\\delta_m^{*},\\theta_2)=s_{jm}^{obs}\\quad\\text{对每个 }j",
              "命题（不动点与份额拟合）：在份额严格为正时，$\\delta_m^{*}$ 是不动点**当且仅当**模型份额等于观测份额。",
              "Proposition (fixed point and share fit): with strictly positive shares, $\\delta_m^{*}$ is a fixed point **if and only if** the model shares equal the observed shares."
            ],
            [
              "\\log s_{jm}^{obs}=\\log s_{jm}(\\delta_m^{*},\\theta_2)",
              "证明即两边减去 $\\delta_{jm}^{*}$：严格正性允许取指数。",
              "Proof: subtract $\\delta_{jm}^{*}$; strict positivity permits exponentiation."
            ]
          ]
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**这是一个实现恒等式，不是 $\\theta_2$ 的识别结果。** 对每一个候选异质性参数，反演都会找到**另一个** $\\delta(\\theta_2)$ 去匹配同一组份额。区分这些候选，必须依靠反演之外的变异与限制。另外，**观测份额为零会打断对数**：把零替换成任意正数会改变估计目标，除非该替换来自一个明确写下的测量模型——合并产品、改变市场窗口、或对删失销量建模都是可能回应，但每一种都改变了观测规则，必须被记录下来。",
            "en": "**This is an implementation identity, not an identification result for $\\theta_2$.** For every candidate heterogeneity parameter the inversion searches for a **different** $\\delta(\\theta_2)$ matching the same shares. Variation and restrictions outside the inversion must distinguish those candidates. Also, **a zero observed share interrupts the logarithm**: replacing a zero by an arbitrary positive number changes the estimand unless that replacement follows from a stated measurement model. Pooling products, changing the market window, or modeling censored sales are possible responses, but each changes the observation rule and must be recorded."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "为什么价格不能当普通回归元",
        "en": "Why price cannot enter as an ordinary regressor"
      },
      "bl": [
        [
          "p",
          {
            "zh": "反演之后，把平均效用跨产品跨市场堆叠，得到隐含的需求冲击 $\\xi_{jm}(\\theta)$。关键在于：**厂商在定价时观察得到产品质量**。若 $\\xi_{jm}$ 抬高需求，厂商可能为该产品定更高的价——于是 $p_{jm}$ 与需求方程里的需求冲击相关。在这种相关下，把反演出的平均效用对价格与特征做普通回归**不能**恢复价格系数。",
            "en": "After inversion, stack mean utility across products and markets to get the implied demand shock $\\xi_{jm}(\\theta)$. The key point: **firms observe product quality when they set prices.** If $\\xi_{jm}$ raises demand, a firm may set a higher price for that product, so $p_{jm}$ is correlated with the demand shock. Under that correlation an ordinary regression of inverted mean utility on price and characteristics does **not** recover the price coefficient."
          }
        ],
        [
          "eq",
          "\\xi_{jm}(\\theta)=\\delta_{jm}(\\theta_2)-x_{1,jm}^{\\top}\\beta+\\alpha p_{jm}",
          "隐含需求冲击",
          "The implied demand shock"
        ],
        [
          "eq",
          "g(\\theta_0):=\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0",
          "工具变量总体矩：外生性 + 相关性 + 秩条件",
          "Population IV moment: exogeneity + relevance + rank"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**工具变量列表长，并不等于数据识别了价格响应。** 这个矩要识别所声明的需求参数，需要三件事同时成立：足够的**相关**变异、所选设定的**秩条件**、以及工具对 $\\xi_{jm}$ 的**外生性**。研究者常用同厂与对手厂产品特征的计数或加总作为工具：其相关性可以来自产品集合如何改变竞争性定价，而**其排除性需要一个关于遗漏质量与厂商产品决策的单独论证**。成本移动者可以通过供给移动价格，但它们同样需要条件于已含特征被排除在需求效用之外。",
            "en": "**A long instrument list does not mean the data identified a price response.** The moment identifies the stated demand parameters only if three things hold together: enough **relevant** variation, a **rank** condition for the chosen specification, and instrument **exogeneity** with respect to $\\xi_{jm}$. Researchers often use counts or sums of characteristics for products made by the same firm and by rivals: relevance can come from how the product set shifts competitive pricing, while **exclusion requires a separate argument about omitted quality and firms’ product decisions.** Cost shifters can move price through supply, but they too must be excluded from demand utility conditional on the included characteristics."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "把线性需求参数“剖”出来",
        "en": "Profiling the linear demand parameters"
      },
      "bl": [
        [
          "p",
          {
            "zh": "每个候选 $\\theta_2$ 的份额反演给出 $\\delta(\\theta_2)$。给定工具 $Z$ 与正定权重 $W$，剖出的线性估计只有在 $X_1^{\\top}ZWZ^{\\top}X_1$ 非奇异时才有下述闭式解。该秩条件必须与份额反演收敛分开检查。",
            "en": "For each candidate $\\theta_2$, share inversion supplies $\\delta(\\theta_2)$. Given instruments $Z$ and positive-definite weights $W$, the profiled linear estimate has the displayed closed form only if $X_1^{\\top}ZWZ^{\\top}X_1$ is nonsingular. This rank condition must be checked separately from convergence of share inversion."
          }
        ],
        [
          "eq",
          "\\delta(\\theta_2)=X_1\\theta_1+\\xi(\\theta_2)",
          "把反演结果拆成线性部分与残差",
          "Split the inverted mean utility into linear part and residual"
        ],
        [
          "eq",
          "\\widehat\\theta_1(\\theta_2)=\\left(X_1^{\\top}ZWZ^{\\top}X_1\\right)^{-1}X_1^{\\top}ZWZ^{\\top}\\delta(\\theta_2)",
          "剖出的线性 GMM 估计",
          "Profiled linear GMM estimate"
        ],
        [
          "eq",
          "\\bar g_N(\\theta_2):=\\frac{1}{N}Z^{\\top}\\left[\\delta(\\theta_2)-X_1\\widehat\\theta_1(\\theta_2)\\right],\\qquad Q_N(\\theta_2):=\\bar g_N(\\theta_2)^{\\top}W\\bar g_N(\\theta_2)",
          "样本矩与 GMM 准则；外层最小化 $Q_N$",
          "Sample moments and GMM criterion; the outer step minimizes $Q_N$"
        ],
        [
          "co",
          "why",
          {
            "zh": "两步 GMM 先用预备权重、在预备估计处估计矩的协方差，再用其逆重新估计。**若同一市场内的产品共享冲击，协方差估计必须保留市场层面的相关性。** 换权重矩阵可以改变精度，并且在误设下改变**伪真参数**——它**不能**凭空补出工具里没有的变异。",
            "en": "A two-step GMM procedure first uses a preliminary weight matrix, estimates the covariance of the moments at the preliminary estimate, then reestimates with its inverse. If products in the same market share shocks, the covariance estimate must preserve market-level dependence. Changing the weight matrix can change precision and, under misspecification, the pseudo-true parameter — it **cannot** supply variation absent from the instruments."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "三层嵌套的计算",
        "en": "The computation has three nested layers"
      },
      "bl": [
        [
          "ol",
          [
            {
              "zh": "**积分层**：加总份额的积分用 $R$ 个消费者抽样近似。",
              "en": "**Integration:** approximate the share integral with $R$ consumer draws."
            },
            {
              "zh": "**反演层**：用 Berry 压缩在候选 $\\theta_2$ 处解出平均效用。",
              "en": "**Inversion:** solve for mean utility at the candidate $\\theta_2$ via the Berry contraction."
            },
            {
              "zh": "**外层**：优化器改变 $\\theta_2$，最小化 $Q_N$。",
              "en": "**Outer:** an optimizer changes $\\theta_2$ to minimize $Q_N$."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "**抽样必须在各次目标函数求值之间保持固定。** 否则优化器看到的准则会因为新一茬模拟噪声而改变，梯度就不再有意义。此外要用稳定的 log-sum-exp 防止效用差距大时溢出。实现记录应保留：随机种子、抽样数、积分规则、压缩容差、份额残差、目标值、起点、梯度范数与终止信息。",
            "en": "**The draws should remain fixed across objective evaluations.** Otherwise the optimizer sees a criterion that changes because of fresh simulation noise, and gradients become meaningless. Stable log-sum-exp calculations prevent overflow when utilities differ sharply. The implementation record should retain the random seed, number of draws, integration rule, contraction tolerance, share residual, objective value, starting point, gradient norm, and termination message."
          }
        ],
        [
          "eq",
          "\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=-\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}",
          "隐函数微分：反演平均效用对 $\\theta_2$ 的导数",
          "Implicit differentiation for the inverted mean utility"
        ],
        [
          "co",
          "extra",
          {
            "zh": "上式来自份额方程 $s_m(\\delta_m(\\theta_2),\\theta_2)=s_m^{obs}$ 在份额 Jacobian 非奇异时的隐函数微分。有限差分可以**检验**这个导数，但**步长与份额求解容差此时都进入了检验本身**——所以它是一次一致性检查，不是独立证据。",
            "en": "This follows from implicit differentiation of the share equation $s_m(\\delta_m(\\theta_2),\\theta_2)=s_m^{obs}$ when the share Jacobian is nonsingular. Finite differences can **check** this derivative, but the step size and the share-solver tolerance then enter the check itself — so it is a consistency check, not independent evidence."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "需求导数揭示缺失的流动",
        "en": "Demand derivatives reveal the missing movements"
      },
      "bl": [
        [
          "p",
          {
            "zh": "设消费者 $i$ 对产品 $k$ 的价格系数为 $\\alpha_{ik}>0$。对 $j\\neq k$，个体 logit 概率的交叉导数与自身导数如下。**把它对消费者积分就得到市场份额导数**；随机系数之所以要紧，是因为积分里含有**同一个消费者**的两个概率之积。",
            "en": "Suppose consumer $i$’s price coefficient for product $k$ is $\\alpha_{ik}>0$. For $j\\neq k$ the individual logit cross and own derivatives are as below. Integrating over consumers produces the market-share derivatives; random coefficients matter because the integrals contain products of probabilities **for the same consumer**."
          }
        ],
        [
          "eq",
          "\\frac{\\partial P_{ijm}}{\\partial p_{km}}=\\alpha_{ik}P_{ijm}P_{ikm},\\qquad \\frac{\\partial P_{ikm}}{\\partial p_{km}}=-\\alpha_{ik}P_{ikm}(1-P_{ikm})",
          "$j\\neq k$ 的交叉导数与自身导数",
          "Cross ($j\\neq k$) and own derivatives"
        ],
        [
          "p",
          {
            "zh": "**两个产品可以有相同的加总份额，却吸引口味分布的不同部位。** 这正是同质 logit 做不到的事：在那里替代比例只由剩余选项的份额决定，与两个产品“像不像”无关。",
            "en": "**Two products can have equal aggregate shares while appealing to different parts of the taste distribution.** This is precisely what homogeneous logit cannot do: there the reallocation proportions are governed only by the shares of the remaining options, regardless of how similar the two products are."
          }
        ],
        [
          "eq",
          "\\epsilon_{jk,m}:=\\frac{\\partial s_{jm}}{\\partial p_{km}}\\frac{p_{km}}{s_{jm}}",
          "份额弹性：份额百分比变化 / 价格百分比变化",
          "Share elasticity: percent change in share per percent change in price"
        ],
        [
          "eq",
          "D_{k\\to j}:=-\\frac{\\frac{\\partial s_{jm}}{\\partial p_{km}}}{\\frac{\\partial s_{km}}{\\partial p_{km}}}",
          "局部转移比：分母在需求向下倾斜时为负，故正的交叉响应给出正的转移",
          "Local diversion ratio: the denominator is negative under downward-sloping demand, so positive cross responses give positive diversion"
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**转移比是局部量**：它依赖于基线价格向量与所维护的需求模型，不是产品对之间的固有常数。把它当成“结构性事实”去跨市场套用，是这份汽车表格最容易被误读的地方。",
            "en": "**Diversion is local to the baseline price vector and the maintained demand model.** It is not an intrinsic constant for a pair of products. Treating it as a structural fact to be carried across markets is the most common misreading of that automobile table."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "一个可复现的模拟实验室",
        "en": "A worked simulated laboratory"
      },
      "bl": [
        [
          "p",
          {
            "zh": "仓库构造一个含三个内部产品的市场：特征 $x=(0,1,1.25)$，目标内部份额 $(0.25,0.25,0.20)$，外部份额 $0.30$。一个模型把随机系数标准差设为零，另一个设为 $1.5$。每个模型都**各自反演**出一个能复现同一组目标份额的平均效用向量。然后实验把产品 2 的平均效用下调 $0.6$。",
            "en": "The repository constructs a market with three inside products: characteristics $x=(0,1,1.25)$, target inside shares $(0.25,0.25,0.20)$, and an outside share of $0.30$. One model sets the random-coefficient standard deviation to zero, the other to $1.5$. Each model **separately inverts** to a different mean utility vector reproducing the same targets. The experiment then lowers Product 2’s mean utility by $0.6$."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**这是一次效用干预，不是估计出的价格变化**：实验室没有给这个位移接上价格系数或货币单位。同质模型预测产品 2 损失 **9.54** 个百分点，外部选项得 3.81、产品 1 得 3.18、产品 3 得 2.54；随机系数模型（$\\sigma=1.5$，$R=8000$ 个确定性中点正态分位）预测产品 2 损失 **8.91** 个百分点，外部选项得 2.81、产品 1 得 2.34、产品 3 得 **3.75**。",
            "en": "**This is a utility intervention, not an estimated price change**: the laboratory attaches no price coefficient or money unit to the shift. The homogeneous model predicts Product 2 loses **9.54** percentage points, with the outside option gaining 3.81, Product 1 gaining 3.18, and Product 3 gaining 2.54. The random-coefficients model ($\\sigma=1.5$, $R=8000$ deterministic midpoint normal quantiles) predicts a loss of **8.91** points, with gains of 2.81 for the outside option, 2.34 for Product 1, and **3.75** for Product 3."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（教材与本站均已按改正版呈现）。** 教材与本站原先都写：随机系数模型下产品 3 获得 **3.77** 个百分点。按本章声明的设定（`code/ch10/blp.py`，$R=8{,}000$ 个确定性中点正态分位，$\\sigma=1.5$，产品 2 平均效用下调 $0.6$）复算，产品 3 的份额变化为 $+0.037519$，即 **3.75** 个百分点（`results/shared/blp_diversion.csv` 同此值）；3.77 与任何舍入约定都不相容。其余各项（外部 $+2.81$、产品 1 $+2.34$、产品 2 $-8.91$）不变。练习 7.13 与 7.15 中的对应数字及加总式已一并改正。",
            "en": "**Erratum (source and site now follow the corrected value).** The textbook and this site both wrote that Product 3 gains **3.77** percentage points under the random-coefficients model. Re-running the chapter’s declared specification (`code/ch10/blp.py`, $R=8{,}000$ deterministic midpoint normal quantiles, $\\sigma=1.5$, Product 2 mean utility lowered by $0.6$) gives a Product 3 share change of $+0.037519$, i.e. **3.75** percentage points (the same value is in `results/shared/blp_diversion.csv`); 3.77 is incompatible with any rounding convention. The other entries (outside $+2.81$, Product 1 $+2.34$, Product 2 $-8.91$) are unchanged. The matching numbers and the adding-up sum in exercises 7.13 and 7.15 have been corrected as well."
          }
        ],
        [
          "p",
          {
            "zh": "**两个模型都把每一组基线份额拟合到数值精度，却在“失去的份额去了哪里”上给出不同答案。** 随机系数模型里更多份额流向产品 3，因为两者在模拟特征空间里更接近。这一分歧正是合并或产品进入计算会**继承**的对象。",
            "en": "**Both models fit every baseline share to numerical precision, yet they disagree about where the lost Product 2 share goes.** In the random-coefficients model more of it moves to Product 3 because the two products are close in the simulated characteristic space. That disagreement is the object a merger or product-entry calculation would **inherit**."
          }
        ],
        [
          "vis",
          "blpDiversion",
          {
            "zh": "模拟实验室：同一组基线份额，两种替代模式",
            "en": "Simulated laboratory: one set of baseline shares, two substitution patterns"
          },
          {
            "note": {
              "zh": "拖动 $\\sigma$ 并触发产品 2 的效用位移，比较同质 logit（$\\sigma=0$）与随机系数模型把失去的份额分配到哪里。所有数字由本章声明的模拟设定生成，均为 **SIMULATED DATA**，不是对任何观测市场的估计。",
              "en": "Move $\\sigma$ and trigger the Product 2 utility shift to compare where homogeneous logit ($\\sigma=0$) and random coefficients send the lost share. Every number is generated by this chapter’s declared simulation and is **SIMULATED DATA**, not an estimate for any observed market."
            }
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（计算与可复现性）**：用 500、2,000 与 32,000 个固定抽样重复上述模拟实验室。把收缩残差与数值积分造成的变化分开报告。",
            "en": "**Exercise (computation and reproducibility):** repeat the simulated lab with 500, 2,000, and 32,000 fixed draws. Report the contraction residual separately from variation caused by numerical integration."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "仓库测试 `tests/python/test_ch10_blp.py` 在模拟输入下检查概率加总、反演、解析需求导数、加成恢复与所有权变动后的均衡重定价。**在这个练习里，模拟器自己提供了数据生成过程（DGP）**——所以它验证的是实现，而不是该设定在观测数据上的有效性。",
            "en": "The repository tests check probability adding-up, inversion, analytic demand derivatives, markup recovery, and equilibrium repricing under simulated inputs. **For these checks the simulator supplies the data-generating process (DGP)** — so they validate the implementation, not the empirical validity of the specification in observed data."
          }
        ]
      ]
    },
    {
      "id": "observed-cars",
      "t": {
        "en": "An observed automobile demand investigation",
        "zh": "观测汽车数据的需求估计"
      },
      "bl": [
        [
          "p",
          {
            "en": "The retained PyBLP 1.2.0 release has 2,217 product-year records in twenty annual markets, 1971–1990. All rows are retained. Documentation traces the prepared research records to an extraction of the BLP 1999 GAUSS code; these are not original household purchase data. The raw file, source documentation, hashes and license text are retained.",
            "zh": "保留的 PyBLP 1.2.0 文件有 2,217 条产品年度记录，覆盖 1971–1990 年的 20 个年度市场，未删除任何行。文档将其追溯至 BLP 1999 GAUSS 代码的数据提取；这是处理后的研究记录，并非原始家庭购买数据。原文件、来源文档、哈希及许可文本均已保存。"
          }
        ],
        [
          "p",
          {
            "en": "The reduced demand model estimates six linear coefficients and one normal random coefficient on horsepower per weight. A common price coefficient replaces richer price heterogeneity. Thirteen instruments combine five included exogenous regressors with eight supplied own-firm/rival characteristic instruments, independently rebuilt by the tests. The full original joint demand-and-supply model is not estimated.",
            "zh": "简化需求模型估计 6 个线性系数和功率重量比上的 1 个正态随机系数，价格系数共同。13 个工具变量包括 5 个外生解释变量及 8 个本企业/竞争企业属性工具，测试独立重建了这些列。本例未估计原论文完整的需求与供给联合模型。"
          }
        ],
        [
          "p",
          {
            "en": "Two-step GMM uses 192 fixed normal quadrature nodes and a log-share residual tolerance of 10^{-11}; a 384-node check assesses integration error. The second-step weight is the inverse first-step annual-market moment covariance. The full seven-parameter sandwich allows within-market dependence and treats the twenty years as independent; no small-cluster correction is applied.",
            "zh": "两步 GMM 使用 192 个固定正态求积节点，要求对数份额残差小于 10^{-11}，另用 384 个节点检查积分误差。第二步权重来自第一步年度市场矩协方差的逆。7 参数 sandwich 允许市场内部相关，把 20 个年度视为独立，未做少簇修正。"
          }
        ],
        [
          "table",
          {
            "head": [
              {
                "en": "Parameter",
                "zh": "参数"
              },
              {
                "en": "Estimate",
                "zh": "估计值"
              },
              {
                "en": "Cluster SE",
                "zh": "簇标准误"
              }
            ],
            "rows": [
              [
                "Constant",
                "-7.9816",
                "0.3361"
              ],
              [
                "Price",
                "-0.1802",
                "0.0178"
              ],
              [
                "Horsepower/weight",
                "-11.6876",
                "1.8894"
              ],
              [
                "Air conditioning",
                "0.9331",
                "0.2006"
              ],
              [
                "Miles/dollar",
                "0.2781",
                "0.0441"
              ],
              [
                "Space",
                "2.7535",
                "0.1638"
              ],
              [
                "Random-slope SD",
                "8.4360",
                "1.0696"
              ]
            ]
          }
        ],
        [
          "p",
          {
            "en": "The second-step objective is 0.0076251. The interior heterogeneity estimate lies in the declared [0,12] search interval. With thirteen moments and seven parameters, NQ=16.9048 exceeds the usual 5% chi-square reference with six degrees of freedom. This approximate small-cluster diagnostic and a moment-covariance condition number near $2.1\\times 10^5$ warrant instrument and specification sensitivity checks. Share fit alone does not validate demand.",
            "zh": "第二步目标值为 0.0076251；异质性估计在声明的 [0,12] 区间内部。13 个矩、7 个参数给 NQ=16.9048，超过自由度 6 的常规 5% 卡方参考值。少簇下该诊断仅为近似；矩协方差条件数约 $2.1\\times 10^5$，也要求工具和设定敏感性检查。份额拟合本身不能验证需求模型。"
          }
        ],
        [
          "p",
          {
            "en": "The fitted median own-price elasticity is -1.5660. Raising all inside prices by 10% while holding recovered quality and measured characteristics fixed lowers mean annual inside share from 0.107885 to 0.100451. This conditional demand calculation does not solve a supply equilibrium or estimate cost, welfare or tax incidence.",
            "zh": "拟合的自价格弹性中位数为 -1.5660。固定恢复出的质量与观测属性，把所有内部产品价格提高 10%，年度内部总份额均值从 0.107885 降至 0.100451。这个条件需求计算未求供给均衡，也未估计成本、福利或税收归宿。"
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "所有权闭合定价问题",
        "en": "Ownership closes the pricing problem"
      },
      "bl": [
        [
          "p",
          {
            "zh": "需求导数只有在**施加一个供给模型之后**才变成边际成本信息。设厂商 $f$ 拥有产品集 $\\mathcal J_{fm}$，在静态完全信息 Bertrand–Nash 均衡中定价，每单位边际成本 $c_{jm}$ 不变，则其可变利润为价格与份额的加权和。对内部解，产品 $j$ 的一阶条件把自身份额与**同一厂商内其他产品**的导数联系起来。",
            "en": "Demand derivatives become marginal-cost information only after a supply model is imposed. Suppose firm $f$ owns product set $\\mathcal J_{fm}$, chooses prices in a static complete-information Bertrand–Nash equilibrium, and has constant marginal cost $c_{jm}$ per unit. Its variable profit is a weighted sum of prices and shares; for an interior solution the first-order condition for product $j$ links its own share to derivatives of the **other products the same firm owns**."
          }
        ],
        [
          "eq",
          "\\pi_{fm}(p_m)=H_m\\sum_{j\\in\\mathcal J_{fm}}(p_{jm}-c_{jm})s_{jm}(p_m)",
          "厂商可变利润",
          "Firm variable profit"
        ],
        [
          "eq",
          "s_{jm}(p_m)+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}(p_m)}{\\partial p_{jm}}=0",
          "多产品 Bertrand 一阶条件",
          "Multiproduct Bertrand first-order condition"
        ],
        [
          "eq",
          "\\Omega_{jk,m}(p_m):=-\\ind{f(j,m)=f(k,m)}\\frac{\\partial s_{km}(p_m)}{\\partial p_{jm}}",
          "所有权调整后的导数矩阵",
          "The ownership-adjusted derivative matrix"
        ],
        [
          "eq",
          "p_m-c_m=\\Omega_m(p_m)^{-1}s_m(p_m),\\qquad c_m=p_m-\\Omega_m(p_m)^{-1}s_m(p_m)",
          "$\\Omega_m$ 非奇异时的加成与隐含边际成本",
          "Markup and implied marginal cost when $\\Omega_m$ is nonsingular"
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**没有定价行为假设，上式就不度量成本。** 合谋、动态定价、产能约束、零售合约、非边际成本不变，都能在**不改变观测价格与份额**的同时改变供给方程。所以隐含成本应当与成本移动者、工程信息或制度证据对照——如果这些记录存在的话。",
            "en": "**Without the pricing-conduct assumption, the equation does not measure cost.** Collusion, dynamic pricing, capacity constraints, retail contracts, and nonconstant marginal cost can all change the supply equation while **leaving observed prices and shares unchanged**. The implied costs should therefore be assessed against cost shifters, engineering information, or institutional evidence when those records exist."
          }
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "合并改变的是整个均衡方程组",
        "en": "A merger changes the equilibrium system"
      },
      "bl": [
        [
          "p",
          {
            "zh": "考虑一次只改变产品所有权、而需求参数、产品特征、边际成本与产品集合都不变的合并。反事实价格满足一个**含自身的不动点**：右边也含 $p_m^{cf}$。",
            "en": "Consider a merger that changes product ownership but leaves demand parameters, product characteristics, marginal costs, and the product set fixed. Counterfactual prices satisfy a **self-referential fixed point**: the right-hand side also contains $p_m^{cf}$."
          }
        ],
        [
          "eq",
          "p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})",
          "合并反事实：需求系统与一阶条件必须联立求解",
          "Merger counterfactual: demand and first-order conditions must be solved together"
        ],
        [
          "co",
          "warn",
          {
            "zh": "三产品模拟在合并后使产品 1 与 2 共同所有，并得到两者价格上升。最终一阶残差验证的是驻点价格候选。将其称为 Bertrand–Nash 均衡，还需检查任何厂商改变全部自有产品价格向量均不能获利。该符号条件于模拟需求、成本、所有权与行为。长期进入、成本变化或产品重定位需要更多原始对象及重新求解。",
            "en": "The three-product simulation jointly owns Products 1 and 2 after the merger and finds higher prices for those products. Its final first-order residual verifies a stationary price candidate. Calling it a Bertrand–Nash equilibrium additionally requires checking that no firm can profitably change its whole owned price vector. The sign is conditional on simulated demand, costs, ownership, and conduct. Longer-run entry, cost changes, or repositioning require further primitives and a new solution."
          }
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "汽车结论会在哪里失效",
        "en": "Where the automobile conclusion can fail"
      },
      "bl": [
        [
          "p",
          {
            "zh": "回到 1990 年的产品表格。**一个随机系数模型可以拟合它的份额，却仍给出不可靠的政策答案**——而相关的失效取决于提议的用途。",
            "en": "Return to the 1990 product table. **A random-coefficients model can fit its shares and still give unreliable policy answers** — and the relevant failure depends on the proposed use."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**短期价格变化**：弱价格工具、错误的市场规模、与价格和替代都相关的遗漏特征、以及一个能拟合份额却错过交叉价格行为的口味分布。",
              "en": "**A short-run price change:** weak price instruments, an incorrect market size, omitted characteristics correlated with both price and substitution, and a taste distribution that fits shares but misses cross-price behavior."
            },
            {
              "zh": "**合并**：所有权映射与定价行为也进入结论。",
              "en": "**A merger:** the ownership map and pricing conduct also enter."
            },
            {
              "zh": "**油耗规则**：产品重新设计与进入可能落在“固定产品”这一政策类之外。",
              "en": "**A fuel-economy rule:** product redesign and entry may fall outside the fixed-product policy class."
            }
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "微观选择数据、二次选择调查、区域变异、或对过去价格变化的反应，可以**评估加总份额无法检验的替代含义**。供给侧矩可以补充信息，但一个被误设的行为或成本方程随后可能把需求估计带偏。研究者应当报告：当有争议的限制被改动、模型被**重新估计**时，政策目标如何变化。",
            "en": "Micro choice data, second-choice surveys, regional variation, or responses to past price changes can **assess substitution implications aggregate shares alone cannot test.** Supply-side moments can add information, but a misspecified conduct or cost equation can then move the demand estimate. The researcher should report how the policy target changes when the disputed restriction changes and the model is **reestimated**."
          }
        ]
      ]
    },
    {
      "id": "s12",
      "t": {
        "zh": "附带的代码包",
        "en": "The accompanying code package"
      },
      "bl": [
        [
          "p",
          {
            "zh": "`code/ch07/` 的两个补充模块用人工输入展示相关机制。`blp_replication.py` 实现随机价格与行李箱容积斜率、嵌套 logit 份额、份额反演及剖出 GMM 判据；此处没有原始企业层面输入。`ale_chilet_compliance.py` 是受 Alé-Chilet、Chen、Li 与 Reynaert 启发的人工非合作罚款溢出博弈（2025 年在线发表；2026 年《Review of Economic Studies》93(1)）。它枚举纳什剖面并声明选择规则，并未复现原文的合谋提案、参与约束、实证估计或福利数值。高违规纳什结果不是合谋协议的证据。",
            "en": "Two supplemental modules in `code/ch07/` illustrate related mechanisms on artificial inputs. `blp_replication.py` implements simulated random-price and trunk-volume slopes, nested-logit shares, share inversion, and a profiled GMM criterion; the original firm-level inputs are unavailable here. `ale_chilet_compliance.py` is a synthetic noncooperative penalty-spillover game inspired by Alé-Chilet, Chen, Li, and Reynaert (online 2025; Review of Economic Studies 93(1), 2026). It enumerates Nash profiles and states a selection rule. It does not reproduce their collusive proposal, participation constraints, empirical estimates, or welfare numbers. A high-violation Nash outcome is not evidence of a collusive agreement."
          }
        ]
      ]
    },
    {
      "id": "s13",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**解读**",
            "en": "**Interpretation**"
          }
        ],
        [
          "q",
          {
            "zh": "**7.1（解读）** 一个市场中有两个内部产品且份额相等。解释为什么在随机系数模型中，相等的份额**不蕴含**它们之间相等的转移。",
            "en": "**7.1 (Interpretation)** A market contains two inside products with equal shares. Explain why equal shares do not imply equal diversion between them in a random-coefficients model."
          },
          [
            [
              "份额反演只把**平均效用**钉住：对给定 $\\theta_2$，$\\delta(\\theta_2)$ 被要求复现观测份额，因此相等的份额说明两个产品的 $\\delta$ 被调成使加总概率相等，而不是说明它们吸引同一批消费者。转移比 $D_{k\\to j}=-\\frac{\\frac{\\partial s_{jm}}{\\partial p_{km}}}{\\frac{\\partial s_{km}}{\\partial p_{km}}}$ 中的交叉导数等于 $\\int\\alpha_{ik}P_{ijm}P_{ikm}\\,dF$——**同一个消费者**的两个概率之积对口味分布的积分。若两个产品在可观测特征空间中的位置不同，$P_{ijm}$ 与 $P_{ikm}$ 在不同消费者类型上此消彼长，积分结果就不同。只有同质 logit（$\\Sigma=0$）才退化为按剩余选项份额成比例的替代，因此“等份额蕴含等转移”在那里是函数形式的巧合，不是一般事实。",
              "Share inversion pins down **mean utility only**: for a given $\\theta_2$, $\\delta(\\theta_2)$ is required to reproduce the observed shares, so equal shares mean the two $\\delta$ values were chosen to equalize aggregate probabilities, not that the products attract the same consumers. The diversion ratio $D_{k\\to j}=-\\frac{\\frac{\\partial s_{jm}}{\\partial p_{km}}}{\\frac{\\partial s_{km}}{\\partial p_{km}}}$ contains the cross derivative, which equals $\\int\\alpha_{ik}P_{ijm}P_{ikm}\\,dF$ — an integral of the product of **the same consumer’s** two probabilities over the taste distribution. If the two products sit at different locations in characteristic space, $P_{ijm}$ and $P_{ikm}$ trade off across consumer types, so the integral differs. Only homogeneous logit ($\\Sigma=0$) collapses to substitution proportional to the remaining options’ shares; there the implication is a coincidence of the functional form, not a general fact.",
              true,
              "关键在于份额只钉住 $\\delta$，而替代取决于 $\\mu_{ijm}$ 的分布与特征位置。两个等份额产品可以处在特征空间的不同位置，吸引不同消费者；同质 logit 的“按剩余份额成比例”是特例。",
              "The point is that shares pin down $\\delta$ alone, while substitution depends on the distribution of $\\mu_{ijm}$ and on characteristic location. Two equal-share products can sit at different locations and draw different consumers; homogeneous logit’s “proportional to remaining shares” is a special case."
            ],
            [
              "因为相等的份额要求两个产品的平均效用相同，而平均效用决定转移。",
              "Because equal shares require identical mean utilities, and mean utility governs diversion.",
              false,
              "份额相等要求**加总概率**相等，并不要求两个产品的 $\\delta$ 相同：只要特征口味分布不同，不同的 $\\delta$ 也能产生相同份额。而且即便 $\\delta$ 相同，只要 $\\mu_{ijm}$ 的分布存在，交叉导数的积分仍可不同。",
              "Equal shares require equal **aggregate probabilities**, not identical $\\delta$ values: with heterogeneous tastes for characteristics, different $\\delta$ can produce the same shares. And even with identical $\\delta$, the integral of the cross derivative can differ whenever the distribution of $\\mu_{ijm}$ is nondegenerate."
            ],
            [
              "因为外部选项的处理不同，外部份额在多数市场不可观测。",
              "Because the outside option is treated differently and its share is unobservable in most markets.",
              false,
              "外部份额由 $s_0=1-\\sum_j s_j$ 定义，它随市场规模 $H_m$ 变化；这是测量问题，与“等份额是否蕴含等转移”无关。",
              "The outside share is defined by $s_0=1-\\sum_j s_j$ and moves with market size $H_m$; that is a measurement issue, unrelated to whether equal shares imply equal diversion."
            ],
            [
              "因为两个产品的价格不同，价格进入 $\\mu_{ijm}$ 的方式使转移不同。",
              "Because the two products have different prices, and the way price enters $\\mu_{ijm}$ makes diversion differ.",
              false,
              "价格确实可能进入 $\\mu_{ijm}$（若价格在 $x_{2,jm}$ 中），但等份额产品完全可能价格不同而份额相同；更根本的原因是转移取决于口味分布与特征位置的组合，而不是价格水平本身。",
              "Price can enter $\\mu_{ijm}$ (if price belongs to $x_{2,jm}$), but equal-share products may well have different prices; the deeper reason is that diversion depends on the taste distribution combined with characteristic location, not on the price level itself."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.2（解读）** 区分市场规模与外部选项各自的作用。当研究者把 $H_m$ 加倍而保持单位销量不变时，$s_{jm}^{obs}:=\\frac{q_{jm}}{H_m}$ 与 $s_{0m}^{obs}:=1-\\sum_j s_{jm}^{obs}$ 各自如何变化？",
            "en": "**7.2 (Interpretation)** Separate the role of market size from the role of the outside option. What changes in $s_{jm}^{obs}:=\\frac{q_{jm}}{H_m}$ and $s_{0m}^{obs}:=1-\\sum_j s_{jm}^{obs}$ when the researcher doubles $H_m$ while holding unit sales fixed?"
          },
          [
            [
              "记旧的内部份额之和为 $S=\\sum_j s_{jm}^{obs}$。$H_m$ 加倍后每个内部份额 $s_{jm}^{obs}=\\frac{q_{jm}}{H_m}$ **减半**，内部之和变为 $\\frac{S}{2}$；外部份额从 $1-S$ 变为 $1-\\frac{S}{2}=\\frac{1+s_{0m}^{obs}}{2}$，即**上升** $\\frac{S}{2}$。含义：市场规模是**测量过程的一部分**——它决定多少销量被算作内部、多少被推给外部选项。份额变了，反演出的 $\\delta(\\theta_2)$ 随之改变，代入 $\\xi_{jm}(\\theta)=\\delta_{jm}(\\theta_2)-x_{1,jm}^{\\top}\\beta+\\alpha p_{jm}$ 得到的隐含需求冲击与矩条件也改变，因此估计出的价格响应会变化。外部选项本身则是一个**结构对象**：其效用被归一化为 $u_{i0m}=\\varepsilon_{i0m}$，其份额不是研究者直接选定的，而是由单位销量、$H_m$ 与模型共同决定。",
              "Let $S=\\sum_j s_{jm}^{obs}$ be the old total inside share. After doubling $H_m$ every inside share $s_{jm}^{obs}=\\frac{q_{jm}}{H_m}$ **halves**, so the inside total becomes $\\frac{S}{2}$; the outside share moves from $1-S$ to $1-\\frac{S}{2}=\\frac{1+s_{0m}^{obs}}{2}$, rising by $\\frac{S}{2}$. The implication: market size is **part of the measurement process** — it decides how much volume counts as inside and how much is assigned to the outside option. Because the shares change, the inverted $\\delta(\\theta_2)$ changes, and so do the implied demand shocks $\\xi_{jm}(\\theta)=\\delta_{jm}(\\theta_2)-x_{1,jm}^{\\top}\\beta+\\alpha p_{jm}$ and the moments, so the estimated price response changes. The outside option itself is a **structural object**: its utility is normalized to $u_{i0m}=\\varepsilon_{i0m}$, and its share is not chosen directly by the researcher but determined jointly by unit sales, $H_m$, and the model.",
              true,
              "解析：记旧的内部份额之和为 $S=\\sum_j s_{jm}^{obs}$，其中 $s_{jm}^{obs}=\\frac{q_{jm}}{H_m}$。把 $H_m$ 加倍而单位销量 $q_{jm}$ 不变，每个内部份额**减半**，内部之和变为 $\\frac{S}{2}$；外部份额是剩余项 $s_{0m}^{obs}=1-\\sum_j s_{jm}^{obs}$，从 $1-S$ 变为 $1-\\frac{S}{2}=\\frac{1+s_{0m}^{obs}}{2}$，即**上升** $\\frac{S}{2}$。份额变了，份额反演出的 $\\delta(\\theta_2)$ 随之改变，代入 $\\xi_{jm}(\\theta)=\\delta_{jm}(\\theta_2)-x_{1,jm}^{\\top}\\beta+\\alpha p_{jm}$ 得到的隐含需求冲击与矩条件也改变，因此估计出的价格响应会变化。结论：市场规模 $H_m$ 是**测量过程**的一部分，它决定多少销量算内部、多少推给外部；而外部选项的归一化效用 $u_{i0m}=\\varepsilon_{i0m}$ 才是**结构对象**，外部份额并非研究者直接选定的。选项 1 说外部份额与 $H_m$ 无关，与它的定义矛盾；选项 2 说所有份额都减半，违反份额之和为 1；选项 3 说份额变化不影响 $\\delta$，但反演匹配的是**给定**份额，目标变了 $\\delta$、$\\xi$ 与矩条件都变。",
              "Let $S=\\sum_j s_{jm}^{obs}$ be the old total inside share, where $s_{jm}^{obs}=\\frac{q_{jm}}{H_m}$. Doubling $H_m$ while holding unit sales $q_{jm}$ fixed halves every inside share, so the inside total becomes $\\frac{S}{2}$; the outside share, being the residual $s_{0m}^{obs}=1-\\sum_j s_{jm}^{obs}$, moves from $1-S$ to $1-\\frac{S}{2}=\\frac{1+s_{0m}^{obs}}{2}$, an increase of $\\frac{S}{2}$. Because the shares change, the inverted $\\delta(\\theta_2)$ changes, and so do the implied demand shocks $\\xi_{jm}(\\theta)=\\delta_{jm}(\\theta_2)-x_{1,jm}^{\\top}\\beta+\\alpha p_{jm}$ and the moments, so the estimated price response changes. Conclusion: market size $H_m$ is part of the measurement process — it decides how much volume counts as inside and how much is assigned to the outside option — whereas the structural assumption is the normalized outside utility $u_{i0m}=\\varepsilon_{i0m}$, and the outside share is not chosen directly by the researcher. Option 1 has the outside share independent of $H_m$, contradicting its own definition; option 2 halves every share, which violates the requirement that shares sum to one; option 3 says share changes leave $\\delta$ unaffected, but inversion matches the given targets, and once the targets move, $\\delta$, $\\xi$, and the moments all move."
            ],
            [
              "外部份额不变，因为它是模型结构的一部分，与 $H_m$ 无关。",
              "The outside share is unchanged, because it is part of the model structure and independent of $H_m$.",
              false,
              "相反，外部份额由 $s_0=1-\\sum_j\\frac{q_{jm}}{H_m}$ 定义，直接依赖 $H_m$；只有外部**效用**的归一化（$u_{i0m}=\\varepsilon_{i0m}$）是结构假设。把外部份额当成结构常数，会漏掉市场规模这个测量选择。",
              "On the contrary, the outside share is defined by $s_0=1-\\sum_j\\frac{q_{jm}}{H_m}$ and depends directly on $H_m$; only the normalization of outside **utility** ($u_{i0m}=\\varepsilon_{i0m}$) is structural. Treating the outside share as a structural constant hides the measurement choice of market size."
            ],
            [
              "所有份额（内部与外部）都减半。",
              "All shares, inside and outside, halve.",
              false,
              "内部份额确实减半，但外部份额是“剩余”，其变化为 $1-S\\to1-\\frac{S}{2}$，是**上升**而非减半。份额必须加总为 1 这一约束就排除了“所有份额同比例变化”。",
              "Inside shares do halve, but the outside share is the residual and moves as $1-S\\to1-\\frac{S}{2}$, which is an **increase**, not a halving. The requirement that shares sum to one rules out proportional changes of every share."
            ],
            [
              "份额变化不影响反演出的 $\\delta$，因为反演总能精确匹配份额。",
              "Changing shares does not affect the inverted $\\delta$, because inversion always matches shares exactly.",
              false,
              "反演确实总能匹配**给定**的份额，但目标份额本身变了，因此匹配到的 $\\delta(\\theta_2)$ 也变，进而 $\\xi_{jm}(\\theta)$ 与矩条件都变。反演是恒等式，不是对测量选择的免疫力。",
              "Inversion does always match the **given** shares, but the targets themselves changed, so the matched $\\delta(\\theta_2)$ changes, and with it $\\xi_{jm}(\\theta)$ and the moments. Inversion is an identity, not immunity to a measurement choice."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.3（解读）** 陈述把一个成本移动者用作价格工具时所需的**排除**与**相关**论证（针对 $\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}$）。",
            "en": "**7.3 (Interpretation)** State the exclusion and relevance arguments for a cost shifter used as an instrument for price in $\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}$."
          },
          [
            [
              "**相关性**：$w_{jm}$ 必须通过供给移动价格。在静态 Bertrand–Nash 中 $p_m=c_m+\\Omega_m(p_m)^{-1}s_m(p_m)$，成本移动者进入 $c_m$ 并经由 $\\Omega_m^{-1}s_m$ 影响价格，因此价格与工具相关；实践中还要报告第一阶段强度或降约形式的系数，并在多工具时检查秩条件。**排除性**：条件于已含特征 $x_{1,jm}$，$w_{jm}$ 只能通过成本影响选择，不能直接进入效用，即 $\\E[w_{jm}\\xi_{jm}]=0$。这需要**单独论证**：若 $w_{jm}$ 与未观测质量相关（例如厂商按质量选择投入、地方需求冲击同时抬高投入价格与偏好），排除性就失败。还要说明 $w_{jm}$ 不属于 $x_{1,jm}$ 的遗漏部分，并且不因产品集合的内生选择而与 $\\xi_{jm}$ 相关。",
              "**Relevance.** $w_{jm}$ must move price through supply. Under static Bertrand–Nash, $p_m=c_m+\\Omega_m(p_m)^{-1}s_m(p_m)$, so a cost shifter enters $c_m$ and affects price through $\\Omega_m^{-1}s_m$, making price and the instrument correlated; in practice report first-stage strength or the reduced-form coefficient and check the rank condition with several instruments. **Exclusion.** Conditional on the included characteristics $x_{1,jm}$, $w_{jm}$ may affect choice only through cost and not enter utility directly, that is, $\\E[w_{jm}\\xi_{jm}]=0$. This needs a **separate argument**: exclusion fails if $w_{jm}$ correlates with unobserved quality — for instance if firms choose inputs in response to quality, or a local demand shock raises both input prices and preferences. Also state that $w_{jm}$ is not part of the omitted content of $x_{1,jm}$ and is uncorrelated with $\\xi_{jm}$ through endogenous product-set selection.",
              true,
              "解析：针对 $\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}$，把成本移动者 $w_{jm}$ 用作价格的工具需要两个独立论证。**相关性**：$w_{jm}$ 必须通过供给移动价格；在静态 Bertrand–Nash 中 $p_m=c_m+\\Omega_m(p_m)^{-1}s_m(p_m)$，成本移动者进入 $c_m$ 并经由 $\\Omega_m^{-1}s_m$ 影响价格，故 $\\Cov(p_{jm},w_{jm})\\neq0$，实践中要报告第一阶段强度或降约形式并检查秩条件。**排除性**：条件于已含特征 $x_{1,jm}$，$w_{jm}$ 只能通过成本影响选择，即 $\\E[w_{jm}\\xi_{jm}]=0$，这需要关于厂商投入与产品决策的**单独论证**——若 $w_{jm}$ 与未观测质量相关（厂商按质量选择投入、地方需求冲击同时抬高投入价格与偏好），排除性即失败；还需说明它不因产品集合的内生选择而与 $\\xi_{jm}$ 相关。结论：成本移动者只提供相关性，排除性不是自动的。选项 1 把“移动成本”当成排除性；选项 2 认为工具越长识别越强，忽略相关变异与秩条件；选项 3 把已进入 $x_1$ 的特征再当工具，会破坏矩条件的含义。",
              "For $\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}$, using a cost shifter $w_{jm}$ as an instrument for price requires two separate arguments. Relevance: $w_{jm}$ must move price through supply; under static Bertrand-Nash $p_m=c_m+\\Omega_m(p_m)^{-1}s_m(p_m)$, so a cost shifter enters $c_m$ and affects price through $\\Omega_m^{-1}s_m$, giving $\\Cov(p_{jm},w_{jm})\\neq0$, and in practice one reports first-stage strength or the reduced form and checks the rank condition. Exclusion: conditional on the included characteristics $x_{1,jm}$, $w_{jm}$ may affect choice only through cost, that is $\\E[w_{jm}\\xi_{jm}]=0$, which needs a separate argument about firm input and product decisions — exclusion fails if $w_{jm}$ correlates with unobserved quality, as when firms choose inputs in response to quality or a local demand shock raises both input prices and preferences, and one must also argue it is not correlated with $\\xi_{jm}$ through endogenous product-set selection. Conclusion: a cost shifter supplies relevance, not exclusion. Option 1 treats shifting cost as exclusion; option 2 assumes a longer instrument list strengthens identification, ignoring relevant variation and the rank condition; option 3 reuses characteristics that already belong in $x_1$, destroying the meaning of the moment conditions."
            ],
            [
              "只要 $w_{jm}$ 是成本移动者，排除性就自动成立。",
              "A cost shifter automatically satisfies exclusion.",
              false,
              "“移动成本”是关于相关性的陈述，不涉及它与 $\\xi_{jm}$ 的关系。成本移动者仍可能与遗漏质量相关（投入选择、地方需求冲击），因此排除性需要关于未观测质量与厂商产品决策的**单独论证**。",
              "“Shifts cost” is a statement about relevance and says nothing about its relation to $\\xi_{jm}$. A cost shifter can still correlate with omitted quality (input choices, local demand shocks), so exclusion requires a **separate argument** about unobserved quality and firms’ product decisions."
            ],
            [
              "相关性可以事后由长工具列表保证，工具越多识别越强。",
              "Relevance can be secured after the fact by a long instrument list; more instruments mean stronger identification.",
              false,
              "长列表不等于识别：需要足够的相关变异与所声明设定的秩条件。弱工具在有限样本中使估计与推断都不可靠，冗余工具还会放大偏差。",
              "A long list is not identification: it needs enough relevant variation and the rank condition for the chosen specification. Weak instruments make estimation and inference unreliable in finite samples, and redundant instruments amplify bias."
            ],
            [
              "任何产品特征都可以作为工具，因为它们外生于价格。",
              "Any product characteristic can serve as an instrument, because characteristics are exogenous to price.",
              false,
              "产品特征是需求效用的候选回归元；若它们进入 $x_{1,jm}$ 就不能同时充当排除性工具。同时放进 $x_1$ 与 $Z$ 会破坏矩条件的含义，也会抹掉识别所依赖的外生变异。",
              "Product characteristics are candidate demand regressors; if they belong to $x_{1,jm}$ they cannot also be excluded instruments. Putting them in both $x_1$ and $Z$ destroys the meaning of the moment conditions and removes the exogenous variation identification relies on."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.4（解读）** 解释为什么反演后的**精确份额拟合**并不评估模型的替代模式。",
            "en": "**7.4 (Interpretation)** Explain why exact share fit after mean utility inversion does not assess the model’s substitution pattern."
          },
          [
            [
              "因为反演是一个**实现恒等式**：对任意候选 $\\theta_2$，压缩映射 $\\mathcal T_{jm}(\\delta_m;\\theta_2)=\\delta_{jm}+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)$ 的不动点按命题恰好满足 $s_{jm}(\\delta_m^*,\\theta_2)=s_{jm}^{obs}$。所以“精确拟合”只说明求解器找到了匹配观测份额的 $\\delta$，它对 $\\theta_2$ 没有提供任何信息：每个候选异质性参数都会得到自己的一套 $\\delta$ 和同样精确的拟合。替代模式由份额对价格的导数决定，而这些积分里含有 $\\mu_{ijm}(\\theta_2)$ 的分布；基线份额不约束这些导数。要评估替代，需要反演之外的变异与限制：工具与矩条件、微观选择或二次选择数据、区域变异、或对过去价格变化的反应。",
              "Because inversion is an **implementation identity**: for any candidate $\\theta_2$, the fixed point of the contraction $\\mathcal T_{jm}(\\delta_m;\\theta_2)=\\delta_{jm}+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)$ satisfies $s_{jm}(\\delta_m^*,\\theta_2)=s_{jm}^{obs}$ by the proposition. Exact fit therefore says only that the solver found a $\\delta$ reproducing the observed shares; it gives no information about $\\theta_2$, since every candidate heterogeneity parameter comes with its own $\\delta$ and an equally exact fit. Substitution is governed by share derivatives in price, whose integrals contain the distribution of $\\mu_{ijm}(\\theta_2)$; baseline shares do not constrain them. Assessing substitution needs variation and restrictions outside the inversion: instruments and moment conditions, micro or second-choice data, regional variation, or responses to past price changes.",
              true,
              "解析：反演是一个**实现恒等式**。对任意候选 $\\theta_2$，压缩映射 $\\mathcal T_{jm}(\\delta_m;\\theta_2)=\\delta_{jm}+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)$ 的不动点按命题满足 $s_{jm}(\\delta_m^*,\\theta_2)=s_{jm}^{obs}$，所以“精确拟合”只说明求解器找到了匹配观测份额的 $\\delta$，对 $\\theta_2$ 没有提供任何信息：每个候选异质性参数都有自己的一套 $\\delta$ 和同样精确的拟合。替代模式由份额对价格的导数决定，$\\frac{\\partial s_j}{\\partial p_k}=\\int\\alpha P_{ij}P_{ik}\\,dF$，其积分含 $\\mu_{ijm}(\\theta_2)$ 的分布，而基线份额不约束这些导数。结论：要评估替代，需要反演之外的变异与限制——工具与矩条件、微观选择或二次选择数据、区域变异、或对过去价格变化的反应；这与数值精度无关，收紧紧容差也不会改变它。选项 1 由精确拟合推出导数正确，但导数只在**给定** $\\theta_2$ 下由份额函数决定；选项 2 归因于容差太松；选项 3 说份额数据已含全部识别变异，而观测到的是选择结果、不是反事实的买家流动。",
              "Inversion is an implementation identity. For any candidate $\\theta_2$, the fixed point of the contraction $\\mathcal T_{jm}(\\delta_m;\\theta_2)=\\delta_{jm}+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)$ satisfies $s_{jm}(\\delta_m^*,\\theta_2)=s_{jm}^{obs}$ by the proposition, so exact fit says only that the solver found a $\\delta$ reproducing the observed shares and carries no information about $\\theta_2$: every candidate heterogeneity parameter comes with its own $\\delta$ and an equally exact fit. Substitution is governed by share derivatives in price, $\\frac{\\partial s_j}{\\partial p_k}=\\int\\alpha P_{ij}P_{ik}\\,dF$, whose integrals contain the distribution of $\\mu_{ijm}(\\theta_2)$, and baseline shares do not constrain those derivatives. Conclusion: assessing substitution requires variation and restrictions outside the inversion — instruments and moment conditions, micro or second-choice data, regional variation, or responses to past price changes — and this logic is independent of numerical precision, so tightening the tolerance does not change it. Option 1 infers correct derivatives from exact fit, although derivatives follow from the share function only at a given $\\theta_2$; option 2 blames a loose tolerance; option 3 claims the share data contain all identifying variation, whereas what is observed is the outcome of choices, not counterfactual buyer movements."
            ],
            [
              "精确拟合意味着需求导数也一定正确，因为导数由份额函数决定。",
              "Exact fit means the demand derivatives must also be right, since they follow from the share function.",
              false,
              "导数由份额函数**在给定 $\\theta_2$ 下**决定，而基线份额没有钉住 $\\theta_2$。不同的 $\\theta_2$ 可以都精确拟合同一组份额，却给出不同的份额对价格导数；这正是模拟实验室里 $\\sigma=0$ 与 $\\sigma=1.5$ 分歧的来源。",
              "The derivatives follow from the share function **at a given $\\theta_2$**, and baseline shares do not pin down $\\theta_2$. Different $\\theta_2$ values can fit the same shares exactly while giving different price derivatives — the source of the divergence between $\\sigma=0$ and $\\sigma=1.5$ in the simulated laboratory."
            ],
            [
              "精确拟合不可信，因为压缩容差太松。",
              "Exact fit is untrustworthy because the contraction tolerance is too loose.",
              false,
              "这不是拟合与替代脱钩的原因；即使把容差收到机器精度、拟合完全精确，恒等式依然成立，替代模式依然未被检验。问题在**逻辑结构**，不在数值精度。",
              "That is not why fit and substitution decouple: even with a machine-precision tolerance and a perfectly exact fit, the identity still holds and substitution is still untested. The issue is **logical structure**, not numerical precision."
            ],
            [
              "因为份额数据本身包含识别替代所需的全部变异。",
              "Because the share data themselves contain all the variation needed to identify substitution.",
              false,
              "加总份额只给每个产品一个水平约束；替代涉及价格变化时份额如何在产品间重新分配，这是份额水平不包含的信息。观测到的是选择结果，不是反事实的买家流动。",
              "Aggregate shares give only one level restriction per product; substitution concerns how shares are reallocated across products when prices change, information absent from the levels. What is observed is the outcome of choices, not counterfactual buyer movements."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.5（解读）** 列出合并反事实不动点 $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$ 中保持固定的对象，并为每个对象指出一种不变性可疑的合并情形。",
            "en": "**7.5 (Interpretation)** List the objects held fixed in $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$. For each object, name one merger setting in which invariance would be doubtful."
          },
          [
            [
              "被固定的对象与可疑情形：(1) **需求参数**（$\\beta,\\alpha,\\theta_2$）——若合并改变价格分布，用合并前价格变异估计的口味参数未必跨环境不变（政策不变性问题）；(2) **产品特征** $x$——若合并后重新设计或重定位产品，特征不变性失效；(3) **边际成本** $c_m$——合并常伴随效率改进、采购协同或成本上升，成本不变是最可疑的假设之一；(4) **产品集合**——合并后的进入、退出或产品线整合会改变可选集合；(5) **所有权映射**——部分剥离、许可、合资或资产出售使 $\\Omega^{cf}$ 不只是“两个产品合并”；(6) **定价行为**——静态完全信息 Bertrand–Nash 假设合并后不出现协同效应或默契合谋。报告应逐条说明哪一项被维护、依据是什么。",
              "Objects held fixed, with a doubtful merger setting for each: (1) **demand parameters** ($\\beta,\\alpha,\\theta_2$) — if the merger changes the price distribution, taste parameters estimated from pre-merger price variation need not be invariant across environments (the policy-invariance problem); (2) **product characteristics** $x$ — redesign or repositioning after the merger breaks their invariance; (3) **marginal costs** $c_m$ — mergers often bring efficiencies, procurement synergies, or cost increases, making cost invariance one of the most doubtful assumptions; (4) **the product set** — entry, exit, or product-line consolidation changes the available choices; (5) **the ownership map** — partial divestiture, licensing, joint ventures, or asset sales make $\\Omega^{cf}$ more than “two products merge”; (6) **pricing conduct** — static complete-information Bertrand–Nash assumes no coordinated effects or tacit collusion after the merger. The report should state, item by item, which object is maintained and on what evidence.",
              true,
              "价格与份额是**解**，不是被固定的原始对象；不动点把需求参数、特征、成本、产品集合、所有权与行为都当作给定。逐条列出并配上可疑情形，才能界定反事实的适用类别。",
              "Prices and shares are **solutions**, not the fixed primitives; the fixed point treats demand parameters, characteristics, costs, the product set, ownership, and conduct as given. Listing them with a doubtful setting for each bounds the class of environments the counterfactual covers."
            ],
            [
              "只需列出价格与份额，因为它们是不动点求解的直接对象。",
              "Only prices and shares need listing, since they are the direct objects of the fixed-point solve.",
              false,
              "价格与份额是解，不是被固定的对象；漏掉需求参数、特征、成本、产品集合、所有权与行为，就无法说明反事实条件在什么范围内成立。",
              "Prices and shares are solutions, not the objects held fixed; omitting demand parameters, characteristics, costs, product set, ownership, and conduct leaves the scope of the counterfactual unexplained."
            ],
            [
              "成本不变是安全的，因为合并是所有权变更，不涉及生产。",
              "Cost invariance is safe, because a merger changes ownership and not production.",
              false,
              "合并的动机常常正是成本协同；即便没有协同，合并后产量与产品线变化也可能改变投入价格与单位成本。把成本当成自动不变，会把一个可检验的假设伪装成恒等式。",
              "Mergers are often motivated precisely by cost synergies; even without them, post-merger output and product-line changes can move input prices and unit costs. Treating cost as automatically fixed disguises a testable assumption as an identity."
            ],
            [
              "只要所有权映射正确，其余对象都可以从合并前数据外推。",
              "As long as the ownership map is right, all other objects can be extrapolated from pre-merger data.",
              false,
              "合并前数据不能证明需求参数、特征、成本与行为在合并后不变；每一项都需要独立的论证或外部信息（工程数据、成本移动者、制度证据）。所有权只是其中一项。",
              "Pre-merger data cannot demonstrate that demand parameters, characteristics, costs, and conduct stay fixed after the merger; each needs a separate argument or outside information (engineering data, cost shifters, institutional evidence). Ownership is only one item."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**推导**",
            "en": "**Derivations**"
          }
        ],
        [
          "q",
          {
            "zh": "**7.6（推导）** 证明“不动点与份额拟合”命题，并指出当某个观测份额为零时哪一步失效。",
            "en": "**7.6 (Derivation)** Prove the fixed-point and share-fit proposition. Identify the step that fails when an observed share is zero."
          },
          [
            [
              "**证明**：先设 $\\delta_m^*$ 是不动点，即对每个 $j$，$\\delta_{jm}^*=\\delta_{jm}^*+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m^*,\\theta_2)$。两边减去 $\\delta_{jm}^*$ 得 $\\log s_{jm}^{obs}=\\log s_{jm}(\\delta_m^*,\\theta_2)$；在**双侧严格为正**时取指数得 $s_{jm}^{obs}=s_{jm}(\\delta_m^*,\\theta_2)$。反之，若模型份额等于观测份额，则对数项相消，$\\mathcal T_{jm}(\\delta_m^*;\\theta_2)=\\delta_{jm}^*$，故是不动点。**失效步骤**：当某个 $s_{jm}^{obs}=0$ 时 $\\log s_{jm}^{obs}=-\\infty$，映射无定义，取指数这一步根本不适用；同时“严格正性允许取指数”也是命题双向成立的另一处必需条件。此时的正确回应是改变观测规则——合并产品、改变市场窗口、或用删失模型处理零销量——并为该选择写出明确的测量模型，而不是给零填一个任意小数。",
              "**Proof.** First let $\\delta_m^*$ be a fixed point: for each $j$, $\\delta_{jm}^*=\\delta_{jm}^*+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m^*,\\theta_2)$. Subtract $\\delta_{jm}^*$ from both sides to get $\\log s_{jm}^{obs}=\\log s_{jm}(\\delta_m^*,\\theta_2)$, and with **strict positivity on both sides** exponentiate to $s_{jm}^{obs}=s_{jm}(\\delta_m^*,\\theta_2)$. Conversely, if model shares equal observed shares the log terms cancel and $\\mathcal T_{jm}(\\delta_m^*;\\theta_2)=\\delta_{jm}^*$, so it is a fixed point. **The failing step:** when some $s_{jm}^{obs}=0$, $\\log s_{jm}^{obs}=-\\infty$, the mapping is undefined, and the exponentiation step does not apply; strict positivity is also the condition that makes the proposition valid in both directions. The right response is to change the observation rule — pool products, change the market window, or model censored sales — and to state the measurement model behind that choice, rather than filling the zero with an arbitrary small number.",
              true,
              "解析：**证明**分两个方向。先设 $\\delta_m^*$ 是不动点，即对每个 $j$，$\\delta_{jm}^*=\\delta_{jm}^*+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m^*,\\theta_2)$；两边减去 $\\delta_{jm}^*$ 得 $\\log s_{jm}^{obs}=\\log s_{jm}(\\delta_m^*,\\theta_2)$，在**双侧严格为正**时取指数得 $s_{jm}^{obs}=s_{jm}(\\delta_m^*,\\theta_2)$。反之，若模型份额等于观测份额，对数项相消，$\\mathcal T_{jm}(\\delta_m^*;\\theta_2)=\\delta_{jm}^*$，故为不动点。**失效步骤**：当某个 $s_{jm}^{obs}=0$ 时 $\\log s_{jm}^{obs}=-\\infty$，映射无定义，指数化这一步根本不适用；严格正性也是命题双向成立所必需。结论：零份额需要改变**观测规则**——合并产品、改变市场窗口、或用删失模型——并为该选择写出明确的测量模型，而不是填一个任意小数。选项 1 归咎于减法，而减法对任何有限 $\\delta$ 都成立；选项 2 的填充值会改变 $\\delta$、隐含冲击与矩条件，等于把选择的测量模型偷偷塞进估计；选项 3 删除产品会改变选择集与外部份额的定义。",
              "The proof has two directions. First let $\\delta_m^*$ be a fixed point, so for each $j$, $\\delta_{jm}^*=\\delta_{jm}^*+\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m^*,\\theta_2)$; subtracting $\\delta_{jm}^*$ from both sides gives $\\log s_{jm}^{obs}=\\log s_{jm}(\\delta_m^*,\\theta_2)$, and with strict positivity on both sides exponentiating gives $s_{jm}^{obs}=s_{jm}(\\delta_m^*,\\theta_2)$. Conversely, if model shares equal observed shares the log terms cancel and $\\mathcal T_{jm}(\\delta_m^*;\\theta_2)=\\delta_{jm}^*$, so it is a fixed point. The failing step: when some $s_{jm}^{obs}=0$, $\\log s_{jm}^{obs}=-\\infty$, the mapping is undefined and the exponentiation step does not apply; strict positivity is also what makes the proposition valid in both directions. Conclusion: a zero share calls for a changed observation rule — pool products, change the market window, or model censored sales — with a stated measurement model, not an arbitrary fill value. Option 1 blames the subtraction, which holds for any finite $\\delta$; option 2's fill value changes $\\delta$, the implied shocks, and the moments, smuggling a chosen measurement model into the estimation; option 3 drops the product and thereby changes the choice set and the definition of the outside share."
            ],
            [
              "失效的是“两边减去 $\\delta_{jm}^*$”这一步。",
              "The failing step is subtracting $\\delta_{jm}^*$ from both sides.",
              false,
              "减法对任何有限 $\\delta$ 都成立，即使份额为零它也不是问题所在；失效发生在对数上：$\\log 0$ 不存在，随后的指数化无从谈起。",
              "Subtraction holds for any finite $\\delta$ and is not the problem even with a zero share; the failure is the logarithm, since $\\log 0$ does not exist and exponentiation cannot follow."
            ],
            [
              "零份额只需用一个很小的正数替换，命题仍然成立。",
              "A zero share can simply be replaced by a small positive number and the proposition still holds.",
              false,
              "把零替换成任意正数会把一个**选择的测量模型**偷偷塞进估计：替换值改变了 $\\delta$、隐含冲击与矩条件，从而改变估计目标。除非该替换来自明确写下的删失或合并规则，否则“精确拟合”只是在拟合伪造的份额。",
              "Replacing zero by an arbitrary positive number smuggles a **chosen measurement model** into the estimation: the fill value changes $\\delta$, the implied shocks, and the moments, and therefore the estimand. Unless the replacement follows from a stated censoring or pooling rule, “exact fit” merely matches fabricated shares."
            ],
            [
              "零份额说明该产品不在市场内，应直接从选择集中删除。",
              "A zero share means the product is not in the market and should be dropped from the choice set.",
              false,
              "删除产品等于改变可选集合与外部份额的定义，会改变所有其他产品的份额与反演结果；它是一项需要声明与论证的观测规则选择，不是命题证明中的一个无害步骤。",
              "Dropping the product changes the choice set and the definition of the outside share, altering every other product’s share and the inversion; it is an observation-rule choice that must be declared and defended, not a harmless step in the proof."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.7（推导）** 从条件选择概率 $P_{ijm}=\\frac{\\exp\\{\\delta_{jm}+\\mu_{ijm}\\}}{1+\\sum_{k=1}^{J_m}\\exp\\{\\delta_{km}+\\mu_{ikm}\\}}$ 出发，在共同价格系数下推导交叉与自身价格导数 $\\frac{\\partial P_{ijm}}{\\partial p_{km}}=\\alpha P_{ijm}P_{ikm}$ 与 $\\frac{\\partial P_{ikm}}{\\partial p_{km}}=-\\alpha P_{ikm}(1-P_{ikm})$。",
            "en": "**7.7 (Derivation)** Starting from the conditional choice probability $P_{ijm}=\\frac{\\exp\\{\\delta_{jm}+\\mu_{ijm}\\}}{1+\\sum_{k=1}^{J_m}\\exp\\{\\delta_{km}+\\mu_{ikm}\\}}$, derive the cross and own price derivatives $\\frac{\\partial P_{ijm}}{\\partial p_{km}}=\\alpha P_{ijm}P_{ikm}$ and $\\frac{\\partial P_{ikm}}{\\partial p_{km}}=-\\alpha P_{ikm}(1-P_{ikm})$ for a common price coefficient."
          },
          [
            [
              "记 $V_{ij}=\\delta_{jm}+\\mu_{ijm}$，$D_i=1+\\sum_k\\exp\\{V_{ik}\\}$，则 $P_{ij}=\\frac{\\exp\\{V_{ij}\\}}{D_i}$。共同价格系数 $\\alpha>0$ 下 $\\frac{\\partial V_{ik}}{\\partial p_{km}}=-\\alpha$（只有产品 $k$ 的平均效用含 $p_{km}$，符号来自 $\\delta_{km}=x_{1}^{\\top}\\beta-\\alpha p_{km}+\\xi_{km}$），故 $\\frac{\\partial D_i}{\\partial p_{km}}=-\\alpha\\exp\\{V_{ik}\\}$。**交叉**（$j\\neq k$）：$\\frac{\\partial P_{ij}}{\\partial p_{km}}=-\\frac{\\exp\\{V_{ij}\\}}{D_i^2}\\frac{\\partial D_i}{\\partial p_{km}}=\\alpha\\frac{\\exp\\{V_{ij}\\}\\exp\\{V_{ik}\\}}{D_i^2}=\\alpha P_{ij}P_{ik}$。**自身**：$\\frac{\\partial P_{ik}}{\\partial p_{km}}=\\frac{-\\alpha\\exp\\{V_{ik}\\}D_i-\\exp\\{V_{ik}\\}(-\\alpha\\exp\\{V_{ik}\\})}{D_i^2}=-\\alpha\\frac{\\exp\\{V_{ik}\\}}{D_i}\\left(1-\\frac{\\exp\\{V_{ik}\\}}{D_i}\\right)=-\\alpha P_{ik}(1-P_{ik})$。对消费者积分即得市场份额导数；随机系数之所以要紧，是因为积分里是**同一个消费者**的两个概率之积。",
              "Write $V_{ij}=\\delta_{jm}+\\mu_{ijm}$ and $D_i=1+\\sum_k\\exp\\{V_{ik}\\}$, so $P_{ij}=\\frac{\\exp\\{V_{ij}\\}}{D_i}$. Under a common price coefficient $\\alpha>0$, $\\frac{\\partial V_{ik}}{\\partial p_{km}}=-\\alpha$ (only product $k$’s mean utility contains $p_{km}$, with the sign from $\\delta_{km}=x_{1}^{\\top}\\beta-\\alpha p_{km}+\\xi_{km}$), hence $\\frac{\\partial D_i}{\\partial p_{km}}=-\\alpha\\exp\\{V_{ik}\\}$. **Cross** ($j\\neq k$): $\\frac{\\partial P_{ij}}{\\partial p_{km}}=-\\frac{\\exp\\{V_{ij}\\}}{D_i^2}\\frac{\\partial D_i}{\\partial p_{km}}=\\alpha\\frac{\\exp\\{V_{ij}\\}\\exp\\{V_{ik}\\}}{D_i^2}=\\alpha P_{ij}P_{ik}$. **Own:** $\\frac{\\partial P_{ik}}{\\partial p_{km}}=\\frac{-\\alpha\\exp\\{V_{ik}\\}D_i-\\exp\\{V_{ik}\\}(-\\alpha\\exp\\{V_{ik}\\})}{D_i^2}=-\\alpha\\frac{\\exp\\{V_{ik}\\}}{D_i}\\left(1-\\frac{\\exp\\{V_{ik}\\}}{D_i}\\right)=-\\alpha P_{ik}(1-P_{ik})$. Integrating over consumers gives the market-share derivatives; random coefficients matter because the integral contains products of **the same consumer’s** two probabilities.",
              true,
              "交叉项来自商法则中分母对 $p_{km}$ 的响应，为正；自身项合并分子与分母两项后得到 $-\\alpha P_{ik}(1-P_{ik})$，自动满足概率有界与加总限制。",
              "The cross term comes from the denominator’s response to $p_{km}$ in the quotient rule and is positive; the own term combines the numerator and denominator effects into $-\\alpha P_{ik}(1-P_{ik})$, which automatically respects the probability bounds and the adding-up restriction."
            ],
            [
              "交叉导数应为 $-\\alpha P_{ij}P_{ik}$，因为涨价降低需求。",
              "The cross derivative should be $-\\alpha P_{ij}P_{ik}$, since a price increase lowers demand.",
              false,
              "产品 $k$ 涨价降低其自身概率、提高其他产品的相对吸引力，所以对 $j\\neq k$ 的交叉导数应为**正**。符号检查：$\\frac{\\partial D_i}{\\partial p_{km}}=-\\alpha\\exp\\{V_{ik}\\}<0$，前面还有一个负号，故结果为正。",
              "A price increase for product $k$ lowers its own probability and raises the relative attractiveness of other products, so the cross derivative for $j\\neq k$ must be **positive**. Sign check: $\\frac{\\partial D_i}{\\partial p_{km}}=-\\alpha\\exp\\{V_{ik}\\}<0$ and there is another minus sign in front, so the result is positive."
            ],
            [
              "自身导数应为 $-\\alpha P_{ik}$，因为概率按价格线性下降。",
              "The own derivative should be $-\\alpha P_{ik}$, because the probability falls linearly in price.",
              false,
              "$P_{ik}$ 本身依赖 $p_{km}$，商法则给出两项：一项来自分子的下降，一项来自分母的下降，合并后是 $-\\alpha P_{ik}(1-P_{ik})$。写成 $-\\alpha P_{ik}$ 会漏掉分母反馈，也与概率有界于 $[0,1]$ 矛盾。",
              "$P_{ik}$ itself depends on $p_{km}$, so the quotient rule gives two terms — one from the falling numerator and one from the falling denominator — combining to $-\\alpha P_{ik}(1-P_{ik})$. Writing $-\\alpha P_{ik}$ omits the denominator feedback and conflicts with probabilities lying in $[0,1]$."
            ],
            [
              "推导需要假设所有消费者有相同的价格系数，且 $\\mu_{ijm}=0$。",
              "The derivation requires a common price coefficient for all consumers and $\\mu_{ijm}=0$.",
              false,
              "推导只把 $\\frac{\\partial V_{ik}}{\\partial p_{km}}$ 取为常数 $-\\alpha$。品牌特异的 $\\alpha_{ik}$ 会把这个常数换成 $\\alpha_{ik}$ 并进入积分，得到 $\\int\\alpha_{ik}P_{ij}P_{ik}\\,dF$；$\\mu_{ijm}$ 是否为零不影响商法则的推导，只影响积分结果。",
              "The derivation only treats $\\frac{\\partial V_{ik}}{\\partial p_{km}}$ as the constant $-\\alpha$. Product-specific $\\alpha_{ik}$ replaces it and enters the integral as $\\int\\alpha_{ik}P_{ij}P_{ik}\\,dF$; whether $\\mu_{ijm}$ is zero does not affect the quotient-rule derivation, only the integral."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.8（推导）** 推导把所有内部份额与外部份额对同一产品价格的导数合并起来的加总限制。",
            "en": "**7.8 (Derivation)** Derive the adding-up restriction that combines the derivatives of all inside shares and the outside share with respect to one product’s price."
          },
          [
            [
              "对每个消费者 $i$ 与每个市场价格向量，$\\sum_{j=0}^{J_m}P_{ijm}=1$ 恒成立。对 $p_{km}$ 求导：$\\frac{\\partial P_{i0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial P_{ijm}}{\\partial p_{km}}=0$。对消费者分布积分（积分与求导可交换）得加总限制 $\\frac{\\partial s_{0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial s_{jm}}{\\partial p_{km}}=0$。用 7.7 的结果直接验证：交叉项之和 $\\sum_{j\\neq k}\\alpha P_{ij}P_{ik}=\\alpha P_{ik}(1-P_{ik}-P_{i0})$，自身项为 $-\\alpha P_{ik}(1-P_{ik})$，外部项为 $\\frac{\\partial P_{i0}}{\\partial p_{km}}=\\alpha P_{i0}P_{ik}$，三者相加为 $\\alpha P_{ik}[(1-P_{ik}-P_{i0})-(1-P_{ik})+P_{i0}]=0$。含义：涨价不会凭空创造或消灭总概率，只是把它在内部产品之间以及与外部选项之间重新分配；因此份额变化向量之和为零，这也是计算练习中要核对的恒等式。",
              "For every consumer $i$ and every price vector, $\\sum_{j=0}^{J_m}P_{ijm}=1$ holds identically. Differentiating in $p_{km}$ gives $\\frac{\\partial P_{i0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial P_{ijm}}{\\partial p_{km}}=0$. Integrating over the consumer distribution (differentiation and integration commute) yields the aggregate restriction $\\frac{\\partial s_{0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial s_{jm}}{\\partial p_{km}}=0$. Verify directly with 7.7: the cross terms sum to $\\sum_{j\\neq k}\\alpha P_{ij}P_{ik}=\\alpha P_{ik}(1-P_{ik}-P_{i0})$, the own term is $-\\alpha P_{ik}(1-P_{ik})$, and the outside term is $\\frac{\\partial P_{i0}}{\\partial p_{km}}=\\alpha P_{i0}P_{ik}$; the three add to $\\alpha P_{ik}[(1-P_{ik}-P_{i0})-(1-P_{ik})+P_{i0}]=0$. The meaning: a price increase creates or destroys no total probability, it only reallocates it among inside products and the outside option — hence the vector of share changes sums to zero, the identity to check in the computational exercises.",
              true,
              "解析：对每个消费者 $i$ 与每个价格向量，$\\sum_{j=0}^{J_m}P_{ijm}=1$ 恒成立。对 $p_{km}$ 求导得 $\\frac{\\partial P_{i0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial P_{ijm}}{\\partial p_{km}}=0$，再对消费者分布积分（积分与求导可交换）得加总限制 $\\frac{\\partial s_{0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial s_{jm}}{\\partial p_{km}}=0$。用 7.7 的结果可直接验证：交叉项之和为 $\\sum_{j\\neq k}\\alpha P_{ij}P_{ik}=\\alpha P_{ik}(1-P_{ik}-P_{i0})$，自身项为 $-\\alpha P_{ik}(1-P_{ik})$，外部项为 $\\alpha P_{i0}P_{ik}$，三者相加得 $\\alpha P_{ik}[(1-P_{ik}-P_{i0})-(1-P_{ik})+P_{i0}]=0$。结论：涨价不创造也不消灭总概率，只把它在内部产品与外部选项之间重新分配，故份额变化向量之和为零；这是概率归一化的**恒等推论**，对含随机系数的模型同样成立。选项 1 把水平恒等式写成一阶条件；选项 2 误以为随机系数下外部份额不受价格影响；选项 3 令外部份额导数为零，会破坏加总限制并在模拟实验室里得到不为零的份额变化之和。",
              "For every consumer $i$ and every price vector, $\\sum_{j=0}^{J_m}P_{ijm}=1$ holds identically. Differentiating in $p_{km}$ gives $\\frac{\\partial P_{i0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial P_{ijm}}{\\partial p_{km}}=0$, and integrating over the consumer distribution, since differentiation and integration commute, yields $\\frac{\\partial s_{0m}}{\\partial p_{km}}+\\sum_{j=1}^{J_m}\\frac{\\partial s_{jm}}{\\partial p_{km}}=0$. The result can be verified directly with 7.7: the cross terms sum to $\\sum_{j\\neq k}\\alpha P_{ij}P_{ik}=\\alpha P_{ik}(1-P_{ik}-P_{i0})$, the own term is $-\\alpha P_{ik}(1-P_{ik})$, and the outside term is $\\alpha P_{i0}P_{ik}$, so the three add to $\\alpha P_{ik}[(1-P_{ik}-P_{i0})-(1-P_{ik})+P_{i0}]=0$. Conclusion: a price increase neither creates nor destroys total probability, it only reallocates it among the inside products and the outside option, so the vector of share changes sums to zero; this is an identity implied by the probabilities summing to one and holds with random coefficients as well. Option 1 mistakes a level identity for a first-order condition; option 2 wrongly has the outside share unresponsive to price under random coefficients; option 3 sets the outside derivative to zero and thereby breaks the adding-up restriction."
            ],
            [
              "加总限制说明份额变化之和等于涨价产品的份额变化。",
              "The adding-up restriction says the sum of share changes equals the price-changing product’s own share change.",
              false,
              "对概率求导时总和恒为 1，故导数为零；涨价产品的自身损失被其他内部产品与外部选项的收益完全吸收，净额为零。把它写成等于某个份额是把水平恒等式误当成一阶条件。",
              "Differentiating a sum that is identically one gives zero; the price-changing product’s own loss is exactly absorbed by gains at other inside products and the outside option. Setting the sum equal to a share mistakes a level identity for a first-order condition."
            ],
            [
              "加总限制只在同质 logit 下成立，随机系数下外部份额不受价格影响。",
              "The restriction holds only under homogeneous logit, and with random coefficients the outside share is unaffected by price.",
              false,
              "它是概率加总为 1 的恒等推论，对含随机系数的模型同样成立。随机系数下外部份额同样随价格变化，其导数正是吸收内部变化的那一项。",
              "It is an identity implied by probabilities summing to one and holds with random coefficients as well. There the outside share also responds to price, and its derivative is precisely the term absorbing the inside changes."
            ],
            [
              "因为涨价只会把份额转移给内部产品，所以外部份额导数为零。",
              "Because a price increase only shifts share to inside products, the outside share derivative is zero.",
              false,
              "外部效用的随机冲击与产品冲击独立且分布相同时，外部份额同样对内部价格作出反应（$\\frac{\\partial P_{i0}}{\\partial p_{km}}=\\alpha P_{i0}P_{ik}>0$）。令其为零会破坏加总限制，并在模拟实验室里得到一个不为零的份额变化之和。",
              "When the outside shock is independent of product shocks with the same distribution, the outside share responds to inside prices ($\\frac{\\partial P_{i0}}{\\partial p_{km}}=\\alpha P_{i0}P_{ik}>0$). Setting it to zero breaks the adding-up restriction and yields a nonzero sum of share changes in the simulated laboratory."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.9（推导）** 从条件于 $\\theta_2$ 的二次 GMM 准则 $Q_N(\\theta_2)=\\bar g_N(\\theta_2)^{\\top}W\\bar g_N(\\theta_2)$ 的一阶条件推导 $\\widehat\\theta_1(\\theta_2)=\\left(X_1^{\\top}ZWZ^{\\top}X_1\\right)^{-1}X_1^{\\top}ZWZ^{\\top}\\delta(\\theta_2)$。",
            "en": "**7.9 (Derivation)** Derive $\\widehat\\theta_1(\\theta_2)=\\left(X_1^{\\top}ZWZ^{\\top}X_1\\right)^{-1}X_1^{\\top}ZWZ^{\\top}\\delta(\\theta_2)$ from the first-order condition of the quadratic GMM criterion conditional on $\\theta_2$."
          },
          [
            [
              "记 $\\bar g_N=\\frac{1}{N}Z^{\\top}[\\delta-X_1\\theta_1]$（略去 $\\theta_2$）。$Q_N=\\bar g_N^{\\top}W\\bar g_N$ 对 $\\theta_1$ 的一阶条件为 $\\frac{\\partial Q_N}{\\partial\\theta_1}=2\\left(\\frac{\\partial\\bar g_N}{\\partial\\theta_1^{\\top}}\\right)^{\\top}W\\bar g_N=0$，其中 $\\frac{\\partial\\bar g_N}{\\partial\\theta_1^{\\top}}=-\\frac{1}{N}Z^{\\top}X_1$。代入得 $-\\frac{2}{N}X_1^{\\top}ZW\\bar g_N=0$，即 $X_1^{\\top}ZWZ^{\\top}(\\delta-X_1\\theta_1)=0$。$W$ 对称正定且设定使 $X_1^{\\top}ZWZ^{\\top}X_1$ 可逆，解得 $\\widehat\\theta_1=(X_1^{\\top}ZWZ^{\\top}X_1)^{-1}X_1^{\\top}ZWZ^{\\top}\\delta$。注意这是**条件于 $\\theta_2$** 的线性 GMM 解：外层只在 $\\theta_2$ 上搜索，每次求值都要先反演出 $\\delta(\\theta_2)$。",
              "Write $\\bar g_N=\\frac{1}{N}Z^{\\top}[\\delta-X_1\\theta_1]$ (suppressing $\\theta_2$). The first-order condition of $Q_N=\\bar g_N^{\\top}W\\bar g_N$ in $\\theta_1$ is $\\frac{\\partial Q_N}{\\partial\\theta_1}=2\\left(\\frac{\\partial\\bar g_N}{\\partial\\theta_1^{\\top}}\\right)^{\\top}W\\bar g_N=0$ with $\\frac{\\partial\\bar g_N}{\\partial\\theta_1^{\\top}}=-\\frac{1}{N}Z^{\\top}X_1$. Substituting gives $-\\frac{2}{N}X_1^{\\top}ZW\\bar g_N=0$, that is, $X_1^{\\top}ZWZ^{\\top}(\\delta-X_1\\theta_1)=0$. Since $W$ is symmetric positive definite and the specification makes $X_1^{\\top}ZWZ^{\\top}X_1$ invertible, solve for $\\widehat\\theta_1=(X_1^{\\top}ZWZ^{\\top}X_1)^{-1}X_1^{\\top}ZWZ^{\\top}\\delta$. This is the **conditional-on-$\\theta_2$** linear GMM solution: the outer step searches only over $\\theta_2$, and each evaluation first inverts shares to obtain $\\delta(\\theta_2)$.",
              true,
              "对 $\\theta_1$ 求导会带出 $X_1^{\\top}ZWZ^{\\top}X_1$ 这一矩阵，从而把高维搜索降成只在 $\\theta_2$ 上的低维搜索——这就是“剖出”线性参数的意义。",
              "Differentiating in $\\theta_1$ produces the matrix $X_1^{\\top}ZWZ^{\\top}X_1$, which reduces a high-dimensional search to a low-dimensional one over $\\theta_2$ alone — the point of profiling out the linear parameters."
            ],
            [
              "一阶条件应给出 $\\widehat\\theta_1=(Z^{\\top}X_1)^{-1}Z^{\\top}\\delta$，即两阶段最小二乘。",
              "The first-order condition should give $\\widehat\\theta_1=(Z^{\\top}X_1)^{-1}Z^{\\top}\\delta$, namely two-stage least squares.",
              false,
              "那是把权重矩阵取为 $W=(Z^{\\top}Z)^{-1}$（或恰好识别）时的特殊情形。一般 $W$ 下必须保留 $W$ 两侧的结构 $X_1^{\\top}ZWZ^{\\top}X_1$；漏掉 $W$ 会改变估计量，并丢掉两步 GMM 的权重选择。",
              "That is the special case $W=(Z^{\\top}Z)^{-1}$ (or exact identification). For general $W$ the structure $X_1^{\\top}ZWZ^{\\top}X_1$ with $W$ on both sides must be retained; dropping $W$ changes the estimator and discards the weight choice of two-step GMM."
            ],
            [
              "因为 $Q_N$ 是二次型，最小点应满足 $X_1^{\\top}\\delta=0$。",
              "Because $Q_N$ is quadratic, the minimizer should satisfy $X_1^{\\top}\\delta=0$.",
              false,
              "把准则对 $\\theta_1$ 求导会带出 $X_1^{\\top}ZWZ^{\\top}X_1$ 这一矩阵，而不是 $X_1^{\\top}$ 单独作用；$X_1^{\\top}\\delta=0$ 既没有量纲正确性，也不是任何权重下的矩条件。",
              "Differentiating the criterion in $\\theta_1$ produces the matrix $X_1^{\\top}ZWZ^{\\top}X_1$, not $X_1^{\\top}$ acting alone; $X_1^{\\top}\\delta=0$ is neither dimensionally correct nor a moment condition under any weight."
            ],
            [
              "需要先对 $\\theta_2$ 做一次外层优化，才能得到 $\\widehat\\theta_1$ 的闭式。",
              "One must first run the outer optimization over $\\theta_2$ before $\\widehat\\theta_1$ has a closed form.",
              false,
              "反过来：$\\widehat\\theta_1(\\theta_2)$ 对**每个固定** $\\theta_2$ 都有闭式，外层优化只在 $\\theta_2$ 上进行。这正是把线性参数剖出去的收益。",
              "The reverse holds: $\\widehat\\theta_1(\\theta_2)$ has a closed form at **every fixed** $\\theta_2$, and the outer optimization runs over $\\theta_2$ only. That is the benefit of profiling out the linear parameters."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.10（推导）** 从市场份额方程 $s_m(\\delta_m(\\theta_2),\\theta_2)=s_m^{obs}$ 推导 $\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=-\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}$。",
            "en": "**7.10 (Derivation)** Derive $\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=-\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}$ from the market-share equations."
          },
          [
            [
              "把 $s_m(\\delta_m(\\theta_2),\\theta_2)=s_m^{obs}$ 对 $\\theta_2^{\\top}$ 求全导数。右端不依赖 $\\theta_2$，故 $0=\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}+\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}$（链式法则：第一项是 $J_m\\times J_m$ 的份额 Jacobian 乘以 $J_m\\times\\dim\\theta_2$ 的导数矩阵，第二项是保持 $\\delta$ 不变时份额对 $\\theta_2$ 的直接偏导）。在份额 Jacobian 非奇异时左乘其逆，得 $\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=-\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}$。它把“反演出的 $\\delta$ 随 $\\theta_2$ 的变化”分解为份额对 $\\delta$ 的敏感度与份额对异质性参数的直接敏感度两部分。有限差分可以检验它，但步长与压缩容差都会进入检验。",
              "Differentiate $s_m(\\delta_m(\\theta_2),\\theta_2)=s_m^{obs}$ totally with respect to $\\theta_2^{\\top}$. The right-hand side does not depend on $\\theta_2$, so $0=\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}+\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}$ (chain rule: the first term is the $J_m\\times J_m$ share Jacobian times the $J_m\\times\\dim\\theta_2$ derivative matrix, the second the direct partial of shares in $\\theta_2$ holding $\\delta$ fixed). When the share Jacobian is nonsingular, premultiply by its inverse to get $\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=-\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}$. It decomposes the movement of the inverted $\\delta$ into the sensitivity of shares to $\\delta$ and their direct sensitivity to the heterogeneity parameters. Finite differences can check it, but the step size and the contraction tolerance then enter the check.",
              true,
              "约束是等号，但 $\\delta$ 与 $\\theta_2$ 的作用方向相反：$\\theta_2$ 增大若直接抬高份额，$\\delta$ 必须下调以抵消，所以逆矩阵前有负号；乘法顺序也必须从左边消去份额 Jacobian。",
              "The constraint is an equality, but $\\delta$ and $\\theta_2$ act in opposite directions: if a higher $\\theta_2$ directly raises shares, $\\delta$ must fall to offset it, which is the minus sign; the multiplication order must eliminate the share Jacobian from the left."
            ],
            [
              "符号应为正，因为模型份额必须继续等于观测份额。",
              "The sign should be positive, because model shares must keep equalling observed shares.",
              false,
              "约束是等号，但方向相反：$\\theta_2$ 增大若直接抬高份额，$\\delta$ 必须下调以抵消，故逆矩阵前有负号。正号会使份额方程求导后无法闭合。",
              "The constraint is an equality, but the directions are opposite: if a higher $\\theta_2$ directly raises shares, $\\delta$ must decrease to offset it, hence the minus sign. A positive sign leaves the differentiated share equation unbalanced."
            ],
            [
              "应为 $\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}$。",
              "It should be $\\frac{\\partial\\delta_m}{\\partial\\theta_2^{\\top}}=\\frac{\\partial s_m}{\\partial\\theta_2^{\\top}}\\left(\\frac{\\partial s_m}{\\partial\\delta_m^{\\top}}\\right)^{-1}$.",
              false,
              "矩阵乘法的左右顺序错了：要解出 $\\frac{\\partial\\delta}{\\partial\\theta_2^{\\top}}$，必须在等式左侧乘**份额 Jacobian 的逆**（维度 $J_m\\times J_m$），即从左边消去 $\\frac{\\partial s}{\\partial\\delta^{\\top}}$。右侧乘法顺序在非标量下不成立。",
              "The order of matrix multiplication is wrong: to solve for $\\frac{\\partial\\delta}{\\partial\\theta_2^{\\top}}$ one must premultiply by the **inverse share Jacobian** (of dimension $J_m\\times J_m$), eliminating $\\frac{\\partial s}{\\partial\\delta^{\\top}}$ on the left. The reversed order fails for non-scalar matrices."
            ],
            [
              "该公式要求份额 Jacobian 半正定，而不是非奇异。",
              "The formula requires the share Jacobian to be positive semidefinite rather than nonsingular.",
              false,
              "求解线性方程组需要可逆（非奇异）；半正定只是一类符号性质，并不排除奇异。若 Jacobian 奇异，需要其他识别或选解论证，公式本身无法给出唯一导数。",
              "Solving a linear system needs invertibility (nonsingularity); positive semidefiniteness is a sign property and does not exclude singularity. If the Jacobian is singular, additional identification or selection arguments are needed, and the formula alone gives no unique derivative."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.11（推导）** 推导多产品一阶条件 $s_{jm}(p_m)+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}(p_m)}{\\partial p_{jm}}=0$，并堆叠得到 $p_m-c_m=\\Omega_m(p_m)^{-1}s_m(p_m)$。",
            "en": "**7.11 (Derivation)** Derive the multiproduct first-order condition $s_{jm}(p_m)+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}(p_m)}{\\partial p_{jm}}=0$ and stack it to obtain $p_m-c_m=\\Omega_m(p_m)^{-1}s_m(p_m)$."
          },
          [
            [
              "厂商 $f$ 的可变利润为 $\\pi_{fm}(p_m)=H_m\\sum_{j\\in\\mathcal J_{fm}}(p_{jm}-c_{jm})s_{jm}(p_m)$。对 $j\\in\\mathcal J_{fm}$ 求导（$H_m>0$ 为常数）：$\\frac{\\partial\\pi_{fm}}{\\partial p_{jm}}=H_m\\left[s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}}{\\partial p_{jm}}\\right]=0$，消去 $H_m$ 即得 FOC。**堆叠**：定义 $\\Omega_{jk,m}:=-\\ind\\{f(j,m)=f(k,m)\\}\\frac{\\partial s_{km}}{\\partial p_{jm}}$，则对每个 $j$，$s_{jm}=\\sum_k\\Omega_{jk,m}(p_{km}-c_{km})$，写成向量形式 $s_m=\\Omega_m(p_m-c_m)$；$\\Omega_m$ 非奇异时左乘 $\\Omega_m^{-1}$ 得 $p_m-c_m=\\Omega_m(p_m)^{-1}s_m(p_m)$。指标函数只让同一厂商拥有的产品进入求和：竞争对手的价格由对手自己选择，不进入本厂商的一阶条件，这正是所有权映射进入定价方程的方式。",
              "Firm $f$’s variable profit is $\\pi_{fm}(p_m)=H_m\\sum_{j\\in\\mathcal J_{fm}}(p_{jm}-c_{jm})s_{jm}(p_m)$. Differentiating in $p_{jm}$ for $j\\in\\mathcal J_{fm}$ ($H_m>0$ constant) gives $\\frac{\\partial\\pi_{fm}}{\\partial p_{jm}}=H_m\\left[s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}}{\\partial p_{jm}}\\right]=0$, and cancelling $H_m$ gives the first-order condition. **Stacking.** Define $\\Omega_{jk,m}:=-\\ind\\{f(j,m)=f(k,m)\\}\\frac{\\partial s_{km}}{\\partial p_{jm}}$; then for each $j$, $s_{jm}=\\sum_k\\Omega_{jk,m}(p_{km}-c_{km})$, or in vector form $s_m=\\Omega_m(p_m-c_m)$. When $\\Omega_m$ is nonsingular, premultiply by $\\Omega_m^{-1}$ to obtain $p_m-c_m=\\Omega_m(p_m)^{-1}s_m(p_m)$. The indicator lets only products the same firm owns enter the sum: rival prices are chosen by rivals and do not enter this firm’s first-order condition — exactly how the ownership map enters the pricing equation.",
              true,
              "指标函数把“同一厂商拥有的产品”写进利润，从而进入 $\\Omega_m$；自身导数对 $k=j$ 为负，取负号后 $\\Omega_m$ 的对角为正，符合加成与需求斜率倒数成正比的经济学直觉。",
              "The indicator writes “products the same firm owns” into profit and hence into $\\Omega_m$; the own derivative is negative for $k=j$, so the minus sign makes $\\Omega_m$’s diagonal positive, matching the intuition that markups are inversely related to demand slopes."
            ],
            [
              "求和应对市场内所有产品进行，因为所有产品都通过需求相互作用。",
              "The sum should run over all products in the market, because all products interact through demand.",
              false,
              "需求上确实相互作用，但**利润**只对同一厂商拥有的产品内部化；竞争对手的价格由对手自己选择，不进入本厂商的一阶条件。去掉指标函数相当于假设完全合谋，会系统性改变加成与隐含成本。",
              "Products do interact through demand, but **profit** internalizes only products the same firm owns; rival prices are chosen by rivals and do not enter this firm’s first-order condition. Dropping the indicator assumes full collusion and systematically changes markups and implied costs."
            ],
            [
              "定义 $\\Omega_{jk,m}=+\\ind\\{f(j,m)=f(k,m)\\}\\frac{\\partial s_{km}}{\\partial p_{jm}}$，符号无关紧要。",
              "Define $\\Omega_{jk,m}=+\\ind\\{f(j,m)=f(k,m)\\}\\frac{\\partial s_{km}}{\\partial p_{jm}}$; the sign does not matter.",
              false,
              "符号决定能否得到 $p-c=\\Omega^{-1}s$。自身导数对 $k=j$ 为负，取负号后 $\\Omega$ 的对角为正；符号写反会得到 $p-c=-\\Omega^{-1}s$，即加成变成负数。",
              "The sign determines whether $p-c=\\Omega^{-1}s$ follows. The own derivative is negative at $k=j$, so the minus sign makes $\\Omega$’s diagonal positive; reversing it gives $p-c=-\\Omega^{-1}s$, that is, negative markups."
            ],
            [
              "一阶条件在角点解也应写成等式。",
              "The first-order condition should still be an equality at a corner solution.",
              false,
              "推导假设内点解，因此一阶条件取等号；若价格处于角点（例如定价受约束），条件变成不等式或带乘子的形式，直接用 $p-c=\\Omega^{-1}s$ 会给出错误的隐含成本。",
              "The derivation assumes an interior solution, so the condition is an equality; at a corner (for instance a binding price constraint) it becomes an inequality or a condition with multipliers, and using $p-c=\\Omega^{-1}s$ directly gives wrong implied costs."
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
            "zh": "**7.12（计算与可复现性）** 运行 `tests/python/test_ch10_blp.py`，把每条断言对应到本章的一个方程，并记录数值容差。",
            "en": "**7.12 (Computation and reproducibility)** Run `tests/python/test_ch10_blp.py`. Match each assertion to an equation in this chapter and record the numerical tolerance."
          },
          [
            [
              "对应关系与容差：(1) **概率加总** $|\\sum_j s_j+s_0-1|<10^{-13}$，对应条件概率与加总份额方程 $s_{jm}=\\int P_{ijm}\\,dF$；(2) **份额反演还原 $\\delta$**：$\\max|\\widehat\\delta-\\delta_{true}|<2\\times10^{-10}$，且压缩的最大对数份额残差 $<2\\times10^{-13}$，对应不动点与份额拟合命题；(3) **解析价格 Jacobian 对照中心差分**（步长 $h=10^{-6}$）：$\\max|\\text{analytic}-\\text{numeric}|<2\\times10^{-8}$，加总限制 $\\max|\\sum_j\\frac{\\partial s_j}{\\partial p_k}+\\frac{\\partial s_0}{\\partial p_k}|<2\\times10^{-8}$，且自身导数对角为负——分别对应交叉/自身导数方程与加总限制；(4) **加成反演还原成本**：最大一阶条件残差 $<10^{-9}$，$\\max|\\widehat c-c|<2\\times10^{-9}$，对应 $c_m=p_m-\\Omega_m^{-1}s_m$；(5) **合并重定价**：合并前后一阶残差均 $<10^{-9}$，两个合并产品价格上升，且 $\\max|p_{post}-p_{pre}|>10^{-4}$，对应合并不动点方程。报告应逐条写出“断言—方程—容差”三列，而不是只报“测试通过”。",
              "The matching and tolerances: (1) **probability adding-up**, $|\\sum_j s_j+s_0-1|<10^{-13}$, against the conditional probability and aggregate share $s_{jm}=\\int P_{ijm}\\,dF$; (2) **share inversion recovering $\\delta$**, $\\max|\\widehat\\delta-\\delta_{true}|<2\\times10^{-10}$ with a maximum log-share residual below $2\\times10^{-13}$, against the fixed-point and share-fit proposition; (3) **the analytic price Jacobian against a centered difference** (step $h=10^{-6}$), $\\max|\\text{analytic}-\\text{numeric}|<2\\times10^{-8}$, the adding-up check $\\max|\\sum_j\\frac{\\partial s_j}{\\partial p_k}+\\frac{\\partial s_0}{\\partial p_k}|<2\\times10^{-8}$, and a negative own-derivative diagonal, against the cross/own derivative equations and the adding-up restriction; (4) **markup inversion recovering costs**, maximum first-order residual below $10^{-9}$ and $\\max|\\widehat c-c|<2\\times10^{-9}$, against $c_m=p_m-\\Omega_m^{-1}s_m$; (5) **merger repricing**, first-order residuals below $10^{-9}$ before and after, both merged prices rising, and $\\max|p_{post}-p_{pre}|>10^{-4}$, against the merger fixed point. The report should give three columns — assertion, equation, tolerance — rather than “tests passed”.",
              true,
              "解析：要把每条断言锚定到具体方程并记录容差。(1) 概率加总 $|\\sum_j s_j+s_0-1|<10^{-13}$ 对应 $s_{jm}=\\int P_{ijm}\\,dF$。(2) 份额反演还原 $\\delta$，$\\max|\\widehat\\delta-\\delta_{true}|<2\\times10^{-10}$、最大对数份额残差低于 $2\\times10^{-13}$，对应不动点与份额拟合命题。(3) 解析价格 Jacobian 对中心差分（步长 $h=10^{-6}$），$\\max|\\text{analytic}-\\text{numeric}|<2\\times10^{-8}$，加总检验也低于 $2\\times10^{-8}$，且自身导数对角为负，对应交叉/自身导数方程与加总限制。(4) 加成反演还原成本，最大一阶条件残差低于 $10^{-9}$、$\\max|\\widehat c-c|<2\\times10^{-9}$，对应 $c_m=p_m-\\Omega_m^{-1}s_m$。(5) 合并重定价前后一阶残差均低于 $10^{-9}$，两个合并产品价格上升，$\\max|p_{post}-p_{pre}|>10^{-4}$，对应合并不动点方程。结论：容差决定断言在什么意义上是“相等”，报告应写成“断言—方程—容差”三列。选项 1 认为测试通过就够，但 $10^{-13}$ 与 $10^{-4}$ 传递的信心完全不同；选项 2 把反演断言当成识别，而反演是**实现恒等式**、不识别 $\\theta_2$；选项 3 把合并测试中价格上升当成经验合并效应，它其实来自模拟数据与声明的需求、成本、所有权与静态 Bertrand 闭合。",
              "The task is to anchor each assertion to a specific equation and to record its tolerance. (1) Probability adding-up, $|\\sum_j s_j+s_0-1|<10^{-13}$, against $s_{jm}=\\int P_{ijm}\\,dF$. (2) Share inversion recovering $\\delta$, $\\max|\\widehat\\delta-\\delta_{true}|<2\\times10^{-10}$ with a maximum log-share residual below $2\\times10^{-13}$, against the fixed-point and share-fit proposition. (3) The analytic price Jacobian against a centered difference with step $h=10^{-6}$, $\\max|\\text{analytic}-\\text{numeric}|<2\\times10^{-8}$, the adding-up check below $2\\times10^{-8}$, and a negative own-derivative diagonal, against the cross and own derivative equations and the adding-up restriction. (4) Markup inversion recovering costs, maximum first-order residual below $10^{-9}$ and $\\max|\\widehat c-c|<2\\times10^{-9}$, against $c_m=p_m-\\Omega_m^{-1}s_m$. (5) Merger repricing with first-order residuals below $10^{-9}$ before and after, both merged prices rising, and $\\max|p_{post}-p_{pre}|>10^{-4}$, against the merger fixed point. Conclusion: the tolerance fixes in what sense an assertion counts as equal, so the report should give three columns — assertion, equation, tolerance. Option 1 says passing is enough, yet $10^{-13}$ and $10^{-4}$ convey very different confidence; option 2 treats the inversion assertion as identification, although inversion is an implementation identity that does not identify $\\theta_2$; option 3 reads the merger test's price increase as an empirical merger estimate, when it follows from the simulated data and the declared closure."
            ],
            [
              "测试通过即可，无需记录容差，因为容差只是实现细节。",
              "Passing the tests is enough; tolerances need not be recorded, since they are implementation details.",
              false,
              "容差决定了断言的强度：$10^{-13}$ 与 $10^{-4}$ 传递的信心完全不同。把容差当细节，就无法判断某个失败是舍入噪声还是真正的实现错误，也无法与他人复现比较。",
              "The tolerance determines the strength of an assertion: $10^{-13}$ and $10^{-4}$ convey very different confidence. Treating tolerances as details makes it impossible to tell whether a failure is rounding noise or a genuine implementation error, or to compare with others’ reproductions."
            ],
            [
              "份额反演的断言检验的是识别，因为反演还原了 $\\delta$。",
              "The share-inversion assertion tests identification, because it recovers $\\delta$.",
              false,
              "反演断言检验的是**实现恒等式**：给定目标份额，压缩映射应还原出使模型份额等于目标的 $\\delta$。它不识别 $\\theta_2$——对每个候选异质性参数都存在这样的 $\\delta$。",
              "The inversion assertion tests an **implementation identity**: given target shares, the contraction should recover a $\\delta$ making model shares equal the targets. It does not identify $\\theta_2$ — such a $\\delta$ exists for every candidate heterogeneity parameter."
            ],
            [
              "合并测试中价格上升本身是对合并效应的经验估计。",
              "The price increase in the merger test is itself an empirical estimate of the merger effect.",
              false,
              "该测试在模拟数据与声明的需求、成本、所有权与静态 Bertrand 闭合下运行，价格上升是这些设定共同作用的结果，不是对任何观测市场的合并估计；它检验的是均衡求解器的一阶残差与重定价实现。",
              "The test runs on simulated data under the declared demand, costs, ownership, and static Bertrand closure; the price increase results from those settings and is not a merger estimate for any observed market. It tests the equilibrium solver’s first-order residual and the repricing implementation."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.13（计算与可复现性）** 用声明的种子与 8,000 次抽样复现模拟实验室的转移图。验证每个模型都匹配全部四个基线份额，且每个份额变化向量之和为零。",
            "en": "**7.13 (Computation and reproducibility)** Reproduce the diversion figure from the declared seed and 8,000 draws. Verify that each model matches all four baseline shares and that each vector of share changes sums to zero."
          },
          [
            [
              "复现时固定种子与 $R=8{,}000$ 个确定性中点正态分位（不重新抽样），对 $\\sigma=0$ 与 $\\sigma=1.5$ 两个模型分别反演出各自的 $\\delta$，使模型份额匹配目标内部份额 $(0.25,0.25,0.20)$ 与外部份额 $0.30$——即四个份额（含外部）都在求解容差内相等，这验证的是反演恒等式，而非替代模式。然后把产品 2 的平均效用下调 $0.6$，比较份额变化：同质模型为产品 2 损失 $9.54$、外部 $+3.81$、产品 1 $+3.18$、产品 3 $+2.54$；随机系数模型（$\\sigma=1.5$）为产品 2 损失 $8.91$、外部 $+2.81$、产品 1 $+2.34$、产品 3 $+3.75$（单位均为百分点，$R=8{,}000$）。加总检验要求每个向量之和为零：由于份额之和恒为 1，未四舍五入的计算结果应严格相加为零；按两位小数报告的数值只能达到报告精度（同质模型 $3.81+3.18+2.54=9.53$ 对 $9.54$，随机系数模型 $2.81+2.34+3.75=8.90$ 对 $8.91$），差异来自四舍五入而非模型。报告要分别给出原始残差与舍入后的加总。",
              "Fix the seed and the $R=8{,}000$ deterministic midpoint normal quantiles (no resampling), and for each model, $\\sigma=0$ and $\\sigma=1.5$, invert to its own $\\delta$ so that model shares match the inside targets $(0.25,0.25,0.20)$ and outside share $0.30$ — all four shares, including the outside, agree within solver tolerance, verifying the inversion identity rather than the substitution pattern. Then lower Product 2’s mean utility by $0.6$ and compare share changes: the homogeneous model loses $9.54$ for Product 2 with outside $+3.81$, Product 1 $+3.18$, Product 3 $+2.54$; the random-coefficients model ($\\sigma=1.5$) loses $8.91$ for Product 2 with outside $+2.81$, Product 1 $+2.34$, Product 3 $+3.75$ (all in percentage points, $R=8{,}000$). The adding-up check requires each vector to sum to zero: since shares always sum to one, the unrounded computation sums to exactly zero; values reported to two decimals can only agree to reporting precision (homogeneous: $3.81+3.18+2.54=9.53$ against $9.54$; random coefficients: $2.81+2.34+3.75=8.90$ against $8.91$), the difference being rounding rather than model. Report the raw residual and the rounded sum separately.",
              true,
              "反演让两个模型都精确匹配同一组基线份额（连同外部份额），所以能区分它们的只有份额变化向量：随机系数模型把更多失去的份额送往特征上更接近的产品 3。未舍入的份额变化之和严格为零，两位小数的 $0.01$ 差异只是报告精度的产物。",
              "Inversion lets both models match the same baseline shares exactly (including the outside), so only the share-change vectors distinguish them: the random-coefficients model sends more of the lost share to Product 3, which is closer in characteristic space. Unrounded share changes sum to exactly zero; the $0.01$ gap in two-decimal reporting is a reporting artefact."
            ],
            [
              "两个模型匹配相同份额，说明它们对失去份额的去向也应给出一致答案。",
              "Both models match the same shares, so they must agree on where the lost share goes.",
              false,
              "相同份额只说明每个模型都找到了匹配观测份额的 $\\delta$；替代由导数决定，取决于 $\\mu_{ijm}$ 的分布。实验室的全部意义正是展示：相同基线份额可以对应不同的替代模式。",
              "Matching shares only means each model found a $\\delta$ reproducing the observed shares; substitution is governed by derivatives and hence by the distribution of $\\mu_{ijm}$. The whole point of the laboratory is that the same baseline shares can support different substitution patterns."
            ],
            [
              "份额变化之和不为零，说明存在数值错误或模型设定错误。",
              "A nonzero sum of share changes indicates a numerical or specification error.",
              false,
              "未舍入结果之和严格为零（概率加总恒等式），两位小数报告中的 $0.01$ 差异来自四舍五入。若原始结果之和确实不为零，那才是求解或积分实现的问题；报告应区分这两层。",
              "Unrounded results sum to exactly zero (the probability adding-up identity); the $0.01$ gap in two-decimal reporting comes from rounding. A genuinely nonzero raw sum would indicate a solver or integration implementation problem; the report should distinguish the two layers."
            ],
            [
              "为了比较两个模型，应让它们使用各自重新抽取的模拟样本。",
              "To compare the two models, each should use its own freshly drawn simulation sample.",
              false,
              "不同抽样会让两个模型的差异混入积分噪声，无法把差异归因于替代模式。正确做法是固定同一组 $R=8{,}000$ 抽样，让唯一的差异来自 $\\sigma$ 与各自反演出的 $\\delta$。",
              "Different draws mix integration noise into the comparison and prevent attributing the difference to substitution. Fix the same $R=8{,}000$ draws so that the only difference comes from $\\sigma$ and each model’s inverted $\\delta$."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.14（计算与可复现性）** 用 500、2,000 与 32,000 个固定抽样重复模拟实验室。把压缩残差与数值积分造成的变化**分开**报告。",
            "en": "**7.14 (Computation and reproducibility)** Repeat the simulated lab with 500, 2,000, and 32,000 fixed draws. Report the contraction residual separately from variation caused by numerical integration."
          },
          [
            [
              "三类量必须分开。(1) **压缩残差**：每次反演终止时的 $\\max_j|\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)|$，它度量线性求解的精度，与 $R$ 无关（由容差与压缩模决定）；报告应确认它在三档 $R$ 下都低于声明容差。(2) **积分变化**：同一组 $\\delta$ 下，不同 $R$ 给出的份额或反事实份额与 32,000 档（参考）之间的差异；它应随 $R$ 增大而缩小，量级约 $O(R^{-\\frac{1}{2}})$（用确定性中点分位时通常更平滑），并可用 500 与 2,000 的差值估计收敛阶。(3) **经济结论**：三档下两模型的份额变化向量与转移模式是否保持定性一致（例如随机系数模型是否仍把更多份额送往产品 3）。报告要按“残差 / 积分 / 结论”三行分列，并说明抽样如何固定（同一种子、同一组分位，在两个 $\\theta_2$ 与两次干预间保持不变），否则“积分变化”会与抽样噪声混在一起。",
              "Separate three quantities. (1) **Contraction residual:** at each inversion, $\\max_j|\\log s_{jm}^{obs}-\\log s_{jm}(\\delta_m,\\theta_2)|$, which measures the accuracy of the linear solve and is independent of $R$ (set by the tolerance and the contraction modulus); confirm it lies below the declared tolerance at all three $R$. (2) **Integration variation:** at the same $\\delta$, the difference between shares or counterfactual shares at each $R$ and the 32,000-draw reference; it should shrink as $R$ grows, roughly like $O(R^{-\\frac{1}{2}})$ (smoother with deterministic midpoint quantiles), and the gap between 500 and 2,000 estimates the rate. (3) **Economic conclusion:** whether the two models’ share-change vectors and diversion pattern stay qualitatively consistent across settings (for instance, whether the random-coefficients model still sends more of the lost share to Product 3). Report the three rows — residual, integration, conclusion — separately, and state how draws were fixed (same seed, same quantile set, held fixed across both $\\theta_2$ and the two interventions); otherwise integration variation is confounded with simulation noise.",
              true,
              "压缩停止条件由容差与模决定，与 $R$ 无关；$R$ 改变的是被积分的份额函数。把二者分开，才能说明差异来自求解精度还是积分近似，并检验经济结论在什么精度上稳定。",
              "The contraction stopping condition is set by the tolerance and modulus independently of $R$; $R$ changes the share function being integrated. Separating them shows whether a difference comes from solver accuracy or integration, and at what precision the economic conclusion is stable."
            ],
            [
              "压缩残差随抽样数 $R$ 增大而减小，所以 $R$ 越大反演越准。",
              "The contraction residual falls as $R$ grows, so larger $R$ makes the inversion more accurate.",
              false,
              "在固定容差与模下，压缩停止条件与 $R$ 无关：份额函数是同一映射，迭代次数由 $\\kappa$ 决定。$R$ 改变的是被积分的份额函数本身（积分近似误差），不是线性求解的残差。把两者混为一谈会误判误差来源。",
              "With a fixed tolerance and modulus the stopping condition is independent of $R$: the same map is iterated and the iteration count is set by $\\kappa$. $R$ changes the share function being integrated (integration error), not the linear solve’s residual. Conflating them misattributes the error source."
            ],
            [
              "只要经济结论（例如转移模式）在三档下相同，就不必报告残差与积分差异。",
              "If the economic conclusion is the same at all three settings, residuals and integration differences need not be reported.",
              false,
              "结论一致可能是两处误差都很小，也可能是两处误差恰好互相抵消。报告残差与积分差异才能说明“一致”是在什么精度上得到的，这也是把数值不确定性写进政策报告的要求。",
              "Agreement may mean both errors are small, or that they happen to cancel. Reporting residual and integration differences shows at what precision the agreement holds, which is also required to put numerical uncertainty into a policy report."
            ],
            [
              "应在每档 $R$ 下重新抽取随机样本，以获得对积分误差的无偏估计。",
              "Each $R$ setting should redraw a random sample to get an unbiased estimate of integration error.",
              false,
              "重新抽样会使不同 $R$ 的比较包含不同随机噪声，掩盖 $R$ 的收敛效应，并使目标函数在优化中不稳定。确定性中点分位或固定种子抽样才能把积分误差与抽样噪声分开。",
              "Redrawing puts different random noise into the comparison across $R$, masking the convergence effect and destabilising the objective during optimization. Deterministic midpoint quantiles or a fixed-seed sample are what separate integration error from simulation noise."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.15（计算与可复现性）** 把特征向量换成 $x=(0,1,-1)$，重算随机系数模型的转移模式，并在**不使用基线份额**的前提下解释变化。",
            "en": "**7.15 (Computation and reproducibility)** Replace the characteristic vector with $x=(0,1,-1)$. Recompute the random-coefficients diversion pattern and explain the change without using baseline shares as the explanation."
          },
          [
            [
              "先用 $\\sigma=1.5$、固定 $R=8{,}000$ 与新的 $x=(0,1,-1)$ 重新反演，使模型份额仍匹配目标内部份额 $(0.25,0.25,0.20)$ 与外部份额 $0.30$——**基线份额因此没有变化**，不能用它解释任何差异。变化只能来自特征位置与口味分布：原来 $x=(0,1,1.25)$ 时产品 2（$x=1$）与产品 3（$x=1.25$）在特征空间里接近，所以失去了产品 2 份额的消费者更多流向产品 3（$3.75$ 对 $2.34$）；换成 $x=(0,1,-1)$ 后产品 3 位于 $-1$，与产品 2 的距离变为 $2$，而产品 1（$x=0$）距离产品 2 只有 $1$，于是产品 1 成为更近的替代品，流向产品 1 的份额应相对上升、流向产品 3 的份额应下降（模式相对原设定反转）。解释要用 $\\frac{\\partial s_j}{\\partial p_k}=\\int\\alpha P_{ij}P_{ik}\\,dF$：当两个产品的特征坐标接近时有更多消费者同时对两者赋予高概率，概率之积的积分更大，交叉导数与转移比更高。报告应给出新的份额变化向量与加总检验（原始值之和为零），并说明用的是同一组固定抽样。",
              "First re-invert with $\\sigma=1.5$, the fixed $R=8{,}000$ draws, and the new $x=(0,1,-1)$, keeping model shares at the inside targets $(0.25,0.25,0.20)$ and outside share $0.30$ — so **baseline shares do not change** and cannot explain any difference. The change can come only from characteristic location and the taste distribution: with $x=(0,1,1.25)$, Product 2 ($x=1$) and Product 3 ($x=1.25$) were close in characteristic space, so consumers lost by Product 2 moved disproportionately to Product 3 ($3.75$ against $2.34$). With $x=(0,1,-1)$, Product 3 sits at $-1$, at distance $2$ from Product 2, while Product 1 ($x=0$) is only $1$ away, so Product 1 becomes the closer substitute: diversion to Product 1 should rise relative to Product 3 (the pattern reverses relative to the original setting). The explanation uses $\\frac{\\partial s_j}{\\partial p_k}=\\int\\alpha P_{ij}P_{ik}\\,dF$: when two products’ characteristic coordinates are close, more consumers give both high probability, the integral of the probability product is larger, and the cross derivative and diversion ratio are higher. Report the new share-change vector, the adding-up check (raw values sum to zero), and the fact that the same fixed draws were used.",
              true,
              "解析：先用 $\\sigma=1.5$、固定 $R=8000$ 与新的 $x=(0,1,-1)$ 重新反演，使模型份额仍匹配内部目标 $(0.25,0.25,0.20)$ 与外部份额 $0.30$——**基线份额没有变化**，所以不能用它解释任何差异。差异只能来自特征位置与口味分布的交互：原设定 $x=(0,1,1.25)$ 下产品 2（$x=1$）与产品 3（$x=1.25$）在特征空间接近，失去产品 2 份额的消费者更多流向产品 3（$3.75$ 对 $2.34$）；换成 $x=(0,1,-1)$ 后产品 3 位于 $-1$，与产品 2 的距离变为 $2$，而产品 1（$x=0$）距产品 2 只有 $1$，于是产品 1 成为更近的替代品，流向产品 1 的份额应相对上升、流向产品 3 的份额应下降。机制由 $\\frac{\\partial s_j}{\\partial p_k}=\\int\\alpha P_{ij}P_{ik}\\,dF$ 给出：两个产品在 $x$ 上越接近，越多的消费者同时给两者高概率，概率之积的积分越大，交叉导数与转移比越高。结论：报告应给出新的份额变化向量与加总检验（原始值之和为零），并说明用的是同一组固定抽样。选项 1 归因于基线份额变化，但反演在任何 $x$ 下都匹配同一组目标；选项 2 说 $x$ 只线性进入效用、符号不影响替代，忽略了 $x^{\\top}\\Sigma\\nu_i$ 这一异质性渠道；选项 3 重新抽样会把特征变化与积分噪声混在一起。",
              "First re-invert with $\\sigma=1.5$, the fixed $R=8000$ draws, and the new $x=(0,1,-1)$, keeping model shares at the inside targets $(0.25,0.25,0.20)$ and the outside share $0.30$; the baseline shares therefore do not change and cannot explain anything. The difference can only come from characteristic location interacting with the taste distribution: under the original $x=(0,1,1.25)$, Product 2 at $x=1$ and Product 3 at $x=1.25$ were close, so consumers lost by Product 2 moved disproportionately to Product 3 ($3.75$ against $2.34$); with $x=(0,1,-1)$, Product 3 sits at $-1$ at distance $2$ from Product 2 while Product 1 at $x=0$ is only $1$ away, so Product 1 becomes the closer substitute and diversion to Product 1 should rise relative to Product 3. The mechanism is $\\frac{\\partial s_j}{\\partial p_k}=\\int\\alpha P_{ij}P_{ik}\\,dF$: the closer two products are in $x$, the more consumers give both high probability and the larger the integral of the probability product. Conclusion: report the new share-change vector, the adding-up check, and the use of the same fixed draws. Option 1 blames changed baseline shares, but inversion matches the same targets under any $x$; option 2 treats $x$ as a linear term irrelevant to substitution and misses the $x^{\\top}\\Sigma\\nu_i$ channel; option 3 redraws the sample and mixes the characteristic change with integration noise."
            ],
            [
              "因为新特征向量改变了基线份额，从而改变了转移。",
              "Because the new characteristic vector changes the baseline shares and hence diversion.",
              false,
              "反演会重新解出一个 $\\delta$，使模型份额**继续精确匹配**同一组目标份额 $(0.25,0.25,0.20)$ 与 $0.30$；基线份额在任何 $x$ 下都被匹配，因此它不是解释变量。差异来自特征位置如何与口味分布交互。",
              "Inversion solves for a new $\\delta$ so that model shares **continue to match** the targets $(0.25,0.25,0.20)$ and $0.30$; baseline shares are matched under any $x$ and cannot be the explanation. The difference comes from how characteristic location interacts with the taste distribution."
            ],
            [
              "因为 $x$ 只是线性地进入效用，符号改变不影响替代。",
              "Because $x$ enters utility only linearly, changing its sign does not affect substitution.",
              false,
              "$x$ 的符号与相对距离正是随机系数机制的核心：消费者对 $x$ 的偏好异质性通过 $x^{\\top}\\Sigma\\nu_i$ 进入，两个产品在 $x$ 上越接近，交叉概率之积的积分越大。把 $x$ 当成与替代无关的线性项，会错过本章的全部要点。",
              "The sign and relative distance in $x$ are central to the random-coefficients mechanism: taste heterogeneity enters through $x^{\\top}\\Sigma\\nu_i$, and the closer two products are in $x$, the larger the integral of the cross probability product. Treating $x$ as a linear term irrelevant to substitution misses the chapter’s main point."
            ],
            [
              "应重新抽取一组消费者样本，以匹配新的特征向量。",
              "One should redraw the consumer sample to match the new characteristic vector.",
              false,
              "重新抽样会把特征变化与积分噪声混在一起；正确的比较固定同一组 $R=8{,}000$ 抽样，让唯一变化来自 $x$（以及随之重新反演的 $\\delta$）。",
              "Redrawing mixes the characteristic change with integration noise; the correct comparison fixes the same $R=8{,}000$ draws so that the only change comes from $x$ (and the $\\delta$ re-inverted for it)."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.16（计算与可复现性）** 在二十个模拟市场上把 `code/ch10/blp.py` 的解析价格导数与中心有限差分比较，说明有限差分步长与份额积分规则。",
            "en": "**7.16 (Computation and reproducibility)** Compare analytic price derivatives in `code/ch10/blp.py` with centered finite differences over twenty simulated markets. State the finite-difference step and share-integration rule."
          },
          [
            [
              "对每个模拟市场、每个产品 $k$，在 $p_k\\pm h$ 处重算份额（每次都重新反演 $\\delta$，且**固定同一组积分抽样**），用 $D_h\\widehat s_j=\\frac{\\widehat s_j(p_k+h)-\\widehat s_j(p_k-h)}{2h}$ 与解析 Jacobian 比较，记录 $\\max_{j,k}|\\text{analytic}-\\text{numeric}|$。步长取与价格尺度成比例的值（例如 $h=\\max(|p_k|,1)\\cdot10^{-6}$，与测试文件中 $h=10^{-6}$ 的做法一致），并注意中心差分误差界 $\\frac{M}{6}h^2+\\frac{\\eta}{h}$：$h$ 太小会被份额求解容差与舍入主导，$h$ 太大则截断误差上升。份额积分规则必须写明：$R$ 个固定消费者类型（确定性中点分位或同一随机抽样），$s_{jm}=\\frac{1}{R}\\sum_r P_{rjm}$，且同一组抽样用于解析与差分两条路径。结果应在 $10^{-8}$ 量级内一致（与测试断言的容差相当）；若某个市场的差异偏大，先检查是否在 $p_k\\pm h$ 处没重新收敛压缩、或抽样未固定。",
              "For each simulated market and each product $k$, recompute shares at $p_k\\pm h$ — re-inverting $\\delta$ each time with the **same fixed integration draws** — and compare $D_h\\widehat s_j=\\frac{\\widehat s_j(p_k+h)-\\widehat s_j(p_k-h)}{2h}$ with the analytic Jacobian, recording $\\max_{j,k}|\\text{analytic}-\\text{numeric}|$. Choose a step proportional to the price scale (for example $h=\\max(|p_k|,1)\\cdot10^{-6}$, consistent with $h=10^{-6}$ in the test file), remembering the centered-difference bound $\\frac{M}{6}h^2+\\frac{\\eta}{h}$: too small an $h$ is dominated by the share-solver tolerance and rounding, too large an $h$ raises truncation error. The share-integration rule must be stated: $R$ fixed consumer types (deterministic midpoint quantiles or one fixed random sample), $s_{jm}=\\frac{1}{R}\\sum_r P_{rjm}$, with the same draws used on both the analytic and the difference path. Agreement should be at the $10^{-8}$ level, matching the test tolerance; if one market disagrees, first check whether the contraction was re-converged at $p_k\\pm h$ or whether the draws were held fixed.",
              true,
              "差分是对**份额**做的，因此每次扰动都要把内层 $\\delta$ 重新解到同一容差，并复用同一组积分抽样；否则测到的差异混入求解残差与积分噪声。写入步长与积分规则，读者才能判断 $10^{-8}$ 的一致来自实现正确而非误差抵消。",
              "The difference is taken on **shares**, so each perturbation must re-solve the inner $\\delta$ to the same tolerance and reuse the same integration draws; otherwise the measured difference mixes in solver residual and integration noise. Stating the step and the integration rule lets a reader see that the $10^{-8}$ agreement reflects a correct implementation rather than cancelling errors."
            ],
            [
              "步长越小越好，因为中心差分的截断误差是 $h^2$ 阶。",
              "Smaller steps are always better, because the centered difference has an $h^2$-order truncation error.",
              false,
              "截断误差确实随 $h^2$ 下降，但求值误差 $\\frac{\\eta}{h}$ 随 $h$ 减小而上升，总误差呈 U 形，最优步长约 $(3\\eta/M)^{1/3}$。此处 $\\eta$ 还包含份额压缩未完全收敛带来的误差，$h$ 太小会把求解残差当成导数误差。",
              "Truncation error does fall with $h^2$, but evaluation error $\\frac{\\eta}{h}$ rises as $h$ falls; the total is U-shaped with optimum about $(3\\eta/M)^{1/3}$. Here $\\eta$ also includes the share-contraction residual, so too small an $h$ mistakes solver residual for derivative error."
            ],
            [
              "差分时应在每个扰动点重新抽取积分样本，以获得独立的信息。",
              "The integration sample should be redrawn at each perturbed point for independent information.",
              false,
              "重新抽样会让差分同时包含积分噪声，使解析与数值导数的差异不可解释，甚至可能超过真实误差。检查导数必须在**同一组固定抽样**下比较，才能在相同份额函数上度量微分误差。",
              "Redrawing puts integration noise into the difference, making the gap between analytic and numerical derivatives uninterpretable and possibly larger than the true error. Checking a derivative requires the **same fixed draws** so that differentiation error is measured on one share function."
            ],
            [
              "只要记录最大绝对差，无需说明步长与积分规则。",
              "Recording the maximum absolute difference suffices; the step and integration rule need not be stated.",
              false,
              "有限差分误差界显式依赖 $h$、$\\eta$ 与 $M$，份额值也依赖 $R$ 与积分规则；不写明这些设定，读者无法判断 $10^{-8}$ 的一致是来自正确实现还是恰好抵消的误差，也无法复现。",
              "The finite-difference error bound depends explicitly on $h$, $\\eta$, and $M$, and share values depend on $R$ and the integration rule; without them a reader cannot tell whether the $10^{-8}$ agreement reflects a correct implementation or cancelling errors, nor reproduce it."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.17（计算与可复现性）** 从四条分散的价格向量出发求解模拟合并均衡，保存每条终止消息、最终一阶残差，以及被接受解之间的最大差异。",
            "en": "**7.17 (Computation and reproducibility)** Starting from four dispersed price vectors, solve the simulated merger equilibrium. Save every termination message, final first-order residual, and maximum difference across accepted solutions."
          },
          [
            [
              "对每条起点求解 $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$：外层迭代价格，内层在每次价格处反演份额并构造 $\\Omega_m^{cf}$，直到价格更新与一阶残差同时低于容差。逐条记录：起点、终点价格向量、终止消息（真正收敛、步长过小、迭代上限等）、最终一阶残差 $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}}{\\partial p_{jm}}|$、以及内层压缩残差。然后比较四条被接受解：取 $\\max_{a,b}\\|p_a-p_b\\|_\\infty$，并检查每条解是否真的满足同一组 FOC。若四条起点收敛到相同价格向量且在容差内满足 FOC，报告“该模拟设定下均衡解稳定”；若它们落到不同向量且各自残差都很小，则均衡不唯一（或存在多个解），必须把多个解一并报告，而不是静默挑一个。",
              "For each start, solve $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$: iterate on prices, inverting shares and constructing $\\Omega_m^{cf}$ at every price, until both the price update and the first-order residual fall below tolerance. Record for each run the start, the final price vector, the termination message (genuine convergence, step too small, iteration limit, …), the final first-order residual $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}}{\\partial p_{jm}}|$, and the inner contraction residual. Then compare the accepted solutions: compute $\\max_{a,b}\\|p_a-p_b\\|_\\infty$ and check that each satisfies the same first-order conditions. If all four starts reach the same price vector within tolerance, report that the equilibrium is stable in this simulated setting; if they reach different vectors with small residuals each, the equilibrium is not unique (or has multiple solutions), and all solutions must be reported rather than one chosen silently.",
              true,
              "解析：对每条起点求解 $p_m^{cf}=c_m+[\\Omega_m^{cf}(p_m^{cf})]^{-1}s_m(p_m^{cf})$，外层迭代价格，内层在每次价格处反演份额并构造 $\\Omega_m^{cf}$，直到价格更新与一阶残差同时低于容差；逐条记录起点、终点价格向量、终止消息（真正收敛、步长过小、迭代上限等）、最终一阶残差 $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\partial s_{km}/\\partial p_{jm}|$ 与内层压缩残差。再比较被接受解，取 $\\max_{a,b}\\|p_a-p_b\\|_\\infty$ 并核对每条解是否满足同一组一阶条件。结论：四条起点收敛到相同价格向量且 FOC 在容差内成立，才能报告“该模拟设定下均衡解稳定”；若它们落到不同向量而各自残差都很小，则均衡不唯一，必须把多个解一并报告。选项 1 见到“收敛”就取第一个价格向量，忽略了其他起点可能落到另一个同样满足 FOC 的解；选项 2 对不同解取平均，平均通常不满足任何一阶条件、也没有经济解释；选项 3 只在最终解处检查一次残差，但合并求解是价格与份额的联立不动点，中间份额未随价格重新反演就可能违反 FOC。",
              "For each start solve $p_m^{cf}=c_m+[\\Omega_m^{cf}(p_m^{cf})]^{-1}s_m(p_m^{cf})$, iterating on prices and, at each price, inverting shares and constructing $\\Omega_m^{cf}$ until the price update and the first-order residual are both below tolerance; record the start, the final price vector, the termination message, the final residual $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\partial s_{km}/\\partial p_{jm}|$, and the inner contraction residual. Then compare the accepted solutions with $\\max_{a,b}\\|p_a-p_b\\|_\\infty$ and check that each satisfies the same first-order conditions. Conclusion: only if all four starts reach the same price vector within tolerance may one report that the equilibrium is stable in this simulated setting; if they reach different vectors with small residuals, the equilibrium is not unique and all solutions must be reported. Option 1 takes the first converged price vector, although another start may reach a different solution that also satisfies the first-order conditions; option 2 averages distinct solutions, and an average typically satisfies no first-order condition and has no economic interpretation; option 3 checks the residual only once at the end, yet the merger solve is a simultaneous fixed point in prices and shares and shares must be re-inverted as prices move."
            ],
            [
              "只要求解器报“收敛”，就取第一次得到的价格向量作为合并结果。",
              "Once the solver reports convergence, take the first price vector as the merger result.",
              false,
              "“收敛”只说明该次迭代满足了某个停止规则；它不排除其他起点落到另一个同样满足 FOC 的解。多起点记录的意义正是暴露这种多重性；静默取一个会把均衡选择的歧义藏起来。",
              "“Convergence” only means this run met some stopping rule; it does not rule out another start reaching a different solution that also satisfies the first-order conditions. The point of multistart records is to expose that multiplicity; choosing one silently hides the equilibrium-selection ambiguity."
            ],
            [
              "若不同起点给出不同价格，应取平均作为稳健估计。",
              "If different starts give different prices, average them as a robust estimate.",
              false,
              "不同解之间的平均通常不满足任何一阶条件，既不是均衡也没有经济解释。正确做法是报告多重解（或给出选解依据），而不是用平均掩盖它们。",
              "The average of distinct solutions typically satisfies no first-order condition and is neither an equilibrium nor economically interpretable. Report the multiple solutions (or a selection argument) instead of hiding them behind an average."
            ],
            [
              "一阶残差只需在最终解处检查一次。",
              "The first-order residual need only be checked once at the final solution.",
              false,
              "合并求解是价格与份额的联立不动点；若中间步骤份额没有随价格重新反演，最终价格可能满足价格更新而违反 FOC。必须在最终解处显式核对 FOC，并报告内层份额残差。",
              "The merger solve is a simultaneous fixed point; if shares are not re-inverted as prices move, the final price can satisfy the price update while violating the first-order conditions. Check them explicitly at the final solution and report the inner share residual."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.18（计算与可复现性）** 设计一个端到端的模拟多市场 GMM 实验。报告必须区分真实 DGP、总体矩、样本估计量与计算估计量。",
            "en": "**7.18 (Computation and reproducibility)** Design an end-to-end simulated multi-market GMM experiment. Your report must distinguish the true DGP, the population moments, the sample estimator, and the computed estimator."
          },
          [
            [
              "**真实 DGP**：指定 $\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}$、$\\mu_{ijm}=x_{2,jm}^{\\top}\\Sigma\\nu_i$、I 型极值冲击、市场数 $M$、每个市场的产品数与工具 $z_{jm}$，以及价格如何由供给（例如静态 Bertrand–Nash 加上成本移动者）生成——这决定了 $\\xi$ 与 $p$ 的相关结构。**总体矩**：真参数处 $g(\\theta_0)=\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0$，它定义识别目标（需要秩条件与外生性）。**样本估计量**：$\\widehat\\theta_N$ 最小化 $\\bar g_N(\\theta_2)^{\\top}W\\bar g_N(\\theta_2)$，其中 $\\bar g_N=\\frac{1}{N}Z^{\\top}[\\delta(\\theta_2)-X_1\\widehat\\theta_1(\\theta_2)]$，$\\delta(\\theta_2)$ 由**精确**份额积分与精确压缩定义。**计算估计量**：$\\widetilde\\theta_{N,a_N}$ 用 $R$ 个固定抽样近似份额积分、用有限容差停止压缩、用带停止规则的优化器搜索 $\\theta_2$。报告要给出三条对照：(a) 跨模拟数据集 $\\widehat\\theta_N$ 的分布与偏差相对 $\\theta_0$；(b) 同一数据下 $\\widetilde\\theta_{N,a_N}-\\widehat\\theta_N$ 随 $a_N$ 细化的收敛路径；(c) 目标单位的误差（份额、转移、合并价格）相对抽样尺度 $N^{-\\frac{1}{2}}$ 的大小。这样就把识别、抽样与计算三层分开，避免把数值差异误读为识别失败。",
              "**True DGP.** Specify $\\delta_{jm}=x_{1,jm}^{\\top}\\beta-\\alpha p_{jm}+\\xi_{jm}$, $\\mu_{ijm}=x_{2,jm}^{\\top}\\Sigma\\nu_i$, Type I extreme-value shocks, the number of markets $M$, products per market, instruments $z_{jm}$, and how prices are generated by supply (say static Bertrand–Nash with cost shifters) — this fixes the correlation between $\\xi$ and $p$. **Population moments.** At the true parameter, $g(\\theta_0)=\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0$, which defines the identification target (requiring rank and exogeneity). **Sample estimator.** $\\widehat\\theta_N$ minimizes $\\bar g_N(\\theta_2)^{\\top}W\\bar g_N(\\theta_2)$ with $\\bar g_N=\\frac{1}{N}Z^{\\top}[\\delta(\\theta_2)-X_1\\widehat\\theta_1(\\theta_2)]$, where $\\delta(\\theta_2)$ is defined by an **exact** share integral and exact contraction. **Computed estimator.** $\\widetilde\\theta_{N,a_N}$ approximates the share integral with $R$ fixed draws, stops the contraction at a finite tolerance, and searches $\\theta_2$ with an optimizer that has its own stopping rule. Report three comparisons: (a) the distribution and bias of $\\widehat\\theta_N$ across simulated data sets relative to $\\theta_0$; (b) the convergence path of $\\widetilde\\theta_{N,a_N}-\\widehat\\theta_N$ at fixed data as $a_N$ is refined; (c) the error in target units (shares, diversion, merger prices) relative to the sampling scale $N^{-\\frac{1}{2}}$. This separates identification, sampling, and computation, and prevents numerical discrepancies from being misread as identification failure.",
              true,
              "三层对象必须分开：$\\theta_0$ 是 DGP 的真值，$\\widehat\\theta_N$ 是精确样本估计量，$\\widetilde\\theta_{N,a_N}$ 才带上 $R$、压缩容差与优化器停止规则。用 $\\widehat\\theta_N$ 作中间参照，才能把差异分解为抽样/识别与计算两部分。",
              "The three layers must be separated: $\\theta_0$ is the DGP’s true value, $\\widehat\\theta_N$ the exact sample estimator, and only $\\widetilde\\theta_{N,a_N}$ carries $R$, the contraction tolerance, and the optimizer’s stopping rule. Using $\\widehat\\theta_N$ as the intermediate reference decomposes the gap into sampling/identification and computation."
            ],
            [
              "模拟数据下 $\\theta_0$ 已知，所以只需报告 $\\widetilde\\theta_{N,a_N}$ 与 $\\theta_0$ 的差。",
              "Since $\\theta_0$ is known under simulation, only the gap between $\\widetilde\\theta_{N,a_N}$ and $\\theta_0$ needs reporting.",
              false,
              "这个差把抽样误差与计算误差混在一起：即使估计量无偏，有限的 $R$、压缩容差与优化器停止规则也会贡献偏差。必须用 $\\widehat\\theta_N$ 作中间参照，才能把差异分解为 $\\widetilde\\theta_{N,a_N}-\\widehat\\theta_N$（计算）与 $\\widehat\\theta_N-\\theta_0$（抽样/识别）。",
              "That gap mixes sampling and computation: even an unbiased estimator has bias from finite $R$, the contraction tolerance, and the optimizer’s stopping rule. The intermediate reference $\\widehat\\theta_N$ is needed to split the gap into $\\widetilde\\theta_{N,a_N}-\\widehat\\theta_N$ (computation) and $\\widehat\\theta_N-\\theta_0$ (sampling/identification)."
            ],
            [
              "总体矩 $g(\\theta_0)=0$ 一旦写出，估计量就自动识别了所有需求参数。",
              "Once the population moment $g(\\theta_0)=0$ is written, the estimator automatically identifies all demand parameters.",
              false,
              "矩条件还需要**相关变异**、所选设定的**秩条件**和工具对 $\\xi$ 的**外生性**。长工具列表并不保证识别；模拟实验应检验秩与第一阶段强度，并确认总体矩在 $\\theta_0$ 处确实为零。",
              "The moment condition additionally needs **relevant variation**, the **rank condition** for the chosen specification, and instrument **exogeneity** with respect to $\\xi$. A long instrument list is no guarantee; a simulated experiment should check rank and first-stage strength and confirm the population moment vanishes at $\\theta_0$."
            ],
            [
              "计算估计量只需报告一次运行的结果。",
              "The computed estimator needs only one reported run.",
              false,
              "单次运行无法把计算误差与其他来源分开，也无法说明结果对 $a_N$ 的敏感性。端到端实验应给出 $a_N$ 的细化路径（例如 $R$ 与容差的多档）与目标单位的收敛表现，并保留每次运行的终止消息与残差。",
              "A single run cannot separate computation error from other sources or show sensitivity to $a_N$. An end-to-end experiment should report a refinement path for $a_N$ (several values of $R$ and tolerance) with convergence in target units, keeping every run’s termination message and residual."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**政策报告**",
            "en": "**Policy report**"
          }
        ],
        [
          "q",
          {
            "zh": "**7.19（政策报告）** 写一份一页的合并报告，用**分行**列出：来自观测数据的证据、用于识别需求的限制、定价闭合，以及反事实环境中被维护的假设。",
            "en": "**7.19 (Policy report)** Write a one-page merger report with separate lines for evidence from observed data, restrictions used to identify demand, the pricing closure, and assumptions maintained in the counterfactual environment."
          },
          [
            [
              "报告分四行。(1) **观测数据证据**：价格、数量或份额、可观测特征、所有权映射与工具；市场规模 $H_m$ 的定义与来源；样本市场与时期；描述性事实（例如两产品合并前的份额与价格）与工具的第一阶段强度。(2) **识别需求的限制**：函数形式（随机系数 logit）、$x_1$ 与 $x_2$ 的划分、$\\Sigma$（与 $\\Pi$）中哪些元素被估计、矩条件 $\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0$ 及每个工具的相关性与排除性论证、以及权重矩阵与两步 GMM 的选择。(3) **定价闭合**：静态完全信息 Bertrand–Nash、常数边际成本、所有权矩阵 $\\Omega_m$ 的构造，以及隐含边际成本与成本移动者或工程信息的对照检查。(4) **反事实中维护的假设**：需求参数、产品特征、边际成本、产品集合与定价行为在合并后不变；其中最可疑的是成本协同、产品重定位、进入退出与协同行为。每条结论都应以“条件于上述假设”的措辞写出，并报告当有争议的限制被改动、模型被重新估计时政策目标如何变化。",
              "The report has four lines. (1) **Evidence from observed data:** prices, quantities or shares, observed characteristics, the ownership map, and instruments; the definition and source of market size $H_m$; the sample of markets and periods; descriptive facts (such as the two products’ pre-merger shares and prices) and first-stage instrument strength. (2) **Restrictions used to identify demand:** the functional form (random-coefficients logit), the split between $x_1$ and $x_2$, which elements of $\\Sigma$ (and $\\Pi$) are estimated, the moment condition $\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0$ with relevance and exclusion arguments for each instrument, and the choice of weight matrix and two-step GMM. (3) **Pricing closure:** static complete-information Bertrand–Nash, constant marginal cost, the construction of the ownership matrix $\\Omega_m$, and a check of implied costs against cost shifters or engineering information. (4) **Assumptions maintained in the counterfactual:** demand parameters, product characteristics, marginal costs, the product set, and pricing conduct unchanged after the merger, with cost synergies, repositioning, entry and exit, and coordinated effects as the most doubtful items. State every conclusion conditionally on these assumptions, and report how the policy target changes when a disputed restriction is changed and the model reestimated.",
              true,
              "解析：报告要按**分行**组织，因为一个数字无法说明它依赖哪些证据与假设。(1) **观测数据证据**：价格、数量或份额、可观测特征、所有权映射与工具；$H_m$ 的定义与来源；样本市场与时期；描述性事实（例如两个产品合并前的份额与价格）与工具第一阶段强度。(2) **识别需求的限制**：函数形式（随机系数 logit）、$x_1$ 与 $x_2$ 的划分、$\\Sigma$（与 $\\Pi$）中哪些元素被估计、矩条件 $\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0$ 及每个工具的相关性与排除性论证、以及权重矩阵与两步 GMM 的选择。(3) **定价闭合**：静态完全信息 Bertrand–Nash、常数边际成本、$\\Omega_m$ 的构造，以及隐含边际成本与成本移动者或工程信息的对照检查。(4) **反事实中维护的假设**：需求参数、产品特征、边际成本、产品集合与定价行为在合并后不变，其中最可疑的是成本协同、产品重定位、进入退出与协同行为。结论：每条结论都应以“条件于上述假设”的措辞写出，并报告当有争议的限制被改动、模型被重新估计时政策目标如何变化。选项 1 只给一个价格变化与置信区间，读者无法判断预测的可信范围；选项 2 把工具与排除性论证移出正文，会使结论看起来比证据更硬；选项 3 拒绝一切反事实，丢掉了可用的条件性信息，而本章的立场是明确计算的适用类别。",
              "The report is written in separate lines because a single number cannot show which evidence and assumptions it rests on. (1) Evidence from observed data: prices, quantities or shares, observed characteristics, the ownership map, and instruments; the definition and source of $H_m$; the sample of markets and periods; descriptive facts (such as the two products' pre-merger shares and prices) and first-stage instrument strength. (2) Restrictions used to identify demand: the functional form (random-coefficients logit), the split between $x_1$ and $x_2$, which elements of $\\Sigma$ (and $\\Pi$) are estimated, the moment condition $\\E[z_{jm}\\xi_{jm}(\\theta_0)]=0$ with relevance and exclusion arguments for each instrument, and the choice of weight matrix and two-step GMM. (3) Pricing closure: static complete-information Bertrand-Nash, constant marginal cost, the construction of $\\Omega_m$, and a check of implied costs against cost shifters or engineering information. (4) Assumptions maintained in the counterfactual: demand parameters, product characteristics, marginal costs, the product set, and pricing conduct unchanged after the merger, with cost synergies, repositioning, entry and exit, and coordinated effects the most doubtful items. Conclusion: each conclusion should be stated conditionally on these assumptions, and one should report how the policy target moves when a disputed restriction is changed and the model reestimated. Option 1 gives only a price change and an interval, leaving the reader unable to judge credibility; option 2 moves instruments and exclusion arguments out of the report and makes the conclusion look firmer than the evidence; option 3 refuses all counterfactuals and discards conditional information, while the chapter's position is to state the class in which the calculation applies."
            ],
            [
              "一页报告只需给出合并后的价格变化预测与置信区间。",
              "A one-page report need only give the predicted post-merger price change and a confidence interval.",
              false,
              "一个数字无法说明它依赖哪些证据与假设；本章强调每次翻译都加进一条维护假设。没有分行的证据与假设，读者无法判断预测在什么范围内可信，也无法重现。",
              "A single number cannot show the evidence and assumptions it rests on; the chapter stresses that each translation adds a maintained assumption. Without the four separate lines a reader cannot judge the range of credibility or reproduce the result."
            ],
            [
              "识别需求的工具与排除性论证属于技术附录，不应写进政策报告正文。",
              "Instruments and exclusion arguments belong in a technical appendix, not the policy report.",
              false,
              "工具的相关性与排除性直接决定价格响应是否被识别，从而决定合并预测的方向与大小；移出正文会让结论看起来比证据更硬。技术细节可以附录化，但假设与识别限制必须在报告中可见。",
              "Relevance and exclusion determine whether the price response is identified and hence the sign and size of the merger prediction; moving them out makes the conclusion look firmer than the evidence. Numerical details may be appended, but assumptions and identification restrictions must be visible in the report."
            ],
            [
              "合并后成本与产品集合改变太大，因此不应给出任何合并反事实。",
              "Post-merger costs and the product set change too much, so no merger counterfactual should be given.",
              false,
              "本章的立场不是放弃计算，而是**明确计算的适用类别**：固定产品的静态合并反事实回答一个更窄的问题，并把成本、产品集合与行为的不变性作为显式假设。拒绝一切反事实会丢掉可用的条件性信息；无条件地给出反事实则越出模型。",
              "The chapter does not abandon calculation; it **states the class in which it applies**: the fixed-product static merger counterfactual answers a narrower question and treats invariance of costs, product set, and conduct as explicit assumptions. Refusing all counterfactuals discards usable conditional information; giving one unconditionally exceeds the model."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**7.20（政策报告）** 设合并后边际成本下降 5%。解释为什么在解出 $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$ **之后**再扣减成本，与**用更低成本重新求解均衡**得到的是不同对象。",
            "en": "**7.20 (Policy report)** Suppose marginal costs fall by 5% after a merger. Explain why inserting the cost reduction after solving $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$ gives a different object from solving the equilibrium with the lower costs."
          },
          [
            [
              "合并反事实是一个**联立不动点**：$p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$。成本下降 5% 时 $c_m$ 出现在右端，因此正确的对象是把新成本代入并**重新求解**，使价格、份额、$\\Omega_m^{cf}$ 与加成一起移动到新均衡：价格下降会提高份额、改变需求导数（进而改变 $\\Omega^{cf}$），并把对手的最优反应也带进来。若先在旧成本下解出 $p^{cf}$，再从中扣减 5% 的成本（或把价格按 5% 下调），就等于**固定价格与份额**去改成本：$\\Omega^{cf}$ 与份额停在旧均衡值，消费者替代与对手反应都被漏掉，得到的既不是均衡价格向量，也不满足新成本下的 FOC。两者只有在需求与导数对价格局部不敏感时才可能接近；在通常的差异化产品市场，差异正是 pass-through 与替代响应。报告应说明用的是“重新求解”的对象，并报告成本下降幅度、pass-through 及其对目标（份额、价格、消费者剩余）的影响。",
              "The merger counterfactual is a **simultaneous fixed point**: $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$. With a 5% cost reduction, $c_m$ sits on the right-hand side, so the correct object substitutes the new costs and **re-solves**, letting prices, shares, $\\Omega_m^{cf}$, and markups move together to the new equilibrium: lower prices raise shares, change demand derivatives (hence $\\Omega^{cf}$), and bring in rivals’ best responses. Solving first at the old costs and then subtracting the cost reduction (or scaling prices down by 5%) means **holding prices and shares fixed** while changing cost: $\\Omega^{cf}$ and shares stay at their old equilibrium values, consumer substitution and rival responses are omitted, and the result is neither an equilibrium price vector nor a solution of the first-order conditions at the new costs. The two objects can be close only if demand and its derivatives are locally insensitive to price; in a typical differentiated-product market the gap is precisely the pass-through and substitution response. The report should state that the re-solved object is used and report the cost reduction, the pass-through, and the effect on targets (shares, prices, consumer surplus).",
              true,
              "$c_m$ 只在右端线性出现，但 $\\Omega_m^{cf}(p^{cf})^{-1}s_m(p^{cf})$ 依赖 $p^{cf}$，而 $p^{cf}$ 又依赖 $c_m$，所以整体是非线性不动点；重新求解才能把价格—份额—导数—对手反应的反馈算进去。",
              "$c_m$ appears linearly only on the right-hand side, but $\\Omega_m^{cf}(p^{cf})^{-1}s_m(p^{cf})$ depends on $p^{cf}$, which in turn depends on $c_m$, so the system is a nonlinear fixed point; re-solving is what incorporates the price–share–derivative–rival-response feedback."
            ],
            [
              "两者相同，因为均衡方程对 $c_m$ 是线性的。",
              "They coincide, because the equilibrium equation is linear in $c_m$.",
              false,
              "$c_m$ 只在右端线性出现，但 $\\Omega_m^{cf}(p^{cf})^{-1}s_m(p^{cf})$ 依赖 $p^{cf}$，而 $p^{cf}$ 又依赖 $c_m$，所以整体是非线性的不动点。把“对 $c$ 线性”误当成“对结果线性”，会漏掉价格—份额—导数的反馈。",
              "$c_m$ appears linearly only on the right, but $\\Omega_m^{cf}(p^{cf})^{-1}s_m(p^{cf})$ depends on $p^{cf}$, which depends on $c_m$, so the system is a nonlinear fixed point. Mistaking “linear in $c$” for “linear in the outcome” omits the price–share–derivative feedback."
            ],
            [
              "先解再扣是更稳健的做法，因为它避免了重新求解带来的数值误差。",
              "Solve-then-subtract is more robust, because it avoids the numerical error of re-solving.",
              false,
              "避免数值误差的办法是收紧容差与报告残差，而不是改变经济对象。“先解再扣”固定了本应内生的价格与份额，得到的不是均衡，其偏差是系统性的（替代与 pass-through 被设为 0），不是数值噪声。",
              "Numerical error is addressed by tightening tolerances and reporting residuals, not by changing the economic object. Solve-then-subtract fixes prices and shares that should be endogenous and yields a non-equilibrium object whose bias is systematic (substitution and pass-through set to zero), not numerical noise."
            ],
            [
              "成本下降只影响加成，不影响份额，因此可以在解出价格后再调整加成。",
              "The cost reduction affects only the markup, not shares, so the markup can be adjusted after solving for prices.",
              false,
              "成本进入价格后，价格变化会通过需求系统改变份额与需求导数；份额恰恰是加成公式右端的一部分。把份额当成不变，就取消了消费者替代与对手反应这两条本章反复强调的渠道。",
              "Once cost enters price, the price change alters shares and demand derivatives through the demand system; shares are part of the right-hand side of the markup formula. Treating them as fixed removes consumer substitution and rival responses — the two channels the chapter repeatedly stresses."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s14",
      "t": {
        "zh": "注释与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章的论证依赖以下文献。每条给出作者、年份、标题，以及它在本章中承担的贡献。",
            "en": "The chapter rests on the following sources. Each entry gives the author, year, title, and the contribution it makes here."
          }
        ],
        [
          "p",
          {
            "en": "A temporary sale can shift purchases across periods: a household buys a storable good at the low price and consumes it later. Sales then reflect inventory adjustment as well as consumption. Hendel and Nevo (2006), “Measuring the Implications of Sales and Consumer Inventory Behavior,” estimate dynamic demand with household scanner data. Inventory and expected future prices become part of the decision problem. A permanent price intervention requires a new consumption and purchase path, connecting demand estimation to the dynamic programming in Chapter 10.",
            "zh": "临时降价会改变购买时点：家庭可以在低价时购入可储存商品，留待以后消费，因此销量同时受消费和库存调整影响。Hendel 与 Nevo（2006）在《Measuring the Implications of Sales and Consumer Inventory Behavior》（促销与消费者库存行为的影响测度）中，利用家庭扫描数据估计动态需求。库存和对未来价格的预期由此进入决策问题。永久价格政策需要重新求解消费与购买路径，这也将需求估计接到第 10 章的动态规划方法。"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "Berry（1994）《Estimating Discrete-Choice Models of Product Differentiation》，《The RAND Journal of Economics》25(2)，242–262：为差异化产品需求发展市场份额反演，本章压缩映射与份额拟合命题的来源。",
              "en": "Berry (1994), \"Estimating Discrete-Choice Models of Product Differentiation\", The RAND Journal of Economics 25(2), 242–262: develops market-share inversion for differentiated-products demand, the source of this chapter’s contraction and share-fit proposition."
            },
            {
              "zh": "Berry、Levinsohn 与 Pakes（1995）《Automobile Prices in Market Equilibrium》，《Econometrica》63(4)，841–890：把随机系数需求与寡头供给模型结合起来研究美国汽车市场，本章开篇产品表格、汽车名称与政策练习的来源。",
              "en": "Berry, Levinsohn, and Pakes (1995), \"Automobile Prices in Market Equilibrium\", Econometrica 63(4), 841–890: combines random-coefficients demand with an oligopoly supply model for the U.S. automobile market, the source of this chapter’s opening product table, car names, and policy exercises."
            },
            {
              "zh": "Nevo（2000）《A Practitioner’s Guide to Estimation of Random-Coefficients Logit Models of Demand》，《Journal of Economics & Management Strategy》9(4)，513–548：给出实现细节的详细说明。",
              "en": "Nevo (2000), \"A Practitioner’s Guide to Estimation of Random-Coefficients Logit Models of Demand\", Journal of Economics & Management Strategy 9(4), 513–548: a detailed account of implementation."
            },
            {
              "zh": "Nevo（2001）《Measuring Market Power in the Ready-to-Eat Cereal Industry》，《Econometrica》69(2)，307–342：在即食谷物行业估计需求与市场势力。",
              "en": "Nevo (2001), \"Measuring Market Power in the Ready-to-Eat Cereal Industry\", Econometrica 69(2), 307–342: estimates demand and market power in ready-to-eat cereal."
            },
            {
              "zh": "Berry 与 Haile（2014）《Identification in Differentiated Products Markets Using Market Level Data》，《Econometrica》82(5)，1749–1797：研究用市场层面数据识别差异化产品市场。",
              "en": "Berry and Haile (2014), \"Identification in Differentiated Products Markets Using Market Level Data\", Econometrica 82(5), 1749–1797: studies identification with market-level data."
            },
            {
              "zh": "Reynaert 与 Verboven（2014）《Improving the Performance of Random Coefficients Demand Models: The Role of Optimal Instruments》，《Journal of Econometrics》179(1)，83–98：考察工具构造与数值实践，本章代码包所翻译的欧洲汽车市场复现的来源之一。",
              "en": "Reynaert and Verboven (2014), \"Improving the Performance of Random Coefficients Demand Models: The Role of Optimal Instruments\", Journal of Econometrics 179(1), 83–98: examines instrument construction and numerical practice, one source of the European car market replication translated in this chapter’s code package."
            },
            {
              "zh": "Conlon 与 Gortmaker（2020）《Best Practices for Differentiated Products Demand Estimation with PyBLP》，《The RAND Journal of Economics》51(4)，1108–1161：讨论差异化产品需求估计的数值实践。",
              "en": "Conlon and Gortmaker (2020), \"Best Practices for Differentiated Products Demand Estimation with PyBLP\", The RAND Journal of Economics 51(4), 1108–1161: discusses numerical practice in differentiated-products demand estimation."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "本章附带的代码实现了份额积分、平均效用反演、需求导数、加成反演与均衡重定价。它的测试之所以有用，是因为压缩、导数与均衡条件都可能**无声地失败**。一个观测数据应用仍然需要：有来源的市场数据集、经过论证的市场定义、工具、外层 GMM 估计量、统计推断，以及针对具体目标的模型评估。",
            "en": "The code attached to this chapter implements share integration, mean utility inversion, demand derivatives, markup inversion, and equilibrium repricing. Its tests are useful because contraction, derivatives, and equilibrium conditions can fail silently. An observed-data application would still need a sourced market data set, a defended market definition, instruments, an outer GMM estimator, statistical inference, and target-specific model assessment."
          }
        ],
        [
          "p",
          {
            "zh": "`code/ch07/` 的两个补充模块用人工输入展示相关机制。`blp_replication.py` 实现随机价格与行李箱容积斜率、嵌套 logit 份额、份额反演及剖出 GMM 判据；此处没有原始企业层面输入。`ale_chilet_compliance.py` 是受 Alé-Chilet、Chen、Li 与 Reynaert 启发的人工非合作罚款溢出博弈（2025 年在线发表；2026 年《Review of Economic Studies》93(1)）。它枚举纳什剖面并声明选择规则，并未复现原文的合谋提案、参与约束、实证估计或福利数值。高违规纳什结果不是合谋协议的证据。",
            "en": "Two supplemental modules in `code/ch07/` illustrate related mechanisms on artificial inputs. `blp_replication.py` implements simulated random-price and trunk-volume slopes, nested-logit shares, share inversion, and a profiled GMM criterion; the original firm-level inputs are unavailable here. `ale_chilet_compliance.py` is a synthetic noncooperative penalty-spillover game inspired by Alé-Chilet, Chen, Li, and Reynaert (online 2025; Review of Economic Studies 93(1), 2026). It enumerates Nash profiles and states a selection rule. It does not reproduce their collusive proposal, participation constraints, empirical estimates, or welfare numbers. A high-violation Nash outcome is not evidence of a collusive agreement."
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
        "zh": "**本章确立了什么。** 产品表格给出价格、份额、可观测特征与所有权，**但不给出个体替代**。随机系数把口味分布翻译成加总份额；对候选异质性参数，平均效用反演还原那个匹配观测份额的向量；随后工具与矩限制必须把价格响应从未观测产品质量中分离出来。需求导数把估计出的模型翻译成弹性与转移；多产品 Bertrand 假设把这些导数翻译成加成与边际成本；所有权变动要求一个新的均衡价格向量——**每一次翻译都加进一条维护假设**。模拟实验室确立的是：**相等的基线份额并不蕴含相等的反事实替代**；它同时检查了本地代码的反演、导数、加成与重定价恒等式。**实验室里没有任何结果估计了汽车需求，也没有在观测数据上验证所维护的需求与供给设定。**",
        "en": "**What this chapter established.** The product table supplies prices, shares, observed characteristics, and ownership, but **not individual substitution.** Random coefficients turn a distribution of tastes into aggregate shares; for a candidate heterogeneity parameter, mean utility inversion recovers the vector matching observed shares; instruments and moment restrictions must then separate price response from unobserved product quality. Demand derivatives translate the estimated model into elasticities and diversion; a multiproduct Bertrand assumption translates those derivatives into markups and marginal costs; an ownership change requires a new equilibrium price vector — **each translation adds a maintained assumption.** The simulated laboratory established that **equal baseline shares need not imply equal counterfactual substitution**, and it checked the local code’s inversion, derivative, markup, and repricing identities. **No result in the laboratory estimates demand for automobiles or validates the maintained demand and supply specification in observed data.**"
      }
    ],
    [
      "q",
      {
        "zh": "两个内部产品在某市场有相同的观测份额。在随机系数模型下，为什么**相等的份额不蕴含**它们之间相等的转移？",
        "en": "Two inside products have equal observed shares in some market. Under a random-coefficients model, why do **equal shares not imply** equal diversion between them?"
      },
      [
        [
          "因为转移来自份额对价格求导得到的概率之积在口味分布上的积分，而这个积分取决于每个产品吸引的是哪些消费者。",
          "Because diversion comes from differentiating shares in price, which integrates products of probabilities over the taste distribution — and that integral depends on which consumers each product attracts.",
          true,
          "正确。份额只把平均效用 $\\delta$ 钉住；转移还取决于 $\\mu_{ijm}$ 的分布。两个等份额产品可以处在特征空间的不同位置，因而吸引不同的消费者；只有同质模型才退化为按剩余份额成比例。",
          "Correct. Shares pin down mean utility $\\delta$ alone; diversion also depends on the distribution of $\\mu_{ijm}$. Two equal-share products can sit at different locations in characteristic space and therefore draw different consumers. Only the homogeneity case collapses to reallocation proportional to remaining shares."
        ],
        [
          "因为反演出的平均效用必然不同，而平均效用决定转移。",
          "Because the inverted mean utilities must differ, and mean utility governs diversion.",
          false,
          "平均效用只被要求复现观测份额；即便两个产品的 $\\delta$ 相同，只要消费者在特征口味上异质，转移仍可以不相等。",
          "Mean utility is only required to reproduce observed shares; even with identical $\\delta$, diversion can still differ whenever consumers are heterogeneous in taste for characteristics."
        ],
        [
          "因为外部选项的份额在多数市场中不可观测。",
          "Because the outside option’s share is unobservable in most markets.",
          false,
          "外部份额由 $s_0=1-\\sum_j s_j$ 定义，并随市场规模 $H_m$ 变化；它是测量问题，不是“等份额 $\\Rightarrow$ 等转移”失灵的原因。",
          "The outside share is defined by $s_0=1-\\sum_j s_j$ and moves with market size $H_m$; that is a measurement issue, not the reason equal shares fail to imply equal diversion."
        ]
      ]
    ]
  ]
};
