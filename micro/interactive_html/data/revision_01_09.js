/* Authored bilingual explanations synchronized with Chapters 1–9. */
(function () {
  'use strict';
  var chapters = window.SE_P;
  function section(ch, id) {
    var s = chapters[ch].secs.find(function (x) { return x.id === id; });
    if (!s) throw new Error('Missing teaching section ' + ch + '/' + id);
    return s;
  }
  function paragraph(s, needle, en, zh) {
    var matches = s.bl.filter(function (b) { return b[0] === 'p' && b[1].en.indexOf(needle) !== -1; });
    if (matches.length !== 1) throw new Error('Unresolved prose binding: ' + needle);
    matches[0][1] = { en: en, zh: zh };
  }
  function derivation(s, rows) {
    var b = s.bl.find(function (x) { return x[0] === 'deriv'; });
    if (!b) throw new Error('Missing derivation in ' + s.id);
    b[1] = rows;
  }
  function p(en, zh) { return ['p', { en: en, zh: zh }]; }
  var openings = {
    '01': [
      '1972 年 9 月 11 日，湾区捷运（BART）开通了弗里蒙特至麦克阿瑟之间长 28 英里、设有十二个车站的首段线路。BART 的回顾资料估计，当天有超过 15,000 人前来试乘（Bay Area Rapid Transit，2022）。',
      '铁路开通之前，规划者还没有这条线路上的出行记录可供统计，却已经需要预测哪些人会放弃汽车或公交、需要安排多少列车，以及如何把拟议票价与出行时间和到站距离放在同一计算中。预测必须借助已观测到的选择，推断数据尚未涵盖的环境下的行为。'
    ],
    '02': [
      '到 1975 年，BART 已经从规划图上的备选方案变成实际的出行选择。通勤者作出了决定，预测也可以与记录比较。一个使用 BART 开通前数据估计、再按旅客在 1975 年面对的出行时间和成本更新的多项 Logit（MNL）模型，预测 BART 的份额为 6.4%，实际份额为 6.2%。单看这两个数字，预测似乎相当成功（McFadden，2000）。',
      '同一张表还有另一组比较：模型预测公共交通的总份额为 21.3%，实际为 18.4%。模型对交通方式之间的转移也有误判，尤其涉及需要步行接驳的方式。McFadden 提出了两种可能的原因：无关备选独立性限制，以及对步行偏好异质性描述不足。准确的 BART 总份额与更广泛的替代误差，都来自同一个拟合模型。'
    ],
    '03': [
      '到 1975 年，湾区捷运已从拟议的备选方式变成观测到的出行选择。开通前的模型接近实际 BART 份额，却更明显地偏离公共交通的总份额（McFadden，2000）。这组比较提出了一个识别问题：哪些出行行为特征由开通前的记录确定，哪些则来自研究者施加的限制？',
      '同一个出行份额可能有多种解释。通勤者可能不喜欢高票价、不愿步行到站、需要等待很久，或者住得离线路很远。总份额还可能掩盖偏好不同、反应彼此抵消的人群。若模型把偏差归因于票价敏感度，提价时会给出一种反应；若归因于接驳时间或未观测的服务质量，反应可能很不一样。'
    ],
    '04': [
      '1975 年的 BART 比较包含几种证据：实际 BART 份额、实际公共交通总份额，以及通勤者面对的属性差异。模型接近第一个总量，对第二个的偏差更大。McFadden 的回顾还讨论了旅客在不同方式之间的分配误差，尤其涉及步行接驳的备选方式（McFadden，2000）。',
      '估计方法决定这些记录如何约束模型。似然评价模型赋予每个实际选择的概率。矩估计可以要求模型匹配指定份额、残差协方差或条件反应。当模型没有提供这些对象的闭式表达式时，模拟估计可以近似它们。这些方法可以使用同一个行为模型，却让数据的不同部分承担估计任务。'
    ],
    '05': [
      '第 2 章模拟多项 Logit 项目预先规定数值验收条件：输出有限、概率和为一、价格系数符号正确、得分残差足够小。非参数自助法共进行 199 次重复，优化器报告 185 次成功和十四次失败。十四次警告结果均符合验收条件，区间计算保留全部 199 次重复。',
      '警告可能表示优化失败，也可能表示估计方程已经达到本练习要求的精度，但线搜索依照某条软件规则停止。未经诊断就删除这十四次重复，会按数值便利筛选自助样本；未经检查就保留它们，则仍未回答同一个数值问题。'
    ],
    '06': [
      '1975 年，BART 开通前的模型预测其份额为 6.4%，接近实际的 6.2%；模型预测公共交通总份额为 21.3%，实际为 18.4%。回顾资料还记录了不同出行方式之间的分配误差，其中包括步行接驳方式（McFadden，2000）。',
      '接近实际的 BART 份额最容易进入政策简报，但依赖交通方式之间替代的政策还必须关注公共交通总份额的较大偏差。票价变化、服务关闭和福利计算调用模型的不同部分：自身价格反应、跨方式替代，以及在稳定选择集下把效用换算为货币的尺度。'
    ],
    '07': [
      '在 Berry 等人（1995）的 1990 年汽车表格中，马力重量比、空调、燃油经济性、车身大小和价格，与 Mazda 323、Nissan Sentra、Ford Escort、Honda Accord、BMW 735i 等车型并列。估计的替代矩阵把这些车型放在行和列上。每个单元格报告列车型价格增加 1,000 美元时，行车型市场份额的估计百分比变化。矩阵给出模型推算的总体响应。销售资料没有记录每位买家比较的两辆车及其最终选择。',
      '价格变化时，这种缺失就会影响判断。销量可以说明在实际价格下有多少人购买了 Mazda 323，却不能说明 Mazda 提价后，他们中有多少会转向 Sentra、另一辆小型车，或者退出新车市场。需求模型补上这些未观测的流动，其替代模式随后进入加价、合并效应、税收和产品进入的计算。'
    ],
    '08': [
      '在 Haile 等人（2003）研究的两个地区，美国林务局在 1982 至 1990 年间以第一价格密封投标拍卖出售木材采伐合同。企业为采伐联邦土地上的木材提交出价，最高出价者中标并支付自己的出价。拍卖文件记录出价、投标人数、林务局评估值、面积和其他地块特征，却没有记录各企业对合同的价值。',
      '制度包含两种支付规则。总额支付拍卖要求投标人为地块报价一个总金额，并承担实际木材量偏离林务局估计的风险。按量支付拍卖要求企业报单位价格，再按采伐时测得的数量支付。林务局在出售前对各地块进行林木勘测，企业也可能掌握有关数量、成本、库存或下游销售的私人信息。这些细节决定私人价值模型能否合理描述这场拍卖。'
    ],
    '09': [
      '在 Ciliberto 和 Tamer（2009）研究的航空数据中，一个市场是两个机场之间的行程。记录说明 American、Delta、United、Southwest 或其他航空公司是否服务该市场。对从达拉斯 Love Field 出发的市场，记录还涉及一条特殊的法律边界：Wright Amendment 限制该机场的航线，其在 2006 年的部分废除改变了航空公司可以提供的线路。',
      '航线板显示实际形成的市场结构，却不显示各航空公司进入时预期的利润，也不显示在相同需求、成本、机场布局和收益冲击下，另一组航空公司是否也可能构成纳什均衡。当政策同时改变几家公司的进入激励时，这些未观测的结果会影响判断。'
    ]
  };
  Object.keys(openings).forEach(function (id) {
    chapters[id].localizedOpening = { en: chapters[id].englishOpening, zh: openings[id] };
  });
  var continuations = {
    '03': [
      '机构需要知道，与现有记录一致的结构是否对拟议票价给出相同答案。式（3.10）的分歧涉及允许的需求反应；抽样区间则描述在既定限制下估计量的变动。在同一票价下观察更多乘客，不能解决这种分歧。第二个票价只有在能把价格与遗漏的服务和需求冲击分开时才有帮助；福利计算还需要归一化效用尺度下稳定的货币系数。',
      '当识别限制具有经济解释时，系数才对政策有意义。三个诊断记录说明，平坦的计算准则本身不能提供这种解释。选择修正方法之前，研究者必须确定未解决的方向究竟属于总体模型、现有样本，还是数值求值。'
    ],
    '04': [
      '准则的选择决定现有记录如何约束票价反应。似然依赖观测记录的概率规律；矩准则指定哪些偏差获得权重。在模型误设时，即使两个估计量都收敛、计算也都准确，这种选择仍可能改变政策答案。有限混合比较以份额和票款收入的单位呈现这种分歧。',
      '因此，式（4.1）的数学估计量需要两方面的依据。观测过程、制度变异和政策目标支持总体限制；积分规则、导数、容差和停止条件则说明程序求解相应样本问题的准确程度。'
    ]
  };
  Object.keys(continuations).forEach(function (id) {
    var s = chapters[id].secs.find(function (x) { return x.narrativeContinuation; });
    if (!s) throw new Error('Missing narrative continuation in ' + id);
    var retained = s.bl.filter(function (b) { return !['p', 'lead', 'ul', 'ol'].includes(b[0]); });
    s.localizedContinuationBlocks = {
      en: s.englishContinuationBlocks,
      zh: continuations[id].map(function (x) { return ['p', { zh: x, en: '' }]; }).concat(retained)
    };
    s.t.zh = id === '03' ? '识别票价反应' : '选择票价反应的证据';
  });

  var mnl = section('02', 's2');
  paragraph(mnl, 'The general probability is',
    'Conditional on the complete covariate array $X_i$, assume independent mean-zero unit-scale Type I extreme-value shocks with CDF $F(e)=\\exp\\{-e^{-e-\\gamma_E}\\}$. Here $\\gamma_E$ is the Euler–Mascheroni constant. Subtracting this common location from standard extreme-value shocks sets their mean to zero and leaves utility differences unchanged. The resulting MNL probabilities are',
    '给定完整协变量数组 $X_i$，假设冲击跨备选独立，服从均值为零、尺度为一的 I 型极值分布，其分布函数为 $F(e)=\\exp\\{-e^{-e-\\gamma_E}\\}$。$\\gamma_E$ 为欧拉–马歇罗尼常数。从标准极值冲击中减去这个共同位置参数，使均值变为零，同时保留效用差。由此得到的 MNL 概率为');
  paragraph(mnl, 'Intuition:',
    'To prove the formula, keep $X_i$ fixed and condition on the chosen alternative’s shock. Conditional independence makes the probability of defeating all opponents a product. The common centering constant enters the density and the change of variables together:',
    '证明时固定 $X_i$，再以该备选的冲击为条件。条件独立性使胜过全部其他备选的概率成为乘积。共同的中心化常数同时进入密度和换元：');
  derivation(mnl, [
    ['P_{ij}=\\int_{-\\infty}^{\\infty}\\prod_{k\\ne j}F(e+V_{ij}-V_{ik})f(e)\\,de', '以 $\\varepsilon_{ij}=e$ 为条件；选择 $j$ 等价于每个其他冲击都不超过 $e+V_{ij}-V_{ik}$。对 $e$ 积分使用全概率公式。', 'Condition on $\\varepsilon_{ij}=e$. Choosing $j$ requires every other shock to fall below $e+V_{ij}-V_{ik}$; integrating over $e$ uses the law of total probability.'],
    ['f(e)=F^\\prime(e)=e^{-e-\\gamma_E}\\exp\\{-e^{-e-\\gamma_E}\\}', '链式法则给出密度。各对手的分布函数为 $\\exp\\{-e^{-e-\\gamma_E}e^{V_{ik}-V_{ij}}\\}$。', 'The chain rule gives the density. Each opponent contributes $\\exp\\{-e^{-e-\\gamma_E}e^{V_{ik}-V_{ij}}\\}$.'],
    ['A_{ij}=\\sum_k e^{V_{ik}-V_{ij}}>0,\\qquad P_{ij}=\\int_{-\\infty}^{\\infty}e^{-e-\\gamma_E}e^{-A_{ij}e^{-e-\\gamma_E}}\\,de', '乘积中的指数相加。密度提供 $k=j$ 项，因为 $e^{V_{ij}-V_{ij}}=1$。', 'Multiplying adds exponents. The density supplies the $k=j$ term because $e^{V_{ij}-V_{ij}}=1$.'],
    ['t=e^{-e-\\gamma_E},\\quad dt=-t\\,de,\\quad P_{ij}=-\\int_{\\infty}^{0}e^{-A_{ij}t}\\,dt', '当 $e$ 从负无穷变到正无穷时，$t$ 从正无穷变到零。积分中的 $t$ 与雅可比相消，留下负号。', 'As $e$ goes from negative to positive infinity, $t$ goes from infinity to zero. The factor $t$ cancels with the Jacobian, leaving a minus sign.'],
    ['P_{ij}=\\int_0^\\infty e^{-A_{ij}t}\\,dt=\\left[-\\frac{e^{-A_{ij}t}}{A_{ij}}\\right]_0^\\infty=\\frac{1}{A_{ij}}', '交换上下限消去负号。$A_{ij}>0$ 使上限处的指数趋于零。', 'Reversing the limits cancels the minus sign. Since $A_{ij}>0$, the exponential tends to zero at the upper limit.'],
    ['P_{ij}=\\frac{e^{V_{ij}}}{\\sum_k e^{V_{ik}}}', '分子分母同乘 $e^{V_{ij}}$。共同中心化常数从最终概率中消失。', 'Multiply numerator and denominator by $e^{V_{ij}}$. The common centering constant disappears from the final probability.']
  ]);
  paragraph(mnl, 'Direct exponentiation',
    'Direct exponentiation can overflow when some $V_{ij}$ is large. Subtract $a_i=\\max_jV_{ij}$ first: $P_{ij}=\\frac{\\exp(V_{ij}-a_i)}{\\sum_k\\exp(V_{ik}-a_i)}$. The common subtraction leaves the probabilities unchanged.',
    '某个 $V_{ij}$ 很大时，直接取指数可能溢出。先减去 $a_i=\\max_jV_{ij}$，再计算 $P_{ij}=\\frac{\\exp(V_{ij}-a_i)}{\\sum_k\\exp(V_{ik}-a_i)}$。共同减法保留全部概率。');

  var criterion = section('04', 's1');
  var conditionsAt = criterion.bl.findIndex(function (b) { return b[0] === 'eq'; });
  criterion.bl.splice(conditionsAt, 0, p(
    'Suppose $\\Theta$ is compact, $Q$ is continuous and has the unique global minimizer $\\theta_0$, and the measurable estimate belongs to $\\Theta$. Uniform convergence of the sample criterion and a nonnegative optimization error $a_N=o_p(1)$ imply consistency. The separation proof follows under these conditions.',
    '设 $\\Theta$ 紧致，$Q$ 连续且具有唯一全局最小点 $\\theta_0$，可测估计量属于 $\\Theta$。样本准则的一致收敛，加上非负优化误差 $a_N=o_p(1)$，蕴涵一致性。下列分离证明在这些条件下成立。'));
  criterion.bl.splice(conditionsAt + 2, 0, ['deriv', [
    ['C_\\epsilon=\\{\\theta\\in\\Theta:\\norm{\\theta-\\theta_0}\\ge\\epsilon\\},\\quad \\delta_\\epsilon=\\min_{C_\\epsilon}[Q(\\theta)-Q(\\theta_0)]>0', '固定 $\\epsilon>0$。若集合为空，所需概率已经为零；否则紧致性、连续性和唯一性给出正的分离常数。', 'Fix $\\epsilon>0$. If the set is empty the required probability is zero; otherwise compactness, continuity, and uniqueness give a positive separation constant.'],
    ['u_N=\\sup_\\Theta|Q_N-Q|,\\quad Q_N(\\widehat\\theta_N)-Q_N(\\theta_0)\\le a_N', '样本下确界不大于 $Q_N(\\theta_0)$，所以近似最小化条件给出第二个不等式。', 'The sample infimum is no larger than $Q_N(\\theta_0)$, so approximate minimization gives the second inequality.'],
    ['\\begin{aligned}Q(\\widehat\\theta_N)-Q(\\theta_0)&=[Q(\\widehat\\theta_N)-Q_N(\\widehat\\theta_N)]\\\\&\\quad+[Q_N(\\widehat\\theta_N)-Q_N(\\theta_0)]\\\\&\\quad+[Q_N(\\theta_0)-Q(\\theta_0)]\\\\&\\le 2u_N+a_N.\\end{aligned}', '第一项和第三项由一致误差控制，包括随机估计量所在的位置；中间项由优化误差控制。', 'Uniform error bounds the first and third terms, including at the random estimate. Optimization error bounds the middle term.'],
    ['\\Prb(\\norm{\\widehat\\theta_N-\\theta_0}\\ge\\epsilon)\\le\\Prb(2u_N+a_N\\ge\\delta_\\epsilon)\\longrightarrow0', '若估计量属于 $C_\\epsilon$，准则差至少为 $\\delta_\\epsilon$。两个误差都依概率趋于零，正的分离常数固定，因此得到一致性。', 'Membership in $C_\\epsilon$ requires a criterion gap at least $\\delta_\\epsilon$. Both errors vanish in probability while that positive constant stays fixed, proving consistency.']
  ]]);
  criterion.bl.push(p(
    'For an interior sampling limit, consistency alone is insufficient. On a fixed open neighborhood, assume twice continuous differentiability, uniform Hessian convergence to a deterministic $H(\\theta)$ continuous at $\\theta_0$, nonsingular $H=H(\\theta_0)$, $\\sqrt N\\nabla Q_N(\\theta_0)\\Rightarrow\\mathcal N(0,B)$, and $\\sqrt N\\nabla Q_N(\\widehat\\theta_N)\\to_p0$. For $\\theta\\in\\mathbb R^k$, the gradient is a $k$-vector and $H,B$ are $k$ by $k$. These are the conditions of the book’s interior extremum theorem.',
    '内点估计量的抽样极限需要比一致性更多的条件。在一个固定开邻域内，假设样本准则二阶连续可微，黑塞矩阵一致收敛于确定函数 $H(\\theta)$，该函数在 $\\theta_0$ 连续，且 $H=H(\\theta_0)$ 非奇异；另假设 $\\sqrt N\\nabla Q_N(\\theta_0)\\Rightarrow\\mathcal N(0,B)$ 和 $\\sqrt N\\nabla Q_N(\\widehat\\theta_N)\\to_p0$。当 $\\theta\\in\\mathbb R^k$ 时，梯度是 $k$ 维向量，$H,B$ 均为 $k$ 阶矩阵。这些就是书中内点极值极限定理的条件。'));
  criterion.bl.push(['deriv', [
    ['\\overline H_N=\\int_0^1\\nabla^2Q_N\\{\\theta_0+t(\\widehat\\theta_N-\\theta_0)\\}\\,dt', '一致性使连接真值和估计量的线段以趋于一的概率位于该邻域。沿线段对梯度使用微积分基本定理。', 'Consistency puts the segment between the target and estimate inside the neighborhood with probability approaching one. Apply the fundamental theorem of calculus to the gradient along that segment.'],
    ['\\nabla Q_N(\\widehat\\theta_N)=\\nabla Q_N(\\theta_0)+\\overline H_N(\\widehat\\theta_N-\\theta_0)', '这是向量梯度的精确积分恒等式，不需要假定全部分量共享一个中间点。', 'This is the exact integrated identity for a vector gradient; it requires no single intermediate point shared by all components.'],
    ['\\begin{aligned}\\sqrt N(\\widehat\\theta_N-\\theta_0)&=-\\overline H_N^{-1}\\sqrt N\\nabla Q_N(\\theta_0)\\\\&\\quad+\\overline H_N^{-1}\\sqrt N\\nabla Q_N(\\widehat\\theta_N).\\end{aligned}', '一致黑塞收敛和连续性使 $\\overline H_N\\to_p H$，其逆也收敛。第二项由梯度条件依概率趋于零。', 'Uniform Hessian convergence and continuity give $\\overline H_N\\to_pH$ and convergence of its inverse. The gradient condition makes the second term vanish in probability.'],
    ['\\sqrt N(\\widehat\\theta_N-\\theta_0)\\Rightarrow\\mathcal N(0,H^{-1}BH^{-\\top})', 'Slutsky 定理使第一项趋于 $-H^{-1}Z$，其中 $Z\\sim\\mathcal N(0,B)$。线性变换给出显示的协方差。该矩阵属于根号 N 极限；估计量的协方差约为此矩阵除以 $N$。边界估计量不在这个内点结论范围内。', 'Slutsky’s theorem makes the first term converge to $-H^{-1}Z$, where $Z\\sim\\mathcal N(0,B)$. A linear transformation gives the displayed covariance. This is the root-N covariance; estimator covariance is approximately this matrix divided by $N$. A boundary estimate is outside this interior result.']
  ]]);

  var likelihood = section('04', 's2');
  likelihood.bl.splice(2, 0, p(
    'Proof of the likelihood inequality. Let $\\mu$ be the common dominating measure, $f_0=f_{\\theta_0}$, $A=\\{z:f_0(z)>0\\}$, and $q=\\frac{f_\\theta}{f_0}$ on $A$. Assume $\\E_0[|\\log f_0(Z)|]<\\infty$ and an integrable log ratio. Since $\\log f_\\theta=\\log f_0+\\log q$, both population log likelihoods are finite. The ratio condition also gives $q>0$ almost surely under $P_0$.',
    '似然不等式的证明。令 $\\mu$ 为共同支配测度，$f_0=f_{\\theta_0}$，$A=\\{z:f_0(z)>0\\}$，并在 $A$ 上定义 $q=\\frac{f_\\theta}{f_0}$。假设 $\\E_0[|\\log f_0(Z)|]<\\infty$，并且对数密度比可积。由 $\\log f_\\theta=\\log f_0+\\log q$，两个总体对数似然都有限。密度比条件还保证 $q>0$ 在 $P_0$ 下几乎必然成立。'), ['deriv', [
    ['h(x)=x-1-\\log x,\\quad h^\\prime(x)=1-\\frac{1}{x},\\quad h(1)=0', '在 $x>0$ 上，$h$ 在一之前递减，之后递增。因此 $-\\log x\\ge1-x$，且只有 $x=1$ 时等号成立。', 'For $x>0$, $h$ decreases up to one and increases thereafter. Hence $-\\log x\\ge1-x$, with equality only at one.'],
    ['D_{\\mathrm{KL}}(P_0\\Vert P_\\theta)=\\E_0[-\\log q]\\ge1-\\E_0[q]=1-\\int_A f_\\theta\\,d\\mu\\ge0', '候选密度在 $A$ 上的质量至多为一。若散度为零，两处不等式都必须取等号。非负的 $h(q)$ 期望为零，所以 $q=1$ 在 $P_0$ 下几乎必然成立，且候选密度在 $A$ 外没有质量。两密度因此相对于共同测度几乎处处相同。', 'The candidate density has mass at most one on $A$. If divergence is zero, both inequalities are equalities. Nonnegative $h(q)$ has expectation zero, giving $q=1$ almost surely under $P_0$, with no candidate mass outside $A$. The densities therefore agree almost everywhere under the common measure.'],
    ['f_\\theta=f_0\\ \\text{a.e.}\\quad\\Longrightarrow\\quad D_{\\mathrm{KL}}=0', '反向结论由代入得到。点识别再把概率规律相等转化为参数相等；它不是散度非负所需的条件。', 'The reverse implication follows by substitution. Point identification then converts equal probability laws into equal parameters; it is not needed for nonnegativity of divergence.']
  ]]);

  var klAnswers = [];
  chapters['04'].secs.forEach(function (s) {
    s.bl.forEach(function (b) {
      if (b[0] === 'q') b[2].forEach(function (a) {
        if (a[2] && a[4] && a[4].indexOf('log 1=0') !== -1) klAnswers.push(a);
      });
    });
  });
  if (klAnswers.length !== 1) throw new Error('Unresolved KL reference-answer binding');
  klAnswers[0][3] = klAnswers[0][3].replace(
    '由于 $-\\log$ 是凸函数，Jensen 不等式给出该期望不小于 $-\\log\\E_0[\\frac{f_\\theta}{f_{\\theta_0}}]=-\\log 1=0$，等号当且仅当 $f_\\theta=f_{\\theta_0}$ 几乎处处成立。',
    '在 $A=\\{z:f_{\\theta_0}(z)>0\\}$ 上令 $q=\\frac{f_\\theta}{f_{\\theta_0}}$。在正文的对数比可积条件下，$-\\log$ 的凸性给出 $\\E_0[-\\log q]\\ge-\\log\\E_0[q]=-\\log\\int_A f_\\theta\\,d\\mu\\ge0$，因为候选密度在 $A$ 上的质量至多为一。等号要求 $q=1$ 在 $P_0$ 下几乎必然成立，并且候选密度在 $A$ 外没有质量；这等价于两密度相对于共同测度几乎处处相等。');
  klAnswers[0][4] = klAnswers[0][4].replace(
    'Since $-\\log$ is convex, Jensen gives a value at least $-\\log\\E_0[\\frac{f_\\theta}{f_{\\theta_0}}]=-\\log 1=0$, with equality if and only if $f_\\theta=f_{\\theta_0}$ almost everywhere.',
    'On $A=\\{z:f_{\\theta_0}(z)>0\\}$, set $q=\\frac{f_\\theta}{f_{\\theta_0}}$. Under the exposition’s integrable-log-ratio condition, convexity gives $\\E_0[-\\log q]\\ge-\\log\\E_0[q]=-\\log\\int_A f_\\theta\\,d\\mu\\ge0$, because the candidate density has mass at most one on $A$. Equality requires $q=1$ almost surely under $P_0$ and no candidate mass outside $A$, equivalent to agreement of the densities almost everywhere under the common measure.');

  var residual = section('05', 's3');
  residual.bl.splice(3, 0, ['deriv', [
    ['\\norm{\\widetilde V-V^*}=\\norm{(\\widetilde V-T\\widetilde V)+(T\\widetilde V-TV^*)}', '使用不动点恒等式 $V^*=TV^*$，加减 $T\\widetilde V$。', 'Use the fixed-point identity $V^*=TV^*$, then add and subtract $T\\widetilde V$.'],
    ['\\norm{\\widetilde V-V^*}\\le\\norm{\\widetilde V-T\\widetilde V}+\\norm{T\\widetilde V-TV^*}', '三角不等式分开残差和算子响应。', 'The triangle inequality separates the residual from the operator response.'],
    ['\\norm{\\widetilde V-V^*}\\le r(\\widetilde V)+\\kappa\\norm{\\widetilde V-V^*}', '在同一范数中应用压缩条件。', 'Apply the contraction condition in the same norm.'],
    ['(1-\\kappa)\\norm{\\widetilde V-V^*}\\le r(\\widetilde V),\\qquad\\norm{\\widetilde V-V^*}\\le\\frac{r(\\widetilde V)}{1-\\kappa}', '把最后一项移到左侧，再除以正数 $1-\\kappa$。要保证解误差不超过 $\\eta$，充分的残差停止规则是 $r(\\widetilde V)\\le(1-\\kappa)\\eta$。', 'Move the last term to the left and divide by positive $1-\\kappa$. A sufficient residual stopping rule for solution error at most $\\eta$ is $r(\\widetilde V)\\le(1-\\kappa)\\eta$.']
  ]]);

  residual.bl = residual.bl.filter(function (b) { return !(b[0] === 'co' && b[1] === 'extra' && /Erratum/.test(b[2].en)); });

  var bids = section('08', 's2');
  var inverseStatement = bids.bl.find(function (b) {
    return b[0] === 'co' && b[1] === 'formal' && b[2].en.indexOf('s_n^{-1}(b)') !== -1;
  });
  if (!inverseStatement) throw new Error('Missing auction inverse-strategy statement');
  ['en', 'zh'].forEach(function (lang) {
    inverseStatement[2][lang] = inverseStatement[2][lang].replace(/\\dfrac/g, '\\frac');
  });
  derivation(bids, [
    ['\\frac{d\\Pi}{db}=-G_n(b)^{n-1}+(v-b)(n-1)G_n(b)^{n-2}g_n(b)', '乘积法则给出两个边际：在已有中标概率下多支付一单位，以及提价带来的中标概率增量。第一项是额外支付的边际成本。', 'The product rule gives two margins: paying one unit more at the existing winning probability, and the extra chance of winning. The first term is the marginal cost of the higher payment.'],
    ['(v-b)(n-1)g_n(b)=G_n(b)', '内点最优使导数为零。$n\\ge2$ 且 $G_n(b)>0$ 时，可除以 $G_n(b)^{n-2}$。', 'An interior optimum sets the derivative to zero. With $n\\ge2$ and $G_n(b)>0$, divide by $G_n(b)^{n-2}$.'],
    ['v=b+\\frac{G_n(b)}{(n-1)g_n(b)}', '再用 $g_n(b)>0$ 除以正数 $(n-1)g_n(b)$。严格递增的均衡策略把这个价值对应到所观测的出价。', 'Since $g_n(b)>0$, divide by positive $(n-1)g_n(b)$. A strictly increasing equilibrium strategy associates this value with the observed bid.']
  ]);
  var intuition = bids.bl.find(function (b) { return b[0] === 'co' && b[1] === 'intuition'; });
  intuition[2] = {
    en: 'The bid is the payment on winning; the fraction is the equilibrium markup of value over bid. The marginal winning probability is $(n-1)G_n(b)^{n-2}g_n(b)$. At a given CDF level, greater density raises that margin and lowers shading. Across different bid positions both the CDF and density change, so their ratio determines the markup. The bidder count must also be held explicit.',
    zh: '出价是中标时的支付，分式则是价值超过出价的均衡加成。中标概率的边际变化为 $(n-1)G_n(b)^{n-2}g_n(b)$。在给定分布函数水平下，更大密度提高这一边际并减少压价。不同出价位置的分布函数和密度都会变化，因此要由两者的比率确定加成，同时明确投标人数。'
  };
  bids.bl = bids.bl.filter(function (b) { return !(b[0] === 'co' && b[1] === 'extra' && /Erratum/.test(b[2].en)); });
  var worked = section('08', 's4');
  var workedEq = worked.bl.find(function (b) { return b[0] === 'eq'; });
  workedEq[1] = '\\begin{aligned}v&=0.40,\\quad b=0.30,\\quad G_4(b)=0.40,\\quad g_4(b)=\\frac{4}{3},\\\\0.30+\\frac{0.40}{3\\left(\\frac{4}{3}\\right)}&=0.30+0.10=0.40.\\end{aligned}';
  workedEq[2] = '$v=0.40$ 的完整算例：压价为 0.10 个归一化单位';
  workedEq[3] = 'The worked case $v=0.40$: shading is 0.10 normalized units';

  var reserve = section('08', 'reserve-derivation');
  reserve.bl.splice(1, 0, p(
    'With independent uniform values, fixed $n\\ge2$, risk neutrality and reserve $r\\in[0,1]$, a type $v$ can imitate a participating type $w\\ge r$. Its profit is $(v-b_r(w))w^{n-1}$. The threshold type bids $b_r(r)=r$. These restrictions determine the bidding rule before revenue is calculated.',
    '在独立均匀价值、固定 $n\\ge2$、风险中性和保留价 $r\\in[0,1]$ 下，类型 $v$ 可以模仿参与者类型 $w\\ge r$，利润为 $(v-b_r(w))w^{n-1}$。临界类型出价 $b_r(r)=r$。计算收入之前，先用这些限制推导投标规则。'), ['deriv', [
    ['-b_r^\\prime(v)v^{n-1}+(v-b_r(v))(n-1)v^{n-2}=0', '对模仿类型 $w$ 求导，并在内点均衡 $w=v>r$ 评价。', 'Differentiate with respect to the imitated type $w$ and evaluate at interior equilibrium $w=v>r$.'],
    ['v b_r^\\prime(v)+(n-1)b_r(v)=(n-1)v', '用 $v^{n-2}>0$ 相除后移项。', 'Divide by $v^{n-2}>0$ and rearrange.'],
    ['\\frac{d}{dv}\\{v^{n-1}b_r(v)\\}=(n-1)v^{n-1}', '两边乘以 $v^{n-2}$；左边由乘积法则组成完整导数。', 'Multiply by $v^{n-2}$; the product rule combines the left side into a complete derivative.'],
    ['v^{n-1}b_r(v)-r^n=\\frac{n-1}{n}(v^n-r^n)', '从 $r$ 积分到 $v$，并使用 $b_r(r)=r$。', 'Integrate from $r$ to $v$ and use $b_r(r)=r$.'],
    ['b_r(v)=\\frac{n-1}{n}v+\\frac{r^n}{nv^{n-1}}', '除以 $v^{n-1}$ 后整理。当 $r=0$ 时，公式用于 $v>0$，零类型由连续性处理。', 'Divide by $v^{n-1}$ and collect terms. For $r=0$ the formula applies to $v>0$, with the zero type handled by continuity.'],
    ['\\frac{d}{dw}\\{(v-b_r(w))w^{n-1}\\}=(n-1)w^{n-2}(v-w)', '代入微分方程后，利润在 $w=v$ 前增加、之后减少。低于保留价的类型不可能通过满足保留价获得正利润；高于最大均衡出价只会为同样的必然中标支付更多。因此这里证明的是整个可行出价范围的最优反应，而不仅是一个一阶条件。', 'Substituting the differential equation makes profit rise until $w=v$ and fall thereafter. Types below the reserve cannot earn positive profit by meeting it; bids above the highest equilibrium bid pay more for the same certain win. This establishes a best response over the feasible bid range, beyond the first-order condition.']
  ]]);
  reserve.bl.push(['deriv', [
    ['\\mathcal R_n(r)=\\int_r^1b_r(v)nv^{n-1}\\,dv=\\int_r^1[(n-1)v^n+r^n]\\,dv', '最高价值的密度是 $nv^{n-1}$。代入投标公式，包含未成交时支付为零的事件；卖方保留价值为零。', 'The highest value has density $nv^{n-1}$. Substitute the bidding rule, retaining zero payment when no sale occurs; the seller’s retention value is zero.'],
    ['\\mathcal R_n(r)=\\frac{n-1}{n+1}(1-r^{n+1})+r^n(1-r),\\quad\\mathcal R_n^\\prime(r)=nr^{n-1}(1-2r)', '分别积分两个项，再求导。对于 $n\\ge2$，导数在 $r=\\frac{1}{2}$ 处从正变负，给出此模型的收入最优保留价。', 'Integrate the two terms separately and differentiate. For $n\\ge2$, the derivative changes from positive to negative at $r=\\frac{1}{2}$, giving the revenue-maximizing reserve in this model.'],
    ['\\mathcal W_n(r)=\\int_r^1v\\,nv^{n-1}\\,dv=\\frac{n}{n+1}(1-r^{n+1})', '无进入成本或其他外部效应时，总剩余等于配置给买者的价值。支付是买卖双方之间的转移。', 'With no entry costs or other external effects, total surplus is allocated buyer value. Payment is a transfer between buyer and seller.']
  ]]);
  var malformed = reserve.bl.find(function (b) { return b[0] === 'eq' && /prime/.test(b[1]); });
  malformed[1] = '\\mathcal R_n(r)=\\frac{n-1}{n+1}(1-r^{n+1})+r^n(1-r),\\quad\\mathcal R_n^\\prime(r)=nr^{n-1}(1-2r)';
  var reserveResult = reserve.bl.find(function (b) { return b[0] === 'p' && /^For fixed \$?n/.test(b[1].en); });
  reserveResult[1] = {
    en: 'Under these restrictions the optimal reserve is $\\frac{1}{2}$. With four bidders, revenue is $\\frac{3}{5}$ at zero reserve and $\\frac{49}{80}$ at the optimum, with no-sale probability $\\frac{1}{16}$. Allocated value decreases as a positive reserve rises. These quantities use normalized model units.',
    zh: '在上述限制下，最优保留价为 $\\frac{1}{2}$。四个投标人时，零保留价收入为 $\\frac{3}{5}$，最优时为 $\\frac{49}{80}$，流拍概率为 $\\frac{1}{16}$。正保留价提高时，配置价值下降。这些量采用归一化模型单位。'
  };
})();

