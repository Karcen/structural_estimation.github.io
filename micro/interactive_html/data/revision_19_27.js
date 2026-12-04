/* Authored bilingual teaching revisions; numerical implementations remain shared. */
(function () {
  'use strict';
  const P = window.SE_P;
  const pair = (en, zh) => ({en, zh});
  const p = (en, zh) => ['p', pair(en, zh)];
  const eq = tex => ['eq', tex];
  function section(ch, id) {
    const value = P[ch].secs.find(s => s.id === id);
    if (!value) throw new Error('Missing revision destination ' + ch + '/' + id);
    return value;
  }
  function insert(ch, id, index, blocks) { section(ch, id).bl.splice(index, 0, ...blocks); }

  const openings = {
    '19': [
      'Olley 和 Pakes（1996）研究了 1974 至 1987 年的电信设备工厂，其中包括 1984 年 1 月 AT&T 的拆分。他们的面板记录了大量进入和退出。因此，生产函数回归既要解释企业的投入选择，也要处理哪些工厂继续出现在样本中。',
      '在下述模型的单调性限制下，投资反映了管理者选择投入前已知的生产率。工厂关闭会移除面板中的后续产出记录，并改变行业测得的生产率。恢复生产系数需要结合投资信息与未来生产率创新的存续选择。资本增加可以降低退出门槛；OLS 资本系数的偏误方向取决于剔除其他投入后资本与生产率的协方差。企业总量方程把个体选择连接到产业构成，区分工厂内部的生产率提升与进入退出造成的工厂替换。数值配套程序检验总量演化规律，并拟合有来源记录的教学矩。'
    ],
    '20': [
      '进入数据记录了一个市场中实际经营的企业。均衡模型则描述已实现的收益能够支持哪些经营组合。在具有战略替代性的二元博弈中，一些收益实现同时支持 $(1,0)$ 和 $(0,1)$：两家企业都可能成为唯一进入者。只观察到其中一种组合，便留下了选择规则的问题。',
      'Bresnahan 和 Reiss（1991）研究的小市场，把这种不确定性转化成了关于竞争与固定成本的实证问题。前面的进入模型已经解释了进入激励如何产生市场结构；接下来要判断，这种结构的哪些特征依赖均衡选择。在两家企业的战略替代博弈中，均衡可以改变进入者的身份，却不改变进入者的数量。因此，精确的数量分布保留了宽松概率界丢失的信息。对于更一般的博弈，可行性要求同一条可接受的选择规则联合复现所有观察到的概率。显式选择似然与矩不等式对这条规则施加不同限制，政策判断也继承这些限制。'
    ],
    '21': [
      '北美自由贸易协定于 1994 年生效。它的就业后果提出了一个问题，下面的两部门贸易实验也面对同样的问题：当较便宜的制造品使劳动在部门之间转移时，谁的收入发生变化，谁从消费价格下降中获益？贸易暴露回归能够描述各地的差异。要同时核算工资调整、所有权收入与关税收入，则需要一个商品市场与要素市场都出清的经济。',
      '这一选读部分把微观经济核心中的家庭需求与企业决策带入价格和外部选择内生的经济。社会核算矩阵提供平衡的基准，弹性决定经济偏离基准后的反应。关税实验把这些反应连接到所有权收入和家庭福利。数值解需要与预算和市场出清账目一同检验，因为总量收益可以与劳动者或资本所有者的损失并存。'
    ],
    '22': [
      '1979 年 10 月，保罗·沃尔克领导的美联储改变了操作方式，以准备金增长为重点来抑制通胀（Sablik，2013）。有效联邦基金利率的月均值在 1981 年 6 月达到 19.10%，失业率在 1982 年 11 月和 12 月达到 10.8%（圣路易斯联邦储备银行）。CPI-U 的年平均通胀率从 1980 年的 13.5% 降至 1983 年的 3.2%（明尼阿波利斯联邦储备银行）。这里的利率数字是月均值，区别于每日读数或政策目标。政策与预期的变化如何同衰退相互作用？更渐进的紧缩会带来怎样的产出路径？回答这些问题，需要把支出、定价与货币规则联系起来的限制。',
      '沃尔克时期的经历使预期成为政策问题的中心。家庭支出、企业定价与货币规则相互回应。在一项明确的干预中，可以维持偏好、技术与定价系数不变，但这种稳定性是一项需要评估的假设。规则实验改变政策系数，并在维持的机制下重新求解预期。'
    ],
    '23': [
      '一份疲弱的 GDP 数据公布时，政策制定者必须判断，它反映的是暂时的需求不足，还是更低的潜在产出。国民账户观察产出，却不直接观察潜在产出。模型可以利用通胀和后续观测，修正趋势与周期之间的划分。因此，产出缺口估计的修订既反映新信息，也反映解释这些信息所用的限制。',
      '这一选读部分把微观模型中的潜在生产率与消费者类型，连接到较大系统中的不可观测状态。第 20 章对高斯似然的推导提供了共同起点。产出缺口模型使当前滤波与事后平滑的差别具体可见；随机波动率改变观测规律，需要粒子方法。在每项应用中，条件信息与产生观测的决策，共同决定状态估计的含义，以及数据能够识别哪些参数。'
    ],
    '24': [
      '考虑一笔现金转移支付到达流动资产与收入风险各不相同的家庭。有储蓄的家庭能够推迟支出；现金较少的家庭可能花掉更多转移收入，具体取决于信贷可得性、预期收入与可购买的商品。问题是，哪些差异决定总量反应，以及个体决策如何经由工资、回报和政府融资反馈到经济中。',
      '这一选读部分把第 11 章的动态选择扩展到一个群体：储蓄政策产生人口分布，集体决策又可以决定价格。平稳的不完全市场经济为总量冲击和名义定价提供起点。可执行的家庭检查点固定 $r=0.02$ 和 $w=1$。观测数据应用利用五套插补数据，以 2022 年美元计算 2019 年消费者财务调查（SCF）的财富矩。调查净资产与模型中的单一流动资产描述了不同资源；估计前必须明确二者之间的测量对应关系。'
    ],
    '25': [
      '以含 100 个产品、1000 个市场的 BLP 教学计算为例。每次调整随机系数参数，估计器都要反演市场份额以恢复平均效用。外层准则依赖这些平均效用，重复评价便会重复份额计算。中心有限差分计算一次梯度需要 $2\\cdot\\dim(\\theta)$ 次扰动评价；隐式导数可以复用已求解的份额系统。',
      '导数必须沿着恢复的经济对象进入准则。第 21 章的家庭政策与平稳分布产生同样的依赖。隐函数定理对正则解处的残差求导；展开微分跟随有限的数值计算。两者能否一致，取决于光滑性、活跃约束与解的精度。让导数指导优化器或后验采样器之前，可以用独立的扰动求解评估这些条件。'
    ],
    '26': [
      '第 21 章的家庭经济必须先求解储蓄政策并传播分布，财富矩才能进入估计器。面对 500 个财富网格点、七个生产率状态以及总量不确定性，在许多候选参数上重复这一计算可能代价很高。代理模型从一组已完成的求解中学习参数到矩的映射。',
      '假设模型要解释最高十分位的财富份额。如果矩映射在某个方向很平坦，对该份额影响甚微的近似仍可能显著移动贴现因子的估计。因此，训练误差必须结合权重矩阵、参数敏感性与估计准则解释。神经似然、后验和政策函数近似的是不同对象。把每个候选估计送回参考求解器检验，才能将预测精度连接到这项近似所服务的经济判断。'
    ],
    '27': [
      '复现者打开 FRED 货币模型示例，看到 GDP 增长率、年化通胀率和联邦基金利率的季度平均值。恢复估计需要确定数据版本、计算增长率所用的前一季度、利率归一化、固定的 NK 系数与初始状态协方差。这些输入决定似然。在 SCF 示例中，一个家庭的五条插补记录代表同一个抽中家庭，须作为调查插补数据合并。',
      '一个报告数字依赖从原始观测，经变换、模型求解，到估计的完整路径。明确这些依赖，复现者才能区分数据版本变化、经济限制变化与数值误差。项目依赖图、来源记录与清单把这些证据带入计算；期刊要求则明确实证结论能够被检验所需的访问与验证条件。'
    ]
  };
  Object.keys(openings).forEach(ch => {
    if (!Array.isArray(P[ch].englishOpening) || P[ch].englishOpening.length !== 2)
      throw new Error('Missing English narrative source for chapter ' + ch);
    P[ch].localizedOpening = {en:P[ch].englishOpening, zh:openings[ch]};
  });

  // The innovation is v_t in both chapters; eta_t denotes measurement noise.
  const k22 = section('22', 's5');
  function innovationNames(value) {
    if (typeof value === 'string') return value.replace(/\\eta_t/g, 'v_t');
    if (Array.isArray(value)) return value.map(innovationNames);
    if (value && typeof value === 'object') Object.keys(value).forEach(k => value[k]=innovationNames(value[k]));
    return value;
  }
  k22.bl = innovationNames(k22.bl);
  k22.bl[15] = p('The gain maps the innovation into revisions of the latent state. Its loading combines the state-observation covariance with the innovation covariance; the sizes of arbitrary matrix entries need not follow a scalar ordering.',
    '增益把新息映射为潜在状态的修订。它同时包含状态与观测的协方差和新息协方差；任意矩阵元素的大小并不遵循一个简单的标量排序。');
  const conditioning = [
    p('The update follows from Gaussian conditioning. Conditional on the past, put $P=P_{t|t-1}$, $F=F_t$, and $u_t=s_t-s_{t|t-1}$. Require a jointly Gaussian initial state and independent Gaussian shocks across dates, between state and measurement equations, and independent of that initial state. With positive-definite $F$, the joint covariance is',
      '更新公式来自高斯条件化。给定过去信息，记 $P=P_{t|t-1}$、$F=F_t$ 和 $u_t=s_t-s_{t|t-1}$。维持高斯初始状态，以及跨期、状态方程与测量方程之间、相对于初始状态相互独立的高斯冲击。若 $F$ 正定，联合协方差为'),
    eq("\\operatorname{Cov}\\left(\\begin{pmatrix}u_t\\\\v_t\\end{pmatrix}\\mid Y_{t-1}\\right)=\\begin{pmatrix}P&PZ^\\top\\\\ZP&F\\end{pmatrix}"),
    p('Proof. Set $K=PZ^\\top F^{-1}$, of size $n_s\\times n_y$. The residual $q_t=u_t-Kv_t$ is uncorrelated with $v_t$ because',
      '证明。令 $K=PZ^\\top F^{-1}$，维度为 $n_s\\times n_y$。残差 $q_t=u_t-Kv_t$ 与 $v_t$ 不相关，因为'),
    eq("\\operatorname{Cov}(q_t,v_t\\mid Y_{t-1})=PZ^\\top-KF=0"),
    p('Joint Gaussianity makes these residuals conditionally independent. The conditional mean of $q_t$ is zero and its covariance is',
      '联合高斯性使二者条件独立。$q_t$ 的条件均值为零，协方差为'),
    eq("\\begin{aligned}\\operatorname{Cov}(q_t\\mid Y_{t-1})&=P-KZP-PZ^\\top K^\\top+KFK^\\top\\\\&=P-PZ^\\top F^{-1}ZP=(I-KZ)P.\\end{aligned}"),
    p('Thus $\\mathbb E[u_t\\mid Y_t]=Kv_t$, and the covariance is the expression above. This proves the gain and update equations under the stated law. A covariance regression by itself gives the best linear predictor, while joint Gaussianity gives the exact conditional mean.',
      '因此，$\\mathbb E[u_t\\mid Y_t]=Kv_t$，协方差即上式。这在所声明的分布规律下证明了增益与更新公式。单凭协方差回归只能得到最优线性预测，联合高斯性才能进一步给出精确的条件均值。')
  ];
  insert('22', 's5', 10, conditioning);
  const s23 = section('23','s1');
  s23.bl[0] = p('Let $y_t\\in\\mathbb R^p$ and $\\alpha_t\\in\\mathbb R^m$. The matrices $Z,H,T,R,Q$ have sizes $p\\times m,p\\times p,m\\times m,m\\times g,g\\times g$. Maintain Gaussian shocks independent across dates, between the two shock sequences, and of the initial state $\\alpha_1\\sim\\mathcal N(a_1,P_1)$.',
    '令 $y_t\\in\\mathbb R^p$、$\\alpha_t\\in\\mathbb R^m$。矩阵 $Z,H,T,R,Q$ 的维度依次为 $p\\times m,p\\times p,m\\times m,m\\times g,g\\times g$。维持高斯冲击跨期、两条冲击序列之间，以及相对于初始状态 $\\alpha_1\\sim\\mathcal N(a_1,P_1)$ 相互独立。');
  s23.bl[1][1] = "y_t=Z\\alpha_t+\\eta_t,\\quad\\eta_t\\sim\\mathcal N(0,H);\\qquad\\alpha_{t+1}=T\\alpha_t+R\\varepsilon_t,\\quad\\varepsilon_t\\sim\\mathcal N(0,Q)";
  insert('23','s2',0,[p('The prior is for $\\alpha_1$: set $a_{1|0}=a_1$ and $P_{1|0}=P_1$ directly at the first observation. Predict from the filtered state starting at $t=2$. Chapter 20 instead starts from a prior for $s_0$ and predicts into the first observation. Stationary initialization makes the two conventions agree; an arbitrary covariance must retain its declared date.',
    '先验对应 $\\alpha_1$：首个观测直接使用 $a_{1|0}=a_1$ 和 $P_{1|0}=P_1$，从 $t=2$ 起才由上期滤波状态预测。第 20 章则从 $s_0$ 的先验预测到首个观测。平稳初始化使两种约定一致，但任意初始协方差必须保留它所对应的日期。')]);
  const diagnostics = section('23','s3');
  diagnostics.bl.splice(3,1,
    p('For diagnostics, factor $F_t=C_tC_t^\\top$ and solve $C_te_t=v_t$. At the true parameters, the stated linear Gaussian model and initialization give independent $e_t\\sim\\mathcal N(0,I_p)$. Innovations at distinct dates are uncorrelated because each has conditional mean zero given the past; joint Gaussianity makes them independent.',
      '诊断时分解 $F_t=C_tC_t^\\top$，并求解 $C_te_t=v_t$。在真实参数下，所声明的线性高斯模型与初始化给出独立的 $e_t\\sim\\mathcal N(0,I_p)$。不同日期的新息不相关，因为每个新息给定过去的条件均值都是零；联合高斯性进一步使它们独立。'),
    p('After parameters have been fitted to the same sample, standardized innovations remain diagnostics rather than an exact independent sample from this law. Jarque–Bera and Ljung–Box test componentwise normality and serial dependence. Finite samples can reject a true null, and parameter fitting, initialization and multiple tests affect the calibration.',
      '参数由同一样本拟合后，标准化新息仍是诊断工具，不能视为从上述分布得到的精确独立样本。Jarque–Bera 与 Ljung–Box 分别检验各分量的正态性和序列依赖。有限样本可以拒绝一个真实的原假设，而参数拟合、初始化和多重检验都会影响校准。'),
    eq("H_j(h)=\\frac{\\sum_{t=T-h+1}^T e_{tj}^2}{\\sum_{t=b+1}^{b+h}e_{tj}^2},\\qquad b+h\\le T-h"),
    p('Choose one component $j$ and nonoverlapping windows of equal length $h$; $b$ records an explicitly declared initial omission for this diagnostic. It does not replace an exact diffuse likelihood. Independent standard Gaussian innovations at known parameters give an $F_{h,h}$ ratio, which can vary widely for small $h$. Fitted parameters and diffuse initialization need their own calibration. A persistent pattern can motivate model revision; one rejection does not identify its cause.',
      '选择一个分量 $j$ 和长度同为 $h$ 的两个不重叠窗口；$b$ 记录这项诊断明确舍弃的初始观测数，不能替代精确的扩散似然。已知参数下的独立标准高斯新息给出 $F_{h,h}$ 分布的比值，$h$ 较小时波动可能很大。拟合参数与扩散初始化需要相应校准。持续的模式可以推动模型修订，但一次拒绝不能确定其原因。')
  );

  insert('24','s3',1,[
    p('Mass preservation is an identity of the constructed transition. Asset weights satisfy $w_{ijk}\\ge0$ and $\\sum_k w_{ijk}=1$; income probabilities satisfy $\\Pi_{je\\prime}\\ge0$ and $\\sum_{e\\prime}\\Pi_{je\\prime}=1$. Summing the update therefore gives',
      '质量守恒是构造转移矩阵所保证的恒等式。资产权重满足 $w_{ijk}\\ge0$ 与 $\\sum_k w_{ijk}=1$；收入概率满足 $\\Pi_{je\\prime}\\ge0$ 与 $\\sum_{e\\prime}\\Pi_{je\\prime}=1$。对更新式求和得到'),
    eq("\\begin{aligned}\\sum_{k,e'}\\mu^{(n+1)}(a_k,e')&=\\sum_{i,j}\\mu^{(n)}(a_i,e_j)\\left(\\sum_k w_{ijk}\\right)\\left(\\sum_{e'}\\Pi_{je'}\\right)\\\\&=\\sum_{i,j}\\mu^{(n)}(a_i,e_j)=1.\\end{aligned}"),
    p('Every summand is nonnegative, so nonnegative mass is preserved too. Check unnormalized mass and the stationary residual. Normalize only negligible floating-point drift; a material discrepancy requires repairing interpolation, out-of-grid policies or transition weights.',
      '每个求和项都非负，因此非负质量也得以保持。检查归一化前的质量和稳态残差；归一化只用于修正可以忽略的浮点漂移。实质性偏差要求修复插值、网格外政策或转移权重。')
  ]);

  const ift = section('25','s2');
  ift.bl[2] = p('Let $F:\\mathbb R^n\\times\\mathbb R^d\\to\\mathbb R^n$ be continuously differentiable near a root $(x_0,\\theta_0)$ with nonsingular $F_x$. There is a unique local continuously differentiable root branch. Its Jacobian is the displayed $n\\times d$ matrix, with all residual Jacobians evaluated at the solution.',
    '设 $F:\\mathbb R^n\\times\\mathbb R^d\\to\\mathbb R^n$ 在根 $(x_0,\\theta_0)$ 附近连续可微，且 $F_x$ 非奇异。局部存在唯一的连续可微根分支。它的雅可比是上式的 $n\\times d$ 矩阵，其中残差雅可比均在解处取值。');
  const iftProof = [
    p('Proof. Set $A=F_x(x_0,\\theta_0)$ and $G_\\theta(x)=x-A^{-1}F(x,\\theta)$. At the reference point $D_xG=0$. Continuity gives a closed ball $B_r(x_0)$ and a parameter neighborhood with $\\|D_xG_\\theta\\|\\le q<1$. The mean-value bound makes $G_\\theta$ a contraction in that ball. Shrink the parameter neighborhood until $\\|G_\\theta(x_0)-x_0\\|\\le(1-q)r$; then',
      '证明。令 $A=F_x(x_0,\\theta_0)$，并定义 $G_\\theta(x)=x-A^{-1}F(x,\\theta)$。参考点处 $D_xG=0$。由连续性，可以取闭球 $B_r(x_0)$ 与参数邻域，使 $\\|D_xG_\\theta\\|\\le q<1$。均值界使 $G_\\theta$ 在该球内成为压缩映射。缩小参数邻域，直到 $\\|G_\\theta(x_0)-x_0\\|\\le(1-q)r$；于是'),
    eq("\\|G_\\theta(x)-x_0\\|\\le q\\|x-x_0\\|+(1-q)r\\le r"),
    p('The iteration stays in the ball and its successive increments obey $\\|x^{(k+1)}-x^{(k)}\\|\\le q^k\\|x^{(1)}-x^{(0)}\\|$. Their geometric sum is finite, so completeness gives a limit and continuity makes it a fixed point. Two fixed points satisfy $\\|x-z\\|\\le q\\|x-z\\|$ and coincide. Invertibility of $A$ makes a fixed point equivalent to a zero of $F$.',
      '迭代留在球内，且相邻增量满足 $\\|x^{(k+1)}-x^{(k)}\\|\\le q^k\\|x^{(1)}-x^{(0)}\\|$。增量的几何级数和有限，完备性因此给出极限，连续性使其成为不动点。两个不动点满足 $\\|x-z\\|\\le q\\|x-z\\|$，故必相同。由于 $A$ 可逆，不动点等价于 $F$ 的零点。'),
    p('Bounded parameter derivatives of $G$ on a smaller neighborhood give',
      '在较小邻域中，$G$ 的参数导数有界，因此'),
    eq("\\|x^*(\\theta+h)-x^*(\\theta)\\|\\le q\\|x^*(\\theta+h)-x^*(\\theta)\\|+L\\|h\\|"),
    p('Rearrangement bounds the root change by $\\frac{L}{1-q}\\|h\\|$. Let $\\Delta x=x^*(\\theta+h)-x^*(\\theta)$. Taylor expansion now gives',
      '移项得到根变化的界 $\\frac{L}{1-q}\\|h\\|$。令 $\\Delta x=x^*(\\theta+h)-x^*(\\theta)$，泰勒展开给出'),
    eq("\\begin{aligned}0&=F(x^*(\\theta)+\\Delta x,\\theta+h)-F(x^*(\\theta),\\theta)\\\\&=F_x\\Delta x+F_\\theta h+o(\\|h\\|),\\\\\\Delta x&=-F_x^{-1}F_\\theta h+o(\\|h\\|).\\end{aligned}"),
    p('Here $F_x$ is $n\\times n$, $F_\\theta$ is $n\\times d$, and nonsingularity persists locally. Continuity of the root, the residual Jacobians and matrix inversion makes this derivative continuous. This proves local existence, uniqueness and the derivative formula.',
      '其中 $F_x$ 为 $n\\times n$，$F_\\theta$ 为 $n\\times d$，非奇异性在局部保持。根、残差雅可比与矩阵求逆的连续性使导数连续。局部存在性、唯一性和导数公式由此得到证明。')
  ];
  ift.bl.splice(3,0,...iftProof);
  ift.bl[ift.bl.length-1] = p('A smooth single-valued best-response map still needs a nonsingular residual Jacobian for IFT; a correspondence is not an ordinary differentiable function. An active-set change may violate smoothness. A small minimum singular value can amplify directions loaded by $F_\\theta$, although sensitivity need not diverge if those loadings vanish. Check inverse amplification and solve residuals in declared units as well as condition numbers. The scalar residual $ax-\\theta$ has condition number one for $a>0$ and derivative $\\frac{1}{a}$. Statistical identification additionally depends on the observation or moment map.',
    '对光滑的单值最佳反应映射应用隐函数定理，仍需残差雅可比非奇异；对应关系不能当作普通可微函数。活跃集合变化可能破坏光滑性。较小的最小奇异值可以放大 $F_\\theta$ 所加载的方向，但若载荷消失，敏感性未必发散。除条件数外，还需在声明的单位下检查逆放大和求解残差。标量残差 $ax-\\theta$ 在 $a>0$ 时的条件数为一，导数却为 $\\frac{1}{a}$。统计识别还依赖观测或矩映射。');
  ift.bl.push(p('For fixed symmetric $W$, let $m\\in\\mathbb R^\\ell$ depend on the recovered mean utilities. The total moment Jacobian is $\\ell\\times d$, and the GMM gradient is a $d$-component column. Differentiating both occurrences of $m$ gives',
    '对于固定对称的 $W$，令 $m\\in\\mathbb R^\\ell$ 依赖恢复的平均效用。全导数雅可比为 $\\ell\\times d$，GMM 梯度为 $d$ 维列向量。对两处 $m$ 分别求导得到'),
    eq("\\nabla_\\theta Q=2\\left(\\frac{dm}{d\\theta}\\right)^\\top Wm,\\qquad\\frac{dm}{d\\theta}=\\frac{\\partial m}{\\partial\\delta}\\frac{d\\delta^*}{d\\theta}+\\frac{\\partial m}{\\partial\\theta}"),
    p('If $W$ depends on parameters, its $k$th derivative adds $m^\\top\\frac{\\partial W}{\\partial\\theta_k}m$. The implicit calculation factors one coefficient matrix and solves for $d$ right-hand sides; its work still depends on dimensions.',
      '若 $W$ 依赖参数，第 $k$ 个导数还要加入 $m^\\top\\frac{\\partial W}{\\partial\\theta_k}m$。隐式计算分解一个系数矩阵，并求解 $d$ 个右端项；工作量仍取决于维度。'));

  insert('25','s3',1,[
    p('Let $S_k=\\frac{dx^{(k)}}{d\\theta}$ be $n\\times d$. Each coordinate follows the chain rule:',
      '令 $S_k=\\frac{dx^{(k)}}{d\\theta}$，维度为 $n\\times d$。逐坐标应用链式法则得到'),
    eq("\\frac{d x_i^{(k+1)}}{d\\theta_j}=\\sum_{\\ell=1}^n\\frac{\\partial T_i}{\\partial x_\\ell}\\frac{d x_\\ell^{(k)}}{d\\theta_j}+\\frac{\\partial T_i}{\\partial\\theta_j},\\qquad S_{k+1}=A_kS_k+B_k"),
    p('Initialize $S_0$ by differentiating the starting rule; a parameter-independent start has $S_0=0$. A finite $K$ gives the derivative of that finite program. For convergence to the root derivative, suppose $x^{(k)}\\to x^*$, the Jacobians are continuous and $\\|A_k\\|\\le q<1$ eventually. Then $S_*=(I-A_*)^{-1}B_*$ exists and',
      '对起始规则求导以初始化 $S_0$；与参数无关的初值给出 $S_0=0$。有限的 $K$ 只给出有限程序的导数。要收敛到根的导数，设 $x^{(k)}\\to x^*$、雅可比连续，且最终有 $\\|A_k\\|\\le q<1$。于是 $S_*=(I-A_*)^{-1}B_*$ 存在，并且'),
    eq("S_{k+1}-S_*=A_k(S_k-S_*)+(A_k-A_*)S_*+(B_k-B_*)"),
    p('The last two terms vanish. For any $\\eta>0$, the norm is eventually bounded by $q\\|S_k-S_*\\|+\\eta$. Iteration gives $\\limsup_k\\|S_k-S_*\\|\\le\\frac{\\eta}{1-q}$; letting $\\eta\\downarrow0$ proves derivative convergence. Primal convergence alone is not this argument.',
      '最后两项趋于零。对任意 $\\eta>0$，范数最终不超过 $q\\|S_k-S_*\\|+\\eta$。迭代后得到 $\\limsup_k\\|S_k-S_*\\|\\le\\frac{\\eta}{1-q}$；令 $\\eta\\downarrow0$，便证明导数收敛。仅原变量收敛并未提供这一论证。')
  ]);
  const fixed = section('25','s3');
  fixed.bl.push(
    p('For a differentiable finite irreducible row-stochastic $Q(\\theta)$ and its normalized invariant column $\\mu$, differentiate both the invariance and total-mass equations:',
      '对于可微、有限、不可约的行随机矩阵 $Q(\\theta)$ 及其归一化不变列向量 $\\mu$，同时对不变性和总质量方程求导：'),
    eq("(I-Q^\\top)\\mu_j=Q_j^\\top\\mu,\\qquad\\mathbf1^\\top\\mu_j=0,\\qquad\\mu_j=\\frac{\\partial\\mu}{\\partial\\theta_j}"),
    p('Row sums give $Q_j\\mathbf1=0$, so the right side has zero sum. The equivalent nonsingular solve is',
      '行和给出 $Q_j\\mathbf1=0$，因此右端项之和为零。等价的非奇异求解为'),
    eq("(I-Q^\\top+\\mu\\mathbf1^\\top)\\mu_j=Q_j^\\top\\mu"),
    p('To prove nonsingularity, suppose the matrix annihilates $z$. Left multiplication by $\\mathbf1^\\top$ gives $\\mathbf1^\\top z=0$ and then $(I-Q^\\top)z=0$. Irreducibility makes this nullspace the span of $\\mu$; its normalization forces $z=0$. Applying the same left multiplication to the derivative equation recovers its zero-sum condition. No strict contraction of the unnormalized transition is assumed.',
      '证明非奇异性：设该矩阵将 $z$ 映射为零。左乘 $\\mathbf1^\\top$ 得到 $\\mathbf1^\\top z=0$，继而 $(I-Q^\\top)z=0$。不可约性使零空间由 $\\mu$ 张成，而归一化迫使 $z=0$。对导数方程作同样的左乘，得到导数的零和条件。这里不假设未归一化的转移是严格压缩。')
  );
  insert('25','s4',3,[
    p('Use column gradients, $g\\in\\mathbb R^q$ and $J_g=\\frac{\\partial g}{\\partial x}\\in\\mathbb R^{q\\times n}$. The KKT equations are $\\nabla_x f+J_g^\\top\\lambda=0$ and $g=0$, with $\\mathcal L=f+\\lambda^\\top g$. Applying the chain rule gives',
      '使用列梯度，令 $g\\in\\mathbb R^q$，且 $J_g=\\frac{\\partial g}{\\partial x}\\in\\mathbb R^{q\\times n}$。KKT 方程为 $\\nabla_x f+J_g^\\top\\lambda=0$ 与 $g=0$，其中 $\\mathcal L=f+\\lambda^\\top g$。链式法则给出'),
    eq("\\begin{pmatrix}\\nabla^2_{xx}\\mathcal L&J_g^\\top\\\\J_g&0\\end{pmatrix}\\begin{pmatrix}\\frac{dx^*}{d\\theta}\\\\\\frac{d\\lambda^*}{d\\theta}\\end{pmatrix}=-\\begin{pmatrix}\\nabla^2_{x\\theta}\\mathcal L\\\\\\frac{\\partial g}{\\partial\\theta}\\end{pmatrix}"),
    p('The top row differentiates stationarity, including the multiplier response; the bottom row differentiates feasibility. The bordered matrix is $(n+q)\\times(n+q)$ and each sensitivity/right-hand block has $d$ columns. Its nonsingularity gives a unique derivative. Constraint qualification and second-order conditions are additionally needed to identify the KKT root with a local optimum.',
      '上行对驻点条件求导，包括乘子的反应；下行对可行性求导。带边矩阵为 $(n+q)\\times(n+q)$，每个敏感性与右端块都有 $d$ 列。非奇异性给出唯一导数。将 KKT 根解释为局部最优解，还需要约束资格与二阶条件。')
  ]);

  const surrogate = section('26','s4');
  surrogate.bl = surrogate.bl.filter((b,i) => ![4,8,12].includes(i));
  insert('26','s4',2,[p('The displacement formula is local: require a nearby surrogate minimizer, an interior exact minimizer with positive-definite Hessian, and a small smooth perturbation. Expanding $0=\\nabla\\widetilde Q(\\widetilde\\theta)$ introduces the surrogate Hessian; replacing it by the exact Hessian additionally requires a small Hessian perturbation. The uniform criterion bound below supplies a different guarantee.',
    '位移公式是局部近似：需要邻近的代理极小点、具有正定 Hessian 的内部精确极小点，以及较小的光滑扰动。展开 $0=\\nabla\\widetilde Q(\\widetilde\\theta)$ 时出现代理 Hessian；用精确 Hessian 替代，还要求 Hessian 扰动较小。下面的一致准则界提供的是另一种保证。')]);
  const boundAt = surrogate.bl.findIndex(b => b[0]==='co' && b[1]==='formal' && b[2].en.startsWith('If $\\sup_\\theta'));
  if (boundAt<0) throw new Error('Missing surrogate bound');
  surrogate.bl.splice(boundAt+1,0,
    p('Proof. For global minimizers on the stated domain, the two-sided criterion error and surrogate optimality give',
      '证明。在声明的定义域上，对全局极小点应用双侧准则误差界与代理最优性，得到'),
    eq("Q(\\widetilde\\theta)\\le\\widetilde Q(\\widetilde\\theta)+\\delta\\le\\widetilde Q(\\theta^*)+\\delta\\le Q(\\theta^*)+2\\delta"),
    p('Quadratic growth with $c>0$ gives $c\\|\\widetilde\\theta-\\theta^*\\|^2\\le2\\delta$ and hence $\\|\\widetilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$. A numerically found local optimum need not satisfy the global-optimality step.',
      '由 $c>0$ 的二次增长，得到 $c\\|\\widetilde\\theta-\\theta^*\\|^2\\le2\\delta$，因此 $\\|\\widetilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。数值找到的局部最优点未必满足其中的全局最优性步骤。')
  );
  const likelihoodAt = surrogate.bl.findIndex(b => b[0]==='eq' && b[1].includes('\\tilde{\\ell}'));
  surrogate.bl.splice(likelihoodAt+2,0,
    p('For the KL bound, use the same prior and suppose $B=\\sup_\\theta|\\widetilde\\ell-\\ell|<\\infty$ over its support, with finite positive normalizers $Z,\\widetilde Z$. Pointwise unnormalized-density bounds give $e^{-B}Z\\le\\widetilde Z\\le e^BZ$. Therefore',
      '对 KL 界，使用同一个先验，并设其支撑集上 $B=\\sup_\\theta|\\widetilde\\ell-\\ell|<\\infty$，归一化常数 $Z,\\widetilde Z$ 有限且为正。未归一化密度的逐点界给出 $e^{-B}Z\\le\\widetilde Z\\le e^BZ$。因此'),
    eq("\\log\\left(\\frac{\\widetilde p(\\theta\\mid y)}{p(\\theta\\mid y)}\\right)=\\widetilde\\ell(\\theta)-\\ell(\\theta)+\\log\\left(\\frac{Z}{\\widetilde Z}\\right)\\le2B"),
    p('Integrating under $\\widetilde p$ proves $\\mathrm{KL}(\\widetilde p\\|p)\\le2B$. Accuracy near one mode does not establish the uniform premise; check other modes and tails as well.',
      '在 $\\widetilde p$ 下积分，即证明 $\\mathrm{KL}(\\widetilde p\\|p)\\le2B$。单个众数附近的精度不能建立一致前提，还需检验其他众数和尾部。')
  );
  const pricing = section('22','s2');
  const phillipsAt = pricing.bl.findIndex(b => b[0]==='eq' && b[1].includes('\\kappa') && b[1].includes('mc'));
  if (phillipsAt<0) throw new Error('Missing Phillips-curve destination');
  pricing.bl.splice(phillipsAt,0,
    p('For the first-order pricing result, maintain $0<\\theta<1$, $0<\\beta<1$, $\\epsilon>1$ and a symmetric zero-inflation steady state. Write $p_t=\\log P_t$, $p_t^*=\\log P_t^*$ and $q_t=p_t^*-p_t$. Linearizing price aggregation gives $p_t=(1-\\theta)p_t^*+\\theta p_{t-1}$, hence',
      '推导一阶定价结果时，维持 $0<\\theta<1$、$0<\\beta<1$、$\\epsilon>1$ 与对称的零通胀稳态。记 $p_t=\\log P_t$、$p_t^*=\\log P_t^*$、$q_t=p_t^*-p_t$。价格聚合的线性化给出 $p_t=(1-\\theta)p_t^*+\\theta p_{t-1}$，因此'),
    eq("\\theta\\pi_t=(1-\\theta)q_t"),
    p('At steady state, the pricing first-order-condition bracket is zero: the desired relative price and the markup times real marginal cost both equal one. Perturbations of its outside weights multiply zero. The remaining bracket is the reset relative-price deviation minus the marginal-cost deviation. With absolutely summable discounted expected first-order terms,',
      '稳态下，定价一阶条件中括号内的项为零：期望相对价格与加成乘实际边际成本都等于一。括号外权重的扰动乘以零后消失。剩下的是重设相对价格的偏离减去边际成本的偏离。若贴现后的一阶项条件期望绝对可求和，得到'),
    eq("0=\\sum_{k=0}^\\infty(\\beta\\theta)^k\\mathbb E_t\\left[q_t-\\sum_{\\ell=1}^k\\pi_{t+\\ell}-\\widehat{mc}_{t+k}\\right]"),
    p('The inflation sum is empty at $k=0$. The geometric sum is $\\frac{1}{1-\\beta\\theta}$. Solve for $q_t$, separate the $k=0$ term, shift the other sums by one date and apply iterated expectations:',
      '$k=0$ 时通胀和为空。几何级数之和为 $\\frac{1}{1-\\beta\\theta}$。求解 $q_t$，分离 $k=0$ 项，将其余求和移后一日期，再应用迭代期望，得到'),
    eq("\\begin{aligned}q_t&=(1-\\beta\\theta)\\sum_{k=0}^\\infty(\\beta\\theta)^k\\mathbb E_t\\left[\\widehat{mc}_{t+k}+\\sum_{\\ell=1}^k\\pi_{t+\\ell}\\right]\\\\&=(1-\\beta\\theta)\\widehat{mc}_t+\\beta\\theta\\mathbb E_t[q_{t+1}+\\pi_{t+1}].\\end{aligned}"),
    p('Substitute $q_t=\\frac{\\theta}{1-\\theta}\\pi_t$ and the same relation next period. The expected-inflation coefficients add to $\\beta\\theta+\\beta(1-\\theta)=\\beta$; the marginal-cost coefficient is $\\frac{(1-\\theta)(1-\\beta\\theta)}{\\theta}$. This proves the displayed Phillips curve at first order. At $\\theta=0$ the economy is flexible-price and must be treated directly instead of dividing by zero.',
      '代入 $q_t=\\frac{\\theta}{1-\\theta}\\pi_t$ 和下一期的同一关系。预期通胀系数之和为 $\\beta\\theta+\\beta(1-\\theta)=\\beta$；边际成本系数为 $\\frac{(1-\\theta)(1-\\beta\\theta)}{\\theta}$。这证明了下面的一阶菲利普斯曲线。$\\theta=0$ 时经济采用灵活价格，必须直接处理，不能除以零。')
  );

  const linear = section('22','s3');
  function mapStrings(value, transform) {
    if (typeof value === 'string') return transform(value);
    if (Array.isArray(value)) return value.map(v => mapStrings(v,transform));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k,v]) => [k,mapStrings(v,transform)]));
    return value;
  }
  for (const id of ['s3','s4']) {
    const sec = section('22',id);
    sec.bl = sec.bl.map(b => mapStrings(b, text => text.replaceAll('\\varepsilon_t^m','\\widetilde\\varepsilon_t^m')));
  }
  linear.bl = linear.bl.map(b => {
    if (b[0] !== 'eq' || !b[1].includes('\\rho_i') || !b[1].includes('\\phi_\\pi')) return b;
    b[1] = b[1].replaceAll('\\phi_\\pi','\\widetilde\\phi_\\pi').replaceAll('\\phi_y','\\widetilde\\phi_y');
    return b;
  });
  const ruleAt = linear.bl.findIndex(b => b[0]==='eq' && b[1].includes('\\rho_i') && b[1].includes('\\widetilde\\phi_\\pi'));
  if (ruleAt < 1) throw new Error('Missing linear policy rule');
  linear.bl[ruleAt-1] = p('The earlier Taylor rule is in net-rate units. Subtract $\\bar i$ and divide by $1+\\bar i$. With $\\widehat i_t=\\frac{i_t-\\bar i}{1+\\bar i}$ to first order, define',
    '前面的泰勒规则采用净利率单位。减去 $\\bar i$ 后除以 $1+\\bar i$。由于一阶近似下 $\\widehat i_t=\\frac{i_t-\\bar i}{1+\\bar i}$，定义');
  linear.bl.splice(ruleAt,0,
    eq('\\widetilde\\phi_\\pi=\\frac{\\phi_\\pi}{1+\\bar i},\\quad\\widetilde\\phi_y=\\frac{\\phi_y}{1+\\bar i},\\quad\\widetilde\\varepsilon_t^m=\\frac{\\varepsilon_t^m}{1+\\bar i},\\quad\\widetilde\\sigma_m=\\frac{\\sigma_m}{1+\\bar i}'),
    p('The following rule and full Calvo state use these rescaled objects. The primitive coefficients, prior and one-for-one net-rate interpretation retain their original units. For independent innovations, the full-model shock covariance is $Q=\\operatorname{diag}(\\sigma_a^2,\\widetilde\\sigma_m^2,\\sigma_p^2)$. The reduced NK checkpoint defines its own coordinates; its retained estimates are a separate calculation.',
      '下面的规则与完整 Calvo 模型状态使用这些重新缩放的对象。原语系数、先验以及净利率一比一反应的解释仍保留原来的单位。若创新相互独立，完整模型的冲击协方差为 $Q=\\operatorname{diag}(\\sigma_a^2,\\widetilde\\sigma_m^2,\\sigma_p^2)$。简化 NK 检查模型另行定义自己的坐标，其保留估计属于另一项计算。')
  );
  section('23','s2').bl[4] = p('For a stationary state, initialize with mean zero and the Lyapunov covariance $P_1=TP_1T^\\top+RQR^\\top$. Exact diffuse filtering separates finite and diffuse covariance components; observed directions resolve their diffuse uncertainty as information arrives. Fixed-interval smoothing runs backward from $T$, giving $a_{t|T}=a_{t|t-1}+P_{t|t-1}r_{t-1}$. Its covariance is no larger than the filtered covariance in positive-semidefinite order. Disturbance smoothing yields conditional structural innovations $\\widehat\\varepsilon_t=\\mathbb E[\\varepsilon_t|y_{1:T};\\theta]$. These are estimates under the stated model, rather than known historical shocks.',
    '平稳状态以零均值与 Lyapunov 协方差 $P_1=TP_1T^\\top+RQR^\\top$ 初始化。精确扩散滤波分别传播有限协方差与扩散协方差；随着信息到来，可观测方向上的扩散不确定性得到消解。固定区间平滑从 $T$ 向前反推，给出 $a_{t|T}=a_{t|t-1}+P_{t|t-1}r_{t-1}$；其协方差在半正定序下不大于滤波协方差。扰动平滑得到结构创新的条件估计 $\\widehat\\varepsilon_t=\\mathbb E[\\varepsilon_t|y_{1:T};\\theta]$。这些是所声明模型下的估计，并非已知的历史冲击。');

  const validation = section('26','s8');
  validation.bl[0] = p('Pass candidate estimates back through the reference model. Compare held-out predictions, the weighted criterion, derivatives and posterior-region checks against the task the surrogate is intended to support.',
    '把候选估计重新代入参考模型。结合代理要支持的推断任务，比较留出预测、加权准则、导数以及后验区域内的检查结果。');
  validation.bl[1] = p('On a held-out test set drawn from the stated design, let $\\bar f$ be the mean reference moment vector. The relative RMSE below requires a positive denominator.',
    '从所声明设计抽取留出测试集，记 $\\bar f$ 为参考矩向量的测试集均值。下面的相对 RMSE 要求分母为正。');
  validation.bl[3] = ['p',pair('A relative RMSE below 1% means squared prediction error is less than $10^{-4}$ times the centered sum of squares on this test set. It does not bound parameter or posterior error. Compare covariance-weighted moment or log-likelihood discrepancies and sensitive parameter directions before deciding how to enrich training.',
    '相对 RMSE 低于 1%，表示这个测试集上的预测误差平方和小于离差平方和的 $10^{-4}$ 倍。它不提供参数或后验误差界。决定如何扩充训练前，应比较按协方差加权的矩误差或对数似然差，并检查敏感参数方向。')];
  validation.bl[7] = ['p',pair('The residual-relative ratio is undefined at an exact fit and unstable near one. It compares two distances at the posterior mean, rather than posterior displacement. Interpret it with moment weights, curvature and checks elsewhere in the posterior; 0.1 is not a universal inference cutoff.',
    '残差相对比值在精确拟合处没有定义，在接近精确拟合时不稳定。它比较后验均值处的两个距离，并非后验位移。应结合矩权重、曲率和后验其他位置的检查来解释；0.1 不是普遍的推断截点。')];
  validation.bl[13] = ['p',pair('If the reference Jacobian norm is zero, report an absolute discrepancy. Value accuracy does not imply derivative accuracy. An optimizer follows surrogate slopes, and weak curvature can amplify even small slope errors. Compare relevant scaled directions, stabilize finite differences against inner-solver tolerance, and inspect the exact criterion near candidates. There is no universal 10% gradient-error threshold.',
    '参考雅可比范数为零时，应报告绝对差异。值精度不保证导数精度。优化器沿代理斜率移动，而弱曲率会放大较小的斜率误差。应比较相关的缩放方向，使有限差分相对于内部求解容差保持稳定，并检查候选附近的精确准则。不存在普遍的 10% 梯度误差阈值。')];
  const slopeQuestion = surrogate.bl.find(b => b[0]==='q');
  slopeQuestion[2][1][3] = '函数值精度不保证雅可比精度。应在独立留出点与敏感方向，将代理雅可比与稳定的精确模型有限差分比较，再检查精确准则与最优点位移；不存在普遍的百分比通过阈值。';
  slopeQuestion[2][1][4] = 'Value accuracy does not ensure Jacobian accuracy. Compare the surrogate Jacobian with stable exact-model finite differences at independent held-out points and in sensitive directions, then check the exact criterion and optimizer displacement. No universal percentage threshold certifies the result.';
  const exercises = section('26','s9');
  exercises.bl[5] = p('Exercise 23.2 uses a closed New Keynesian model with an output-gap equation, Phillips curve, policy rule and shock laws. Declare the remaining fixed parameters before approximating its output and inflation second moments over $(\\kappa,\\phi_\\pi)$.',
    '习题 23.2 使用闭合的新凯恩斯模型，包含产出缺口方程、菲利普斯曲线、政策规则与冲击过程。先声明其余固定参数，再在 $(\\kappa,\\phi_\\pi)$ 上近似产出与通胀的二阶矩。');
  const abcQuestion = exercises.bl[10];
  abcQuestion[2][0][3] = '接受率说明计算成本，不决定后验区间宽度。ABC 的容差及摘要决定其统计目标；摘要是否充分和代理似然是否准确需要分别检查。';
  abcQuestion[2][0][4] = 'The acceptance rate describes computational cost, not posterior interval width. ABC tolerance and summaries define its statistical target; summary sufficiency and surrogate-likelihood accuracy require separate checks.';
  abcQuestion[2][2][3] = '同一数据可以对应不同的统计目标与近似。即便目标相同，容差、代理误差与 Monte Carlo 误差也会改变得到的区间；没有必然相同或更窄的排序。';
  abcQuestion[2][2][4] = 'The same data can support different targets and approximations. Even with a common target, tolerance, surrogate error and Monte Carlo error can change the intervals; equality or a narrower ordering is not guaranteed.';
  exercises.bl.splice(12,0,p('For Exercise 23.4, use $r=0.02$, $y=\\exp(z)$, no borrowing and $c=(1+r)a+y-a^\\prime>0$. Discretize $z^\\prime=0.9z+\\varepsilon^\\prime$ by Tauchen with seven nodes spanning three stationary standard deviations on each side of zero and innovation standard deviation 0.2; constrain next assets to $[0,50]$. Declare interpolation and training seeds.',
    '习题 26.4 设 $r=0.02$、$y=\\exp(z)$、不得借款，且 $c=(1+r)a+y-a^\\prime>0$。对 $z^\\prime=0.9z+\\varepsilon^\\prime$ 使用 Tauchen 离散化：创新标准差为 0.2，七个节点覆盖零两侧各三个平稳标准差；下一期资产限制在 $[0,50]$。声明插值方法与训练随机种子。'));

  const stateSpace = section('22','s4');
  stateSpace.bl[8] = p('The gross-rate log deviation needs the factor $1+\\bar i$ to recover a net-rate deviation. Multiply quarterly decimals by 4 to annualize or by 400 for percentage points. Divide a reported percentage rate by 100 before using decimal equations. Maintain innovations independent across dates, between structural and measurement sequences, and of the Gaussian initial state.',
    '总利率对数偏离需要乘 $1+\\bar i$ 才能还原净利率偏离。季度小数乘 4 得到年化小数，乘 400 得到百分点。报告的百分数利率先除以 100，再代入小数方程。维持创新跨期、结构与测量序列之间，以及相对于高斯初始状态相互独立。');
  stateSpace.bl[24] = p('For the stationary model, set $s_{0|0}=0$ and $P_{0|0}=P_\\infty$. A large finite prior $P_{0|0}=\\kappa I$ approximates diffuse initialization; its likelihood still depends on $\\kappa$, so assess that sensitivity. Exact diffuse filtering propagates finite and diffuse components separately, as in Chapter 19. Observations resolve uncertainty only in directions they inform.',
    '平稳模型使用 $s_{0|0}=0$ 与 $P_{0|0}=P_\\infty$。较大的有限先验 $P_{0|0}=\\kappa I$ 近似扩散初始化；其似然仍依赖 $\\kappa$，因此要评估这种敏感性。精确扩散滤波分别传播有限与扩散分量，见第 19 章。观测只能消解其提供信息的方向上的不确定性。');
  const singularQuestion = stateSpace.bl[26];
  singularQuestion[2][1][3] = '模型不会自动把观测改成外生变量。应计算新息协方差并检查观测限制；冲击与观测数量本身不能决定每期的秩。';
  singularQuestion[2][1][4] = 'The model does not automatically reclassify an observation as exogenous. Compute the innovation covariance and inspect observation restrictions; shock and observation counts alone do not determine its rank at each date.';
  singularQuestion[2][2][3] = '潜在问题涉及似然的有效性，而不仅是速度。若新息协方差奇异，全维高斯密度便无效；若并不奇异，仍需检查所指定观测系统。';
  singularQuestion[2][2][4] = 'The potential issue concerns likelihood validity, not merely speed. A singular innovation covariance invalidates the full-dimensional Gaussian density; if it is nonsingular, the declared observation system still needs checking.';
  stateSpace.bl = stateSpace.bl.filter((b,i) => ![12,14].includes(i));
  section('23','s2').bl[3] = ['co','formal',pair('The gain is a conditional regression coefficient: $K_t=\\operatorname{Cov}(\\alpha_t,v_t|y_{1:t-1})[\\operatorname{Var}(v_t|y_{1:t-1})]^{-1}$. In a scalar direct-observation model, more state uncertainty relative to measurement noise gives the observation greater weight. In several dimensions, the loading $Z$ and state-observation covariance determine which directions update; uncertainty in an unobserved, uncorrelated direction need not change its mean. The Joseph covariance update is $P_{t|t}=(I-K_tZ)P_{t|t-1}(I-K_tZ)^\\top+K_tHK_t^\\top$, retaining symmetry and positive semidefiniteness in exact arithmetic and improving numerical stability.',
    '增益是条件回归系数：$K_t=\\operatorname{Cov}(\\alpha_t,v_t|y_{1:t-1})[\\operatorname{Var}(v_t|y_{1:t-1})]^{-1}$。在标量直接观测模型中，相对于测量噪声更大的状态不确定性赋予观测更高权重。多维模型中，载荷 $Z$ 与状态和观测的协方差决定哪些方向得到更新；不可观测且不相关方向上的不确定性未必改变其均值。Joseph 协方差更新为 $P_{t|t}=(I-K_tZ)P_{t|t-1}(I-K_tZ)^\\top+K_tHK_t^\\top$，在精确算术下保持对称与半正定，并改善数值稳定性。')];

  const threshold = section('22','s2');
  const principleAt = threshold.bl.findIndex(b => b[0]==='co' && b[2].en.includes('Taylor principle'));
  if (principleAt<0) throw new Error('Missing Taylor principle explanation');
  threshold.bl[principleAt] = ['p',pair('For the basic linear model without output feedback or inertia, the Taylor principle is $\\widetilde\\phi_\\pi>1$ in gross-rate log coordinates, equivalent to $\\phi_\\pi>1+\\bar i$ in the net-rate rule. The familiar threshold of one presumes normalized rate deviations or a negligible steady-state rate. With output feedback, inertia or other dynamics, check the full generalized roots and the relevant rank condition.',
    '在不含产出反馈或惯性的基本线性模型中，泰勒原则在总利率对数坐标下为 $\\widetilde\\phi_\\pi>1$，等价于净利率规则中的 $\\phi_\\pi>1+\\bar i$。常见的阈值一预设了归一化利率偏离或可以忽略的稳态利率。若包含产出反馈、惯性或其他动态，应检查完整广义根与相应秩条件。')];
  const exercises22 = section('22','s12');
  exercises22.bl = exercises22.bl.map(b => b[0]==='q' && b[1].en.startsWith('**Exercise 1 (') ? mapStrings(b, text => text.replaceAll('\\phi_\\pi','\\widetilde\\phi_\\pi').replaceAll('\\phi_y','\\widetilde\\phi_y').replace('nominal rate','normalized nominal-rate deviation').replace('名义利率','归一化名义利率偏离')) : b);
  exercises22.bl.splice(1,0,p('Exercise 20.1 uses the gross-rate log coordinates of the linearized full model: feedback is $\\widetilde\\phi_\\pi,\\widetilde\\phi_y$, and the numerical real-rate example uses those normalized rate deviations. Primitive net-rate parameters in later empirical extensions and the separately declared reduced NK checkpoint retain their own units.',
    '习题 22.1 使用完整模型线性化后的总利率对数坐标：反馈系数为 $\\widetilde\\phi_\\pi,\\widetilde\\phi_y$，数值实际利率例子也使用这些归一化利率偏离。后续实证扩展中的原语净利率参数，以及另行定义的简化 NK 检查模型，保留各自单位。'));

  exercises22.bl = exercises22.bl.map(b => b[0]==='q' && b[1].en.startsWith('**Exercise 7 (') ? mapStrings(b, text => text.replaceAll('\\eta_t','v_t')) : b);
}());

