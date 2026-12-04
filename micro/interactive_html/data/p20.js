/* Bilingual lesson corrections synchronized with the audited English chapter. */
window.SE_P = window.SE_P || {};
window.SE_P["20"] = {
  "sub": {
    "zh": "同一个结构参数与同一组外生变量可以对应不止一种结果——多重均衡不是理论怪癖，而会阻止点识别，甚至在样本无限大、工具理想时仍然如此。",
    "en": "The same structural parameters and the same exogenous variables can be consistent with more than one outcome. Multiplicity is not a curiosity; it can block point identification even with an arbitrarily large sample and ideal instruments."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "进入博弈、定价博弈与带网络效应的市场结构模型，是产业组织里使用最广的一类对象。多重性给计量带来的问题，与第 3 章的**内生性**在性质上不同：内生性要工具变量或控制函数来恢复一致参数，而多重性加上无法观察的均衡选择，可能让同一观测与多组参数 $\\theta$ 及均衡选择规则兼容。",
        "en": "Simultaneous entry games, pricing games, and market-structure models sit at the center of empirical industrial organization. Multiplicity produces an identification problem different in kind from the endogeneity of earlier chapters: endogeneity needs instruments or control functions, while multiplicity plus an unobserved selection rule can make one observed outcome compatible with many combinations of parameters $\\theta$ and equilibrium selection rules."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "一条出路是给选择规则一个参数模型（如总是选最高盈余均衡），换回点识别，却添一个数据本身无法检验的假设。本章坚持第二条路：对选择保持不可知，退而刻画与数据相容的参数集合——**部分识别(partial identification)**。",
        "en": "One response is to model the selection rule that restores point identification but adds an assumption the data alone cannot test. This chapter follows the second route: stay agnostic about selection and characterize the set of parameters consistent with the data."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "多重性问题",
        "en": "The multiplicity problem"
      },
      "bl": [
        [
          "eq",
          "\\pi_i(a_i,a_{-i})=\\alpha-\\beta a_{-i}+\\epsilon_i,\\qquad \\alpha>0,\\;\\beta>0,\\;\\epsilon_i\\sim F.",
          "对称二元进入博弈：独立进入利润 $\\alpha$、竞争者进入的负作用 $-\\beta a_{-i}$ 与私有冲击",
          "A symmetric two-entrant entry game: standalone profit $\\alpha$, the rival's adverse effect $-\\beta a_{-i}$, and a private shock with CDF $F$."
        ],
        [
          "p",
          {
            "zh": "在实现支付冲击为**零**时，$\\alpha>\\beta$ 给出 $(1,1)$，$\\alpha<0$ 给出 $(0,0)$，$0<\\alpha<\\beta$ 给出两个非对称纯均衡。最后情形中，任一企业可通过进入获利，故 $(0,0)$ 不是均衡。非零冲击下须使用实现支付阈值，不能只看 alpha/beta。这是双方都观察支付实现、计量者不观察的完全信息博弈。",
            "en": "For ZERO realized payoff shocks, $\\alpha>\\beta$ yields $(1,1)$, $\\alpha<0$ yields $(0,0)$, and $0<\\alpha<\\beta$ yields the two asymmetric pure equilibria. In the last case $(0,0)$ is not a best response equilibrium because either firm profits by entering. With nonzero shocks, use the realized payoff thresholds, not alpha/beta alone. Both firms observe the payoff realization in this complete-information game; the econometrician does not."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "多重均衡可能使结果身份依赖选择，但不必使每个汇总量都不确定。在所列两企业替代品博弈中，两个非对称均衡都只有一个进入者，故数量分布与选择无关。即使均衡唯一或规则已指定，点识别仍需要参数到可观测分布的映射为单射。",
            "en": "Multiplicity may leave outcome identities dependent on selection. It need not leave every aggregate undefined: in the displayed two-firm substitutes game both asymmetric equilibria have one entrant, so the count distribution is selection invariant. A unique equilibrium or a specified selection rule still requires an injective parameter-to-observable mapping for point identification."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "两种回应于是成型： (i) 把“选哪个均衡”写进模型（效率均衡、等概率混合、先动者）换点识别；(ii) 保持不可知，收集无论哪种选择都必须成立的限制，刻画参数集合——Tamer(2003) 形式化这条路，即本章主线。",
            "en": "Two responses follow: model which equilibrium is played to restore point identification, or remain agnostic and collect restrictions that hold no matter how selection works, characterizing the set of parameters — the route formalized by Tamer (2003) that this chapter follows."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "识别集",
        "en": "The identified set"
      },
      "bl": [
        [
          "co",
          "why",
          {
            "zh": "不可知思路不再问“真参数是什么”，而问“哪些参数与数据相容，且不依赖我选择哪种均衡”。答案就是识别集 $\\Theta_0(P)$。",
            "en": "Rather than ask what the true parameter is, the set-identified question asks which parameters are consistent with the data under some valid selection — the identified set."
          }
        ],
        [
          "eq",
          "\\Theta_0(P)=\\bigl\\{\\theta\\in\\Theta:\\exists\\,\\sigma\\;\\text{such that }\\Pr_{\\theta,\\sigma}(\\text{outcome})=P(\\text{outcome})\\text{ for all outcomes}\\bigr\\}.",
          "识别集：存在某选择规则使模型诱导出观测分布的全部参数",
          "The identified set collects every $\\theta$ rationalizable by some selection rule."
        ],
        [
          "p",
          {
            "zh": "在参数空间的每一处均衡唯一的模型上，识别集退化为单点，即点识别。当某些参数区域出现多重均衡，识别集可能是一个区间、一片多维区域，或若干不相连的分片。",
            "en": "Where an equilibrium is unique everywhere the set collapses to a point; where multiplicity arises, the set can be an interval, a region, or a union of disconnected pieces."
          }
        ],
        [
          "p",
          {
            "zh": "回到进入博弈：令 $X$ 为观测到的市场特征（人口、收入、到最近市场距离）并让利润成为 $\\pi_i= X'\\gamma-\\beta a_{-i}+\\epsilon_i$。记 $\\lambda(X,\\theta)\\in[0,1]$ 为 $(1,0)$ 与 $(0,1)$ 都成立时选中 $(1,0)$ 的选择概率。按 Tamer 式做法，先给出一组对所有选择规则同时有效的上、下界——但在本设定下它们只是**外集(outer)**而不是尖锐集：",
            "en": "Let $X$ denote observables entering profit and let selection weight $\\lambda\\in[0,1]$ put mass on one of the two asymmetric equilibria. The Tamer-style bounds on the probability of one firm hold for every selection rule simultaneously — valid but **outer (not sharp)** for this specification:"
          }
        ],
        [
          "eq",
          "\\overset{\\text{(lower bound)}}{\\Pr(\\text{unique one-firm EQ}\\mid X;\\theta)}\\le\\Pr(\\text{one firm}\\mid X)\\le\\overset{\\text{(upper bound)}}{\\Pr(\\text{one- or no-firm EQ}\\mid X;\\theta)}.",
          "有效但不尖锐的两条外集界：下界“恰有一个一公司均衡成立”，上界“存在含一家或无家的均衡”",
          "Valid but non-sharp outer bounds: one-firm outcomes are at least as likely as the unique one-firm event and at most as likely as any one-or-no-firm event."
        ],
        [
          "p",
          {
            "zh": "**本例的进入概率其实可以精确算出。** 记 $\\alpha=X'\\gamma$、$a=F(-\\alpha)$、$b=F(\\beta-\\alpha)$、$r=(1-a)b$、$s=b-a$。两企业博弈的全部纯策略均衡为：$(0,0)$ 当且仅当 $\\epsilon_1,\\epsilon_2\\le-\\alpha$；$(1,1)$ 当且仅当 $\\epsilon_1,\\epsilon_2\\ge\\beta-\\alpha$；$(1,0)$ 当且仅当 $\\epsilon_1\\ge-\\alpha$ 且 $\\epsilon_2\\le\\beta-\\alpha$；$(0,1)$ 与之对称。唯一有正测度的多重性发生在 $(1,0)$ 与 $(0,1)$ **同时**成立时（$\\epsilon_1,\\epsilon_2$ 都落在 $[-\\alpha,\\beta-\\alpha]$ 内），而这两个均衡**都恰好只有一家进入者**——所以进入者个数由 $(\\epsilon_1,\\epsilon_2)$ 唯一决定，**任何选择规则都无法改变计数**。于是：",
            "en": "**For this specification the one-firm probability can be computed exactly.** Write $\\alpha=X'\\gamma$, $a=F(-\\alpha)$, $b=F(\\beta-\\alpha)$, $r=(1-a)b$ and $s=b-a$. The four pure-strategy equilibria are: $(0,0)$ iff $\\epsilon_1,\\epsilon_2\\le-\\alpha$; $(1,1)$ iff $\\epsilon_1,\\epsilon_2\\ge\\beta-\\alpha$; $(1,0)$ iff $\\epsilon_1\\ge-\\alpha$ and $\\epsilon_2\\le\\beta-\\alpha$; and $(0,1)$ symmetrically. The only positive-measure multiplicity is between $(1,0)$ and $(0,1)$ — when both $\\epsilon_1,\\epsilon_2$ lie in $[-\\alpha,\\beta-\\alpha]$ — and **both of those equilibria have exactly one entrant**, so the entry count is determined by $(\\epsilon_1,\\epsilon_2)$ alone and **no selection rule can move it**. Hence:"
          }
        ],
        [
          "eq",
          "\\Pr(\\text{one firm}\\mid X)=2r-s^2=1-a^2-(1-b)^2,\\qquad a=F(-\\alpha),\\;\\;b=F(\\beta-\\alpha).",
          "精确概率：多重区域的两个均衡都只有一家进入者，故 $s^2$ 整块计入，不能被选择规则抹去",
          "Exact one-firm probability: both equilibria in the multiplicity region have one entrant, so the multiplicity contributes the full $s^2$."
        ],
        [
          "p",
          {
            "zh": "因此**尖锐识别集**是等值集合 $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$——一般是一条曲线或一个点，而**不是**两条不等式所描述的区间。在 $0<\\beta<\\alpha$ 的区域里 $b=F(\\beta-\\alpha)$ 严格递增，固定 $\\alpha$ 时 $2r-s^2$ 对 $\\beta$ 严格递增，故水平集在 $\\beta$ 方向至多是一个点。换言之，Tamer 式的两条界对本设定**有效但不尖锐**：下界松 $s^2$，上界松 $a^2$。",
            "en": "The **sharp identified set** is therefore the level set $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$ — generically a curve or a point, **not** the interval described by the two inequalities. On $0<\\beta<\\alpha$ the map $\\beta\\mapsto 2r-s^2$ is strictly increasing, so for fixed $\\alpha$ the level set meets the axis in at most one point. In short, the Tamer-style bounds are **valid but not sharp** for this specification: the lower bound is loose by $s^2$ and the upper bound by $a^2$."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "这两条界对**所有**选择规则都成立，因而是**有效(valid)**的；但在本设定下它们只是**外集(outer)**，并非尖锐集：进入者个数由 $(\\epsilon_1,\\epsilon_2)$ 唯一决定，$\\lambda$ 改变不了计数，尖锐识别集是等值集合 $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$（下界松 $s^2$、上界松 $a^2$），一般是一条曲线或一个点，而不是界所描述的区间。对一般博弈求尖锐集，须刻画全体可行选择规则，往往要逐点求解线性规划(Ciliberto–Tamer)。",
            "en": "The two inequalities hold for **every** selection rule, so they are **valid**; but for this specification they are only an **outer** description, not the sharp set: the entry count is determined by $(\\epsilon_1,\\epsilon_2)$ and $\\lambda$ cannot move it, so the sharp identified set is the level set $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$ — generically a curve or a point rather than the interval the inequalities describe (lower bound loose by $s^2$, upper by $a^2$); computing the sharp set for general games requires characterizing all feasible selection rules, often a linear program at each candidate."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（本站按改正版呈现）。** 教材正文原先称这两条界是“尖锐(sharp)”的，并把识别集说成它们之间的区间。对本设定的二元进入博弈，这一说法**不成立**：进入者个数其实是 $(\\epsilon_1,\\epsilon_2)$ 的确定性函数——唯一有正测度的多重性出现在 $(1,0)$ 与 $(0,1)$ 同时成立时，而两者都恰好只有一家进入者，所以**任何选择规则都无法改变计数**。精确概率为 $2r-s^2=1-a^2-(1-b)^2$（其中 $a=F(-\\alpha)$、$b=F(\\beta-\\alpha)$、$r=(1-a)b$、$s=b-a$），尖锐识别集是等值集合 $\\{2r-s^2=p_{\\text{obs}}\\}$；原文的两条界只是**有效但不尖锐的外集**（下界松 $s^2$、上界松 $a^2$）。本站正文、练习与解析均按此改正。",
            "en": "**Erratum (this site follows the corrected version).** The printed chapter called the two bounds “sharp” and described the identified set as the interval between them. For this binary entry game that is **false**: the entry count is in fact a deterministic function of $(\\epsilon_1,\\epsilon_2)$ — the only positive-measure multiplicity is between $(1,0)$ and $(0,1)$, and both have exactly one entrant, so **no selection rule can move the count**. The exact probability is $2r-s^2=1-a^2-(1-b)^2$ (with $a=F(-\\alpha)$, $b=F(\\beta-\\alpha)$, $r=(1-a)b$, $s=b-a$), and the sharp identified set is the level set $\\{2r-s^2=p_{\\text{obs}}\\}$. The printed inequalities are valid but outer (lower bound loose by $s^2$, upper by $a^2$). The text, exercises and solutions on this site follow the corrected version."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "作为数据生成过程一部分的选择规则",
        "en": "Selection rules as part of the data-generating process"
      },
      "bl": [
        [
          "p",
          {
            "zh": "对完全不可知的界作另一种取舍：把选择规则显式写进模型，换回点识别，代价是对“玩家究竟选了哪一种均衡”再加一条假设。它的可信度取决于这条规则是经济环境的真实特征，还是研究者硬加的统计方便。",
            "en": "The alternative to agnostic bounds is to make selection part of the model, regaining point identification at the price of an assumption about which equilibrium is played — credible only when the rule reflects the economics rather than statistical convenience."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**对称混合**：多个均衡时玩家在纯策略均衡间等概率随机化，每个均衡概率 $\\frac{1}{n_e}$；",
              "en": "**Symmetric mixing** randomizes with equal weight $\\frac{1}{n_e}$ across equilibria;"
            },
            {
              "zh": "**效率选择**：选使加总支付（联合利润）最大的均衡，有合作博弈理论支持，难在玩家的非合作性质；",
              "en": "**Efficient selection** picks the joint-profit-maximizing equilibrium, hard to justify non-cooperatively;"
            },
            {
              "zh": "**序贯进入**：一家先动、另一家回应，先动者独享单家均衡，引入须指定或估计的先动身份；",
              "en": "**Sequential entry** lets a first mover capture the solo equilibrium, introducing an asymmetry to pin down;"
            },
            {
              "zh": "若联合映射可识别，选择概率可与结构参数一起估计；这里不将此构造归于 Berry 的差异化产品需求论文。",
              "en": "A selection probability can be estimated alongside structural parameters if the joint mapping is identified; no such construction is attributed here to Berry's differentiated-product demand paper."
            }
          ]
        ],
        [
          "eq",
          "\\Pr(N=n\\mid X;\\theta)=\\int\\sum_{e\\in\\mathcal E(X,\\epsilon;\\theta)}\\lambda(e\\mid X,\\epsilon;\\theta)\\mathbf1\\{\\textstyle\\sum_i e_i=n\\}\\,dF_\\theta(\\epsilon\\mid X)",
          "Berry 随机选择：市场结构是同时进入的**内生结果**，某个含 $n$ 家进入者的均衡被选中",
          "Berry's correlated mixing: market structure is the endogenous outcome of simultaneous entry, weighted over equilibrium configurations."
        ],
        [
          "co",
          "why",
          {
            "zh": "须对完整的联合支付冲击及每个实现博弈的全部均衡选择权重积分。通常不能用各企业独立进入概率的乘积构造该似然。纯均衡间的公共随机选择不同于独立混合策略；顺序进入会改变博弈本身。Berry（1994）研究差异化产品需求，不是这个选择似然的来源。",
            "en": "Integrate the full joint payoff shock and selection weights over every equilibrium of that realized game. Independent firm-entry probabilities generally cannot be multiplied to obtain this likelihood. Public random selection among pure equilibria is different from independent mixed strategies; sequential entry changes the game. Berry (1994) concerns differentiated-product demand and is not the source for this selection likelihood."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "矩不等式估计",
        "en": "Moment inequalities estimation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "有效矩不等式给出每个相容参数都满足的必要限制，其可行集合可能只是外层集合：尖锐识别集之外的参数仍可能满足全部不等式。要证明尖锐性，还须存在同一个可行选择规则，联合重现全部观测结果概率。最优反应本身不证明这个逆命题。",
            "en": "Valid moment inequalities give necessary restrictions satisfied by every compatible parameter. Their feasible set can be an outer set: a parameter outside the sharp identified set may still satisfy them. Sharpness additionally requires one admissible selection rule to reproduce all observed outcome probabilities jointly. Best responses alone do not establish that converse."
          }
        ],
        [
          "eq",
          "\\mathrm{E}[a_{1m}\\mid X_m] \\le \\Pr(X_m'\\gamma-\\beta\\cdot 0+\\epsilon_{1m}\\ge0\\mid X_m),\\qquad \\mathrm{E}[a_{1m}\\mid X_m] \\ge \\Pr(X_m'\\gamma-\\beta\\cdot 1+\\epsilon_{1m}\\ge0\\mid X_m).",
          "上界取“对手绝不进入”的最优情形，下界取“对手必进入”的最坏情形——共同夹住进入概率",
          "The upper bound uses the best rival case (stays out), the lower the worst case (always in), bracketing the entry probability."
        ],
        [
          "eq",
          "\\mathrm{E}\\bigl[(\\pi_i(a_{im},a_{-im};X_m)-\\pi_i(a_i',a_{-im};X_m))\\cdot Z_m\\bigr]\\ge0.",
          "此处 $\\pi_i$ 必须包含决策时已知的私人支付冲击，且 $Z_m\\ge0$。替换为不含该冲击的可观测利润，还需有效的支付误差条件，不能只凭纳什最优反应推出。",
          "Here $\\pi_i$ includes private payoff shocks known at the decision and $Z_m\\ge0$. Replacing it with observable profits that omit those shocks requires valid payoff-error restrictions, beyond Nash best responses."
        ],
        [
          "ul",
          [
            {
              "zh": "每家企业考虑一个偏离、使用 $J$ 个非负工具时，$K$ 家企业给出 $KJ$ 条不等式；增加偏离会增加限制。包含私人冲击的实现支付具有选择稳健性。构造可观测矩还需要相应信息、支付误差限制与有支持的工具。",
              "en": "With one deviation per firm and $J$ nonnegative instruments, $K$ firms give $KJ$ inequalities; more deviations add restrictions. Selection robustness follows for realized payoffs including private shocks. Observable moment construction also needs the relevant information, payoff-error restrictions and supported instruments."
            },
            {
              "zh": "代价是**保守**：它们界出的集通常大于尖锐识别集，但可算且稳健。",
              "en": "The cost is conservatism: the induced set can exceed the sharp one — tractable and robust though."
            }
          ]
        ],
        [
          "co",
          "intuition",
          {
            "zh": "正确设定的似然在正则点识别及相应抽样条件下可以达到参数效率界。错误的选择规则可能导致伪真极限。有效不等式可以不指定选择规则而识别一个区域，但不能用这个目标与点估计标准误作普遍的效率排序。",
            "en": "A correctly specified likelihood can attain a parametric efficiency bound under regular point identification and the relevant sampling conditions. Misspecified selection can give a pseudo-true limit. Valid inequalities can avoid a specified selection rule while identifying a region; comparing that target with a point-estimate standard error is not a universal efficiency ranking."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "计算识别集与部分识别推断",
        "en": "Computing the identified set and inference under partial identification"
      },
      "bl": [
        [
          "p",
          {
            "zh": "得到矩不等式系统后，把它算出来并在其上做有效推断。最直接的是**网格搜索**：把参数空间离散成细网格，逐点检查所有不等式是否成立，$\\hat g_k(\\theta)\\le0$ 的点构成样本识别集。 $d$ 维、每维 $G$ 点共 $G^d$ 次求值，$d\\ge4$ 就不可行，故高维改用随机抽样或投影法。",
            "en": "A direct route is grid search: discretize the parameter space into a fine grid and keep the points whose sample inequalities are all satisfied. Cost grows as $G^d$, so projection or random (Monte Carlo) search is used in higher dimensions."
          }
        ],
        [
          "eq",
          "\\hat\\Theta_n=\\bigl\\{\\theta^{(j)}: \\hat g_k(\\theta^{(j)})\\le0\\text{ for all }k=1,\\dots,K\\bigr\\}.",
          "有限样本网格可行集合：通过所列样本不等式的点。它本身既不是总体识别集，也不是校准后的置信集合。",
          "A finite-sample grid feasibility set. Passing these sample inequalities alone establishes neither population compatibility nor calibrated confidence coverage."
        ],
        [
          "p",
          {
            "zh": "与标准置信椭圆不同，矩不等式出来的识别集形状可能**不规则**——非凸、不相连、沿一维被夹紧而沿另一维很长。识别集很大说明数据判别参数的能力弱：应去检查哪些不等式对全部候选都几乎松弛（不携带信息），再考虑加工具或改模型。",
            "en": "The set can be non-convex, disconnected, or elongated. A large set flags weak discriminating power — find inequalities that are slack everywhere and reconsider instruments or specification."
          }
        ],
        [
          "p",
          {
            "zh": "推断可以针对未知真参数的覆盖，也可以针对整个识别集合的同时覆盖，后者更强。检验反演与矩选择需要与所选目标匹配的统计量、临界值构造和条件；逐点临界值本身不证明整个集合的覆盖。",
            "en": "Inference can target coverage of the unknown true parameter or simultaneous coverage of the entire identified set. The latter is stronger. Test inversion and moment selection require a statistic, critical-value construction, and conditions matching the chosen target; pointwise critical values alone do not prove whole-set coverage."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "当数据信息强，识别集可能远小于先验支撑：对称企业与丰富市场特征下，竞争效应 $\\beta$ 的辨识区间可以不借助任何选择假设就窄到对并购政策有信息量。**部分识别不等于无信息。**",
            "en": "With informative data the set may be small relative to the prior. In symmetric entry games the competitive-effect interval can be tight enough to inform merger policy — partial identification need not mean uninformative."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（两种选择规则）** 沿用习题 20.2 中的完全信息支付形式，取 $\\alpha=1$、$\\beta=1.5$。规则 A 以 $\\frac{1}{2}$ 概率选择每个不对称均衡；规则 B 用观测到的 $Z_m$ 在二者间选择。维持 $Z_m$ 不进入支付，且给定 $X$ 的条件联合冲击法则在不同 $Z_m$ 下不变。比较进入数分布，以及同一观测记录下的识别集。仅观测到 $Z_m$ 是否建立这些限制？",
            "en": "**Exercise (two selection rules).** Reuse the complete-information payoff form in Exercise 17.2 with $\\alpha=1$, $\\beta=1.5$. Rule A selects each asymmetric equilibrium with probability $\\frac{1}{2}$; rule B uses observed $Z_m$ to choose between them. Maintain that $Z_m$ is excluded from payoffs and that the conditional joint shock law given $X$ is invariant across $Z_m$. Compare the distributions of the entry count and the identified sets for the same observed record. Does observability of $Z_m$ establish those restrictions?"
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "worked",
          "20.1"
        ],
        [
          "worked",
          "20.2"
        ],
        [
          "worked",
          "20.3"
        ],
        [
          "worked",
          "20.4"
        ],
        [
          "worked",
          "20.5"
        ],
        [
          "worked",
          "20.6"
        ],
        [
          "worked",
          "20.7"
        ],
        [
          "worked",
          "20.8"
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "文献注记",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "进入博弈中的识别问题由 Tamer (2003) 形式化：他引入不完全模型识别集的概念，并推导了二元进入博弈的尖锐界。促成这个问题的经验研究是 Bresnahan 与 Reiss (1991)，他们估计了美国小型市场中零售与服务业的进入门槛，并记录到每家企业的门槛人口随进入者数量稳定上升。",
            "en": "The identification problem in entry games is formalized in Tamer (2003), who introduces the concept of the identified set for incomplete models and derives the sharp bounds for a binary entry game. The empirical study that motivated the problem is Bresnahan and Reiss (1991), who estimate entry thresholds for retail and service industries in small U.S. markets and document that the per-firm threshold population rises consistently with the number of entrants."
          }
        ],
        [
          "p",
          {
            "zh": "Ciliberto 与 Tamer（2009）研究多企业航空进入模型及对选择稳健的概率限制。参数化选择规则给出一个分布，但点识别还需要单射性。将进入选择极大似然归于 Berry（1994）的旧表述不正确。",
            "en": "Ciliberto and Tamer (2009) study a multi-firm airline entry model with selection-robust probability restrictions. A parametric selection rule produces a distribution, but point identification additionally needs injectivity. The former attribution of an entry-selection MLE to Berry (1994) was incorrect."
          }
        ],
        [
          "p",
          {
            "zh": "矩不等式需要与博弈相配的信息、测量、误差及工具假设。推断须区分真参数覆盖与整个识别集的同时覆盖。仅使用自助法或逐点临界值不保证任何覆盖目标，必须满足所引方法的条件。",
            "en": "Moment inequalities require information, measurement, error and instrument assumptions appropriate to the game. Inference must distinguish coverage of the true parameter from simultaneous coverage of the whole identified set. Bootstrap or pointwise critical values alone do not guarantee either target; use the conditions of the cited procedure."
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
        "zh": "多重均衡从“讨厌的例外”变成需要正面处理的识别对象：要么给选择规则一个（多半无法检验的）参数模型换点识别；要么保持不可知，用矩不等式得到对选择稳健的**参数集合**。尖锐与否决定不确定性是否被高估。",
        "en": "Multiple equilibria go from anomaly to the identifying object: model selection to regain a point, or stay agnostic and characterize a set with inequalities that hold for every selection rule. Sharpness decides whether uncertainty is overstated."
      }
    ],
    [
      "co",
      "why",
      {
        "zh": "多重性要求区分均衡对应与所维持的选择规则。必要不等式可以给出外层集合，尖锐集合则须在同一个可行规则下联合重现全部观测结果概率。政策分析要说明选择如何改变，或报告反事实均衡对应允许的结果范围。",
        "en": "Multiplicity separates the equilibrium correspondence from a maintained selection rule. Necessary inequalities can give an outer set; a sharp set must jointly reproduce all observed outcome probabilities under one admissible rule. Policy analysis must specify how selection changes or report the range supported by the counterfactual correspondence."
      }
    ]
  ]
};