/* Identification and design-based policy calculations. */
(function(){
'use strict';
var P=window.SE_P;
P['01'].secs.find(s=>s.id==='s5').bl=[
  [
    "p",
    {
      "en": "At one fare, several demand curves reproduce the same share. The data can locate that collection of curves without selecting its slope. Chapter 3 gives the formal definitions of observational equivalence and an identified set; here the collection is",
      "zh": "在同一票价下，多条需求曲线都能复现观测份额。数据可以确定这组曲线，却不能从中挑出斜率。第 3 章给出观测等价与识别集的正式定义；这里相容的结构组成"
    }
  ],
  [
    "eq",
    "\\Theta_I(P_0)=\\{\\theta\\in\\Theta:P_{\\theta,e^0}=P_0\\}",
    "与基线总体分布相容的结构",
    "Structures compatible with the baseline population law"
  ],
  [
    "p",
    {
      "en": "For a policy target $\\tau(\\theta,e^1)$, carry every compatible structure into the proposed environment. If they all predict the same outcome, that target is identified even when the coefficients remain unresolved. Different predictions give a range of admissible policy outcomes.",
      "zh": "对政策目标 $\\tau(\\theta,e^1)$，把每个相容结构都带入拟议环境。若它们预测同一结果，即使系数尚未确定，该目标仍可识别；若预测不同，就得到一组可行的政策结果。"
    }
  ],
  [
    "eq",
    "\\mathcal T_I(e^1;P_0)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0)\\}"
  ]
];
var s=P['06'].secs.find(s=>s.id==='s5');
s.t={en:'Design, policy targets, and external environments',zh:'研究设计、政策目标与外部环境'};
s.bl=[
  [
    "p",
    {
      "en": "A transit agency that randomizes a fare offer can learn about that offer before estimating a distribution of commuter tastes. Let $D\\in\\{0,1\\}$ denote receipt and let $Y(d)\\in\\{0,1\\}$ denote ridership under treatment $d$. Assume a well-defined treatment, no interference across sampled commuters, consistency, and assignment independent of $(Y(0),Y(1))$, with both assignments occurring with positive probability.",
      "zh": "公交机构随机分配票价优惠时，可以先识别这项优惠的效果，再决定是否需要估计乘客偏好的分布。令 $D\\in\\{0,1\\}$ 表示接受处理，$Y(d)\\in\\{0,1\\}$ 表示处理为 $d$ 时的乘车结果。假定处理定义明确、样本通勤者之间没有干扰、观测结果满足一致性，且分配独立于 $(Y(0),Y(1))$，两种分配均以正概率发生。"
    }
  ],
  [
    "deriv",
    [
      [
        "\\E[Y\\mid D=1]-\\E[Y\\mid D=0]=\\E[Y(1)\\mid D=1]-\\E[Y(0)\\mid D=0]",
        "一致性把观测结果换成实际处理对应的潜在结果。",
        "Consistency substitutes the potential outcome under the treatment received."
      ],
      [
        "\\E[Y(1)\\mid D=1]-\\E[Y(0)\\mid D=0]=\\E[Y(1)-Y(0)]",
        "随机分配消去条件，得到实验总体的平均处理效应。",
        "Random assignment removes the conditioning, giving the average effect in the experimental population."
      ]
    ]
  ],
  [
    "p",
    {
      "en": "If assignment is an offer $Z$ and receipt is voluntary, write $D(z)$ for receipt under assignment $z$. Assume $0<\\Prb(Z=1)<1$, independence of $Z$ from all potential outcomes and receipt choices, exclusion of a direct assignment effect, monotonicity $D(1)\\ge D(0)$, and a nonzero first stage. Angrist, Imbens and Rubin (1996) show why these conditions identify a complier effect. Exclusion and consistency give the following calculation.",
      "zh": "若随机分配的是邀请 $Z$，而接受与否由个人决定，用 $D(z)$ 表示分配为 $z$ 时的接受状态。假定 $0<\\Prb(Z=1)<1$、$Z$ 独立于全部潜在结果与接受状态、分配没有直接效果、满足单调性 $D(1)\\ge D(0)$，且第一阶段非零。Angrist、Imbens 和 Rubin（1996）说明了这些条件为何识别服从者效应。排除限制与一致性给出以下推导。"
    }
  ],
  [
    "deriv",
    [
      [
        "Y=Y(0)+D(Z)[Y(1)-Y(0)]",
        "排除限制使结果只经实际处理变化。",
        "Exclusion makes the outcome depend on assignment through receipt."
      ],
      [
        "\\E[Y\\mid Z=z]=\\E[Y(0)+D(z)(Y(1)-Y(0))]",
        "一致性与独立性给出每种分配下的均值。",
        "Consistency and independence give the mean under each assignment."
      ],
      [
        "\\Delta_Y=\\E[(Y(1)-Y(0))(D(1)-D(0))]",
        "将 z 为一与零的两式相减，消去共同的基线结果。",
        "Subtract the two assignment means; the baseline outcome cancels."
      ],
      [
        "\\Delta_D=\\E[D(1)-D(0)]=\\Prb\\{D(1)>D(0)\\}>0",
        "单调性使接受状态之差仅对服从者为一，对其他人均为零。",
        "Monotonicity makes the receipt difference one for compliers and zero otherwise."
      ],
      [
        "\\frac{\\Delta_Y}{\\Delta_D}=\\E[Y(1)-Y(0)\\mid D(1)>D(0)]",
        "分子等于服从者概率乘以其平均处理效应，再除以该正概率。",
        "The numerator is the complier probability times their average effect; divide by that positive probability."
      ]
    ]
  ],
  [
    "p",
    {
      "en": "This effect concerns commuters whose receipt changes with the offer. A universal fare change can reach different commuters and alter congestion or service. Those extensions need their own population and equilibrium restrictions.",
      "zh": "该效应对应因邀请而改变接受状态的通勤者。普遍调价可能影响另一批人，也可能改变拥堵或服务水平；这些扩展需要相应的总体与均衡限制。"
    }
  ],
  [
    "p",
    {
      "en": "For per-person receipts $R(p)=p\\,s(p)$, differentiability at the current fare gives a smaller policy calculation. Hold service, population and other demand shifters fixed, or include their responses in the total derivative $s^\\prime(p)$. The product rule gives",
      "zh": "若人均票款收入为 $R(p)=p\\,s(p)$，在当前票价处可微，就能作出一个要求更少的政策计算。需固定服务、总体和其他需求因素，或将其反应纳入总导数 $s^\\prime(p)$。乘积法则给出"
    }
  ],
  [
    "eq",
    "R^\\prime(p)=\\underbrace{s(p)}_{\\text{continuing riders}}+\\underbrace{p\\,s^\\prime(p)}_{\\text{demand response}}",
    "第一项为继续乘车者多支付的票款，第二项为需求反应带来的收入变化。",
    "The first term is extra receipts on continuing riders; the second is the receipt change from the demand response."
  ],
  [
    "p",
    {
      "en": "The current share and its derivative suffice for this marginal receipt question. The sufficient-statistic approach to welfare similarly combines identified responses with the optimizing and accounting restrictions for the particular welfare derivative (Chetty, 2009). Sufficiency depends on the target and these restrictions.",
      "zh": "当前份额及其导数足以回答这个边际收入问题。福利的充分统计量方法也把识别出的反应与特定福利导数所需的最优化及核算限制结合起来（Chetty，2009）。“充分”取决于所问的目标及所维持的限制。"
    }
  ],
  [
    "eq",
    "R(p^1)-R(p^0)=\\int_{p^0}^{p^1}[s(p)+p\\,s^\\prime(p)]\\,dp",
    "若需求在整个区间连续可微，微积分基本定理给出有限收入变化。",
    "If demand is continuously differentiable along the interval, the fundamental theorem of calculus gives the finite receipt change."
  ],
  [
    "p",
    {
      "en": "A derivative at one fare generally does not determine this integral. The randomized experiment, the local receipt derivative and the structural forecast answer different policy questions.",
      "zh": "一个票价处的导数通常不能确定这个积分。随机实验、局部收入导数与结构预测回答的是不同的政策问题。"
    }
  ]
].concat(s.bl);
})();