/* Project dependencies follow the implemented FRED example. */
(function(){
var s=window.SE_P['27'].secs.find(s=>s.id==='s4');
s.bl.splice(1,3,[
  "p",
  {
    "en": "The implemented FRED example carries retained series through quarterly sample construction, model solution, likelihood evaluation and generated teaching outputs. The diagram follows those dependencies. Appendix C retains the module-by-module file list; the companion index resolves the real paths.",
    "zh": "现有 FRED 应用依次使用留存序列、季度样本构造、模型求解、似然评价及生成的教学输出。下图沿这些依赖展开。附录 C 保留逐模块文件清单，配套索引给出实际路径。"
  }
]);
})();

/* Approved editorial decisions: preserve routes, exercises and numerical data. */
(function () {
  'use strict';
  const pair = (en, zh) => ({en, zh});
  const section = (chapter, id) => window.SE_P[chapter].secs.find(s => s.id === id);
  const graph = section('27', 's2');
  const firstTool = graph.bl.findIndex(b => b[0] === 'p' && b[1].en.startsWith('Several tools exist'));
  const lastTool = graph.bl.findIndex(b => b[0] === 'co' && b[1] === 'extra' && b[2].en.startsWith('Choose a workflow tool'));
  if (firstTool < 0 || lastTool < firstTool) throw new Error('Missing workflow-tool source blocks');
  const toolCode = graph.bl.slice(firstTool, lastTool + 1).filter(b => b[0] === 'code');
  if (toolCode.length !== 2) throw new Error('Missing shared workflow examples');
  const makeCode = toolCode[0].slice();
  makeCode[1] = makeCode[1].replace('    command_to_produce_output', '\tcommand_to_produce_output');
  graph.bl.splice(firstTool, lastTool - firstTool + 1, ['p', pair(
    'The course uses the generation commands recorded in Appendix C. Optional Make, Snakemake and DVC examples are collected in the [workflow appendix](#/appendix/workflow-tools). Choose a tool for the dependencies, data size and repeated tasks in the actual project.',
    '本课程使用附录 C 记录的生成命令。Make、Snakemake 与 DVC 的可选示例集中在[工作流附录](#/appendix/workflow-tools)。应根据实际项目的依赖关系、数据大小与重复任务选择工具。'
  )]);
  window.SE_UI.workflowTools = {
    title: pair('Optional workflow tools', '可选工作流工具'),
    intro: pair('Appendix C: dependencies, retained files and the course build commands.', '附录 C：依赖关系、文件留存与课程构建命令。'),
    blocks: [
      ['p', pair(
        'A build tool records dependencies and chooses which commands to rerun. Its use does not change the model, sample or numerical checks. The fragments below explain rule syntax; they are not a complete pipeline for this repository.',
        '构建工具记录依赖关系，并决定重跑哪些命令。使用工具不会改变模型、样本或数值检查。下面的片段说明规则语法，是示意而非本仓库的完整流水线。')],
      ['p', pair(
        'A Make rule names its target, prerequisites and shell command. A recipe line begins with a tab. Make rebuilds a missing target or one older than a declared prerequisite; configuration and program files belong among the inputs when they affect the result.',
        'Make 规则列出目标、先决文件与 shell 命令。执行命令的行以制表符开头。目标不存在，或比已声明的先决文件旧时，Make 会重建目标；会影响结果的配置和程序文件也应列为输入。')],
      makeCode,
      ['p', pair(
        'Snakemake adds pattern-based rules and scheduling for repeated tasks such as bootstrap samples or specifications. This example uses illustrative file names; the supplied bus entry points are under `code/ch14/scripts/`, with raw inputs under `data/ch14/raw/`.',
        'Snakemake 提供模式规则与重复任务调度，例如不同 bootstrap 样本或设定。此例使用示意文件名；随书公交模型的实际入口在 `code/ch14/scripts/`，原始输入在 `data/ch14/raw/`。')],
      toolCode[1],
      ['p', pair(
        'DVC tracks data and output versions through metadata while file contents can remain outside Git. A local cache retains the contents; a remote can share them when their terms permit. Retain the actual files and their access conditions alongside the version records. Metadata alone cannot restore a missing archive.',
        'DVC 用元数据追踪数据和输出的版本，文件内容可以保存在 Git 之外。内容由本地缓存留存，条款允许时可通过远端共享。版本记录须与实际文件及访问条件一同保存；仅有元数据无法恢复已丢失的归档。')],
      ['p', pair(
        'For this course, activate the Python environment and run these commands from the repository root to rebuild the book and its readers. The module commands in Appendix C reproduce the corresponding calculations.',
        '本课程可在激活 Python 环境后，从仓库根目录运行以下命令，重建教材和阅读页面。对应数值计算由附录 C 列出的模块命令复现。')],
      ['code', 'sh scripts/build_book.sh\npython scripts/build_revision_companion.py --aux build/book/main.aux\npython scripts/build_course_exercises.py', 'bash'],
      ['p', pair(
        'Return to [project dependencies](#/ch/27/s/s2), or open the [printed Appendix C](../book/Structural_Estimation_in_Microeconomics.pdf#nameddest=workflow-tools). The [Make](https://www.gnu.org/software/make/manual/), [Snakemake](https://snakemake.readthedocs.io/) and [DVC](https://dvc.org/doc) manuals describe their maintained interfaces.',
        '返回[项目依赖关系](#/ch/27/s/s2)，或打开[教材附录 C](../book/Structural_Estimation_in_Microeconomics.pdf#nameddest=workflow-tools)。[Make](https://www.gnu.org/software/make/manual/)、[Snakemake](https://snakemake.readthedocs.io/) 与 [DVC](https://dvc.org/doc) 的维护文档说明各自接口。')]
    ]
  };
  const quiz = graph.bl.find(b => b[0] === 'q' && b[1].en.includes('choosing among Make'));
  if (!quiz) throw new Error('Missing workflow-tool question');
  quiz[2][1][3] = 'DVC 用元数据追踪文件版本，文件内容仍需保留在缓存或归档中。是否使用它取决于项目需要；保留和分发数据还须遵守其条款。';
  quiz[2][1][4] = 'DVC tracks file versions through metadata; the contents still need to be retained in a cache or archive. Its use depends on the project, and data retention and distribution remain subject to their terms.';
  quiz[2][2][3] = 'Make 也能表达依赖关系，并根据目标和先决文件的时间戳判断是否重跑。Snakemake 提供模式规则和作业调度；附录 C 给出示意。';
  quiz[2][2][4] = 'Make also expresses dependencies and checks target and prerequisite timestamps. Snakemake offers pattern rules and task scheduling; Appendix C gives schematic examples.';
  quiz[2][3][3] = 'Make 规则可以调用 Python 等语言编写的脚本。附录 C 的规则片段说明语法；实际课程入口仍是仓库中列出的生成脚本。';
  quiz[2][3][4] = 'Make rules can call scripts written in Python or other languages. The Appendix C fragments explain the syntax; the course entry points remain the listed repository scripts.';

  const versioning = section('27', 's7').bl.find(b => b[0] === 'ul' && b[1].some(x => x.en?.includes('.gitignore')));
  if (!versioning) throw new Error('Missing versioning guidance');
  const ignored = versioning[1].findIndex(x => x.en?.includes('.gitignore'));
  versioning[1][ignored] = pair(
    'Keep disposable caches out of Git with a `.gitignore`. Preserve immutable raw inputs and costly checkpoints in an authorized versioned archive; record their exact hashes and access instructions.',
    '用 `.gitignore` 排除可丢弃的缓存。原始输入应保持不变，耗时检查点应保留在获准使用的版本化归档中，并记录准确哈希及访问方式。'
  );

  const optimizer = section('25', 's7').bl[0][1];
  optimizer.en += ' Returning the criterion and gradient together can reuse the same model solution; SciPy also accepts separate objective and gradient callables.';
  optimizer.zh += ' 目标值和梯度可以共用同一次模型求解；SciPy 也接受分别提供的目标函数和梯度函数。';

  const reading = section('24', 's15');
  const methods = reading.bl.find(b => b[0] === 'p' && b[1].en.startsWith('Krusell and Smith'));
  if (!methods) throw new Error('Missing heterogeneous-agent method notes');
  methods[1].en = methods[1].en.replace('Winberry (2018) develops a tractable distribution approximation.',
    'Winberry (2018) develops a tractable distribution approximation. [Reiter (2009)](https://doi.org/10.1016/j.jedc.2008.08.010) combines projection of household policies and distributions with perturbation in aggregate shocks.');
  methods[1].zh = methods[1].zh.replace('Winberry（2018）发展可处理的分布近似。',
    'Winberry（2018）发展可处理的分布近似。[Reiter（2009）](https://doi.org/10.1016/j.jedc.2008.08.010) 将家庭策略和分布的投影近似与总量冲击的摄动相结合。');

  window.SE_UI.notation.rows.push(pair(
    'Logit value calculations use mean-zero shocks by default. The synthetic multiplayer example in Chapter 12, solar stopping in Chapter 14 and capacity experiment in Chapter 16 retain location-zero source conventions, with the appropriate Euler mean term. See the [full convention table](../companion/index.html#notation).',
    'Logit 价值计算默认使用均值为零的冲击。第 12 章合成多玩家例子、第 14 章太阳能停止模型和第 16 章容量实验保留源实现的位置为零约定，并计入相应 Euler 均值项。参见[完整约定表](../companion/index.html#notation)。'
  ));
  const gumbel = window.SE_SYMS.gumbel;
  gumbel.def = pair(
    'The displayed CDF has location zero and unit scale. Centering subtracts its mean; the difference of two iid Gumbel shocks remains logistic.',
    '此处显示位置为零、尺度为一的 CDF。中心化要减去其均值；两个独立同分布 Gumbel 冲击之差仍服从 logistic 分布。'
  );
  gumbel.econ = pair(
    'Choice probabilities remove a common shock location. Dynamic value levels also depend on it, so each application states its convention.',
    '共同冲击位置会在选择概率中相消；动态价值水平仍与它有关，因此各应用须说明采用的约定。'
  );
}());

