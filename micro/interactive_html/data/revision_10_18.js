/* Authored bilingual revisions for Chapters 10–18. Load after narrative.js. */
(function () {
  'use strict';
  var P = window.SE_P;
  function pair(en, zh) { return {en: en, zh: zh}; }
  function para(en, zh) { return ['p', pair(en, zh)]; }
  function eq(tex) { return ['eq', tex]; }
  function section(ch, id) {
    var s = P[ch].secs.find(function (s) { return s.id === id; });
    if (!s) throw new Error('Missing revision destination ' + ch + '/' + id);
    return s;
  }
  function replace(ch, id, index, block) { section(ch, id).bl[index] = block; }
  function insert(ch, id, index, blocks) {
    section(ch, id).bl.splice.apply(section(ch, id).bl, [index, 0].concat(blocks));
  }

  var openings = {
    '10': [
      '在麦迪逊市的 Madison Metro 公交公司，维修记录并不随车辆驶离车间而结束。同一辆车月复一月地回来，带着新的里程读数和下一条维修记录。Rust（1987）研究的档案沿时间记录了同一辆车的状态与决策。',
      '月初保留发动机，可以免去立即更换的支出，却也把一台更老的发动机带入下个月。更换则在今天支付一笔大额成本，使发动机回到低里程状态。台账记下采取了哪个动作，却没有记下随后那些月份在决策者眼中值多少。'
    ],
    '11': [
      'Rust（1987）描述的维修档案追踪了 Madison Metro 的 162 辆公交车。对于当时已经投入运营的车辆，记录始于 1974 年 12 月；后来购入的车辆则从购入日期开始记录。档案止于 1985 年 5 月。每个月都有里程表读数，维修日志则记下车辆进厂的情况，以及修理或更换了哪些部件。',
      '维修主管 Harold Zurcher 面对的是这些条目背后反复出现的决策。发动机可以继续服役，接受常规保养，并在下个月进入更高的里程状态；也可以在今天付出较高成本进行大修或更换，回到低里程状态。'
    ],
    '12': [
      '处理后的麦迪逊教学数据中，最高的非空里程区间包含 27 次月度决策，其中 3 次是更换。观测到的更换比例为 0.1111，远高于里程分布中部的比例。相应的 95% Wilson 区间从 0.0385 延伸到 0.2806。',
      '远看，这个图形像是一条随里程上升的更换策略；近看，最后一个点只靠三次动作支撑。最低的两个区间各有成千上万次决策，却一次更换也没有。'
    ],
    '13': [
      '今天保留的公交车发动机，会带着更多累计里程进入下一次维修决策；大修则重置发动机的里程状态。Rust（1987）研究的记录揭示了这些状态与动作，经理的当前成本和对未来后果的判断却仍有一部分不可观测。第 11 章在较小的处理后教学数据上估计了一个给定模型。这个数值检查点留下一个经验问题：文件里的状态，是否包含经理实际使用的持续性信息？',
      '换职业、搬家和更换设备具有相同的递推特征：当前动作改变了以后作出决策时面对的状态。第 10 章的 Bellman 工具与第 11、12 章的估计方法，共同依赖一些决定数据能揭示什么的限制：主体使用哪种转移法则，哪些效用表示不改变选择，如何区分贴现与支付，以及把政策变化换算成货币价值还需要什么。'
    ],
    '14': [
      '第 11 章使用的 Madison Metro 台账是一份维修记录，反复记录每辆车的里程读数与发动机决策。把这样的记录转成估计样本，需要一致的决策日期、上次更换以来的里程状态，以及与 Bellman 求解器一致的转移规则。交付的教学数据包含 104 辆车的 8,156 条观测；原始档案与处理后面板可以逐个单元核对。',
      '第 11 章的似然在给定模型下使更换成本能够被估计。现在，数值精度也进入了经验问题：近似价值改变动作概率，不准确的导数改变优化器的路径，经过池化的第一阶段策略改变第二阶段的信息。比较 NFXP、MPEC 与基于策略的方法，需要相同的观测约定和一致的误差标准。'
    ],
    '15': [
      '处理后的公交面板让策略更新估计与 NFXP 可以直接比较。在同样的 104 辆车上，保留的八次更新 NPL 运行已很接近 NFXP 的似然值。这种接近提出了两个分别需要回答的问题：每次策略更新计算了什么，有限次更新的记录又能说明估计量的哪些性质？',
      '第 12 章的 Hotz–Miller 限制允许先在估计策略下评价候选支付，再更新策略。在满足正则条件的单主体构造中，固定的有限迭代次数具有相同的一阶渐近分布；后续更新仍可能改变当前样本中的估计。策略映射残差与似然诊断揭示返回的策略是否与估计支付一致。第 16 章的动态博弈还会加入对手策略带来的变化。'
    ],
    '16': [
      '家庭决定是否工作时，也在选择工时、消费与储蓄。工资上涨改变今天多工作一小时的回报，也改变带入明天的资源。参与决策取决于整套计划的价值，观测到的工时却只来自选择参与的家庭。',
      '经济问题是当前工作与储蓄如何响应工资和固定参与成本。识别必须区分偏好曲率与进入工作状态的选择；求解方法必须在优化连续控制之后比较离散动作，计入借款约束与相互竞争的条件最优解。条件一阶条件与参与概率，对同一组偏好和转移参数施加不同限制。有限期缓冲储蓄计算检查只有一个动作时的 EGM；劳动供给估计还需要参与与工时观测提供的额外证据。'
    ],
    '17': [
      '年轻人花一年上学，就放弃了当年的收入，也改变了以后可以获得的工资。在一个职业中工作一年，会积累另一种历史。两个人因此可能在同样的年龄、达到同样的学历，却拥有不同的经验、机会和选择下一份工作的理由。',
      'Keane 与 Wolpin（1997）把上学和职业决策建模为有限期内的投资。经济问题是学费或工资变化如何改变这些投资和终身收入。识别的困难来自选择：观测工资属于人们实际选择的职业，持续的不可观测能力可能影响整段历史。似然因此必须沿完整历史追踪经选择的工资与持久类型。终端条件把观测年龄连接到记录之外的机会，向后归纳再把这些机会带回早期决策。退休和太阳能采用把这一时序延伸到吸收式决策。校准的退休与储蓄计算检查数值方法，太阳能案例则加入采用之前等待的期权价值。'
    ],
    '18': [
      '航空公司考虑一条新航线时，必须预判在位公司的响应。服务频次、后续进入与退出，都可能改变登机口、航班安排和客户关系的回报。每家公司都向前规划，竞争环境因此取决于所有公司的策略。',
      '观测到的服务选择反映盈利能力、沉没进入成本，以及对手可能作出的响应。恢复这些激励，需要状态描述和均衡选择模型。模拟的产能博弈提供已知支付，用来检查基于策略的估计量；观测到的 T-100 服务面板则记录持续性与转移支持，构成结构性航空应用必须从中出发的观测层。成本或所有权变化同时改变当前激励，以及决定未来状态的策略。'
    ]
  };
  Object.keys(openings).forEach(function (id) {
    P[id].localizedOpening = {en: P[id].englishOpening, zh: openings[id]};
  });

  replace('10', 's3', 2, para(
    'The shocks are independent over time and actions, conditionally independent of the next-state innovation, and Type-I extreme value with unit scale and location $-\\gamma_E$. For fixed action values, let $M=\\max_d\\{v_d+\\varepsilon_d\\}$. Independence gives its distribution below.',
    '冲击在时间与动作之间独立，与下一状态创新条件独立，服从单位尺度、位置为 $-\\gamma_E$ 的 I 型极值分布。给定动作价值，令 $M=\\max_d\\{v_d+\\varepsilon_d\\}$。独立性给出下式中的最大值分布。'));
  insert('10', 's3', 3, [
    eq('\\Prb(M\\le z)=\\prod_d\\exp\\{-e^{-(z-v_d+\\gamma_E)}\\}=\\exp\\left\\{-e^{-(z+\\gamma_E)}\\sum_d e^{v_d}\\right\\}'),
    para('Its location is $\\log\\sum_d e^{v_d}-\\gamma_E$, so its mean is $\\log\\sum_d e^{v_d}$. Integrating the current maximum gives the Bellman equation.',
      '其位置参数为 $\\log\\sum_d e^{v_d}-\\gamma_E$，均值因此为 $\\log\\sum_d e^{v_d}$。对当前最大值积分，就得到 Bellman 方程。')
  ]);
  insert('10', 's3', 7, [
    para('Proof. Row stochasticity bounds every discounted continuation change by $\\beta\\lVert V-W\\rVert_\\infty$. For $L(a)=\\log\\sum_d e^{a_d}$, let $h=\\max_d|a_d-b_d|$. The componentwise inequalities $b_d-h\\le a_d\\le b_d+h$ imply',
      '证明。行随机性把每个动作的贴现继续价值变化界定在 $\\beta\\lVert V-W\\rVert_\\infty$ 以内。对 $L(a)=\\log\\sum_d e^{a_d}$，令 $h=\\max_d|a_d-b_d|$。逐分量的不等式 $b_d-h\\le a_d\\le b_d+h$ 给出'),
    eq('e^{-h}\\sum_d e^{b_d}\\le\\sum_d e^{a_d}\\le e^h\\sum_d e^{b_d},\\qquad L(b)-h\\le L(a)\\le L(b)+h'),
    para('Thus $|L(a)-L(b)|\\le h$. Apply this at each state to obtain the contraction inequality. Starting from a finite vector $V^0$, iterate $V^{k+1}=T_\\theta V^k$. Repeated contraction bounds each successive change by $\\beta^k\\lVert V^1-V^0\\rVert_\\infty$. For $m>k$, the triangle inequality and geometric series give',
      '因此 $|L(a)-L(b)|\\le h$。在每个状态使用此界，就得到压缩不等式。从有限向量 $V^0$ 出发，迭代 $V^{k+1}=T_\\theta V^k$。反复使用压缩性，每次更新量至多为 $\\beta^k\\lVert V^1-V^0\\rVert_\\infty$。当 $m>k$ 时，三角不等式与几何级数给出'),
    eq('\\lVert V^m-V^k\\rVert_\\infty\\le\\sum_{j=k}^{m-1}\\beta^j\\lVert V^1-V^0\\rVert_\\infty\\le\\frac{\\beta^k}{1-\\beta}\\lVert V^1-V^0\\rVert_\\infty'),
    para('The complete finite-dimensional value space therefore contains the limit $V_\\theta$. Continuity of the contraction lets us take limits in the iteration, giving $V_\\theta=T_\\theta V_\\theta$. Two fixed points satisfy $\\lVert V_\\theta-W_\\theta\\rVert_\\infty\\le\\beta\\lVert V_\\theta-W_\\theta\\rVert_\\infty$; since $1-\\beta>0$, they coincide. This also proves convergence from any finite start.',
      '有限维价值空间是完备的，因此迭代存在极限 $V_\\theta$。压缩映射的连续性允许在迭代式中取极限，得到 $V_\\theta=T_\\theta V_\\theta$。两个不动点满足 $\\lVert V_\\theta-W_\\theta\\rVert_\\infty\\le\\beta\\lVert V_\\theta-W_\\theta\\rVert_\\infty$；由于 $1-\\beta>0$，它们必定相同。这也证明了从任意有限起点出发的收敛。')
  ]);

  replace('10', 's4', 2, ['co', 'formal', pair(
    'Proposition (residual bound). Under the contraction conditions, $\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\le\\frac{r(\\widetilde V)}{1-\\beta}$.',
    '命题（残差界）。在上述压缩条件下，$\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\le\\frac{r(\\widetilde V)}{1-\\beta}$。')]);
  insert('10', 's4', 3, [
    para('Proof. Use the fixed-point identity, add and subtract $T_\\theta\\widetilde V$, apply the triangle inequality, and then use contraction:',
      '证明。使用不动点恒等式，加减 $T_\\theta\\widetilde V$，再依次使用三角不等式和压缩性：'),
    eq('\\begin{aligned}\\lVert\\widetilde V-V_\\theta\\rVert_\\infty&=\\lVert\\widetilde V-T_\\theta V_\\theta\\rVert_\\infty\\\\&=\\lVert(\\widetilde V-T_\\theta\\widetilde V)+(T_\\theta\\widetilde V-T_\\theta V_\\theta)\\rVert_\\infty\\\\&\\le\\lVert\\widetilde V-T_\\theta\\widetilde V\\rVert_\\infty+\\lVert T_\\theta\\widetilde V-T_\\theta V_\\theta\\rVert_\\infty\\\\&\\le r(\\widetilde V)+\\beta\\lVert\\widetilde V-V_\\theta\\rVert_\\infty.\\end{aligned}'),
    para('Since $1-\\beta>0$, move the last term to the left and divide:',
      '由于 $1-\\beta>0$，把最后一项移到左侧，再除以 $1-\\beta$：'),
    eq('(1-\\beta)\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\le r(\\widetilde V),\\qquad\\lVert\\widetilde V-V_\\theta\\rVert_\\infty\\le\\frac{r(\\widetilde V)}{1-\\beta}'),
    para('To certify value accuracy $\\epsilon_V$, require $r(\\widetilde V)\\le(1-\\beta)\\epsilon_V$ at the returned vector. The teaching solver stops when its successive update is below $10^{-12}$ and then evaluates a fresh residual. At $\\beta=0.95$, the reported residual $9.13\\times10^{-13}$ certifies value error at most $1.83\\times10^{-11}$. The update and final residual refer to different vectors.',
      '要保证价值精度 $\\epsilon_V$，返回向量的残差需满足 $r(\\widetilde V)\\le(1-\\beta)\\epsilon_V$。教学求解器在相邻更新量低于 $10^{-12}$ 时停止，然后重新计算残差。在 $\\beta=0.95$ 下，保留的残差 $9.13\\times10^{-13}$ 保证价值误差至多为 $1.83\\times10^{-11}$。更新量与最终残差对应的是不同向量。')
  ]);

  insert('10', 's7', 1, [
    para('To derive the selected-shock mean, fix the state and let $M=\\max_j\\{\\log p_j+\\varepsilon_j\\}$. Because $\\sum_jp_j=1$, the extreme-value calculation gives $\\mathbb E[M]=0$. Multiplying the winning density by the other CDFs yields',
      '推导被选冲击的均值时，固定状态，令 $M=\\max_j\\{\\log p_j+\\varepsilon_j\\}$。因为 $\\sum_jp_j=1$，上述极值计算给出 $\\mathbb E[M]=0$。把获胜冲击的密度与其他冲击的分布函数相乘，得到'),
    eq('\\Prb(D=d,M\\in\\mathrm dm)=p_de^{-(m+\\gamma_E)}\\exp\\{-e^{-(m+\\gamma_E)}\\}\\,\\mathrm dm=p_df_M(m)\\,\\mathrm dm'),
    para('Hence $M$ is independent of the winning action. On $D=d$, $\\varepsilon_d=M-\\log p_d$, so $\\mathbb E[\\varepsilon_d\\mid D=d,x]=-\\log p_d(x)$. Averaging over actions gives $H(p)$. This argument uses selection on shocks, rather than independent action assignment.',
      '因此 $M$ 与获胜动作独立。事件 $D=d$ 上有 $\\varepsilon_d=M-\\log p_d$，故 $\\mathbb E[\\varepsilon_d\\mid D=d,x]=-\\log p_d(x)$。按动作概率加权，就得到 $H(p)$。这一推导依赖对冲击的选择；独立抽取动作没有这项选择剩余。')
  ]);
  insert('10', 's7', 6, [
    para('The inverse follows from a convergent matrix series. Row stochasticity gives $\\lVert P^p\\rVert_\\infty=1$, so the series $\\sum_{s=0}^\\infty\\beta^s(P^p)^s$ is bounded termwise by a convergent geometric series. Its partial sum satisfies',
      '逆矩阵来自收敛的矩阵级数。行随机性给出 $\\lVert P^p\\rVert_\\infty=1$，因此 $\\sum_{s=0}^\\infty\\beta^s(P^p)^s$ 的每项都由收敛几何级数界定。部分和满足'),
    eq('(I-\\beta P^p)\\sum_{s=0}^K\\beta^s(P^p)^s=I-\\beta^{K+1}(P^p)^{K+1}'),
    para('The remainder has norm at most $\\beta^{K+1}\\to0$. The identity also holds with the factors reversed, so the limit is the two-sided inverse of $I-\\beta P^p$. Multiplying the policy Bellman equation by this inverse gives its unique value.',
      '余项的范数至多为 $\\beta^{K+1}\\to0$。交换相乘顺序，恒等式仍然成立，因此级数极限是 $I-\\beta P^p$ 的双侧逆矩阵。用它乘策略 Bellman 方程，就得到唯一的策略价值。')
  ]);

  ['s2', 's3'].forEach(function (id) {
    section('12', id).bl.forEach(function (b) {
      if (b[0] !== 'p') return;
      ['en', 'zh'].forEach(function (lang) {
        b[1][lang] = b[1][lang].replace(/\\dfrac\{/g, '\\frac{');
      });
    });
  });
  insert('12', 's3', 1, [
    para('Proof of the log-odds sensitivity. For $p\\in(0,1)$, both logarithms are finite. The chain rule gives',
      '对数几率敏感性的证明。$p\\in(0,1)$ 时，两个对数均有限。链式法则给出'),
    eq('\\frac{\\mathrm d}{\\mathrm dp}\\{\\log p-\\log(1-p)\\}=\\frac{1}{p}-\\frac{-1}{1-p}=\\frac{1-p+p}{p(1-p)}=\\frac{1}{p(1-p)}')
  ]);
  insert('12', 's4', 3, [
    para('Proof of unique fixed-policy value. Row stochasticity gives $\\lVert P^p\\rVert_\\infty=1$. Thus $S_K=\\sum_{s=0}^K\\beta^s(P^p)^s$ converges in operator norm. Cancellation gives',
      '固定策略价值唯一性的证明。行随机性给出 $\\lVert P^p\\rVert_\\infty=1$，故 $S_K=\\sum_{s=0}^K\\beta^s(P^p)^s$ 在算子范数下收敛。逐项抵消得到'),
    eq('(I-\\beta P^p)S_K=S_K(I-\\beta P^p)=I-\\beta^{K+1}(P^p)^{K+1}'),
    para('The remainder tends to zero in norm, so the series is the two-sided inverse. Rearranging $V^p=r^p+\\beta P^pV^p$ and multiplying gives the stated solution. Two solutions differ by $w=\\beta P^pw$; hence $\\lVert w\\rVert_\\infty\\le\\beta\\lVert w\\rVert_\\infty$, forcing $w=0$. This evaluates the supplied shock-based policy, which need not be optimal at the candidate payoff.',
      '余项在范数下趋于零，因此级数是双侧逆矩阵。重排 $V^p=r^p+\\beta P^pV^p$，再乘逆矩阵，即得所述解。两个解之差满足 $w=\\beta P^pw$，因而 $\\lVert w\\rVert_\\infty\\le\\beta\\lVert w\\rVert_\\infty$，只能有 $w=0$。这里评价的是给定的冲击选择策略；在候选支付下，该策略不一定最优。')
  ]);

  section('13', 's2').bl[1][2] = '冲击期望在外、动作最大化在内：先按冲击实现最大化，再积分。';
  insert('13', 's2', 3, [
    para('Proof. Let $h=\\lVert V-W\\rVert_\\infty$. A probability kernel bounds the continuation difference by $h$. For every shock realization, every action value changes by at most $\\beta h$, so its maximum changes by at most $\\beta h$. Taking the shock expectation preserves the bound:',
      '证明。令 $h=\\lVert V-W\\rVert_\\infty$。概率核把继续价值差界定在 $h$ 以内。对每次冲击实现，每个动作价值的变化至多为 $\\beta h$，其最大值的变化也至多为 $\\beta h$。对冲击取期望后，此界仍成立：'),
    eq('|(TV)(x)-(TW)(x)|\\le\\beta h,\\qquad\\lVert TV-TW\\rVert_\\infty\\le\\beta\\lVert V-W\\rVert_\\infty'),
    para('The integrated flow maximum is uniformly bounded, and a bounded continuation changes it by at most $\\beta\\lVert V\\rVert_\\infty$. Thus $T$ maps bounded functions to bounded functions. This function space is complete in the sup norm. The geometric Cauchy estimate, passage to the limit, and uniqueness argument in Chapter 10 apply here and establish convergence to one fixed point.',
      '积分后的当期最大值一致有界，有界继续价值对它的改变至多为 $\\beta\\lVert V\\rVert_\\infty$，所以 $T$ 把有界函数映射为有界函数。该函数空间在上确界范数下完备。第 10 章的几何级数 Cauchy 界、取极限步骤与唯一性论证在这里仍然适用，给出向唯一不动点的收敛。')
  ]);

  insert('14', 's4', 3, [
    eq('\\operatorname{logit}p(x)-\\beta\\sum_{x\\prime}[\\log p(0)-\\log p(x\\prime)]\\{P(x\\prime\\mid x,1)-P(x\\prime\\mid x,0)\\}=-RC+0.001\\theta_cx'),
    para('Proof. Under the stated normalization and renewal restrictions, supported interior CCPs and the transition law determine the left side, including the continuation states. Two admissible payoff vectors producing that same object have differences satisfying $-\\Delta RC+0.001x\\Delta\\theta_c=0$. Rank two of $(1,x)$ gives distinct supported $x_1,x_2$. Subtracting their equations yields $0.001(x_2-x_1)\\Delta\\theta_c=0$, so $\\Delta\\theta_c=0$ and then $\\Delta RC=0$. Correct specification supplies the unique solution.',
      '证明。在所述归一化与再生限制下，有支持的内点 CCP 与转移法则决定左侧，包括继续价值所需状态。若两个可行支付向量产生相同对象，其差满足 $-\\Delta RC+0.001x\\Delta\\theta_c=0$。$(1,x)$ 的秩为二，意味着存在两个不同的支持状态 $x_1,x_2$。两式相减得 $0.001(x_2-x_1)\\Delta\\theta_c=0$，所以 $\\Delta\\theta_c=0$，进而 $\\Delta RC=0$。正确设定保证这个唯一解存在。')
  ]);

  replace('15', 's5', 0, para(
    'A consistent first stage must recover the CCPs used in the payoff restrictions and their continuation values. Supported cell frequencies, a correctly specified probability model, or a justified pooling rule can provide them. The extract has 60 replacements among 8,156 decisions, about 0.736%, and some cells are empty or contain only keeps. A raw zero cell can have an interior population CCP and informative likelihood contributions; direct log-odds inversion is nevertheless undefined. Any clipping, shrinkage or pooling rule must be declared.',
    '一致的第一阶段需要恢复支付限制与继续价值所用的 CCP。有支持的单元频率、正确设定的概率模型，或有依据的池化规则，都可能提供这些概率。教学数据的 8,156 次决策中有 60 次更换，约占 0.736%，一些单元为空或只有保留动作。频率为零的单元仍可能有内点总体 CCP，也可能提供有信息的似然贡献；直接对数几率反演却没有定义。截断、收缩或池化规则都需明确说明。'));
  replace('15', 's5', 2, para(
    'Structural identification requires an injective payoff-to-CCP map on supported states after fixing utility scale, discounting and transitions. The renewal argument uses mileage variation and rank. A covariate can be constant within an exact state and vary across states; the absence of within-state variation does not itself prove nonidentification. First-stage support and structural rank are separate requirements.',
    '结构识别要求在固定效用尺度、贴现和转移之后，支持状态上的支付到 CCP 映射为单射。再生论证使用里程变异与秩。协变量可以在同一精确状态内不变，却在不同状态之间变化；缺乏状态内部变异本身不能证明非识别。第一阶段支持与结构秩是不同要求。'));
  replace('15', 's4', 2, eq('\\psi_i^\\theta=-A^{-1}(g_i+C\\varphi_{1i}),\\qquad\\operatorname{Avar}(\\sqrt n(\\hat\\theta-\\theta_0))=\\mathbb E[\\psi_i^\\theta(\\psi_i^\\theta)^\\top]'));
  replace('15', 's4', 3, para(
    'A whole-bus bootstrap repeats transitions, CCP estimation, and the selected number of policy updates in each draw. Its validity maintains independent buses and regular estimation; 104 clusters alone does not establish it. A stacked covariance and a valid bootstrap target the same asymptotic uncertainty under shared conditions. Finite-sample agreement requires checking the implemented pipeline.',
    '整车 bootstrap 在每次抽样中重估转移、CCP，并重复选定次数的策略更新。有效性要求车辆独立和正则估计；仅有 104 个簇不能证明这些条件。叠加协方差与有效 bootstrap 在共同条件下针对相同的渐近不确定性，有限样本是否一致仍需检查实际流程。'));
  replace('15', 's6', 1, para(
    'These matched checkpoints establish point-estimate and objective agreement. Chapter 11 supplies whole-bus NFXP intervals. An NPL precision comparison additionally needs its own full resampling pipeline and the paired NPL–NFXP covariance on the same buses. Hold transition estimation, scale, sample, and stopping tolerances fixed, and record numerical costs and residuals.',
    '这些匹配检查点确立了点估计与目标值的接近。第 11 章提供整车 NFXP 区间；比较 NPL 精度还需要其完整重抽样流程，以及同一批车辆上 NPL 与 NFXP 的配对协方差。应固定转移估计、尺度、样本与停止容差，并记录数值成本和残差。'));

  replace('16', 's1', 3, para(
    'The agent observes the state and all current action shocks before choosing. For computation, optimize continuous controls within each discrete action and then compare those optimized values. This nested maximization need not represent two distinct decision dates. Next states follow the action and continuous control.',
    '主体在选择之前观测状态与所有当前动作冲击。计算时，先在每个离散动作内优化连续控制，再比较优化后的动作价值。这种嵌套最大化不一定表示两个不同的决策日期。下一状态由动作与连续控制共同决定。'));
  replace('16', 's1', 4, eq('V^*(x)=\\log\\sum_{d\\in\\mathcal D}\\exp\\{W(d,x;\\theta)\\},\\qquad W(d,x;\\theta)=\\max_{c\\in\\mathcal C(d)}\\{u(d,c,x;\\theta)+\\beta\\mathbb E[V^*(x\\prime)\\mid x,d,c]\\}'));
  replace('16', 's1', 6, para(
    'The shocks have mean zero, unit scale, and location $-\\gamma_E$, so the integrated value has no added Euler constant. The optimized action values give $p(d\\mid x)=\\frac{e^{W(d,x)}}{\\sum_{d\\prime}e^{W(d\\prime,x)}}$. For the interior pathwise first-order condition, the transition is differentiable with a control-independent innovation law. The continuation derivative must exist almost surely and be bounded locally by an integrable function of the innovation; dominated convergence then permits differentiation under the expectation. Boundary choices require inequalities and value comparisons.',
    '冲击均值为零、尺度为一、位置为 $-\\gamma_E$，所以积分价值不额外加入 Euler 常数。优化后的动作价值给出 $p(d\\mid x)=\\frac{e^{W(d,x)}}{\\sum_{d\\prime}e^{W(d\\prime,x)}}$。内点的逐路径一阶条件要求转移可微，创新法则不依赖控制。继续价值导数还需几乎处处存在，并在局部由创新的可积函数界定；支配收敛定理此时允许在期望下求导。边界选择需不等式和价值比较。'));
  replace('16', 's2', 2, para(
    'Here $c=a\\prime$ denotes next-period assets, not current consumption. Raising it reduces current consumption, so $u_c<0$ and $-u_c$ is the marginal cost of saving. If the control instead denotes current consumption, the sign and resource derivative must be written accordingly.',
    '这里 $c=a\\prime$ 表示下期资产，而非当期消费。增加它会减少当期消费，因此 $u_c<0$，$-u_c$ 是储蓄的边际成本。若控制改为当期消费，就必须按相应资源关系重写符号与导数。'));
  section('16', 's4').t = pair('Estimation: the conditional likelihood and two-step methods', '估计：条件似然与两步方法');
  replace('16', 's4', 0, para(
    'Participants contribute a discrete-choice probability times the conditional continuous-outcome law. When the continuous policy is deterministic given $(d,x)$, that law is a point mass, not a regular Lebesgue density. Exact observations then restrict the policy. A smooth likelihood needs a specified measurement-error or continuous-heterogeneity law.',
    '参与者的贡献为离散选择概率乘以条件连续结果分布。给定 $(d,x)$ 后若连续策略确定，该分布是点质量，而非通常的 Lebesgue 密度；精确观测因此直接限制策略。平滑似然需要明确的测量误差或连续异质性法则。'));
  replace('16', 's4', 1, para(
    'The conditional choice-and-outcome likelihood holds separately estimated or calibrated transition parameters fixed. A full path likelihood also includes state-transition contributions. For each candidate payoff, solve the finite-horizon model by backward induction or the stationary model with residual checks, then evaluate its observation law. Derivatives pass through policies and values.',
    '条件选择与结果似然固定分别估计或校准的转移参数。完整路径似然还包括状态转移贡献。对每个候选支付，先用向后归纳求解有限期模型，或用残差检查求解平稳模型，再评价观测分布。导数同时经过策略与价值。'));
  replace('16', 's5', 4, para(
    'Under weaker support or distributional restrictions, several parameter vectors may generate the same participation and hours law. Form the identified set by matching those observations while respecting feasible continuous policies, transitions, and the observation model. Exclusions and broader support can narrow the set; point identification needs an injective parameter map.',
    '支持或分布限制较弱时，多个参数向量可能产生相同的参与和工时分布。识别集应在尊重可行连续策略、转移和观测模型的前提下匹配这些观测。排除与更广的支持可以缩小集合；点识别需要参数映射为单射。'));
  replace('16', 's5', 5, para(
    'Manski (2003) provides the general partial-identification framework. Continuous choices add restrictions without automatically identifying every preference parameter; sufficiently restricted discrete-choice models can also identify curvature. Check the joint observation map rather than assigning identification to a data type alone.',
    'Manski（2003）提供一般偏识别框架。连续选择增加限制，却不会自动识别所有偏好参数；限制充分的离散选择模型也可能识别曲率。应检查联合观测映射，而不能仅凭数据类型分配识别作用。'));

  replace('17', 's4', 1, eq('\\widehat L_i(\\theta)=\\prod_{t=16}^{26}\\widehat L_{it}(\\theta),\\qquad \\widehat p_{it}(a)=\\frac{1}{R}\\sum_{r=1}^R\\mathbf1\\{a=\\argmax_b v_t^b(x_{it},\\varepsilon_t^{(r)})\\}'));
  replace('17', 's4', 2, para(
    'Evaluate each period at its observed state, conditional on permanent type and initial stocks. In nonmarket periods integrate the choice region over the whole Gaussian shock vector. For an observed market log wage $\\ell$, set $e_j=\\ell-\\mu^j(x)$ and draw the remaining shocks conditional on $\\varepsilon_j=e_j$. The contribution is $f_j(e_j)\\Pr\\{(e_j,\\varepsilon_{-j})\\in\\mathcal R_j(x;\\theta)\\mid\\varepsilon_j=e_j\\}$. A wage-level density adds the Jacobian $\\frac{1}{w}$. Matching an entire simulated eleven-period history is a rare-event calculation and does not replace the continuous wage contribution.',
    '条件于持久类型与初始存量，在每期观测状态上计算贡献。非市场期对整个高斯冲击向量的选择区域积分。观测市场对数工资 $\\ell$ 时，令 $e_j=\\ell-\\mu^j(x)$，并在 $\\varepsilon_j=e_j$ 条件下抽取其他冲击。贡献为 $f_j(e_j)\\Pr\\{(e_j,\\varepsilon_{-j})\\in\\mathcal R_j(x;\\theta)\\mid\\varepsilon_j=e_j\\}$。工资水平的密度还要乘 Jacobian $\\frac{1}{w}$。匹配整段十一期模拟历史属于稀有事件计算，不能替代连续工资贡献。'));
  replace('17', 's4', 4, para(
    'For the two-type exercise, use the stated mixture and eleven-period horizon starting from zero additional schooling. Report the share adding at least five years of schooling by type. Mix complete history likelihoods. Identical type-specific outcome laws or a zero weight can destroy mixture identification; equality of weights alone does not.',
    '两类型习题使用所述混合分布，从零额外教育开始，期限为十一期。按类型报告增加至少五年教育的比例，并混合完整历史似然。相同的类型结果分布或零权重可能破坏混合识别；权重相等本身不会。'));
  replace('17', 's5', 1, para(
    'Age changes the remaining horizon, wage profiles, feasible actions, and terminal proximity. Comparable supported stocks at different ages can help separate current and continuation incentives only under the corresponding payoff restrictions. A nonzero terminal value can keep continuation important at the last modeled age. Wage parameters are learned under the selected-wage law; offers in unchosen occupations remain model predictions.',
    '年龄改变剩余期限、工资剖面、可行动作和距终端的时间。在相应支付限制下，不同年龄上可比且有支持的存量，才可能帮助区分当前与继续激励。非零终值可以使最后一个建模年龄的继续价值仍然重要。工资参数在经选择的工资分布下估计，未选职业的工资机会仍是模型预测。'));
  replace('17', 's5', 2, para(
    'Family-background or local-market exclusions are possible extensions requiring economic justification, rather than variables in the simplified specification. Constant tuition is inseparable from the school intercept; its coefficient is fixed at one in the stated scale. Estimating tuition sensitivity needs an explicit coefficient and supported variation. Discounting and permanent types require joint rank, distinct history distributions, and initial-condition restrictions.',
    '家庭背景或当地市场排除属于需要经济依据的潜在扩展，并非简化设定已经包含的变量。常数学费与学校截距不可分，在所述尺度下其系数固定为一。估计学费敏感度需要明确系数与有支持的变异。贴现与持久类型还需要联合秩、不同的历史分布和初始条件限制。'));
  section('17', 's5').bl.push(para(
    'An observed decision to stay in school restricts current versus future values conditional on flow payoffs, tastes, the wage process, and terminal values. Discount calibrations such as $0.95$ and $0.90$ provide sensitivity cases. A profile likelihood and joint sensitivity matrix assess how well the histories separate discounting from other parameters.',
    '观测到的继续上学决策，在给定当期支付、偏好、工资过程与终值的条件下，限制当前与未来价值的比较。$0.95$ 与 $0.90$ 等贴现校准提供敏感性情形。剖面似然与联合敏感度矩阵检验历史记录能在多大程度上区分贴现与其他参数。'));

  replace('14', 's3', 0, para(
    'The Hotz–Miller inversion from Chapter 12 supplies relative values from interior CCPs. In the Rust renewal model this avoids nonlinear Bellman iteration; other fixed-policy constructions solve a linear policy-evaluation equation. First estimate the probabilities and transitions needed by the payoff restrictions, then estimate those restrictions with a stated criterion.',
    '第 12 章的 Hotz–Miller 反演由内点 CCP 提供相对价值。在 Rust 再生模型中，这避免了非线性 Bellman 迭代；其他固定策略构造则求解线性策略评价方程。先估计支付限制所需的概率与转移，再按明确准则估计这些限制。'));
  replace('14', 's3', 3, ['eq', 'v(1,x;\\theta)-v(0,x;\\theta)=\\log p(x)-\\log(1-p(x))=\\operatorname{logit}p(x)',
    '总体反演限制：内点概率决定动作价值差',
    'Population inversion restriction: interior probabilities determine the action-value difference']);
  replace('14', 's3', 4, ['eq', '-RC+c(x;\\theta_c)+\\beta\\sum_{x\\prime}\\Psi(x\\prime;p)\\{P(x\\prime\\mid x,1)-P(x\\prime\\mid x,0)\\}=\\operatorname{logit}p(x),\\qquad\\Psi(x;p)=\\log p(0)-\\log p(x)',
    '总体支付限制；以第一阶段估计代入，得到不必同时为零的样本残差。识别还需要秩与支持。',
    'Population payoff restrictions; first-stage estimates produce sample residuals that need not all vanish. Identification also requires rank and support.']);
  replace('14', 's3', 6, para(
    'A large state space or slow Bellman iteration can make CCP evaluation attractive. Sparse cells, smoothing bias, and shared payoff/transition parameters can favor a full-solution likelihood. Generic inversion-based GMM can lose efficiency, while regular single-agent policy-iteration estimators can be first-order equivalent to conditional maximum likelihood. Compare a common sample, matching restrictions, and bus-level uncertainty.',
    '状态空间较大或 Bellman 迭代较慢时，CCP 评价可能有计算优势。稀疏单元、平滑偏差，以及支付与转移共享参数，则可能使完整求解的似然更合适。一般反演 GMM 可能损失效率，但正则单主体策略迭代估计量可以与条件最大似然具有相同的一阶渐近分布。比较时应使用相同样本、匹配限制与车辆层面的不确定性。'));
  replace('14', 's3', 7, para(
    'Replacement resets mileage to a distribution independent of the current state, so its action value is constant across states. Under centered shocks, $V^*(x)=v(1,x)-\\log p(x)$ and hence $V^*(x)-V^*(0)=\\log p(0)-\\log p(x)$. Both transition rows sum to one, so a state-independent value constant cancels from their difference. Substituting this relative value and $u(1,x)-u(0,x)=-RC+c(x;\\theta_c)$ gives the population restriction above.',
    '更换将里程重置到与当前状态无关的分布，因此更换动作价值在各状态相同。在中心化冲击下，$V^*(x)=v(1,x)-\\log p(x)$，故 $V^*(x)-V^*(0)=\\log p(0)-\\log p(x)$。两行转移概率之和都为一，状态无关的价值常数因此在行差中抵消。代入此相对价值与 $u(1,x)-u(0,x)=-RC+c(x;\\theta_c)$，即得上述总体限制。'));
  section('15', 's3').bl[4][2] = pair(
    'This controlled objective illustrates how a stopping tolerance changes numerical accuracy. It is not a live NPL estimator and does not measure sampling bias. In NPL, policy and optimizer residuals must each be checked; a looser tolerance need not move every component of an estimate monotonically.',
    '这个受控目标函数展示停止容差如何改变数值精度。它不是实时 NPL 估计器，也不衡量抽样偏差。NPL 需要分别检查策略与优化器残差；放宽容差不一定使每个参数分量都单调偏离。');
  replace('15', 's6', 0, para(
    'The executed matched checkpoints use 8,156 observations, 104 buses, 90 states, and $\\beta=0.9999$. NFXP yields $(9.755719,2.627614)$; eight NPL updates yield $(9.755724,2.627616)$, with mean log likelihood $-0.036813409900$ for both. The paired scripts and clean-kernel notebooks supply these recorded outputs. The eighth successive CCP change is $1.24\\times10^{-6}$; a small change alone is not a global convergence certificate.',
    '已执行的匹配检查点使用 8,156 条观测、104 辆车、90 个状态及 $\\beta=0.9999$。NFXP 得到 $(9.755719,2.627614)$；八次 NPL 更新得到 $(9.755724,2.627616)$，两者平均对数似然均为 $-0.036813409900$。配对脚本和全新内核 notebook 提供这些保留输出。第八次相邻 CCP 变化为 $1.24\\times10^{-6}$；较小更新量本身并非全局收敛认证。'));
  replace('16', 's4', 4, para(
    'A conditional-likelihood implementation solves the model, evaluates the observation law, and updates parameters. Choose stationary residual tolerances from discounting, likelihood sensitivity, and outer optimization precision. No universal $10^{-8}$ tolerance suffices. Finite-horizon backward induction needs quadrature, interpolation, and envelope checks at each age. Measure warm-start gains at matched final accuracy.',
    '条件似然实现先求解模型，再评价观测分布并更新参数。平稳残差容差应依据贴现、似然敏感性与外层优化精度选择，统一的 $10^{-8}$ 并不充分。有限期向后归纳需要逐年龄检查求积、插值与包络精度。暖启动收益应在相同最终精度下衡量。'));
  section('17', 's7').bl[8][2] = pair(
    'This stationary two-income-state savings activity is a separate teaching model, rather than the finite-horizon retirement calculation above. Change the borrowing limit or discount factor while keeping prices fixed, then compare the policy and stationary wealth distribution. Its cash-transfer response is a discrete-grid calculation, not a derivative or a market-clearing equilibrium.',
    '这个平稳双收入状态储蓄活动是独立教学模型，并非上面的有限期退休计算。固定价格，改变借款下限或贴现因子，再比较策略与平稳财富分布。现金转移响应来自离散网格计算，不是导数或市场出清均衡。');

  replace('18', 's3', 0, para(
    'Independent unit-scale Gumbel action shocks are centered at location $-\\gamma_E$, where $\\gamma_E\\approx0.5772$, and have mean zero. They imply logit CCPs and a logsum integrated value without an added Euler constant. Hotz–Miller recovers choice-value differences from interior CCPs; this inversion supplies no uniqueness theorem for dynamic games.',
    '独立、单位尺度的 Gumbel 动作冲击以位置 $-\\gamma_E$ 中心化，其中 $\\gamma_E\\approx0.5772$，冲击均值为零。它们给出 logit CCP 与不额外加入 Euler 常数的 logsum 积分价值。Hotz–Miller 由内点 CCP 恢复动作价值差；这一反演并不提供动态博弈唯一性定理。'));
  replace('18', 's7', 9, para(
    'The capacity simulation uses location-zero EV1 shocks with known scale $\\sigma_\\varepsilon=10$, so their mean is $\\sigma_\\varepsilon\\gamma_E$. Against fixed rivals, Howard evaluation and logit improvement solve the own Bellman problem: $V=\\sigma_\\varepsilon\\left[\\log\\sum_a\\exp\\left(\\frac{v_a}{\\sigma_\\varepsilon}\\right)+\\gamma_E\\right]$ and $p=\\Lambda\\left(\\frac{v_1-v_0}{\\sigma_\\varepsilon}\\right)$. Both own and rival losses enter the continuation expectation.',
    '产能模拟使用位置为零、已知尺度 $\\sigma_\\varepsilon=10$ 的 EV1 冲击，其均值为 $\\sigma_\\varepsilon\\gamma_E$。给定对手，Howard 评价与 logit 改进求解自身 Bellman 问题：$V=\\sigma_\\varepsilon\\left[\\log\\sum_a\\exp\\left(\\frac{v_a}{\\sigma_\\varepsilon}\\right)+\\gamma_E\\right]$，$p=\\Lambda\\left(\\frac{v_1-v_0}{\\sigma_\\varepsilon}\\right)$。继续价值期望同时积分自身与对手的损失。'));
  replace('18', 's7', 16, para(
    'BBL evaluates fixed observed and pure-deviation policies using selected-shock reward $\\sigma_\\varepsilon\\left[\\gamma_E-\\sum_a p(a)\\log p(a)\\right]$, with $\\sigma_\\varepsilon=10$. The step-$0.25$ grid searches $\\theta_0\\in[0.25,4]$, $\\theta_1\\in[0.25,2]$, and $\\theta_2\\in[0.25,20]$: 10,240 points. Of these, 8,436 have criterion below $10^{-6}$, reaching every coordinate boundary; truth has criterion zero under estimated and population policies. Three pure deviations therefore leave weak restrictions. Statistical confidence regions additionally need first-stage uncertainty.',
    'BBL 固定观测策略与纯偏离策略进行评价，使用被选冲击奖励 $\\sigma_\\varepsilon\\left[\\gamma_E-\\sum_a p(a)\\log p(a)\\right]$，其中 $\\sigma_\\varepsilon=10$。步长为 $0.25$ 的网格搜索 $\\theta_0\\in[0.25,4]$、$\\theta_1\\in[0.25,2]$ 与 $\\theta_2\\in[0.25,20]$，共 10,240 个点。其中 8,436 个点的准则低于 $10^{-6}$，触及所有坐标边界；估计与总体策略在真值处的准则均为零。因此，三种纯偏离留下较弱限制。统计置信区域还需计入第一阶段不确定性。'));
  insert('18', 's6', 1, [
    para('Proposition (local identification). Suppose the selected equilibrium is unique and differentiable near $\\theta_0$. If the derivative $J=D_\\theta m(\\theta_0)$ of supported probabilities has full column rank, the normalized payoff vector is locally identified at $\\theta_0$.',
      '命题（局部识别）。设选定均衡在 $\\theta_0$ 附近唯一且可微。若支持概率的导数 $J=D_\\theta m(\\theta_0)$ 满列秩，归一化后的支付向量在 $\\theta_0$ 处局部识别。'),
    para('Proof. Full column rank gives a positive smallest singular value $c$, so $\\lVert Jh\\rVert_2\\ge c\\lVert h\\rVert_2$. Differentiability gives $m(\\theta_0+h)-m(\\theta_0)=Jh+o(\\lVert h\\rVert_2)$. For sufficiently small nonzero $h$, the remainder is smaller than $\\frac{c}{2}\\lVert h\\rVert_2$. The reverse triangle inequality gives',
      '证明。满列秩给出正的最小奇异值 $c$，所以 $\\lVert Jh\\rVert_2\\ge c\\lVert h\\rVert_2$。可微性给出 $m(\\theta_0+h)-m(\\theta_0)=Jh+o(\\lVert h\\rVert_2)$。非零 $h$ 足够小时，余项小于 $\\frac{c}{2}\\lVert h\\rVert_2$。反向三角不等式给出'),
    eq('\\lVert m(\\theta_0+h)-m(\\theta_0)\\rVert_2\\ge\\frac{c}{2}\\lVert h\\rVert_2>0'),
    para('Thus no nearby alternative reproduces the probabilities at $\\theta_0$. The same argument applies to differentiable population restrictions that vanish there. It is a local result and does not establish global uniqueness of the payoff vector.',
      '因此附近其他参数不能重现 $\\theta_0$ 的概率。对在该点为零的可微总体限制，同一论证适用。这是局部结论，并不证明支付向量在全局上唯一。')
  ]);

  // Ch14: fixed-value partials and conformable row-score dimensions.
  insert('14', 's2', 4, [
    para("For $\\theta=(RC,\\theta_c)^\\top$, let $J_V=\\frac{\\partial V^*}{\\partial\\theta^\\top}$, a $90\\times2$ matrix. The operator partial in the preceding equation holds its value argument fixed. Each log-probability below is evaluated at the observed state and action. The full row score combines a $1\\times2$ direct partial with a $1\\times90$ value partial times $J_V$. Its transpose is the column gradient.",
      "对 $\\theta=(RC,\\theta_c)^\\top$，令 $J_V=\\frac{\\partial V^*}{\\partial\\theta^\\top}$，它是 $90\\times2$ 矩阵。上一式的算子偏导固定价值函数自变量。下式中每个对数概率都在观测状态与动作处评价。完整的行得分由 $1\\times2$ 的直接偏导，加上 $1\\times90$ 的价值偏导乘以 $J_V$ 得到；转置后才是列梯度。"),
    ['eq', "\\frac{\\partial\\ell}{\\partial\\theta^\\top}=\\sum_{i,t}\\left[\\left(\\frac{\\partial\\log P_{it}}{\\partial\\theta^\\top}\\right)_V+\\frac{\\partial\\log P_{it}}{\\partial V^\\top}J_V\\right]", '行得分：直接参数作用与继续价值作用', 'Row score: direct and continuation-value effects']
  ]);
}());

/* Shared bus notation, data contract and policy evaluation. */
(function(){
'use strict';
var P=window.SE_P;
function section(ch,id){return P[ch].secs.find(s=>s.id===id);}
function map(value){
 if(typeof value==='string')return value.replaceAll('c(x;\\theta_c)','C(x;c)').replaceAll('\\theta_c','c').replaceAll('\\Deltac','\\Delta c').replaceAll('\\hatc','\\hat c').replaceAll('V^*(\\theta)','V_\\theta').replaceAll('V^*','V_\\theta').replaceAll('a_{it}','D_{it}').replaceAll('x_{it}','X_{it}').replaceAll('x_t','X_t').replaceAll('a_t','D_t');
 if(Array.isArray(value))return value[0]==='code'?value:value.map(map);
 if(value&&typeof value==='object'){var r={};Object.keys(value).forEach(k=>r[k]=map(value[k]));return r;}
 return value;
}
P['14'].secs.forEach(s=>s.bl=s.bl.map(map));
section('14','s1').t={en:'The data contract',zh:'数据契约'};
section('14','s1').bl=[
  [
    "p",
    {
      "en": "Use the replacement model established in Chapter 11: $\\theta=(RC,c)^\\top$, pre-decision mileage $X_t$, observed action $D_t$, running cost $C(x;c)=0.001cx$, and integrated value $V_\\theta$. The flow utilities, transition construction, Bellman equation and choice probabilities are unchanged. The payoff likelihood holds the first-stage transition estimates fixed.",
      "zh": "沿用第 11 章的更换模型：$\\theta=(RC,c)^\\top$，决策前里程为 $X_t$，观测动作为 $D_t$，运行成本为 $C(x;c)=0.001cx$，积分价值为 $V_\\theta$。流效用、转移构造、Bellman 方程与选择概率保持不变。支付似然固定第一阶段的转移估计。"
    }
  ],
  [
    "p",
    {
      "en": "Each observation identifies a bus, decision month, engine-mileage state $X_t\\in\\{0,\\ldots,89\\}$, and $D_t\\in\\{0,1\\}$, where zero means keep and one means replace. The manager observes current private shocks before choosing. Replacement resets engine mileage before the next increment; the lifetime odometer need not reset. A one-month action shift or mixing the two mileage measures changes the transition law.",
      "zh": "每条观测包含车辆、决策月份、发动机里程状态 $X_t\\in\\{0,\\ldots,89\\}$ 及动作 $D_t\\in\\{0,1\\}$，零为保留，一为更换。主管先观察当期私人冲击，再作选择。更换在下一次里程增量之前重置发动机里程，车辆终身里程表不必归零。将动作错开一个月，或混用两种里程，就会改变转移法则。"
    }
  ],
  [
    "p",
    {
      "en": "Construct lags within a bus, align the current action with its decision, and cap transitions above the last state. Under the common increment law, pool reconstructed increments across states and actions. Let $n_j$ count usable increments in category $j$. Then",
      "zh": "只在同一辆车内构造滞后项，将当期动作对准决策月份，并把超过最后状态的转移合并到顶部状态。在共同增量法则下，将各状态与动作的重构增量合并。令 $n_j$ 为类别 $j$ 的可用增量次数，则"
    }
  ],
  [
    "eq",
    "\\widehat\\pi_j=\\frac{n_j}{\\sum_k n_k}",
    "分子是该增量类别的次数，分母是全部可用增量次数。",
    "The numerator counts that increment category; the denominator counts all usable increments."
  ],
  [
    "p",
    {
      "en": "The categories exhaust permitted increments, including the residual final category. Resetting and capping turn this common distribution into the two action-specific stochastic matrices. The first row of a bus supplies no within-bus lag. Reproduce the sample and event counts in Chapter 11, Table 11.1, before comparing payoff estimators.",
      "zh": "增量类别覆盖全部允许结果，包括最后的残余类别。重置与顶部合并规则将共同分布转换为两个按动作区分的随机转移矩阵。每辆车的首行不提供车内滞后。比较支付估计量之前，先复现第 11 章表 11.1 的样本与事件计数。"
    }
  ],
  [
    "p",
    {
      "en": "Use mean-zero, unit-scale Gumbel shocks and $\\beta=0.9999$, as in Chapter 11. Chapter 10’s residual bound sets the precision for the inner solve. This extension carries that solve into likelihood derivatives, MPEC restrictions and generated CCP objects.",
      "zh": "采用第 11 章的均值为零、尺度为一的 Gumbel 冲击及 $\\beta=0.9999$。第 10 章的残差界确定内层求解精度。本章在此基础上推导似然导数、MPEC 限制及 CCP 的生成对象。"
    }
  ]
];
section('14','s2').bl[2]=[
  "p",
  {
    "en": "Chapter 11 derives the Newton–Kantorovich update. Use that same linear system here; the new derivative calculation below reuses its matrix. At $\\beta=0.9999$, the value-error bound multiplies the Bellman residual by $\\frac{1}{1-\\beta}=10000$.",
    "zh": "第 11 章已推导 Newton–Kantorovich 更新。这里沿用同一线性系统；下面新增的导数计算复用其矩阵。当 $\\beta=0.9999$ 时，价值误差界把 Bellman 残差乘以 $\\frac{1}{1-\\beta}=10000$。"
  }
];
section('14','s2').bl[6]=[
  "p",
  {
    "en": "Check the Bellman residual, outer score, feasible MPEC constraints and objective agreement under the same specification. Different local solutions or loose constraints can explain disagreement. Negative definiteness of a Hessian is a sufficient local curvature check at an interior point, not a necessary certificate for every constrained optimum.",
    "zh": "在相同设定下，检查 Bellman 残差、外层得分、MPEC 约束可行性及目标值是否一致。不同局部解或过松的约束都可能造成差异。内点处 Hessian 负定是局部曲率的充分检查，并非所有受约束最优解都必须满足的证书。"
  }
];
section('14','s2').bl[7][2]={
  "en": "Change the inner tolerance and inspect the computed likelihood and estimate. A looser tolerance permits larger numerical error; the direction and size of the resulting estimate change depend on the objective and solver. Compare residuals and scores before interpreting the difference.",
  "zh": "改变内层容差，检查计算得到的似然与估计。容差放松允许更大的数值误差，但估计如何移动取决于目标函数与求解器。解释变化之前，应比较残差与得分。"
};
section('11','s5').bl=section('11','s5').bl.concat([
  [
    "p",
    {
      "en": "Differentiate the centered log-sum with respect to the value vector. The action probabilities weight the two transition matrices. Each row of $P^k$ sums to one, and $\\beta<1$, so its discounted powers form a convergent matrix series.",
      "zh": "对中心化 log-sum 关于价值向量求导，两个转移矩阵的权重就是动作概率。$P^k$ 每行之和为一，且 $\\beta<1$，所以折现后的矩阵幂级数收敛。"
    }
  ],
  [
    "deriv",
    [
      [
        "D_V\\mathcal T_\\theta(V^k)=\\beta[\\operatorname{diag}(p_0^k)P_0+\\operatorname{diag}(p_1^k)P_1]=\\beta P^k",
        "链式法则将 log-sum 的概率权重与转移导数相乘。",
        "The chain rule multiplies the log-sum probability weights by the transition derivatives."
      ],
      [
        "F(V)=V-\\mathcal T_\\theta V,\\quad DF(V^k)=I-\\beta P^k",
        "把固定点方程写成残差为零的系统。",
        "Write the fixed-point equation as a zero-residual system."
      ],
      [
        "0\\simeq F(V^k)+DF(V^k)\\delta^k",
        "在当前迭代处作一阶线性化。",
        "Linearize at the current iterate."
      ],
      [
        "(I-\\beta P^k)\\delta^k=\\mathcal T_\\theta V^k-V^k,\\quad V^{k+1}=V^k+\\delta^k",
        "移项给出 Newton 步的符号；代码求解线性系统。",
        "Rearrangement determines the Newton-step sign; the implementation solves a linear system."
      ]
    ]
  ],
  [
    "p",
    {
      "en": "The inverse exists because $(I-\\beta P^k)^{-1}=\\sum_{j=0}^\\infty\\beta^j(P^k)^j$. Local quadratic convergence requires the usual smoothness conditions and a sufficiently close starting value. Warm starts and guarded steps help reach that neighborhood; the final Bellman residual still determines the error certificate.",
      "zh": "逆矩阵存在，因为 $(I-\\beta P^k)^{-1}=\\sum_{j=0}^\\infty\\beta^j(P^k)^j$。局部二次收敛需要通常的光滑性条件及足够接近的初值。预热与保护步有助于进入该邻域；最终 Bellman 残差仍用于给出误差证书。"
    }
  ]
]);
section('15','s1').t={en:'From inversion to policy evaluation',zh:'从反演到策略评价'};
section('15','s1').bl=[
  [
    "p",
    {
      "en": "Chapter 12 establishes logit inversion and its interior-support conditions. The mean-zero, unit-scale Gumbel shocks have location $-\\gamma_E$, where $\\gamma_E\\simeq0.5772$. Use that result to recover relative action values. Here the additional task is to evaluate a supplied threshold policy at each trial payoff and update it through pseudo-likelihood maximization. A trial policy need not be optimal at that payoff.",
      "zh": "第 12 章已建立 logit 反演及其内点支持条件。均值为零、尺度为一的 Gumbel 冲击具有位置 $-\\gamma_E$，其中 $\\gamma_E\\simeq0.5772$。沿用该结果恢复相对动作价值；这里新增的任务是在每个候选支付处评价给定阈值策略，再通过伪似然最大化更新它。候选支付下的给定策略不必最优。"
    }
  ],
  [
    "eq",
    "V^*(x)=\\sum_a p(a\\mid x)[v(a,x)-\\log p(a\\mid x)]",
    "中心化冲击下的最优价值恒等式；负对数概率是条件选中冲击的均值。",
    "Optimal-value identity under centered shocks; the negative log probability is the mean selected shock."
  ],
  [
    "eq",
    "v(a,x)=\\bar u(a,x;\\theta)+\\beta\\sum_{x\\prime}P(x\\prime\\mid x,a)V^*(x\\prime)"
  ],
  [
    "p",
    {
      "en": "Both equations must hold at the optimal policy. Empirical CCPs alone supply relative values; absolute levels also require payoffs, transitions and the shock-selection rule. Independent random assignment of actions would give a different expected selected shock.",
      "zh": "两式须在最优策略处同时成立。经验 CCP 本身提供相对价值；绝对水平还需要支付、转移及冲击选择规则。独立于冲击随机分配动作，会产生不同的被选中冲击均值。"
    }
  ]
];
section('15','s2').bl[1]=[
  "p",
  {
    "en": "Implement the CCP vector by a threshold/logit rule, so the selected mean-zero shock contributes $-\\log p(a\\mid x)$ after action $a$. The policy reward is $u^p(x;\\theta)=\\sum_a p(a\\mid x)\\bar u(a,x;\\theta)-\\sum_a p(a\\mid x)\\log p(a\\mid x)$. Recompute its deterministic-payoff part at every trial $\\theta$.",
    "zh": "用阈值或 logit 规则实现 CCP 向量，则动作 $a$ 被选中后，均值为零的冲击贡献 $-\\log p(a\\mid x)$。策略奖励为 $u^p(x;\\theta)=\\sum_a p(a\\mid x)\\bar u(a,x;\\theta)-\\sum_a p(a\\mid x)\\log p(a\\mid x)$。每个候选 $\\theta$ 处都要重算确定性支付部分。"
  }
];
section('15','s2').bl[3]=[
  "p",
  {
    "en": "Optimal value solves a nonlinear Bellman fixed point; a fixed policy requires one linear system. Its cost depends on state dimension, sparsity and conditioning. As $\\beta$ approaches one, inspect the linear-system residual and conditioning. The centered Rust convention omits $\\gamma_E$ from the reward; the separately labeled synthetic multiplayer example retains its original uncentered convention.",
    "zh": "最优价值求解非线性 Bellman 不动点，固定策略则求解一个线性系统。计算成本取决于状态维度、稀疏性与条件数。$\\beta$ 接近一时，应检查线性系统残差及条件数。中心化 Rust 约定不在奖励中加入 $\\gamma_E$；另行标明的合成多玩家例子保留原有的非中心化约定。"
  }
];
section('15','s2').bl[4]=['eq','u^\\sigma(x)=\\sum_a p(a\\mid x)\\bar u(a,x;\\theta)-\\sum_a p(a\\mid x)\\log p(a\\mid x)','熵项来自阈值规则选中的中心化冲击。','The entropy term comes from centered shocks selected by the threshold rule.'];
section('15','s6').bl[0]=[
  "p",
  {
    "en": "Use the common panel in Chapter 11, Table 11.1, the same 90 states and $\\beta=0.9999$. NFXP gives $(RC,c)=(9.755719,2.627614)$; eight NPL updates give $(9.755724,2.627616)$. Both mean log likelihoods are $-0.036813409900$. The eighth CCP change is $1.24\\times10^{-6}$; it measures successive updates rather than certifying global convergence.",
    "zh": "使用第 11 章表 11.1 的共同面板、相同的 90 个状态及 $\\beta=0.9999$。NFXP 得到 $(RC,c)=(9.755719,2.627614)$，八次 NPL 更新得到 $(9.755724,2.627616)$，两者平均对数似然均为 $-0.036813409900$。第八次 CCP 变化为 $1.24\\times10^{-6}$，它衡量相邻更新量，并不证明全局收敛。"
  }
];
})();

/* Shared state-bin counts and their interpretation. */
(function(){var s=window.SE_P["11"].secs.find(s=>s.id==="s1");s.bl[0]=["p",{"en": "The overall replacement fraction is $0.00736$. Most likelihood contributions favor keep, while direct information about replacement comes from relatively few months. The figure counts all decisions and replacement months in the same ten-state bins; the table reports the corresponding fractions and Wilson intervals. The empty top bin has neither an empirical fraction nor a Wilson interval.", "zh": "总体更换比例为 $0.00736$。大多数似然贡献倾向于保留，直接涉及更换的信息来自较少月份。图中用相同的十状态分箱分别计算全部决策与更换月份的次数，表中给出对应比例和 Wilson 区间。最顶部空箱没有经验比例，也没有 Wilson 区间。"}];var t=s.bl.find(b=>b[0]==="table")[1];t.rows.push([{en:"80 to 89",zh:"80–89"},"0","0","—","—"],[{en:"Total",zh:"合计"},"8,156","60","0.00736","—"]);t.capEn="Observed processed teaching extract: 104 buses, 8,156 decisions and 60 replacements";t.capZh="实际处理教学摘录：104 辆车、8,156 次决策、60 次更换";})();

/* Bus cost estimates keep the same symbol in questions and tables. */
(function(){
 function cost(v){if(typeof v==='string')return v.replaceAll('V_\\theta_{\\text{forced}}','V_\\theta^{\\text{forced}}').replaceAll('c(0)=0','$C(0;c)=0$').replaceAll('\\hat{\\theta}_c','\\hat c').replaceAll('\\hat\\theta_c','\\hat c').replaceAll('\\theta_c','c').replaceAll('\\Deltac','\\Delta c');if(Array.isArray(v))return v[0]==='code'?v:v.map(cost);if(v&&typeof v==='object'){var r={};Object.keys(v).forEach(k=>r[k]=cost(v[k]));return r;}return v;}
 ['14','15'].forEach(ch=>window.SE_P[ch].secs.forEach(s=>s.bl=s.bl.map(cost)));
})();

/* Link implementation reminders to the existing foundation proofs. */
(function () {
  const chapter = window.SE_P['14'];
  const nested = chapter.secs.find(s => s.id === 's2').bl[0][1];
  nested.en += ' The [fixed-point derivative proof](../companion/index.html#book-eq-ch11-implicit-derivative) gives the value sensitivity used in the outer score.';
  nested.zh += ' [不动点导数的证明](../companion/index.html#book-eq-ch11-implicit-derivative)给出外层得分所用的价值敏感度。';
  const renewal = chapter.secs.find(s => s.id === 's3').bl[0][1];
  renewal.en += ' The [inversion result](../companion/index.html#book-prop-ch12-inversion) and [log-odds sensitivity proof](../companion/index.html#book-prop-ch12-logodds-sensitivity) state the required interior probabilities and quantify local error amplification.';
  renewal.zh += ' [反演命题](../companion/index.html#book-prop-ch12-inversion)和[对数几率敏感性的证明](../companion/index.html#book-prop-ch12-logodds-sensitivity)说明所需的内点概率条件，并量化局部误差放大。';
}());
