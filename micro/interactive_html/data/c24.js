/* Bilingual lesson with current observed-data scope. */
window.SE_P = window.SE_P || {};
window.SE_P["24"] = {
  "sub": {
    "en": "Who receives a temporary transfer matters for aggregate consumption. Heterogeneous-agent models connect household choices and resources to a population distribution, then add the prices and financing needed for a policy experiment.",
    "zh": "暂时性转移支付由谁收到，会影响总消费。异质性主体模型把家庭选择与资源连接到总体分布，再加入政策实验所需的价格与融资。"
  },
  "lead": [
    [
      "p",
      {
        "en": "Household policies and distribution dynamics determine aggregates at specified prices. The chapter executes a fixed-price household/stationary-measure checkpoint and descriptive weighted moments from the actual 2019 SCF public summary. Firm-price closure, nominal transmission and financed policy transitions are additional economic problems.",
        "zh": "家庭政策与分布动态在给定价格下决定总量。本章已执行固定价格家庭/平稳测度检查点，以及实际 2019 SCF 公开汇总数据的加权描述矩。企业价格闭合、名义传导与有融资的政策转移仍是额外经济问题。"
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "异质性为什么对宏观重要",
        "en": "Why heterogeneity matters for macro"
      },
      "bl": [
        [
          "p",
          {
            "en": "A representative household can describe aggregate behavior under suitable common-preference and complete-market aggregation conditions. Those conditions do not imply that every distributional policy question has a representative-household answer. With heterogeneous resources, incomplete insurance or binding constraints, the distribution can affect aggregate responses.",
            "zh": "在适当的共同偏好与完全市场加总条件下，代表性家庭可以描述总量行为。这些条件并不意味着每个分配政策问题都能由代表性家庭回答。资源异质、不完全保险或约束绑定时，分布会影响总量响应。"
          }
        ],
        [
          "p",
          {
            "en": "Let $\\mu$ describe household states and let $m(a,e)$ be the local consumption response to a small temporary transfer at fixed prices. Equal per-household transfers give aggregate MPC $\\int m(a,e)\\,d\\mu$. Unequal transfers weight each state by its transfer amount. The weights are population and transfer weights, not wealth shares. A finite transfer or price response requires resolving policies rather than applying a constant MPC mechanically.",
            "zh": "设 $\\mu$ 描述家庭状态，$m(a,e)$ 为固定价格下小额暂时性转移的局部消费响应。每户等额转移的总 MPC 为 $\\int m(a,e)\\,d\\mu$；不等额转移还需按各状态收到的金额加权。权重是人口与转移权重，而非财富份额。有限转移或价格变化需要重新求政策，不能机械套用常数 MPC。"
          }
        ],
        [
          "eq",
          "\\Delta C=\\int m(a,e)\\,\\Delta T(a,e)\\,d\\mu(a,e)+\\text{price and distribution responses}",
          "局部固定价格效应只是有融资均衡响应的一部分",
          "The local fixed-price effect is only one component of a financed equilibrium response"
        ],
        [
          "p",
          {
            "en": "Being initially at the asset lower bound does not prove that next saving stays at that bound after a transfer. A binding saving choice can give a local MPC of one while that regime persists. Rich-household MPCs and equilibrium interest-rate gaps are model-dependent; the manuscript supplies no universal numerical values.",
            "zh": "初始资产处在下界，并不证明转移后下期储蓄仍选下界。若储蓄选择持续绑定，局部 MPC 可为一。富家庭的 MPC 与均衡利率差取决于模型，本章不提供普遍数值。"
          }
        ],
        [
          "p",
          {
            "en": "Evidence must match the studied outcome and shock. Cesarini et al. (2017) study labor-supply responses to lottery wealth, while Hsieh (2003) studies smoothing of predictable Alaska payments. Neither supplies a universal consumption MPC. The archived 2019 SCF calculation now provides weighted balance-sheet concentration; its static moments do not estimate a transfer spending response.",
            "zh": "证据必须匹配所研究的结果与冲击。Cesarini 等（2017）研究彩票财富的劳动供给响应，Hsieh（2003）研究可预期阿拉斯加支付的平滑；两者都不提供普遍消费 MPC。归档 2019 SCF 计算现已给出加权资产负债表集中度，但静态矩不估计转移支出响应。"
          }
        ],
        [
          "p",
          {
            "en": "Taxes, transfers and monetary policy affect household resources and equilibrium prices jointly. The sign and size of a multiplier require fiscal financing, resource balance and monetary closure. Wealth heterogeneity alone does not imply a fiscal multiplier above one or a monetary response twice as large as an NK benchmark.",
            "zh": "税收、转移与货币政策共同影响家庭资源和均衡价格。乘数的符号及大小需要财政融资、资源平衡与货币闭合。仅财富异质不能推出财政乘数超过一，或货币响应为 NK 基准两倍。"
          }
        ],
        [
          "p",
          {
            "en": "The chapter moves from the capital-owning Aiyagari household problem to distribution propagation and market clearing, then studies approximate aggregation, complete sequence-space Jacobians and HANK closure. The executable ha_stationary.py checkpoint fixes prices. Its household and distribution calculations are useful checks; it supplies neither an SCF fit nor an estimated policy response. Linear Gaussian approximations of a larger HA model may use Kalman filtering. Compare its distributional closure with representative-agent DSGE in Chapter 20 and the filtering framework in Chapter 19.",
            "zh": "本章从持有资本的 Aiyagari 家庭问题进入分布传播和市场出清，再讨论近似加总、完整序列空间 Jacobian 与 HANK 闭合。可执行 ha_stationary.py 检查点固定价格，其家庭和分布计算有助于验证，但不提供 SCF 拟合或估计政策响应。较大 HA 模型的线性高斯近似仍可使用 Kalman 滤波。 可将其分布闭合与第 20 章代表性家庭 DSGE 及第 19 章滤波框架比较。"
          }
        ],
        [
          "q",
          {
            "zh": "在带有借贷约束的异质性主体经济中，家庭面对暂时性收入冲击的**总 MPC** 是什么？",
            "en": "In a heterogeneous-agent economy with borrowing constraints, what determines the **aggregate MPC** out of a transitory income shock?"
          },
          [
            [
              "一个由偏好参数（$\\beta, \\gamma$）决定的常数，与分布无关",
              "A constant determined by preference parameters ($\\beta, \\gamma$), independent of the distribution",
              false,
              "等额小额暂时性转移在固定价格下给出 $\\int m(a,e)\\,d\\mu$，而定向转移还需金额权重。财富份额不是家庭消费响应的加总权重。大额改革需重解政策、分布及融资，不能把这个局部量当作普遍财政乘数。",
              "Equal small temporary transfers at fixed prices give $\\int m(a,e)\\,d\\mu$; targeted transfers additionally require amount weights. Wealth shares are not household-response weights. A large reform requires resolving policies, distributions and financing; this local quantity is not a universal fiscal multiplier."
            ],
            [
              "按人口及转移归宿加权的个体消费响应，另加均衡价格反馈。",
              "Individual consumption responses weighted by population and transfer incidence, with equilibrium-price feedback.",
              true,
              "等额小额暂时性转移在固定价格下给出 $\\int m(a,e)\\,d\\mu$，而定向转移还需金额权重。财富份额不是家庭消费响应的加总权重。大额改革需重解政策、分布及融资，不能把这个局部量当作普遍财政乘数。",
              "Equal small temporary transfers at fixed prices give $\\int m(a,e)\\,d\\mu$; targeted transfers additionally require amount weights. Wealth shares are not household-response weights. A large reform requires resolving policies, distributions and financing; this local quantity is not a universal fiscal multiplier."
            ],
            [
              "总 MPC 恒等于 1，因为劳动收入冲击是暂时性的",
              "The aggregate MPC always equals 1 because the income shock is transitory",
              false,
              "等额小额暂时性转移在固定价格下给出 $\\int m(a,e)\\,d\\mu$，而定向转移还需金额权重。财富份额不是家庭消费响应的加总权重。大额改革需重解政策、分布及融资，不能把这个局部量当作普遍财政乘数。",
              "Equal small temporary transfers at fixed prices give $\\int m(a,e)\\,d\\mu$; targeted transfers additionally require amount weights. Wealth shares are not household-response weights. A large reform requires resolving policies, distributions and financing; this local quantity is not a universal fiscal multiplier."
            ],
            [
              "它由收入过程的持久性 $\\rho_e$ 单独决定",
              "It is determined solely by the persistence $\\rho_e$ of the income process",
              false,
              "等额小额暂时性转移在固定价格下给出 $\\int m(a,e)\\,d\\mu$，而定向转移还需金额权重。财富份额不是家庭消费响应的加总权重。大额改革需重解政策、分布及融资，不能把这个局部量当作普遍财政乘数。",
              "Equal small temporary transfers at fixed prices give $\\int m(a,e)\\,d\\mu$; targeted transfers additionally require amount weights. Wealth shares are not household-response weights. A large reform requires resolving policies, distributions and financing; this local quantity is not a universal fiscal multiplier."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "Aiyagari (1994) 稳态模型",
        "en": "The Aiyagari (1994) steady-state model"
      },
      "bl": [
        [
          "p",
          {
            "zh": "在 Aiyagari 资本经济中，家庭承担未保险的个体生产率风险并受借贷约束。其资产对应资本索取权，总家庭资产等于生产资本。净供给为零的纯债券经济是另一种闭合。",
            "en": "In the Aiyagari capital economy, households face uninsured idiosyncratic productivity risk and a borrowing constraint. They hold claims on capital; aggregate household assets equal productive capital. A pure bond economy with zero net supply is a different closure."
          }
        ],
        [
          "eq",
          "V(a,e;r,w)=\\max_{a\\prime\\geq\\underline a}\\{u((1+r)a+we-a\\prime)+\\beta E[V(a\\prime,e\\prime;r,w)\\mid e]\\}",
          "消费为正的家庭 Bellman 方程",
          "The household Bellman equation with positive consumption"
        ],
        [
          "p",
          {
            "en": "Use $u(c)=\\frac{c^{1-\\gamma}}{1-\\gamma}$ for $\\gamma\\ne1$ and log utility at $\\gamma=1$. With positive interest $r>0$, wage $w$ and minimum productivity $e_{\\min}$, the natural debt bound is $-\\frac{we_{\\min}}{r}$, subject to the stated income-support assumptions. A stricter exogenous bound may be imposed. CRRA prudence is positive for $\\gamma>0$; this does not imply that every policy comparison is monotone.",
            "zh": "当 $\\gamma\\ne1$ 时用 $u(c)=\\frac{c^{1-\\gamma}}{1-\\gamma}$，$\\gamma=1$ 时取对数效用。利率 $r>0$、工资为 $w$、最低生产率为 $e_{\\min}$ 时，自然债务下界为 $-\\frac{we_{\\min}}{r}$，并有条件于正文所列的收入支持假设。也可施加更严格的外生限制。CRRA在 $\\gamma>0$ 时有正审慎性，但这不保证每项政策比较都单调。"
          }
        ],
        [
          "eq",
          "u\\prime(c)=\\beta(1+r)E[u\\prime(c\\prime)\\mid e],\\qquad c\\prime=(1+r)a\\prime+we\\prime-g(a\\prime,e\\prime)",
          "内点 Euler 方程；借贷约束处使用 $\\ge$",
          "Interior Euler equation; use $\\ge$ at the borrowing constraint"
        ],
        [
          "p",
          {
            "en": "At fixed prices with $1+r>0$, common borrowing limits, continuously differentiable and strictly concave utility, finite continuation values and attained optima, saving is nondecreasing in wealth. Proof: write cash resources as $m=(1+r)a+we$ and $F(m,b)=u(m-b)+C_e(b)$. If $m_2>m_1$ but optimal saving obeyed $b_2<b_1$, both choices would be feasible at both resource levels.",
            "zh": "固定价格下，若 $1+r>0$、借贷下界共同且固定、效用连续可微且严格凹、延续值有限且最优解可达，储蓄随财富弱递增。证明：记现金资源 $m=(1+r)a+we$，目标为 $F(m,b)=u(m-b)+C_e(b)$。若 $m_2>m_1$ 却有最优储蓄 $b_2<b_1$，两个选择在两个资源水平下均可行。"
          }
        ],
        [
          "eq",
          "\\frac{\\partial}{\\partial m}[F(m,b_1)-F(m,b_2)]=u\\prime(m-b_1)-u\\prime(m-b_2)>0",
          "严格凹性使较高储蓄的优势随资源严格上升",
          "Strict concavity makes the advantage of higher saving increase strictly with resources"
        ],
        [
          "p",
          {
            "en": "Optimality of $b_1$ at $m_1$ implies $F(m_1,b_1)-F(m_1,b_2)\\ge0$. The displayed derivative gives $F(m_2,b_1)>F(m_2,b_2)$, contradicting optimality of $b_2$. Since resources increase with wealth, saving cannot decrease. Consequently, if $g(a_2,e)=\\underline a$ and $a_1<a_2$ is feasible, then $\\underline a\\le g(a_1,e)\\le g(a_2,e)=\\underline a$. Binding states form a lower interval, possibly empty or the entire feasible domain. A continuous policy crossing into the interior has a threshold; a kink requires additional conditions.",
            "zh": "$b_1$ 在 $m_1$ 处最优，故 $F(m_1,b_1)-F(m_1,b_2)\\ge0$。所示导数推出 $F(m_2,b_1)>F(m_2,b_2)$，与 $b_2$ 最优矛盾。资源随财富增加，因此储蓄不能下降。于是，若 $g(a_2,e)=\\underline a$ 且 $a_1<a_2$ 可行，就有 $\\underline a\\le g(a_1,e)\\le g(a_2,e)=\\underline a$。受约束状态构成财富的下区间，也可能为空或覆盖整个可行域。连续政策从约束转入内点时存在阈值；出现折点还需要额外条件。"
          }
        ],
        [
          "p",
          {
            "en": "If the continuation term $C_e$ is concave with a finite right derivative at the bound, the objective derivative there is $d_e(a)=-u\\prime((1+r)a+we-\\underline a)+C_{e,+}\\prime(\\underline a)$. Concavity makes the bound optimal exactly when $d_e(a)\\le0$; $d_e(a)>0$ requires an interior attained optimum. This derivative increases with wealth, but need not cross zero on the feasible domain. Binding consumption is $c=(1+r)a+we-\\underline a$.",
            "zh": "若延续项 $C_e$ 凹且在下界有有限右导数，下界处的目标导数为 $d_e(a)=-u\\prime((1+r)a+we-\\underline a)+C_{e,+}\\prime(\\underline a)$。由凹性，下界最优当且仅当 $d_e(a)\\le0$；$d_e(a)>0$ 时可达的最优解必须在内点。该导数随财富增加，却未必在可行域内穿过零。约束绑定时，消费为 $c=(1+r)a+we-\\underline a$。"
          }
        ],
        [
          "p",
          {
            "zh": "选择资产界限和网格时，每个资产与收入组合都必须允许正消费。若 $1+r>0$、$w>0$，计算网格下界为 $a_{\\min}$，资源最少的网格点就要求 $\\begin{aligned}c_{\\max}&=(1+r)a_{\\min}+we_{\\min}-a_{\\min}\\\\&=r a_{\\min}+we_{\\min}>0.\\end{aligned}$ 自然债务界限处的最大消费为零，因此当 $r>0$ 时，计算下界须严格高于该界限，见习题 24.7。零就业指标规定的是劳动收入，并非可支配总收入；若保留失业且资产为零的状态，就须在预算及其融资中明确写入福利收入或其他资源，或者另行规定可行状态域。随后求家庭政策并构造诱导转移；约束之外检查 Euler 误差，约束处检查互补松弛。边界质量具有经济含义，不能假定平滑密度后将其删除。",
            "en": "Choose asset limits and grids so that every asset-income cell permits positive consumption. With $1+r>0$, $w>0$ and computational lower bound $a_{\\min}$, the lowest-resource cell requires $\\begin{aligned}c_{\\max}&=(1+r)a_{\\min}+we_{\\min}-a_{\\min}\\\\&=r a_{\\min}+we_{\\min}>0.\\end{aligned}$ The natural debt endpoint gives zero, so use a computational lower bound strictly above it when $r>0$, as in Exercise 21.7. A zero employment indicator specifies labor earnings, not total disposable income: retaining zero assets in unemployment requires benefits or other resources explicitly in the budget and its financing, or a separately specified feasible state domain. Then solve the household policy and construct the induced transition. Check Euler errors away from the constraint and complementary slackness at it. Boundary mass is economically meaningful and should not be discarded by assuming a smooth density."
          }
        ],
        [
          "eq",
          "\\mu_{t+1}(B,e\\prime)=\\sum_e\\int\\mathbf1\\{g(a,e)\\in B\\}\\Pi(e,e\\prime)\\,d\\mu_t(a,e)",
          "测度推前包含借贷下界的原子质量",
          "Measure pushforward includes atoms at the borrowing bound"
        ],
        [
          "eq",
          "K=\\int a\\,d\\mu^*,\\quad r+\\delta=\\alpha(\\frac{K}{L})^{\\alpha-1},\\quad w=(1-\\alpha)(\\frac{K}{L})^\\alpha",
          "资本市场闭合与企业价格",
          "Capital-market closure and firm prices"
        ],
        [
          "p",
          {
            "en": "For an annual complete-markets illustration, $\\beta=0.96$ implies $r=\\frac{1}{\\beta}-1\\approx4.17\\%$. The book’s possible Aiyagari return of 2.5%–3% is a hypothetical calibration comparison, not a result from the supplied fixed-price checkpoint or a universal equilibrium gap. Establish any return comparison by solving the specified household, distribution and market-clearing system.",
            "zh": "在年度完全市场的示例中，$\\beta=0.96$ 给出 $r=\\frac{1}{\\beta}-1\\approx4.17\\%$。书中可能的 Aiyagari 收益率 2.5%–3% 是假设性校准比较，既非所附固定价格检查点的结果，也非普遍的均衡差距。任何收益率比较都需解出指定的家庭、分布及市场出清系统。"
          }
        ],
        [
          "q",
          {
            "zh": "写出借贷下界的家庭 Euler 不等式。",
            "en": "State the household Euler inequality at a borrowing bound."
          },
          [
            [
              "$u'(c)\\ge\\beta(1+r)\\E[u'(c')]$, 其中 $c'=(1+r)a'+we'-g(a',e')$。",
              "$u'(c)\\ge\\beta(1+r)\\E[u'(c')]$, with $c'=(1+r)a'+we'-g(a',e')$.",
              true,
              "不等式来自互补松弛；下期资源必须减去所选下期储蓄。",
              "The inequality is complementary slackness; next resources must subtract chosen next saving."
            ],
            [
              "总是反向不等式。",
              "Always reverse the inequality.",
              false,
              "不等式来自互补松弛；下期资源必须减去所选下期储蓄。",
              "The inequality is complementary slackness; next resources must subtract chosen next saving."
            ],
            [
              "所有状态都令下期储蓄为零。",
              "Set next saving to zero at every state.",
              false,
              "不等式来自互补松弛；下期资源必须减去所选下期储蓄。",
              "The inequality is complementary slackness; next resources must subtract chosen next saving."
            ],
            [
              "Euler 方程忽略总收益。",
              "Ignore the gross return in the Euler equation.",
              false,
              "不等式来自互补松弛；下期资源必须减去所选下期储蓄。",
              "The inequality is complementary slackness; next resources must subtract chosen next saving."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "计算平稳分布",
        "en": "Computing the stationary distribution"
      },
      "bl": [
        [
          "p",
          {
            "zh": "有限网格上，把每个政策选择分配到相邻资产点，权重非负且和为一。结合生产率转移得到行随机联合矩阵 $Q$。传播 $\\mu_{t+1}=Q^\\top\\mu_t$，并检查质量守恒、非负及平稳残差。 当资产点 $M=500$、收入状态 $N=7$ 时，联合矩阵为 $3500\\times 3500$。双点资产插值使每行至多有 $2N$ 个非零元素，故稀疏存储及乘法的成本为 $O(MN^2)$，而非稠密表示的 $O(M^2N^2)$。",
            "en": "On a finite grid, allocate each policy choice to surrounding assets with nonnegative weights summing to one. Combined with the productivity transition, this constructs a row-stochastic joint matrix $Q$. Propagate $\\mu_{t+1}=Q^\\top\\mu_t$ and check mass conservation, nonnegativity and the stationarity residual. For $M=500$ asset points and $N=7$ income states, the joint matrix is 3,500 by 3,500. Two-point asset interpolation gives each row at most $2N$ nonzero entries, so sparse storage and multiplication use $O(MN^2)$ rather than dense $O(M^2N^2)$ work and storage."
          }
        ],
        [
          "p",
          {
            "zh": "有限不可约、非周期的联合链收敛到唯一平稳分布，但不意味着一步 L1 严格压缩。确定性资产政策下，收入链不可约不保证联合资产—收入链不可约。",
            "en": "A finite irreducible, aperiodic joint chain converges to its unique stationary distribution. This does not imply a strict one-step L1 contraction. An irreducible income chain alone does not guarantee irreducibility of the joint asset-income chain under a deterministic asset policy."
          }
        ],
        [
          "p",
          {
            "zh": "Young（2010）采用非随机的分布质量传播。模拟大量个体家庭是另一种带抽样误差的蒙特卡洛方法。二者均可检查平稳分布，但精度与成本取决于网格、维度及实现。",
            "en": "Young (2010) uses non-stochastic propagation of distribution mass. Simulating many individual households is a separate Monte Carlo method with sampling error. Both can check a stationary distribution, but their accuracy and cost depend on grid, dimension and implementation."
          }
        ],
        [
          "eq",
          "\\bar A=\\sum_j a_j\\mu_j,\\qquad G=\\frac{\\sum_{j,k}|a_j-a_k|\\mu_j\\mu_k}{2\\bar A}",
          "平均财富为正时的财富均值与 Gini",
          "Wealth mean and Gini when mean wealth is positive"
        ],
        [
          "p",
          {
            "zh": "顶部十分位份额必须取恰好十分之一人口质量，必要时拆分阈值原子。受约束份额仅计算一次选择借贷下界的政策。特征向量法应选择单位特征值、固定符号并按和归一化；多个单位根可能反映真实递归类。 用概率质量表示时，选取 $0\\le q_j\\le\\mu_j$、$\\sum_j q_j=0.1$，再计算 $\\sum_j\\frac{a_jq_j}{\\bar A}$。",
            "en": "A top-decile share takes exactly ten percent of population mass, splitting an atom at the threshold if necessary. The constrained share counts policies choosing the borrowing bound once. For an eigenvector solution select the unit eigenvalue, fix its sign and normalize by the sum; multiple unit roots may indicate genuine recurrent classes. In mass notation, choose $0\\le q_j\\le\\mu_j$ with $\\sum_j q_j=0.1$ and compute $\\sum_j\\frac{a_jq_j}{\\bar A}$."
          }
        ],
        [
          "p",
          {
            "en": "The book’s proposed Monte Carlo design uses 100,000 households, 1,000 periods and a 200-period burn-in. Its 100–500 iteration range is an illustrative planning figure, not a convergence guarantee. Record the realized stationary residual and mixing under the chosen grid and policy; these dimensions are not a measured runtime comparison from the fixed-price checkpoint.",
            "zh": "书中提出的蒙特卡洛设计使用 100,000 个家庭、1,000 期及 200 期预热。100–500 次分布迭代只是示例性规划数字，不是收敛保证。应在所选网格及政策下记录实际平稳残差与混合情况；这些维数并非固定价格检查点的实测运行时间比较。"
          }
        ],
        [
          "q",
          {
            "zh": "收入链不可约能保证联合财富分布唯一吗？",
            "en": "Does an irreducible income chain guarantee a unique stationary joint wealth distribution?"
          },
          [
            [
              "不能；资产政策可能在联合链中形成不同递归类。",
              "No; the asset policy may generate separate recurrent classes in the joint chain.",
              true,
              "应检查联合资产—收入转移，而不只是生产率矩阵。",
              "Inspect the joint asset-income transition, not just the productivity matrix."
            ],
            [
              "无论资产政策如何都可以。",
              "Yes, regardless of the asset policy.",
              false,
              "应检查联合资产—收入转移，而不只是生产率矩阵。",
              "Inspect the joint asset-income transition, not just the productivity matrix."
            ],
            [
              "每个随机矩阵每一步都严格压缩 L1。",
              "Every stochastic matrix contracts L1 strictly each step.",
              false,
              "应检查联合资产—收入转移，而不只是生产率矩阵。",
              "Inspect the joint asset-income transition, not just the productivity matrix."
            ],
            [
              "特征向量为负号就意味着不存在分布。",
              "Negative eigenvector sign means no distribution exists.",
              false,
              "应检查联合资产—收入转移，而不只是生产率矩阵。",
              "Inspect the joint asset-income transition, not just the productivity matrix."
            ]
          ]
        ],
        [
          "vis",
          "aiyagariWealth",
          {
            "en": "A fixed-price savings illustration. Move the borrowing bound and discount factor to inspect policies and stationary grid mass. The displayed response is consumption’s change to a one-unit resource transfer on this grid; it is not an estimated MPC or a general-equilibrium policy result.",
            "zh": "固定价格储蓄示例。改变借贷界限及贴现因子，检查政策和平稳网格质量。图中响应为本网格上一单位资源转移的消费变化，并非估计 MPC 或一般均衡政策结果。"
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "一般均衡计算",
        "en": "General equilibrium computation"
      },
      "bl": [
        [
          "eq",
          "K^s(r,w(r))=K^d(r),\\qquad K^d(r)=L\\left[\\frac{\\alpha}{r+\\delta}\\right]^{\\frac{1}{1-\\alpha}}",
          "均衡价格同时符合企业与家庭选择",
          "Equilibrium prices are jointly consistent with firm and household choices"
        ],
        [
          "p",
          {
            "zh": "每个候选收益率都需重算相应工资、家庭政策与平稳分布。资产供给斜率并非总为正：替代、收入和预防性效应会相互作用。不能由示意的向上供给曲线推出存在性或唯一性。",
            "en": "For each candidate return, recompute the associated wage, household policy and stationary distribution. The slope of asset supply is not universally positive: substitution, income and precautionary effects interact. Existence or uniqueness cannot be inferred from a schematic upward-sloping supply curve."
          }
        ],
        [
          "p",
          {
            "zh": "二分法需连续的超额供给函数与异号区间端点。同号端点不能证明无解，应检查并扩大经济上可行的区间。Brent 也需连续及异号区间，而非可微性。网格政策可能使有限数值映射不连续。",
            "en": "Bisection requires a continuous excess-supply function with opposite signs at the bracket endpoints. Same-sign endpoints do not prove nonexistence; inspect and expand the economically admissible bracket. Brent also requires continuity and a sign-changing bracket, not differentiability. Grid-point policies can make the finite numerical map discontinuous."
          }
        ],
        [
          "eq",
          "(\\frac{K}{Y})_{\\mathrm{annual}}=3\\quad\\Longleftrightarrow\\quad (\\frac{K}{Y})_{\\mathrm{quarter}}=12",
          "存量不变；年与季度产出流量相差四倍",
          "The stock is unchanged; annual and quarterly output flows differ by four"
        ],
        [
          "p",
          {
            "zh": "应记录日历频率及对应 $\\beta$、折旧与收入转移。把价格视为均衡前需验证残差、家庭网格及平稳质量。当前固定价格模块没有实现此外层市场出清循环。",
            "en": "Record calendar frequency and the corresponding $\\beta$, depreciation and income transitions. Validate residuals, household grids and stationary mass before treating a price as an equilibrium. The current fixed-price module does not implement this outer market-clearing loop."
          }
        ],
        [
          "p",
          {
            "en": "The source illustrates candidate endpoints $r_{\\min}=-\\delta+0.001$ and $r_{\\max}=\\frac{1}{\\beta}-1-0.001$. These offsets keep the trial points away from limiting values; they do not prove economic admissibility or a root bracket. Recompute wages and policies at both endpoints and verify feasibility, continuity and opposite excess-supply signs before bisection.",
            "zh": "源文用 $r_{\\min}=-\\delta+0.001$、$r_{\\max}=\\frac{1}{\\beta}-1-0.001$ 示范候选端点。这些偏移使试探点避开极限值，并不能证明经济可行性或根的括区。二分前应在两端重算工资及政策，检查可行性、连续性和超额供给异号。"
          }
        ],
        [
          "q",
          {
            "zh": "超额供给区间两端同号说明什么？",
            "en": "What does a same-sign excess-supply bracket show?"
          },
          [
            [
              "该区间不能认证根，但不能证明无解。",
              "That this bracket does not certify a root; it does not prove nonexistence.",
              true,
              "根可能在区间外或同号端点之间；需检查可行性、连续性及数值离散化。",
              "A root may lie outside the bracket or between same-sign endpoints; admissibility, continuity and numerical discretization require inspection."
            ],
            [
              "不可能存在均衡。",
              "No equilibrium can exist.",
              false,
              "根可能在区间外或同号端点之间；需检查可行性、连续性及数值离散化。",
              "A root may lie outside the bracket or between same-sign endpoints; admissibility, continuity and numerical discretization require inspection."
            ],
            [
              "二分法仍保证根。",
              "Bisection still guarantees a root.",
              false,
              "根可能在区间外或同号端点之间；需检查可行性、连续性及数值离散化。",
              "A root may lie outside the bracket or between same-sign endpoints; admissibility, continuity and numerical discretization require inspection."
            ],
            [
              "家庭 $\\beta$ 一定错误。",
              "The household $\\beta$ must be wrong.",
              false,
              "根可能在区间外或同号端点之间；需检查可行性、连续性及数值离散化。",
              "A root may lie outside the bracket or between same-sign endpoints; admissibility, continuity and numerical discretization require inspection."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "Krusell–Smith：总量冲击与近似均衡",
        "en": "Krusell-Smith: aggregate shocks and approximate equilibria"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Krusell–Smith 用所选分布矩的预测规则近似理性预期总量运动规律。家庭状态包括自身资产、生产率、总量冲击与选定总量统计。近似聚合是需要检验的数值假设，而非行为有限理性假设。",
            "en": "Krusell–Smith approximates the rational-expectations aggregate law of motion by a forecast rule based on selected distribution moments. A household state includes own assets and productivity, the aggregate shock and the chosen aggregate summaries. Approximate aggregation is a numerical hypothesis to test, rather than an assumption of behavioral bounded rationality."
          }
        ],
        [
          "eq",
          "\\log K_{t+1}=b_0(z_t)+b_1(z_t)\\log K_t,\\qquad K_t=H^{-1}\\sum_i a_{it},\\quad L_t=H^{-1}\\sum_i e_{it}",
          "预测规则与一致的人均资本/劳动单位",
          "Forecast rule and consistent per-household capital/labor units"
        ],
        [
          "p",
          {
            "zh": "猜测全部预测系数，求家庭选择，模拟总量及条件个体转移，重估规则并阻尼更新。个体就业转移可能依赖总量制度对。收敛应检查全部系数，而非仅斜率。 源文的阻尼更新使用 $\\lambda=0.5$，需检查各制度的截距及斜率。",
            "en": "Guess all forecast coefficients, solve household choices, simulate aggregate and conditional idiosyncratic transitions, re-estimate the rule and damp updates. Idiosyncratic employment transitions may depend on the pair of aggregate regimes. Convergence checks all coefficients, not only slopes. The source’s damped update uses $\\lambda=0.5$; check every regime-specific intercept and slope."
          }
        ],
        [
          "p",
          {
            "zh": "应检查样本外预测误差，并比较更丰富的矩规则或更精细基准。高回归 R² 本身可能掩盖累积误差。财富对数正态并非必要或保证；均值是否充分取决于经济与冲击。运行时间由实现决定，当前检查点没有复现 KS 总量解。 所引 0.01% 基准指一期资本预测误差，不是均衡价格或家庭政策误差；当前检查点并未复现该原始校准。",
            "en": "Validate out-of-sample forecast errors and compare richer moment rules or a higher-resolution benchmark. A high regression R² alone can hide accumulated errors. Lognormal wealth is neither required nor guaranteed; the sufficiency of the mean depends on the economy and shock. Runtime is implementation-specific, and the present checkpoint does not reproduce a KS aggregate solve. The cited 0.01% benchmark concerns one-period-ahead capital forecast error, not equilibrium-price or household-policy error; this checkpoint does not reproduce that original calibration."
          }
        ],
        [
          "q",
          {
            "zh": "什么能够验证 Krusell–Smith 的近似聚合？",
            "en": "What validates approximate aggregation in Krusell–Smith?"
          },
          [
            [
              "相关预测误差较小，且对更丰富的分布统计稳健。",
              "Small relevant forecast errors and stability against richer distribution summaries.",
              true,
              "均值规律是需要检验的近似；高样本内 R² 或对数正态假设本身不足够。",
              "The mean-based law is an approximation to test; a high in-sample R² or lognormal assumption alone is insufficient."
            ],
            [
              "仅假设对数正态分布。",
              "An assumed lognormal distribution alone.",
              false,
              "均值规律是需要检验的近似；高样本内 R² 或对数正态假设本身不足够。",
              "The mean-based law is an approximation to test; a high in-sample R² or lognormal assumption alone is insufficient."
            ],
            [
              "仅斜率收敛。",
              "Only slope convergence.",
              false,
              "均值规律是需要检验的近似；高样本内 R² 或对数正态假设本身不足够。",
              "The mean-based law is an approximation to test; a high in-sample R² or lognormal assumption alone is insufficient."
            ],
            [
              "将家庭称为有限理性。",
              "Calling households boundedly rational.",
              false,
              "均值规律是需要检验的近似；高样本内 R² 或对数正态假设本身不足够。",
              "The mean-based law is an approximation to test; a high in-sample R² or lognormal assumption alone is insufficient."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "序列空间雅可比：在稳态附近线性化",
        "en": "Sequence-space Jacobian: linearizing around steady state"
      },
      "bl": [
        [
          "p",
          {
            "zh": "序列空间方法在稳态附近线性化家庭与均衡映射。消费响应同时包含个体政策与分布的变化。财富分布可以离散化并在状态空间求导；序列空间是一种计算组织方式，并不意味着分布无法线性化。",
            "en": "Sequence-space methods linearize the household and equilibrium mappings around a steady state. A consumption response includes changes in individual policy and in the distribution. A wealth distribution can be discretized and differentiated in state space; sequence space is a computational organization, not a claim that distributions cannot be linearized."
          }
        ],
        [
          "eq",
          "C_t=c_t^\\top\\mu_t,\\qquad \\mu_{t+1}=Q_t^\\top\\mu_t",
          "政策与分布共同决定消费",
          "Policy and distribution jointly determine consumption"
        ],
        [
          "eq",
          "dC_t=\\mu^{*\\top}dc_t+c^{*\\top}d\\mu_t,\\qquad d\\mu_{t+1}=Q^{*\\top}d\\mu_t+(dQ_t)^\\top\\mu^*",
          "直接政策项与传播的分布项",
          "The direct policy term and propagated distribution term"
        ],
        [
          "p",
          {
            "zh": "向后求导给出家庭对未来价格消息的政策响应，向前求导使分布把早期冲击传到后期总量。因此完整 Jacobian 同时包含冲击后的分布效应与冲击前的预期响应。固定分布会遗漏第二个渠道。",
            "en": "Backward household differentiation gives policy responses to news about future prices. Forward differentiation of the distribution then carries earlier shocks into later aggregates. Thus a complete Jacobian has entries after the shock date as well as anticipatory responses before it. Holding the distribution fixed omits this second channel."
          }
        ],
        [
          "p",
          {
            "zh": "逐一扰动每个日期的价格，向后求政策并向前推分布，可得到透明的完整列基准。Auclert、Bardóczy、Rognlie 与 Straub（2021）用假消息递推更高效地计算同一完整 Jacobian。固定分布的重复扰动既不是该算法，也不是完整总量导数。",
            "en": "Perturbing each dated price and solving backward policies plus forward distributions supplies a transparent full-column benchmark. Auclert, Bardóczy, Rognlie and Straub (2021) obtain the same complete Jacobian efficiently with fake-news recurrences. Repeated perturbation with a fixed distribution is neither that algorithm nor a complete aggregate derivative."
          }
        ],
        [
          "eq",
          "\\mathcal H_U\\,dU=-\\mathcal H_Z\\,dZ",
          "叠加所有均衡限制，求解内生序列",
          "Stack all equilibrium restrictions and solve for endogenous sequences"
        ],
        [
          "p",
          {
            "zh": "闭合系统需包括工资、收益率、生产率、资源平衡、资本时序及财政或货币规则。未预期总量冲击的初始分布固定，但未来分布内生变化。解释线性响应前应检查截断期限、资产网格误差和差分稳定性。",
            "en": "Include wages, returns, productivity, resource balance, capital timing and fiscal or monetary rules in the closure. The initial distribution is fixed for an unanticipated aggregate impulse; its future response is endogenous. Check horizon truncation, asset-grid error and finite-difference stability before interpreting a linear response."
          }
        ],
        [
          "q",
          {
            "zh": "为什么总消费 Jacobian 必须包括分布动态？",
            "en": "Why must an aggregate consumption Jacobian include distribution dynamics?"
          },
          [
            [
              "过去冲击同时改变后期分布与个体消费政策。",
              "Past shocks change the later distribution as well as individual consumption policies.",
              true,
              "导数为 $\\mu^{*\\top}dc+c^{*\\top}d\\mu$；第二项通过转移规律传播。",
              "The derivative is $\\mu^{*\\top}dc+c^{*\\top}d\\mu$; the second term propagates through the transition law."
            ],
            [
              "分布始终保持初始稳态。",
              "The distribution always stays at its initial steady state.",
              false,
              "导数为 $\\mu^{*\\top}dc+c^{*\\top}d\\mu$；第二项通过转移规律传播。",
              "The derivative is $\\mu^{*\\top}dc+c^{*\\top}d\\mu$; the second term propagates through the transition law."
            ],
            [
              "只有未来价格会影响当期总量。",
              "Only future prices can affect current aggregates.",
              false,
              "导数为 $\\mu^{*\\top}dc+c^{*\\top}d\\mu$；第二项通过转移规律传播。",
              "The derivative is $\\mu^{*\\top}dc+c^{*\\top}d\\mu$; the second term propagates through the transition law."
            ],
            [
              "固定分布导数就是完整假消息算法。",
              "A fixed-distribution derivative is the full fake-news algorithm.",
              false,
              "导数为 $\\mu^{*\\top}dc+c^{*\\top}d\\mu$；第二项通过转移规律传播。",
              "The derivative is $\\mu^{*\\top}dc+c^{*\\top}d\\mu$; the second term propagates through the transition law."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "HANK：异质性主体与新凯恩斯经济学的相遇",
        "en": "HANK: heterogeneous agents meet New Keynesian economics"
      },
      "bl": [
        [
          "p",
          {
            "zh": "HANK 在异质家庭资产负债表上加入黏性定价、货币政策和财政闭合。先前持有名义债券的预算收益由上期名义利率与当期通胀决定，不同于新债券的预期 Fisher 收益。",
            "en": "HANK adds sticky pricing, monetary policy and a fiscal closure to heterogeneous household balance sheets. The budget return on previously held nominal bonds is realized using last period’s nominal rate and current inflation; it differs from the expected Fisher return on a new bond."
          }
        ],
        [
          "eq",
          "\\pi_t=\\beta E_t\\pi_{t+1}+\\kappa\\widehat{mc}_t,\\qquad i_t=\\phi_\\pi\\pi_t+\\phi_y\\widehat Y_t+\\varepsilon_t^m",
          "定价响应实质边际成本的对数偏离，并明确产出反馈",
          "Pricing responds to log real marginal cost, with a stated output feedback"
        ],
        [
          "p",
          {
            "zh": "家庭政策与分布响应收入、资产重估及跨期激励。总量响应依赖市场出清、劳动需求、转移归宿及融资。高 MPC 家庭可能放大收入渠道，但不能推出普遍的双倍传导或财政乘数。",
            "en": "Household policies and distributions respond to income, asset revaluation and intertemporal incentives. Their aggregate response depends on market clearing, labor demand, transfer incidence and financing. High-MPC households can amplify income channels, but no universal doubling of transmission or fiscal multiplier follows."
          }
        ],
        [
          "p",
          {
            "zh": "完整模型需指定定价、分红、资产供给、政府预算及资源。序列空间导数可构造有限线性高斯观测系统和 Kalman 似然；分布异质性本身并不排除这种方法。矩准后验与高斯时间序列似然不同。",
            "en": "A complete model specifies pricing, dividends, asset supply, government budget and resources. Sequence-space derivatives may supply a finite linear Gaussian observation system and Kalman likelihood; distributional heterogeneity alone does not rule that out. Moment quasi-posteriors are different from a Gaussian time-series likelihood."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "异质性主体模型的估计策略",
        "en": "Estimation strategies for heterogeneous-agent models"
      },
      "bl": [
        [
          "p",
          {
            "en": "The estimation method follows the data and observation equation. A nonlinear distribution state requires a numerical representation, but it does not rule out a linear Gaussian approximation. Sequence-space impulse responses with Gaussian shocks can imply an observation covariance and time-series likelihood; a finite state-space approximation may be filtered. These choices need approximation and identification checks.",
            "zh": "估计方法取决于数据与观测方程。非线性分布状态需要数值表示，但不排除线性高斯近似。序列空间脉冲响应加高斯冲击可生成观测协方差与时间序列似然，有限状态空间近似也可滤波。这些选择都需要近似与识别检查。"
          }
        ],
        [
          "p",
          {
            "en": "Calibration uses documented external inputs and tests predictions not targeted in setting them. Uncertainty in those inputs can be propagated through sensitivity calculations or resampling. Fixing parameters by convention alone supplies no parameter standard error, while matching moments makes the statistical construction and target uncertainty essential.",
            "zh": "校准使用已记录外部输入，检验设定参数时未匹配的预测。输入不确定性可通过敏感性计算或重抽样传播。仅约定固定参数并不提供参数标准误，而匹配矩需要明确统计构造及目标不确定性。"
          }
        ],
        [
          "eq",
          "\\widehat\\theta=\\arg\\min_\\theta[m(\\theta)-\\widehat m]^\\top W[m(\\theta)-\\widehat m]",
          "矩估计需比较相同总体、单位与观测规律",
          "Moment estimation compares matching populations, units and observation rules"
        ],
        [
          "p",
          {
            "en": "Targets can combine survey wealth moments, panel income dynamics and well-defined consumption responses. The observed SCF point moments are now constructed, but no joint design covariance or estimated equilibrium map is supplied. Examine the rank and conditioning of the complete moment derivative, distinguish fitted from held-out restrictions, and propagate survey/imputation and simulation uncertainty before parameter inference.",
            "zh": "目标可结合调查财富矩、面板收入动态及明确定义消费响应。实际 SCF 点矩已经构造，但没有提供联合设计协方差或已估计均衡映射。参数推断前应检查完整矩导数的秩与条件，区分拟合和留出限制，并传递调查、插补及模拟不确定性。"
          }
        ],
        [
          "p",
          {
            "en": "Indirect inference estimates the same auxiliary model on observed and simulated samples, then compares its parameters. Specify the auxiliary estimator, simulation horizon, initialization and weighting. Auxiliary impulse responses require matching their shock identification and units to the structural simulation. Computational cost is the actual number of household, distribution and equilibrium solves, not the number of optimizer iterations alone.",
            "zh": "间接推断在真实与模拟样本上估计相同辅助模型，再比较其参数。需指定辅助估计量、模拟期限、初值与权重。辅助脉冲响应的冲击识别及单位必须匹配结构模拟。计算成本是实际家庭、分布及均衡求解次数，不能仅用优化迭代数表示。"
          }
        ],
        [
          "p",
          {
            "en": "Auclert et al. (2021) construct a Gaussian time-series likelihood from model-implied dynamics. A moment criterion $\\exp\\{-0.5[m(\\theta)-\\hat m]^\\top\\Sigma^{-1}[m(\\theta)-\\hat m]\\}$ instead defines a moment approximation or quasi-posterior. If $\\Sigma$ depends on $\\theta$, its normalization matters. Neither construction is an empirical fit without data and a recorded estimation run. Report prior sensitivity, identification, numerical error and chain diagnostics rather than unverified runtime or convergence claims.",
            "zh": "Auclert 等（2021）从模型动态构造高斯时间序列似然。矩准则 $\\exp\\{-0.5[m(\\theta)-\\hat m]^\\top\\Sigma^{-1}[m(\\theta)-\\hat m]\\}$ 则定义矩近似或准后验。$\\Sigma$ 若依赖 $\\theta$，其归一化不能忽略。没有数据与估计记录，两者都不是实证拟合。应报告先验敏感性、识别、数值误差与链诊断，不能引用未验证时间或收敛结论。"
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "固定价格家庭检查点",
        "en": "Fixed-price household checkpoint"
      },
      "bl": [
        [
          "p",
          {
            "en": "The executable module `code/ch24/ha_stationary.py` is a fixed-price stationary household problem. It uses $\\beta=0.96$, CRRA curvature 2, return $r=0.02$, wage $w=1$, an 80-point asset grid from 0 to 20, income states 0.5 and 1.5, and transition matrix [[0.9,0.1],[0.1,0.9]]. These prices are inputs; the module does not clear a capital market.",
            "zh": "可执行模块 `code/ch24/ha_stationary.py` 解固定价格下的平稳家庭问题。输入为 $\\beta=0.96$、CRRA 曲率 2、收益率 $r=0.02$、工资 $w=1$、[0,20] 上 80 点资产网格、收入状态 0.5 和 1.5，以及转移矩阵 [[0.9,0.1],[0.1,0.9]]。这些价格是外生输入；模块并不求资本市场出清。"
          }
        ],
        [
          "p",
          {
            "zh": "模块在指定网格上求家庭选择，并传播联合资产—收入分布。检查应涵盖 Bellman 残差、转移行和、分布质量非负、总质量为一及平稳性。比较资产上限和网格精度；网格选择与插值属于数值近似。",
            "en": "It solves household choices on the stated grid and propagates their joint asset-income distribution. Checks should cover the Bellman residual, transition row sums, nonnegative distribution mass, total mass one and stationarity. Compare asset upper bounds and grid resolution; grid-point decisions and interpolation are numerical approximations."
          }
        ],
        [
          "p",
          {
            "en": "This checkpoint verifies household choices and stationary mass at supplied prices. The separate SCF program constructs actual weighted survey moments; it neither replaces the model asset with survey total net worth nor estimates equilibrium capital, an income process or HANK responses.",
            "zh": "该检查点在给定价格下验证家庭选择与平稳质量。独立 SCF 程序构造实际加权调查矩；它既没有把调查总净资产直接替换为模型资产，也没有估计均衡资本、收入过程或 HANK 响应。"
          }
        ],
        [
          "q",
          {
            "zh": "随书 ha_stationary.py 模块求解什么？",
            "en": "What does the supplied ha_stationary.py module solve?"
          },
          [
            [
              "外生给定价格下的家庭政策与平稳分布。",
              "A household policy and stationary distribution at externally given prices.",
              true,
              "一般均衡还需企业价格与市场出清；该检查点没有实现这些部分。",
              "General equilibrium additionally requires firm prices and market clearing; those are not implemented in this checkpoint."
            ],
            [
              "完整估计的 SCF 一般均衡。",
              "A full estimated SCF general equilibrium.",
              false,
              "一般均衡还需企业价格与市场出清；该检查点没有实现这些部分。",
              "General equilibrium additionally requires firm prices and market clearing; those are not implemented in this checkpoint."
            ],
            [
              "HANK 货币均衡。",
              "A HANK monetary equilibrium.",
              false,
              "一般均衡还需企业价格与市场出清；该检查点没有实现这些部分。",
              "General equilibrium additionally requires firm prices and market clearing; those are not implemented in this checkpoint."
            ],
            [
              "财政福利排名。",
              "A fiscal welfare ranking.",
              false,
              "一般均衡还需企业价格与市场出清；该检查点没有实现这些部分。",
              "General equilibrium additionally requires firm prices and market clearing; those are not implemented in this checkpoint."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "en": "Observed balance sheets in the 2019 SCF",
        "zh": "2019 SCF 的实际家庭资产负债表"
      },
      "bl": [
        [
          "p",
          {
            "en": "The [Federal Reserve 2019 SCF public summary](https://www.federalreserve.gov/econres/scf_2019.htm) now provides archived observations rather than a proposed dataset. The CSV ZIP scfp2019excel.zip was released 2024-04-03 and downloaded 2026-10-02; monetary variables are in 2022 dollars. `data/ch24/scf/download_manifest.json` records the URL, retrieval time and SHA-256 of both the unchanged ZIP and SCFP2019.csv member. Both are checked before analysis.",
            "zh": "[美联储 2019 SCF 公开汇总数据](https://www.federalreserve.gov/econres/scf_2019.htm) 现已归档，已经不是拟议数据。CSV ZIP scfp2019excel.zip 发布于 2024-04-03，下载于 2026-10-02，金额采用 2022 年美元。`data/ch24/scf/download_manifest.json` 记录 URL、获取时间、原样 ZIP 及 SCFP2019.csv 成员的 SHA-256；分析前两层哈希均核对。"
          }
        ],
        [
          "p",
          {
            "en": "There are 5,777 public families and 28,885 rows: exactly five imputations per family. The extract retains YY1/Y1, WGT, AGE, NETWORTH, LIQ and INCOME, validates family/implicate identity and positive finite weights, and includes all public-summary families. No age restriction, tail trimming, winsorization or deletion of zero/negative net worth is applied. Public disclosure adjustments and summary variables can differ from internal Federal Reserve estimates.",
            "zh": "公开数据有 5,777 个家庭、28,885 行，每个家庭恰好五个插补。提取保留 YY1/Y1、WGT、AGE、NETWORTH、LIQ 和 INCOME，验证家庭/插补标识及正有限权重，并纳入全部公开汇总家庭。没有年龄限制、截尾、缩尾或删除零/负净资产。公开披露处理与汇总变量可能使结果区别于美联储内部估计。"
          }
        ],
        [
          "p",
          {
            "en": "Normalize WGT within each implicate and calculate its own nonlinear point statistics, then average the five results, as the [SCF FAQ](https://www.federalreserve.gov/econres/scf_faqs.htm) explains. The median is the left inverse weighted CDF. Gini uses weighted pairwise absolute differences and retains negative values. The top decile contains exactly 10% weighted population mass, splitting the cutoff family weight; pooling implicates first need not reproduce their average median.",
            "zh": "按 [SCF FAQ](https://www.federalreserve.gov/econres/scf_faqs.htm)，在每个插补版本内归一化 WGT、计算各自的非线性点统计，再平均五个结果。中位数取加权 CDF 的左逆。Gini 使用加权两两绝对差并保留负值。顶部十分位包含恰好 10% 的加权人口质量，对阈值家庭权重按比例拆分；先合并所有插补行不能保证得到五个中位数的平均。"
          }
        ],
        [
          "p",
          {
            "en": "These point moments do not estimate $\\beta$, income risk, borrowing constraints or GE prices. NETWORTH includes housing, retirement and business equity and financial assets net of debt; it differs from the one risk-free asset in `code/ch24/ha_stationary.py`. The descriptive liquid-assets cutoff is 1,000 in 2022 dollars, not a fitted constraint or MPC.",
            "zh": "这些点矩没有估计 $\\beta$、收入风险、借贷限制或 GE 价格。NETWORTH 为住房、退休账户、企业股权、金融资产扣除债务的净值，与 `code/ch24/ha_stationary.py` 的单一无风险资产不同。流动资产阈值为 2022 年美元 1,000，只是声明的描述界限，不是拟合约束或 MPC。"
          }
        ],
        [
          "q",
          {
            "zh": "应如何处理 SCF 的五个插补版本？",
            "en": "How should the five SCF implicates be treated?"
          },
          [
            [
              "视为每户的多重插补，并结合调查设计合并。",
              "As multiple imputations of each household, combined with the survey design.",
              true,
              "每个插补版本独立计算加权非线性点统计，再平均五个结果。抽样/插补 SE 还需要文档规定的独立重复权重程序；本描述程序没有实现该方差步骤。",
              "Compute weighted nonlinear point statistics separately in each implicate and average the five results. Sampling/imputation SEs also need the documented separate replicate-weight procedure, which this descriptive program does not implement."
            ],
            [
              "视为五个独立家庭。",
              "As five independent households.",
              false,
              "每个插补版本独立计算加权非线性点统计，再平均五个结果。抽样/插补 SE 还需要文档规定的独立重复权重程序；本描述程序没有实现该方差步骤。",
              "Compute weighted nonlinear point statistics separately in each implicate and average the five results. Sampling/imputation SEs also need the documented separate replicate-weight procedure, which this descriptive program does not implement."
            ],
            [
              "忽略全部调查权重。",
              "Ignore all survey weights.",
              false,
              "每个插补版本独立计算加权非线性点统计，再平均五个结果。抽样/插补 SE 还需要文档规定的独立重复权重程序；本描述程序没有实现该方差步骤。",
              "Compute weighted nonlinear point statistics separately in each implicate and average the five results. Sampling/imputation SEs also need the documented separate replicate-weight procedure, which this descriptive program does not implement."
            ],
            [
              "每户仅取最大财富值。",
              "Keep the largest wealth value for each household.",
              false,
              "每个插补版本独立计算加权非线性点统计，再平均五个结果。抽样/插补 SE 还需要文档规定的独立重复权重程序；本描述程序没有实现该方差步骤。",
              "Compute weighted nonlinear point statistics separately in each implicate and average the five results. Sampling/imputation SEs also need the documented separate replicate-weight procedure, which this descriptive program does not implement."
            ]
          ]
        ],
        [
          "table",
          {
            "head": [
              {
                "en": "Statistic",
                "zh": "统计量"
              },
              {
                "en": "Average",
                "zh": "平均点值"
              },
              {
                "en": "Implicate range",
                "zh": "插补范围"
              }
            ],
            "rows": [
              [
                {
                  "en": "Mean net worth",
                  "zh": "平均净资产"
                },
                "865,704",
                "853,904–874,143"
              ],
              [
                {
                  "en": "Median net worth",
                  "zh": "净资产中位数"
                },
                "140,856",
                "139,470–142,316"
              ],
              [
                {
                  "en": "Wealth Gini",
                  "zh": "财富 Gini"
                },
                "0.85236",
                "0.85160–0.85323"
              ],
              [
                {
                  "en": "Top-decile wealth share",
                  "zh": "顶部十分位财富份额"
                },
                "0.76454",
                "0.76251–0.76695"
              ],
              [
                {
                  "en": "Negative-net-worth fraction",
                  "zh": "负净资产比例"
                },
                "0.10433",
                "0.10254–0.10521"
              ],
              [
                {
                  "en": "Liquid assets below 1,000",
                  "zh": "流动资产低于 1,000"
                },
                "0.22041",
                "0.21905–0.22188"
              ]
            ],
            "capEn": "Weighted point estimates averaged across five implicates; dollars are 2022 dollars. Ranges are not confidence intervals.",
            "capZh": "五个插补版本分别加权后平均的点估计；金额为 2022 年美元，范围不是置信区间。"
          }
        ],
        [
          "p",
          {
            "en": "Each weighted Lorenz curve is interpolated at the same 101 population-share points from 0 to 1, then the five curves are averaged. Bottom wealth shares can be negative because indebted families remain in the sample. `data/ch24/scf/results/lorenz.csv` contains all five curves and their mean; their spread is imputation variation, not a design-SE band.",
            "zh": "每个加权 Lorenz 曲线在 0 至 1 相同的 101 个人口份额点上插值，再平均五条曲线。负债家庭保留，因此底部财富份额可为负。`data/ch24/scf/results/lorenz.csv` 包含五条曲线及均值；曲线间差异是插补变化，不是设计 SE 带。"
          }
        ],
        [
          "p",
          {
            "en": "Separate public replicate weights and the [Federal Reserve standard-error procedure](https://www.federalreserve.gov/econres/files/Standard_Error_Documentation.pdf) are available, but are not implemented here. The implicate min/max range is descriptive sensitivity, not an SE or interval. Treating 28,885 rows as independent, dividing an implicate range by a square root, or applying a J test without a joint survey covariance would claim unsupported precision.",
            "zh": "独立公开重复权重与[美联储标准误程序](https://www.federalreserve.gov/econres/files/Standard_Error_Documentation.pdf) 可以获得，但本程序没有实现。插补最小/最大范围只是描述敏感性，不是 SE 或区间。将 28,885 行当作独立样本、把插补范围除以平方根、或没有联合调查协方差就做 J 检验，都会声称没有依据的精度。"
          }
        ],
        [
          "p",
          {
            "en": "A model comparison needs a liquid/illiquid wealth measurement law, a common population and dollar-income scale, and consistent periods for $\\beta$, depreciation and income dynamics. Fixed prices $r=0.02, w=1$ supply only a household mechanism. GE adds firm first-order conditions, a household and measure solve at every candidate price, and a checked capital-market root; it has not been estimated from these moments. Financing, asset supply, labor income and transition prices must additionally be specified for a fiscal multiplier. A static liquidity fraction cannot supply a transfer spending response.",
            "zh": "模型比较需要流动/非流动财富测量方程、共同人口与美元收入尺度，以及 $\\beta$、折旧和收入动态的一致周期。固定价格 $r=0.02$、$w=1$ 只提供家庭机制。GE 还需企业一阶条件、每个候选价格下的家庭与测度求解，以及经过验证的资本市场根；这些矩没有估计这个均衡。财政乘数还要声明融资、资产供给、劳动收入和转移价格；静态流动性比例不能提供转移支出响应。"
          }
        ],
        [
          "p",
          {
            "en": "Run `code/ch24/scf_moments.py` offline to hash-check the archived ZIP and export `data/ch24/scf/teaching_extract.csv`, separate implicate moments, moments.csv and lorenz.csv in `data/ch24/scf/results/`. The same calculation is imported by `code/textbook/examples/ch24_scf_observed_moments.py` and `notebooks/ch24/ch24_scf_observed_moments.ipynb`. Explicit --download refreshes the source version. Point moments are complete; survey design SEs, preference estimation, MPCs and GE/HANK policy estimates are outside this calculation.",
            "zh": "离线运行 `code/ch24/scf_moments.py` 即核对归档 ZIP 的哈希并导出 `data/ch24/scf/teaching_extract.csv`，以及 `data/ch24/scf/results/` 下各插补矩、moments.csv 和 lorenz.csv。`code/textbook/examples/ch24_scf_observed_moments.py` 和 `notebooks/ch24/ch24_scf_observed_moments.ipynb` 导入同一计算。显式 --download 才刷新来源版本。点矩已经完成；调查设计 SE、偏好估计、MPC 及 GE/HANK 政策估计不属于本次计算。"
          }
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "有待设定的政策实验",
        "en": "Policy experiments to specify"
      },
      "bl": [
        [
          "p",
          {
            "zh": "税收、保险或债务实验需要完整基准均衡与明确融资的改革。当前文件没有拟合 SCF 基准或数值政策输出。旧版税收、保险、债务及福利表均已撤回。",
            "en": "A tax, insurance or debt experiment requires a complete baseline equilibrium and an explicitly financed reform. No fitted SCF baseline or numerical policy output is present. The old tax, insurance, debt and welfare tables are withdrawn."
          }
        ],
        [
          "p",
          {
            "zh": "需明确税基、阈值与收入，保险资格及融资，资产或债务供给，以及过渡路径。高于资产网格的财富阈值不产生税收。劳动外生的模型不能量化劳动供给扭曲，非负资产网格不能表示家庭债务。转移支付重分配购买力，不会机械创造实物资本。",
            "en": "Specify the tax base, thresholds and revenues, insurance eligibility and funding, asset or debt supply, and the transition path. A wealth threshold above the asset grid raises no revenue. With exogenous labor, a model cannot quantify a labor-supply distortion. A nonnegative asset grid cannot represent household debt. Transfers redistribute purchasing power; they do not mechanically create physical capital."
          }
        ],
        [
          "eq",
          "(1+\\lambda(x))^{1-\\gamma}\\,V_0(x)=V_1(x)",
          "纯幂归一化且 $\\gamma\\ne 1$ 时的 CRRA 消费等价比较",
          "CRRA consumption-equivalent comparison when utility has the pure power normalization and $\\gamma\\ne 1$"
        ],
        [
          "p",
          {
            "zh": "对数效用极限需单独处理，并说明效用归一化。效用差不是 CEV，家庭 CEV 的均值既不是 Pareto 标准，也通常不等于总量 CEV。政策比较应使用共同初始分布，并包括税收、资源成本和过渡动态。",
            "en": "Use the log-utility limit separately and state the utility normalization. A utility difference is not a CEV, and the mean of household CEVs is neither a Pareto criterion nor generally an aggregate CEV. Compare policies from a common initial distribution and include taxes, resource costs and transition dynamics."
          }
        ],
        [
          "q",
          {
            "zh": "有融资的政策福利比较需要什么？",
            "en": "What is required for a financed policy welfare comparison?"
          },
          [
            [
              "完整闭合、过渡路径、共同初始分布及一致 CEV 归一化。",
              "A complete closure, transition path, common initial distribution and consistent CEV normalization.",
              true,
              "分布性得失取决于融资、均衡价格及过渡动态，而非仅转移金额。",
              "Distributional gains and losses depend on financing, equilibrium prices and transition dynamics, not just a transfer amount."
            ],
            [
              "把转移支付当作新产生的实物资本。",
              "Treat transfers as newly created physical capital.",
              false,
              "分布性得失取决于融资、均衡价格及过渡动态，而非仅转移金额。",
              "Distributional gains and losses depend on financing, equilibrium prices and transition dynamics, not just a transfer amount."
            ],
            [
              "仅凭平均效用推断 Pareto 改进。",
              "Infer Pareto improvement from mean utility alone.",
              false,
              "分布性得失取决于融资、均衡价格及过渡动态，而非仅转移金额。",
              "Distributional gains and losses depend on financing, equilibrium prices and transition dynamics, not just a transfer amount."
            ],
            [
              "省略政府预算。",
              "Omit the government budget.",
              false,
              "分布性得失取决于融资、均衡价格及过渡动态，而非仅转移金额。",
              "Distributional gains and losses depend on financing, equilibrium prices and transition dynamics, not just a transfer amount."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s12",
      "t": {
        "zh": "MPC 与财政乘数",
        "en": "MPCs and fiscal multipliers"
      },
      "bl": [
        [
          "p",
          {
            "zh": "MPC 是家庭消费对收入或财富变化的响应；财政乘数是每单位有融资支出带来的总产出响应。均衡劳动需求、价格、税收、转移及资源平衡连接二者，高 MPC 本身不能决定乘数。",
            "en": "An MPC is a household consumption response to an income or wealth change; a fiscal multiplier is the aggregate output response per unit of financed spending. Equilibrium labor demand, prices, taxes, transfers and resource balance connect the two. A high MPC alone does not determine the multiplier."
          }
        ]
      ]
    },
    {
      "id": "s13",
      "t": {
        "zh": "实现能够确立的结论",
        "en": "What the implementation establishes"
      },
      "bl": [
        [
          "p",
          {
            "en": "The fixed-price checkpoint connects household choices to stationary mass. The observed SCF program separately establishes weighted public-survey wealth concentration under explicit units and imputation rules. Matching the two requires a measurement model; market-clearing, HANK likelihoods and financed welfare rankings still require additional economic blocks.",
            "zh": "固定价格检查点把家庭选择连接到平稳质量。实际 SCF 程序另在明确单位与插补规则下确立公开调查财富集中度。将二者匹配需要测量模型；市场出清、HANK 似然及有融资福利排名仍需额外经济模块。"
          }
        ]
      ]
    },
    {
      "id": "s14",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本节收录源文第 13 节（`13_exercises.tex`）中的**全部 15 道练习**，按原书四类分组：**解释**、**推导**、**计算与可复现性**、**扩展**。每道练习都给出可选的答案选项，**正确选项的 why 说明就是详细的解答过程**（含推导步骤与所需数值）；错误选项的 why 说明也点出常见错误在哪里。",
            "en": "This section reproduces **all 15 exercises** from the source's Section 13 (`13_exercises.tex`), grouped as in the book: **Interpretation**, **Derivation**, **Computation and reproducibility**, and **Extensions**. Each exercise is presented with answer options; the **why note on the correct option is the detailed worked solution** (with derivation steps and the needed numbers), and the why notes on the incorrect options point out the common mistake."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**一、解释类（Interpretation）。**",
            "en": "**1. Interpretation.**"
          }
        ],
        [
          "q",
          {
            "zh": "解释未保险收入风险如何影响储蓄与均衡收益率。说明严格收益比较所需假设，并讨论为何比较静态符号需模型验证。",
            "en": "Explain how uninsured income risk can affect saving and the equilibrium return. State the assumptions required for a strict return comparison and discuss why comparative-static signs require model verification."
          },
          [
            [
              "CRRA 在 $\\gamma>0$ 时有正审慎性；均衡效应需要政策/分布与市场闭合。",
              "CRRA prudence is positive for $\\gamma>0$; its equilibrium effect needs the policy/distribution and market closure.",
              true,
              "均值保持风险下，凸边际效用可提高预防性激励，但 Jensen 本身不能排序完整政策或均衡收益。严格比较取决于约束、风险及存在性条件。本文件没有建立普遍数值差距。",
              "Convex marginal utility can raise precautionary incentives under mean-preserving risk, but Jensen alone does not order complete policy functions or equilibrium returns. Strict comparisons depend on constraints, risk and existence conditions. No universal numeric gap is established here."
            ],
            [
              "差距来自借贷约束把受约束家庭的财富强行推到 $\\underline{a}$，与谨慎动机无关",
              "The gap comes from the borrowing constraint forcing constrained households' wealth to $\\underline{a}$, independently of prudence",
              false,
              "均值保持风险下，凸边际效用可提高预防性激励，但 Jensen 本身不能排序完整政策或均衡收益。严格比较取决于约束、风险及存在性条件。本文件没有建立普遍数值差距。",
              "Convex marginal utility can raise precautionary incentives under mean-preserving risk, but Jensen alone does not order complete policy functions or equilibrium returns. Strict comparisons depend on constraints, risk and existence conditions. No universal numeric gap is established here."
            ],
            [
              "差距来自企业资本需求曲线的斜率 $\\alpha$，与家庭侧无关",
              "The gap comes from the slope $\\alpha$ of the firm's capital demand curve, not from the household side",
              false,
              "均值保持风险下，凸边际效用可提高预防性激励，但 Jensen 本身不能排序完整政策或均衡收益。严格比较取决于约束、风险及存在性条件。本文件没有建立普遍数值差距。",
              "Convex marginal utility can raise precautionary incentives under mean-preserving risk, but Jensen alone does not order complete policy functions or equilibrium returns. Strict comparisons depend on constraints, risk and existence conditions. No universal numeric gap is established here."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "计算指定模型中不同资产和收入状态家庭的 MPC。区分政策选择借贷下界与仅从该资产水平开始，并明确冲击期限与单位。",
            "en": "Compute MPCs for households with different assets and income states in the stated model. Distinguish a policy choosing the borrowing bound from simply starting at that asset level, and specify the shock horizon and units."
          },
          [
            [
              "冲击后仍受约束的家庭可完全花掉边际现金；资产水平本身不能固定 MPC。",
              "A household constrained after the shock can spend the marginal cash fully; asset level alone does not fix the MPC.",
              true,
              "应明确转移大小、期限及状态条件，重解储蓄，在固定价格约定下计算 [c(转移+h)−c(转移)]/h。初始资产在下界不同于下期储蓄选择在下界。制度切换处用单侧响应，并对网格误差缩小 h。应报告计算的异质性，Euler 最优性并不推出富家庭普遍 .1 MPC。",
              "Specify the size, horizon and state contingency of the transfer; resolve saving and compute [c(transfer+h)−c(transfer)]/h with price convention fixed. Starting at the asset lower bound differs from choosing next saving there. At a regime switch use one-sided responses and reduce h against grid error. Report computed heterogeneity; a universal rich-household MPC of .1 is not implied by Euler optimality."
            ],
            [
              "两类家庭的 MPC 都是 1，因为 $e \\in \\{0,1\\}$ 只有两个状态",
              "Both types have MPC equal to 1 because $e \\in \\{0,1\\}$ has only two states",
              false,
              "应明确转移大小、期限及状态条件，重解储蓄，在固定价格约定下计算 [c(转移+h)−c(转移)]/h。初始资产在下界不同于下期储蓄选择在下界。制度切换处用单侧响应，并对网格误差缩小 h。应报告计算的异质性，Euler 最优性并不推出富家庭普遍 .1 MPC。",
              "Specify the size, horizon and state contingency of the transfer; resolve saving and compute [c(transfer+h)−c(transfer)]/h with price convention fixed. Starting at the asset lower bound differs from choosing next saving there. At a regime switch use one-sided responses and reduce h against grid error. Report computed heterogeneity; a universal rich-household MPC of .1 is not implied by Euler optimality."
            ],
            [
              "不受约束家庭的 MPC 恰好等于 $r$，与 $\\beta$ 无关",
              "The unconstrained MPC equals exactly $r$ and is independent of $\\beta$",
              false,
              "应明确转移大小、期限及状态条件，重解储蓄，在固定价格约定下计算 [c(转移+h)−c(转移)]/h。初始资产在下界不同于下期储蓄选择在下界。制度切换处用单侧响应，并对网格误差缩小 h。应报告计算的异质性，Euler 最优性并不推出富家庭普遍 .1 MPC。",
              "Specify the size, horizon and state contingency of the transfer; resolve saving and compute [c(transfer+h)−c(transfer)]/h with price convention fixed. Starting at the asset lower bound differs from choosing next saving there. At a regime switch use one-sided responses and reduce h against grid error. Report computed heterogeneity; a universal rich-household MPC of .1 is not implied by Euler optimality."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Assess a mean-based Krusell–Smith forecast law under the stated calibration. Compare recursive forecast, Euler and market-clearing errors with richer distribution summaries. Explain why neither a high one-step R² nor a unimodal/bimodal label alone decides accuracy.",
            "zh": "在指定校准下评价基于均值的 Krusell–Smith 预测规律，比较递归预测、Euler 与市场出清误差及更丰富分布统计。解释为何高一期 R² 或单峰/双峰标签都不能单独决定精度。"
          },
          [
            [
              "近似加总是需要在指定经济中验证的数值性质。",
              "Approximate aggregation is a numerical property to validate under the specified economy.",
              true,
              "当期价格可依赖总 K/L，但未来储蓄仍可能依赖完整分布。若被遗漏分布特征在所检验路径上影响很小，基于均值的规律才适用。应比较均值相同的分布、丰富预测规则，并检查递归误差与 Euler 残差。双峰可能重要，但双峰或对数正态本身都不能证明成功或失败。",
              "The current price schedule can depend on aggregate K/L while future saving still depends on the full distribution. A mean-based law works if omitted distribution features have small relevant effects over the tested paths. Compare distributions with the same mean, enrich the forecast rule, and inspect recursive errors and Euler residuals. Bimodality can matter, but neither bimodality nor lognormality alone proves success or failure."
            ],
            [
              "不会：因为 $\\beta_0, \\beta_1$ 只在单峰分布下才是常数，双峰会改变回归系数的个数",
              "It would not: $\\beta_0, \\beta_1$ are constants only under unimodality, and bimodality changes the number of regression coefficients",
              false,
              "当期价格可依赖总 K/L，但未来储蓄仍可能依赖完整分布。若被遗漏分布特征在所检验路径上影响很小，基于均值的规律才适用。应比较均值相同的分布、丰富预测规则，并检查递归误差与 Euler 残差。双峰可能重要，但双峰或对数正态本身都不能证明成功或失败。",
              "The current price schedule can depend on aggregate K/L while future saving still depends on the full distribution. A mean-based law works if omitted distribution features have small relevant effects over the tested paths. Compare distributions with the same mean, enrich the forecast rule, and inspect recursive errors and Euler residuals. Bimodality can matter, but neither bimodality nor lognormality alone proves success or failure."
            ],
            [
              "会：均值仍然是分布的一阶矩，任何分布的均值都足以预测总量资本",
              "It would: the mean is still the first moment, and the mean of any distribution suffices to forecast aggregate capital",
              false,
              "当期价格可依赖总 K/L，但未来储蓄仍可能依赖完整分布。若被遗漏分布特征在所检验路径上影响很小，基于均值的规律才适用。应比较均值相同的分布、丰富预测规则，并检查递归误差与 Euler 残差。双峰可能重要，但双峰或对数正态本身都不能证明成功或失败。",
              "The current price schedule can depend on aggregate K/L while future saving still depends on the full distribution. A mean-based law works if omitted distribution features have small relevant effects over the tested paths. Compare distributions with the same mean, enrich the forecast rule, and inspect recursive errors and Euler residuals. Bimodality can matter, but neither bimodality nor lognormality alone proves success or failure."
            ]
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "**二、推导类（Derivation）。**",
            "en": "**2. Derivation.**"
          }
        ],
        [
          "q",
          {
            "zh": "说明建立平稳资本均衡存在性的条件。解释为何仅所列家庭假设不能证明唯一，并检查联合链与市场出清映射。",
            "en": "State conditions that establish existence of a stationary capital equilibrium. Explain why the listed household assumptions alone do not prove uniqueness; inspect the joint chain and market-clearing map."
          },
          [
            [
              "存在性与唯一性需要不同条件；$\\beta<1$ 和借贷界限本身不足。",
              "Existence and uniqueness need separate conditions; $\\beta<1$ and a borrowing bound alone are insufficient.",
              true,
              "存在性需连续家庭解与平稳联合分布在可行紧价格区间产生连续超额资本映射，并使两端异号。严格单调可进一步保证唯一，但这些都是额外条件：$\\beta<1$ 与借贷界限本身不能建立它们，网格切换或多个递归类需要数值检查。",
              "A continuous household solution and a stationary joint distribution must generate a continuous excess-capital map on an admissible compact price interval, with opposite signs at its endpoints for existence. Strict monotonicity then suffices for uniqueness. These are additional conditions: $\\beta<1$ and a borrowing bound alone do not establish them, and grid switching or multiple recurrent classes require numerical inspection."
            ],
            [
              "因为 $K^s(r)$ 随 $r$ 递减，两条曲线都向下倾斜，所以必存在唯一交点",
              "Because $K^s(r)$ is decreasing in $r$, both curves slope downward, so a unique crossing must exist",
              false,
              "存在性需连续家庭解与平稳联合分布在可行紧价格区间产生连续超额资本映射，并使两端异号。严格单调可进一步保证唯一，但这些都是额外条件：$\\beta<1$ 与借贷界限本身不能建立它们，网格切换或多个递归类需要数值检查。",
              "A continuous household solution and a stationary joint distribution must generate a continuous excess-capital map on an admissible compact price interval, with opposite signs at its endpoints for existence. Strict monotonicity then suffices for uniqueness. These are additional conditions: $\\beta<1$ and a borrowing bound alone do not establish them, and grid switching or multiple recurrent classes require numerical inspection."
            ],
            [
              "不存在性只可能因为借款人太多，与耐心程度无关",
              "Non-existence can only arise because there are too many borrowers and is unrelated to patience",
              false,
              "存在性需连续家庭解与平稳联合分布在可行紧价格区间产生连续超额资本映射，并使两端异号。严格单调可进一步保证唯一，但这些都是额外条件：$\\beta<1$ 与借贷界限本身不能建立它们，网格切换或多个递归类需要数值检查。",
              "A continuous household solution and a stationary joint distribution must generate a continuous excess-capital map on an admissible compact price interval, with opposite signs at its endpoints for existence. Strict monotonicity then suffices for uniqueness. These are additional conditions: $\\beta<1$ and a borrowing bound alone do not establish them, and grid switching or multiple recurrent classes require numerical inspection."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Exercise 21.5 (Distribution eigenvector)**: Show that the stationary distribution $\\mu^*$ is the eigenvector of the transposed transition matrix $T^\\top$ corresponding to eigenvalue 1. Prove that $\\mu^*$ is unique if the Markov chain $(a,e)$ induced by $(g,\\Pi)$ is irreducible and aperiodic.",
            "zh": "**练习 21.5（分布的特征向量）**：证明平稳分布 $\\mu^*$ 是转置转移矩阵 $T^\\top$ 对应特征值 1 的特征向量。证明若由 $(g,\\Pi)$ 诱导的马尔可夫链 $(a,e)$ 不可约且非周期，则 $\\mu^*$ 唯一。"
          },
          [
            [
              "使用 Qᵀ 的单位特征向量并归一化质量；唯一性需联合链不可约。",
              "Use the unit eigenvector of Qᵀ and normalize mass; uniqueness requires an irreducible joint chain.",
              true,
              "$Q$ 为行随机矩阵，平稳性为 $Q^\\top\\mu=\\mu$、$\\mathbf{1}^\\top\\mu=1$ 且 $\\mu\\ge 0$。有限不可约链有唯一平稳概率，非周期性还保证任意初始质量前向迭代收敛。需归一化特征向量符号与和；收入链不可约不保证联合链不可约。真实多个单位特征向量说明多个递归类，不能仅靠归一化修复。",
              "For row-stochastic $Q$, stationarity means $Q^\\top\\mu=\\mu$ with $\\mathbf{1}^\\top\\mu=1$ and $\\mu\\ge 0$. A finite irreducible chain has a unique stationary probability; aperiodicity additionally ensures forward-iteration convergence from arbitrary initial mass. Normalize the eigenvector’s sign and sum. Irreducibility of income alone does not guarantee irreducibility of the joint chain. Multiple genuine unit eigenvectors indicate multiple recurrent classes and cannot be repaired by normalization alone."
            ],
            [
              "特征向量应取 $T$ 而不是 $T^\\top$，二者给出不同的平稳分布",
              "The eigenvector should be taken from $T$ rather than $T^\\top$, and the two give different stationary distributions",
              false,
              "$Q$ 为行随机矩阵，平稳性为 $Q^\\top\\mu=\\mu$、$\\mathbf{1}^\\top\\mu=1$ 且 $\\mu\\ge 0$。有限不可约链有唯一平稳概率，非周期性还保证任意初始质量前向迭代收敛。需归一化特征向量符号与和；收入链不可约不保证联合链不可约。真实多个单位特征向量说明多个递归类，不能仅靠归一化修复。",
              "For row-stochastic $Q$, stationarity means $Q^\\top\\mu=\\mu$ with $\\mathbf{1}^\\top\\mu=1$ and $\\mu\\ge 0$. A finite irreducible chain has a unique stationary probability; aperiodicity additionally ensures forward-iteration convergence from arbitrary initial mass. Normalize the eigenvector’s sign and sum. Irreducibility of income alone does not guarantee irreducibility of the joint chain. Multiple genuine unit eigenvectors indicate multiple recurrent classes and cannot be repaired by normalization alone."
            ],
            [
              "收入链不可约即可保证联合资产—收入链的平稳分布唯一。",
              "An irreducible income chain alone guarantees a unique stationary distribution of joint assets and income.",
              false,
              "$Q$ 为行随机矩阵，平稳性为 $Q^\\top\\mu=\\mu$、$\\mathbf{1}^\\top\\mu=1$ 且 $\\mu\\ge 0$。有限不可约链有唯一平稳概率，非周期性还保证任意初始质量前向迭代收敛。需归一化特征向量符号与和；收入链不可约不保证联合链不可约。真实多个单位特征向量说明多个递归类，不能仅靠归一化修复。",
              "For row-stochastic $Q$, stationarity means $Q^\\top\\mu=\\mu$ with $\\mathbf{1}^\\top\\mu=1$ and $\\mu\\ge 0$. A finite irreducible chain has a unique stationary probability; aperiodicity additionally ensures forward-iteration convergence from arbitrary initial mass. Normalize the eigenvector’s sign and sum. Irreducibility of income alone does not guarantee irreducibility of the joint chain. Multiple genuine unit eigenvectors indicate multiple recurrent classes and cannot be repaired by normalization alone."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Derive the dated-interest aggregate consumption Jacobian. Separate backward policy responses from forward distribution propagation, and show why the latter can affect t>s even with later prices fixed.",
            "zh": "推导按日期利率冲击的总消费 Jacobian。区分向后政策响应与向前分布传播，说明即使后期价格固定，后者仍可影响 t>s。"
          },
          [
            [
              "向后微分政策、向前微分分布，再聚合两项导数。",
              "Differentiate policies backward and distributions forward, then aggregate both derivative terms.",
              true,
              "先向后微分家庭政策，得到 $dc_t$ 与诱导转移变化 $dQ_t$，再从固定初始质量向前传播 $d\\mu_{\\text{next}}=Q^{*\\top}d\\mu+dQ^\\top\\mu^*$。聚合 $dC=\\mu^{*\\top}dc+c^{*\\top}d\\mu$，第二项在价格冲击之后仍可非零。完整蛮力列可检验高效假消息递推，固定分布的储蓄差既不是完整导数也不是消费响应。",
              "Differentiate backward household policies to obtain $dc_t$ and induced transition changes $dQ_t$. Propagate $d\\mu_{\\text{next}}=Q^{*\\top}d\\mu+dQ^\\top\\mu^*$ forward, starting from fixed initial mass. Aggregate $dC=\\mu^{*\\top}dc+c^{*\\top}d\\mu$. The second term can remain nonzero after the price shock. Brute-force complete columns benchmark the efficient fake-news recurrence; a fixed-distribution savings difference is neither the full derivative nor the consumption response."
            ],
            [
              "扰动会向前传播到 $t>s$，因为家庭的预期会改变所有未来价格",
              "The perturbation propagates forward to $t>s$ because household expectations change all future prices",
              false,
              "先向后微分家庭政策，得到 $dc_t$ 与诱导转移变化 $dQ_t$，再从固定初始质量向前传播 $d\\mu_{\\text{next}}=Q^{*\\top}d\\mu+dQ^\\top\\mu^*$。聚合 $dC=\\mu^{*\\top}dc+c^{*\\top}d\\mu$，第二项在价格冲击之后仍可非零。完整蛮力列可检验高效假消息递推，固定分布的储蓄差既不是完整导数也不是消费响应。",
              "Differentiate backward household policies to obtain $dc_t$ and induced transition changes $dQ_t$. Propagate $d\\mu_{\\text{next}}=Q^{*\\top}d\\mu+dQ^\\top\\mu^*$ forward, starting from fixed initial mass. Aggregate $dC=\\mu^{*\\top}dc+c^{*\\top}d\\mu$. The second term can remain nonzero after the price shock. Brute-force complete columns benchmark the efficient fake-news recurrence; a fixed-distribution savings difference is neither the full derivative nor the consumption response."
            ],
            [
              "公式需要同时扰动 $r_s$ 与 $w_s$，单独扰动 $r_s$ 无法定义偏导",
              "The formula requires perturbing $r_s$ and $w_s$ together; perturbing $r_s$ alone does not define a partial derivative",
              false,
              "先向后微分家庭政策，得到 $dc_t$ 与诱导转移变化 $dQ_t$，再从固定初始质量向前传播 $d\\mu_{\\text{next}}=Q^{*\\top}d\\mu+dQ^\\top\\mu^*$。聚合 $dC=\\mu^{*\\top}dc+c^{*\\top}d\\mu$，第二项在价格冲击之后仍可非零。完整蛮力列可检验高效假消息递推，固定分布的储蓄差既不是完整导数也不是消费响应。",
              "Differentiate backward household policies to obtain $dc_t$ and induced transition changes $dQ_t$. Propagate $d\\mu_{\\text{next}}=Q^{*\\top}d\\mu+dQ^\\top\\mu^*$ forward, starting from fixed initial mass. Aggregate $dC=\\mu^{*\\top}dc+c^{*\\top}d\\mu$. The second term can remain nonzero after the price shock. Brute-force complete columns benchmark the efficient fake-news recurrence; a fixed-distribution savings difference is neither the full derivative nor the consumption response."
            ]
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "**三、计算与可复现性（Computation and reproducibility）。**",
            "en": "**3. Computation and reproducibility.**"
          }
        ],
        [
          "q",
          {
            "en": "**Solve Aiyagari steady state.** Use CRRA utility with $\\gamma=2$, $\\beta=0.96$, income states $e\\in\\{0.5,1.5\\}$ and $\\Pi=\\begin{pmatrix}0.9&0.1\\\\0.1&0.9\\end{pmatrix}$, $\\alpha=\\frac{1}{3}$, $\\delta=0.025$, and a 500-point asset grid on $[a_{\\min},50]$ with a documented natural borrowing convention. Solve the market-clearing root and compute wealth Gini, top 10% share and constrained fraction. Compare with properly constructed survey targets and parameter sensitivities, without assuming inequality-response signs.",
            "zh": "**求 Aiyagari 稳态。** 使用 CRRA 效用、$\\gamma=2$、$\\beta=0.96$、收入状态 $e\\in\\{0.5,1.5\\}$ 及 $\\Pi=\\begin{pmatrix}0.9&0.1\\\\0.1&0.9\\end{pmatrix}$、$\\alpha=\\frac{1}{3}$、$\\delta=0.025$，并在 $[a_{\\min},50]$ 上设 500 点资产网格，记录自然借贷界限的约定。求市场出清根，计算财富 Gini、最高 10% 份额及受约束比例。与正确构造的调查目标及参数敏感性比较，不预设不平等响应的符号。"
          },
          [
            [
              "求家庭政策、联合平稳质量和市场出清，再计算加权统计及敏感性。",
              "Solve household policies, joint stationary mass and market clearing, then compute weighted statistics and sensitivity.",
              true,
              "在 $r>0$ 与最低收入 $we_{\\min}$ 下，指定最坏情况偿债约定给自然资产界限 $-we_{\\min}/r$，必要时采用更严格可行界限。每个价格下求政策，构造联合行随机 $Q$ 并归一化 $\\mu$。资本需求还需劳动 $L$，应括住超额供给而非预设单调。最高十分位截点需分配部分质量，借贷约束按政策选择仅计一次。比较前匹配调查单位，参数符号应计算而非预设。",
              "For $r>0$ and minimum income $we_{\\min}$, the natural asset bound is $-we_{\\min}/r$ under the stated worst-case repayment convention; use a stricter admissible bound where needed. Solve policies at each price, build the joint row-stochastic $Q$ and normalize $\\mu$. Capital demand also uses labor $L$; bracket excess supply rather than assuming monotonicity. Allocate fractional mass at the top-decile cutoff and count a policy choosing the borrowing bound once. Match survey units before comparing, and compute parameter effects rather than presuming $\\sigma_e$ or $\\beta$ signs."
            ],
            [
              "应调整资本份额 $\\alpha$，因为它直接控制财富的集中度",
              "Adjust the capital share $\\alpha$, since it directly controls wealth concentration",
              false,
              "在 $r>0$ 与最低收入 $we_{\\min}$ 下，指定最坏情况偿债约定给自然资产界限 $-we_{\\min}/r$，必要时采用更严格可行界限。每个价格下求政策，构造联合行随机 $Q$ 并归一化 $\\mu$。资本需求还需劳动 $L$，应括住超额供给而非预设单调。最高十分位截点需分配部分质量，借贷约束按政策选择仅计一次。比较前匹配调查单位，参数符号应计算而非预设。",
              "For $r>0$ and minimum income $we_{\\min}$, the natural asset bound is $-we_{\\min}/r$ under the stated worst-case repayment convention; use a stricter admissible bound where needed. Solve policies at each price, build the joint row-stochastic $Q$ and normalize $\\mu$. Capital demand also uses labor $L$; bracket excess supply rather than assuming monotonicity. Allocate fractional mass at the top-decile cutoff and count a policy choosing the borrowing bound once. Match survey units before comparing, and compute parameter effects rather than presuming $\\sigma_e$ or $\\beta$ signs."
            ],
            [
              "应调整折旧率 $\\delta$，降低它以提高财富集中度",
              "Adjust the depreciation rate $\\delta$, lowering it to raise wealth concentration",
              false,
              "在 $r>0$ 与最低收入 $we_{\\min}$ 下，指定最坏情况偿债约定给自然资产界限 $-we_{\\min}/r$，必要时采用更严格可行界限。每个价格下求政策，构造联合行随机 $Q$ 并归一化 $\\mu$。资本需求还需劳动 $L$，应括住超额供给而非预设单调。最高十分位截点需分配部分质量，借贷约束按政策选择仅计一次。比较前匹配调查单位，参数符号应计算而非预设。",
              "For $r>0$ and minimum income $we_{\\min}$, the natural asset bound is $-we_{\\min}/r$ under the stated worst-case repayment convention; use a stricter admissible bound where needed. Solve policies at each price, build the joint row-stochastic $Q$ and normalize $\\mu$. Capital demand also uses labor $L$; bracket excess supply rather than assuming monotonicity. Allocate fractional mass at the top-decile cutoff and count a policy choosing the borrowing bound once. Match survey units before comparing, and compute parameter effects rather than presuming $\\sigma_e$ or $\\beta$ signs."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Compare non-stochastic distribution propagation with Monte Carlo simulation using the source’s 10,000 households and 1,000 periods. Record grid error, simulation sampling error, stationary residual and actual runtime for the same household model.",
            "zh": "按源文的 10,000 个家庭及 1,000 期，比较非随机分布传播与蒙特卡洛模拟。对同一家庭模型记录网格误差、模拟抽样误差、平稳残差及实际运行时间。"
          },
          [
            [
              "Young 方法非随机传播质量，家庭模拟是另一抽样方法。",
              "Young’s method propagates mass non-stochastically; household simulation is a separate sampling method.",
              true,
              "两方法必须使用完全相同政策与联合转移核。前向传播有网格或插值误差，但没有家庭抽样噪声；蒙特卡洛还加入有限样本及预热误差。应随网格、家庭数与期限比较归一化分布、L1 距离、平稳残差与时间，方法名称不能给出普遍速度或精度排序。",
              "Use exactly the same policy and joint transition kernel for both methods. Forward propagation has grid/interpolation error but no household sampling noise; Monte Carlo adds finite-sample and burn-in error. Compare normalized distributions, L1 distance, stationary residuals and wall time as grid, households and horizon vary. A method’s name alone gives no universal speed or accuracy ranking."
            ],
            [
              "Young 方法更快也更精确，因为它不需要迭代到收敛",
              "Young's method is faster and more accurate because it does not need to iterate to convergence",
              false,
              "两方法必须使用完全相同政策与联合转移核。前向传播有网格或插值误差，但没有家庭抽样噪声；蒙特卡洛还加入有限样本及预热误差。应随网格、家庭数与期限比较归一化分布、L1 距离、平稳残差与时间，方法名称不能给出普遍速度或精度排序。",
              "Use exactly the same policy and joint transition kernel for both methods. Forward propagation has grid/interpolation error but no household sampling noise; Monte Carlo adds finite-sample and burn-in error. Compare normalized distributions, L1 distance, stationary residuals and wall time as grid, households and horizon vary. A method’s name alone gives no universal speed or accuracy ranking."
            ],
            [
              "两者精度相同，因为都近似同一个 $\\mu^*$",
              "Their accuracy is identical because both approximate the same $\\mu^*$",
              false,
              "两方法必须使用完全相同政策与联合转移核。前向传播有网格或插值误差，但没有家庭抽样噪声；蒙特卡洛还加入有限样本及预热误差。应随网格、家庭数与期限比较归一化分布、L1 距离、平稳残差与时间，方法名称不能给出普遍速度或精度排序。",
              "Use exactly the same policy and joint transition kernel for both methods. Forward propagation has grid/interpolation error but no household sampling noise; Monte Carlo adds finite-sample and burn-in error. Compare normalized distributions, L1 distance, stationary residuals and wall time as grid, households and horizon vary. A method’s name alone gives no universal speed or accuracy ranking."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Krusell–Smith replication exercise.** Use aggregate productivity $z\\in\\{0.99,1.01\\}$ with $\\Pi^z=\\begin{pmatrix}0.875&0.125\\\\0.125&0.875\\end{pmatrix}$, an $(a,e,z,K)$ grid with $M=100$, $N=7$ and 10 capital-grid points, and 10,000 simulated periods. Document the exact joint employment/aggregate-shock law and compare it with the original calibration. Update every regime intercept and slope until coefficients stabilize. Report one-step and recursive forecast errors, Euler and market-clearing residuals alongside $R^2$; compare coefficients only under matching calibration.",
            "zh": "**Krusell–Smith 复现练习。** 使用总量生产率 $z\\in\\{0.99,1.01\\}$、$\\Pi^z=\\begin{pmatrix}0.875&0.125\\\\0.125&0.875\\end{pmatrix}$，在 $(a,e,z,K)$ 网格上设 $M=100$、$N=7$ 和 10 个资本网格点，模拟 10,000 期。记录精确的联合就业与总量冲击规律，并与原始校准比较。更新各制度截距及斜率至系数稳定，在 $R^2$ 之外报告一期与递归预测误差、Euler 及市场出清残差；仅在校准匹配时比较系数。"
          },
          [
            [
              "需匹配校准及完整残差检查；没有普遍 .95 斜率或 R² 阈值能验证均衡。",
              "A matching calibration and complete residual checks are required; no universal .95 slope or R² threshold validates equilibrium.",
              true,
              "先猜各制度截距与斜率，在该预测下求政策，按每户平均资产与一致平均劳动模拟总资本。就业需按给定两期总量制度的联合条件转移抽取。按当期制度回归，使用已记录阻尼更新全部系数。需检验递归预测路径和更丰富统计，不能只看 R²；.95 斜率或某个文献 R² 都不是独立于校准的实现目标。",
              "Guess each regime’s intercept and slope, solve policies under that forecast, and simulate aggregate capital as per-household mean assets with consistent mean labor. Draw employment from the joint transition conditional on both aggregate regimes. Regress by current regime and update all coefficients with documented damping. Test recursive forecast paths and richer summaries, not R² alone. Neither a .95 slope nor one published R² is an implementation target independent of calibration."
            ],
            [
              "$\\beta_1$ 应当恰好等于 1，因为 $K$ 是持久变量",
              "$\\beta_1$ should equal exactly 1 because $K$ is a persistent variable",
              false,
              "先猜各制度截距与斜率，在该预测下求政策，按每户平均资产与一致平均劳动模拟总资本。就业需按给定两期总量制度的联合条件转移抽取。按当期制度回归，使用已记录阻尼更新全部系数。需检验递归预测路径和更丰富统计，不能只看 R²；.95 斜率或某个文献 R² 都不是独立于校准的实现目标。",
              "Guess each regime’s intercept and slope, solve policies under that forecast, and simulate aggregate capital as per-household mean assets with consistent mean labor. Draw employment from the joint transition conditional on both aggregate regimes. Regress by current regime and update all coefficients with documented damping. Test recursive forecast paths and richer summaries, not R² alone. Neither a .95 slope nor one published R² is an implementation target independent of calibration."
            ],
            [
              "$R^2$ 只在对两个制度**合并**回归时才会超过 0.9999",
              "$R^2$ only exceeds 0.9999 if the two regimes are **pooled** into one regression",
              false,
              "先猜各制度截距与斜率，在该预测下求政策，按每户平均资产与一致平均劳动模拟总资本。就业需按给定两期总量制度的联合条件转移抽取。按当期制度回归，使用已记录阻尼更新全部系数。需检验递归预测路径和更丰富统计，不能只看 R²；.95 斜率或某个文献 R² 都不是独立于校准的实现目标。",
              "Guess each regime’s intercept and slope, solve policies under that forecast, and simulate aggregate capital as per-household mean assets with consistent mean labor. Draw employment from the joint transition conditional on both aggregate regimes. Regress by current regime and update all coefficients with documented damping. Test recursive forecast paths and richer summaries, not R² alone. Neither a .95 slope nor one published R² is an implementation target independent of calibration."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Construct complete household sequence-space Jacobians for $t,s=1,\\ldots,100$, including distribution responses. Add wage and return feedback, productivity, predetermined capital and resource balance. Compare the productivity response to a full nonlinear benchmark for the proposed 1% shock and at several shock sizes, grids and horizons.",
            "zh": "构造 $t,s=1,\\ldots,100$ 的完整家庭序列空间 Jacobian，包含分布响应，并加入工资与收益反馈、生产率、预定资本及资源平衡。对题目提出的 1% 冲击以及多个冲击大小、网格与期限，将生产率响应与完整非线性基准比较。"
          },
          [
            [
              "使用包含分布项的完整家庭 Jacobian，再叠加工资、收益、资源及资本闭合。",
              "Use complete household Jacobians including distribution terms, then stack wage, return, resource and capital closure.",
              true,
              "应向后求政策、向前推质量，计算完整消费与储蓄导数，把企业一阶条件、工资收益映射、资本时序及资源约束叠为 H(U,Z)=0，再求 H_UdU=−H_ZdZ。以递减冲击比较线性与非线性路径，区分一阶近似误差与期限、网格误差；仅利率固定分布矩阵遗漏关键反馈。",
              "Compute complete consumption and saving derivatives with backward policies and forward mass. Stack the firm FOCs, wage and return maps, capital timing and resource constraint into H(U,Z)=0, then solve H_UdU=−H_ZdZ. Compare linear and nonlinear paths at shrinking shocks to distinguish first-order approximation error from horizon and grid errors. An interest-only fixed-distribution matrix omits essential feedback."
            ],
            [
              "线性化误差在 1% 冲击下已经很大，因为分布是无限维的",
              "The linearization error is already large at a 1% shock because the distribution is infinite-dimensional",
              false,
              "应向后求政策、向前推质量，计算完整消费与储蓄导数，把企业一阶条件、工资收益映射、资本时序及资源约束叠为 H(U,Z)=0，再求 H_UdU=−H_ZdZ。以递减冲击比较线性与非线性路径，区分一阶近似误差与期限、网格误差；仅利率固定分布矩阵遗漏关键反馈。",
              "Compute complete consumption and saving derivatives with backward policies and forward mass. Stack the firm FOCs, wage and return maps, capital timing and resource constraint into H(U,Z)=0, then solve H_UdU=−H_ZdZ. Compare linear and nonlinear paths at shrinking shocks to distinguish first-order approximation error from horizon and grid errors. An interest-only fixed-distribution matrix omits essential feedback."
            ],
            [
              "不需要 GE 雅可比，只解 $C_t = \\sum_s\\mathcal{M}^C_r(t,s)(r_s-r^*)$ 即可",
              "The GE Jacobian is unnecessary; one can just solve $C_t = \\sum_s\\mathcal{M}^C_r(t,s)(r_s-r^*)$",
              false,
              "应向后求政策、向前推质量，计算完整消费与储蓄导数，把企业一阶条件、工资收益映射、资本时序及资源约束叠为 H(U,Z)=0，再求 H_UdU=−H_ZdZ。以递减冲击比较线性与非线性路径，区分一阶近似误差与期限、网格误差；仅利率固定分布矩阵遗漏关键反馈。",
              "Compute complete consumption and saving derivatives with backward policies and forward mass. Stack the firm FOCs, wage and return maps, capital timing and resource constraint into H(U,Z)=0, then solve H_UdU=−H_ZdZ. Compare linear and nonlinear paths at shrinking shocks to distinguish first-order approximation error from horizon and grid errors. An interest-only fixed-distribution matrix omits essential feedback."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Exercise 21.11 (SCF moments and model comparison).** Reproduce the archived 2019 SCF weighted mean, Gini, top 10%, negative-wealth fraction and add P90/P50 using explicit quantiles. Preserve five implicates and 2022 dollars. Specify net-worth-to-model-asset measurement and a common income scale before calibrating $(\\beta,\\sigma_e)$. Solve the intended price closure, inspect local sensitivity and compare untargeted moments without a design-based $J$ test from point moments alone.",
            "zh": "**练习 21.11（SCF 矩与模型比较）**：复现归档 2019 SCF 的加权均值、Gini、顶部 10%、负财富比例，再用明确分位数添加 P90/P50。保留五套插补与 2022 年美元。校准 $(\\beta,\\sigma_e)$ 前说明净资产到模型资产的测量及共同收入尺度。求解所需价格闭合、检查局部敏感性，并比较未拟合矩；不能仅凭点矩做设计基础 $J$ 检验。"
          },
          [
            [
              "在五个插补版本内分别归一化 WGT，保留负财富并计算声明的非线性统计，再平均五个估计。顶部十分位拆分阈值权重至恰好 10% 质量，P90/P50 用明确加权 CDF 逆。设计协方差需要独立重复权重，不是插补范围。匹配资产定义和周期，对每个校准候选求家庭、分布与企业价格，检查弱导数方向，并比较留出矩。现有程序提供调查描述点，而不是偏好估计或 GE 价格。",
              "Within each of five implicates normalize WGT, retain negative wealth and compute the declared nonlinear statistic; average the five estimates. The top-decile cutoff splits weights to exactly 10% mass and P90/P50 uses declared weighted CDF inverses. Design covariance requires separate replicate weights, not the imputation range. Match the asset definition and period, solve household/distribution/firm prices for every calibration candidate, inspect weak derivative directions, and compare held-out moments. The existing program supplies descriptive survey points, not preference estimates or GE prices.",
              true,
              "在五个插补版本内分别归一化 WGT，保留负财富并计算声明的非线性统计，再平均五个估计。顶部十分位拆分阈值权重至恰好 10% 质量，P90/P50 用明确加权 CDF 逆。设计协方差需要独立重复权重，不是插补范围。匹配资产定义和周期，对每个校准候选求家庭、分布与企业价格，检查弱导数方向，并比较留出矩。现有程序提供调查描述点，而不是偏好估计或 GE 价格。",
              "Within each of five implicates normalize WGT, retain negative wealth and compute the declared nonlinear statistic; average the five estimates. The top-decile cutoff splits weights to exactly 10% mass and P90/P50 uses declared weighted CDF inverses. Design covariance requires separate replicate weights, not the imputation range. Match the asset definition and period, solve household/distribution/firm prices for every calibration candidate, inspect weak derivative directions, and compare held-out moments. The existing program supplies descriptive survey points, not preference estimates or GE prices."
            ],
            [
              "会匹配：既然均值与 Gini 都被目标矩钉住，其他分布矩自动匹配",
              "It will match: once mean and Gini are pinned down by the targets, the other distributional moments follow automatically",
              false,
              "在五个插补版本内分别归一化 WGT，保留负财富并计算声明的非线性统计，再平均五个估计。顶部十分位拆分阈值权重至恰好 10% 质量，P90/P50 用明确加权 CDF 逆。设计协方差需要独立重复权重，不是插补范围。匹配资产定义和周期，对每个校准候选求家庭、分布与企业价格，检查弱导数方向，并比较留出矩。现有程序提供调查描述点，而不是偏好估计或 GE 价格。",
              "Within each of five implicates normalize WGT, retain negative wealth and compute the declared nonlinear statistic; average the five estimates. The top-decile cutoff splits weights to exactly 10% mass and P90/P50 uses declared weighted CDF inverses. Design covariance requires separate replicate weights, not the imputation range. Match the asset definition and period, solve household/distribution/firm prices for every calibration candidate, inspect weak derivative directions, and compare held-out moments. The existing program supplies descriptive survey points, not preference estimates or GE prices."
            ],
            [
              "会匹配，只要把 $\\gamma$ 也放进网格一起校准",
              "It will match as long as $\\gamma$ is also included in the grid search",
              false,
              "在五个插补版本内分别归一化 WGT，保留负财富并计算声明的非线性统计，再平均五个估计。顶部十分位拆分阈值权重至恰好 10% 质量，P90/P50 用明确加权 CDF 逆。设计协方差需要独立重复权重，不是插补范围。匹配资产定义和周期，对每个校准候选求家庭、分布与企业价格，检查弱导数方向，并比较留出矩。现有程序提供调查描述点，而不是偏好估计或 GE 价格。",
              "Within each of five implicates normalize WGT, retain negative wealth and compute the declared nonlinear statistic; average the five estimates. The top-decile cutoff splits weights to exactly 10% mass and P90/P50 uses declared weighted CDF inverses. Design covariance requires separate replicate weights, not the imputation range. Match the asset definition and period, solve household/distribution/firm prices for every calibration candidate, inspect weak derivative directions, and compare held-out moments. The existing program supplies descriptive survey points, not preference estimates or GE prices."
            ]
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "**四、扩展类（Extensions）。**",
            "en": "**4. Extensions.**"
          }
        ],
        [
          "q",
          {
            "zh": "**练习 21.12（两资产模型）**：把 Aiyagari 扩展到两种资产：流动债券 $b$（可自由调整）与非流动资本 $k$（有调整成本）。预算约束为 $c + b' + k' = (1+r)b + (1+r^k-\\delta)k + we - \\frac{\\phi}{2}(k'-k)^2$。状态空间是 $(b,k,e)$。用 VFI 求解家庭问题。有多大比例的家庭是“富有的手到手”（$k$ 高、$b$ 低）？与 Kaplan–Violante (2014) 比较。",
            "en": "**Exercise 21.12 (Two-asset model)**: Extend Aiyagari to two assets: liquid bonds $b$ (freely adjustable) and illiquid capital $k$ (adjustment cost). The budget constraint is $c + b' + k' = (1+r)b + (1+r^k-\\delta)k + we - \\frac{\\phi}{2}(k'-k)^2$. The state space is $(b,k,e)$. Solve the household problem via VFI. What fraction of households are “wealthy hand-to-mouth” (high $k$, low $b$)? Compare to Kaplan-Violante (2014)."
          },
          [
            [
              "两资产家庭模块可表示低流动、高非流动资产状态，但其比例和 MPC 必须计算。",
              "A two-asset household block can represent liquid-poor, illiquid-rich states; their prevalence and MPCs must be computed.",
              true,
              "应分别定义流动债券与非流动资本网格及界限，在预算中加入调整成本，比较所有可行联合选择。构造联合平稳分布，并明确低流动高非流动资产阈值。平滑二次成本使调整昂贵而非完全不可能，因此高非流动财富本身不证明流动约束绑定或 MPC 为一。应报告网格误差，成本随两选择网格计算，不能声称普遍十倍减速。",
              "Define separate grids and bounds for liquid bonds and illiquid capital, include the stated adjustment cost in the budget, and compare all feasible joint choices. Construct the joint stationary distribution and a declared liquid-poor/illiquid-rich threshold. A smooth quadratic cost makes adjustment costly, not literally impossible, so high illiquid wealth does not by itself prove a binding liquid constraint or MPC of one. Report actual grid error and compute cost as a function of both choice grids rather than claiming a universal tenfold slowdown."
            ],
            [
              "两资产模型不会改变 MPC 分布，因为净值已经决定了一切",
              "The two-asset model does not change the MPC distribution, because net worth already determines everything",
              false,
              "应分别定义流动债券与非流动资本网格及界限，在预算中加入调整成本，比较所有可行联合选择。构造联合平稳分布，并明确低流动高非流动资产阈值。平滑二次成本使调整昂贵而非完全不可能，因此高非流动财富本身不证明流动约束绑定或 MPC 为一。应报告网格误差，成本随两选择网格计算，不能声称普遍十倍减速。",
              "Define separate grids and bounds for liquid bonds and illiquid capital, include the stated adjustment cost in the budget, and compare all feasible joint choices. Construct the joint stationary distribution and a declared liquid-poor/illiquid-rich threshold. A smooth quadratic cost makes adjustment costly, not literally impossible, so high illiquid wealth does not by itself prove a binding liquid constraint or MPC of one. Report actual grid error and compute cost as a function of both choice grids rather than claiming a universal tenfold slowdown."
            ],
            [
              "状态空间维度不变，因为 $b$ 与 $k$ 可以合并为一个总资产 $a$",
              "The state-space dimension is unchanged because $b$ and $k$ can be merged into a single total asset $a$",
              false,
              "应分别定义流动债券与非流动资本网格及界限，在预算中加入调整成本，比较所有可行联合选择。构造联合平稳分布，并明确低流动高非流动资产阈值。平滑二次成本使调整昂贵而非完全不可能，因此高非流动财富本身不证明流动约束绑定或 MPC 为一。应报告网格误差，成本随两选择网格计算，不能声称普遍十倍减速。",
              "Define separate grids and bounds for liquid bonds and illiquid capital, include the stated adjustment cost in the budget, and compare all feasible joint choices. Construct the joint stationary distribution and a declared liquid-poor/illiquid-rich threshold. A smooth quadratic cost makes adjustment costly, not literally impossible, so high illiquid wealth does not by itself prove a binding liquid constraint or MPC of one. Report actual grid error and compute cost as a function of both choice grids rather than claiming a universal tenfold slowdown."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**练习 21.13（累进税制）**：加入累进收入税 $T(y) = \\tau_0 + \\tau_1 y + \\tau_2 y^2$，$\\tau_2 > 0$；劳动收入为 $y = we$。在政府支出 $G$ 固定的条件下求解均衡。税收累进性如何影响财富不平等？对 $\\tau_2 \\in [0, 0.05]$ 计算 Gini。",
            "en": "**Exercise 21.13 (Progressive taxation)**: Add a progressive income tax $T(y) = \\tau_0 + \\tau_1 y + \\tau_2 y^2$ with $\\tau_2 > 0$; labor income is $y = we$. Solve for equilibrium with fixed government spending $G$. How does tax progressivity affect wealth inequality? Compute the Gini for $\\tau_2 \\in [0, 0.05]$."
          },
          [
            [
              "应指定融资和完整均衡闭合，再计算并验证响应。",
              "Specify financing and complete equilibrium closure, then compute and validate the response.",
              true,
              "每个 $\\tau_2$ 都需指定 $\\tau_0$ 或转移的平衡调整，使政府预算在新分布下成立。重解家庭政策、工资、收益与总资本，再按明确负财富约定计算加权财富 Gini。累进性同时改变可支配收入风险和储蓄激励，其财富不平等效应不能由固定价格税收公式单独给出。",
              "For each $\\tau_2$ specify the balancing adjustment to $\\tau_0$ or transfers so the government budget holds at the resulting distribution. Resolve household policies, wages, returns and aggregate capital, then compute the weighted wealth Gini under a declared negative-wealth convention. Progressivity can change disposable-income risk and saving incentives jointly; its effect on wealth inequality is not supplied by a fixed-price tax formula alone."
            ],
            [
              "累进税提高 Gini，因为它降低了劳动收入",
              "Progressive taxation raises the Gini because it lowers labor income",
              false,
              "每个 $\\tau_2$ 都需指定 $\\tau_0$ 或转移的平衡调整，使政府预算在新分布下成立。重解家庭政策、工资、收益与总资本，再按明确负财富约定计算加权财富 Gini。累进性同时改变可支配收入风险和储蓄激励，其财富不平等效应不能由固定价格税收公式单独给出。",
              "For each $\\tau_2$ specify the balancing adjustment to $\\tau_0$ or transfers so the government budget holds at the resulting distribution. Resolve household policies, wages, returns and aggregate capital, then compute the weighted wealth Gini under a declared negative-wealth convention. Progressivity can change disposable-income risk and saving incentives jointly; its effect on wealth inequality is not supplied by a fixed-price tax formula alone."
            ],
            [
              "累进税对 Gini 没有影响，因为 $G$ 固定",
              "Progressive taxation has no effect on the Gini because $G$ is fixed",
              false,
              "每个 $\\tau_2$ 都需指定 $\\tau_0$ 或转移的平衡调整，使政府预算在新分布下成立。重解家庭政策、工资、收益与总资本，再按明确负财富约定计算加权财富 Gini。累进性同时改变可支配收入风险和储蓄激励，其财富不平等效应不能由固定价格税收公式单独给出。",
              "For each $\\tau_2$ specify the balancing adjustment to $\\tau_0$ or transfers so the government budget holds at the resulting distribution. Resolve household policies, wages, returns and aggregate capital, then compute the weighted wealth Gini under a declared negative-wealth convention. Progressivity can change disposable-income risk and saving incentives jointly; its effect on wealth inequality is not supplied by a fixed-price tax formula alone."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Specify a minimal HANK model with $\\pi_t=\\beta E_t\\pi_{t+1}+\\kappa\\widehat{mc}_t$ and Taylor rule $i_t=1.5\\pi_t+0.5\\widehat Y_t$, together with a fiscal budget and household asset supplies. Compute a complete SSJ monetary response and compare with representative-agent NK in Chapter 20 under common shock units and policy closure. Explain any difference without assuming a universal ranking.",
            "zh": "指定最小 HANK 模型：$\\pi_t=\\beta E_t\\pi_{t+1}+\\kappa\\widehat{mc}_t$、Taylor 规则 $i_t=1.5\\pi_t+0.5\\widehat Y_t$，并补齐财政预算及家庭资产供给。计算完整 SSJ 货币响应，与第 20 章代表性家庭 NK 在相同冲击单位及政策闭合下比较。解释差异来源，不预设普遍大小排序。"
          },
          [
            [
              "应指定融资和完整均衡闭合，再计算并验证响应。",
              "Specify financing and complete equilibrium closure, then compute and validate the response.",
              true,
              "应使用 $\\pi_t=\\beta\\E_t\\pi_{\\text{next}}+\\kappa\\widehat{mc}_t$，边际成本由指定生产与工资模块推导。求完整 Jacobian 系统前需明确名义资产、实际实现收益、资产供给及财政融资。NK 比较应匹配冲击单位与政策规则；收入暴露、债务和重分配可使响应增或减，固定价格检查点并未建立排序。",
              "Use $\\pi_t=\\beta\\E_t\\pi_{\\text{next}}+\\kappa\\widehat{mc}_t$, with marginal cost derived from the stated production and wage block. Specify nominal assets, realized real returns, asset supplies and fiscal financing before solving the complete Jacobian system. Match shock units and policy rules in the NK comparison. Income exposure, debt and redistribution can raise or lower the response; the fixed-price checkpoint establishes no ranking."
            ],
            [
              "HANK 的反应更小，因为家庭受约束时无法借贷来消费",
              "The HANK response is smaller because constrained households cannot borrow to consume",
              false,
              "应使用 $\\pi_t=\\beta\\E_t\\pi_{\\text{next}}+\\kappa\\widehat{mc}_t$，边际成本由指定生产与工资模块推导。求完整 Jacobian 系统前需明确名义资产、实际实现收益、资产供给及财政融资。NK 比较应匹配冲击单位与政策规则；收入暴露、债务和重分配可使响应增或减，固定价格检查点并未建立排序。",
              "Use $\\pi_t=\\beta\\E_t\\pi_{\\text{next}}+\\kappa\\widehat{mc}_t$, with marginal cost derived from the stated production and wage block. Specify nominal assets, realized real returns, asset supplies and fiscal financing before solving the complete Jacobian system. Match shock units and policy rules in the NK comparison. Income exposure, debt and redistribution can raise or lower the response; the fixed-price checkpoint establishes no ranking."
            ],
            [
              "两者相同，因为 Taylor 规则在两个模型中一样",
              "The two are identical because the Taylor rule is the same in both models",
              false,
              "应使用 $\\pi_t=\\beta\\E_t\\pi_{\\text{next}}+\\kappa\\widehat{mc}_t$，边际成本由指定生产与工资模块推导。求完整 Jacobian 系统前需明确名义资产、实际实现收益、资产供给及财政融资。NK 比较应匹配冲击单位与政策规则；收入暴露、债务和重分配可使响应增或减，固定价格检查点并未建立排序。",
              "Use $\\pi_t=\\beta\\E_t\\pi_{\\text{next}}+\\kappa\\widehat{mc}_t$, with marginal cost derived from the stated production and wage block. Specify nominal assets, realized real returns, asset supplies and fiscal financing before solving the complete Jacobian system. Match shock units and policy rules in the NK comparison. Income exposure, debt and redistribution can raise or lower the response; the fixed-price checkpoint establishes no ranking."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Compute a financed government-spending response in the specified HANK model while holding the stated monetary rule fixed. Compare the output multiplier with NK under the same financing and policy convention. Separate direct purchases, household income responses, prices and distribution effects.",
            "zh": "在指定 HANK 模型中，固定明确货币规则，计算有融资的政府支出响应。与相同融资及政策约定下的 NK 产出乘数比较，区分直接购买、家庭收入响应、价格及分布效应。"
          },
          [
            [
              "应指定融资和完整均衡闭合，再计算并验证响应。",
              "Specify financing and complete equilibrium closure, then compute and validate the response.",
              true,
              "应明确冲击期或累积乘数，并为两模型使用相同单位、融资及货币闭合。需联合求价格、税收、转移、资源与分布，用完整政策及分布 Jacobian 分解家庭响应。李嘉图等价本身不把产出乘数设为一，个体高 MPC 也不能单独证明更大的均衡乘数。",
              "Define either an impact or cumulative multiplier and use the same units, financing and monetary closure for both models. Solve prices, taxes, transfers, resources and distributions jointly. Decompose household responses using the complete policy and distribution Jacobians. Ricardian equivalence alone does not set an output multiplier to one, and high individual MPCs alone do not establish a larger general-equilibrium multiplier."
            ],
            [
              "乘数恰好等于 1，因为政府支出被完全挤出",
              "The multiplier is exactly 1 because government spending is fully crowded out",
              false,
              "应明确冲击期或累积乘数，并为两模型使用相同单位、融资及货币闭合。需联合求价格、税收、转移、资源与分布，用完整政策及分布 Jacobian 分解家庭响应。李嘉图等价本身不把产出乘数设为一，个体高 MPC 也不能单独证明更大的均衡乘数。",
              "Define either an impact or cumulative multiplier and use the same units, financing and monetary closure for both models. Solve prices, taxes, transfers, resources and distributions jointly. Decompose household responses using the complete policy and distribution Jacobians. Ricardian equivalence alone does not set an output multiplier to one, and high individual MPCs alone do not establish a larger general-equilibrium multiplier."
            ],
            [
              "乘数小于 1，因为政府支出需要由扭曲性税收融资",
              "The multiplier is below 1 because government spending must be financed by distortionary taxes",
              false,
              "应明确冲击期或累积乘数，并为两模型使用相同单位、融资及货币闭合。需联合求价格、税收、转移、资源与分布，用完整政策及分布 Jacobian 分解家庭响应。李嘉图等价本身不把产出乘数设为一，个体高 MPC 也不能单独证明更大的均衡乘数。",
              "Define either an impact or cumulative multiplier and use the same units, financing and monetary closure for both models. Solve prices, taxes, transfers, resources and distributions jointly. Decompose household responses using the complete policy and distribution Jacobians. Ricardian equivalence alone does not set an output multiplier to one, and high individual MPCs alone do not establish a larger general-equilibrium multiplier."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s15",
      "t": {
        "zh": "注释与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "en": "Aiyagari (1994) studies a stationary infinite-horizon production economy with borrowing constraints and uninsured idiosyncratic risk. Huggett (1993) studies a pure-exchange economy whose household claims differ from productive capital. That distinction determines asset supply and the market-clearing condition.",
            "zh": "Aiyagari（1994）研究带借贷约束与未保险异质风险的平稳无限期生产经济。Huggett（1993）研究纯交换经济，家庭索取权不同于生产资本；这一区别决定资产供给及市场出清条件。"
          }
        ],
        [
          "p",
          {
            "en": "Krusell and Smith (1998) demonstrate approximate aggregation in their specified economies. Den Haan (2010) assesses numerical accuracy and warns against relying only on persistent-capital regression R². Winberry (2018) develops a tractable distribution approximation. These are distinct contributions, not a general proof that a unimodal wealth distribution validates a mean-only forecasting law.",
            "zh": "Krusell 与 Smith（1998）在指定经济中展示近似加总。Den Haan（2010）评价数值精度，警告不能仅依靠高度持续资本回归的 R²。Winberry（2018）发展可处理的分布近似。它们是不同贡献，并非单峰财富分布使仅均值预测规律有效的一般证明。"
          }
        ],
        [
          "p",
          {
            "en": "Auclert, Bardóczy, Rognlie and Straub (2021) develop complete sequence-space Jacobians and efficient fake-news recurrences. The household block combines policy and distribution derivatives; equilibrium requires adding every relevant market and resource condition.",
            "zh": "Auclert、Bardóczy、Rognlie 与 Straub（2021）发展完整序列空间 Jacobian 及高效假消息递推。家庭模块结合政策和分布导数，均衡还需加入全部相关市场与资源条件。"
          }
        ],
        [
          "p",
          {
            "en": "Kaplan, Moll and Violante (2018) develop a quantitative two-asset HANK model. Portfolio composition, income exposure and the distribution of household consumption responses affect transmission. Fella, Gallipoli and Pan (2019) concern Markov-chain approximations for nonstationary lifecycle processes, rather than the old attributed wealth-calibration exercise. Empirical targets and outcomes must be checked against each application’s actual statistical design.",
            "zh": "Kaplan、Moll 与 Violante（2018）发展数量两资产 HANK 模型，资产组合、收入暴露及家庭消费响应分布会影响传导。Fella、Gallipoli 与 Pan（2019）研究非平稳生命周期过程的 Markov 链近似，并非旧版归属的财富校准实验。实证目标与结果必须匹配各应用真实统计设计。"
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
        "en": "Household choices, stationary mass and market clearing are separate objects. Actual SCF weighted point moments now supply a transparent survey comparison; they do not turn the fixed-price model into an estimated GE or identify transfer MPCs.",
        "zh": "家庭选择、平稳质量与市场出清是不同对象。实际 SCF 加权点矩现已提供透明调查比较，但不会把固定价格模型变成已估计 GE，也不能识别转移 MPC。"
      }
    ]
  ]
};
