/* data/c10.js — Part IV · Ch.10: The cost that arrives next month:
   dynamic programming. Defines window.SE_P['10'].
   Source: latex/chapters/ch10/main.tex */
window.SE_P = window.SE_P || {};
window.SE_P['10'] = {
  sub: {
    zh: '台账记录的是**做了哪个动作**，而不是随后那些月份被赋予了多少价值。同一个“高里程就换新”的现象，既可能来自“当期保养已经太贵”，也可能来自“今天换仍然很贵，但不换就把运营者暴露在一串不利的未来成本之下”——只看动作无法区分两者。动态规划补上的，正是这条缺失的链。',
    en: 'The ledger records **which action was taken**, not the value attached to the months that followed. The same “replace at high mileage” pattern can come either from “current maintenance has become too expensive” or from “replacement is still costly today, but keeping the engine exposes the operator to an unfavourable sequence of future costs” — the observed action alone does not separate them. Dynamic programming supplies exactly that missing link.'
  },
  lead: [
    ['lead', {
      zh: '在 Madison Metro，维修记录并不在公交车离开车间时结束。同一辆车逐月返回，带着新的里程数与下一条维修条目。Rust (1987) 研究的记录因此包含**状态与决策的序列**，而不是一堆互不相关的修理。',
      en: 'At Madison Metro, the maintenance record did not end when a bus left the shop. The same vehicle returned month after month with a new odometer reading and another maintenance entry. The records studied by Rust (1987) therefore contain a **sequence of states and decisions**, not a collection of unrelated repairs.'
    }],
    ['co', 'motivation', {
      zh: '月初**保留**发动机，可以避免立即的更换支出，但它把一个更老的发动机送进下个月；**更换**现在支付一大笔成本，把发动机送回低里程状态。两种账本都能产生“高里程时更换”。它们的痕迹不同：短视的解释把更换绑定在**当期成本差**上；前瞻的解释还会用到里程转移、劣化的持续性，以及更换把车送回哪个状态。重复观测能揭示那些转移，却不能在没有额外限制的情况下揭示经理如何评价未来。',
      en: 'Keeping an engine at the start of a month avoids the immediate expense of replacement, but it sends an older engine into the next month. Replacing pays a large cost now and returns the engine to a low-mileage condition. Two accounts can both produce replacement at high mileage. Their traces differ: a myopic account ties replacement to the **current cost gap**, while a forward-looking account also uses mileage transitions, the persistence of deterioration, and the state to which replacement returns the bus. Repeated observations reveal those transitions; they do not reveal how the manager values the future without further restrictions.'
    }],
    ['co', 'prereq', {
      zh: '本章先把那条“缺失的链”在一个**小型模拟更换问题**上讲清楚，第 11 章再回到观测到的 Madison 记录。模拟中的数字是**效用指数单位**，既不是美元成本，也不是对 Madison 公交车的估计。',
      en: 'This chapter makes that missing link visible in a **small simulated replacement problem** before Chapter 11 returns to the observed Madison records. The simulated numbers are in **utility-index units**; they are neither dollar costs nor estimates from the Madison buses.'
    }]
  ],
  secs: [
    {
      id: 's1',
      t: { zh: '事件的顺序', en: 'The order of events' },
      bl: [
        ['p', {
          zh: '时间离散，$t=0,1,2,\\ldots$。在第 $t$ 期期初，决策者观测到与支付相关的状态 $X_t\\in\\mathcal X$ 与暂态选择冲击 $\\varepsilon_t=(\\varepsilon_{0t},\\varepsilon_{1t})$；随后选择动作 $D_t\\in\\{0,1\\}$：$0$ 表示保留（keep），$1$ 表示更换（replace）。',
          en: 'Time is discrete, indexed by $t=0,1,2,\\ldots$. At the beginning of period $t$, a decision maker observes a payoff-relevant state $X_t\\in\\mathcal X$ and transitory choice shocks $\\varepsilon_t=(\\varepsilon_{0t},\\varepsilon_{1t})$. The action $D_t\\in\\{0,1\\}$ is then selected: $0$ means keep, $1$ means replace.'
        }],
        ['eq', 'u_{D_t}(X_t;\\theta)+\\varepsilon_{D_t t}',
          '当期支付：确定性流支付 + 选择冲击',
          'The period payoff: deterministic flow payoff plus the choice shock'],
        ['p', {
          zh: '其中 $u_d(x;\\theta)$ 是确定性流支付，$\\theta$ 收集其参数。动作之后，下一状态按 $P_d(x,x\';\\theta_P):=\\Prb(X_{t+1}=x\'\\mid X_t=x,D_t=d)$ 抽取，$\\theta_P$ 索引转移法则。未来支付按 $\\beta\\in(0,1)$ 贴现。',
          en: 'Here $u_d(x;\\theta)$ is the deterministic flow payoff and $\\theta$ collects its parameters. After the action, the next state is drawn from $P_d(x,x\';\\theta_P):=\\Prb(X_{t+1}=x\'\\mid X_t=x,D_t=d)$, where $\\theta_P$ indexes the transition law. Future payoffs are discounted by $\\beta\\in(0,1)$.'
        }],
        ['eq', '\\mathbb{E}\\left[ \\sum_{s=0}^{\\infty}\\beta^s \\{u_{D_{t+s}}(X_{t+s};\\theta)+\\varepsilon_{D_{t+s},t+s}\\} \\mathrel{\\Big|} X_t,\\varepsilon_t \\right]',
          '终身目标：从本期起所选策略下的期望贴现支付',
          'The lifetime objective: expected discounted payoff under the policy chosen from this period onward'],
        ['co', 'warn', {
          zh: '这个**时序**排除了一件事：在动作之后到达的信息不能影响当前选择。它还规定，更换通过 $P_1$ 改变下一期状态的分布，而不是去改写决策前观测到的状态。移动其中任何一件事，都等于换了一个模型。',
          en: 'This **timing** rules out one thing: information arriving after the action cannot affect the current choice. It also says that replacement changes the distribution of next period’s state through $P_1$, rather than rewriting the state observed before the decision. Moving either event changes the model.'
        }]
      ]
    },
    {
      id: 's2',
      t: { zh: '状态是一个经验主张', en: 'A state is an empirical claim' },
      bl: [
        ['p', {
          zh: '递推表示要求状态能够概括与支付相关的历史。形式上，条件在 $(X_t,D_t)$ 下，$X_{t+1}$ 与未来冲击的分布，不能再以会改变最优行为的方式依赖于更早的观测。这就是所维护模型的**马尔可夫状态限制**。',
          en: 'The recursive representation requires the state to summarize the payoff-relevant history. Formally, conditional on $(X_t,D_t)$, the distribution of $X_{t+1}$ and future shocks must not depend on earlier observations in a way that changes optimal behavior. This is the **Markov state restriction** for the maintained model.'
        }],
        ['co', 'confusion', {
          zh: '**里程很诱人，因为它记录了累积使用量——但它不必是充分的**。发动机的持续性品质、这条线路的行驶条件、车间积压、或一次未被记录的近期维修，都可能在给定里程后仍然同时预测更换决策与未来成本。若果真如此，遗漏这些变量就不只是让预测变噪：它**改变了**赋予某个已记录里程状态的继续价值。',
          en: '**Mileage is appealing because it records accumulated use — but it need not be sufficient.** An engine’s persistent quality, the route on which the bus operates, a backlog in the workshop, or a recent unrecorded repair may each predict both the replacement decision and future costs after conditioning on mileage. If so, omitting those variables does more than make prediction noisy: it **changes** the continuation value assigned to a recorded mileage state.'
        }],
        ['co', 'extra', {
          zh: '更长的历史可以修补部分遗漏，但**有计算代价**：若里程有 90 个格点、线路 20 类、可观测状况评分 10 级，其笛卡尔积已经有 $90\\times20\\times10=18{,}000$ 个状态。因此状态定义要同时衡量“经济上充分”与“可测量、可求解”。没有任何数值方法能替研究者做完这个权衡。',
          en: 'A longer history can repair some omissions, at a **computational price**: if mileage has 90 grid points, route has 20 categories, and an observed condition score has 10 levels, their Cartesian product already contains $90\\times20\\times10=18{,}000$ states. The state definition therefore balances economic sufficiency against what can be measured and solved. No numerical method decides that balance for the researcher.'
        }]
      ]
    },
    {
      id: 's3',
      t: { zh: '藏在动作背后的价值', en: 'The value hidden behind an action' },
      bl: [
        ['p', {
          zh: '令 $V(x;\\theta)$ 为**当前暂态冲击尚未被观测**之前的状态价值。对动作 $d$，定义确定性的选择专项价值',
          en: 'Let $V(x;\\theta)$ be the value before the current transitory shocks are observed. For action $d$, define the deterministic choice-specific value'
        }],
        ['eq', 'v_d(x;\\theta,V):=u_d(x;\\theta)+\\beta\\sum_{x\'\\in\\mathcal X}P_d(x,x\';\\theta_P)V(x\';\\theta)',
          '第一项现在收到，第二项为下一期状态分布定价',
          'The first term is received now; the second prices the distribution of states reached next period'],
        ['p', {
          zh: '假设选择冲击在时间与动作上独立、与下一期状态创新条件独立，并服从尺度归一为 $1$ 的 I 型极值分布（把公共欧拉常数吸收进位置归一化）。整合后的 Bellman 方程是',
          en: 'Assume the choice shocks are independent over time and actions, conditionally independent of the next-state innovation, and follow Type-I extreme-value distributions with scale normalized to one (absorbing the common Euler constant into the location normalization). The integrated Bellman equation is then'
        }],
        ['eq', 'V(x;\\theta)=\\log\\left[ \\sum_{d\\in\\{0,1\\}} \\exp\\{v_d(x;\\theta,V)\\} \\right]',
          'log-sum 不是装饰性的平滑最大值，它来自所维护的冲击分布',
          'The log-sum is not a decorative smooth maximum; it follows from the maintained shock distribution'],
        ['co', 'formal', {
          zh: '记 $T_\\theta$ 为上式右端作为“候选价值向量 $\\to$ 更新后向量”的映射。动态模型所求的是一个不动点 $V_\\theta=T_\\theta V_\\theta$。**命题（整合 Bellman 算子的压缩性）**：若 $\\mathcal X$ 有限、每个 $P_d$ 是行随机矩阵、流支付有界、$\\beta\\in(0,1)$，则 $T_\\theta$ 在 sup 范数下是以 $\\beta$ 为模的压缩：$\\lVert T_\\theta V-T_\\theta W\\rVert_\\infty\\leq\\beta\\lVert V-W\\rVert_\\infty$，因此有唯一不动点 $V_\\theta$。',
          en: 'Let $T_\\theta$ denote the right side as a map from a candidate value vector to an updated vector. The dynamic model asks for a fixed point $V_\\theta=T_\\theta V_\\theta$. **Proposition (contraction of the integrated Bellman operator):** suppose $\\mathcal X$ is finite, each $P_d$ is row-stochastic, flow payoffs are bounded, and $\\beta\\in(0,1)$. Then $T_\\theta$ is a contraction in the sup norm with modulus $\\beta$: $\\lVert T_\\theta V-T_\\theta W\\rVert_\\infty\\leq\\beta\\lVert V-W\\rVert_\\infty$, and it has one fixed point $V_\\theta$.'
        }],
        ['co', 'takeaway', {
          zh: '唯一性既是经济结论也是数值结论：给定原始参数，只存在一个与最优行为一致的整合价值；从任意有限向量出发反复施以 $T_\\theta$ 都会收敛到它。',
          en: 'Uniqueness is an economic and numerical result. For fixed primitives there is one integrated value consistent with optimal behavior, and starting from any finite vector, repeated application of $T_\\theta$ converges to it.'
        }]
      ]
    },
    {
      id: 's4',
      t: { zh: '数值残差保证什么', en: 'What a numerical residual certifies' },
      bl: [
        ['p', {
          zh: '价值迭代设 $V^{k+1}=T_\\theta V^k$。程序必须报告其最终向量在多大程度上满足它声称求解的方程。对近似解 $\\widetilde V$，定义 Bellman 残差',
          en: 'Value iteration sets $V^{k+1}=T_\\theta V^k$. A program must report how closely its final vector satisfies the equation it claims to solve. For an approximation $\\widetilde V$, define the Bellman residual'
        }],
        ['eq', 'r(\\widetilde V):=\\lVert T_\\theta\\widetilde V-\\widetilde V\\rVert_\\infty'],
        ['co', 'formal', {
          zh: '**命题（残差界）**：在上述压缩条件下，$\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq \\dfrac{r(\\widetilde V)}{1-\\beta}$。证明：加减 $T_\\theta\\widetilde V$、用三角不等式与压缩不等式，再把 $\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$ 移到左边。',
          en: '**Proposition (residual bound):** under the contraction conditions, $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq \\dfrac{r(\\widetilde V)}{1-\\beta}$. Proof: add and subtract $T_\\theta\\widetilde V$, apply the triangle inequality and the contraction inequality, then move $\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$ to the left side.'
        }],
        ['co', 'warn', {
          zh: '分母 $1-\\beta$ 给停机容差**经济学含义**：同样的残差，在 $\\beta$ 接近 $1$ 时对应宽松得多的价值误差界（例如残差 $10^{-9}$ 在 $\\beta=0.95$ 下端 $2\\times10^{-8}$，在 $\\beta=0.9999$ 下端约 $10^{-5}$）。另外，**求解器收敛与统计精度是两个不同的主张**，前者不能替代后者。',
          en: 'The denominator $1-\\beta$ gives stopping tolerances **economic content**: the same residual implies a much looser value bound as $\\beta$ approaches 1 (e.g. a residual of $10^{-9}$ bounds value error by $2\\times10^{-8}$ at $\\beta=0.95$ but about $10^{-5}$ at $\\beta=0.9999$). Solver convergence and statistical precision also remain **different claims**; the first does not substitute for the second.'
        }]
      ]
    },
    {
      id: 's5',
      t: { zh: '一个模拟的更换问题', en: 'A simulated replacement problem' },
      bl: [
        ['p', {
          zh: '教学模型有 30 个里程状态 $x\\in\\{0,1,\\ldots,29\\}$ 与贴现因子 $\\beta=0.95$。**保留**的流支付为 $u_0(x)=-0.08x$，**更换**为 $u_1(x)=-4$。保留把状态确定性地推进到 $\\min\\{x+1,29\\}$；更换把它重置为 $0$。这些数字是效用指数单位，**不是**美元成本，也不是从 Madison 公交估出来的。',
          en: 'The teaching model has 30 mileage states, $x\\in\\{0,1,\\ldots,29\\}$, and discount factor $\\beta=0.95$. **Keeping** pays $u_0(x)=-0.08x$ while **replacement** pays $u_1(x)=-4$. Keeping moves the state deterministically to $\\min\\{x+1,29\\}$; replacement resets it to zero. These numbers are in utility-index units — they are **not** dollar costs and are not estimates from the Madison buses.'
        }],
        ['co', 'intuition', {
          zh: '在状态 $0$，更换与保留的**当期**支付差是 $-4$；把继续价值算进来后，选择专项价值差是 $-3.5992$——更换仍然不太可能（概率 $0.0266$），但未来的“重置收益”已经抵消了一部分当期成本。在状态 $29$，保留支付 $-2.32$、更换支付 $-4$，当期差仍是 $-1.68$（不利于更换）；而**选择专项价值差是 $+1.5883$**，对应更换概率 $0.8304$。**动作在单期比较中变得有利之前，就已经在概率上变得很可能了**——这正是静态比较漏掉的东西。',
          en: 'At state zero the **current** payoff difference between replace and keep is $-4$; once continuation values are included the choice-specific difference is $-3.5992$ — replacement remains unlikely, with probability $0.0266$, but the future reset already offsets part of its current cost. At state 29, keeping pays $-2.32$ and replacing pays $-4$, so the current difference is still $-1.68$ against replacement; yet the **choice-specific value difference is $+1.5883$**, giving a replacement probability of $0.8304$. The action becomes likely **before** it becomes attractive in a one-period comparison — exactly what the static comparison misses.'
        }],
        ['vis', 'busReplacement', {
          zh: '拖动更换成本，观察两条曲线的分离：虚线是**当期支付差** $u_1-u_0$，实线是**选择专项价值差** $v_1-v_0$。零交点之间的状态是“当期看起来不该换、但前瞻最优策略开始倾向更换”的区域。右轴读出对应的更换概率。',
          en: 'Drag the replacement cost and watch the two curves separate: the dashed line is the **current payoff difference** $u_1-u_0$, the solid line is the **choice-specific value difference** $v_1-v_0$. States between the zero crossings are where “it looks unprofitable now, yet the forward-looking optimal policy starts to favor replacement.” The right axis reads off the corresponding replacement probability.'
        }],
        ['co', 'extra', {
          zh: "教学模型的总价值差在状态 $14$ 与 $15$ 之间穿过零点，对应的更换概率为 $0.4862$ 与 $0.5207$。**越过这一点时最优随机策略没有任何不连续**，因为暂态冲击把决策平滑了。本仓库的数值记录：价值迭代 525 次，最终 Bellman 残差 $\\lVert T_\\theta V-V\\rVert_\\infty=9.130\\times10^{-13}$，与教材报告的 $9.13\\times10^{-13}$ **一致**；同一次运行里停机判据所用的最后一步更新量是 $9.610\\times10^{-13}$，它是**更新量**而不是 Bellman 残差（`solve_soft_value` 同时返回两者，`results/shared/dynamic_replacement.csv` 记录的是残差），二者相差约 $5\\%$ 并非教材与代码的分歧。在 $\\beta=0.95$ 下残差界 $\\frac{r}{1-\\beta}$ 把 sup 范数价值误差限制在 $1.83\\times10^{-11}$。",
          en: "In the teaching model the total value difference crosses zero between states 14 and 15, with replacement probabilities 0.4862 and 0.5207. **Nothing discontinuous happens to the optimal stochastic policy at that crossing**, because the transitory shocks smooth the decision. The repository’s numerical record: value iteration took 525 updates and ended with Bellman residual $\\lVert T_\\theta V-V\\rVert_\\infty=9.130\\times10^{-13}$, **matching** the book’s $9.13\\times10^{-13}$; the last-step update used by the stopping test in the same run is $9.610\\times10^{-13}$, which is an **update**, not the Bellman residual (`solve_soft_value` returns both, and `results/shared/dynamic_replacement.csv` records the residual), so the roughly $5\\%$ gap between the two numbers is not a book-versus-code discrepancy. At $\\beta=0.95$ the residual bound $\\frac{r}{1-\\beta}$ limits sup-norm value error to $1.83\\times10^{-11}$."
        }],
        ['co', 'extra', {
          zh: '**练习（复现与敏感性）**：(1) 把确定性的保留转移改为“有 $0.2$ 的概率里程不增加、有 $0.8$ 的概率增加一个状态”，重新计算策略并解释变化。(2) 把上界从 $29$ 移到 $39$、保持支付公式不变，比较共同状态上的更换概率，并指出旧上界在何处起了作用。',
          en: '**Exercises (replication and sensitivity).** (1) Replace the deterministic keep transition with probabilities $0.2$ of no mileage increase and $0.8$ of a one-state increase; recompute the policy and explain the change. (2) Move the upper cap from 29 to 39 while holding the payoff formula fixed; compare replacement probabilities on the common states and identify where the old cap mattered.'
        }]
      ]
    },
    {
      id: 's6',
      t: { zh: '从价值到观测选择', en: 'From values to observed choices' },
      bl: [
        ['p', {
          zh: '在 I 型极值设定下，动作 $d$ 的条件选择概率（CCP）为',
          en: 'Under the Type-I extreme-value specification, the conditional choice probability (CCP) for action $d$ is'
        }],
        ['eq', 'p_d(x;\\theta)=\\frac{\\exp\\{v_d(x;\\theta,V_\\theta)\\}}{\\sum_{j\\in\\{0,1\\}}\\exp\\{v_j(x;\\theta,V_\\theta)\\}}'],
        ['eq', '\\log\\frac{p_1(x;\\theta)}{p_0(x;\\theta)}=v_1(x;\\theta,V_\\theta)-v_0(x;\\theta,V_\\theta)',
          '二元情形：对数几率恰好等于选择专项价值差',
          'The binary case: the log odds equal the choice-specific value difference exactly'],
        ['co', 'confusion', {
          zh: '在状态支撑良好的地方，观测选择可以揭示这些概率，进而（在给定冲击分布与尺度归一化下）揭示**相对**选择专项价值。但它**不能**单独分离出当期支付、转移效应与贴现。要做那种分离，必须借助转移记录与对支付函数的限制。',
          en: 'Observed choices can reveal these probabilities where the state is well supported, and hence — under the shock distribution and scale normalization — reveal **relative** choice-specific values. They do **not** separately reveal current payoffs, transition effects, and discounting. That separation requires the transition record and restrictions on the payoff functions.'
        }]
      ]
    },
    {
      id: 's7',
      t: { zh: '策略评价与策略改进', en: 'Policy evaluation and policy improvement' },
      bl: [
        ['p', {
          zh: "策略迭代先评价固定内点概率向量 $p$，再改进它。熵公式要求用相互独立、中心化的单位尺度极值冲击，通过选择最大 $\\log p_d(x)+\\varepsilon_d$ 来实施 $p$。被选动作的冲击条件均值为 $-\\log p_d(x)$。独立于冲击的外部随机动作分配没有这种选择剩余。",
          en: "Policy iteration evaluates a fixed interior probability vector $p$ and then improves it. For the entropy formula, implement $p$ by choosing the largest $\\log p_d(x)+\\varepsilon_d$ with independent centered unit-scale extreme-value shocks. The chosen shock has conditional mean $-\\log p_d(x)$. An external random action assignment independent of the shocks has no such selection surplus."
        }],
        ['eq', 'P^p(x,x\') := \\sum_{d\\in\\{0,1\\}}p_d(x)P_d(x,x\'), \\qquad H(p)(x):= -\\sum_{d\\in\\{0,1\\}}p_d(x)\\log p_d(x)'],
        ['p', {
          zh: '若从此以后一直执行该策略，其整合价值满足 $V^p=\\sum_d p_d\\odot u_d+H(p)+\\beta P^pV^p$（$\\odot$ 为逐元素乘）。由于 $\\rho(\\beta P^p)<1$，策略评价就是线性系统',
          en: 'If that policy is followed from now on, its integrated value solves $V^p=\\sum_d p_d\\odot u_d+H(p)+\\beta P^pV^p$ (with $\\odot$ denoting elementwise multiplication). Because $\\rho(\\beta P^p)<1$, policy evaluation is the linear system'
        }],
        ['eq', 'V^p=(I-\\beta P^p)^{-1}\\left\\{\\sum_d p_d\\odot u_d+H(p)\\right\\}',
          '策略评价：解一个线性系统',
          'Policy evaluation: solving a linear system'],
        ['p', {
          zh: '策略改进把 $V^p$ 代回选择专项价值，再应用 softmax 公式。**在不动点处，用于评价的策略等于改进返回的策略**——本仓库的测试同时检查线性系统残差与这个策略不动点条件。实现上，大型稀疏状态空间需要利用转移结构的线性求解器，并且只有在策略与价值残差都满足声明的容差之后才应停机。',
          en: 'Policy improvement inserts $V^p$ into the choice-specific value and applies the softmax formula. **At a fixed point, the policy used for evaluation equals the policy returned by improvement** — the repository tests check both the linear-system residual and this policy fixed-point condition. In implementation, a large sparse state space calls for a linear solver that uses the transition structure, and the routine should stop only after the policy and value residuals meet declared tolerances.'
        }]
      ]
    },
    {
      id: 's8',
      t: { zh: '观测能估计什么', en: 'What observations could estimate' },
      bl: [
        ['p', {
          zh: '假设研究者观测到决策者的路径 $\\{X_{it},D_{it}\\}$，$i=1,\\ldots,M$。给定初始状态，所维护的模型把一条路径的贡献分解为选择项与转移项：',
          en: 'Suppose the researcher observes paths $\\{X_{it},D_{it}\\}$ for decision makers $i=1,\\ldots,M$. Conditional on the initial state, the maintained model factors one path contribution into choice and transition terms:'
        }],
        ['eq', 'L_i(\\theta,\\theta_P)=\\prod_t p_{D_{it}}(X_{it};\\theta,\\theta_P)\\,P_{D_{it}}(X_{it},X_{i,t+1};\\theta_P)',
          '路径似然：选择项 $\\times$ 转移项',
          'The path likelihood: choice terms times transition terms'],
        ['p', {
          zh: '转移项描述观测状态在每个动作之后如何移动；在条件独立与状态充分性限制下，它们可以在支付参数**之前**被估计。选择项则通过当期与继续价值比较动作。识别仍然需要：冲击的尺度归一化、效用的位置归一化、在信息丰富的状态上的支撑，以及能区分支付参数的变异。',
          en: 'The transition terms describe how observed states move after each action; under the conditional independence and state-sufficiency restrictions, they can be estimated **before** the payoff parameters. The choice terms compare the actions through their current and continuation values. Identification still needs a scale normalization for the shocks, a location normalization for utility, support across informative states, and variation that distinguishes the payoff parameters.'
        }],
        ['co', 'warn', {
          zh: '**贴现因子不会仅仅因为模型是动态的就自动被识别**。它可能被校准、被界定在一个区间内，或者依靠额外限制与额外变异才能被识别。把“动态模型”当作 $\\beta$ 可识别的理由，是本章最容易犯的一句口头禅。',
          en: '**The discount factor is not identified merely because the model is dynamic.** It may be calibrated, bounded, or identified only with additional restrictions and variation. Treating “the model is dynamic” as a reason why $\\beta$ is identified is the easiest slogan to slip into in this chapter.'
        }]
      ]
    },
    {
      id: 's9',
      t: { zh: '一个更换成本的反事实', en: 'A replacement-cost counterfactual' },
      bl: [
        ['p', {
          zh: '把模拟的更换成本从 $4$ 降到 $3.2$（效用指数上 20% 的变化）。**旧策略不能被冻结**：新成本会改变 Bellman 不动点、CCP，以及由行为生成的转移矩阵。记 $\\widetilde P^p(x,x\'):=\\sum_d p_d(x)P_d(x,x\')$ 为最优策略 $p$ 下的转移矩阵；对不可约非周期的有限链，其不变分布满足 $\\mu^{\\top}=\\mu^{\\top}\\widetilde P^p$ 且 $\\sum_x\\mu(x)=1$。',
          en: 'Lower the simulated replacement cost from 4 to 3.2 — a 20% change in the utility index. The old policy cannot be held fixed: the new cost changes the Bellman fixed point, the CCPs, and the transition matrix generated by behavior. Let $\\widetilde P^p(x,x\'):=\\sum_d p_d(x)P_d(x,x\')$ be the transition matrix under an optimal policy $p$; for an irreducible and aperiodic finite chain its invariant distribution satisfies $\\mu^{\\top}=\\mu^{\\top}\\widetilde P^p$ with $\\sum_x\\mu(x)=1$.'
        }],
        ['table', {
          head: [{ zh: '更换成本', en: 'replacement cost' }, '$p_1(0)$', { zh: '平稳更换率', en: 'stationary replacement rate' }, { zh: '平稳平均状态', en: 'stationary mean state' }],
          align: ['right', 'right', 'right', 'right'],
          capZh: '模拟数据 —— 重新求解的平稳结果，30 状态教学模型',
          capEn: 'SIMULATED DATA — re-solved stationary outcomes, 30-state teaching model',
          rows: [
            ['3.2', '0.0534', '0.1586', '3.468'],
            ['4.0', '0.0266', '0.1303', '4.115'],
            ['4.8', '0.0130', '0.1113', '4.717']
          ]
        }],
        ['co', 'warn', {
          zh: '更低的成本提高了状态零处的更换概率与长期更换率，同时降低了平均里程状态。这个计算只**隔离了机制**——它完全依赖于人工设定的支付、转移假设。要把它的方向搬到“采购补贴”上，还需要关于发动机品质、车间容量、转移过程与支付尺度的证据。',
          en: 'The lower cost raises replacement at state zero and in the long run, while lowering the mean mileage state. The calculation isolates **this mechanism only**, under the artificial payoff and transition assumptions. Applying its direction to a procurement subsidy would also require evidence on engine quality, workshop capacity, transitions, and payoff scale.'
        }]
      ]
    },
    {
      id: 's10',
      t: { zh: '递推在哪里会失效', en: 'Where the recursion can fail empirically' },
      bl: [
        ['ul', [
          { zh: '**遗漏的持续性状态**：$X_t$ 中缺失的发动机品质，使同一记录里程的两辆车面对不同的继续价值。', en: '**Omitted persistent state:** engine quality left out of $X_t$ makes two buses at the same recorded mileage face different continuation values.' },
          { zh: '**序列相关的选择冲击**：会破坏简单的 logit 映射。', en: '**Serially correlated choice shocks:** these break the simple logit mapping.' },
          { zh: '**月份记录错位**：一个记在错误月份的动作会同时扭曲选择概率与动作后的转移。', en: '**Misanchored timing:** an action recorded in the wrong month distorts both the choice probability and the post-action transition.' },
          { zh: '**离散化边界**：粗网格把成本或转移前景不同的里程值合并；细网格又让许多状态-动作单元变得稀薄。**网格细化应当比较策略与目标结果，而不只是价值函数**——因为在无差异点附近，很小的价值误差就足以改变选择。', en: '**Discretization boundaries:** a coarse grid pools mileage values whose costs or transition prospects differ; a fine grid leaves many state-action cells thin. **Grid refinement should compare policies and target outcomes, not only value functions**, because a small value discrepancy near an indifference point can move choices.' },
          { zh: '**上端封口**：教学模型的最上状态在“保留”下是吸收态。这个封口让例子保持小，但它**决定了状态 29 附近的继续价值**——因此移动封口或改变其转移规则是一项实质性敏感性检验，而不是细节调整。', en: '**The upper cap:** the finite upper state is absorbing under keep. That cap keeps the example small, but it **determines continuation values near state 29** — so moving the cap or changing its transition rule is a substantive sensitivity check, not a detail.' }
        ]]
      ]
    }
  ],
  tail: [
    ['co', 'takeaway', {
      zh: '**本章要点**：一个动态更换模型由时序、支付相关状态、动作、流支付与动作专项转移组成；Bellman 方程把今天的决策与未来状态的分布连起来。在有界支付、有限状态与 $\\beta<1$ 下，整合极值 Bellman 算子是压缩的，有唯一不动点；Bellman 残差可以翻译成价值误差界。选择概率（在给定冲击分布与尺度归一化下）揭示**相对**选择专项价值，但不能自行分离当期成本、转移与贴现。模拟更换问题隔离了继续价值机制并检验了求解器；它的反事实在改变更换成本后**重新求解**策略与诱导的状态分布。本章所有数值结论都条件于人工设定的支付、转移、冲击与状态。观测到的 Madison 记录可以约束转移法则与选择的**状态模式**；要把这些痕迹转成成本参数，还需要似然、识别限制与对 Bellman 条件的数值组织——那正是下一章的起点。',
      en: '**Key takeaways:** a dynamic replacement model begins with timing, a payoff-relevant state, actions, flow payoffs, and action-specific transitions; the Bellman equation links today’s decision to the distribution of future states. Under bounded payoffs, finite states, and $\\beta<1$, the integrated extreme-value Bellman operator is a contraction with a unique fixed point, and a Bellman residual can be translated into a value-error bound. Choice probabilities reveal **relative** choice-specific values under the maintained shock distribution and scale normalization, but do not by themselves separate current costs, transitions, and discounting. The simulated replacement problem isolates the continuation-value mechanism and verifies the solver; its counterfactual **re-solves** the policy and the induced state distribution after changing replacement cost. Every numerical conclusion here is conditional on the artificial payoff, transition, shock, and state specifications. The observed Madison record can discipline the transition law and the state pattern of choices; turning those traces into cost parameters requires a likelihood, identification restrictions, and a numerical organization of the Bellman condition — which is where the next chapter begins.'
    }],
    ['q', {
      zh: '在模拟模型中，状态 $29$ 的**当期**支付差仍然不利于更换（$-1.68$），但最优策略给出的更换概率是 $0.8304$。下列哪一句最准确地解释了这个符号反转？',
      en: 'In the simulated model the **current** payoff difference at state 29 still opposes replacement ($-1.68$), yet the optimal policy gives a replacement probability of $0.8304$. Which statement best explains this sign reversal?'
    }, [
      ['因为更换在状态 29 直接降低了未来的里程方差', 'Because replacement directly lowers future mileage variance at state 29', false,
        '模型中保留的里程转移是确定性的，方差机制不存在于这个教学设定里。',
        'Keeping moves mileage deterministically in this teaching model; there is no variance mechanism to appeal to.'],
      ['因为更换把状态重置到 $0$，从而改善继续价值，而这一收益在当期支付里看不到', 'Because replacement resets the state to zero, improving the continuation value — a benefit invisible in the current payoff', true,
        '这正是选择专项价值差与当期支付差分离的原因：$v_1-v_0=+1.5883$ 而 $u_1-u_0=-1.68$。',
        'This is exactly why the choice-specific value difference separates from the current payoff difference: $v_1-v_0=+1.5883$ while $u_1-u_0=-1.68$.'],
      ['因为 $\\beta=0.95$ 使当期成本在贴现下被放大', 'Because $\\beta=0.95$ magnifies the current cost under discounting', false,
        '贴现是**缩小**未来、而非放大当期；把当期差 $-1.68$ 反过来需要的是继续价值项，不是贴现放大。',
        'Discounting **shrinks** the future rather than magnifying the present; overturning a current gap of $-1.68$ requires a continuation-value term, not discount amplification.'],
      ['因为状态 29 是吸收态，保留会永久困在那里', 'Because state 29 is absorbing, so keeping traps the bus there forever', false,
        '上端封口确实使保留在 29 处停在原地，但反转的根源是“更换重置到 0”的继续价值，而不是“被困住”本身的表述；更关键的是，把 29 说成唯一原因是错误归因。',
        'The cap does make keeping stay at 29, but the reversal comes from the continuation value of resetting to 0; attributing it to the cap alone misidentifies the mechanism.']
    ]]
  ]
};

