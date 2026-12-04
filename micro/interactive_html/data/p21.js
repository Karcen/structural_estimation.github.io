/* Bilingual lesson with current observed-data scope. */
window.SE_P = window.SE_P || {};
window.SE_P["21"] = {
  "sub": {
    "zh": "NAFTA 于 1994 年生效后，美国制造业岗位流失被归咎于对墨贸易。局部均衡把工资、物价与要素流动都当成外生；一般均衡让所有市场同时出清，把一次贸易冲击的分配后果完整地算出来。",
    "en": "After NAFTA took effect in 1994, U.S. manufacturing job losses were blamed on Mexican trade. Partial equilibrium treats wages, prices, and factor movements as given; general equilibrium closes every market at once and traces a trade shock through goods, labor, and capital to each household."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "一条关税改变的不只是一个市场的价格。更便宜的墨西哥商品压低了美国消费者的生活成本，也把劳动力释放到别的行业；制造业的工资竞争则给整个经济的收入结构施加了向下压力。从未买过墨西哥商品的中西部工人，仍然通过工资结构的变化感受到后果。要回答这个问题，需要一个把商品市场、劳动力市场与资本市场同时闭合、再把贸易成本冲击传导到每个家庭的模型——这正是结构一般均衡（CGE）模型。",
        "en": "A tariff changes more than one market price. Cheaper Mexican goods lower the cost of living and release labor to other sectors; wage competition in manufacturing presses down earnings economy-wide. A Midwest worker who never bought a Mexican good still feels the consequence through a changed wage structure. Answering the question fully requires a model that closes goods, labor, and capital markets simultaneously and traces the shock to every household — a structural general equilibrium (CGE) model."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "局部均衡只有在政策相对其影响的市场足够小时才成立；当问题本身就是“冲击如何在市场间传导”时，它必然失败。一般均衡把“局外选项固定”这个隐含假设去掉，让价格成为所有市场共同决定的内生结果。",
        "en": "Partial equilibrium holds only when the policy is small relative to the markets it affects; it fails exactly when the question is how a shock propagates across markets. General equilibrium drops the implicit \"outside option is fixed\" assumption and makes prices an endogenous, jointly determined outcome."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "局部均衡为什么不够",
        "en": "Why partial equilibrium is insufficient"
      },
      "bl": [
        [
          "p",
          {
            "zh": "前面各章的结构模型大多把局外选项视为固定：Rust 模型中修理工能在别处挣到的工资、BLP 需求系统中其他行业的价格与工资，都被当作给定。当研究的问题小到可以忽略这些反馈时，这无可厚非；一旦问题本身就是政策跨市场传导，它就会给出系统性的错误。",
            "en": "Earlier structural models mostly hold the outside option fixed: the wage a mechanic could earn elsewhere in the Rust model, and other industries’ prices and wages in BLP, are all taken as given. This is defensible when the question is small enough to ignore the feedback; it fails systematically when the question is precisely how policy propagates across markets."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**要素市场溢出**：一个行业的需求上升抬高经济范围的工资，未受冲击的行业因此收缩。只盯住受冲击行业的局部均衡高估了它的就业增益，也漏掉了别处的收缩。",
              "en": "**Factor-market spillovers**: a demand increase in one sector bids up the economy-wide wage, contracting unaffected sectors. A partial-equilibrium model of the treated sector overstates its employment gain and misses the contraction elsewhere."
            },
            {
              "zh": "**价格效应与消费者福利**：关税抬高国内价格，同时压低实际工资；谁以多少数量购买被征税商品，决定了分配后果——这是单一市场分析无法提供的。",
              "en": "**Price effects and consumer welfare**: a tariff raises the domestic price and lowers real wages; who buys the taxed good and in what quantity determines the distribution — information a single-market analysis cannot supply."
            },
            {
              "zh": "**分配：谁得谁失**：提高资本回报、压低工资的政策，会让只供劳动的家庭受损、资本所有者受益；总福利与分配福利甚至可以反向。",
              "en": "**Distribution: who gains, who loses**: a policy that raises the return to capital and lowers wages hurts labor-only households and helps capital owners; aggregate and distributional welfare can move in opposite directions."
            }
          ]
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "局部均衡固定了局外选项，一般均衡让所有价格同时调整。当问题关乎跨市场传导，就必须求解决定那些局外选项的方程。",
            "en": "Partial equilibrium fixes the outside option; general equilibrium lets all prices adjust at once. When the question is cross-market propagation, you must solve the equations that determine the outside option."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "一般均衡模型的构件",
        "en": "Components of a general equilibrium model"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一个 GE 模型规定所有主体的偏好与技术、他们交易的市场、以及决定价格的条件。",
            "en": "A general equilibrium model specifies the preferences and technologies of all agents, the markets where they trade, and the conditions that pin down prices."
          }
        ],
        [
          "p",
          {
            "zh": "家庭 $h$ 对消费束 $c^h$ 有效用 $U^h(c^h)$，禀赋为 $\\omega^h$。给定价格向量 $p$，预算约束为",
            "en": "Household $h$ has utility $U^h(c^h)$ over a consumption bundle and endowment $\\omega^h$. Given prices $p$, the budget constraint is"
          }
        ],
        [
          "eq",
          "p\\cdot c^h\\le p\\cdot\\omega^h+\\sum_j\\theta^h_j\\pi_j",
          "家庭预算约束：禀赋价值加上所持厂商份额的利润",
          "Household budget: endowment value plus profit shares"
        ],
        [
          "p",
          {
            "zh": "企业在净产出集合上最大化利润。凸性本身不保证供给唯一或可微，还需要严格曲率与正则条件。不满足时，应保留供给对应。",
            "en": "A firm maximizes profit over its net-output set. Convexity alone does not ensure unique or differentiable supply; strict curvature and regularity are additional conditions. Keep a supply correspondence when those conditions fail."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**均衡条件**：家庭效用最大化、厂商利润最大化、每个市场出清。三组方程共同决定内生价格与配置；少一组，价格就悬空。",
            "en": "**Equilibrium conditions**: household optimization, firm optimization, and market clearing jointly determine endogenous prices and the allocation; drop one and prices are left floating."
          }
        ],
        [
          "p",
          {
            "zh": "按日期及状态区分商品，可将一般均衡扩展到时间与不确定性。在竞争行为、局部非饱和、完整市场及无外部性等条件下，第一福利定理给出 Pareto 效率。仅完整市场并不足够。Walras 定律还使用预算耗尽及每家企业的所有权份额加总为一。 若 $G-1$ 个市场出清，Walras 定律化为 $p_Gz_G=0$；当 $p_G>0$ 时，剩余市场也出清。因此，在严格正价格均衡中，可以省去一个市场出清方程；零价格商品则可在互补条件下存在超额供给。",
            "en": "Date- and state-contingent commodities extend general equilibrium to time and uncertainty. Under competitive behavior, local nonsatiation, complete markets and absence of externalities, the first welfare theorem gives Pareto efficiency. Complete markets alone are insufficient. Walras's law also uses exhausted budgets and ownership shares summing to one for every firm. If $G-1$ markets clear, Walras's law reduces to $p_Gz_G=0$. The remaining market clears when $p_G>0$. Thus one market-clearing equation is redundant at a strictly positive-price equilibrium; a zero-price good can instead have excess supply under the complementarity conditions."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "均衡作为不动点或互补问题",
        "en": "Equilibrium as a fixed-point or complementarity problem"
      },
      "bl": [
        [
          "p",
          {
            "zh": "严格正价格均衡要求求出满足 $z(p^*)=0$ 的价格。部分价格为零时，应使用下述互补条件。下面的方法以不同方式组织这一计算。",
            "en": "For a strictly positive-price equilibrium, compute prices satisfying $z(p^*)=0$. When some prices are zero, use the complementarity conditions below. The following methods organize this calculation in different ways."
          }
        ],
        [
          "p",
          {
            "zh": "**试错（tâtonnement）**：一个虚构的拍卖人朝超额需求方向调整价格，$\\dot p_g=\\lambda_g z_g(p)$。不动点处 $z(p^*)=0$。它在总替代（$\\frac{\\partial z_g}{\\partial p_{g′}}>0$）下全局稳定，否则未必；它更多是存在性动机与市场调整的隐喻，而非实用算法。",
            "en": "**Tâtonnement**: a fictitious auctioneer adjusts prices in the direction of excess demand, $\\dot p_g=\\lambda_g z_g(p)$. At a fixed point $z(p^*)=0$. It is globally stable under gross substitutability, otherwise not; it is mainly an existence motivation and metaphor, not a practical algorithm."
          }
        ],
        [
          "p",
          {
            "zh": "Scarf 使用不动点表述与单纯形细分。齐次性、连续性及 Walras 定律本身不足以保证存在；还须满足边界、可行性、偏好及技术条件。存在不保证唯一。",
            "en": "Scarf uses a fixed-point formulation and simplex subdivision. Homogeneity, continuity and Walras's law alone are insufficient for existence; the boundary, feasibility, preference and technology conditions must hold. Existence does not guarantee uniqueness."
          }
        ],
        [
          "p",
          {
            "zh": "Scarf（1967）基于 Brouwer 定理提出了近似不动点的构造性方法。存在性要求映射连续，并把价格单纯形映射到自身。有限次计算对划分中的点作标号，返回近似不动点。在该方法的连续性与标号条件下，细化划分可改善近似；应按所需容差检验残差。高维搜索的计算成本可能很高。",
            "en": "Scarf (1967) developed a constructive method for approximating a fixed point, based on Brouwer's theorem. Existence requires a continuous map from the price simplex into itself. A finite calculation labels points in a subdivision and returns an approximate fixed point. Refining the subdivision improves the approximation under the method's continuity and labeling conditions; verify the residual against the required tolerance. The search can be costly in high dimensions."
          }
        ],
        [
          "eq",
          "p_g\\ge0,\\quad z_g(p)\\le0,\\quad p_g\\cdot z_g(p)=0",
          "混合互补问题（MCP）：把出清写成互补性条件，现代求解器的标准形式",
          "Mixed complementarity problem: the modern solver form of market clearing"
        ],
        [
          "p",
          {
            "zh": "**互补问题（MCP）** 是应用 GE 工作的标准：每个价格非负、超额需求非正、二者乘积为零。PATH 等求解器直接处理这种结构。",
            "en": "**Complementarity (MCP)** is the standard for applied GE work: each price is nonnegative, excess demand is nonpositive, and their product is zero. Solvers like PATH handle this structure directly."
          }
        ],
        [
          "p",
          {
            "zh": "**现代求解器：PATH 与 GAMS。** 求解此类 MCP 的标准算法是 PATH 求解器（Dirkse 与 Ferris，1995），它用牛顿型方法寻找互补解。GAMS 建模语言提供高层接口来指定均衡条件并调用 PATH。对于有数百个部门与家庭类型的模型，GAMS–PATH 至今仍是主流的计算平台。",
            "en": "**Modern solvers: PATH and GAMS.** The PATH solver (Dirkse and Ferris 1995) is the standard algorithm for solving MCPs of this form. It uses a Newton-type method to find the complementarity solution. The GAMS modeling language provides a high-level interface for specifying the equilibrium conditions and calling PATH. For models with hundreds of sectors and household types, GAMS-PATH remains the dominant computational platform."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "不动点 / 互补问题 / tâtonnement 是同一件事的三种写法。对估计而言重要的是：均衡解是参数的函数 $p^*(\\theta)$，它的导数由第 22 章的隐函数定理给出。",
            "en": "Fixed point, complementarity, and tâtonnement are three ways to write the same object. For estimation the key fact is that the solution is a function of parameters, $p^*(\\theta)$, whose derivative is given by the implicit function theorem of Chapter 22."
          }
        ],
        [
          "vis",
          "aiyagariWealth",
          {
            "en": "This widget solves a household policy and stationary distribution at fixed r,w. Borrowing limits and patience move that distribution; prices do not clear an aggregate capital market here. A GE investigation would add firm-price equations and a checked market-clearing root.",
            "zh": "这个控件在固定 r,w 下求家庭政策与平稳分布。借贷界限和耐心程度改变分布，但此处价格不求总资本市场出清。GE 研究还需企业价格方程与经过检查的市场出清根。"
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "校准与估计",
        "en": "Calibration and estimation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "GE 模型参数很多：偏好参数（弹性、替代）、技术参数（要素份额、生产率）、政策参数（税率、关税）。赋值有两条路：校准与估计。",
            "en": "A GE model has many parameters: preferences (elasticities), technology (factor shares, productivity), and policy (tax rates, tariffs). Two ways assign values: calibration and estimation."
          }
        ],
        [
          "p",
          {
            "zh": "校准从**社会核算矩阵（SAM）** 出发：一个方阵，行与列对应部门、要素与机构主体，第 $(r,c)$ 项记录列主体 $c$ 付给行主体 $r$ 的金额。SAM 是平衡的：每个主体的总收入等于总支出。基准年数据把模型钉在观测到的经济结构上。",
            "en": "Calibration starts from a **social accounting matrix (SAM)**: a square table whose rows and columns are sectors, factors, and institutions; entry $(r,c)$ records the payment from column agent $c$ to row agent $r$. The SAM balances: every agent’s receipts equal its payments. Benchmark data pin the model to the observed economy."
          }
        ],
        [
          "p",
          {
            "zh": "下表用一个只有单一生产部门、单一家庭与一个政府的三账户 SAM 来说明。生产部门向家庭支付工资、为政府征收关税收入，并把利润再分配给家庭；政府用关税与税收为公共品支出。",
            "en": "The table below illustrates a three-account SAM for a simple economy with one production sector, one household, and a government. The production sector pays wages to households, collects tariff revenue for government, and earns profits redistributed to households. Government spends on public goods financed by tariffs and taxes."
          }
        ],
        [
          "table",
          {
            "head": [
              "",
              {
                "zh": "生产",
                "en": "Production"
              },
              {
                "zh": "家庭",
                "en": "Household"
              },
              {
                "zh": "政府",
                "en": "Government"
              },
              {
                "zh": "总计",
                "en": "Total"
              }
            ],
            "align": [
              "left",
              "right",
              "right",
              "right",
              "right"
            ],
            "capZh": "一个三账户社会核算矩阵。行是收入，列是支出。",
            "capEn": "A three-account social accounting matrix. Rows are receipts, columns are payments.",
            "rows": [
              [
                {
                  "zh": "生产",
                  "en": "Production"
                },
                "0",
                "135",
                "35",
                "170"
              ],
              [
                {
                  "zh": "家庭",
                  "en": "Household"
                },
                "150",
                "0",
                "0",
                "150"
              ],
              [
                {
                  "zh": "政府",
                  "en": "Government"
                },
                "20",
                "15",
                "0",
                "35"
              ],
              [
                {
                  "zh": "总计",
                  "en": "Total"
                },
                "170",
                "150",
                "35",
                ""
              ]
            ]
          }
        ],
        [
          "p",
          {
            "zh": "SAM 的基准年选取要代表该经济的一个典型均衡——既不是衰退，也不是异常的繁荣。把国民账户、投入产出表与家庭收入调查整理成 SAM 格式后，参数的选择要使模型均衡恰好复现这个 SAM。对 Cobb–Douglas 生产函数 $Y_s=A_sK_s^{\\alpha_s}L_s^{1-\\alpha_s}$，要素份额 $\\alpha_s$ 直接由 SAM 中的资本–劳动收入划分识别；对 CES 效用函数，份额参数由支出份额识别，但替代弹性必须来自别处。",
            "en": "The SAM benchmark year is chosen to represent a typical equilibrium of the economy — neither a recession nor an exceptional boom. National accounts, input-output tables, and household income surveys are assembled into the SAM format. Once the SAM is in hand, parameters are chosen so that the model’s equilibrium reproduces the SAM exactly. For a Cobb-Douglas production function $Y_s = A_s K_s^{\\alpha_s} L_s^{1-\\alpha_s}$, the factor share $\\alpha_s$ is directly identified from the capital-labor income split in the SAM. For a CES utility function, the share parameters are identified from expenditure shares, but the substitution elasticity must come from elsewhere."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**校准不是估计**：校准用基准年数据解出参数，使其恰好复现基准均衡，但它通常不提供标准误，也不利用跨期变差。**模拟矩方法（SMM）** 则把模型矩与数据矩匹配，得到可推断的估计。",
            "en": "**Calibration is not estimation**: calibration solves for parameters that exactly reproduce the benchmark equilibrium but usually offers no standard errors and uses no time variation. **Simulated method of moments (SMM)** matches model moments to data moments and yields estimable inference."
          }
        ],
        [
          "p",
          {
            "zh": "**SAM 校准与 SMM 的结合**：可以把两者结合起来——对能被 SAM 恰好识别的参数做校准，再用额外的微观矩估计其余参数。这种混合方法在定量贸易模型（Caliendo 与 Parro，2015）与动态财政模型（Altig 等，2001）中很常见。",
            "en": "**Combining SAM calibration with SMM**: The SAM calibration and SMM can be combined: calibrate parameters that are exactly identified from the SAM, and estimate the remaining parameters by matching additional microeconomic moments. This hybrid approach is common in quantitative trade models (Caliendo and Parro 2015) and dynamic fiscal models (Altig et al. 2001)."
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
            "zh": "政策同时改变价格与收入。使用基准 $(p^0,I^{h,0})$ 和政策 $(p^1,I^{h,1})$，并用正的 EV/CV 表示收益。",
            "en": "A policy changes prices and incomes. Use baseline $(p^0,I^{h,0})$ and policy $(p^1,I^{h,1})$, with positive EV/CV denoting a gain."
          }
        ],
        [
          "eq",
          "V^h(p^0,I^{h,0}+EV^h)=V^h(p^1,I^{h,1})",
          "等价变差：旧价格下要多给多少收入才能达到新政策的效用",
          "Equivalent variation: income change at old prices to reach the new utility"
        ],
        [
          "eq",
          "V^h(p^1,I^{h,1}-CV^h)=V^h(p^0,I^{h,0})",
          "补偿变差：新价格下需扣减多少收入才回到原效用",
          "Compensating variation: income change at new prices to restore the old utility"
        ],
        [
          "co",
          "extra",
          {
            "zh": "支出函数表述为 $EV^h=e^h(p^0,u^{h,1})-I^{h,0}$，$CV^h=I^{h,1}-e^h(p^1,u^{h,0})$。负值表示损失。多个价格与收入改变时不存在一般排序。分配汇总需要共同计价物与明确的所有权、税收及转移核算。",
            "en": "The expenditure expressions are $EV^h=e^h(p^0,u^{h,1})-I^{h,0}$ and $CV^h=I^{h,1}-e^h(p^1,u^{h,0})$. Negative values denote losses. There is no general ordering when multiple prices and incomes change. Distributional aggregation needs a common numeraire and explicit ownership, revenue and transfer accounting."
          }
        ],
        [
          "p",
          {
            "zh": "二者都把效用变化换算成美元当量，差别只在参照价格。加总 $EV^h$ 得到总福利，但会掩盖分布。",
            "en": "Both convert the utility change into a dollar equivalent; they differ only in the reference prices. Aggregating $EV^h$ yields a summary but conceals the distribution."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**分布分析**：总福利可以上升而部分家庭受损。贸易自由化压低工资时，只供劳动的工人受损、资本所有者受益；模型必须刻画禀赋与支出份额的分布。",
              "en": "**Distributional analysis**: aggregate welfare can rise while some households lose. When liberalization lowers wages, labor-only workers lose and capital owners gain; the model must specify the distribution of endowments and expenditure shares."
            },
            {
              "zh": "Ramsey 税条件取决于补偿需求交互与可用税工具，逆弹性简化需额外限制。Atkinson-Stiglitz 还要求相同消费子偏好及适当弱可分和非线性所得税条件，而不只是可分性。",
              "en": "Ramsey tax conditions depend on compensated demand interactions and available tax instruments. The inverse-elasticity simplification needs additional restrictions. Atkinson-Stiglitz also requires common consumption subpreferences and appropriate weak separability/nonlinear income-tax conditions, not separability alone."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "最优商品税结论需要声明收入约束、补偿需求系统及所得税工具。Ramsey 条件一般包含交叉价格效应。在 Atkinson-Stiglitz 假设（包括相同的弱可分消费偏好及适当非线性所得税）下，差异商品税不提供额外筛选收益；偏好异质或工具受限可改变结论。",
            "en": "Optimal commodity-tax conclusions require a stated revenue constraint, compensated demand system and income-tax instruments. Cross-price effects generally enter Ramsey conditions. Under the Atkinson-Stiglitz assumptions, including common weakly separable consumption preferences and an appropriate nonlinear income tax, differentiated commodity taxes add no screening benefit; heterogeneous preferences or restricted instruments can change the result."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**总效率 $\\ne$ 分配公平。** 一项政策可以大幅提高总福利，却给部分家庭造成集中损失。GE 模型提供正面输入（总收益大小与受损者身份），但“值不值得”是规范判断。",
            "en": "**Aggregate efficiency is not distributional equity.** A policy can raise aggregate welfare sharply while imposing concentrated losses on some households. The GE model supplies the positive inputs — the magnitude and the identity of the losers — but whether it is worth it is a normative question."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "应用：贸易自由化",
        "en": "Application: trade liberalization"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一个两部门（制造 $M$ 与服务 $S$）、两要素（劳动 $L$ 与资本 $K$）、两类家庭（工人与资本家）的模型，把机制摆到台面上。部门生产为 CES：",
            "en": "A two-sector (manufacturing $M$, services $S$), two-factor (labor $L$, capital $K$), two-household model makes the mechanics transparent. Sector production is CES:"
          }
        ],
        [
          "eq",
          "Y_s=A_s\\left[\\alpha_s K_s^{\\rho_s}+(1-\\alpha_s)L_s^{\\rho_s}\\right]^{\\frac{1}{\\rho_s}},\\qquad s\\in\\{M,S\\}",
          "两部门 CES 生产；制造业资本密集（$\\alpha_M>\\alpha_S$）",
          "Two-sector CES production; manufacturing is capital-intensive"
        ],
        [
          "p",
          {
            "zh": "工人只供劳动，资本家只供资本。自由化把制造品关税归零，使 $p_M$ 从 $p_M^0$ 降到 $p_M^1=p_M^*$。",
            "en": "Workers supply only labor; capitalists only capital. Liberalization removes the tariff, lowering $p_M$ from $p_M^0$ to $p_M^1=p_M^*$."
          }
        ],
        [
          "p",
          {
            "zh": "要素市场出清与零利润条件联合决定 $(w,r)$。对零利润条件全微分得到 Stolper–Samuelson 结构（$\\theta_{fs}$ 是要素 $f$ 在部门 $s$ 的成本份额）：",
            "en": "Factor-market clearing plus zero-profit conditions jointly determine $(w,r)$. Totally differentiating the zero-profit conditions yields the Stolper–Samuelson structure ($\\theta_{fs}$ is the cost share of factor $f$ in sector $s$):"
          }
        ],
        [
          "eq",
          "\\begin{pmatrix}\\theta_{KM}&\\theta_{LM}\\\\\\theta_{KS}&\\theta_{LS}\\end{pmatrix}\\begin{pmatrix}\\hat r\\\\\\hat w\\end{pmatrix}=\\begin{pmatrix}\\hat p_M\\\\0\\end{pmatrix}",
          "Stolper–Samuelson：资本密集品降价会放大性地压低租金并抬高工资",
          "Stolper–Samuelson: a fall in the capital-intensive price magnifies a rental decline and a wage rise"
        ],
        [
          "p",
          {
            "zh": "因 $\\theta_{KM}>\\theta_{KS}$，矩阵行列式为正，解得 $\\hat r<\\hat p_M<0<\\hat w$：租金的成比例降幅超过制造品价格的降幅，工资反而上升。",
            "en": "Because $\\theta_{KM}>\\theta_{KS}$ the matrix has a positive determinant, giving $\\hat r<\\hat p_M<0<\\hat w$: the proportional fall in the rental rate exceeds the price fall, and the wage rises."
          }
        ],
        [
          "p",
          {
            "zh": "在所维持的局部 Stolper–Samuelson 条件、两部门均生产且不存在要素密集度逆转时，资本密集型制造品降价提高实际工资并降低实际资本回报。CES 份额参数本身不确定密集度排序。本小型开放经济的商品价格由世界价格加关税决定，不能再借贸易弹性添加第二个价格方程。模型还须用充分就业、贸易平衡及关税收入分配闭合。这是说明例子，不是 NAFTA 的量化估计。",
            "en": "Under the maintained local Stolper–Samuelson conditions, diversified production and no factor-intensity reversal, cheaper capital-intensive manufactures raise the real wage and lower the real capital return. CES share parameters alone do not establish the intensity ranking. World price plus tariff fixes the small-open-economy goods price here; no imported trade elasticity supplies a second price equation. Full employment, trade balance and tariff-revenue allocation must close the model. This is an illustration, not a quantitative NAFTA estimate."
          }
        ],
        [
          "p",
          {
            "zh": "在所维持的局部 Stolper–Samuelson 条件、两部门均生产且不存在要素密集度逆转时，资本密集型制造品降价提高实际工资并降低实际资本回报。CES 份额参数本身不确定密集度排序。本小型开放经济的商品价格由世界价格加关税决定，不能再借贸易弹性添加第二个价格方程。模型还须用充分就业、贸易平衡及关税收入分配闭合。这是说明例子，不是 NAFTA 的量化估计。",
            "en": "Under the maintained local Stolper–Samuelson conditions, diversified production and no factor-intensity reversal, cheaper capital-intensive manufactures raise the real wage and lower the real capital return. CES share parameters alone do not establish the intensity ranking. World price plus tariff fixes the small-open-economy goods price here; no imported trade elasticity supplies a second price equation. Full employment, trade balance and tariff-revenue allocation must close the model. This is an illustration, not a quantitative NAFTA estimate."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "局部均衡会算一个消费者剩余收益，却漏掉工资上升与租金下降——它对分布的判断是错的。当支出份额因家庭而异时，连总福利都会偏。这正是必须上一般均衡的地方。",
            "en": "A partial-equilibrium calculation captures the consumer-surplus gain but misses the wage rise and rental decline — it gets the distribution wrong. When expenditure shares differ across households, even aggregate welfare is biased. This is where general equilibrium is required."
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
          "21.1"
        ],
        [
          "worked",
          "21.2"
        ],
        [
          "worked",
          "21.3"
        ],
        [
          "worked",
          "21.4"
        ],
        [
          "worked",
          "21.5"
        ],
        [
          "worked",
          "21.6"
        ],
        [
          "worked",
          "21.7"
        ],
        [
          "worked",
          "21.8"
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "注释与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Arrow–Debreu 一般竞争均衡模型起源于 Arrow 与 Debreu（1954）以及 McKenzie（1954），他们各自用不动点论证证明了竞争均衡的存在性。Debreu（1959）给出了经典的公理化处理。Walras（1874）引入了试错过程与市场出清方程组。McKenzie（2002）综述了存在性证明的历史。",
            "en": "The Arrow-Debreu model of general competitive equilibrium originates in Arrow and Debreu (1954) and McKenzie (1954), who independently proved existence of competitive equilibrium using fixed-point arguments. Debreu (1959) provides the canonical axiomatic treatment. Walras (1874) introduced the tatonnement process and the system of market-clearing equations. McKenzie (2002) surveys the history of existence proofs."
          }
        ],
        [
          "p",
          {
            "zh": "最早的可计算一般均衡模型由 Shoven 与 Whalley（1972，1992）开发。他们的教科书《Applying General Equilibrium》至今仍是 SAM 构建与 CGE 方法论的标准参考。Scarf（1967）提出了构造性不动点近似方法；该算法及其扩展的详细处理见 Scarf 与 Hansen（1973）。",
            "en": "The first computational general equilibrium models were developed by Shoven and Whalley (1972, 1992). Their textbook Applying General Equilibrium remains the standard reference for SAM construction and CGE methodology. Scarf (1967) developed a constructive fixed-point approximation; a detailed treatment of the algorithm and its extensions appears in Scarf and Hansen (1973)."
          }
        ],
        [
          "p",
          {
            "zh": "混合互补问题的 PATH 求解器见 Dirkse 与 Ferris（1995）。以 PATH 作为 MCP 标准求解器的 GAMS 建模语言，已成为大规模 CGE 模型的主流平台。Rutherford（1999）提供了 GAMS 下 CGE 建模的指南。",
            "en": "The PATH solver for mixed complementarity problems is described in Dirkse and Ferris (1995). The GAMS modeling language, with PATH as a standard solver for MCPs, has become the dominant platform for large-scale CGE models. Rutherford (1999) provides a guide to GAMS-based CGE modeling."
          }
        ],
        [
          "p",
          {
            "zh": "Caliendo 与 Parro（2015）用引力方程估计了一个多部门、多国贸易模型，并把它应用于 NAFTA 的福利效应。他们的论文与贸易应用一节中的示例模型关系最近。Kehoe 与 Levine（2001）分析了无限期界 GE 模型中的不确定性与多重均衡。Kehoe 与 Prescott（2007）把大规模 GE 模型应用于大萧条。",
            "en": "Caliendo and Parro (2015) estimate a multi-sector, multi-country trade model using gravity equations and apply it to the welfare effects of NAFTA. Their paper is the quantitative trade application most closely related to the illustrative model in the trade application section. Kehoe and Levine (2001) analyze indeterminacy and the multiplicity of equilibria in infinite-horizon GE models. Kehoe and Prescott (2007) apply large-scale GE models to great depressions."
          }
        ],
        [
          "p",
          {
            "zh": "对于 GE 分析背后的福利理论，Mas-Colell、Whinston 与 Green（1995）第 16–17 章给出了均衡存在性、福利定理与支出函数的透彻处理。Atkinson–Stiglitz（1976）关于最优商品税的结果在 Mirrlees（1971）中得到发展，并由 Diamond 与 Saez（2011）综述。",
            "en": "For the welfare theory underlying GE analysis, Mas-Colell, Whinston, and Green (1995) Chapters 16–17 provide a thorough treatment of equilibrium existence, welfare theorems, and the expenditure function. The Atkinson-Stiglitz (1976) result on optimal commodity taxes is developed in Mirrlees (1971) and surveyed in Diamond and Saez (2011)."
          }
        ],
        [
          "p",
          {
            "zh": "`code/ch21/dispatch_gonzalez.py` 中的代码包重新实现了 Gonzalez、Ito 与 Reguant（2023，Econometrica）调度模型的核心，该文研究智利电力部门市场整合的投资效应。该模块翻译了 `chile_dispatch_model.jl` 的最小成本调度线性规划（火电、水电、光伏与风电，含输电、损耗、爬坡与日度水电预算），并报告整合收益以及线路与可再生扩张的反事实。",
            "en": "The code package in `code/ch21/dispatch_gonzalez.py` reimplements the core of the dispatch model in Gonzalez, Ito, and Reguant (2023, Econometrica), which studies the investment effects of market integration in the Chilean electricity sector. The module translates the least-cost dispatch LP of `chile_dispatch_model.jl` (thermal, hydro, solar, and wind generation with transmission, losses, ramping, and a daily hydro budget) and reports the integration gain and the counterfactuals for line and renewable expansion."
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
        "zh": "一般均衡把“局外选项固定”换掉，让价格在所有市场联合出清中内生决定，从而给出效率与分配两方面都一致的福利结论。",
        "en": "General equilibrium replaces the fixed outside option with jointly determined prices, delivering welfare conclusions that are consistent on both the efficiency and distribution margins."
      }
    ],
    [
      "co",
      "why",
      {
        "zh": "第 20 章把这套均衡体系动态化并写成状态空间，接入卡尔曼滤波做贝叶斯估计——那是“均衡如何进入预期”的前奏。",
        "en": "Chapter 20 makes the equilibrium system dynamic, writes it in state space, and attaches the Kalman filter for Bayesian estimation — the step where equilibrium enters expectations."
      }
    ]
  ]
};