/* --- CONSOLIDATE 27 -> 24 CHAPTERS --- */
(function () {
  'use strict';
  var P = window.SE_P;
  if (!P || !P['27']) return;
  function remapWorked(secs, oldCh, newCh, offset) {
    (secs || []).forEach(function (s) {
      (s.bl || []).forEach(function (b) {
        if (Array.isArray(b) && b[0] === 'worked' && typeof b[1] === 'string') {
          var parts = b[1].split('.');
          if (Number(parts[0]) === oldCh) {
            b[1] = String(newCh) + '.' + String(Number(parts[1]) + (offset || 0));
          }
        }
      });
    });
  }
  function renumberSecIds(secs) {
    (secs || []).forEach(function (s, idx) {
      if (/^s[0-9]+$/.test(s.id)) s.id = 's' + String(idx + 1);
    });
  }
  function mergeChapters(idA, idB, newId, offsetB) {
    var a = P[idA], b = P[idB];
    remapWorked(b.secs, Number(idB), Number(newId), offsetB);
    var combinedSecs = (a.secs || []).concat(b.secs || []);
    renumberSecIds(combinedSecs);
    var merged = Object.assign({}, a, {
      secs: combinedSecs,
      tail: (a.tail || []).concat(b.tail || [])
    });
    return merged;
  }
  var nextP = {};
  for (var i = 1; i <= 9; i++) {
    var k = String(i).padStart(2, '0');
    nextP[k] = P[k];
  }
  nextP['10'] = mergeChapters('10', '13', '10', 17);
  nextP['11'] = mergeChapters('11', '14', '11', 18);
  nextP['12'] = mergeChapters('12', '15', '12', 20);
  var moved = [
    ['16', '13'], ['17', '14'], ['19', '15'], ['18', '16'],
    ['20', '17'], ['21', '18'], ['23', '19'], ['22', '20'],
    ['24', '21'], ['25', '22'], ['26', '23'], ['27', '24']
  ];
  moved.forEach(function (pair) {
    var oldId = pair[0], newId = pair[1];
    var chObj = P[oldId];
    remapWorked(chObj.secs, Number(oldId), Number(newId), 0);
    nextP[newId] = chObj;
  });
  Object.keys(P).forEach(function (k) { delete P[k]; });
  Object.keys(nextP).forEach(function (k) { P[k] = nextP[k]; });
})();
