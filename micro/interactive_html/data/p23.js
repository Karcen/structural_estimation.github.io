/* Bilingual lesson with current observed-data scope. */
window.SE_P = window.SE_P || {};
window.SE_P["23"] = {
  "sub": {
    "zh": "联储战时依据“产出缺口”把脉经济，但潜在产出、通胀预期、单个企业的生产率与消费者的潜在偏好类型都无法直接进数据。状态空间模型给出统一框架，从历史观测中把“看不见的状态”连同估计误差一起抽出来。",
    "en": "Policymakers lean on the output gap, yet potential output, inflation expectations, a firm productivity, and a consumer type are all unobserved. State-space models infer such latent states from observable histories, and the Kalman filter is the algorithm that does it."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "许多政策相关的核心对象本质上是**潜在(latent)状态**：潜在产出、通胀预期、单家企业生产率、消费者潜在偏好类型。状态空间模型把它们统一处理——观测方程把不可观测状态 $\\alpha_t$ 连到可观测向量 $y_t$，转移方程刻画状态自身的动态。参数给定后，Kalman 滤波(realtime 在线或事后)从观测历史中提取对状态的最优估计；参数本身则用“滤波递推顺带产出的似然”来估计。第 20 章估 DSGE 已用这套似然;本章把它当成通用框架,覆盖表示、滤波、平滑、似然、参数估计与非线性的粒子滤波。",
        "en": "Potential output, expected inflation, firm productivity, a consumers latent type: objects of central interest that have no data column. State-space models infer them through two equations — an observation equation linking data $y_t$ to hidden states $\\alpha_t$, and a transition equation. The Kalman filter (online, or post-hoc via smoothing) extracts the states; the same recursion hands back the likelihood used to estimate parameters. Chapter 20 used this engine for DSGE; here it is the whole framework."
      }
    ],
    [
      "co",
      "why",
      {
        "zh": "为什么不能直接“回归出来”？因为要看的状态没有可观测序列。状态空间把不可观测部分的演化与可观测数据的生成分开,于是三件事各有定位:滤波估计今天的状态、平滑用全样本重估过去、似然用来定参数。一个贯穿性洞见:给定参数 $\\to$ 滤状态，给定数据 $\\to$ 估参数,两件事共享同一递推,靠“预测误差”把拟合衔接起来。",
        "en": "The state of interest has no data column, so we write a model for how it moves and how it shows up in what we measure. Filtering tracks the state, smoothing revises the past, and scoring the innovations gives the likelihood for the parameters — one recursion serves estimation and state inference together."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "**实时产出缺口问题。** 潜在产出不可观测。状态空间模型把产出、通胀与潜在趋势/周期联系起来；滤波器随新观测更新估计，后来的数据也可能改变平滑后的历史缺口。答案取决于模型、初始化、数据版本及参数不确定性。这是待完成 FRED 练习的动机，不是此处已复现的经验估计。",
        "en": "**A real-time output-gap problem.** Potential output is unobserved. A state-space model connects output, inflation and latent trend/cycle states; the filter updates estimates when observations arrive, and later data can change smoothed historical gaps. The answer depends on the model, initialization, data vintage and parameter uncertainty. This is the motivation for the proposed FRED exercise, not an empirical estimate reproduced here."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "状态空间表示与滤波问题",
        "en": "Latent states and the filtering problem"
      },
      "bl": [
        [
          "p",
          {
            "zh": "线性高斯状态空间模型两块:观测方程以 $Z$ 把 $p$ 维权观测 $y_t$ 连到 $m$ 维状态 $\\alpha_t$,状态转移描述 $\\alpha_{t+1}$ 的动态;冲击彼此不相关,初值 $\\alpha_1\\sim\\mathcal{N}(a_1,P_1)$。参数 $\\theta=(Z,H,T,R,Q)$ 决定系统矩阵后,滤波问题即计算条件分布 $\\alpha_t\\mid y_1,\\ldots,y_t;\\theta$。",
            "en": "A linear Gaussian state-space model separates observation from state transition. Once $\\theta=(Z,H,T,R,Q)$ is fixed, the filtering problem is the conditional distribution of the state given data up to $t$."
          }
        ],
        [
          "eq",
          "y_t=Z\\alpha_t+\\varepsilon_t,\\quad \\varepsilon_t\\sim\\mathcal{N}(0,H);\\qquad \\alpha_{t+1}=T\\alpha_t+R\\eta_t,\\quad \\eta_t\\sim\\mathcal{N}(0,Q).",
          "观测方程与状态转移",
          "Observation and transition equations"
        ],
        [
          "co",
          "intuition",
          {
            "zh": "线性高斯状态及观测方程使 Kalman 滤波精确。线性生产率转移本身不使内生投资或劳动观测具有条件外生性或高斯性。生产应用需要联合决策/观测模型，或有效的条件化与工具限制。随机波动率通常需要非线性滤波。",
            "en": "Linear Gaussian state and observation equations give an exact Kalman filter. A linear productivity transition alone does not make endogenous investment or labor observations conditionally exogenous or Gaussian. Production applications require a joint decision/observation model or justified conditioning and instruments. Stochastic volatility generally needs nonlinear filtering."
          }
        ],
        [
          "p",
          {
            "zh": "给定 $\\theta$,上面线性高斯模型的逐步条件分布全是 Gaussian,故 Kalman 滤波**精确**递推均值与协方差。滤(filter)到终点 $T$ 若换成“用全样本估计第 $t$ 期状态”即平滑(smooth):$\\mathbb{E}[\\alpha_t\\mid y_1,\\ldots,y_T]$,信息更多、估计更准,是结构性冲击识别与历史分解的标准输入。",
            "en": "Under linearity and Gaussianity the conditional distributions remain Gaussian, so the Kalman filter is exact and summarized by a mean and covariance. The smoother uses the entire sample for each date and is the workhorse for shock identification and historical decompositions."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "Kalman 滤波与平滑",
        "en": "The Kalman filter and smoother"
      },
      "bl": [
        [
          "eq",
          "a_{t\\mid t-1}=Ta_{t-1\\mid t-1},\\quad P_{t\\mid t-1}=TP_{t-1\\mid t-1}T^{\\top}+RQR^{\\top},\\quad v_t=y_t-Za_{t\\mid t-1},\\quad F_t=ZP_{t\\mid t-1}Z^{\\top}+H;\\qquad K_t=P_{t\\mid t-1}Z^{\\top}F_t^{-1}.",
          "预测步:投影状态、预测误差方差、创新 $v_t$ 与 Kalman 增益系数",
          "Prediction step: forward projection, innovation covariance, innovation $v_t$, and the Kalman gain"
        ],
        [
          "p",
          {
            "zh": "每期两步:预测把上期的滤波状态与协方差经转移方程前推,得到一步前预测 $\\hat y_{t\\mid t-1}=Za_{t\\mid t-1}$;看到 $y_t$ 后更新:$a_{t\\mid t}=a_{t\\mid t-1}+K_tv_t$,$P_{t\\mid t}=(I-K_tZ)P_{t\\mid t-1}$。正确设定下创新序列无关且均值零(白噪声是“模型已经把该学的都学了”的信号)。",
            "en": "Two alternating steps. The prediction step projects the filtered state through the transition equation; once $y_t$ arrives, the update steps the estimate by the gain times the innovation and shrinks the covariance. Under correct specification the innovations are white — the model has already used everything the past forecast."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "增益的解释**像回归系数**:$K_t=\\mathrm{Cov}(\\alpha_t,v_t\\mid y_{1:t-1})\\cdot[\\mathrm{Var}(v_t\\mid y_{1:t-1})]^{-1}$。状态越不确定(相对 $H$),观测信息量越大,估计越往观测靠;状态已很确定时观测几乎不改动估计。数值上用 Joseph 形式 $P_{t\\mid t}=(I-K_tZ)P_{t\\mid t-1}(I-K_tZ)^{\\top}+K_tHK_t^{\\top}$,浮点舍入下仍保对称半正定。",
            "en": "The gain is literally an optimal linear regression of the state on the innovation: large variance makes the estimate move far toward the data, small variance barely moves it. For numerical safety use the Joseph form, which stays symmetric positive semidefinite under round-off."
          }
        ],
        [
          "p",
          {
            "zh": "**初值**:平稳模型取无条件分布 $a_1=0$、$P_1$ 解 Lyapunov 方程 $P_1=TP_1T^{\\top}+RQR^{\\top}$(向量化求解);非平稳状态(随机游走、积分过程)在相关方向“扩散”$P_1\\to\\infty$,由扩散 Kalman(Ansley–Kohn 1985;De Jong 1991)把 $P_1$ 拆有限+无限两部分分别传播,观测足够后扩散分量坍缩(Durbin–Koopman 2012)。**平滑**自 $T$ 反跑:收敛量 $r$ 存“未来观测对过去状态”的增量修正,$a_{t\\mid T}=a_{t\\mid t-1}+P_{t\\mid t-1}r_{t-1}$;平滑协方差在 PSD 序下 $\\le$ 滤波协方差。**扰动平滑**则恢复结构化冲击 $\\hat\\eta_t=\\mathbb{E}[\\eta_t\\mid y_{1:T};\\theta]$,DSGE 的历史分解与反事实路径都靠它(第 20 章)。",
            "en": "Stationary systems start from the Lyapunov steady state with zero mean; nonstationary states need a diffuse prior that the filter folds in and collapses once data accumulate (a smoother runs backward and hands back shocks via the disturbance smoother). Stationary vs diffuse initialization and forward-filter/backward-smooth together produce the shock sequences used for decompositions."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "所列逆向信息向量递推是等价的固定区间平滑形式。RTS 则使用滤波矩与平滑增益。在标准更新增益下，$L_t=T(I-K_tZ_t)$，矩阵顺序不能交换。给定参数，平滑协方差不大于滤波协方差，最后一期两者相同。",
            "en": "The displayed backward information-vector recursion is equivalent fixed-interval smoothing. RTS instead uses filtered moments and a smoothing gain. With the standard update gain, $L_t=T(I-K_tZ_t)$; matrix order matters. Conditional on known parameters, smoothing covariance is no larger than filtering covariance, and both agree at the last date."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "$T(I-K_tZ_t)$ 的顺序来自对更新状态的前推。配对 notebook 验证平稳标量高斯似然与平滑器；它不复现某个两状态数值声明，也不复现实证产出缺口估计。",
            "en": "The order $T(I-K_tZ_t)$ follows from propagating the updated state. The paired notebook validates a stationary scalar Gaussian likelihood and smoother; it does not reproduce a two-state numerical claim or an empirical output-gap estimate."
          }
        ],
        [
          "vis",
          "dsgeIRF",
          {
            "zh": "状态空间模型里的状态就是模型的动态：三方程新凯恩斯模型的脉冲响应给出产出缺口、通胀与名义利率的路径，正是 Kalman 滤波要从中提取的一类对象。改变卡尔沃粘性 $\\theta$ 与泰勒系数 $\\phi_\\pi$ 看状态如何响应。",
            "en": "In a state-space model the states are the model's dynamics: the impulse responses of the three-equation New Keynesian model trace the output gap, inflation and the nominal rate — exactly the kind of object the Kalman filter is asked to extract. Vary Calvo stickiness $\\theta$ and the Taylor coefficient $\\phi_\\pi$ to see the states respond."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "Kalman 滤波似然与诊断",
        "en": "The Kalman filter likelihood and diagnostics"
      },
      "bl": [
        [
          "eq",
          "\\log L(\\theta;Y_T)=-\\frac{Tp}{2}\\log(2\\pi)-\\frac{1}{2}\\sum_{t=1}^T\\Big[\\log|F_t|+v_t^{\\top}F_t^{-1}v_t\\Big],\\qquad v_t=y_t-Za_{t\\mid t-1}.",
          "预测误差分解式对数似然:两项分别惩罚“模型不确定”与“模型错多远”",
          "Prediction-error decomposition: one term penalizes uncertainty, the other misprediction"
        ],
        [
          "p",
          {
            "zh": "滤波不只给出状态,它还顺带递出观测数据 $Y_T$ 的对数似然:联合密度按条件密度的链式法则分解,而线性高斯每个条件密度都以 $Za_{t\\mid t-1}$ 为均值。两项各有含义:$\\log|F_t|$ 惩罚让预测方差高企的参数(模型对未来不确定),$v_t^{\\top}F_t^{-1}v_t$ 惩罚大的预测误差(模型没看准数据)。极大化它即得系统矩阵 $\\theta$ 的 MLE。",
            "en": "The filter outputs the likelihood of the whole sample as a by-product: factor the joint density into conditionals, each Gaussian here. Inside the sum, the log-determinant term penalizes parameters that leave the model uncertain, while the quadratic term penalizes large innovations — that is, fit weighed by prediction errors."
          }
        ],
        [
          "co",
          "extra",
          {
            "en": "Diffuse initial directions need an exact diffuse likelihood or a justified approximation. Numerical adequacy also depends on actual conditioning: the observed conditional FRED fit uses Cholesky innovation solves and Joseph covariance updates after extreme candidate shock scales exposed precision loss. Square-root propagation is another option; double precision alone is not an accuracy certificate.",
            "zh": "弥散初始方向需要精确弥散似然或有依据的近似。数值充分性还取决于实际条件数：实际条件 FRED 拟合在悬殊候选冲击尺度暴露精度损失后采用 Cholesky 创新求解和 Joseph 协方差更新。平方根传播是另一选择，双精度本身不是精度证书。"
          }
        ],
        [
          "p",
          {
            "zh": "**估计后诊断**:把标准化创新 $e_t=F_t^{-\\frac{1}{2}}v_t$ 拿出来——正确设定下应 iid $\\mathcal{N}(0,I)$。正态性(Jarque–Bera)、无自相关(Ljung–Box)与异方差比率 $H(h)$(首尾方差之比应约 1)。任一不过都指向 $T,Z,H,Q$ 里有误设(动态错或漏方差),应在进入贝叶斯之前先修模型而非硬贝叶斯化。",
            "en": "Diagnose using standardized innovations $e_t$: whiteness, Gaussianity (Jarque-Bera), no autocorrelation (Ljung-Box), and a variance ratio near unity. A failure points at a misspecified system (wrong dynamics or a missing variance) — fix the model before Bayesian estimation, since a rejected likelihood is usually informative about what to change."
          }
        ],
        [
          "p",
          {
            "en": "Chapter 20 now evaluates this likelihood on archived FRED observations, fitting three shock scales and three measurement offsets at fixed equilibrium and persistence coefficients. That application is distinct from the unimplemented local-linear output-gap exercise below and from the scalar simulated Kalman benchmark.",
            "zh": "第 20 章现用归档 FRED 观测评估此似然，在固定均衡与持续性系数下拟合三个冲击尺度和三个测量偏移。该应用不同于下文尚未实现的局部线性产出缺口练习，也不同于标量模拟 Kalman 基准。"
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "状态空间参数的 MLE 与贝叶斯估计",
        "en": "MLE and Bayesian estimation of state-space parameters"
      },
      "bl": [
        [
          "eq",
          "\\hat\\theta=\\arg\\max_{\\theta\\in\\Theta}\\log L(\\theta;Y_T);\\qquad p(\\theta\\mid Y_T)\\propto L(\\theta;Y_T)\\,p(\\theta).",
          "MLE(用滤波似然),与把先验并入后验的贝叶斯目标",
          "Maximum likelihood and the Bayesian posterior from the same filter likelihood"
        ],
        [
          "p",
          {
            "zh": "参数进观测量但藏在系统矩阵后,故 MLE 的代价是“每次求值都重跑一遍 Kalman”。薄参数(个位数)BFGS/L-BFGS-B 又快又稳;参数一多(10–30 个)似然面往往多峰,应从多个随机初值或标定初值各起跑。标准误取观测 Fisher 信息 $-\\nabla^2\\log L$ 的逆,Newey–West 三明治可迁就误设。",
            "en": "Each likelihood evaluation runs the whole filter, so optimization cost grows with $T$ and the state dimension. With a handful of parameters BFGS is fine; with 10–30 parameters the surface is multimodal, so restart from many points. Standard errors come from the observed information matrix, optionally with a sandwich correction."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "**命题**:$\\theta^\\star=\\theta^{(s)}+c\\Sigma^{\\frac{1}{2}}\\xi$($\\xi\\sim\\mathcal{N}(0,I)$),按接受概率 $\\alpha=\\min\\{1,\\frac{L(\\theta^\\star;Y_T)p(\\theta^\\star)}{L(\\theta^{(s)};Y_T)p(\\theta^{(s)})}\\}$ 决定收不收。",
              "en": "**Proposal**: random-walk increment; accept using the unnormalized posterior ratio."
            },
            {
              "zh": "**与第 20 章同一台机器**:无非似然求值器换成 Kalman 滤波似然而不是 DSGE 特定似然。$\\Sigma$ 常取 MLE 处 $-\\nabla^2\\log L$ 之逆按目标接受率 20%–40% 缩放;先验负责 $\\beta$ 的长期关系界、方差为正、AR 系数落在 $(-1,1)$ 保平稳。",
              "en": "**Same RWMH as Chapter 20**, only the likelihood evaluator changed; set the proposal covariance from the Hessian and scale to a healthy acceptance rate."
            },
            {
              "zh": "**收敛**:trace 平稳、ACF 快速衰减、$\\hat R<1.05$、有效样本量 ESS 数千量级即足够；对该类模型（5–15 参数）调好的 RWMH 通常 $\\text{ESS}\\approx$ draws 的 5–15%。",
              "en": "**Convergence**: use trace, autocorrelation, Gelman-Rubin $\\hat R$, and effective sample size to confirm the chain has converged."
            }
          ]
        ],
        [
          "co",
          "confusion",
          {
            "zh": "一个常见误区是把“后验贴着先验”读成先验污染了估计。对弱识别的方差/持久性参数这其实是信号:数据几乎没有提供关于该参数的信息,后验忠于先验是诚实的汇报。真正的改善靠加入信息(微观矩)、缩短参数或换模型,而不是把先验摊平或把 MCMC 跑得更久。",
            "en": "A posterior that echoes the prior is not prior contamination; it is an honest report that the data say little about that parameter. Improve inference by adding information or trimming the model, not by widening the prior or running more draws."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**跑完 RWMH 后的三条收敛诊断**：trace 图把 $\\theta_k^{(s)}$ 对抽样 $s$ 画出，收敛的链应像无可见趋势的平稳时间序列；自相关函数度量近似独立所需抽数，有效样本量 $\\mathrm{ESS}=\\frac{S}{1+2\\sum_{j=1}^\\infty\\rho_j}$（$\\rho_j$ 是滞后 $j$ 自相关），推断上几百以上通常够用；Gelman–Rubin 统计量 $\\hat R$ 从分散的起点跑多条链、比较链内与链间方差，**取值超过 1.1 提示未收敛**。对 5–15 个参数的状态空间模型，调好的 RWMH 通常达到总抽数 5–15% 的 ESS 与 $\\hat R<1.05$。",
            "en": "**Three convergence diagnostics after RWMH.** Trace plots display $\\theta_k^{(s)}$ over draws $s$, and a converged chain should look like a stationary time series with no visible trend. The autocorrelation function measures how many draws are needed for approximate independence, and the effective sample size is $\\mathrm{ESS}=\\frac{S}{1+2\\sum_{j=1}^\\infty\\rho_j}$, with $\\rho_j$ the lag-$j$ autocorrelation; an ESS above a few hundred is typically adequate for inference. The Gelman-Rubin statistic $\\hat R$ runs multiple chains from dispersed starting points and compares within-chain to between-chain variance; **values above 1.1 signal non-convergence**. For state-space models with five to fifteen parameters, well-tuned RWMH typically achieves an ESS of 5--15% of total draws and $\\hat R<1.05$."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "极大似然看起来是一个数，其实是「停在容差处的一个数」：优化器在梯度（或似然变化）降到 $\\tau$ 以下时停止，$\\tau$ 越松，报告的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远。诊断表里的梯度范数就是为此而写的。",
            "en": "A maximum-likelihood estimate looks like a number but is really “a number where the optimiser stopped”: it halts once the gradient (or the likelihood change) falls below $\\tau$, and a looser $\\tau$ leaves the reported $\\hat\\theta$ further from $\\theta^*$. That is what the gradient norm in the diagnostics table is for."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "非线性模型的粒子滤波",
        "en": "Particle filter for nonlinear state-space models"
      },
      "bl": [
        [
          "p",
          {
            "zh": "转移或观测方程非线性、或冲击非 Gaussian 时,滤波分布不再是 Gaussian、也没有有限维充分统计量;Kalman 递推(及其均值+协方差两汇总)不再是精确办法。粒子滤波(序列 Monte Carlo)用 $N$ 个带权“粒子”模拟滤波分布并逐期推进。",
            "en": "Nonlinearity or non-Gaussianity breaks the exact summary: the filtering distribution no longer lives in the Gaussian family. Sequential Monte Carlo (the particle filter) instead represents it with a weighted particle cloud and propagates them forward."
          }
        ],
        [
          "eq",
          "\\textsf{Propagate}\\;\\tilde\\alpha_t^{(i)}\\sim p(\\alpha_t\\mid\\alpha_{t-1}^{(i)});\\;\\;\\textsf{Weight}\\;w_t^{(i)}=p(y_t\\mid\\tilde\\alpha_t^{(i)});\\;\\;\\textsf{Resample}\\;\\alpha_t^{(i)}\\sim\\big\\{\\tilde\\alpha_t^{(j)},\\bar w_t^{(j)}\\big\\}.",
          "bootstrap 滤波器：传播 $\\to$ 加权 $\\to$ 重采样的三步递归",
          "Bootstrap filter: propagate, weight, resample"
        ],
        [
          "p",
          {
            "zh": "每期三动作(bootstrap,Gordon–Salmond–Smith 1993):从每个粒子的转移密度抽下一步;按“这个粒子多能解释新观测”给权重 $p(y_t\\mid\\tilde\\alpha_t^{(i)})$;再按归一化权重有放回重采,把粒子集中到高似然区(粒子数趋无穷时逼近精确分布)。",
            "en": "Propagate particles through the transition density, weight each by how well it explains the new observation, and resample with replacement to concentrate the cloud where likelihood is high. As $N\\to\\infty$ the approximation becomes exact, with refined resampling schemes reducing Monte Carlo variance."
          }
        ],
        [
          "co",
          "why",
          {
            "zh": "粒子乘积估计似然。正确初始化与无偏重抽样给出非负无偏估计。使用所示 PMMH 接受率时，参数提议须为对称随机游走，保留的当前似然估计须为正。每次提议生成新估计，拒绝后保留当前估计；扩展目标分布的论证据此给出精确的参数后验。跨种子平均对数似然仍有 Jensen 偏差，Kim–Shephard–Chib 方法则使用高斯混合近似。",
            "en": "The particle product estimates the likelihood. Correct initialization and unbiased resampling give a nonnegative unbiased estimate. For the displayed PMMH ratio, use a symmetric random-walk proposal and a positive retained current estimate. Generate a new estimate for each proposal and retain the current one after rejection. The extended-target argument then gives the exact parameter posterior. Averaging log likelihoods retains Jensen bias; the Kim–Shephard–Chib mixture supplies a Gaussian-mixture approximation."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "系统重抽样成本低且常降低方差，但并非对每种粒子排序及统计量都优于多项式重抽样，应在实际目标下比较所选方法。 Pitt 与 Shephard（1999）的辅助粒子滤波在传播前用预测权重引导粒子选择，适用于观测信息较强的情形。",
            "en": "Systematic resampling is inexpensive and often reduces variance, but does not uniformly dominate multinomial resampling for every particle ordering and statistic. Compare the chosen scheme under the actual target. Pitt and Shephard (1999) introduce auxiliary particle filtering: predictive weights guide particle selection before propagation when observations are informative."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "应用:产出缺口、随机波动率与未观测生产率",
        "en": "Applications: output gap, stochastic volatility, unobserved productivity"
      },
      "bl": [
        [
          "p",
          {
            "zh": "最简单的产出缺口把对数产出写成随机趋势(潜在产出)加周期(缺口):趋势是“双重积分随机游走”(增长率 $g_t$ 自身也游走),故模型含两个扩散初值;缺口 $c_t$ 服从 AR(2)。通货膨胀偏要以它识别趋势与缺口之分,故经 $\\pi_t=\\lambda c_t+\\varepsilon_t^\\pi$ 再加进系统当第二可观测。所有参数(含各方差)由 MLE+Kalman 似然估。",
            "en": "Log output is a trend plus a cycle. The trend is twice-integrated (hence diffuse starts), the cycle is an AR(2), and an NK Phillips curve ties inflation to the gap so the two observables together separate trend from cycle. Parameters and variances are estimated jointly by MLE through the filter likelihood."
          }
        ],
        [
          "p",
          {
            "en": "The manuscript’s 2007–2008 crisis example motivates the difference between a real-time filtered output-gap assessment and a later smoothed assessment. Potential output is unobserved, so both depend on the specified model and data vintage. Laubach–Williams adds a time-varying natural rate as another latent object; the paired scalar benchmark does not estimate an empirical output gap.",
            "zh": "书中以 2007–2008 年金融危机说明实时滤波产出缺口与事后平滑估计的区别。潜在产出不可观测，两种估计都依赖所设模型及数据版本。Laubach–Williams 模型还加入时变自然利率这一潜在状态；配对的标量检查点并未估计实际产出缺口。"
          }
        ],
        [
          "eq",
          "y_t=e^{\\frac{h_t}{2}}\\xi_t,\\quad h_t=\\mu+\\phi(h_{t-1}-\\mu)+\\sigma_\\eta\\eta_t;\\qquad y_{it}=\\beta_k k_{it}+\\beta_l l_{it}+\\omega_{it}+\\varepsilon_{it}^y,\\quad \\omega_{it}=\\rho\\omega_{i,t-1}+\\varepsilon_{it}^\\omega.",
          "随机波动率(SV)与 Olley–Pakes 型生产率状态空间",
          "Stochastic volatility, and the Olley-Pakes productivity state space"
        ],
        [
          "p",
          {
            "zh": "对数平方收益的扰动为非高斯的对数卡方。高斯混合滤波是近似；粒子方法可以保留精确 SV 设定。独立对称冲击刻画聚集及厚尾，但没有额外冲击相关或非对称假设时不会产生杠杆或非对称反应。",
            "en": "Log-squared returns have a non-Gaussian log-chi-square disturbance. Gaussian mixture filtering is approximate; particle methods can retain the exact SV specification. Independent symmetric shocks describe clustering and heavy tails, but do not produce leverage or asymmetric responses without further shock-correlation or asymmetry assumptions."
          }
        ],
        [
          "co",
          "why",
          {
            "zh": "对生产面板滤波需要联合投入需求与产出模型，或经论证的外生性/条件化及工具。假设潜在生产率为 AR(1) 不会修正内生投入选择。所提实证应用需要数据及识别检查，超出配对的标量 Kalman 基准。",
            "en": "Filtering a production panel requires a joint input-demand and output model or justified exogeneity/conditioning and instruments. Endogenous input choice is not corrected by assuming an AR(1) latent productivity law. The proposed empirical applications require data and identification checks beyond the paired scalar Kalman benchmark."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "习题与文献注记",
        "en": "Exercises and bibliographic notes"
      },
      "bl": [
        [
          "worked",
          "23.1"
        ],
        [
          "worked",
          "23.2"
        ],
        [
          "worked",
          "23.3"
        ],
        [
          "worked",
          "23.4"
        ],
        [
          "worked",
          "23.5"
        ],
        [
          "worked",
          "23.6"
        ],
        [
          "worked",
          "23.7"
        ],
        [
          "worked",
          "23.8"
        ],
        [
          "p",
          {
            "zh": "**文献注记：状态空间与 Kalman 滤波。** 状态空间模型与 Kalman 滤波由 Kalman (1960) 在工程语境提出，经 Harvey (1989) 与 Hamilton (1994) 引入计量经济学；计量状态空间方法的标准参考是 Durbin 与 Koopman (2012)，覆盖扩散滤波、扰动平滑、模拟平滑，以及结构时间序列、ARIMA 成分、时变系数回归等应用。Harvey (1989) 发展把趋势、周期、季节与不规则成分各写成一个状态空间方程的结构时间序列方法，作为 Box–Jenkins ARIMA 的灵活替代。",
            "en": "**Bibliographic notes: state space and the Kalman filter.** The state-space model and the Kalman filter were introduced by Kalman (1960) in an engineering context and brought into econometrics by Harvey (1989) and Hamilton (1994). The standard reference for econometric state-space methods is Durbin and Koopman (2012), which covers the diffuse filter, the disturbance smoother, simulation smoothers, and applications including structural time series models, ARIMA components, and regression with time-varying coefficients. Harvey (1989) develops the structural time series approach in which trend, cycle, seasonal, and irregular components are modeled as separate state-space equations, a flexible alternative to Box-Jenkins ARIMA models."
          }
        ],
        [
          "p",
          {
            "zh": "**Gibbs 抽样与模拟平滑器。** 在适合的线性高斯状态空间模型中，模拟平滑器按给定参数与观测的条件分布抽取完整状态路径。参数更新必须使用正确的完全条件分布；是否共轭取决于模型和先验，并非所有结构参数都自动共轭。非共轭参数块需要其他有效转移，如 Gibbs 内的 Metropolis。 Kim 与 Nelson（1999）讨论贝叶斯状态空间方法；Carter 与 Kohn（1994）及 de Jong 与 Shephard（1995）给出模拟平滑构造。",
            "en": "**Gibbs sampling and the simulation smoother.** In suitable linear Gaussian state-space models, a simulation smoother draws a full state trajectory conditional on parameters and observations. Parameter updates must use their correct full conditional distributions; conjugacy depends on the model and prior, and is not automatic for all structural parameters. Nonconjugate blocks require another valid transition such as Metropolis-within-Gibbs. Kim and Nelson (1999) discuss Bayesian state-space methods; Carter and Kohn (1994) and de Jong and Shephard (1995) develop simulation-smoothing constructions."
          }
        ],
        [
          "p",
          {
            "zh": "**粒子滤波与粒子 MCMC。** 粒子滤波由 Gordon、Salmond 与 Smith (1993) 引入；Del Moral (2004) 给出序列 Monte Carlo 的理论基础；Doucet、de Freitas 与 Gordon (2001) 是覆盖粒子滤波算法与应用的早期编著；Particle MCMC（含本章所用的 PMMH）由 Andrieu、Doucet 与 Holenstein (2010) 发展，是把粒子滤波用于贝叶斯参数估计的关键论文。随机波动率模型由 Taylor (1982) 提出，Harvey、Ruiz 与 Shephard (1994) 和 Jacquier、Polson 与 Rossi (1994) 广泛研究；Kim、Shephard 与 Chib (1998) 引入 log-卡方分布的混合正态近似，至今仍是 Kalman 滤波 SV 估计的标准做法。应用一节的产出缺口模型跟随 Harvey (1985) 与 Clark (1987) 的不可观测成分结构，以及 Laubach 与 Williams (2003) 对时变自然率的扩展；产出缺口估计的实时性质——大幅事后修订及其政策含义——由 Orphanides 与 van Norden (2002) 分析。",
            "en": "**Particle filtering and particle MCMC.** The particle filter was introduced by Gordon, Salmond, and Smith (1993); Del Moral (2004) provides the theoretical foundations for sequential Monte Carlo; Doucet, de Freitas, and Gordon (2001) is an early edited volume covering particle filtering algorithms and applications; and particle MCMC, including the PMMH algorithm used in this chapter, was developed in Andrieu, Doucet, and Holenstein (2010), the key paper for applying particle filters to Bayesian parameter estimation. The stochastic volatility model was developed by Taylor (1982) and studied extensively by Harvey, Ruiz, and Shephard (1994) and Jacquier, Polson, and Rossi (1994); Kim, Shephard, and Chib (1998) introduced the mixture-of-normals approximation to the log-chi-squared distribution, which remains the standard approach for efficient Kalman-filter-based SV estimation. The output gap model follows Harvey (1985) and Clark (1987) for the unobserved components structure, and Laubach and Williams (2003) for the extension to a time-varying natural rate; the real-time properties of output gap estimates are analyzed in Orphanides and van Norden (2002)."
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
        "zh": "配对标量高斯例子比较创新与直接密度并检查平滑。精确滤波需要线性高斯观测及非奇异创新。粒子 MCMC 的有效性由似然估计、初始分布、重抽样及保留估计规则共同决定。诊断是必要检查，不是识别或实证复现的证明。",
        "en": "The paired scalar Gaussian benchmark compares innovation and direct densities and checks smoothing. Exact filtering needs linear Gaussian observations and nonsingular innovations. For particle MCMC the likelihood estimator, initial law, resampling and retained-estimate rule jointly determine validity. Diagnostics are necessary checks, not proof of model identification or empirical reproduction."
      }
    ],
    [
      "co",
      "why",
      {
        "zh": "第 20 章把这个引擎接到 DSGE。第 21 章把“状态”从低维高斯向量抬高到异质性主体宏观里真正巨大的对象——收入与**财富分布本身**。分布演化既非 Gaussian 也维数巨大:滤波与估计都得为它专门设计,由“分布卡尔曼/序列空间雅可比”与 HANK 那一整套新代数接手。",
        "en": "Chapter 20 wired this engine into DSGE. Chapter 21 replaces the small smooth state with the genuinely large one of heterogeneous-agent macro: the income/wealth distribution itself, whose evolution is neither Gaussian nor low-dimensional, forcing a whole new generation of filtering and estimation methods."
      }
    ]
  ]
};
