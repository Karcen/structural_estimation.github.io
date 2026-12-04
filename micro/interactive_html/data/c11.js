/* data/c11.js — Part IV · Ch.11: Inside the nested fixed point:
   the Rust bus model. Defines window.SE_P['11'].
   Source: latex/chapters/ch11/main.tex */window.SE_P = window.SE_P || {};
window.SE_P["11"] = {
  "sub": {
    "zh": "档案里有**动作与里程**，却没有 Zurcher 感知的运营成本曲线、他为避免未来故障所赋予的价值、或一台翻新发动机的继续价值。高里程更换既可能来自“当期保养成本急剧上升”，也可能来自“当期成本不高、但未来路径不利”。月度序列留下了结构化模型可以使用的痕迹：转移记录里程在两个动作之后如何演化，更换决策在各状态上的分布记录了两种动作在哪里接近无差异。",
    "en": "The archive shows **actions and mileage**. It does not show the operating-cost curve Zurcher perceived, the value he placed on avoiding future failures, or the continuation value of a rebuilt engine. A high-mileage replacement could reflect sharply rising current maintenance cost, or a modest current cost combined with an unfavourable future path. The monthly sequence leaves traces a structural model can use: transitions record how mileage evolves after keep and replace, and the distribution of replacement decisions across states records where the two actions approach indifference."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "Rust (1987) 描述的维修档案跟踪了 Madison Metro 的 **162 辆**公交。对已在服役的车辆，记录始于 1974 年 12 月；对后来购置的车辆，始于购置日；档案止于 1985 年 5 月。每个月贡献一个里程读数，维修日记则记录进厂与更换的部件。维修主管 Harold Zurcher 面临的，正是这些条目背后的反复决策。",
        "en": "The maintenance archive described by Rust (1987) followed **162** buses at Madison Metro. For buses already in service the record begins in December 1974; for later purchases it begins on the purchase date. The archive ends in May 1985. Each month contributes an odometer reading, while a maintenance diary records shop visits and the components repaired or replaced. Harold Zurcher, the superintendent of maintenance, faced the recurring decision behind those entries."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "**三个样本不能被混为一谈**：162 辆档案是原始来源记录；Rust 的实证分析聚焦于车组 1–4 共 **104 辆**；而本仓库从课程数据文件构造出另一个对象——`data/ch14/processed/rust_bus_panel.csv`，含 **8,156** 个月度决策行、104 辆车、**60** 个更换月。它是观测到的、经过处理的**教学抽取**，不是完整的 162 辆档案，不得当作原始全样本引用。",
        "en": "**Three samples must not be merged in prose:** the 162-bus archive is the historical source record; Rust’s empirical analysis focuses on bus groups 1–4, which contain **104** buses; and the repository makes another object from the supplied course file, `data/ch14/processed/rust_bus_panel.csv`, containing **8,156** usable monthly decision rows for 104 buses and **60** recorded replacement months. It is an observed processed **teaching extract**, not the complete archive, and must not be cited as the full original sample."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "处理后的记录显示了什么",
        "en": "What the processed record shows"
      },
      "bl": [
        [
          "p",
          {
            "zh": "8,156 个决策中只有 **60** 个是更换，总体比例 $0.00736$。这个**稀有性**在任何估计器运行之前就已经很重要：大部分似然贡献倾向于“保留”，关于更换边际的直接信息只来自少数月份。里程状态分布图比较所有决策与更换月份各自归一化的密度；下表提供分箱更换比例及 Wilson 区间。",
            "en": "Only **60** of 8,156 decisions are replacements, an overall fraction of $0.00736$. That **rarity** matters before any estimator is run: most likelihood contributions favor keep, and direct information about the replacement margin comes from a small number of months. The state-distribution figure compares separately normalized densities for all decisions and replacement months; the table below reports binned replacement fractions and Wilson intervals."
          }
        ],
        [
          "table",
          {
            "head": [
              { "zh": "状态档", "en": "state bin" },
              { "zh": "决策数", "en": "decisions" },
              { "zh": "更换次数", "en": "replacements" },
              { "zh": "比例", "en": "fraction" },
              { "zh": "95% Wilson 区间", "en": "95% Wilson interval" }
            ],
            "align": ["left", "right", "right", "right", "right"],
            "capZh": "观测到的处理后教学抽取 —— 分箱更换记录",
            "capEn": "OBSERVED PROCESSED TEACHING EXTRACT — binned replacement record",
            "rows": [
              [{ "zh": "0–9", "en": "0 to 9" }, "2,196", "0", "0.0000", "[0.0000, 0.0017]"],
              [{ "zh": "10–19", "en": "10 to 19" }, "1,872", "0", "0.0000", "[0.0000, 0.0020]"],
              [{ "zh": "20–29", "en": "20 to 29" }, "1,428", "6", "0.0042", "[0.0019, 0.0091]"],
              [{ "zh": "30–39", "en": "30 to 39" }, "1,110", "13", "0.0117", "[0.0069, 0.0199]"],
              [{ "zh": "40–49", "en": "40 to 49" }, "871", "18", "0.0207", "[0.0131, 0.0324]"],
              [{ "zh": "50–59", "en": "50 to 59" }, "446", "16", "0.0359", "[0.0222, 0.0575]"],
              [{ "zh": "60–69", "en": "60 to 69" }, "206", "4", "0.0194", "[0.0076, 0.0489]"],
              [{ "zh": "70–79", "en": "70 to 79" }, "27", "3", "0.1111", "[0.0385, 0.2806]"]
            ]
          }
        ],
        [
          "ul",
          [
            {
              "zh": "比例从 50–59 档到 60–69 档**下降**，然后在最后一档上升——但最后两档分别只有 4 次和 3 次更换，可辩护的结论只能是：**高里程区间的支撑很稀疏**。",
              "en": "The fraction **falls** from the 50–59 bin to the 60–69 bin, then rises in the final bin — but with only four and three replacements in those bins, the defensible conclusion is **sparse high-mileage support**."
            },
            {
              "zh": "动态限制可以把信息在各状态间“汇集”，但精度最终仍然取决于实际观测到的更换事件数量。",
              "en": "Dynamic restrictions pool information across states, but precision still rests on the number of replacement events actually observed."
            }
          ]
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "所维护的更换模型",
        "en": "The maintained replacement model"
      },
      "bl": [
        [
          "p",
          {
            "zh": "观测状态 $X_t\\in\\{0,1,\\ldots,89\\}$ 索引自上次更换以来的离散化里程；$D_t=0$ 保留，$D_t=1$ 更换。仓库设定取确定性的流效用",
            "en": "The observed state is $X_t\\in\\{0,1,\\ldots,89\\}$, indexing discretized mileage since the last engine replacement; $D_t=0$ means keep and $D_t=1$ means replace. The repository specification uses deterministic flow utilities"
          }
        ],
        [
          "eq",
          "u_0(x;\\theta)=-0.001cx, \\qquad u_1(x;\\theta)=-RC, \\qquad \\theta=(RC,c)^{\\top}",
          "保留与更换的流效用：$RC$ 与 $c$ 都在冲击归一化固定的效用尺度上",
          "Keep and replace flow utilities: $RC$ and $c$ live on the utility scale fixed by the shock normalization"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**$RC$ 与 $c$ 不是未经变换的会计美元**。它们是在暂态冲击归一化所固定的效用尺度上度量的，所以不要把 $\\widehat{RC}=9.7557$ 读成字面的金额。",
            "en": "**$RC$ and $c$ are not untransformed accounting dollars.** They are measured on the utility scale fixed by the transitory-shock normalization, so $\\widehat{RC}=9.7557$ must not be read as a literal dollar figure."
          }
        ],
        [
          "p",
          {
            "zh": "里程增量从处理后的面板估得，所用频率为 $\\widehat\\pi=(0.348823,\\ 0.639407,\\ 0.011770,\\ 0.000000)$（对应离散增量 $0$ 到 $3$，本抽取中无剩余质量）。它们是**第一步估计**，不是已知的物理规律。保留时增量加在当前状态上并截断于状态 89；更换时状态先重置、再从网格底部加上新增量。",
            "en": "Mileage increments are estimated from the processed panel, with frequencies $\\widehat\\pi=(0.348823,\\ 0.639407,\\ 0.011770,\\ 0.000000)$ for discretized increments $0$ through $3$ (no remaining mass in this extract). They are **first-step estimates**, not known physical laws. Under keep an increment is added to the current state and capped at 89; under replace the state first resets and the new increment is added from the bottom of the grid."
          }
        ],
        [
          "p",
          {
            "zh": "每月开始时，经理观察里程与两个当期动作冲击，选择保留或更换，获得流支付，随后里程转移。给定里程与动作后，下一次增量独立于当期冲击和更早历史，并假设经理知道所维持的转移法则。模型固定 $\\beta=0.9999$，采用相互独立、中心化单位尺度 I 型极值冲击，得到下述关系。",
            "en": "At the start of the month the manager observes mileage and both current action shocks, chooses keep or replace, receives the flow payoff, and then mileage transitions. Conditional on mileage and the action, the next increment is independent of the current shocks and earlier history. The manager is assumed to know the maintained transition law. The model fixes $\\beta=0.9999$ and uses independent centered unit-scale Type-I extreme-value shocks, giving the relations below."
          }
        ],
        [
          "eq",
          "V_\\theta(x)=\\log\\left[\\exp\\{v_0(x;\\theta,V_\\theta)\\}+\\exp\\{v_1(x;\\theta,V_\\theta)\\}\\right], \\qquad v_d=u_d+\\beta(P_dV_\\theta)",
          "Bellman 不动点：选择专项价值置于 log-sum-exp 之中",
          "The Bellman fixed point: choice-specific values inside a log-sum-exp"
        ],
        [
          "eq",
          "p_0(x;\\theta)=\\frac{\\exp\\{v_0(x;\\theta,V_\\theta)\\}}{\\exp\\{v_0(x;\\theta,V_\\theta)\\}+\\exp\\{v_1(x;\\theta,V_\\theta)\\}}",
          "保留的条件选择概率；$p_1=1-p_0$",
          "The conditional probability of keep; $p_1=1-p_0$"
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "两个成本参数靠什么识别",
        "en": "What identifies the two cost parameters"
      },
      "bl": [
        [
          "p",
          {
            "zh": "观测到的转移记录与观测到的决策，做的是两件不同的事。条件独立加充分状态，使重建的增量分布可以在处理后面板的支撑上被估计；重置规则把这个分布变成动作专项的转移矩阵 $P_0$、$P_1$，告诉模型今天的动作如何改变明天的状态。但它们**本身并不识别** $RC$ 或 $c$。",
            "en": "The observed transition record and the observed decisions perform different jobs. Conditional independence plus a sufficient state let the reconstructed increment distribution be estimated on the support of the processed panel; the reset rule turns that distribution into action-specific transition matrices $P_0$ and $P_1$, which tell the model how today’s action changes tomorrow’s state. They do **not identify** $RC$ or $c$ by themselves."
          }
        ],
        [
          "eq",
          "\\log\\frac{p_0(x)}{p_1(x)}=u_0(x;\\theta)-u_1(x;\\theta)+\\beta\\{P_0(x,\\cdot)-P_1(x,\\cdot)\\}V_\\theta",
          "极值冲击下的对数几率：当期效用差 + 贴现后的转移差",
          "Log odds under extreme-value shocks: the current utility gap plus the discounted transition gap"
        ],
        [
          "p",
          {
            "zh": "更换行为在不同里程状态上的变异，可以把**固定的更换成本**与**随 $x$ 变化的保养成本斜率**分开。但这种分离同时用到了支付函数、转移法则、固定的贴现因子与冲击归一化——不是单靠哪一个。",
            "en": "Variation in replacement behavior across mileage states can separate a **fixed replacement cost** from a **maintenance slope that changes with $x$**. The separation uses the payoff functions, the transition law, the fixed discount factor, and the shock normalization together — not any one of them alone."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**命题（所维护模型的秩条件）**：设 $P_0,P_1,\\beta$ 已知，总体条件选择概率全部内点，且流效用是 $k$ 维向量 $\\theta$ 的仿射函数。对总体策略 $p$，把堆叠的模型价值差写作 $\\delta^p=b(p)+A(p)\\theta$。若 $A(p)$ 的列秩为 $k$，则 $\\theta$ 在该维护模型及其效用归一化之内，由总体 CCP 与转移法则**点识别**。证明：总体 CCP 识别堆叠对数几率、因而识别 $\\delta^p$；对固定策略，其价值对 $\\theta$ 仿射，因为策略评价求解的是一个转移矩阵不依赖于 $\\theta$ 的线性系统；满列秩至多给出一个解，正确设定提供该解。",
            "en": "**Proposition (a rank condition for the maintained model):** suppose $P_0$, $P_1$, and $\\beta$ are known, every population CCP is interior, and the flow utilities are affine in a $k$-vector $\\theta$. For the population policy $p$, write the stacked model value differences as $\\delta^p=b(p)+A(p)\\theta$. If $A(p)$ has column rank $k$, then $\\theta$ is point identified from population CCPs and transition laws within this maintained model and its utility normalizations. Proof: population CCPs identify the stacked log-odds and therefore $\\delta^p$; for a fixed policy its value is affine in $\\theta$ because policy evaluation solves a linear system whose transition matrix does not depend on $\\theta$; full column rank gives at most one solution, and correct specification supplies that solution."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "这个命题**不**识别冲击尺度，也**不**识别 $\\beta$。它同样**不**承诺在只有 60 次观测更换时能精确估计：如果 $A(p)$ 的两列在数据实际占据的状态上几乎共线，总体模型可以是识别的，而处理后的样本提供不了多少分离能力。**把“总体可识别”读成“本样本可估准”，是本章最常见的越界。**",
            "en": "The proposition does **not** identify the shock scale or $\\beta$. It also does **not** promise precise estimation with 60 observed replacements: if the two columns of $A(p)$ are nearly collinear over states the data actually occupy, the population model can be identified while the processed sample supplies little separation. **Reading “identified in the population” as “precisely estimable in this sample” is the most common overreach in this chapter.**"
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "选择似然",
        "en": "The choice likelihood"
      },
      "bl": [
        [
          "p",
          {
            "zh": "仓库先估转移频率，并在估计 $(RC,c)$ 时把它们**固定住**。条件于状态，平均选择对数似然为",
            "en": "The repository estimates the transition frequencies first and holds them fixed when estimating $(RC,c)$. Conditional on the states, the average choice log-likelihood is"
          }
        ],
        [
          "eq",
          "\\ell_N(\\theta)=\\frac{1}{N}\\sum_{i=1}^{M}\\sum_{t\\in\\mathcal T_i}\\left[(1-D_{it})\\log p_0(X_{it};\\theta)+D_{it}\\log p_1(X_{it};\\theta)\\right]",
          "$M=104$ 辆公交、$N=8{,}156$ 个可用决策",
          "With $M=104$ buses and $N=8{,}156$ usable decisions in the teaching extract"
        ],
        [
          "p",
          {
            "zh": "这是一个**两步部分极大似然**估计。完整似然还可以包含转移项与初始状态模型；部分似然把动态选择计算保持在视野里，但标准误必须因此承认**转移概率是被估出来的**。",
            "en": "This is a **two-step partial maximum likelihood** estimator. A full likelihood could include the transition terms and an initial-state model; the partial likelihood keeps the dynamic choice calculation visible, but standard errors must then recognize that the **transition probabilities were estimated**."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**条件似然也不会“洗掉”样本构造**。左/右删失、只取车组 1–4、以及把更换归到哪个月份，仍然都是观测过程的一部分。把一个已经筛过的样本当作“原始数据”放进似然，等于把一个未知的抽样机制默默塞进了模型。",
            "en": "**A conditional likelihood does not erase sample construction either.** Left and right censoring, the restriction to bus groups 1–4, and the month assigned to a replacement all remain parts of the observation process. Feeding an already-filtered sample into the likelihood as if it were raw data silently inserts an unknown sampling mechanism into the model."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "NFXP 与 MPEC：同一个限制的两种写法",
        "en": "NFXP and MPEC: two ways to write the same restriction"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**嵌套不动点（NFXP）**把 $\\theta$ 放在外层优化，对每一个候选值，内层程序求解 Bellman 方程、形成 CCP、返回似然：$\\widehat\\theta_{\\mathrm{NFXP}}=\\argmax_{\\theta\\in\\Theta}\\ \\ell_N(\\theta,V_\\theta)$，约束为 $V_\\theta=T_\\theta V_\\theta$。",
            "en": "**Nested fixed point (NFXP)** places $\\theta$ in an outer optimization; at every candidate value an inner routine solves the Bellman equation, forms the CCPs, and returns the likelihood: $\\widehat\\theta_{\\mathrm{NFXP}}=\\argmax_{\\theta\\in\\Theta}\\ \\ell_N(\\theta,V_\\theta)$ subject to $V_\\theta=T_\\theta V_\\theta$."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**内外两个停机条件回答的是不同问题**：Bellman 残差问的是价值向量是否满足经济递推；外层得分问的是似然是否对成本参数局部平稳。优化器的“成功”提示**单独证明不了其中任何一个**。",
            "en": "**The inner and outer stopping conditions answer different questions:** the Bellman residual asks whether the value vector satisfies the economic recursion, while the outer score asks whether the likelihood is locally stationary with respect to the cost parameters. An optimizer success message certifies **neither** condition on its own."
          }
        ],
        [
          "p",
          {
            "zh": "在 $\\beta=0.9999$ 下，第 10 章的残差界把 Bellman 残差**放大 10,000 倍**。因此仓库把逐次逼近与带保护的 Newton–Kantorovich 步结合，并**独立地**检查最终残差；温启动把上一候选解作为下一候选的初值。教材的 Bellman 残差收敛图（**BELLMAN RESIDUAL CONVERGENCE**）说明：因为 $\\beta=0.9999$，纯逐次逼近只展示前 $250$ 步——它的缓慢收敛本身就是需要展示的教学事实；混合方法先做稳健迭代，再切换到 Newton–Kantorovich。",
            "en": "At $\\beta=0.9999$ the residual bound from Chapter 10 **multiplies a Bellman residual by 10,000**. The repository therefore combines successive approximation with guarded Newton–Kantorovich steps and checks the final residual independently; warm starts use the preceding value solution as the next candidate’s initial vector. The book’s **BELLMAN RESIDUAL CONVERGENCE** figure shows convergence at the estimated parameters: because $\\beta=0.9999$, pure successive approximation is shown for only the first $250$ steps — its slow convergence is itself the pedagogical fact that needs to be shown, and the hybrid method begins with robust iteration before switching to Newton–Kantorovich."
          }
        ],
        [
          "p",
          {
            "zh": "价值函数是参数的隐函数。记 $F(V,\\theta):=V-T_\\theta V$，在可微的不动点处",
            "en": "The value function is an implicit function of the parameters. Let $F(V,\\theta):=V-T_\\theta V$; at a differentiable fixed point"
          }
        ],
        [
          "eq",
          "\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}=\\left[I-D_VT_\\theta(V_\\theta)\\right]^{-1}D_\\theta T_\\theta(V_\\theta)",
          "隐函数导数：实现用它来形成外层得分",
          "The implicit derivative: the implementation uses it to form the outer score"
        ],
        [
          "p",
          {
            "zh": "自动微分可以**核对**这个 Jacobian 的计算，但它**不检验**状态定义与识别限制。",
            "en": "Automatic differentiation can **check** the Jacobian calculation, but it does **not test** the state definition or the identifying restrictions."
          }
        ],
        [
          "p",
          {
            "zh": "**MPEC** 把价值向量当作优化变量，并将 Bellman 方程写成等式约束 $(\\widehat\\theta_{\\mathrm{MPEC}},\\widehat V)=\\argmax_{\\theta,V}\\ell_N(\\theta,V)$，约束为 $V-T_\\theta V=0$。它不再要求内层程序在每次目标函数求值之前完成一次不动点求解。**命题（两种表述的全局等价性）**：若对每个 $\\theta\\in\\Theta$，$T_\\theta$ 有唯一不动点，且 NFXP 与 MPEC 使用相同的参数空间与样本似然，则全局 NFXP 最大化点的集合等于全局 MPEC 解在 $\\theta$ 上投影的集合。",
            "en": "**MPEC** treats the value vector as an optimization variable and writes the Bellman equation as an equality constraint: $(\\widehat\\theta_{\\mathrm{MPEC}},\\widehat V)=\\argmax_{\\theta,V}\\ell_N(\\theta,V)$ subject to $V-T_\\theta V=0$. It no longer asks an inner routine to finish a fixed-point solve before every objective evaluation. **Proposition (global equivalence of the two formulations):** suppose $T_\\theta$ has a unique fixed point for every $\\theta\\in\\Theta$, and NFXP and MPEC use the same parameter space and sample likelihood. Then the set of global NFXP maximizers equals the projection onto $\\theta$ of the set of global MPEC solutions."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "等价性对“运行时”**什么也没说**。运行时长取决于导数、尺度、初值、线性代数与容差；算法对比必须把经济模型与精度要求固定住，否则比较的是别的东西（参见 Nocedal–Wright, 2006）。",
            "en": "The equivalence says **nothing** about runtime. Runtime depends on derivatives, scaling, starting values, linear algebra, and tolerances; algorithm comparisons must hold the economic model and accuracy requirements fixed, or they are comparing something else (see Nocedal–Wright, 2006)."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "NFXP 与 MPEC 是同一个限制的两种写法，也都停在某个容差上：内层不动点在残差降到 $\\tau$ 以下时停止，$\\tau$ 越松，报告出来的 (RC, $\\theta_c$) 离真正的 $\\theta^*$ 越远。本节的可复现数值检查点之所以要写下容差与梯度范数，就是为了让读者能区分「最优」与「停在某处」。",
            "en": "NFXP and MPEC are two spellings of one restriction, and both stop at a tolerance: the inner fixed point halts once its residual falls below $\\tau$, and a looser $\\tau$ leaves the reported (RC, $\\theta_c$) further from the true $\\theta^*$. That is why this section's reproducible numerical checkpoint records the tolerance and the gradient norm — so a reader can tell an optimum from a stopping place."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "一个可复现的数值检查点",
        "en": "A reproducible numerical checkpoint"
      },
      "bl": [
        [
          "p",
          {
            "zh": "使用 90 状态设定、$\\beta=0.9999$、前面声明的转移频率与处理后的教学抽取，当前实现返回下表。两列都是在单位极值冲击尺度下的成本指数估计。",
            "en": "Using the 90-state specification, $\\beta=0.9999$, the declared transition frequencies, and the processed teaching extract, the current implementation returns the checkpoint below. Both columns are cost-index estimates under the unit extreme-value shock scale."
          }
        ],
        [
          "table",
          {
            "head": [
              { "zh": "方法", "en": "method" },
              "RC",
              "$c$",
              "$-\\log L$",
              { "zh": "动态条件", "en": "dynamic condition" },
              { "zh": "残差", "en": "residual" }
            ],
            "align": ["left", "right", "right", "right", "left", "right"],
            "capZh": "观测到的处理后教学抽取 —— 部分最大似然检查点，8,156 个决策 / 104 辆车",
            "capEn": "OBSERVED PROCESSED TEACHING EXTRACT — partial maximum likelihood checkpoint, 8,156 decisions / 104 buses",
            "rows": [
              ["NFXP", "9.7557", "2.6276", "0.03681341", "Bellman", "8.80e-11"],
              ["MPEC", "9.7557", "2.6276", "0.03681341", { "zh": "约束", "en": "constraint" }, "2.27e-13"]
            ]
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "两个求解器“对上”是**代码路径的可复现性诊断**，在两者都达到同一解时与上面的等价性命题一致。但它**不是**支付设定与状态定义的证据——那些必须来自单独的实证检验。表格也**刻意省略了运行时长**，因为单机对比把算法、代码、求解器、导数与硬件差异混在了一起。",
            "en": "The agreement is a **reproducibility diagnostic for this code path**, and is consistent with the equivalence proposition when both solvers reach the same solution. It is **not** evidence for the payoff specification and state definition — those must come from separate empirical checks. The table also **deliberately omits runtime**, because a single-machine comparison confounds algorithm, code, solver, derivative, and hardware differences."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（复现）**：仅从 `data/ch14/raw/busdata1234.mat` 出发，复现 104 辆公交、8,156 个可用行、60 次更换以及转移频率；记录每一步变换。",
            "en": "**Exercise (replication).** Starting only from `data/ch14/raw/busdata1234.mat`, reproduce 104 buses, 8,156 usable rows, 60 replacements, and the transition frequencies; record every transformation."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "不确定性从车辆层面开始",
        "en": "Uncertainty begins at the bus level"
      },
      "bl": [
        [
          "p",
          {
            "zh": "同一辆车的月度观测**不是**相互独立的横截面抽样。记 $\\ell_i(\\theta)$ 为第 $i$ 辆车月度对数似然贡献之和，$s_i(\\theta)=\\frac{\\partial\\ell_i(\\theta)}{\\partial\\theta}$ 为其聚类得分。在 $M$ 辆车下，聚类三明治方差形为",
            "en": "Monthly observations within a bus are **not** independent cross-sectional draws. Let $\\ell_i(\\theta)$ denote bus $i$’s sum of monthly log-likelihood contributions and $s_i(\\theta)=\\frac{\\partial\\ell_i(\\theta)}{\\partial\\theta}$ its cluster score. With $M$ buses, a cluster sandwich variance has the form"
          }
        ],
        [
          "eq",
          "\\widehat{\\operatorname{Var}}(\\widehat\\theta)=\\frac{1}{M}\\widehat H^{-1}\\left\\{\\frac{1}{M}\\sum_{i=1}^{M}\\widehat s_i\\widehat s_i^{\\top}\\right\\}\\widehat H^{-1}",
          "$\\widehat H$ 为同一聚类归一化下的曲率矩阵",
          "With $\\widehat H$ the curvature matrix under the same cluster normalization"
        ],
        [
          "ul",
          [
            {
              "zh": "这个表达式还必须为第一步转移估计做修正，或与它**联合**表述。",
              "en": "This expression must be augmented, or jointly formulated, for the first-step transition estimates."
            },
            {
              "zh": "**车辆层面的 bootstrap** 是直接的替代方案：有放回地抽车辆，重建转移频率，重新估计支付参数，并在每一个抽样中重算政策目标。",
              "en": "A **bus-level bootstrap** gives a direct alternative: sample buses with replacement, rebuild the transition frequencies, reestimate the payoff parameters, and recompute the policy target in every draw."
            },
            {
              "zh": "**独立地重抽月度行会破坏车内的路径结构**——看似更“多”，实则把相依性当成了信息。",
              "en": "**Resampling monthly rows independently would break the within-bus path** — seemingly more draws, but it treats dependence as if it were information."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "当前的检查点表格里**没有标准误**。代码核对的是点估计、残差与一个导数恒等式。在完整的转移与支付估计流程被重抽样、或实现了分析性修正之前，该表**不是**一份完成的不确定性报告（参见 Newey–McFadden, 1994）。",
            "en": "The current checkpoint table contains **no standard errors**. The code verifies point estimates, residuals, and a derivative identity. Until the complete transition and payoff estimation pipeline is resampled, or an analytic correction is implemented, the table is **not** a finished uncertainty report (see Newey–McFadden, 1994)."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "改变更换成本",
        "en": "Changing replacement cost"
      },
      "bl": [
        [
          "p",
          {
            "zh": "拟合后的模型可以问：当**它自己的**更换成本指数改变时，自身的平稳行为如何变化。对每个情景，Bellman 方程被**重新求解**；新的 CCP 形成诱导转移矩阵",
            "en": "The fitted model can ask how its **own** stationary behavior changes when the replacement-cost index changes. For each scenario the Bellman equation is solved **again**; the new CCPs form the induced transition matrix"
          }
        ],
        [
          "eq",
          "P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1, \\qquad \\mu^{\\top}=\\mu^{\\top}P^{\\pi}",
          "平稳更换率 = $\\sum_x\\mu(x)p_1(x)$",
          "The stationary replacement rate is $\\sum_x\\mu(x)p_1(x)$"
        ],
        [
          "table",
          {
            "head": [
              { "zh": "情景", "en": "scenario" },
              "RC",
              { "zh": "更换率", "en": "replacement rate" },
              { "zh": "平均里程", "en": "mean mileage" }
            ],
            "align": ["left", "right", "right", "right"],
            "capZh": "观测到的处理后教学抽取，基于模型的反事实 —— 重新求解 90 状态模型",
            "capEn": "OBSERVED PROCESSED TEACHING EXTRACT, MODEL-BASED COUNTERFACTUAL — re-solving the 90-state model",
            "rows": [
              [{ "zh": "RC 降低 20%", "en": "RC lower by 20%" }, "7.8046", "0.01522", "123,940"],
              [{ "zh": "基准", "en": "baseline" }, "9.7557", "0.01235", "146,959"],
              [{ "zh": "RC 提高 20%", "en": "RC higher by 20%" }, "11.7069", "0.01059", "167,875"]
            ]
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**为什么平稳基准率与原始样本比例不一样？** 因为前者把**拟合出的策略**在模型的**不变状态分布**上做平均，而后者把**观测动作**在**已实现样本分布**上做平均。两个数字回答不同问题；把它们当成同一个量的两种估计，是常见的误读。",
            "en": "**Why does the stationary baseline rate differ from the raw sample fraction?** The former averages the **fitted policy** over the model’s **invariant state distribution**, while the latter averages **observed actions** over the **realized sample distribution**. The two numbers answer different questions; treating them as two estimates of the same quantity is a common misreading."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "该表把 $\\beta$、转移法则、冲击分布与保养成本函数都**固定住**，并**剔除了不确定性**。因此它只隔离了更换成本这一条机制；要做采购评估，还需要其余所有政策渠道。",
            "en": "The table holds $\\beta$, the transition law, the shock distribution, and the maintenance-cost function **fixed**, and **omits uncertainty**. It therefore isolates the replacement-cost mechanism alone; a procurement evaluation would require the remaining policy channels."
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "实证桥梁会在哪里断",
        "en": "Where the empirical bridge can break"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "**遗漏持续性状态**：里程可能遗漏发动机的持续性状况或线路分配。若这些变量同时影响当前更换与未来里程，**条件独立限制就失效**，而拟合出的保养斜率会吸收由遗漏异质性造出的状态依赖。",
              "en": "**Omitted persistent state:** mileage may omit persistent engine condition or route assignment. If those variables affect both current replacement and future mileage, the **conditional independence restriction fails**, and the fitted maintenance slope can absorb state dependence created by omitted heterogeneity."
            },
            {
              "zh": "**使用量本身可能是选择**：分到更短线路的车积累里程更慢，而线路分配可能反过来响应车况。只在当前里程条件化、把增量当作外生，会漏掉保养政策的一部分。",
              "en": "**Utilization can itself be a choice:** a bus assigned to a shorter route accumulates mileage more slowly, and route assignment may respond to condition. Treating increments as exogenous after conditioning only on the current mileage state would miss part of the maintenance policy."
            },
            {
              "zh": "**时间对齐**：把更换指示变量前后移动一个月，就会改变“哪个状态与决策配对”以及“随后的增量如何重建”。这一变换应当**对照原始维修编码做直接审计**，而不是默默接受。",
              "en": "**Time alignment:** moving a replacement indicator by one month changes which state is paired with the decision and how the following increment is reconstructed. That transformation deserves a **direct audit against the raw maintenance coding** rather than silent acceptance."
            },
            {
              "zh": "**稀有更换带来的函数形式杠杆**：高状态区间的区间很宽，那里拟合出的平滑政策可能**主要来自线性成本设定与转移模型**，而不是来自数据。",
              "en": "**Functional-form leverage from rare replacements:** the high-state bins have wide intervals, so a smooth fitted policy there may come **largely from the linear cost specification and the transition model**, not from the data."
            },
            {
              "zh": "**平稳反事实的前提**：它要求拟合出的马尔可夫链运行到“忘掉初值”为止。但在那之前，车队构成、技术、车间容量与发动机价格都可能已经变化。不变分布只在它们的**稳定性被维持**时才回答长期问题。",
              "en": "**The premise of a stationary counterfactual:** it asks the fitted Markov chain to run long enough to forget its initial distribution. Fleet composition, technology, workshop capacity, and engine prices can change before that limit is reached. The invariant distribution answers a long-run question only under their **maintained stability**."
            }
          ]
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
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
            "zh": "**11.1** 用三句话区分 162 辆的来源档案、论文实证聚焦的 104 辆车，以及仓库从课程数据文件构造的 8,156 行处理后教学抽取。",
            "en": "**11.1** Write three sentences that distinguish the 162-bus source archive, the 104-bus empirical focus in the paper, and the repository’s 8,156-row processed teaching extract."
          },
          [
            [
              "$162$ 是 Madison Metro 维修档案记录的原始车辆数；$104$ 是论文实证分析使用的车组 1–4 的车辆数；$8{,}156$ 是仓库从课程数据文件构造的处理后教学抽取中的可用月度决策行数（同一批 $104$ 辆车，含 $60$ 个更换月）。",
              "$162$ is the number of vehicles in the Madison Metro maintenance archive; $104$ is the number of buses in groups 1–4 used in the paper’s empirical analysis; $8{,}156$ is the number of usable monthly decision rows in the repository’s processed teaching extract built from the supplied course file (the same $104$ buses, including $60$ replacement months).",
              true,
              "三个数字对应三个不同对象：原始来源记录、论文的分析样本、以及仓库自己构造的处理后抽取。教材明确要求把这两个对象分开，否则会把一个可复现性检查点说成对原论文全样本的声明。引用时必须说明 $8{,}156$ 行来自处理后的教学抽取，而不是完整的 $162$ 辆档案。",
              "The three numbers describe three different objects: the historical source record, the paper’s analysis sample, and the repository’s own processed extract. The text insists on keeping these objects separate, because otherwise a reproducibility checkpoint becomes a claim about the source paper’s full sample. Any citation must say that the $8{,}156$ rows come from the processed teaching extract, not from the complete 162-bus archive."
            ],
            [
              "$8{,}156$ 是 $162$ 辆车在整个档案期内的月度观测总数。",
              "$8{,}156$ is the total number of monthly observations for all $162$ buses over the archive period.",
              false,
              "$8{,}156$ 是处理后抽取中 $104$ 辆车的可用决策行，不是 $162$ 辆原始档案的行数。把两者等同会直接把教学抽取冒充成完整档案。",
              "$8{,}156$ counts usable decision rows for the $104$ buses in the processed extract, not rows for the $162$ buses in the source archive. Equating them would pass the teaching extract off as the complete archive."
            ],
            [
              "$104$ 与 $162$ 是同一集合的两种计数，其差别来自是否剔除缺失值。",
              "$104$ and $162$ are two counts of the same set, differing only in whether missing values were dropped.",
              false,
              "$104$ 是车组 1–4 的样本，$162$ 是整个档案的车辆数；这不是同一集合的缺失值处理差异，而是两个不同的观测对象。",
              "$104$ is the bus-groups-1–4 sample and $162$ is the vehicle count of the whole archive; this is not a missing-value convention applied to one set but two different observational objects."
            ],
            [
              "$8{,}156$ 个月度决策中有 $104$ 个更换月。",
              "Of the $8{,}156$ monthly decisions, $104$ are replacement months.",
              false,
              "更换月是 $60$ 个，$104$ 是车辆数，$8{,}156$ 是决策行数。把三个数字的角色互换会使稀有性、聚类数与样本量全部错位。",
              "Replacement months number $60$, $104$ is the number of buses, and $8{,}156$ is the number of decision rows. Swapping these roles misplaces the rarity, the number of clusters, and the sample size all at once."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.2** 解释为什么 60 个更换月会造成弱有限样本信息，却**不能**证明总体不可识别。",
            "en": "**11.2** Explain why 60 replacement months can create weak finite-sample information without proving population nonidentification."
          },
          [
            [
              "识别是总体层面的性质：若堆叠价值差 $\\delta^p=b(p)+A(p)\\theta$ 中 $A(p)$ 满列秩，$\\theta$ 在该维护模型内被点识别。$60$ 次更换只说明抽样方差大、高里程区间支撑稀疏，使数据实际占据的状态上两列近似共线、估计不精确；不精确不等于不可识别。",
              "Identification is a population property: if the stacked value differences $\\delta^p=b(p)+A(p)\\theta$ have $A(p)$ of full column rank, then $\\theta$ is point identified within the maintained model. Sixty replacements merely mean large sampling variance and sparse high-mileage support, so the two columns are nearly collinear over states the data actually occupy and estimates are imprecise; imprecision is not nonidentification.",
              true,
              "教材把“总体可识别”与“本样本可估准”明确分开：识别命题只依赖总体 CCP、转移法则与 $A(p)$ 的列秩，不依赖事件数；而 $60$ 次更换限制的是分离能力与区间宽度。把样本内的近似共线当作总体列秩不足的证据，是常见的越界。",
              "The text separates “identified in the population” from “precisely estimable in this sample”: the identification proposition rests only on population CCPs, the transition laws, and the column rank of $A(p)$, not on the number of events, whereas sixty replacements limit separation and interval width. Reading in-sample near-collinearity as evidence of deficient population column rank is the standard overreach."
            ],
            [
              "$60$ 次更换说明 $A(p)$ 的两列共线，因此总体模型不可识别。",
              "Sixty replacements show that the two columns of $A(p)$ are collinear, so the population model is not identified.",
              false,
              "样本内的近似共线是关于已实现样本分布的经验观察，不是对总体列秩的证明。总体模型仍可能是点识别的，只是这份样本提供不了多少分离能力。",
              "In-sample near-collinearity is an empirical observation about the realized state distribution, not a proof about population column rank. The population model can still be point identified while this sample supplies little separation."
            ],
            [
              "$60$ 次更换使 NFXP 与 MPEC 不再等价。",
              "Sixty replacements make NFXP and MPEC inequivalent.",
              false,
              "等价性是代数性质，条件是 $T_\\theta$ 对每个 $\\theta$ 有唯一不动点且两者共用参数空间与似然；它与样本中发生了多少次更换无关。",
              "Equivalence is an algebraic property conditional on $T_\\theta$ having a unique fixed point for every $\\theta$ and both formulations sharing a parameter space and likelihood; it does not depend on how many replacements occurred in the sample."
            ],
            [
              "因为 $60<104$，样本不足以识别任何一个参数。",
              "Because $60<104$, the sample cannot identify any parameter.",
              false,
              "这种阈值式论证没有依据。识别命题不依赖更换次数与车辆数的比值，只依赖秩条件与支撑；而且“识别”与“有足够精度”是两个不同主张。",
              "This threshold argument has no basis. The identification proposition depends on the rank condition and support, not on the ratio of replacements to buses; and identification and sufficient precision are two distinct claims."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.3** 解释 $RC$ 与 $c$ 在保留与更换流效用方程中的含义。为什么它们不是直接的美元金额？",
            "en": "**11.3** Interpret $RC$ and $c$ in the keep and replace utility equations. Why are they not directly dollar amounts?"
          },
          [
            [
              "$RC$ 是更换的固定效用成本（$u_1=-RC$），$c$ 是保养成本随里程上升的斜率（$u_0(x)=-0.001cx$）。两者都度量在**暂态冲击归一化所固定的效用尺度**上，所以 $\\widehat{RC}=9.7557$ 不是 USD 9.7557：没有额外尺度信息，效用指数无法换算成货币。",
              "$RC$ is the fixed utility cost of replacement ($u_1=-RC$) and $c$ is the slope of maintenance cost in mileage ($u_0(x)=-0.001cx$). Both are measured on the **utility scale fixed by the transitory-shock normalization**, so $\\widehat{RC}=9.7557$ is not USD 9.7557: without additional scale information a utility index cannot be converted into currency.",
              true,
              "效用尺度的单位由“冲击尺度归一为 $1$”确定；离散选择数据只能识别效用与冲击尺度的比值，因此成本参数天然以效用指数出现。$x$ 是离散化里程状态，$0.001$ 是把状态刻度换算到千英里的约定，所以 $-0.001cx$ 是“每千英里保养成本为 $c$ 个指数单位”的写法。把它读成美元金额，需要一个模型没有提供的换算。",
              "Utility units are fixed by normalizing the shock scale to one; discrete-choice data identify utility only relative to the shock scale, so cost parameters naturally appear as utility indices. The state $x$ is discretized mileage and $0.001$ is the convention converting the state scale to thousands of miles, so $-0.001cx$ reads as “$c$ index units of maintenance cost per thousand miles.” Reading it as dollars requires a conversion the model does not provide."
            ],
            [
              "$RC$ 与 $c$ 就是美元金额，只是以千美元为单位。",
              "$RC$ and $c$ are dollar amounts, just measured in thousands of dollars.",
              false,
              "模型没有给出从效用指数到美元的换算，也没有汇率或价格数据。“千美元”这个单位是凭空加入的，它会让人误以为 $\\widehat{RC}=9.7557$ 意味着 9,755.7 美元。",
              "The model provides no conversion from utility indices to dollars, nor any price or exchange-rate data. “Thousands of dollars” is a unit imported from nowhere, and it invites reading $\\widehat{RC}=9.7557$ as USD 9,755.70."
            ],
            [
              "它们不是美元，因为转移概率是先一步估出来的。",
              "They are not dollars because the transition probabilities were estimated in a first step.",
              false,
              "两步估计影响的是标准误与推断，不是 $RC$、$c$ 的度量单位。单位来自冲击归一化，与转移频率的估计顺序无关。",
              "Two-step estimation affects standard errors and inference, not the units in which $RC$ and $c$ are measured. Units come from the shock normalization, independently of the order in which transition frequencies are estimated."
            ],
            [
              "$RC$ 是更换成本，$c$ 是贴现率，因此都不是美元。",
              "$RC$ is the replacement cost and $c$ is the discount rate, so neither is a dollar amount.",
              false,
              "贴现因子是固定的 $\\beta=0.9999$，不是 $c$；$c$ 是保养成本的里程斜率。把 $c$ 当成贴现率会让整个支付函数与识别讨论错位。",
              "The discount factor is the fixed $\\beta=0.9999$, not $c$; $c$ is the mileage slope of maintenance cost. Calling $c$ a discount rate displaces both the payoff function and the identification discussion."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.4** 给出一个例子，说明即使里程转移的经验频率被估得很精确，条件独立限制仍然可能失效。",
            "en": "**11.4** Give one example in which mileage transitions fail the conditional independence restriction even though their empirical frequencies are estimated precisely."
          },
          [
            [
              "若线路分配与未观测的发动机状况相关（例如状况差的车间歇地改跑短途线路），则给定 $(X_t,D_t)$ 后，里程增量的分布仍依赖那个未观测状况，条件独立限制失效。频率 $\\widehat\\pi=(0.348823,0.639407,0.011770,0.000000)$ 仍可被非常精确地估计，因为它们只是描述性计数。",
              "If route assignment correlates with unobserved engine condition — say a bus in poor condition is intermittently moved to a short route — then conditional on $(X_t,D_t)$ the increment distribution still depends on that unobserved condition, and the conditional-independence restriction fails. The frequencies $\\widehat\\pi=(0.348823,0.639407,0.011770,0.000000)$ can still be estimated very precisely, because they are only descriptive counts.",
              true,
              "条件独立限制说的是“给定状态与动作之后，转移与未来支付不再依赖其他变量”。频率估计的精度只回答“这个分布估得准不准”，不回答“它是否独立于被遗漏的持续状态”。两者是不同的主张：精确的经验频率完全可以由一个有偏的模型生成。",
              "The restriction says that, conditional on the state and the action, transitions and future payoffs no longer depend on other variables. Precision answers whether the distribution was estimated accurately; it does not answer whether that distribution is independent of an omitted persistent state. These are different claims: precise empirical frequencies can be generated by a misspecified model."
            ],
            [
              "因为样本只有 $104$ 辆车，条件独立必然不成立。",
              "Because the sample has only $104$ buses, conditional independence must fail.",
              false,
              "样本大小与条件独立是否成立无关；小样本影响估计精度，不影响假设的真假。用样本规模论证假设失效是类型错误。",
              "Sample size is unrelated to whether conditional independence holds; a small sample affects precision, not the truth of an assumption. Arguing that an assumption fails from the sample size is a category error."
            ],
            [
              "因为 $\\beta=0.9999$ 被固定而不是被估计，条件独立失效。",
              "Because $\\beta=0.9999$ is fixed rather than estimated, conditional independence fails.",
              false,
              "贴现因子是校准值，它不进入条件独立限制；后者约束的是给定 $(X_t,D_t)$ 后状态与支付的分布。把两者联系起来会掩盖真正的遗漏变量问题。",
              "The discount factor is a calibrated value and does not enter the conditional-independence restriction; the latter constrains the distribution of states and payoffs given $(X_t,D_t)$. Linking the two obscures the real omitted-variable problem."
            ],
            [
              "因为里程状态是有界的（$0$ 到 $89$），有界性使条件独立自动成立。",
              "Because the mileage state is bounded ($0$ through $89$), boundedness makes conditional independence hold automatically.",
              false,
              "状态空间有界只保证转移矩阵有限、便于计算；它既不产生条件独立，也不排除遗漏变量。",
              "A bounded state space only ensures that transition matrices are finite and computable; it neither produces conditional independence nor rules out omitted variables."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.5** 解释为什么 NFXP 与 MPEC 的估计相同是关于**实现**的证据，而不是里程状态充分的证据。",
            "en": "**11.5** Explain why matching NFXP and MPEC estimates are evidence about implementation but not evidence that mileage is a sufficient state."
          },
          [
            [
              "两者相同是“同一个 Bellman 约束、同一个似然、同一个参数空间”下的代数后果（等价性命题），因此它诊断的是两条代码路径在同一数值点相遇；状态充分性是关于**遗漏变量**的经验主张，只能由额外的结果变量、设定检验或工具来支持或反驳。",
              "Their agreement is an algebraic consequence of sharing the same Bellman constraint, the same likelihood, and the same parameter space (the equivalence proposition), so it diagnoses two code paths meeting at one numerical point; state sufficiency is an empirical claim about **omitted variables** and can be supported or rejected only by additional outcome variables, specification checks, or instruments.",
              true,
              "等价性命题对每个 $\\theta$ 使用 $T_\\theta$ 的唯一不动点，说明两个问题的全局解集在 $\\theta$ 上相同。这个证明完全不涉及 $X_t$ 是否充分，所以数值一致不可能提供关于状态定义的信息；它最多说明实现没有走偏。",
              "The equivalence proposition uses the unique fixed point of $T_\\theta$ for each $\\theta$ to show that the two global solution sets agree after projecting on $\\theta$. That proof never mentions whether $X_t$ is sufficient, so numerical agreement cannot inform the state definition; at most it shows the implementation is not off course."
            ],
            [
              "两者相同说明两条路径都用了 $90$ 个状态，因此状态定义被验证。",
              "Their agreement shows both paths used $90$ states, so the state definition is validated.",
              false,
              "状态数是设定的输入，不是被检验的结论。两个求解器使用同一个设定当然会得到同一个设定下的解；这是同义反复，不是验证。",
              "The number of states is an input to the specification, not a conclusion under test. Two solvers using the same specification will naturally produce solutions under that specification; this is a tautology, not validation."
            ],
            [
              "两者相同说明似然函数在参数上是单峰的。",
              "Their agreement shows the likelihood is unimodal in the parameters.",
              false,
              "等价性只涉及解集，不排除多个局部极值。两个求解器从相近初值出发落到同一局部最优，与似然存在其他峰并不矛盾。",
              "Equivalence concerns solution sets and does not rule out multiple local maxima. Two solvers starting from nearby values landing on the same local optimum is perfectly consistent with other peaks in the likelihood."
            ],
            [
              "两者相同说明冲击尺度被正确地固定在 $1$。",
              "Their agreement shows the shock scale was correctly fixed at one.",
              false,
              "尺度归一化是两个求解器共同使用的假设。它们一致无法为这个共同假设提供证据，正如两个人用同一把尺子量同一段长度不会验证这把尺子。",
              "The scale normalization is an assumption both solvers share. Their agreement cannot support that shared assumption, just as two people measuring the same length with the same ruler does not validate the ruler."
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
            "zh": "**11.6** 从 I 型极值冲击设定推导动态 logit 保留概率 $p_0$。",
            "en": "**11.6** Derive the dynamic logit probability $p_0$ from the Type-I extreme-value shock specification."
          },
          [
            [
              "令 $v_d=u_d+\\beta P_dV_\\theta$。保留被选择当且仅当 $v_0+\\varepsilon_0\\geq v_1+\\varepsilon_1$，即 $\\varepsilon_0-\\varepsilon_1\\geq v_1-v_0$。两个独立 I 型极值之差服从 logistic 分布，其 CDF 为 $\\Lambda(z)=\\frac{1}{1+e^{-z}}$，故 $p_0=\\Lambda(v_0-v_1)=\\frac{\\exp\\{v_0\\}}{\\exp\\{v_0\\}+\\exp\\{v_1\\}}$，且 $p_1=1-p_0$。",
              "Let $v_d=u_d+\\beta P_dV_\\theta$. Keep is chosen exactly when $v_0+\\varepsilon_0\\geq v_1+\\varepsilon_1$, that is $\\varepsilon_0-\\varepsilon_1\\geq v_1-v_0$. The difference of two independent extreme-value variates is logistic with CDF $\\Lambda(z)=\\frac{1}{1+e^{-z}}$, so $p_0=\\Lambda(v_0-v_1)=\\frac{\\exp\\{v_0\\}}{\\exp\\{v_0\\}+\\exp\\{v_1\\}}$ and $p_1=1-p_0$.",
              true,
              "推导有两个要点：(i) 冲击在每期独立、跨动作独立且与下一期状态创新条件独立，所以可以对 $\\varepsilon$ 直接积分求选择概率；(ii) 极值差的 logistic CDF 把概率写成 softmax，同时给出 $\\log(\\frac{p_0}{p_1})=v_0-v_1$ 的对数几率关系。教材进一步把 $v_0-v_1=u_0-u_1+\\beta\\{P_0-P_1\\}V_\\theta$ 拆成“当期效用差 + 贴现后的转移差”。",
              "Two ingredients matter: (i) the shocks are independent over time, across actions, and of the next-state innovation, so the choice probability can be obtained by integrating over $\\varepsilon$ directly; and (ii) the logistic CDF of the difference of extreme-value variates writes the probability as a softmax and yields the log-odds relation $\\log(\\frac{p_0}{p_1})=v_0-v_1$. The text then decomposes $v_0-v_1$ into $u_0-u_1+\\beta\\{P_0-P_1\\}V_\\theta$, a current utility gap plus a discounted transition gap."
            ],
            [
              "因为 $\\varepsilon$ 是正态的，$p_0$ 由 probit 公式给出。",
              "Because $\\varepsilon$ is normal, $p_0$ is given by the probit formula.",
              false,
              "本章设定的是 I 型极值（Gumbel）冲击，不是正态；正态冲击给出 probit 概率，需要数值积分，没有这个 softmax 闭式解。",
              "This chapter assumes Type-I extreme-value (Gumbel) shocks, not normal ones; normal shocks give probit probabilities requiring numerical integration and no such softmax closed form."
            ],
            [
              "$p_0=\\exp\\{v_0-v_1\\}$，因为概率等于价值差的指数。",
              "$p_0=\\exp\\{v_0-v_1\\}$ because the probability equals the exponential of the value difference.",
              false,
              "缺少归一化分母。$\\exp\\{v_0-v_1\\}$ 可以大于 $1$，不是概率；正确形式必须除以 $\\exp\\{v_0\\}+\\exp\\{v_1\\}$。",
              "The normalization denominator is missing. $\\exp\\{v_0-v_1\\}$ can exceed one and is not a probability; the correct form must divide by $\\exp\\{v_0\\}+\\exp\\{v_1\\}$."
            ],
            [
              "$p_0=\\frac{1}{1+\\exp\\{v_0-v_1\\}}$。",
              "$p_0=\\frac{1}{1+\\exp\\{v_0-v_1\\}}$.",
              false,
              "指数里的符号反了。正确形式是 $\\frac{1}{1+\\exp\\{v_1-v_0\\}}=\\Lambda(v_0-v_1)$；写成 $v_0-v_1$ 会把选择概率反向，使支付更高的动作更不可能被选。",
              "The sign inside the exponential is reversed. The correct form is $\\frac{1}{1+\\exp\\{v_1-v_0\\}}=\\Lambda(v_0-v_1)$; writing $v_0-v_1$ inverts the choice probability and makes the higher-payoff action less likely."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.7** 说明固定的更换成本与里程斜率如何进入 $A(p)$ 的两列。描述一种使两列难以分离的状态分布。",
            "en": "**11.7** Show how a fixed replacement cost and a mileage slope enter the two columns of $A(p)$. Describe a state distribution that makes the columns difficult to separate."
          },
          [
            [
              "把流效用写成 $\\theta=(RC,c)^{\\top}$ 后，$u_0-u_1=RC-0.001cx$：$RC$ 以近似常数列进入 $A(p)$，$c$ 以 $-0.001x$ 的线性列加上贴现转移项进入，两者都经过 $\\beta(P_0-P_1)(I-\\beta P^p)^{-1}$ 的贴现放大。若状态分布集中在很窄的里程区间、且更换事件稀疏地集中在少数状态，则 $-0.001x$ 近似常数，$c$ 列与 $RC$ 列近似共线，分离能力很弱。",
              "Writing flow utilities with $\\theta=(RC,c)^{\\top}$ gives $u_0-u_1=RC-0.001cx$: $RC$ enters $A(p)$ as a near-constant column and $c$ enters through the linear column $-0.001x$ plus discounted transition terms, both amplified through $\\beta(P_0-P_1)(I-\\beta P^p)^{-1}$. If the state distribution is concentrated on a narrow mileage range and replacements cluster in a few states, then $-0.001x$ is nearly constant, the $c$ column and the $RC$ column are nearly collinear, and separation is weak.",
              true,
              "$A(p)$ 的两列来自“当期效用差”与“贴现后的转移差”对 $\\theta$ 的导数：$RC$ 主要产生截距型变异，$c$ 主要产生随 $x$ 的斜率型变异。分离要求数据在 $x$ 上有足够展开，使斜率列不能被常数列吸收。高里程区间支撑稀疏正是这种困难的来源：$70$–$79$ 档只有 $27$ 个决策、$3$ 次更换，那里几乎不提供把斜率与截距分开的杠杆。",
              "The two columns of $A(p)$ are derivatives of the current utility gap and the discounted transition gap with respect to $\\theta$: $RC$ mainly produces intercept-type variation and $c$ mainly produces slope-type variation in $x$. Separation requires enough spread in $x$ that the slope column cannot be absorbed by the constant column. Sparse high-mileage support is exactly the source of the difficulty: the 70–79 bin has only $27$ decisions and $3$ replacements and provides almost no leverage for separating slope from intercept."
            ],
            [
              "$RC$ 进入第一列、$c$ 进入第二列，两列天然正交，因此分离总是成立。",
              "$RC$ enters the first column and $c$ the second, and the columns are naturally orthogonal, so separation always holds.",
              false,
              "两列不是正交的设计矩阵列：它们都含有贴现转移项，而且斜率列依赖数据占据的状态。是否分离取决于秩条件与样本分布，不能由参数命名预设。",
              "The columns are not orthogonal design columns: both contain discounted transition terms, and the slope column depends on which states the data occupy. Separation depends on the rank condition and the sample distribution, not on how the parameters are named."
            ],
            [
              "两列难以分离是因为 $\\beta=0.9999$ 太大，与状态分布无关。",
              "The columns are hard to separate because $\\beta=0.9999$ is large, independently of the state distribution.",
              false,
              "$\\beta$ 通过贴现放大影响列的形状，但共线性最终取决于状态分布的展开程度。把原因全归于 $\\beta$ 会漏掉“数据占据哪些状态”这一层，而后者才是样本层面能否分离的决定因素。",
              "$\\beta$ affects the shape of the columns through discounted amplification, but collinearity ultimately depends on how spread out the state distribution is. Blaming $\\beta$ alone omits the question of which states the data occupy, which is what determines sample-level separation."
            ],
            [
              "只要更换事件总数足够多（例如超过 $100$），两列就一定可分。",
              "As long as the total number of replacement events is large enough (say above $100$), the two columns must be separable.",
              false,
              "事件总数不解决状态分布集中造成的共线性；分离需要的是 $x$ 上的变异，而不是单纯的计数。把“样本量”当成“秩条件”是识别讨论里的常见混淆。",
              "A larger event count does not fix collinearity caused by a concentrated state distribution; separation needs variation in $x$, not mere counts. Confusing sample size with the rank condition is a standard mix-up in identification discussions."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.8** 从 $V_\\theta-T_\\theta V_\\theta=0$ 推导隐函数导数。",
            "en": "**11.8** Derive the implicit derivative from $V_\\theta-T_\\theta V_\\theta=0$."
          },
          [
            [
              "记 $F(V,\\theta)=V-T_\\theta V$。在不动点处对 $\\theta^{\\top}$ 求全微分得 $[I-D_VT_\\theta(V_\\theta)]\\,\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}+D_\\theta T_\\theta(V_\\theta)=0$，因此 $\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}=[I-D_VT_\\theta(V_\\theta)]^{-1}D_\\theta T_\\theta(V_\\theta)$。",
              "Let $F(V,\\theta)=V-T_\\theta V$. Totally differentiating at the fixed point with respect to $\\theta^{\\top}$ gives $[I-D_VT_\\theta(V_\\theta)]\\,\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}+D_\\theta T_\\theta(V_\\theta)=0$, hence $\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}=[I-D_VT_\\theta(V_\\theta)]^{-1}D_\\theta T_\\theta(V_\\theta)$.",
              true,
              "逆存在是因为 $D_VT_\\theta$ 的 sup 范数不超过 $\\beta<1$，故 $I-D_VT_\\theta$ 可逆（Neumann 级数收敛）。实现用这个导数形成外层得分；自动微分可以**核对** Jacobian 的计算，但它**不检验**状态定义与识别限制。把“导数算对了”当成“模型设定对了”是这一节要防的错误。",
              "The inverse exists because $D_VT_\\theta$ has sup norm at most $\\beta<1$, so $I-D_VT_\\theta$ is invertible (its Neumann series converges). The implementation uses this derivative to form the outer score; automatic differentiation can **check** the Jacobian computation, but it does **not test** the state definition or the identifying restrictions. Mistaking “the derivative is right” for “the specification is right” is the error this section guards against."
            ],
            [
              "$\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}=D_\\theta T_\\theta(V_\\theta)[I-D_VT_\\theta(V_\\theta)]^{-1}$，两个因子的顺序无关紧要。",
              "$\\frac{\\partial V_\\theta}{\\partial\\theta^{\\top}}=D_\\theta T_\\theta(V_\\theta)[I-D_VT_\\theta(V_\\theta)]^{-1}$, and the order of the two factors does not matter.",
              false,
              "矩阵乘法不可交换，两个因子一般连维度都不匹配（$D_\\theta T_\\theta$ 是“价值 $\\times$ 参数”，逆算子是“价值 $\\times$ 价值”）。顺序反了就不再是隐函数定理给出的对象。",
              "Matrix multiplication does not commute, and the two factors generally do not even have matching dimensions ($D_\\theta T_\\theta$ is value-by-parameter, the inverse is value-by-value). Reversing the order yields something other than the object the implicit function theorem delivers."
            ],
            [
              "因为 $F(V,\\theta)=0$ 对一切 $\\theta$ 成立，所以 $\\frac{\\partial V_\\theta}{\\partial\\theta}=0$。",
              "Because $F(V,\\theta)=0$ holds for every $\\theta$, we have $\\frac{\\partial V_\\theta}{\\partial\\theta}=0$.",
              false,
              "条件对每个 $\\theta$ 都成立，但 $V_\\theta$ 自身随 $\\theta$ 变化。“等式恒成立”正是可以对隐函数求导的理由，而不是导数为零的理由；对两边求导会得到两个非零项相互抵消。",
              "The condition holds for each $\\theta$, but $V_\\theta$ itself varies with $\\theta$. The identity holding for all $\\theta$ is precisely why the implicit function can be differentiated — not a reason for a zero derivative; differentiating both sides produces two nonzero terms that cancel."
            ],
            [
              "$I-D_VT_\\theta$ 只有在 $\\beta=0$ 时才可逆。",
              "$I-D_VT_\\theta$ is invertible only when $\\beta=0$.",
              false,
              "可逆性来自 $D_VT_\\theta$ 的范数不超过 $\\beta<1$，因此只要 $\\beta<1$ 就成立；$\\beta=0$ 只是无需贴现的退化情形，此时逆算子就是单位矩阵。",
              "Invertibility follows from the norm of $D_VT_\\theta$ being at most $\\beta<1$, so it holds whenever $\\beta<1$; $\\beta=0$ is merely the degenerate no-discounting case in which the inverse is the identity."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.9** 证明 NFXP 与 MPEC 的全局等价性命题，然后列出两个**不**与它矛盾的数值失败。",
            "en": "**11.9** Prove the global equivalence proposition for NFXP and MPEC. Then list two numerical failures that do not contradict it."
          },
          [
            [
              "证明：对每个 $\\theta\\in\\Theta$，$T_\\theta$ 有唯一不动点 $V_\\theta$，故每个 MPEC 可行点必为 $(\\theta,V_\\theta)$，可行集就是图 $\\{(\\theta,V_\\theta)\\}$；在该图上两目标相同，所以全局最大值集合在 $\\theta$ 上的投影相同。不矛盾的数值失败例如：求解器停在**局部**极大值；以及**容差**造成的近似不可行（NFXP 的 Bellman 残差 $8.80\\times10^{-11}$、MPEC 的约束残差 $2.27\\times10^{-13}$）。",
              "Proof: for every $\\theta\\in\\Theta$, $T_\\theta$ has a unique fixed point $V_\\theta$, so every MPEC-feasible point must be $(\\theta,V_\\theta)$ and the feasible set is the graph $\\{(\\theta,V_\\theta)\\}$; the two objectives agree on that graph, so the global maximizer sets have the same projection on $\\theta$. Numerical failures that do not contradict it include: a solver stopping at a **local** maximum; and approximate infeasibility from **tolerances** (the NFXP Bellman residual $8.80\\times10^{-11}$ and the MPEC constraint residual $2.27\\times10^{-13}$).",
              true,
              "命题的条件是“对每个 $\\theta$ 有唯一不动点”与“同一参数空间与样本似然”，它只约束全局解集，对收敛路径、初值、尺度与运行时长不作任何承诺。这正是教材所说“等价性对运行时什么也没说”的含义；把局部最优或浮点容差当成反例，是混淆了全局解集与算法行为。",
              "The proposition assumes a unique fixed point for every $\\theta$ plus a shared parameter space and likelihood; it constrains only the global solution set and promises nothing about convergence paths, starting values, scaling, or runtime. This is exactly the text’s point that the equivalence says nothing about runtime; treating a local optimum or floating-point tolerance as a counterexample confuses the global solution set with algorithm behavior."
            ],
            [
              "不矛盾的数值失败是“两个求解器给出了不同的全局最优值”，因为等价性只保证局部最优相同。",
              "A numerical failure that does not contradict it is “the two solvers return different global optima,” since equivalence only guarantees matching local optima.",
              false,
              "颠倒了：等价性是关于**全局**解的。若两者返回不同的全局最优值，则命题的前提（唯一不动点、同一似然与参数空间）被违反，而不是命题与之相容。",
              "This is inverted: equivalence is about **global** solutions. If the two returned different global optima, a premise of the proposition (unique fixed point, shared likelihood and parameter space) would be violated rather than the proposition tolerating it."
            ],
            [
              "不矛盾的数值失败是“MPEC 的约束残差为 $2.27\\times10^{-13}$，说明约束不成立”。",
              "A numerical failure that does not contradict it is “the MPEC constraint residual of $2.27\\times10^{-13}$ means the constraint fails.”",
              false,
              "残差是有限精度下的近似值，命题不要求等式约束在浮点意义下精确为零。要用残差评估实现质量，而不是用它否定等价性；把它读成“约束不成立”是把数值容差误当成逻辑命题。",
              "A residual is an approximate quantity under finite precision, and the proposition does not require the equality constraint to vanish exactly in floating point. Residuals assess implementation quality; they do not refute equivalence. Reading one as “the constraint fails” mistakes a numerical tolerance for a logical proposition."
            ],
            [
              "只要 $T_\\theta$ 有多于一个不动点，等价性仍然成立，因此多解不影响结论。",
              "Even if $T_\\theta$ has more than one fixed point the equivalence still holds, so multiple solutions do not affect the conclusion.",
              false,
              "唯一不动点是命题的显式条件。若存在多个不动点，MPEC 的可行集不再等于 $\\{(\\theta,V_\\theta)\\}$，NFXP 的内层求解也不再产生单一价值向量，等价性论证从第一步就断裂。",
              "A unique fixed point is an explicit assumption. With several fixed points, the MPEC feasible set is no longer $\\{(\\theta,V_\\theta)\\}$, the NFXP inner solve no longer produces a single value vector, and the equivalence argument breaks at its first step."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.10** 从车辆层面的得分出发推导聚类三明治方差，并说明第一步转移估计如何改变计算。",
            "en": "**11.10** Starting from bus-level scores, derive the cluster sandwich form. State how first-step transition estimation changes the calculation."
          },
          [
            [
              "月度行在车内相关、跨车独立，故 $\\operatorname{Var}(\\sum_i s_i)=\\sum_i\\mathbb E[s_is_i^{\\top}]$。以 $M$ 辆车为聚类，$\\widehat{\\operatorname{Var}}(\\widehat\\theta)=M^{-1}\\widehat H^{-1}\\{M^{-1}\\sum_i\\widehat s_i\\widehat s_i^{\\top}\\}\\widehat H^{-1}$，其中 $\\widehat H$ 是同一聚类归一化下的曲率矩阵。$\\widehat\\pi$ 是先一步估出来的，得分中必须包含它的影响（联合三明治或解析修正），否则标准误会低估不确定性。",
              "Monthly rows are correlated within a bus and independent across buses, so $\\operatorname{Var}(\\sum_i s_i)=\\sum_i\\mathbb E[s_is_i^{\\top}]$. With $M$ buses as clusters, $\\widehat{\\operatorname{Var}}(\\widehat\\theta)=M^{-1}\\widehat H^{-1}\\{M^{-1}\\sum_i\\widehat s_i\\widehat s_i^{\\top}\\}\\widehat H^{-1}$ with $\\widehat H$ the curvature matrix under the same cluster normalization. Because $\\widehat\\pi$ was estimated in a first step, the scores must incorporate its influence (through a joint sandwich or an analytic correction), or standard errors will understate uncertainty.",
              true,
              "三明治的中间项用**车辆层面**的得分外积，正是为了保留车内的序列相关；$\\widehat H^{-1}$ 来自曲率。教材指出该式必须为第一步转移估计做修正或联合表述，并给出车辆层面 bootstrap 作为直接替代：有放回抽车、重建转移频率、重估支付参数、并在每个抽样中重算政策目标。",
              "The middle term of the sandwich uses **bus-level** score outer products precisely to preserve within-bus serial correlation, while $\\widehat H^{-1}$ comes from the curvature. The text requires the expression to be augmented or jointly formulated for the first-step transition estimates, and offers a bus-level bootstrap as a direct alternative: sample buses with replacement, rebuild transition frequencies, reestimate the payoff parameters, and recompute the policy target in every draw."
            ],
            [
              "直接把 $8{,}156$ 个月度行当作独立观测计算三明治即可。",
              "It is enough to compute the sandwich treating the $8{,}156$ monthly rows as independent observations.",
              false,
              "车内月度观测不是相互独立的横截面抽样；按行聚类会把相依性当成额外信息，从而系统性低估方差。车辆数 $M=104$ 才是聚类数。",
              "Monthly observations within a bus are not independent cross-sectional draws; clustering at the row level treats dependence as extra information and systematically understates the variance. The number of clusters is the number of buses, $M=104$."
            ],
            [
              "聚类数应取 $8{,}156$，因为聚类数等于观测数。",
              "The number of clusters should be $8{,}156$, since clusters equal observations.",
              false,
              "聚类单位是车辆而不是月度行；聚类数取错会改变方差的量级，也会让有限聚类修正失去意义。",
              "The cluster unit is the bus, not the monthly row; using the wrong cluster count changes the magnitude of the variance and makes finite-cluster corrections meaningless."
            ],
            [
              "第一步的转移频率是固定的已知量，因此不需要任何修正。",
              "The first-step transition frequencies are fixed and known, so no correction is needed.",
              false,
              "仓库是先**估计**转移频率再在第二步固定使用，被固定的量带有抽样误差。忽略这一步会低估总不确定性，这正是 Newey–McFadden 多步估计框架处理的问题。",
              "The repository first **estimates** the transition frequencies and then holds them fixed in the second step, so the held-fixed object carries sampling error. Ignoring that step understates total uncertainty, which is exactly what the Newey–McFadden multi-step framework addresses."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.11** 在诱导转移方程下推导平稳更换率。",
            "en": "**11.11** Derive the stationary replacement rate under the induced-transition equation."
          },
          [
            [
              "由 $P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1$ 解 $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$、$\\sum_x\\mu(x)=1$，则任一期更换概率为 $\\sum_x\\mu(x)p_1(x)=\\mu^{\\top}p_1$，即平稳更换率；拟合模型的基准值为 $0.01235$。",
              "Solving $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$ with $\\sum_x\\mu(x)=1$, where $P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1$, the replacement probability in any period is $\\sum_x\\mu(x)p_1(x)=\\mu^{\\top}p_1$, the stationary replacement rate; the fitted baseline is $0.01235$.",
              true,
              "推导把“策略”与“转移”相乘：$p_1(x)$ 是状态内的选择概率，$\\mu$ 是长期状态分布。把观测动作在已实现样本分布上平均得到的是 $\\frac{60}{8{,}156}=0.00736$，两者回答不同问题，不能当作同一量的两种估计。",
              "The derivation multiplies the policy by the transition: $p_1(x)$ is the within-state choice probability and $\\mu$ is the long-run state distribution. Averaging observed actions over the realized sample distribution gives $\\frac{60}{8{,}156}=0.00736$; the two answer different questions and are not two estimates of one quantity."
            ],
            [
              "平稳更换率等于样本更换比例 $\\frac{60}{8{,}156}=0.00736$，因为两者都是更换频率。",
              "The stationary replacement rate equals the sample fraction $\\frac{60}{8{,}156}=0.00736$, since both are replacement frequencies.",
              false,
              "一个用模型不变分布加权拟合策略，另一个用已实现样本分布加权观测动作；权重不同，含义不同。把两者等同就抹掉了“模型平稳对象 vs 样本描述”的区别。",
              "One averages the fitted policy over the model’s invariant distribution and the other averages observed actions over the realized sample distribution; the weights and meanings differ. Equating them erases the distinction between a model stationary object and a sample description."
            ],
            [
              "平稳率等于 $\\max_x p_1(x)$，因为长期中车辆都会到达最可能更换的状态。",
              "The stationary rate equals $\\max_x p_1(x)$, because in the long run buses reach the state where replacement is most likely.",
              false,
              "长期率是加权平均；不变分布在最高里程处的质量很薄，取最大值会系统性高估。把“车辆最终都会到达”当成“车辆都停在那里”是误解了平稳分布。",
              "The long-run rate is a weighted average; the invariant distribution puts little mass at the highest mileage, so taking the maximum systematically overstates it. Reading “buses eventually reach” as “buses all stay there” misreads a stationary distribution."
            ],
            [
              "要得到 $\\mu$ 必须先对 $\\theta$ 做一次外层优化。",
              "Obtaining $\\mu$ requires an outer optimization over $\\theta$ first.",
              false,
              "给定 $\\theta$（从而给定政策与 $P^{\\pi}$），$\\mu$ 由线性系统直接解出；外层优化只在估计参数时需要。混淆“求解平稳分布”与“估计参数”会把计算流程完全搞反。",
              "Given $\\theta$ (hence the policy and $P^{\\pi}$), $\\mu$ follows directly from a linear system; the outer optimization is needed only to estimate the parameters. Confusing “solve for the stationary distribution” with “estimate parameters” reverses the computational pipeline."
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
            "zh": "**11.12** 仅从 `data/ch14/raw/busdata1234.mat` 出发，复现 $104$ 辆车、$8{,}156$ 个可用行、$60$ 次更换与转移频率；记录每一步变换。",
            "en": "**11.12** Starting only from `data/ch14/raw/busdata1234.mat`, reproduce $104$ buses, $8{,}156$ usable rows, $60$ replacements, and the transition frequencies. Record every transformation."
          },
          [
            [
              "从原始 `.mat` 读入，先取车组 1–4 得到 $104$ 辆车；再按可用月度决策规则（删失与字段完整性）筛出 $8{,}156$ 个对齐后的决策行；统计更换指示变量之和得到 $60$ 个更换月；对保留下的里程增量按 $0$ 至 $3$ 分箱得到 $\\widehat\\pi=(0.348823,0.639407,0.011770,0.000000)$。选样、删失、月份对齐与增量定义都要写进变换记录。",
              "Read the raw `.mat`, restrict to bus groups 1–4 to obtain $104$ buses, apply the usable-monthly-decision rules (censoring and field completeness) to obtain $8{,}156$ aligned decision rows, sum the replacement indicator to obtain $60$ replacement months, and bin the keep-side mileage increments into $0$ through $3$ to obtain $\\widehat\\pi=(0.348823,0.639407,0.011770,0.000000)$. Sample selection, censoring, month alignment, and the increment definition all belong in the transformation record.",
              true,
              "教材要求记录每一步变换，因为 $8{,}156$ 与 $60$ 依赖于这些选择；不记录就无法审计复现出的数字。转移频率是**第一步估计**，之后在估计 $(RC,c)$ 时被固定，因此它既是数据对象也是模型输入。",
              "The text requires every transformation to be recorded because $8{,}156$ and $60$ depend on those choices; without the record the reproduced numbers cannot be audited. The transition frequencies are a **first-step estimate** that is subsequently held fixed when $(RC,c)$ is estimated, so they are both a data object and a model input."
            ],
            [
              "直接从 `.mat` 读入 $8{,}156$ 行即可，因为原始文件已经是月度决策面板。",
              "It is enough to read $8{,}156$ rows straight from the `.mat`, since the raw file is already a monthly decision panel.",
              false,
              "原始 `.mat` 是档案格式，$104$ 与 $8{,}156$ 是经过选样与对齐后的结果。把读入当成结论会跳过所有关键变换，也就无法复现 $60$ 与 $\\widehat\\pi$。",
              "The raw `.mat` is an archive format, and $104$ and $8{,}156$ are the outcome of selection and alignment. Treating the read as the conclusion skips every key transformation and leaves $60$ and $\\widehat\\pi$ unreproducible."
            ],
            [
              "转移频率可以直接从更换事件的间隔分布读出，不必定义里程增量。",
              "The transition frequencies can be read off the distribution of replacement intervals without defining mileage increments.",
              false,
              "本章的 $\\widehat\\pi$ 是离散化**里程增量** $0$ 至 $3$ 的频率，不是更换间隔。改用时间为单位会同时改变 $P_0$、$P_1$ 与整个 Bellman 方程。",
              "Here $\\widehat\\pi$ is the frequency of discretized **mileage increments** $0$ through $3$, not of replacement intervals. Switching to a time unit would change $P_0$, $P_1$, and the whole Bellman equation."
            ],
            [
              "$60$ 是更换月在可用行中的比例，应写成 $\\frac{60}{104}$。",
              "$60$ is the share of replacement months among usable rows and should be written $\\frac{60}{104}$.",
              false,
              "$60$ 是更换月的**计数**，比例是 $\\frac{60}{8{,}156}=0.00736$，分母不是车辆数。把计数写成比例会同时错置稀有性与样本量。",
              "$60$ is a **count** of replacement months; the fraction is $\\frac{60}{8{,}156}=0.00736$, whose denominator is not the number of buses. Writing a count as a fraction misplaces both the rarity and the sample size."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.13** 复现分箱记录图与表，并核对区间计算使用的是所声明的 Wilson 公式与分箱分母。",
            "en": "**11.13** Reproduce the extract figure and the binned record table. Verify that the interval calculation uses the declared Wilson formula and bin denominators."
          },
          [
            [
              "分箱为 $0$–$9$、$10$–$19$、…、$70$–$79$，决策数为 $2{,}196$、$1{,}872$、$1{,}428$、$1{,}110$、$871$、$446$、$206$、$27$（合计 $8{,}156$），更换数为 $0,0,6,13,18,16,4,3$（合计 $60$），比例与 $95\\%$ Wilson 区间如表所示；Wilson 区间必须用**该分箱自己的分母**与 $z=1.96$，而不是总样本量。",
              "The bins are $0$–$9$, $10$–$19$, …, $70$–$79$ with decisions $2{,}196$, $1{,}872$, $1{,}428$, $1{,}110$, $871$, $446$, $206$, $27$ (summing to $8{,}156$) and replacements $0,0,6,13,18,16,4,3$ (summing to $60$), with the fractions and $95\\%$ Wilson intervals as tabulated; the Wilson interval must use **that bin’s own denominator** and $z=1.96$, not the total sample size.",
              true,
              "分箱分母之和恰好等于 $8{,}156$，更换数之和等于 $60$，因此表与数据基准一致。最后两档只有 $4$ 次与 $3$ 次更换，区间很宽（$[0.0076,0.0489]$ 与 $[0.0385,0.2806]$），说明高里程区间的支撑稀疏——这正是用 Wilson 区间而不是点比例报告的原因。",
              "The bin denominators sum exactly to $8{,}156$ and the replacements sum to $60$, so the table is consistent with the data benchmark. The last two bins have only $4$ and $3$ replacements, giving wide intervals ($[0.0076,0.0489]$ and $[0.0385,0.2806]$), which is the sparse high-mileage support — precisely why Wilson intervals rather than point fractions are reported."
            ],
            [
              "Wilson 区间应使用总样本量 $8{,}156$ 作为分母，以便各分箱可比。",
              "The Wilson interval should use the total sample size $8{,}156$ as the denominator so that bins are comparable.",
              false,
              "用总分母会人为缩小区间宽度，掩盖高里程档次的稀疏性。Wilson 区间的定义就是用该单元格自己的 $n$；更换分母等于把表的含义换成另一个量。",
              "Using the total denominator artificially narrows the intervals and hides the sparsity of the high-mileage bins. The Wilson interval is defined with the cell’s own $n$; changing the denominator changes what the table reports."
            ],
            [
              "因为 $70$–$79$ 档的比例最高（$0.1111$），可以据此断言高里程时更换概率最高。",
              "Because the $70$–$79$ bin has the highest fraction ($0.1111$), one can conclude that the replacement probability is highest at high mileage.",
              false,
              "该档只有 $27$ 个决策与 $3$ 次更换，Wilson 区间为 $[0.0385,0.2806]$，宽度不允许这类断言。最稳妥的结论只能是高里程区间的支撑很稀疏。",
              "That bin has only $27$ decisions and $3$ replacements, with a Wilson interval of $[0.0385,0.2806]$ whose width cannot support such a claim. The defensible conclusion is simply that high-mileage support is sparse."
            ],
            [
              "比例从 $50$–$59$ 档到 $60$–$69$ 档下降，说明更换概率随里程非单调，可以作为模型的反驳证据。",
              "The fraction falls from the $50$–$59$ bin to the $60$–$69$ bin, showing replacement probability is nonmonotone in mileage and thus refuting the model.",
              false,
              "两档分别只有 $16$ 与 $4$ 次更换，抽样波动足以解释这个下降。把稀疏分箱中的点比例波动当作模型反驳，是无视区间宽度的推断。",
              "Those bins contain only $16$ and $4$ replacements, and sampling variation easily accounts for the decline. Treating point-fraction movement in sparse bins as a refutation ignores interval width."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.14** 运行 `tests/python/test_ch14_rust.py`，把每条断言对应到数据、转移、Bellman、似然、MPEC 或导数主张。",
            "en": "**11.14** Run `tests/python/test_ch14_rust.py`. Map each assertion to a data, transition, Bellman, likelihood, MPEC, or derivative claim."
          },
          [
            [
              "`test_data_benchmark` 对应**数据**（$8{,}156$ 行、$104$ 辆车、决策均值 $0.0073565473$、转移频率 $0.34882295,0.63940657,0.01177048,0$）；`test_transition_rows_sum_to_one` 对应**转移**行随机；`test_bellman_solution_and_residual_bound` 对应 **Bellman** 残差与残差界（$r<2\\times10^{-10}$、$\\frac{r}{1-\\beta}<2\\times10^{-6}$）；`test_nfxp_real_data_regression` 对应**似然**（$\\widehat\\theta=[9.75561,2.62759]$、$-\\ell_N=0.03681341$、梯度范数 $<3\\times10^{-5}$）；`test_mpec_equivalence_numerically` 对应 **MPEC**（$\\theta$ 差 $<3\\times10^{-4}$、约束 sup 范数 $<10^{-8}$）；`test_jax_implicit_derivative_matches_analytic` 对应**隐函数导数**（最大绝对差 $<10^{-7}$）。",
              "`test_data_benchmark` maps to the **data** claim ($8{,}156$ rows, $104$ buses, decision mean $0.0073565473$, transition frequencies $0.34882295,0.63940657,0.01177048,0$); `test_transition_rows_sum_to_one` to **transition** row stochasticity; `test_bellman_solution_and_residual_bound` to the **Bellman** residual and residual bound ($r<2\\times10^{-10}$, $\\frac{r}{1-\\beta}<2\\times10^{-6}$); `test_nfxp_real_data_regression` to the **likelihood** ($\\widehat\\theta=[9.75561,2.62759]$, $-\\ell_N=0.03681341$, gradient norm $<3\\times10^{-5}$); `test_mpec_equivalence_numerically` to **MPEC** (parameter difference $<3\\times10^{-4}$, constraint sup norm $<10^{-8}$); and `test_jax_implicit_derivative_matches_analytic` to the **implicit derivative** (maximum absolute difference $<10^{-7}$).",
              true,
              "断言与本章对象一一对应：数据基准固定处理后的抽取，行随机性固定 $P_0$ 与 $P_1$，残差界把 Bellman 容差翻译成价值误差，NFXP 回归固定似然检查点，MPEC 断言检验两种表述的数值一致，JAX 检查核对解析 Jacobian。注意 `pytest.importorskip` 使导数检查在缺少 JAX 时被**跳过**，而跳过不等于通过。",
              "The assertions line up with the chapter’s objects one for one: the data benchmark pins the processed extract, row stochasticity pins $P_0$ and $P_1$, the residual bound translates the Bellman tolerance into value error, the NFXP regression pins the likelihood checkpoint, the MPEC assertion checks numerical agreement of the two formulations, and the JAX check verifies the analytic Jacobian. Note that `pytest.importorskip` makes the derivative check **skip** when JAX is absent, and a skip is not a pass."
            ],
            [
              "这些断言检验的是里程作为状态是否充分。",
              "These assertions test whether mileage is a sufficient state.",
              false,
              "测试在既有状态定义下检验数值对象：样本基准、行随机性、残差、似然检查点与约束残差。状态充分性是经验主张，测试不涉及遗漏变量。",
              "The tests check numerical objects under the given state definition: the sample benchmark, row stochasticity, residuals, the likelihood checkpoint, and the constraint residual. State sufficiency is an empirical claim the tests do not address."
            ],
            [
              "`test_bellman_solution_and_residual_bound` 检验的是外层得分是否为零。",
              "`test_bellman_solution_and_residual_bound` checks whether the outer score is zero.",
              false,
              "它检查的是 Bellman 残差与残差界，属于**内层**求解条件；外层得分由 NFXP 回归中的梯度范数断言覆盖（$<3\\times10^{-5}$）。把内外两个条件混为一谈正是本章警告的错误。",
              "It checks the Bellman residual and the residual bound, which are **inner**-solve conditions; the outer score is covered by the gradient-norm assertion in the NFXP regression ($<3\\times10^{-5}$). Conflating the inner and outer conditions is exactly the error this chapter warns about."
            ],
            [
              "`test_mpec_equivalence_numerically` 证明 MPEC 一定比 NFXP 快。",
              "`test_mpec_equivalence_numerically` proves MPEC is necessarily faster than NFXP.",
              false,
              "该断言只比较参数与似然值并检查约束残差，完全不涉及运行时长。等价性对运行时长什么也没说，而单机对比会把算法、代码、求解器、导数与硬件差异混在一起。",
              "That assertion compares parameters and likelihood values and checks the constraint residual; it says nothing about runtime. The equivalence says nothing about runtime, and a single-machine comparison confounds algorithm, code, solver, derivative, and hardware differences."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.15** 在 Bellman 容差 $10^{-6},10^{-8},10^{-10},10^{-12}$ 下重新估计 NFXP，同时报告最终得分与残差，以及参数估计。",
            "en": "**11.15** Reestimate NFXP at Bellman tolerances $10^{-6},10^{-8},10^{-10},10^{-12}$. Report the final score and residual as well as the parameter estimates."
          },
          [
            [
              "随容差收紧，Bellman 残差下降而参数估计可能移动：在 $\\beta=0.9999$ 下残差界把残差放大 $10{,}000$ 倍，因此残差 $10^{-6}$ 允许约 $10^{-2}$ 的 sup 范数价值误差，足以改变 CCP 与估计值。报告必须同时给出 $-\\ell_N$、梯度（外层得分）与 Bellman 残差（内层条件），并与基准检查点比较：$\\widehat{RC}=9.7557$、$\\widehat c=2.6276$、$-\\ell_N=0.03681341$、残差 $8.80\\times10^{-11}$。",
              "As the tolerance tightens the Bellman residual falls while estimates may move: at $\\beta=0.9999$ the residual bound amplifies a residual by $10{,}000$, so a residual of $10^{-6}$ permits roughly $10^{-2}$ of sup-norm value error, enough to move CCPs and estimates. The report must give $-\\ell_N$, the gradient (outer score), and the Bellman residual (inner condition) together, and compare them with the baseline checkpoint: $\\widehat{RC}=9.7557$, $\\widehat c=2.6276$, $-\\ell_N=0.03681341$, residual $8.80\\times10^{-11}$.",
              true,
              "内外两个停机条件回答不同问题：残差问价值向量是否满足经济递推，得分问似然是否对成本参数局部平稳；优化器的“成功”提示**单独证明不了其中任何一个**。因此容差敏感性报告的是一张表（容差、估计值、目标值、残差），而不是一个“收敛”布尔值。",
              "The inner and outer stopping conditions answer different questions: the residual asks whether the value vector satisfies the economic recursion, and the score asks whether the likelihood is locally stationary in the cost parameters; an optimizer’s success message certifies **neither** on its own. A tolerance-sensitivity report is therefore a table (tolerance, estimates, objective, residual), not a single convergence flag."
            ],
            [
              "只要把容差收紧到 $10^{-12}$，参数估计就不会再变化，因此无需报告残差。",
              "Once the tolerance is tightened to $10^{-12}$ the estimates stop moving, so the residual need not be reported.",
              false,
              "“估计值是否稳定”是要检验的经验问题，不能预设；而且残差是内层条件，与参数是否稳定是两件不同的事，必须同时报告。只报参数会让内层求解是否可靠无从判断。",
              "Whether the estimates stabilize is an empirical question to be examined, not assumed; and the residual is an inner condition distinct from parameter stability, so both must be reported. Reporting only parameters leaves the reliability of the inner solve unassessable."
            ],
            [
              "容差只影响运行时间，不影响估计值。",
              "The tolerance affects only runtime, not the estimates.",
              false,
              "当 $\\beta$ 接近 $1$ 时，停机容差通过残差界直接影响价值精度，进而影响 CCP 与估计。把容差当成纯粹的性能参数，会漏掉它在 $\\beta=0.9999$ 下被放大 $10{,}000$ 倍这一事实。",
              "When $\\beta$ is near one, the stopping tolerance affects value accuracy through the residual bound and hence the CCPs and estimates. Treating the tolerance as a purely performance-related parameter misses the fact that at $\\beta=0.9999$ it is amplified by a factor of $10{,}000$."
            ],
            [
              "得分范数小于 $10^{-5}$ 就证明 Bellman 方程被精确求解。",
              "A score norm below $10^{-5}$ proves the Bellman equation was solved accurately.",
              false,
              "外层得分刻画似然的局部平稳，与价值向量是否满足 Bellman 递推无关。两个条件需要用各自的诊断分别检查：残差检查内层，梯度检查外层。",
              "The outer score characterizes local stationarity of the likelihood and is unrelated to whether the value vector satisfies the Bellman recursion. The two conditions require their own diagnostics: the residual for the inner solve and the gradient for the outer one."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.16** 从若干可行与不可行的价值向量出发启动 MPEC，比较目标值与约束残差，但不要把运行时长变成一般的算法排名。",
            "en": "**11.16** Start MPEC from several feasible and infeasible value vectors. Compare objective values and constraint residuals without turning elapsed time into a general algorithm ranking."
          },
          [
            [
              "可行初值满足 $V-T_\\theta V\\approx0$，不可行初值必须先被拉回可行集；由等价性命题，两者收敛后的全局解集在 $\\theta$ 上相同，因此目标值应在容差内一致，而约束残差与迭代次数会不同。运行时长的比较把算法、代码、求解器、导数与硬件差异混在一起，不能据此给出一般排名。",
              "Feasible starting vectors satisfy $V-T_\\theta V\\approx0$, while infeasible ones must first be pulled back to the feasible set; by the equivalence proposition the converged global solution sets agree after projecting on $\\theta$, so objective values should match within tolerance while constraint residuals and iteration counts differ. Runtime comparisons confound algorithm, code, solver, derivative, and hardware differences and cannot support a general ranking.",
              true,
              "MPEC 把价值向量当作优化变量并写成等式约束，初值只影响求解路径，不改变问题的解集（在 $T_\\theta$ 有唯一不动点的条件下）。因此表格应报告目标值、约束残差与求解状态，并把运行时长标注为环境相关；这才与“等价性对运行时什么也没说”一致。",
              "MPEC treats the value vector as an optimization variable under an equality constraint, so starting values affect only the solution path, not the solution set (given a unique fixed point of $T_\\theta$). The table should therefore report objective values, constraint residuals, and solver status, and label runtime as environment-dependent — consistent with the equivalence saying nothing about runtime."
            ],
            [
              "不可行的初值会收敛到一个不同的解，因此两类初值的解不可比较。",
              "Infeasible starting values converge to a different solution, so the two kinds of starting point are not comparable.",
              false,
              "在 $T_\\theta$ 有唯一不动点的条件下，可行集就是图 $\\{(\\theta,V_\\theta)\\}$，任何收敛到最优的解都必须落到同一个 $\\theta$ 上；初值影响路径而非极限。",
              "Given a unique fixed point of $T_\\theta$, the feasible set is the graph $\\{(\\theta,V_\\theta)\\}$, so any solution that converges to an optimum must land on the same $\\theta$; starting values affect the path, not the limit."
            ],
            [
              "只要 MPEC 比 NFXP 快，就说明 MPEC 是更好的算法。",
              "If MPEC is faster than NFXP, MPEC is the better algorithm.",
              false,
              "单机计时混合了实现与环境差异；教材要求把经济模型与精度要求固定住再谈比较，并且**不能**把运行时长当作一般算法排名。快慢是环境相关的观察，不是算法优劣的结论。",
              "Single-machine timing mixes implementation and environment differences; the text requires holding the economic model and accuracy requirements fixed and explicitly refuses to turn runtime into a general algorithm ranking. Speed is an environment-dependent observation, not a verdict on algorithms."
            ],
            [
              "约束残差越小，目标值一定越高。",
              "A smaller constraint residual must mean a higher objective value.",
              false,
              "残差度量可行性，目标值度量拟合；两者是不同维度，不能从残差大小推出目标值大小。一个点可以几乎可行却拟合很差，反之亦然。",
              "The residual measures feasibility and the objective measures fit; these are different dimensions, and residual size does not determine objective level. A point can be nearly feasible yet fit poorly, and vice versa."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.17** 复现反事实表，验证 $\\mu^{\\top}P^{\\pi}=\\mu^{\\top}$，并在每个情景中重算 Bellman 方程。",
            "en": "**11.17** Reproduce the counterfactual table. Verify $\\mu^{\\top}P^{\\pi}=\\mu^{\\top}$ and recompute the Bellman equation in every scenario."
          },
          [
            [
              "三个情景的更换成本指数为 $7.8046$（比基准低 $20\\%$）、$9.7557$（基准）、$11.7069$（比基准高 $20\\%$），对应平稳更换率 $0.01522$、$0.01235$、$0.01059$ 与平均里程 $123{,}940$、$146{,}959$、$167{,}875$。每个情景都要重解 Bellman 方程、重建 CCP、形成 $P^{\\pi}$、解出 $\\mu$，并核对 $\\mu^{\\top}P^{\\pi}=\\mu^{\\top}$ 与 $V=T_\\theta V$。",
              "The three scenarios use replacement-cost indices $7.8046$ (20% below baseline), $9.7557$ (baseline), and $11.7069$ (20% above baseline), giving stationary replacement rates $0.01522$, $0.01235$, $0.01059$ and mean mileages $123{,}940$, $146{,}959$, $167{,}875$. Every scenario requires re-solving the Bellman equation, rebuilding CCPs, forming $P^{\\pi}$, solving for $\\mu$, and verifying both $\\mu^{\\top}P^{\\pi}=\\mu^{\\top}$ and $V=T_\\theta V$.",
              true,
              "反事实继承模型的所有条件：$\\beta$、转移法则、冲击分布与保养成本函数都被固定，因此它只隔离更换成本这一条机制。$7.8046=0.8\\times9.7557$ 与 $11.7069=1.2\\times9.7557$ 说明情景是按指数定义的，而不是按美元——这也提醒读者不要把这些数字读成金额。",
              "The counterfactual inherits every condition of the model: $\\beta$, the transition law, the shock distribution, and the maintenance-cost function are all held fixed, so it isolates the replacement-cost mechanism alone. That $7.8046=0.8\\times9.7557$ and $11.7069=1.2\\times9.7557$ shows the scenarios are defined in index units rather than dollars — a reminder not to read these numbers as money amounts."
            ],
            [
              "只需把基准的 $\\mu$ 与新 CCP 相乘，不必重解 Bellman 方程，因为不变分布变化很小。",
              "It suffices to multiply the baseline $\\mu$ by the new CCPs without re-solving the Bellman equation, since the invariant distribution changes little.",
              false,
              "新成本会改变最优策略，从而改变 $P^{\\pi}$ 与 $\\mu$；沿用旧 $\\mu$ 会把反事实写成两个不同模型的混合，并且无法核对 $\\mu^{\\top}P^{\\pi}=\\mu^{\\top}$。对每个情景重新求解与重算，正是这张表的要求。",
              "The new cost changes the optimal policy and hence $P^{\\pi}$ and $\\mu$; reusing the old $\\mu$ mixes two different models and makes $\\mu^{\\top}P^{\\pi}=\\mu^{\\top}$ unverifiable. Re-solving and recomputing in every scenario is exactly what the table requires."
            ],
            [
              "基准平稳更换率 $0.01235$ 与样本比例 $0.00736$ 不一致，说明模型被错误设定。",
              "The baseline stationary rate $0.01235$ differs from the sample fraction $0.00736$, showing the model is misspecified.",
              false,
              "两个数字用不同的权重：模型不变分布加权拟合策略，与已实现样本分布加权观测动作。不一致本身不构成误设定证据；把它读成误设定是把两个不同问题的答案强行等同。",
              "The two numbers use different weights: the model’s invariant distribution weighting the fitted policy versus the realized sample distribution weighting observed actions. A discrepancy is not by itself evidence of misspecification; reading it that way forces two different questions to share one answer."
            ],
            [
              "因为表中剔除了不确定性，所以可以把表当作采购政策的精确预测。",
              "Because the table omits uncertainty it can be used as a precise forecast of procurement policy.",
              false,
              "表把 $\\beta$、转移法则、冲击分布与保养成本函数都固定住，并剔除了不确定性；它只隔离更换成本这一条机制。可靠的采购评估还需要其余政策渠道与一份完整的不确定性报告。",
              "The table holds $\\beta$, the transition law, the shock distribution, and the maintenance-cost function fixed and omits uncertainty; it isolates only the replacement-cost mechanism. A credible procurement evaluation would need the remaining policy channels plus a complete uncertainty report."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**11.18** 设计一个车辆层面的 bootstrap：重做预处理、转移估计、支付估计与更换成本反事实。说明哪一部分在未决定原始数据变换之前无法完成。",
            "en": "**11.18** Design a bus-level bootstrap that redoes preprocessing, transition estimation, payoff estimation, and the replacement-cost counterfactual. Explain which part cannot be completed without a decision about the raw-data transformation."
          },
          [
            [
              "从 $104$ 辆车中有放回抽取车辆，并在每个抽样里重做整条流水线：重建月度面板（含删失与月份对齐）、重估增量频率 $\\widehat\\pi$、在固定 $\\beta=0.9999$ 与单位冲击尺度下用 NFXP 或 MPEC 重估 $(RC,c)$、重建 CCP 与 $P^{\\pi}$、解出 $\\mu$ 并重算更换成本反事实。无法在未决定原始数据变换之前完成的是**从原始档案到处理后面板的映射**：bootstrap 只能在已被处理过的抽取上重抽，因此依赖 `busdata1234.mat` 如何被过滤、删失与对齐的步骤不能被合法地重抽样。",
              "Sample the $104$ buses with replacement and redo the entire pipeline in each draw: rebuild the monthly panel (including censoring and month alignment), reestimate the increment frequencies $\\widehat\\pi$, reestimate $(RC,c)$ by NFXP or MPEC at the fixed $\\beta=0.9999$ and unit shock scale, rebuild the CCPs and $P^{\\pi}$, solve for $\\mu$, and recompute the replacement-cost counterfactual. What cannot be completed without a decision about the raw-data transformation is the **mapping from the raw archive to the processed panel**: the bootstrap can resample only from the already-processed extract, so steps that depend on how `busdata1234.mat` was filtered, censored, and aligned cannot legitimately be resampled.",
              true,
              "车辆层面 bootstrap 保留车内路径结构与跨车独立性，因此与聚类三明治的目标一致；但它抽样的是**处理后**的分布，所以预处理规则的不确定性（哪些行可用、更换如何定月）不在重抽样分布之内，必须由研究者先对原始变换作出决定，或把变换本身随机化。对照之下，独立重抽月度行会破坏车内路径结构。",
              "A bus-level bootstrap preserves within-bus path structure and across-bus independence, so it targets the same object as the cluster sandwich; but it samples the **processed** distribution, so uncertainty in the preprocessing rules (which rows are usable, how replacement months are dated) lies outside the resampling distribution and requires an explicit decision about the raw transformation, or randomization of the transformation itself. By contrast, resampling monthly rows independently would break the within-bus path."
            ],
            [
              "按月度行独立有放回抽取 $8{,}156$ 次，再重估所有参数。",
              "Resample the $8{,}156$ monthly rows independently with replacement, then reestimate every parameter.",
              false,
              "这会破坏车内的序列相关结构，把相依性当成额外信息；得到的区间不是车辆层面 bootstrap，也不是对车内相关性的正确推断。教材明确指出这一做法会“破坏车内的路径结构”。",
              "This breaks the within-bus serial-correlation structure and treats dependence as extra information; the resulting interval is neither a bus-level bootstrap nor correct inference for within-bus dependence. The text states directly that resampling monthly rows independently breaks the within-bus path."
            ],
            [
              "只重抽更换事件，因为只有 $60$ 个更换月携带信息。",
              "Resample only the replacement events, since only the $60$ replacement months carry information.",
              false,
              "参数还由保留观测与状态分布识别；只重抽更换会改变样本的决策构成，破坏状态分布，从而使 $\\widehat\\pi$、$P^{\\pi}$ 与目标量都不再对应原模型。",
              "The parameters are also identified from keep observations and the state distribution; resampling only replacements changes the composition of decisions, breaks the state distribution, and leaves $\\widehat\\pi$, $P^{\\pi}$, and the target object unaligned with the model."
            ],
            [
              "预处理是不确定性之外的技术细节，不需要纳入 bootstrap。",
              "Preprocessing is a technical detail outside uncertainty and need not enter the bootstrap.",
              false,
              "删失、车组限制与月份对齐都是观测过程的一部分，直接影响 $8{,}156$、$60$ 与 $\\widehat\\pi$，因此是必须处理的不确定性来源。把它们排除在重抽样之外，等于假装处理规则没有自由裁量空间。",
              "Censoring, the bus-group restriction, and month alignment are part of the observation process and directly affect $8{,}156$, $60$, and $\\widehat\\pi$, so they are a source of uncertainty that must be handled. Excluding them from resampling pretends the processing rules leave no discretionary room."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "注记与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "**Rust (1987)** 是 Madison Metro 应用、来源档案、再生式更换模型与 NFXP 估计器的主要来源。",
              "en": "**Rust (1987)** is the primary source for the Madison Metro application, the source archive, the regenerative replacement model, and the NFXP estimator."
            },
            {
              "zh": "**Rust (1996)** 对经济学中的数值动态规划给出了更广泛的论述。",
              "en": "**Rust (1996)** gives a broader treatment of numerical dynamic programming in economics."
            },
            {
              "zh": "**Su & Judd (2012)** 提出了约束优化方法，其中包括结构模型的 MPEC 表述。",
              "en": "**Su & Judd (2012)** formulates constrained optimization approaches that include MPEC representations of structural models."
            },
            {
              "zh": "**Nocedal & Wright (2006)** 提供了理解约束残差、导数、尺度化与局部收敛所需的优化背景。",
              "en": "**Nocedal & Wright (2006)** provides the optimization background needed to interpret constrained residuals, derivatives, scaling, and local convergence."
            },
            {
              "zh": "**Newey & McFadden (1994)** 建立了极值估计量与多步估计量的大样本框架，用来区分数值检查点与完整的不确定性分析。",
              "en": "**Newey & McFadden (1994)** develops the large-sample framework for extremum and multi-step estimators used to distinguish a numerical checkpoint from a complete uncertainty analysis."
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
        "zh": "162 辆的档案记录的是原始设定；仓库使用的教学抽取包含 104 辆车、8,156 个对齐后的决策和 60 个更换月。在固定贴现因子、归一化极值冲击、所声明支付形状及里程状态限制下，转移与选择支撑一个有限状态似然。NFXP 与 MPEC 通过不同数值接口达到同一检查点。这是点估计示范，完整的两步不确定性计算仍需另行完成。改变更换成本时，要在同一组维护限制下重求最优政策与状态分布。第 12 章先从观测策略恢复相对价值；本章下半部分进一步处理 Rust 模型的实施与诊断。",
        "en": "The historical archive covers 162 buses; the repository's teaching extract contains 104 buses, 8,156 aligned decisions, and 60 replacement months. Under fixed discounting, normalized extreme-value shocks, the stated payoff shape, and mileage-state restrictions, transitions and choices support a finite-state likelihood. NFXP and MPEC reach the same checkpoint through different numerical interfaces. This is a point-estimation demonstration; a complete two-step uncertainty calculation remains to be done. Changing replacement cost requires a new optimal policy and state distribution under the same maintained restrictions. Chapter 12 first recovers relative values from the observed policy; The second half of this chapter develops Rust implementation and diagnostics further."
      }
    ],
    [
      "q",
      {
        "zh": "NFXP 与 MPEC 在同一份数据上给出相同的 $(\\widehat{RC},\\hat c)$ 与相同的 $-\\ell_N$。这最直接地支持下列哪一结论？",
        "en": "NFXP and MPEC return the same $(\\widehat{RC},\\hat c)$ and the same $-\\ell_N$ on the same data. Which conclusion does that most directly support?"
      },
      [
        [
          "里程是一个充分的、与支付相关的状态",
          "Mileage is a sufficient payoff-relevant state",
          false,
          "状态充分性是关于**遗漏变量**的经验主张，两个求解器给出同一点估计与此毫无关系。",
          "State sufficiency is an empirical claim about **omitted variables**; two solvers agreeing on a point estimate says nothing about it."
        ],
        [
          "两个相互独立的实现路径在同一数值点相遇（即实现可复现性）",
          "Two independent implementations meet at the same numerical point (a reproducibility diagnostic)",
          true,
          "这正是该检查点能证的东西；在 $T_\\theta$ 有唯一不动点且两者共用参数空间与样本似然时，它与等价性命题一致。",
          "That is exactly what the checkpoint establishes; it is consistent with the equivalence proposition when $T_\\theta$ has a unique fixed point and both use the same parameter space and sample likelihood."
        ],
        [
          "支付函数的设定被数据证实了",
          "The payoff specification is confirmed by the data",
          false,
          "两列对数似然相等只说明优化目标相同，**不**说明该目标本身正确。",
          "Equal log-likelihoods show the two problems share an objective; they do not show the objective is correctly specified."
        ],
        [
          "$\\beta=0.9999$ 已经被数据识别",
          "The discount factor $\\beta=0.9999$ is identified by the data",
          false,
          "该值是被**固定**的，不是被估计或被识别的。",
          "That value is **fixed**, not estimated or identified."
        ]
      ]
    ]
  ]
};