/* ===========================================================================
   APPENDED — the two sections this data file never reproduced.
   Source: latex/chapters/ch10/main.tex
     \\section{Exercises}                  -> section id s11  (items 10.1–10.17)
     \\section{Notes and further reading}  -> section id s12
   Nothing above this comment was modified. Every source item is rendered in
   both languages and carries a worked solution, so no exercise is skipped.
   =========================================================================== */

window.SE_P['10'].secs.push({
  id: 's11',
  t: { zh: '练习', en: 'Exercises' },
  bl: [
    ['p', { zh: '**解释**', en: '**Interpretation**' }],
    ['q', {
      zh: '**10.1** 一辆公交车在高里程时仍被保留。给出一个短视（myopic）解释与一个前瞻（forward-looking）解释，并指出一种可观测的痕迹，帮助区分这两种解释。',
      en: '**10.1** A bus is kept at high mileage. Give one myopic explanation and one forward-looking explanation, and name an observed trace that could help distinguish them.'
    }, [
      ['短视解释是“当期保养成本仍低于更换成本”；前瞻解释是“保留抬高未来成本、更换重置状态的继续价值收益超过当期支出”；区分痕迹是跨状态的决策模式加状态转移记录。',
       'Myopic: current maintenance cost is still below replacement cost. Forward-looking: keeping raises future costs while the continuation gain from resetting the state exceeds the current outlay. The discriminating trace is the decision pattern across states together with the transition record.', true,
       '把每个解释写成一个可反驳的预测。短视解释断言更换倾向只随**当期支付差** $u_1-u_0$ 变化，因此两个当期差相同、但后续里程前景不同的状态应当有相同的更换倾向；前瞻解释断言更换倾向还依赖 $\\beta(P_1-P_0)V_\\theta$，因此这两个状态可以不同。可观测痕迹就是“跨状态决策模式 + 状态转移记录”：若更换倾向随后续转移前景（而非当期支付差）移动，短视解释被排除。',
       'Write each account as a refutable prediction. The myopic account says replacement propensity moves only with the **current payoff gap** $u_1-u_0$, so two states with the same current gap but different future mileage prospects must show the same replacement propensity; the forward-looking account says it also depends on $\\beta(P_1-P_0)V_\\theta$, so those two states may differ. The observed trace is therefore the decision pattern across states plus the transition record: if replacement propensity moves with the continuation prospects rather than with the current gap, the myopic account is rejected.'],
      ['短视解释是“经理想省下当月支出”；前瞻解释是“经理想省下明年的支出”；区分痕迹是更换事件发生的日历月份所显示的季节性。',
       'Myopic: the manager wants to save this month. Forward-looking: the manager wants to save next year. The discriminating trace is seasonality in the calendar months of replacement.', false,
       '季节性能同时出现在两种解释之下：当期成本高可能恰好有季节性，未来成本预期也可能有季节性。它不能把“当期支付差”与“继续价值”分离开，因此不是有效的区分痕迹。',
       'Seasonality can appear under either account: current costs can be seasonal and expected future costs can be seasonal too. It does not separate the current payoff gap from the continuation value, so it is not a valid discriminating trace.'],
      ['短视解释是“经理厌恶风险”；前瞻解释是“经理想平滑支出”；区分痕迹是直接询问经理本人的说法。',
       'Myopic: the manager is risk averse. Forward-looking: the manager wants to smooth spending. The discriminating trace is to ask the manager directly.', false,
       '本章的偏好是期望贴现支付的线性泛函，不含风险厌恶；而陈述性说法不是被记录的行为痕迹，它不约束任何已实现决策，也无法与模型预测对照。',
       'Preferences here are a linear functional of expected discounted payoff and contain no risk aversion; and a stated answer is not a recorded behavioral trace, so it constrains no realized decision and cannot be confronted with model predictions.'],
      ['两种解释在数据上完全等价，因此不存在任何可观测的区分痕迹。',
       'The two explanations are observationally equivalent, so no discriminating trace exists.', false,
       '两者对**跨状态决策模式**与**动作后的状态演化**给出不同预测时是可区分的；只有在既没有状态转移记录、也没有支付变异时才会退化为不可分。把“当前数据不足以分离”说成“原则上不可分离”，是过度概括。',
       'They are distinguishable whenever they imply different **cross-state decision patterns** and different **post-action state evolution**; they degenerate into equivalence only when there is neither a transition record nor payoff variation. Reading “the current data cannot separate them” as “they are indistinguishable in principle” overgeneralizes.']
    ]],
    ['q', {
      zh: '**10.2** 解释为什么里程在记录数据中可以是马尔可夫的，却仍然不能成为充分的、与支付相关的状态。',
      en: '**10.2** Explain why mileage can be Markov in the recorded data while still failing to be a sufficient payoff-relevant state.'
    }, [
      ['记录的里程过程可以是一阶的（给定里程与动作，下一条记录里程与更早的记录无关），但充分性是关于**支付相关的历史**：未记录的发动机持续品质、线路分配或车间积压可以在给定里程后同时预测更换与未来成本，使同一个记录里程对应不同的继续价值。',
       'The recorded mileage process can be first order — given mileage and the action, the next recorded reading is independent of earlier readings — while sufficiency is a claim about the **payoff-relevant history**: unrecorded persistent engine quality, route assignment, or a workshop backlog can predict both replacement and future costs after conditioning on mileage, so the same recorded mileage maps to different continuation values.', true,
       '这是两个不同层次的主张。马尔可夫性是**记录过程**的一阶性质，可以用观测到的转移频率检验；状态充分性要求条件在 $(X_t,D_t)$ 下，未来状态与支付的分布不再依赖更早的观测，它必须靠额外的状态变量或限制来辩护。一旦遗漏变量同时进入当前更换决策与未来里程，Bellman 递推所依赖的“$X_t$ 概括支付相关历史”这一前提就失效，继续价值 $V(x)$ 不再是良定义的单一对象。',
       'These are claims at two different levels. Markovness is a first-order property of the **recorded process** and can be examined with observed transition frequencies; state sufficiency requires that, conditional on $(X_t,D_t)$, the distribution of future states and payoffs no longer depends on earlier observations, and it must be defended with additional state variables or restrictions. Once an omitted variable enters both the current replacement decision and future mileage, the premise behind the recursion — that $X_t$ summarizes the payoff-relevant history — fails, and the continuation value $V(x)$ is no longer a single well-defined object.'],
      ['因为马尔可夫性与充分性是同一件事，所以这种情形不可能发生。',
       'Because Markovness and sufficiency are the same property, this situation cannot arise.', false,
       '两者不同：马尔可夫性说的是转移的阶数（更早的历史是否还有增量信息），充分性说的是有没有遗漏的支付相关变量。一个过程完全可以是一阶的、同时遗漏一个持续影响支付的变量。',
       'They differ: Markovness concerns the order of the transition (whether earlier history carries incremental information), while sufficiency concerns whether a payoff-relevant variable has been left out. A process can certainly be first order and still omit a persistent payoff-relevant variable.'],
      ['因为里程是被精确测量的连续变量，任何连续变量都自动是充分的。',
       'Because mileage is a precisely measured continuous variable, and any continuous variable is automatically sufficient.', false,
       '连续性与充分性没有关系。恰恰相反，“连续”意味着必须离散化，而离散化本身会把继续价值不同的里程值合并到同一个格点里。',
       'Continuity has nothing to do with sufficiency. If anything, continuity forces discretization, and discretization itself pools mileage values with different continuation values into a single grid point.'],
      ['因为状态空间是有限的（$0$ 到 $29$），有限状态必然充分。',
       'Because the state space is finite ($0$ through $29$), and a finite state must be sufficient.', false,
       '有限网格只保证递推可在计算机上求解，不保证它支付相关。一个错误划分的有限状态空间仍然把支付相关的异质单位合并在一起，收敛得更快并不使模型更正确。',
       'A finite grid guarantees only that the recursion is computable, not that it is payoff relevant. A badly partitioned finite state space still pools payoff-relevant heterogeneous units; converging faster does not make the model more correct.']
    ]],
    ['q', {
      zh: '**10.3** 在本章关于模拟更换问题的图中，状态 $29$ 的更换在**当期支付**上是有代价的，却很可能出现在最优策略里。请解释这个符号反转，但不要使用“模型是动态的”这句话。',
      en: '**10.3** In this chapter’s figure for the simulated replacement problem, replacement is costly on the **current payoff** at state 29 but is likely under the optimal policy. Explain the sign reversal without using the phrase “the model is dynamic.”'
    }, [
      ['当期支付只比较本月的流量（保留 $-2.32$、更换 $-4$，差 $-1.68$），而最优决策比较选择专项价值 $v_1-v_0=u_1-u_0+\\beta(P_1-P_0)V_\\theta$。在状态 $29$，保留把车停在上界并永久支付高额保养成本，更换把状态重置到 $0$ 并避免这条未来成本流；继续价值项 $+3.2683$ 压倒当期差，使 $v_1-v_0=+1.5883$、$p_1=0.8304$。',
       'The current payoff compares only this month’s flows (keep $-2.32$, replace $-4$, gap $-1.68$), whereas the optimal decision compares choice-specific values $v_1-v_0=u_1-u_0+\\beta(P_1-P_0)V_\\theta$. At state 29 keeping parks the bus at the cap and pays the high maintenance flow forever, while replacement resets the state to zero and avoids that stream; the continuation term $+3.2683$ dominates the current gap, giving $v_1-v_0=+1.5883$ and $p_1=0.8304$.', true,
       '反转完全来自选择专项价值中的第二项。$v_1-v_0=(u_1-u_0)+\\beta\\{(P_1-P_0)V_\\theta\\}$，其中 $u_1-u_0=-4-(-0.08\\times29)=-1.68$，而 $\\beta\\{(P_1-P_0)V_\\theta\\}=+3.2683$，因此净值为 $+1.5883$。换成概率：$p_1=\\Lambda(v_1-v_0)=\\Lambda(1.5883)\\approx0.8304$。要说明反转，只需指出“重置到状态 $0$ 的继续价值收益”在当期支付里不可见，而不必诉诸“动态”这个词。',
       'The reversal comes entirely from the second term of the choice-specific value. $v_1-v_0=(u_1-u_0)+\\beta\\{(P_1-P_0)V_\\theta\\}$, where $u_1-u_0=-4-(-0.08\\times29)=-1.68$ and $\\beta\\{(P_1-P_0)V_\\theta\\}=+3.2683$, so the net is $+1.5883$. In probability terms $p_1=\\Lambda(v_1-v_0)=\\Lambda(1.5883)\\approx0.8304$. Explaining the reversal needs only the continuation-value gain from resetting to state zero — a gain invisible in the current payoff — and no appeal to the word “dynamic.”'],
      ['因为 $\\beta=0.95$ 把更换当月的 $-4$ 摊到未来各月，所以当期差不再是 $-1.68$。',
       'Because $\\beta=0.95$ amortizes the replacement month’s $-4$ across future months, so the current gap is no longer $-1.68$.', false,
       '模型没有摊销机制：更换的 $u_1=-4$ 在更换当月一次性进入流支付。贴现作用于**未来**价值，不会改写当期的 $-4$，因此这个解释在记账层面就不成立。',
       'There is no amortization in the model: the replacement flow $u_1=-4$ enters the period payoff in the replacement month only. Discounting acts on **future** value and does not rewrite this period’s $-4$, so the explanation fails at the level of the accounting.'],
      ['因为状态 $29$ 在保留下是吸收态，经理对“被困住”的风险表现出风险厌恶。',
       'Because state 29 is absorbing under keep, and the manager is risk averse about being trapped there.', false,
       '偏好是期望贴现支付的线性泛函，不含风险厌恶。上界确实让保留停在 $29$，但这里的反转来自更换重置后的继续价值，而不是对风险的态度；引入风险厌恶等于换了一个模型。',
       'Preferences are a linear functional of expected discounted payoff and contain no risk aversion. The cap does make keeping stay at 29, but the reversal here comes from the continuation value after resetting, not from an attitude toward risk; adding risk aversion would change the model.'],
      ['因为 $-0.08\\times29=-2.32$ 只是记账约定，保留的实际流支付应当更高。',
       'Because $-0.08\\times29=-2.32$ is only a bookkeeping convention, and the true keep flow should be higher.', false,
       '$-0.08\\times29=-2.32$ 就是模型对保留流支付的设定。质疑它等于修改支付函数，而修改支付函数不是解释反转的方式——反转在没有修改设定时就已经出现。',
       'The value $-0.08\\times29=-2.32$ is exactly the model’s specified keep flow. Questioning it amounts to changing the payoff function, which is not an explanation of the reversal: the reversal already appears without changing any setting.']
    ]],
    ['q', {
      zh: '**10.4** 区分“冲击尺度归一化”与“更换把里程状态重置”这两个假设。',
      en: '**10.4** Distinguish the shock-scale normalization from an assumption that replacement resets the mileage state.'
    }, [
      ['尺度归一化把 I 型极值冲击的尺度固定为 $1$（把欧拉常数吸收进位置），它固定在**效用单位**上，是关于误差分布的技术归一化；重置是关于**技术与转移**的实质性假设，即 $P_1$ 把状态送回 $0$，原则上可以用转移记录检验。',
       'The scale normalization fixes the scale of the Type-I extreme-value shocks to $1$ (absorbing the Euler constant into the location). It fixes the **units of utility** and is a technical normalization of the error distribution. Resetting is a substantive statement about **technology and transitions**, namely that $P_1$ returns the state to zero, and it could in principle be examined against the transition record.', true,
       '两者在性质上不同。归一化出现是因为效用与冲击尺度只能识别到比值，所以必须选一个单位；它不是经验主张，因此不能被数据反驳，也不能被当作发现。重置则断言翻新发动机“如新”：若重建发动机的品质低于新机，$P_1$ 就不把状态放回 $0$，这时替换一个不同的 $P_1$ 会改变 Bellman 不动点、CCP 与反事实。前者影响价值到概率的映射，后者影响转移矩阵本身；把它们混同会让人把 $\\widehat{RC}$ 误读成美元金额。',
       'The two differ in kind. The normalization is needed because utility and the shock scale are identified only up to a ratio, so a unit must be chosen; it is not an empirical claim and therefore cannot be refuted by data or treated as a finding. Resetting instead asserts that a rebuilt engine is as good as new: if a rebuilt engine is of lower quality, then $P_1$ does not return the state to zero, and substituting a different $P_1$ changes the Bellman fixed point, the CCPs, and the counterfactual. The former affects the map from values to probabilities; the latter affects the transition matrix itself, and conflating them invites reading $\\widehat{RC}$ as a dollar figure.'],
      ['两者是同一件事：把冲击尺度设为 $1$ 就等价于让更换把里程重置为 $0$。',
       'They are the same thing: setting the shock scale to $1$ is equivalent to letting replacement reset mileage to zero.', false,
       '尺度归一化只涉及 $\\varepsilon$ 的分布，$P_1$ 完全不进入这个操作；两者在参数空间里是彼此独立的成分。把尺度设为 $1$ 不会给转移矩阵添加任何内容。',
       'The scale normalization concerns only the distribution of $\\varepsilon$; $P_1$ does not enter that operation at all. They are independent components of the parameter space, and setting the scale to $1$ adds nothing to the transition matrix.'],
      ['尺度归一化是可检验的实证限制，而重置假设只是测量单位的选择。',
       'The scale normalization is a testable empirical restriction, while the reset assumption is only a choice of measurement units.', false,
       '两者的角色正好相反。归一化是不可检验的单位选择（它定义了“效用指数单位”），而重置是被维护的、可用状态转移数据检验的技术假设。',
       'Their roles are exactly reversed. The normalization is an untestable choice of units (it defines the “utility-index” units), whereas resetting is a maintained technological assumption that can be examined with state-transition data.'],
      ['重置假设决定效用单位，尺度归一化决定状态空间的大小。',
       'The reset assumption determines the utility units, while the scale normalization determines the size of the state space.', false,
       '两个对应关系都错。状态空间由研究者的网格设定决定（这里是 $x\\in\\{0,1,\\ldots,29\\}$），与冲击尺度无关；效用单位由冲击归一化固定，与重置规则无关。',
       'Both mappings are wrong. The state space is set by the researcher’s grid (here $x\\in\\{0,1,\\ldots,29\\}$) and is unrelated to the shock scale; the utility units are fixed by the shock normalization and are unrelated to the reset rule.']
    ]],
    ['q', {
      zh: '**10.5** 解释为什么 Bellman 残差 $10^{-9}$ 在 $\\beta=0.95$ 与 $\\beta=0.9999$ 下的含义不同。',
      en: '**10.5** Explain why a Bellman residual of $10^{-9}$ has different meaning when $\\beta=0.95$ and when $\\beta=0.9999$.'
    }, [
      ["残差界 $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq\\frac{r(\\widetilde V)}{1-\\beta}$ 把同一个残差翻译成不同的价值误差界：$\\beta=0.95$ 时为 $\\frac{10^{-9}}{0.05}=2\\times10^{-8}$，$\\beta=0.9999$ 时为 $\\frac{10^{-9}}{10^{-4}}=10^{-5}$，后者宽松 $500$ 倍。",
       "The residual bound $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq\\frac{r(\\widetilde V)}{1-\\beta}$ translates the same residual into different value-error bounds: $\\frac{10^{-9}}{0.05}=2\\times10^{-8}$ at $\\beta=0.95$ and $\\frac{10^{-9}}{10^{-4}}=10^{-5}$ at $\\beta=0.9999$ — the latter is $500$ times looser.", true,
       "翻译的斜率就是 $\\frac{1}{1-\\beta}$，而 $1-\\beta$ 正是压缩模数到 $1$ 的距离。$\\beta$ 越接近 $1$，算子越接近不可压缩，同样的方程残差可以对应大得多的价值误差，进而移动 CCP 与决策。因此停机容差应按 $1-\\beta$ 缩放，而不是采用一个与 $\\beta$ 无关的绝对阈值：$\\beta=0.9999$ 下要把价值误差控制在 $10^{-8}$ 量级，残差本身必须小到 $10^{-12}$ 量级。",
       "The slope of that translation is $\\frac{1}{1-\\beta}$, and $1-\\beta$ is exactly the distance from the contraction modulus to one. The closer $\\beta$ is to one, the closer the operator is to being non-contractive, and the same equation residual can correspond to a much larger value error, which in turn moves CCPs and decisions. Stopping tolerances should therefore scale with $1-\\beta$ rather than use an absolute threshold independent of $\\beta$: at $\\beta=0.9999$, keeping value error near $10^{-8}$ requires a residual near $10^{-12}$."],
      ["在 $\\beta=0.9999$ 下界是 $\\frac{10^{-9}}{1-0.9999}=10^{-4}$。",
       "At $\\beta=0.9999$ the bound is $\\frac{10^{-9}}{1-0.9999}=10^{-4}$.", false,
       "算术错误：$1-0.9999=10^{-4}$，所以 $\\frac{10^{-9}}{10^{-4}}=10^{-5}$，不是 $10^{-4}$。把分母的指数算错会把界夸大十倍，掩盖 $\\beta$ 的真实影响。",
       "Arithmetic error: $1-0.9999=10^{-4}$, so $\\frac{10^{-9}}{10^{-4}}=10^{-5}$, not $10^{-4}$. Miscomputing the exponent of the denominator inflates the bound by a factor of ten and obscures the true effect of $\\beta$."],
      ['含义相同，因为残差本身是在 sup 范数下度量的绝对量。',
       'The meaning is the same, because the residual itself is an absolute quantity measured in the sup norm.', false,
       "残差确实是绝对的，但**价值误差界**要经过 $\\frac{1}{1-\\beta}$ 放大。忽略这个因子的实践后果是：在 $\\beta$ 接近 $1$ 时用宽松容差停机，并声称获得了高精度价值。",
       "The residual is indeed absolute, but the **value-error bound** is amplified by $\\frac{1}{1-\\beta}$. Ignoring that factor has a practical consequence: stopping with a loose tolerance when $\\beta$ is near one and then claiming high-accuracy values."],
      ['含义相同，因为残差界只取决于停机容差，与 $\\beta$ 无关。',
       'The meaning is the same, because the residual bound depends only on the stopping tolerance and not on $\\beta$.', false,
       '停机容差是我们选定的阈值，而界的斜率由 $\\beta$ 决定；两者是不同的对象。说“界与 $\\beta$ 无关”等于删去残差界命题中的分母。',
       'The stopping tolerance is a threshold we choose, while the slope of the bound is set by $\\beta$; these are different objects. Saying the bound is independent of $\\beta$ amounts to deleting the denominator from the residual-bound proposition.']
    ]],
    ['p', { zh: '**推导**', en: '**Derivation**' }],
    ['q', {
      zh: '**10.6** 从终身目标方程出发，在 I 型极值冲击下推导选择专项价值与整合 Bellman 方程。',
      en: '**10.6** Starting from the lifetime objective equation, derive the choice-specific values and the integrated Bellman equation under Type-I extreme-value shocks.'
    }, [
      ['由马尔可夫性与可加可分性，$V(x)=\\mathbb E[\\max_{d}\\{v_d(x)+\\varepsilon_d\\}]$，其中 $v_d(x)=u_d(x)+\\beta\\sum_{x\'}P_d(x,x\')V(x\')$；尺度为 $1$ 的独立 I 型极值冲击给出 $\\mathbb E[\\max_d\\{v_d+\\varepsilon_d\\}]=\\log\\sum_d\\exp\\{v_d\\}$（欧拉常数被吸收进位置归一化），于是 $V=\\log\\sum_d\\exp\\{v_d\\}$。',
       'Markovness plus additive separability give $V(x)=\\mathbb E[\\max_{d}\\{v_d(x)+\\varepsilon_d\\}]$ with $v_d(x)=u_d(x)+\\beta\\sum_{x\'}P_d(x,x\')V(x\')$; unit-scale independent Type-I extreme-value shocks give $\\mathbb E[\\max_d\\{v_d+\\varepsilon_d\\}]=\\log\\sum_d\\exp\\{v_d\\}$ (the Euler constant absorbed into the location), hence $V=\\log\\sum_d\\exp\\{v_d\\}$.', true,
       '推导分三步。第一步，把终身目标按“本期动作 + 下一状态”分解，用马尔可夫性把“从 $x\'$ 起的未来期望”替换为 $V(x\')$，得到 $v_d$。第二步，写出经理在观测到 $\\varepsilon$ 之后选择最大化 $v_d+\\varepsilon_d$，因此价值是**对冲击取期望的最大值** $\\mathbb E[\\max_d\\{\\cdot\\}]$。第三步，用极值分布的积分恒等式（max-stability）算出这个期望为 log-sum-exp，其中公共欧拉常数通过位置归一化被吸收。关键顺序是先最大化、再取期望。',
       'The derivation has three steps. First, split the lifetime objective into this period’s action plus the next state, and use Markovness to replace the expected future from $x\'$ by $V(x\')$, which yields $v_d$. Second, after observing $\\varepsilon$ the manager maximizes $v_d+\\varepsilon_d$, so the value is the **expectation of a maximum over shocks**, $\\mathbb E[\\max_d\\{\\cdot\\}]$. Third, the integral identity for extreme-value shocks (max-stability) evaluates that expectation as a log-sum-exp, with the common Euler constant absorbed by the location normalization. The crucial order is maximize first, then take the expectation.'],
      ['在 I 型极值下 $V(x)=\\max_d v_d(x)$，因为噪声的最优选择退化为确定性最大化。',
       'Under Type-I extreme value $V(x)=\\max_d v_d(x)$, because the optimal choice under noise degenerates to deterministic maximization.', false,
       '冲击在决策前被观测但不为零，所以期望最大值严格大于确定性的最大值：$\\log\\sum_d\\exp\\{v_d\\}>\\max_d v_d$。把整合价值写成 $\\max_d v_d$ 得到的是确定性动态规划，既不是本模型的 Bellman 方程，也会系统性地低估价值并给出零一策略。',
       'The shocks are observed before the decision but are not zero, so the expected maximum strictly exceeds the deterministic maximum: $\\log\\sum_d\\exp\\{v_d\\}>\\max_d v_d$. Writing the integrated value as $\\max_d v_d$ gives deterministic dynamic programming, which is not this model’s Bellman equation, systematically understates value, and returns a zero-one policy.'],
      ['必须假设冲击服从正态分布，才能得到 log-sum-exp 形式。',
       'The shocks must be normal for the log-sum-exp form to appear.', false,
       'log-sum-exp 恰恰来自 I 型极值（Gumbel）分布；正态冲击给出 probit 型选择概率，需要数值积分，没有这个闭式解。把分布来源说反会同时破坏 Bellman 方程与 CCP 的对应关系。',
       'The log-sum-exp form comes precisely from Type-I extreme-value (Gumbel) shocks; normal shocks give probit choice probabilities that require numerical integration and have no such closed form. Reversing the source of the form breaks both the Bellman equation and its correspondence with the CCPs.'],
      ['应当先对冲击取期望，再对动作最大化，即 $V(x)=\\max_d\\{u_d+\\beta PV+\\mathbb E\\varepsilon_d\\}$。',
       'One should first take the expectation over shocks and then maximize over actions, that is $V(x)=\\max_d\\{u_d+\\beta PV+\\mathbb E\\varepsilon_d\\}$.', false,
       '时序反了。经理在**观测到** $\\varepsilon_t$ 之后才选择动作，所以正确的对象是 $\\mathbb E[\\max_d\\{\\cdot\\}]$，而不是 $\\max_d\\mathbb E[\\cdot]$。交换顺序会丢掉冲击带来的平滑，并把随机策略重新变成零一策略。',
       'The timing is reversed. The manager chooses after **observing** $\\varepsilon_t$, so the correct object is $\\mathbb E[\\max_d\\{\\cdot\\}]$, not $\\max_d\\mathbb E[\\cdot]$. Swapping the order discards the smoothing produced by the shocks and turns the stochastic policy back into a zero-one policy.']
    ]],
    ['q', {
      zh: '**10.7** 证明 log-sum-exp 在 sup 范数下是非扩张的，然后完成 $J>2$ 个动作时压缩性命题的证明。',
      en: '**10.7** Prove that log-sum-exp is nonexpansive in the sup norm, then complete the proof of the contraction proposition for $J>2$ actions.'
    }, [
      ["令 $f(v)=\\log\\sum_{j=1}^{J}\\exp(v_j)$，取权重 $\\omega_j=\\frac{\\exp(w_j)}{\\sum_k\\exp(w_k)}$，则 $f(v)-f(w)=\\log\\sum_j\\omega_j\\exp(v_j-w_j)$ 被 $\\pm\\lVert v-w\\rVert_\\infty$ 夹住，故 $|f(v)-f(w)|\\leq\\lVert v-w\\rVert_\\infty$。再对每个动作用行随机性得 $|v_d(x;V)-v_d(x;W)|\\leq\\beta\\lVert V-W\\rVert_\\infty$，代入非扩张性即得 $\\lVert T_\\theta V-T_\\theta W\\rVert_\\infty\\leq\\beta\\lVert V-W\\rVert_\\infty$；$\\beta<1$ 与 Banach 定理给出唯一不动点。",
       "Let $f(v)=\\log\\sum_{j=1}^{J}\\exp(v_j)$ and take weights $\\omega_j=\\frac{\\exp(w_j)}{\\sum_k\\exp(w_k)}$. Then $f(v)-f(w)=\\log\\sum_j\\omega_j\\exp(v_j-w_j)$ is sandwiched by $\\pm\\lVert v-w\\rVert_\\infty$, so $|f(v)-f(w)|\\leq\\lVert v-w\\rVert_\\infty$. For every action, row stochasticity gives $|v_d(x;V)-v_d(x;W)|\\leq\\beta\\lVert V-W\\rVert_\\infty$, and nonexpansiveness then yields $\\lVert T_\\theta V-T_\\theta W\\rVert_\\infty\\leq\\beta\\lVert V-W\\rVert_\\infty$; $\\beta<1$ and Banach’s theorem give a unique fixed point.", true,
       'log-sum-exp 一步：由 $\\omega_j\\geq0$、$\\sum_j\\omega_j=1$，加权平均 $\\sum_j\\omega_j\\exp(v_j-w_j)$ 落在 $\\exp(-\\lVert v-w\\rVert_\\infty)$ 与 $\\exp(\\lVert v-w\\rVert_\\infty)$ 之间，取对数即得界。Bellman 一步：对任意状态 $x$ 与动作 $d$，$|\\sum_{x\'}P_d(x,x\')\\{V(x\')-W(x\')\\}|\\leq\\lVert V-W\\rVert_\\infty$ 由行随机性得到，乘以 $\\beta$ 后每个选择专项价值的改变都被同一上界控制。证明只用到 $J$ 个权重为非负且和为 $1$，因此对任意有限 $J$ 成立，$J>2$ 不改变任何一步。',
       'For log-sum-exp: since $\\omega_j\\geq0$ and $\\sum_j\\omega_j=1$, the weighted average $\\sum_j\\omega_j\\exp(v_j-w_j)$ lies between $\\exp(-\\lVert v-w\\rVert_\\infty)$ and $\\exp(\\lVert v-w\\rVert_\\infty)$, and taking logarithms gives the bound. For the Bellman step: for any state $x$ and action $d$, row stochasticity gives $|\\sum_{x\'}P_d(x,x\')\\{V(x\')-W(x\')\\}|\\leq\\lVert V-W\\rVert_\\infty$, and multiplying by $\\beta$ bounds the change in every choice-specific value by the same constant. The proof uses only that the $J$ weights are nonnegative and sum to one, so it holds for every finite $J$; $J>2$ changes no step.'],
      ['非扩张性需要 $f$ 可微且梯度范数不超过 $1$；由于 $\\nabla f=\\omega$ 的 $\\ell_1$ 范数恒为 $1$，结论只在 $J\\leq2$ 时成立。',
       'Nonexpansiveness requires $f$ to be differentiable with gradient norm at most one; since $\\lVert\\nabla f\\rVert_1=\\lVert\\omega\\rVert_1=1$ always, the conclusion holds only for $J\\leq2$.', false,
       '前半句的 $\\ell_1$ 观察是对的，但结论被误读：$\\lVert\\omega\\rVert_1=1$ 对**任意** $J$ 成立，而 sup 范数下非扩张性由 $\\ell_1$ 与 sup 的对偶关系给出，因此这个事实恰恰支持任意 $J$，而不是把它限制到 $J\\leq2$。',
       'The $\\ell_1$ observation is right but the conclusion misreads it: $\\lVert\\omega\\rVert_1=1$ holds for **every** $J$, and nonexpansiveness in the sup norm follows from the duality between $\\ell_1$ and sup, so this fact supports arbitrary $J$ rather than restricting it to $J\\leq2$.'],
      ['压缩模数是 $\\sum_d\\beta=\\beta J$，因此需要 $\\beta J<1$。',
       'The contraction modulus is $\\sum_d\\beta=\\beta J$, so $\\beta J<1$ is required.', false,
       "整合步骤中动作由 log-sum-exp 平滑地取平均，不会把 $\\beta$ 乘以动作数；模数始终是 $\\beta$。若模数真是 $\\beta J$，则动作多的模型需要 $\\beta<\\frac{1}{J}$，这与“$\\beta\\in(0,1)$ 即足够”的命题直接矛盾。",
       "The integration step averages actions smoothly through the log-sum-exp and does not multiply $\\beta$ by the number of actions; the modulus is always $\\beta$. If the modulus were truly $\\beta J$, models with many actions would need $\\beta<\\frac{1}{J}$, which directly contradicts the proposition that $\\beta\\in(0,1)$ suffices."],
      ['Banach 定理保证不动点存在但不保证唯一，唯一性需要额外假设。',
       'Banach’s theorem guarantees existence of a fixed point but not uniqueness, which needs an extra assumption.', false,
       '压缩映射在完备度量空间上同时给出存在性与唯一性，无需额外假设；有限维 sup 范数空间是完备的，转移为行随机时 $T_\\theta$ 把有限向量映到有限向量，条件齐备。',
       'A contraction on a complete metric space delivers existence and uniqueness together, with no extra assumption; a finite-dimensional sup-norm space is complete, and with row-stochastic transitions $T_\\theta$ maps finite vectors to finite vectors, so the conditions are met.']
    ]],
    ['q', {
      zh: '**10.8** 推导残差界，并计算残差 $10^{-9}$ 在 $\\beta\\in\\{0.95,0.99,0.9999\\}$ 处的界。',
      en: '**10.8** Derive the residual bound. Compute the bound for residual $10^{-9}$ at $\\beta\\in\\{0.95,0.99,0.9999\\}$.'
    }, [
      ["由 $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq\\lVert\\widetilde V-T_\\theta\\widetilde V\\rVert_\\infty+\\lVert T_\\theta\\widetilde V-T_\\theta V_\\theta\\rVert_\\infty\\leq r(\\widetilde V)+\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$，移项得 $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq\\frac{r(\\widetilde V)}{1-\\beta}$。残差 $10^{-9}$ 对应 $\\beta=0.95$ 时 $2\\times10^{-8}$、$\\beta=0.99$ 时 $10^{-7}$、$\\beta=0.9999$ 时 $10^{-5}$。",
       "From $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq\\lVert\\widetilde V-T_\\theta\\widetilde V\\rVert_\\infty+\\lVert T_\\theta\\widetilde V-T_\\theta V_\\theta\\rVert_\\infty\\leq r(\\widetilde V)+\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$, rearranging gives $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\leq\\frac{r(\\widetilde V)}{1-\\beta}$. A residual of $10^{-9}$ gives $2\\times10^{-8}$ at $\\beta=0.95$, $10^{-7}$ at $\\beta=0.99$, and $10^{-5}$ at $\\beta=0.9999$.", true,
       '推导只用三件事：加减 $T_\\theta\\widetilde V$、三角不等式、以及压缩不等式 $\\lVert T_\\theta\\widetilde V-T_\\theta V_\\theta\\rVert_\\infty\\leq\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$。数值来自 $1-\\beta=0.05$、$0.01$、$10^{-4}$，分别给出 $2\\times10^{-8}$、$10^{-7}$、$10^{-5}$。教材在 $\\beta=0.95$ 与 $\\beta=0.9999$ 处报告的正是这两个端点。',
       'The derivation uses exactly three ingredients: adding and subtracting $T_\\theta\\widetilde V$, the triangle inequality, and the contraction inequality $\\lVert T_\\theta\\widetilde V-T_\\theta V_\\theta\\rVert_\\infty\\leq\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$. The numbers come from $1-\\beta=0.05$, $0.01$, and $10^{-4}$, giving $2\\times10^{-8}$, $10^{-7}$, and $10^{-5}$. These are the two endpoints the book reports, at $\\beta=0.95$ and $\\beta=0.9999$.'],
      ['界是 $r(\\widetilde V)(1-\\beta)$，所以 $\\beta=0.9999$ 时界最小。',
       'The bound is $r(\\widetilde V)(1-\\beta)$, so it is smallest at $\\beta=0.9999$.', false,
       '方向写反了。若界随 $(1-\\beta)$ 缩小，$\\beta$ 接近 $1$ 反而更精确，这与“$\\beta$ 接近 $1$ 时精度更难保证”矛盾，也与推导中把 $\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$ 移到左边后得到的分母相反。',
       'The direction is reversed. If the bound shrank with $(1-\\beta)$, values would be more accurate as $\\beta$ approaches one, contradicting the fact that accuracy is harder to guarantee there and contradicting the denominator obtained after moving $\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty$ to the left side.'],
      ['三个 $\\beta$ 下的界相同，因为残差固定为 $10^{-9}$。',
       'The bound is the same at all three $\\beta$, because the residual is fixed at $10^{-9}$.', false,
       "固定的残差经过 $\\frac{1}{1-\\beta}$ 放大，界随 $\\beta$ 变化；$\\beta=0.9999$ 的界比 $\\beta=0.95$ 的界大 $500$ 倍。把残差与价值误差界当成同一个量，是这一章最危险的偷换。",
       "A fixed residual is amplified by $\\frac{1}{1-\\beta}$, so the bound varies with $\\beta$; the bound at $\\beta=0.9999$ is $500$ times the bound at $\\beta=0.95$. Treating the residual and the value-error bound as the same quantity is the most dangerous substitution in this chapter."],
      ["$\\beta=0.99$ 时界为 $\\frac{10^{-9}}{0.99}\\approx1.01\\times10^{-9}$。",
       "At $\\beta=0.99$ the bound is $\\frac{10^{-9}}{0.99}\\approx1.01\\times10^{-9}$.", false,
       '分母应为 $1-\\beta=0.01$，不是 $\\beta$。把 $1-\\beta$ 写成 $\\beta$ 会让界几乎等于残差，从而完全掩盖贴现对误差放大的作用；正确答案是 $10^{-7}$。',
       'The denominator is $1-\\beta=0.01$, not $\\beta$. Writing $\\beta$ for $1-\\beta$ makes the bound almost equal to the residual and completely hides the amplification of error by discounting; the correct value is $10^{-7}$.']
    ]],
    ['q', {
      zh: '**10.9** 推导含熵项的策略评价方程，并给出 $(I-\\beta P^p)^{-1}$ 的 Neumann 级数解释。',
      en: '**10.9** Derive the policy evaluation equation including the entropy term. Give the Neumann-series interpretation of $(I-\\beta P^p)^{-1}$.'
    }, [
      ['在策略 $p$ 下，状态的单期期望支付是 $\\sum_d p_d\\odot u_d+H(p)$，其中 $H(p)(x)=-\\sum_d p_d(x)\\log p_d(x)$ 来自极值冲击的期望贡献；于是 $V^p=\\sum_d p_d\\odot u_d+H(p)+\\beta P^pV^p$，其中 $P^p=\\sum_d p_d P_d$。由 $\\rho(\\beta P^p)\\leq\\beta<1$ 得 $V^p=(I-\\beta P^p)^{-1}\\{\\sum_d p_d\\odot u_d+H(p)\\}$，而 $(I-\\beta P^p)^{-1}=\\sum_{k\\geq0}\\beta^k(P^p)^k$ 把价值写成各期限期望单期支付的贴现和。',
       'Under policy $p$ the one-period expected payoff in a state is $\\sum_d p_d\\odot u_d+H(p)$ with $H(p)(x)=-\\sum_d p_d(x)\\log p_d(x)$ coming from the extreme-value shocks; hence $V^p=\\sum_d p_d\\odot u_d+H(p)+\\beta P^pV^p$ with $P^p=\\sum_d p_d P_d$. Since $\\rho(\\beta P^p)\\leq\\beta<1$, $V^p=(I-\\beta P^p)^{-1}\\{\\sum_d p_d\\odot u_d+H(p)\\}$, and $(I-\\beta P^p)^{-1}=\\sum_{k\\geq0}\\beta^k(P^p)^k$ writes value as the discounted sum of expected one-period payoffs across horizons.', true,
       '熵项出现在**评价**阶段而不是改进阶段：它是执行策略 $p$ 时冲击对单期期望支付的平均贡献，所以必须进入线性系统的右端。Neumann 级数则给出经济解释：第 $k$ 项 $\\beta^k(P^p)^k$ 用“$k$ 步之后仍在策略 $p$ 下”的状态分布给第 $k$ 期的期望支付加权，求和就是无限期流的贴现价值。级数收敛正是 $\\rho(\\beta P^p)<1$ 的含义，因此求逆与级数求和是同一算子的两种写法。',
       'The entropy term belongs to the **evaluation** stage, not the improvement stage: it is the average contribution of the shocks to the one-period expected payoff when policy $p$ is followed, so it must enter the right-hand side of the linear system. The Neumann series supplies the economic reading: the $k$-th term $\\beta^k(P^p)^k$ weights period-$k$ expected payoff by the state distribution after $k$ steps under policy $p$, and the sum is the discounted value of the infinite stream. Convergence of that series is exactly what $\\rho(\\beta P^p)<1$ means, so inverting and summing the series are two ways of writing the same operator.'],
      ['熵项只出现在策略改进里，策略评价方程中不应出现。',
       'The entropy term appears only in policy improvement and should not appear in policy evaluation.', false,
       '熵项是**执行**一个随机策略时冲击对单期期望支付的贡献，属于评价；改进阶段才会用 softmax 重新计算 $p$。把它删掉会系统性地低估随机策略的价值，并使评价出的 $V^p$ 与改进步骤不在同一条 Bellman 关系上。',
       'The entropy term is the contribution of the shocks to the one-period expected payoff when a stochastic policy is **executed**, so it belongs to evaluation; the improvement stage only recomputes $p$ with a softmax. Deleting it systematically understates the value of a stochastic policy and puts the evaluated $V^p$ on a different Bellman relation from the improvement step.'],
      ['Neumann 级数只在 $\\beta=1$ 时收敛，因此 $\\beta<1$ 时必须直接求逆。',
       'The Neumann series converges only at $\\beta=1$, so for $\\beta<1$ one must invert directly.', false,
       '恰好相反：$\\rho(\\beta P^p)<1$ 保证几何级数收敛，$\\beta=1$ 才会破坏收敛。直接求逆与级数求和是同一算子的两种写法，实现上按稀疏性选择，而不是按 $\\beta$ 选择。',
       'The opposite is true: $\\rho(\\beta P^p)<1$ guarantees convergence of the geometric series, and $\\beta=1$ is what would break it. Inverting directly and summing the series are two ways of writing the same operator, chosen in practice by sparsity rather than by $\\beta$.'],
      ['$P^p$ 依赖于支付参数 $\\theta$，所以策略评价不是线性系统。',
       'Because $P^p$ depends on the payoff parameters $\\theta$, policy evaluation is not a linear system.', false,
       '固定策略时，$P^p$ 由策略与转移法则决定，不随 $\\theta$ 变化，因此系统对 $V^p$ 是线性的。这个事实正是识别命题中“对固定策略，其价值对 $\\theta$ 仿射”的来源。',
       'With the policy fixed, $P^p$ is determined by the policy and the transition law and does not vary with $\\theta$, so the system is linear in $V^p$. That fact is exactly the source of the identification proposition’s statement that, for a fixed policy, value is affine in $\\theta$.']
    ]],
    ['q', {
      zh: '**10.10** 推导二元对数几率关系，并准确说明哪一层价值水平未被识别。',
      en: '**10.10** Derive the binary log-odds relation. State precisely which value level remains unidentified.'
    }, [
      ["$\\frac{p_1}{p_0}=\\frac{\\exp\\{v_1\\}}{\\exp\\{v_0\\}}$，取对数得 $\\log(\\frac{p_1}{p_0})=v_1-v_0$：分母在比值中约掉，所以对数几率**恰好**等于选择专项价值差。未被识别的是价值的**共同水平**——给所有 $v_d(x)$ 加同一个常数，或给所有 $V(x)$ 加同一个常数，都不改变任何选择概率与对数几率；这正是效用需要位置归一化的原因。",
       "$\\frac{p_1}{p_0}=\\frac{\\exp\\{v_1\\}}{\\exp\\{v_0\\}}$, so taking logarithms gives $\\log(\\frac{p_1}{p_0})=v_1-v_0$: the denominator cancels in the ratio, so the log odds **exactly** equal the choice-specific value difference. What is unidentified is the **common level** of value — adding one constant to all $v_d(x)$, or to all $V(x)$, changes no choice probability and no log odds; this is exactly why utility needs a location normalization.", true,
       '比值消去了 $\\sum_j\\exp\\{v_j\\}$，因此可识别的是差、不是水平：任何共同平移都给出同一组概率，故绝对效用水平不可识别。冲击尺度已由归一化固定，$\\beta$ 也不能仅凭这些概率识别；所以正确的表述是“相对选择专项价值可识别，绝对水平与贴现不可识别”。',
       'The ratio cancels $\\sum_j\\exp\\{v_j\\}$, so what is identified is the difference, not the level: any common shift produces the same probabilities, hence the absolute utility level is unidentified. The shock scale is already fixed by normalization, and $\\beta$ is not identified from these probabilities alone, so the correct statement is that relative choice-specific values are identified while the absolute level and the discount factor are not.'],
      ['对数几率给出 $v_1$ 与 $v_0$ 的水平，因此效用水平也被识别。',
       'The log odds deliver the levels of $v_1$ and $v_0$, so the utility level is identified as well.', false,
       '比值中分母被约掉，只留下差；任何共同平移都保持同一组概率。说水平被识别等于宣称一个不可观测的常数可以被观测等价类确定，这在数学上不成立。',
       'The denominator cancels in the ratio, leaving only the difference; any common shift leaves the same probabilities. Claiming the level is identified asserts that an unobservable constant is pinned down by an observational equivalence class, which is impossible.'],
      ['只有价值差的符号可识别，差值的大小没有信息。',
       'Only the sign of the value difference is identified; its magnitude carries no information.', false,
       "logit 映射是严格单调的，概率的大小直接给出差的大小：在给定尺度归一化下，$v_1-v_0=\\log(\\frac{p_1}{p_0})$ 的数值被识别，不只是符号。",
       "The logit map is strictly increasing, so the magnitude of the probabilities directly delivers the magnitude of the difference: under the scale normalization, the number $v_1-v_0=\\log(\\frac{p_1}{p_0})$ is identified, not merely its sign."],
      ['分母 $\\sum_j\\exp\\{v_j\\}$ 的绝对水平是可识别的，因为它出现在 $p_d$ 中。',
       'The absolute level of the denominator $\\sum_j\\exp\\{v_j\\}$ is identified because it appears in $p_d$.', false,
       '分母在比值里被约掉，正是它导致水平不可识别；谈论“分母的水平”是把一个不可识别的对象当成已识别的量。可以与尺度归一化对照：归一化选取的是单位，不是水平。',
       'The denominator cancels in the ratio, and that cancellation is precisely why the level is unidentified; speaking of “the level of the denominator” treats an unidentified object as identified. Compare the scale normalization: what it selects is a unit, not a level.']
    ]],
    ['q', {
      zh: '**10.11** 证明不变分布 $\\mu$ 给出长期更换率 $\\mu^{\\top}p_1$。',
      en: '**10.11** Show that an invariant distribution $\\mu$ gives long-run replacement rate $\\mu^{\\top}p_1$.'
    }, [
      ['若 $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$ 且 $\\sum_x\\mu(x)=1$，其中 $P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1$，则 $X_t\\sim\\mu$ 蕴含 $X_{t+1}\\sim\\mu$，于是任一期更换概率为 $\\sum_x\\mu(x)p_1(x)=\\mu^{\\top}p_1$；对不可约非周期有限链，遍历定理给出更换月份的经验频率几乎必然收敛到该值。',
       'If $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$ with $\\sum_x\\mu(x)=1$, where $P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1$, then $X_t\\sim\\mu$ implies $X_{t+1}\\sim\\mu$, so the replacement probability in any period is $\\sum_x\\mu(x)p_1(x)=\\mu^{\\top}p_1$; for an irreducible aperiodic finite chain the ergodic theorem makes the empirical frequency of replacement months converge to this value almost surely.', true,
       '证明的关键是把“策略”与“转移”分开：$p_1(x)$ 是状态内的选择概率，$P^{\\pi}$ 把选择概率与动作专项转移合成为状态转移；平稳性把这个条件概率在长期状态分布上平均。由此得到的 $\\mu^{\\top}p_1$ 是**模型平稳对象**，它把拟合策略在不变分布上平均，与把观测动作在已实现样本分布上平均得到的样本比例不是同一个量。',
       'The key is to separate the policy from the transition: $p_1(x)$ is the within-state choice probability, $P^{\\pi}$ combines choice probabilities with action-specific transitions into a state transition, and stationarity averages that conditional probability over the long-run state distribution. The resulting $\\mu^{\\top}p_1$ is a **model stationary object** that averages the fitted policy over the invariant distribution; it is not the sample fraction obtained by averaging observed actions over the realized sample distribution.'],
      ['因为 $\\mu$ 是平稳分布，$p_1(x)$ 必须在所有 $x$ 上相等，故 $\\mu^{\\top}p_1=p_1$。',
       'Because $\\mu$ is stationary, $p_1(x)$ must be the same at every $x$, so $\\mu^{\\top}p_1=p_1$.', false,
       '平稳性是对状态分布的要求，不对策略施加任何常数限制。$p_1(x)$ 随里程变化正是模型的内容；长期率是加权平均，而不是某个单点值。',
       'Stationarity constrains the state distribution, not the policy, and imposes no constancy. That $p_1(x)$ varies with mileage is the content of the model; the long-run rate is a weighted average, not a single-state value.'],
      ['$\\mu^{\\top}p_1$ 就是原始样本中更换所占的比例，因为两者都度量更换频率。',
       'The quantity $\\mu^{\\top}p_1$ is the sample fraction of replacements, since both measure a replacement frequency.', false,
       '一个是模型不变分布下的拟合策略平均，一个是已实现样本分布上的观测动作平均；权重与对象都不同。把两者当作同一量的两种估计，是本章反复提醒的误读。',
       'One averages the fitted policy over the model’s invariant distribution and the other averages observed actions over the realized sample distribution; both the weights and the objects differ. Treating them as two estimates of one quantity is the misreading this chapter warns about repeatedly.'],
      ['要计算 $\\mu^{\\top}p_1$ 必须先重新求解 Bellman 方程，因为 $\\mu$ 依赖价值函数。',
       'Computing $\\mu^{\\top}p_1$ requires re-solving the Bellman equation first, because $\\mu$ depends on the value function.', false,
       '给定策略与转移后，$\\mu$ 只是一个线性系统的解，不需要再解 Bellman 方程；只有**改变原始参数**（例如更换成本）时才必须重新求解不动点与 CCP。把“给定策略下求 $\\mu$”与“改变参数后重解策略”混为一谈，会误判整个计算流程。',
       'Given the policy and the transitions, $\\mu$ is just the solution of a linear system and no further Bellman solve is needed; only **changing the primitives** (for example the replacement cost) forces a new fixed point and new CCPs. Conflating “find $\\mu$ under a given policy” with “re-solve after changing primitives” misreads the whole computational pipeline.']
    ]],
    ['p', { zh: '**计算与可复现性**', en: '**Computation and reproducibility**' }],
    ['q', {
      zh: '**10.12** 运行 `tests/python/test_ch13_recursive_choice.py`。把每个测试对应到本章的一个数学条件。',
      en: '**10.12** Run `tests/python/test_ch13_recursive_choice.py`. Match each test to a mathematical condition in this chapter.'
    }, [
      ['`test_transition_validation` 对应 $P_d$ 行随机；`test_one_state_closed_form` 对应 Bellman 残差定义与单状态闭式解；`test_ccps_add_up_and_match_one_state_softmax` 对应 CCP 的 softmax 公式与归一；`test_bellman_residual_and_policy_transition` 对应 $\\lVert T_\\theta V-V\\rVert_\\infty$ 与 $P^{\\pi}$ 行和为 $1$；`test_tightening_stabilizes_policy_and_value` 对应压缩性与残差界。',
       '`test_transition_validation` matches row-stochastic $P_d$; `test_one_state_closed_form` matches the Bellman-residual definition and the one-state closed form; `test_ccps_add_up_and_match_one_state_softmax` matches the softmax CCP formula and normalization; `test_bellman_residual_and_policy_transition` matches $\\lVert T_\\theta V-V\\rVert_\\infty$ and row sums of $P^{\\pi}$ equal to one; `test_tightening_stabilizes_policy_and_value` matches the contraction property and the residual bound.', true,
       "逐一对应：行随机性是压缩性命题的第一个条件，测试用故意破坏行和的坏矩阵检验校验器；单状态闭式解把 $V$ 写成 $\\frac{\\log\\sum_d\\exp\\{u_d\\}}{1-\\beta}$ 并断言残差小于 $2\\times10^{-13}$；CCP 测试断言 softmax 权重与列归一；残差与策略转移测试同时断言 $\\lVert T_\\theta V-V\\rVert_\\infty<2\\times10^{-12}$ 与 $P^{\\pi}$ 行和为 $1$；收紧容差测试检验价值与策略在容差收紧后稳定，对应残差界与压缩性。注意这些断言都是**数值容差**，不是识别限制。",
       "One by one: row stochasticity is the first condition of the contraction proposition, and the test exercises the validator with a deliberately broken matrix; the one-state closed form writes $V=\\frac{\\log\\sum_d\\exp\\{u_d\\}}{1-\\beta}$ and asserts a residual below $2\\times10^{-13}$; the CCP test asserts softmax weights and column normalization; the residual-and-policy-transition test asserts both $\\lVert T_\\theta V-V\\rVert_\\infty<2\\times10^{-12}$ and unit row sums of $P^{\\pi}$; and the tightening test checks that value and policy stabilize as the tolerance tightens, which is the residual bound and contraction property at work. Note that these assertions are **numerical tolerances**, not identifying restrictions."],
      ['这些测试检验的是 $\\beta$ 的识别与里程状态是否充分。',
       'These tests examine identification of $\\beta$ and whether mileage is a sufficient state.', false,
       '测试不涉及识别：它们在给定 $\\beta$、支付与转移的条件下检验递推的数值组织。$\\beta$ 在测试里是被固定赋值的（$0.9$、$0.8$、$0.95$、$0.92$），不是被估计的对象；状态充分性是经验主张，测试更无法回答。',
       'The tests do not concern identification: they check the numerical organization of the recursion given $\\beta$, payoffs, and transitions. In the tests $\\beta$ is assigned ($0.9$, $0.8$, $0.95$, $0.92$) rather than estimated, and state sufficiency is an empirical claim the tests cannot address.'],
      ['`test_tightening_stabilizes_policy_and_value` 检验的是优化器对 $\\theta$ 的收敛。',
       '`test_tightening_stabilizes_policy_and_value` checks an optimizer’s convergence in $\\theta$.', false,
       '该测试固定支付参数、只收紧内层求解容差，比较 $\\text{tol}=10^{-9}$ 与 $\\text{tol}=10^{-12}$ 下的价值与策略，属于内层求解的稳定性检验；这里没有外层优化。',
       'That test holds the payoff parameters fixed and only tightens the inner solve tolerance, comparing value and policy at $\\text{tol}=10^{-9}$ and $\\text{tol}=10^{-12}$; it is an inner-solve stability check, with no outer optimization involved.'],
      ['`test_transition_validation` 检验的是对数几率等式。',
       '`test_transition_validation` checks the log-odds identity.', false,
       '它检验转移矩阵是否行随机，并用一个把 $P_{0,0,0}$ 减去 $0.01$ 的坏矩阵确认校验器会报错，与 CCP 的对数几率等式无关；对数几率属于选择概率层面。',
       'It checks that transition matrices are row stochastic and confirms the validator rejects a bad matrix with $P_{0,0,0}$ reduced by $0.01$; it has nothing to do with the log-odds identity, which lives at the level of choice probabilities.']
    ]],
    ['q', {
      zh: '**10.13** 从 `code/textbook/scripts/make_core_figures.py` 复现动态更换图，并核对正文报告的状态 $0$ 与状态 $29$ 的数值。',
      en: '**10.13** Reproduce the dynamic-replacement figure from `code/textbook/scripts/make_core_figures.py`. Verify the state $0$ and state $29$ values reported in the text.'
    }, [
      ['应核对：状态 $0$ 的当期支付差 $-4$、选择专项价值差 $-3.5992$、$p_1=0.0266$；状态 $29$ 的保留支付 $-2.32$、更换支付 $-4$（当期差 $-1.68$）、选择专项价值差 $+1.5883$、$p_1=0.8304$。总价值差在状态 $14$ 与 $15$ 之间穿过零点，对应 $0.4862$ 与 $0.5207$。',
       'The values to verify are: at state $0$ a current payoff gap of $-4$, a choice-specific value difference of $-3.5992$, and $p_1=0.0266$; at state $29$ a keep payoff of $-2.32$, a replace payoff of $-4$ (current gap $-1.68$), a choice-specific value difference of $+1.5883$, and $p_1=0.8304$. The total value difference crosses zero between states $14$ and $15$, with probabilities $0.4862$ and $0.5207$.', true,
       '状态 $0$ 的当期差是 $u_1-u_0=-4-0=-4$；状态 $29$ 的当期差是 $-4-(-0.08\\times29)=-4+2.32=-1.68$。选择专项价值差把 $\\beta(P_1-P_0)V_\\theta$ 计入，因此在 $29$ 处翻转符号，而在状态 $14$ 与 $15$ 之间穿过零点时最优随机策略没有不连续，因为暂态冲击把决策平滑了。所有这些量都来自 $\\beta=0.95$、30 个状态、效用指数单位的教学设定。',
       'At state $0$ the current gap is $u_1-u_0=-4-0=-4$; at state $29$ it is $-4-(-0.08\\times29)=-4+2.32=-1.68$. The choice-specific difference includes $\\beta(P_1-P_0)V_\\theta$, so it flips sign at $29$, and nothing discontinuous happens to the optimal stochastic policy at the zero crossing between states $14$ and $15$ because the transitory shocks smooth the decision. All of these quantities come from the teaching specification with $\\beta=0.95$, 30 states, and utility-index units.'],
      ['状态 $29$ 的当期支付差是 $+1.5883$，因此只看当期支付就能判断更换。',
       'The current payoff gap at state $29$ is $+1.5883$, so the current payoff alone justifies replacement.', false,
       '$+1.5883$ 是**选择专项价值差**，当期支付差是 $-1.68$。把两者混同会抹掉本章要讲的继续价值机制，也会得出“静态比较足够”的错误结论。',
       'The number $+1.5883$ is the **choice-specific value difference**; the current payoff gap is $-1.68$. Conflating them erases the continuation-value mechanism this chapter is about and yields the false conclusion that a static comparison suffices.'],
      ['状态 $0$ 的更换概率应为 $0.5$，因为两个动作的支付都是负数。',
       'The replacement probability at state $0$ should be $0.5$ because both payoffs are negative.', false,
       '概率由选择专项价值差决定，状态 $0$ 处该差为 $-3.5992$，对应 $p_1=0.0266$。支付的绝对符号不决定概率水平：两个动作都为负时仍可以强烈偏向其中一个。',
       'The probability is driven by the choice-specific value difference, which at state $0$ is $-3.5992$ and gives $p_1=0.0266$. The absolute sign of the payoffs does not set the probability level: two negative payoffs can still favor one action strongly.'],
      ['图只是示意的，不必与正文报告的数值一致。',
       'The figure is illustrative and need not agree with the numbers reported in the text.', false,
       '图的纵轴就是 $u_1-u_0$ 与 $v_1-v_0$，正文数值是同一组计算的对象；不一致说明脚本、参数或停机容差被改动。复现的意义正在于让图与数共享同一个数值记录。',
       'The figure’s axes are exactly $u_1-u_0$ and $v_1-v_0$, and the text’s numbers are objects of the same computation; a disagreement means the script, parameters, or stopping tolerance were changed. Reproduction matters precisely because figure and numbers must share one numerical record.']
    ]],
    ['q', {
      zh: '**10.14** 从三个不同的初始价值向量求解教学模型，画出残差路径，并验证收敛到同一个不动点。',
      en: '**10.14** Solve the teaching model from three initial value vectors. Plot the residual paths and verify convergence to the same fixed point.'
    }, [
      ["由压缩性命题，$T_\\theta$ 在 sup 范数下以 $\\beta=0.95$ 为模收缩，Banach 定理给出唯一不动点；从任意有限初值出发，残差应以几何速率 $0.95^k$ 衰减到停机容差，三条路径最终落到同一个 $V_\\theta$（逐元素差异在容差内），并可用 $\\frac{r}{1-\\beta}$ 把最终残差翻译成价值误差界。",
       "By the contraction proposition, $T_\\theta$ contracts in the sup norm with modulus $\\beta=0.95$, and Banach’s theorem gives a unique fixed point; from any finite starting vector the residual decays geometrically at rate $0.95^k$ down to the stopping tolerance, the three paths land on the same $V_\\theta$ (elementwise differences within tolerance), and $\\frac{r}{1-\\beta}$ translates the final residual into a value-error bound.", true,
       '唯一性不依赖初值，只依赖有限状态、行随机转移、有界支付与 $\\beta<1$；不同初值改变的是迭代步数，不是极限。残差路径在对数坐标下的斜率由 $\\beta$ 决定，因此它同时是“实现确实在做压缩迭代”的诊断；若斜率明显偏离 $\\beta$，应检查实现而不是数据。',
       'Uniqueness does not depend on the starting vector; it depends only on finite states, row-stochastic transitions, bounded payoffs, and $\\beta<1$. Different starting vectors change the number of iterations, not the limit. The slope of the residual path on a log scale is set by $\\beta$, so it doubles as a diagnostic that the implementation really performs a contraction iteration; a slope far from $\\beta$ points to the implementation, not the data.'],
      ['不同初值会收敛到不同的不动点，因为 Bellman 方程是非线性的。',
       'Different starting vectors converge to different fixed points because the Bellman equation is nonlinear.', false,
       'log-sum-exp 确实非线性，但它同时是压缩的；非线性不等于多不动点，压缩性恰恰排除多解。把“非线性”当作多解的许可证是常见的推理错误。',
       'The log-sum-exp is indeed nonlinear, but it is also a contraction; nonlinearity does not imply multiple fixed points, and contraction rules them out. Treating “nonlinear” as a license for multiple solutions is a common inference error.'],
      ['残差可能停在一个正常数上，因为 log-sum-exp 不可微。',
       'The residual may stall at a positive constant because log-sum-exp is not differentiable.', false,
       'log-sum-exp 处处光滑，其梯度是 softmax 权重；只要容差与迭代预算足够，残差会降到声明阈值以下，否则程序必须报告未收敛，而不是把停滞当作模型性质。',
       'The log-sum-exp is smooth everywhere, with softmax weights as its gradient; given a sufficient tolerance and iteration budget the residual falls below the declared threshold, and otherwise the program must report non-convergence rather than presenting a stall as a model property.'],
      ['残差路径会先上升再下降，因为价值迭代的误差被 $\\beta$ 放大。',
       'The residual path rises before it falls, because value-iteration error is amplified by $\\beta$.', false,
       '压缩性给出 $\\lVert V^{k+1}-V_\\theta\\rVert_\\infty\\leq\\beta\\lVert V^k-V_\\theta\\rVert_\\infty$，因此价值误差单调不增，残差也随迭代下降。若观察到先升后降，应检查实现、初值量级或容差处理。',
       'Contraction gives $\\lVert V^{k+1}-V_\\theta\\rVert_\\infty\\leq\\beta\\lVert V^k-V_\\theta\\rVert_\\infty$, so the value error is monotone nonincreasing and the residual falls with iteration. An observed rise-then-fall pattern points to the implementation, the scale of the starting vector, or the tolerance handling.']
    ]],
    ['q', {
      zh: '**10.15** 把确定性的保留转移改成“有 $0.2$ 的概率里程不增加、有 $0.8$ 的概率增加一个状态”，重新计算策略并解释变化。',
      en: '**10.15** Replace the deterministic keep transition with probabilities $0.2$ of no mileage increase and $0.8$ of a one-state increase. Recompute the policy and explain the change.'
    }, [
      ["保留下的期望里程增量从 $1$ 降到 $0.2\\times0+0.8\\times1=0.8$，车辆老化变慢，整个价值函数上升——但**重置状态 $0$ 的价值上升得更多**。因为更换把车送回状态 $0$，其选择专项价值 $v_1=u_1+\\beta V_\\theta(0)$ 大幅提高，而在除最低两个状态外的大多数状态上，保留的选择专项价值提高得更少；于是 $v_1-v_0$ 在 30 个状态中的 28 个上升，更换倾向**上升**（只在状态 $0$、$1$ 略降），政策阈值（$p_1=0.5$ 的位置）从状态 $\\frac{14}{15}$ 之间移到 $\\frac{13}{14}$ 之间，即向**更低**里程移动。",
       "The expected mileage increment under keep falls from $1$ to $0.2\\times0+0.8\\times1=0.8$, so buses age more slowly and the whole value function rises — but it rises **more at the reset state 0**. Because replacement sends the bus to state 0, its choice-specific value $v_1=u_1+\\beta V_\\theta(0)$ gains a lot, while the keep value gains less at all but the two lowest states; hence $v_1-v_0$ rises in 28 of the 30 states, replacement propensity **rises** (falling only slightly at states $0$ and $1$), and the $p_1=0.5$ threshold moves from between states $\\frac{14}{15}$ to between states $\\frac{13}{14}$ — that is, to **lower** mileage.", true,
       '正确。更慢的劣化当然抬高保留的价值，但它**同时**抬高重置后所处状态的价值；更换正是“付 $u_1=-4$ 直接跳到状态 $0$”，所以 $v_1=u_1+\\beta V_\\theta(0)$ 的增量（由 $V_\\theta(0)$ 从约 $-7.4763$ 升到约 $-6.4299$ 决定）压过了大多数状态上保留价值的增量，$v_1-v_0$ 因此上升、$p_1(x)$ 上升，$p_1=0.5$ 的阈值下移。这正是把**转移法则**当作模型一部分的敏感性检验：改变 $P_0$ 会改变最优策略本身（以及阈值位置），而不只是数值噪声。但方向不能只从“老化更慢所以更该保留”推出——必须把重置状态的继续价值一并算入，否则会把符号弄反。',
       'Correct. Slower deterioration does raise the value of keeping, but it also raises the value of the state to which replacement returns. Replacement pays $u_1=-4$ and jumps straight to state $0$, so its choice-specific value $v_1=u_1+\\beta V_\\theta(0)$ gains more (driven by $V_\\theta(0)$ rising from about $-7.4763$ to about $-6.4299$) than the keep value gains at most states; hence $v_1-v_0$ rises, $p_1(x)$ rises, and the $p_1=0.5$ threshold moves down. This is exactly what a sensitivity check on the **transition law** is for: changing $P_0$ changes the optimal policy itself (and the threshold location), not merely numerical noise. But the direction cannot be read off “slower aging, so keeping is better” alone — the continuation value of the reset state has to be included, or the sign comes out backwards.'],
      ['策略不变，因为里程增量的均值仍为 $1$。',
       'The policy is unchanged because the mean mileage increment is still $1$.', false,
       '新转移的期望增量是 $0.8$，不是 $1$；即使均值相同，二阶矩不同也会改变价值，但这里连均值都变了。把“概率化”当成“均值不变”是读题错误。',
       'The new transition’s expected increment is $0.8$, not $1$; even with the same mean, a different second moment would change value, but here even the mean changes. Reading “randomized” as “mean-preserving” misreads the exercise.'],
      ['更换概率上升，因为不确定性增加会促使经理重置状态。',
       'Replacement becomes more likely because greater uncertainty pushes the manager to reset the state.', false,
       '模型不含不确定性厌恶，偏好是期望的线性泛函，所以“不确定性促使重置”这个理由不成立。但要注意：该选项的**方向判断其实是对的**——更换倾向确实上升（见正确选项）。上升的原因是重置状态 $0$ 的继续价值随更慢的劣化而提高，而不是任何对风险或不确定性的态度；把“不确定性”本身当成推动更换的力量，是在模型外部引入偏好。',
       'The model has no aversion to uncertainty; preferences are linear in expectations, so “uncertainty pushes the manager to reset” is not the mechanism. Note, however, that this option’s **direction is actually right** — replacement propensity does rise (see the correct option). It rises because the continuation value of the reset state 0 increases when deterioration slows, not because of any attitude toward risk or uncertainty. Treating “uncertainty” as a force that pushes toward replacement imports a preference from outside the model.'],
      ['logit 形式失效，因为 $P_0$ 不再是确定性转移。',
       'The logit form breaks because $P_0$ is no longer a deterministic transition.', false,
       'logit 形式只来自冲击分布，与 $P_0$ 是否为确定性无关；随机化的 $P_0$ 仍是行随机矩阵，压缩性命题的条件不变，Bellman 方程的形式也不变。',
       'The logit form comes only from the shock distribution and is unrelated to whether $P_0$ is deterministic; a randomized $P_0$ is still row stochastic, the conditions of the contraction proposition are unchanged, and the Bellman equation keeps its form.']
    ]],
    ['q', {
      zh: '**10.16** 把上界从 $29$ 移到 $39$，保持支付公式不变。比较共同状态上的更换概率，并指出旧上界在何处起了作用。',
      en: '**10.16** Move the upper cap from 29 to 39 while holding the payoff formula fixed. Compare replacement probabilities on the common states and identify where the old cap mattered.'
    }, [
      ['旧设定里状态 $29$ 在保留下是吸收态，继续价值被“永久支付 $-2.32$”压低；上界移到 $39$ 后，保留会一路推到流支付 $-0.08\\times39=-3.12$ 的长期状态，高状态区的继续价值更低，因此状态 $29$ 及其附近的更换概率**上升**；低里程状态几乎不变，因为差异被 $\\beta$ 反复贴现后已经很小。',
       'In the old specification state $29$ is absorbing under keep, so continuation value is depressed by paying $-2.32$ forever; with the cap at $39$, keeping pushes on to the long-run state with flow $-0.08\\times39=-3.12$, high-state continuation values fall, and replacement probabilities at and near state $29$ **rise**; low-mileage states barely move, because the difference is repeatedly discounted.', true,
       '上界是实质性假设而不是细节：它决定了状态 $29$ 附近的继续价值，从而决定那里的更换概率。比较共同状态时可以预期“越靠近旧上界，差异越大”，这正是判断旧上界在哪里起作用的诊断。把上界当作“只为让例子变小”的技术选择，会漏掉它通过 $P_0V_\\theta$ 对所有状态施加的前向反馈。',
       'The cap is a substantive assumption, not a detail: it sets continuation values near state $29$ and therefore the replacement probabilities there. Comparing common states, the difference should grow as the state approaches the old cap — exactly the diagnostic for where the old cap mattered. Treating the cap as a technical device for keeping the example small misses the forward feedback it exerts on every state through $P_0V_\\theta$.'],
      ['共同状态上的更换概率完全不变，因为支付公式与动作转移都没有改。',
       'Replacement probabilities on the common states are unchanged because neither the payoff formula nor the action transitions changed.', false,
       '价值是前向的：改变状态 $30$ 至 $39$ 的支付与转移会通过 $P_0V_\\theta$ 反馈到状态 $0$ 至 $29$，所以共同状态上的价值与概率都会变。只看共同状态自身的方程会漏掉这个反馈。',
       'Value looks forward: changing payoffs and transitions at states $30$ through $39$ feeds back into states $0$ through $29$ through $P_0V_\\theta$, so values and probabilities change on the common states too. Looking only at the common states’ own equations misses that feedback.'],
      ['所有状态的更换概率都按同一比例上升。',
       'Replacement probabilities rise in the same proportion at every state.', false,
       '反馈强度随距离与贴现衰减，变化不是等比例的：低状态几乎不动，高状态变化最大。把上界的影响说成统一的比例位移，会掩盖“上界主要在顶端起作用”这一结论。',
       'Feedback strength decays with distance and discounting, so the change is not proportional: low states barely move while high states change most. Describing the cap’s effect as a uniform proportional shift hides the conclusion that the cap matters mainly at the top.'],
      ['低里程状态的更换概率下降，因为模型里出现了更多“坏”状态。',
       'Replacement probabilities fall at low-mileage states because more “bad” states now exist.', false,
       '更多更糟的高状态只会提高不更换的代价，方向是提高高状态区的更换概率；低状态的变化幅度很小，更不会反向。方向论证需要沿着 $P_0V_\\theta$ 的反馈链，而不是凭“状态更多”这样的措辞。',
       'More and worse high states only raise the cost of keeping, which pushes replacement probabilities up in the high-state region; low states move very little and certainly not in the opposite direction. Any directional claim must follow the feedback chain in $P_0V_\\theta$, not the phrase “more states.”']
    ]],
    ['q', {
      zh: '**10.17** 复现模拟反事实表，核对每一行的不变分布残差，并在输出中保留 `SIMULATED DATA` 标签。',
      en: '**10.17** Reproduce the simulated counterfactual table. Verify the invariant-distribution residual for every row and preserve the `SIMULATED DATA` label in the output.'
    }, [
      ['对每一行（更换成本 $3.2$、$4.0$、$4.8$），先用新成本重解 Bellman 方程与 CCP，形成 $P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1$，再解 $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$、$\\sum_x\\mu(x)=1$，并核对 $\\lVert\\mu^{\\top}P^{\\pi}-\\mu^{\\top}\\rVert$ 在声明容差内。表中 $p_1(0)=0.0534,0.0266,0.0130$；平稳更换率 $0.1586,0.1303,0.1113$；平均状态 $3.468,4.115,4.717$，输出必须保留 `SIMULATED DATA` 标签。',
       'For each row (replacement cost $3.2$, $4.0$, $4.8$), re-solve the Bellman equation and CCPs with the new cost, form $P^{\\pi}=\\operatorname{diag}(p_0)P_0+\\operatorname{diag}(p_1)P_1$, then solve $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$ with $\\sum_x\\mu(x)=1$ and verify that $\\lVert\\mu^{\\top}P^{\\pi}-\\mu^{\\top}\\rVert$ is within the declared tolerance. The table reports $p_1(0)=0.0534,0.0266,0.0130$, stationary replacement rates $0.1586,0.1303,0.1113$, and mean states $3.468,4.115,4.717$; the output must keep the `SIMULATED DATA` label.', true,
       '每一步都不可跳过：成本改变移动 Bellman 不动点，不动点移动改变 CCP，CCP 改变改变诱导转移与不变分布，因此“冻结旧策略”会得到错误的平稳率。保留 `SIMULATED DATA` 是因为这些量不是 Madison 数据的估计，去掉标签会把教学机制误当成实证结果。',
       'No step may be skipped: a cost change moves the Bellman fixed point, the fixed point moves the CCPs, and the CCPs change the induced transition matrix and invariant distribution, so “freezing the old policy” yields the wrong stationary rate. The `SIMULATED DATA` label must stay because these quantities are not estimates from the Madison records; dropping it turns a teaching mechanism into an apparent empirical finding.'],
      ['可以直接用旧策略与新成本的当期支付差计算平稳更换率，不必重新求解。',
       'One can compute the stationary replacement rate directly from the old policy and the new cost’s current payoff gap, without re-solving.', false,
       '旧策略在新成本下一般不再最优；用旧 CCP 形成的 $P^{\\pi}$ 得到的是“被冻结策略”的平稳率，不是模型的反事实。这正是教材强调“旧策略不能被冻结”的原因。',
       'The old policy is generally no longer optimal at the new cost; the $P^{\\pi}$ built from old CCPs gives the stationary rate of a **frozen policy**, not the model’s counterfactual. This is exactly why the text insists the old policy cannot be held fixed.'],
      ['只需核对每行的更换概率落在 $[0,1]$ 内，不必检查不变分布残差。',
       'It suffices to check that each row’s replacement probability lies in $[0,1]$; the invariant-distribution residual need not be checked.', false,
       '概率落在单位区间是必要条件而非充分条件；不变分布残差检验的是线性系统 $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$ 是否真的被求解，而不是概率是否合法。省略它会让“解错了线性系统”这种错误无法被发现。',
       'Probabilities lying in the unit interval is necessary but not sufficient; the invariant-distribution residual tests whether the linear system $\\mu^{\\top}=\\mu^{\\top}P^{\\pi}$ was actually solved, not whether the probabilities are admissible. Omitting it hides failures in which the wrong linear system was solved.'],
      ['`SIMULATED DATA` 标签可以省略，因为表里的数字来自模型计算而非观测数据。',
       'The `SIMULATED DATA` label can be dropped, since the numbers come from a model computation rather than observed data.', false,
       '恰恰因为数字来自人工设定的支付与转移，标签才必须保留：它防止读者把教学模型的反事实误读成对 Madison 公交的实证估计。教材在该表与其来源图上都标注了这一标签。',
       'Precisely because the numbers come from artificial payoffs and transitions, the label must stay: it prevents readers from mistaking a teaching model’s counterfactual for an empirical estimate about the Madison buses. The book places that label on both the table and the figure it comes from.']
    ]]
  ]
});

window.SE_P['10'].secs.push({
  id: 's12',
  t: { zh: '注记与延伸阅读', en: 'Notes and further reading' },
  bl: [
    ['ul', [
      { zh: '**Rust (1996)** 系统论述面向经济应用的数值动态规划，并讨论了价值方法与策略方法背后的计算对象。',
        en: '**Rust (1996)** develops numerical dynamic programming for economic applications and discusses the computational objects behind value and policy methods.' },
      { zh: '**Rust (1987)** 提供了最后三章反复回到的公交车发动机更换设定，并引入了第 11 章使用的嵌套不动点估计框架。',
        en: '**Rust (1987)** provides the bus-engine replacement setting that the final three chapters revisit and introduces the nested fixed-point estimation architecture used in Chapter 11.' },
      { zh: '**Nocedal & Wright (2006)** 是数值优化的通用参考，涵盖残差、线搜索与约束方法——一旦动态规划进入估计器，这些内容就开始变得重要。',
        en: '**Nocedal & Wright (2006)** is a general reference for numerical optimization, residuals, line searches, and constrained methods that become relevant once the dynamic program enters an estimator.' }
    ]]
  ]
});
