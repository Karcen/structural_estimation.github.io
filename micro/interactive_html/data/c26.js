/* Bilingual lesson with current observed-data scope. */
window.SE_P = window.SE_P || {};
window.SE_P["26"] = {
  "sub": {
    "zh": "代理用学习的参数到输出映射替代重复模型求解。节省多少计算取决于实际模型与硬件；近似须按推断尺度检查，包括梯度、可能的众数及尾部。配对例子是小型代理验证基准，不是已复现的异质性主体后验。",
    "en": "Surrogates replace repeated model solves with a learned parameter-to-output map. Computational savings depend on the actual model and hardware; approximation must be checked at the scale of inference, including gradients, possible modes and tails. The paired example is a small surrogate-validation benchmark, not a reproduced heterogeneous-agent posterior."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "结构估计的运作方式是**反复求值一个准则函数**：它把结构参数 $\\theta$ 映射为一个标量目标。每一次求值都要求解模型——计算均衡对象、模拟主体行为、或把某个分布迭代到不动点。对许多有经验意义的模型而言，**单次求解很贵，而估计需要成千上万次求解**。单次求解成本与所需求解次数的**乘积**，决定了估计在现有硬件上是否可行；代理（surrogate，亦称 emulation）要改变的正是这个乘积的结构。",
        "en": "Structural estimation proceeds by **repeated evaluation of a criterion function** that maps structural parameters $\\theta$ to a scalar objective. Every evaluation requires solving the model: computing equilibrium objects, simulating agent behavior, or iterating a distribution to a fixed point. For many models of empirical interest, **a single solve is expensive, and estimation requires thousands of solves**. The **product** of per-solve cost and required solve count determines whether estimation is feasible on available hardware; emulation, or surrogate modeling, is an attack on the structure of that product."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "本章先修内容包括 GMM/SMM 准则与贝叶斯 MCMC 的基本结构（第二、三部分），以及模型求解作为\"黑箱\"的视角。与第 22 章的可微结构估计形成对照：那里让 Autodiff 的梯度**穿过**求解器，这里则用一个**学到的近似函数替换求解器本身**。全程只需要记住一件事：昂贵的是 $f(\\theta)$，我们想省掉的是 $\\theta \\mapsto f(\\theta)$ 这一映射的重复计算。",
        "en": "Prerequisites are the GMM/SMM criterion and the basic structure of Bayesian MCMC (Parts II–III), plus the view of the model solve as a black box. This contrasts with Chapter 22's differentiable structural estimation: there, autodiff gradients are pushed **through** the solver; here, a **learned approximation replaces the solver itself**. Throughout, keep one thing in mind: what is expensive is $f(\\theta)$, and what we want to avoid recomputing is the map $\\theta \\mapsto f(\\theta)$."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "结构估计中的计算瓶颈",
        "en": "The computational bottleneck in structural estimation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "求解成本取决于模型维度、算法、容差、硬件及实现。小型线性似然可能便宜，而家庭或分布均衡及动态博弈可能工作量大。须在声明校准下测量时间、残差及内存。",
            "en": "Solve cost depends on model dimension, algorithm, tolerance, hardware and implementation. A small linear likelihood may be inexpensive, while household/distribution equilibria or dynamic games can require substantial work. Measure time, residuals and memory at a declared calibration."
          }
        ],
        [
          "co",
          "motivation",
          {
            "zh": "旧的0.1、10、100秒层级是未测量的说明，不是来源认证的基准。Sims（2002）提供线性理性预期方法，不建立普遍硬件耗时。比较模型类前，须记录实际成本并检查数值精度。",
            "en": "The former0.1/10/100-second tiers are unmeasured illustrations, not source-certified benchmarks. Sims (2002) gives a linear rational-expectations method; it does not establish a universal hardware runtime. Record actual costs and check numerical accuracy before comparing model classes."
          }
        ],
        [
          "p",
          {
            "zh": "**MCMC 把单次求解成本再乘一遍。** 贝叶斯估计经 Markov chain Monte Carlo 进行，需要在**每一个被提议的参数向量**上求值后验。一条以 $d$ 个参数为目标后验的随机游走 Metropolis–Hastings 链，要充分混合需要大约 $O(d^2)$ 步（Gelman, Roberts & Gilks, 1996），也就是说每步的有效样本量很低、需要大量求值。",
            "en": "**MCMC multiplies the per-solve cost.** Bayesian estimation via Markov chain Monte Carlo requires evaluating the posterior at **every proposed parameter vector**. A random-walk Metropolis–Hastings chain that targets a posterior over $d$ parameters requires on the order of $O(d^2)$ steps to mix adequately (Gelman, Roberts & Gilks, 1996), meaning the effective sample size per step is low and many evaluations are needed."
          }
        ],
        [
          "p",
          {
            "zh": "把具体数字代进去：一个 **20 个参数**、单次求解 **10 秒**的异质性主体模型，",
            "en": "With concrete numbers: for a heterogeneous-agent model with **20 parameters** and a **10-second** per-solve cost,"
          }
        ],
        [
          "eq",
          "100{,}000 \\text{ MCMC draws} \\times 10 \\text{ s/draw} \\approx 10^6 \\text{ seconds} \\approx 12 \\text{ days.}",
          "20 参数、10 秒/次求解的异质性主体模型：10 万次抽样的总成本约 12 天",
          "A 20-parameter heterogeneous-agent model at 10 seconds per solve: 100,000 draws cost about 12 days"
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（RWMH 标度）。** 原书在此处说随机游走 Metropolis–Hastings 需要 $O(d^3)$ 步混合，第 22 章的另一处却把 RWMH 与 HMC 的 $O(d^{\\frac{5}{4}})$ 比较、给出 RWMH 的 $O(d^2)$。两处必须一致，现统一取 $O(d^2)$（也正是那处对比所需的指数）。",
            "en": "**Erratum (RWMH scaling).** The text here said random-walk Metropolis-Hastings needs $O(d^3)$ steps to mix, while the companion chapter (Chapter 22) compared RWMH with the $O(d^{\\frac{5}{4}})$ of HMC and gave RWMH as $O(d^2)$. The two must agree; we now use $O(d^2)$ throughout (the exponent that comparison requires)."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**这不是一个可行的估计工作流。** 经典 GMM 估计通过要求更少的目标函数求值在一定程度上缓解了问题，但在 **20 参数**模型上，无梯度优化器仍然需要**数百到数千次**模型求解。也就是说，换估计方法只能把常数因子压下来，压不掉\"每次求值都要解模型\"这个结构性事实。",
            "en": "**This is not a viable estimation workflow.** Classical GMM estimation mitigates the problem somewhat by requiring fewer objective evaluations, but a gradient-free optimizer on a **20-parameter** model still requires **hundreds to thousands** of model solves. Changing the estimator therefore buys a constant factor; it does not remove the structural fact that every evaluation needs a model solve."
          }
        ],
        [
          "p",
          {
            "zh": "**代理建模把\"学习问题\"与\"估计问题\"解耦。** 研究者先构造一个参数–矩配对训练集 $\\{(\\theta_i, f(\\theta_i))\\}_{i=1}^N$，即在 $N$ 个设计点上求解模型。这仍然需要 $N$ 次模型求解，但它们**可以并行**，而且**只做一次**。随后拟合一个统计或机器学习模型 $g_\\phi$ 来从 $\\theta$ 预测 $f(\\theta)$。后续估计用 $g_\\phi$ **代替** $f$，把每一次昂贵的模型求解换成一次廉价的函数求值。",
            "en": "**Emulation decouples the learning problem from the estimation problem.** The researcher first constructs a training set of parameter–moment pairs $\\{(\\theta_i, f(\\theta_i))\\}_{i=1}^N$ by solving the model at $N$ design points. This requires $N$ model solves, but they **can be parallelized and done once**. A statistical or machine learning model $g_\\phi$ is then fitted to predict $f(\\theta)$ from $\\theta$. Subsequent estimation uses $g_\\phi$ **in place of** $f$, replacing each expensive model solve with a cheap function evaluation."
          }
        ],
        [
          "p",
          {
            "zh": "代理可降低单次评价成本，但净收益取决于精确求解时间、训练、编译、硬件、后验混合及最终验证。须测量真实模型的全流程成本。旧的12天缩至分钟说法只是算术假设，不是实际基准运行。",
            "en": "A surrogate can reduce per-evaluation cost, but the net gain depends on exact-solve time, training, compilation, hardware, posterior mixing and final validation. Measure end-to-end cost for the actual model. The former12-day-to-minutes claim was a hypothetical arithmetic example, not a benchmark run."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**代价是近似误差：一般地 $g_\\phi(\\theta) \\neq f(\\theta)$。** 这个误差是否可容忍，取决于代理的**精度**以及后验对矩映射**微小扰动**的敏感度。注意这两件事是独立的：一个绝对精度很高但在后验峰值附近梯度很差的代理，仍然可能把估计量推偏。本章余下的内容分析代理估计在何时、以何种方式有效，如何构建精确的代理，以及如何检测并纠正代理误差。",
            "en": "**The cost is approximation error: $g_\\phi(\\theta) \\neq f(\\theta)$ in general.** Whether this error is tolerable depends on the accuracy of the surrogate **and** the sensitivity of the posterior to small perturbations in the moment mapping. Note that these are two separate things: a surrogate with high absolute accuracy but a poor gradient near the posterior peak can still bias the estimator. The rest of this chapter analyzes when and how surrogate estimation is valid, how to build accurate surrogates, and how to detect and correct for surrogate error."
          }
        ],
        [
          "q",
          {
            "zh": "在 20 参数、单次求解 10 秒的模型上，为什么\"换成 GMM 估计\"**不足以**让问题消失？",
            "en": "On a 20-parameter model with a 10-second solve, why is \"switch to GMM\" **not** enough to make the problem disappear?"
          },
          [
            [
              "因为 GMM 的渐近方差更大，所以需要更多数据",
              "Because GMM has a larger asymptotic variance and therefore needs more data",
              false,
              "渐近方差是**统计**精度问题，与每次目标函数求值要解一次模型这件事无关；这里讨论的是计算成本，不是样本量。",
              "Asymptotic variance is a **statistical** precision issue, unrelated to the fact that each objective evaluation solves the model once; the point here is computational cost, not sample size."
            ],
            [
              "因为无梯度优化器在 20 参数模型上仍需数百到数千次模型求解，每次求解的成本没有被改变",
              "Because a gradient-free optimizer on a 20-parameter model still needs hundreds to thousands of model solves, and the per-solve cost is unchanged",
              true,
              "源文明确写道：GMM \"通过要求更少的目标函数求值在一定程度上缓解了问题\"，但无梯度优化器仍需数百到数千次求解。求解次数下降只带来常数因子收益，$O(d^2)$ 混合与 $10$ 秒/次的单次成本都还在。",
              "The source states that GMM \"mitigates the problem somewhat by requiring fewer objective evaluations\", yet a gradient-free optimizer still needs hundreds to thousands of solves. Cutting the count is a constant-factor gain; the $O(d^2)$ mixing and the 10-second per-solve cost both remain."
            ],
            [
              "因为 GMM 不需要计算矩，所以它反而更贵",
              "Because GMM does not need to compute moments, making it more expensive",
              false,
              "GMM 恰恰依赖矩条件 $\\hat m - f(\\theta)$，每一次求值仍要算出模型隐含矩 $f(\\theta)$，因此仍要求解模型；说它\"不需要计算矩\"是错的。",
              "GMM is built on the moment condition $\\hat m - f(\\theta)$, so each evaluation still computes model-implied moments $f(\\theta)$ and therefore still solves the model; saying it \"does not need moments\" is wrong."
            ],
            [
              "因为 GMM 只能用于线性模型",
              "Because GMM only applies to linear models",
              false,
              "GMM 广泛用于非线性结构模型；这不是它无法消除计算瓶颈的原因（真正的障碍是求解器仍在每次求值时被调用）。",
              "GMM is widely used with nonlinear structural models; that is not the reason it fails to remove the bottleneck (the real obstacle is that the solver is still invoked at every evaluation)."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "近似什么：目标函数的选择",
        "en": "What to approximate: choosing the target"
      },
      "bl": [
        [
          "p",
          {
            "zh": "在训练代理之前，研究者必须**精确指定被近似的函数是什么**。不同的选择导致代理有不同的精度要求、不同的训练数据需求，以及对基于代理的推断有效性不同的含义。先刻画最自然的近似目标，再分析近似误差的后果。",
            "en": "Before training a surrogate, the researcher must specify exactly **what function is being approximated**. Different choices lead to surrogates with different accuracy requirements, different training data demands, and different implications for the validity of surrogate-based inference. We first characterize the natural approximation target, then analyze the consequences of approximation error."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**矩映射。** 设 $\\theta \\in \\Theta \\subset \\mathbb{R}^d$ 是结构参数向量，$f(\\theta) \\in \\mathbb{R}^m$ 是在 $\\theta$ 处求值的模型隐含矩向量。函数 $f$ 是**求解模型的输出**：它可以是经验矩的模拟类比（SMM）、似然（MLE），或进入 GMM 准则的条件矩。无论哪种情形，$f$ 都是那个需要昂贵模型求解的函数。",
            "en": "**The moment mapping.** Let $\\theta \\in \\Theta \\subset \\mathbb{R}^d$ be the vector of structural parameters and let $f(\\theta) \\in \\mathbb{R}^m$ be the vector of model-implied moments evaluated at $\\theta$. The function $f$ is **the output of solving the model**: it may be the simulated analog of empirical moments (for SMM), the likelihood (for MLE), or the conditional moments entering a GMM criterion. In all cases, $f$ is the function that requires the expensive model solve."
          }
        ],
        [
          "p",
          {
            "zh": "代理 $g_\\phi: \\Theta \\to \\mathbb{R}^m$ 是一个参数化函数——通常是神经网络——被训练来近似 $f$。参数 $\\phi$ 通过最小化训练损失选定，训练集是设计点与精确模型解组成的配对集 $\\{(\\theta_i, f(\\theta_i))\\}_{i=1}^N$。",
            "en": "The surrogate $g_\\phi: \\Theta \\to \\mathbb{R}^m$ is a parametric function — typically a neural network — trained to approximate $f$. The parameters $\\phi$ are chosen to minimize the training loss over a training set $\\{(\\theta_i, f(\\theta_i))\\}_{i=1}^N$ of design points and exact model solutions."
          }
        ],
        [
          "eq",
          "\\mathcal{L}(\\phi) = \\frac{1}{N} \\sum_{i=1}^N \\| g_\\phi(\\theta_i) - f(\\theta_i) \\|^2",
          "代理的训练损失：在 $N$ 个设计点上最小化均方逼近误差（式 (26.1)）",
          "The surrogate training loss: mean squared approximation error over the $N$ design points (eq. 26.1)"
        ],
        [
          "p",
          {
            "zh": "训练完成的代理 $\\hat{g} = g_{\\hat{\\phi}}$ 在估计准则中取代 $f$。",
            "en": "The trained surrogate $\\hat{g} = g_{\\hat{\\phi}}$ replaces $f$ in the estimation criterion."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**代理替换的是什么。** 在 SMM 估计中，准则为 $Q(\\theta) = \\bigl( \\hat{m} - f(\\theta) \\bigr)' W \\bigl( \\hat{m} - f(\\theta) \\bigr)$，其中 $\\hat{m}$ 是经验矩、$W$ 是权重矩阵；代理准则把 $f$ 换成 $g_\\phi$，代理估计量 $\\tilde{\\theta}$ 最小化 $\\tilde{Q}$ 而非 $Q$。在贝叶斯估计中，代理替换的是 **MCMC 采样器内部的似然**：每个提议 $\\theta'$ 通过计算 $g_\\phi(\\theta')$ 并与数据比较来求值，而不是精确求解模型。",
            "en": "**What the surrogate replaces.** In SMM estimation the criterion is $Q(\\theta) = \\bigl( \\hat{m} - f(\\theta) \\bigr)' W \\bigl( \\hat{m} - f(\\theta) \\bigr)$, with $\\hat{m}$ the empirical moments and $W$ a weight matrix; the surrogate criterion substitutes $g_\\phi$ for $f$, and the surrogate estimator $\\tilde{\\theta}$ minimizes $\\tilde{Q}$ rather than $Q$. In Bayesian estimation the surrogate replaces the **likelihood inside the MCMC sampler**: each proposal $\\theta'$ is evaluated by computing $g_\\phi(\\theta')$ and comparing it to data, rather than solving the model exactly."
          }
        ],
        [
          "eq",
          "Q(\\theta) = \\bigl( \\hat{m} - f(\\theta) \\bigr)' W \\bigl( \\hat{m} - f(\\theta) \\bigr), \\qquad \\tilde{Q}(\\theta) = \\bigl( \\hat{m} - g_\\phi(\\theta) \\bigr)' W \\bigl( \\hat{m} - g_\\phi(\\theta) \\bigr)",
          "SMM 准则与其代理版本：只把矩映射 $f$ 换成 $g_\\phi$，权重矩阵 $W$ 保持不变",
          "The SMM criterion and its surrogate version: only the moment mapping $f$ is replaced by $g_\\phi$; the weight matrix $W$ is unchanged"
        ],
        [
          "p",
          {
            "zh": "令 $\\varepsilon(\\theta) = g_\\phi(\\theta) - f(\\theta)$ 为**逐点近似误差**。代理估计量满足下面的变分问题——它等价于用一个被扰动过的矩函数做 SMM。",
            "en": "Let $\\varepsilon(\\theta) = g_\\phi(\\theta) - f(\\theta)$ be the **pointwise approximation error**. The surrogate estimator solves the variational problem below — equivalently, SMM with a perturbed moment function."
          }
        ],
        [
          "eq",
          "\\tilde{\\theta} = \\argmin_\\theta \\bigl( \\hat{m} - f(\\theta) - \\varepsilon(\\theta) \\bigr)' W \\bigl( \\hat{m} - f(\\theta) - \\varepsilon(\\theta) \\bigr)",
          "代理估计量：形式上就是真值处矩 $f(\\theta)$ 加上一个附加的误差项 $\\varepsilon(\\theta)$",
          "The surrogate estimator: formally the true moment $f(\\theta)$ plus an extra error term $\\varepsilon(\\theta)$"
        ],
        [
          "co",
          "formal",
          {
            "zh": "若 $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ 且 $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$，全局极小点满足 $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。有界矩及一致值误差 $\\epsilon$ 通常给出 $O(\\sqrt\\epsilon)$，不是 $O(\\epsilon)$。局部线性位移界还需要受控梯度误差与非奇异 Hessian。被最小化的目标局部为凸。",
            "en": "If $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ and $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$, global minimizers satisfy $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$. Bounded moments with uniform value error $\\epsilon$ generally yield $O(\\sqrt\\epsilon)$, not $O(\\epsilon)$. A local linear displacement bound needs controlled gradient error and a nonsingular Hessian. The minimized criterion is locally convex."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
            "en": "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate."
          }
        ],
        [
          "p",
          {
            "zh": "**什么不该被近似。** 有两种常见替代方案值得标出，它们看似省事，实则各有代价。",
            "en": "**What not to approximate.** Two common alternatives to approximating $f$ directly are worth noting; each looks convenient but carries a cost."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**替代一：直接近似整个准则 $Q(\\theta)$（或整个似然），而不是矩向量 $f(\\theta)$。** 这**丢弃了信息**：准则是标量，代理没有可利用的内部结构，而训练仍需要同样数量的模型求解。近似矩向量则**保留了问题的结构**，并且允许在训练之后**更换权重矩阵 $W$ 而无需重新训练**代理。",
              "en": "**Alternative 1: approximate the entire criterion $Q(\\theta)$ (or the whole likelihood) rather than the moment vector $f(\\theta)$.** This **discards information**: the criterion is a scalar, so the surrogate has no internal structure to exploit, and training requires the same number of model solves. Approximating the moment vector **preserves the structure of the problem** and allows the weight matrix to be changed post-training without retraining the surrogate."
            },
            {
              "zh": "**替代二：近似模型内部的策略函数或值函数，而不是模型的简约式输出。** 这是神经网络求解动态规划问题的路子（见第 7 节）。它**更有野心**——代理必须表示一个**同时依赖状态变量与参数**的函数——但它使得**每次求值都能精确满足均衡条件**，从而降低结构性近似误差。",
              "en": "**Alternative 2: approximate the policy function or value function inside the model rather than the model's reduced-form output.** This is the approach of neural network solutions to dynamic programming problems (Section 7). It is **more ambitious** — the surrogate must represent a function of **both state variables and parameters** — but it enables **exact equilibrium conditions to be satisfied at each evaluation**, reducing the structural approximation error."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**如何选架构。** 对光滑映射 $f: \\mathbb{R}^d \\to \\mathbb{R}^m$，当 $d \\leq 30$、$m \\leq 50$ 时，一个**两个或三个隐层、每层 128 到 256 个单元、ReLU 或 softplus 激活**的全连接网络是合理的起点架构（Azinović, Gaegauf & Scheidegger, 2022）。",
            "en": "**Choosing the architecture.** For smooth mappings $f: \\mathbb{R}^d \\to \\mathbb{R}^m$ with $d \\leq 30$ and $m \\leq 50$, a fully connected network with **two or three hidden layers of 128 to 256 units** and **ReLU or softplus** activations is a reasonable starting architecture (Azinović, Gaegauf & Scheidegger, 2022)."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "对具有已知**单调性或凸性**的映射，把这些性质编码进架构的网络——输入凸神经网络（input-convex neural networks）、单调网络——可以用**更少的训练点**改善泛化。合适的架构应由独立验证集评估，并保留另一份未经调参使用的测试集作最终精度评估。",
            "en": "For mappings with known **monotonicity or convexity** properties, architectures that encode those properties — input-convex neural networks, monotone networks — can improve generalization with **fewer training points**. The appropriate architecture is ultimately **an empirical question**, answered using a validation set while preserving a separate untouched test set for final accuracy assessment."
          }
        ],
        [
          "q",
          {
            "zh": "为什么\"近似矩向量 $f(\\theta)$\"优于\"近似标量准则 $Q(\\theta)$\"？",
            "en": "Why is approximating the moment vector $f(\\theta)$ preferable to approximating the scalar criterion $Q(\\theta)$?"
          },
          [
            [
              "因为标量准则的模型求解次数更少",
              "Because the scalar criterion requires fewer model solves",
              false,
              "源文明确说二者\"训练需要同样数量的模型求解\"；求解次数不是区别所在。",
              "The source states explicitly that training requires the same number of model solves either way; solve count is not the distinction."
            ],
            [
              "因为标量没有内部结构可利用，且近似矩向量允许在训练后更换权重矩阵 $W$ 而无需重新训练",
              "Because a scalar has no internal structure to exploit, and approximating the moment vector lets the weight matrix $W$ be changed after training without retraining",
              true,
              "这正是源文给出的两条理由：丢信息（准则被压成标量、无内部结构可挖）与失去灵活性（权重矩阵一旦进入被近似的对象，更换 $W$ 就得重训）。保留 $m$ 维矩向量则两者都保住。",
              "These are exactly the two reasons given: information loss (the criterion is collapsed to a scalar with no internal structure to exploit) and lost flexibility (once $W$ is inside the approximated object, changing it forces retraining). Keeping the $m$-dimensional moment vector preserves both."
            ],
            [
              "因为矩向量总是低维的，训练更容易",
              "Because the moment vector is always low-dimensional, so training is easier",
              false,
              "矩的维度 $m$ 可以到 **50**，并不必然低维；而且\"更容易训练\"也不是源文给出的理由。",
              "The moment dimension $m$ can reach **50**, so it is not necessarily low-dimensional; nor is \"easier training\" one of the stated reasons."
            ],
            [
              "因为近似准则无法使用神经网络",
              "Because a criterion cannot be approximated with a neural network",
              false,
              "标量准则当然可以用神经网络近似；问题在于这样做**丢掉了结构**，而不是技术上不可行。",
              "A scalar criterion can certainly be approximated by a neural network; the problem is that doing so **throws away structure**, not that it is technically impossible."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "训练集的实验设计",
        "en": "Experimental design for the training set"
      },
      "bl": [
        [
          "p",
          {
            "zh": "代理的精度**不仅取决于架构，也取决于训练点 $\\{\\theta_i\\}_{i=1}^N$ 的分布**。训练点必须足够好地覆盖参数空间，使代理能在与估计相关的区域内精确插值；同时 $N$ 又要小到训练求解在计算上可行。下面先讲初始训练集的设计策略，再讲评估覆盖质量的标准。",
            "en": "The accuracy of a surrogate depends on the distribution of training points $\\{\\theta_i\\}_{i=1}^N$ **as much as on the model architecture**. Training points must cover the parameter space well enough that the surrogate can interpolate accurately in regions relevant for estimation, while keeping $N$ small enough that the training solves are computationally feasible. We discuss design strategies for the initial training set, then criteria for assessing coverage."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "拉丁超立方在每个坐标的每个一维分层中放置一个点。这是边际分层，不是每个联合单元一个点；$N$ 个点不能覆盖 $N^d$ 个交互单元。联合覆盖仍需要设计。",
            "en": "Latin hypercube sampling places exactly one point in each one-dimensional stratum of each coordinate. It is marginal stratification, not one point in every joint cell; $N$ points do not cover $N^d$ interaction cells. Joint coverage remains a design problem."
          }
        ],
        [
          "p",
          {
            "en": "For $d=10$ and $N=1000$, there are $N^{10}$ joint stratum cells and only $N$ design points. LHS controls each marginal; joint coverage must be checked against interactions, constraints, and the regions used by estimation.",
            "zh": "对 $d=10$、$N=1000$，联合分层单元共有 $N^{10}$ 个，设计点只有 $N$ 个。LHS 控制每个边际；联合覆盖还须结合参数交互、约束与估计所用区域检查。"
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "覆盖的改善**在低维最明显**；在**高维**，要实现**联合意义**上的空间填充需要更精巧的设计（例如最大化最小距离的 Latin hypercube、Sobol 序列等），单纯的分层边际均匀不足以控制联合覆盖。不要以为\"LHS 用上去就万事大吉\"。",
            "en": "The improvement in coverage is **most pronounced in low dimensions**; in **high dimensions**, space-filling in the **joint** sense requires more sophisticated designs (for example maximin Latin hypercubes, Sobol sequences), because marginally uniform stratification alone does not control joint coverage. Do not assume that \"using LHS\" settles the design question."
          }
        ],
        [
          "p",
          {
            "en": "**How many training points?** Choose the training budget against a validation target. Creel (2017) uses neural networks to map simulated summary statistics to parameters; its experiments supply model-specific training designs. Hold out parameter points and relevant policy cases, fit at increasing budgets, and compare approximation, parameter, and policy errors. Record exact-solve, fitting, and evaluation costs.",
            "zh": "**需要多少训练点？** 按验证目标选择训练预算。Creel（2017）用神经网络把模拟汇总统计量映射到参数，其实验采用针对具体模型的训练设计。保留参数点与相关政策情形，逐步扩大预算，比较近似、参数与政策误差，并记录精确求解、训练和求值成本。"
          }
        ],
        [
          "p",
          {
            "en": "Use a separate validation set to choose the budget and architecture. Preserve an untouched test set for the final comparison, including the region used by estimation and reported counterfactuals. Increase the budget or revise the design where economically relevant errors remain.",
            "zh": "用单独的验证集选择预算与架构，保留未经选择过程使用的测试集作最终比较，覆盖估计区域与报告的反事实。若仍有经济上重要的误差，就扩大预算或调整设计。"
          }
        ],
        [
          "p",
          {
            "zh": "**先验信息设计。** 对先验支撑集的均匀覆盖可能把训练预算浪费在**给定数据后不太可能**的参数区域上。如果研究者对后验集中位置有粗略判断——例如来自一次预备的 GMM 估计，或来自对矩函数的考察——那么**先验信息设计**会把训练点**向高先验密度区域加权**。一种**混合设计**把一部分点均匀铺在先验支撑集上以保证覆盖，把另一部分放在预备估计附近的较紧区域内以保证**后验众数附近的精度**。",
            "en": "**Prior-informed designs.** Uniform coverage over the prior support can waste training budget on parameter regions that are **unlikely given the data**. If the researcher has a rough sense of where the posterior concentrates — from a preliminary GMM estimate or from inspection of the moment function — a **prior-informed design** weights training points toward **high-prior-density regions**. A **mixture design** places a fraction of points uniformly over the prior support for coverage and a fraction in a tighter region around the preliminary estimate for **accuracy near the posterior mode**."
          }
        ],
        [
          "p",
          {
            "en": "**Cross-validation and surrogate assessment.** An independent held-out test set assesses accuracy under its specified sampling distribution. Repeated architecture selection on that set makes it a validation set; preserve a final untouched test set. Test mean squared error measures generalization, and RRMSE normalizes by the variance of the moment vector over the test set.",
            "zh": "**交叉验证与代理评估。** 独立留出测试集评估其指定抽样分布下的精度。若反复用该集合选择架构，它就成了验证集；应另外保留未经选择过程使用的最终测试集。测试均方误差衡量泛化，RRMSE 以测试集中矩向量的方差作归一化。"
          }
        ],
        [
          "eq",
          "\\text{MSE}_{\\text{test}} = \\frac{1}{N_{\\text{test}}} \\sum_{j=1}^{N_{\\text{test}}} \\| g_\\phi(\\theta_j) - f(\\theta_j) \\|^2, \\qquad \\text{RRMSE} = \\sqrt{\\frac{\\text{MSE}_{\\text{test}}}{\\text{Var}(f)}}",
          "测试均方误差与相对 RMSE：$N_{\\text{test}} \\approx 0.2N$，$\\text{Var}(f)$ 为矩向量在测试集上的方差",
          "Test MSE and relative RMSE: $N_{\\text{test}} \\approx 0.2N$, with $\\text{Var}(f)$ the variance of the moment vector over the test set"
        ],
        [
          "co",
          "warn",
          {
            "zh": "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
            "en": "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate."
          }
        ],
        [
          "p",
          {
            "zh": "**参数变换。** 训练精度对输入空间的**尺度与形状**敏感。尺度差异很大的参数——例如接近 **0.99** 的贴现因子与接近 **2** 的风险厌恶系数——在训练前应被**归一化**。标准做法是用先验边界把每个参数映射到 $[0,1]$。对先验高度偏斜的参数，在归一化**之前**先做对数变换，可以**拉伸高先验密度区域**，从而改善代理精度。反过来，在把神经网络输出用于评估之前，要施加**逆变换**，把输入还原回结构参数。",
            "en": "**Parameter transformations.** Training accuracy is sensitive to the **scale and shape** of the input space. Parameters with very different natural scales — a discount factor near **0.99** and a risk aversion coefficient near **2** — should be **normalized** before training. A standard transformation maps each parameter to $[0,1]$ using its prior bounds. For parameters with highly skewed priors, a **log transformation before normalization** can improve surrogate accuracy by **stretching the region of high prior density**. Conversely, the **inverse transformation** must be applied to convert the neural network input back to the structural parameter before evaluating the surrogate output."
          }
        ],
        [
          "q",
          {
            "zh": "训练完代理后，为什么必须用**从同一设计抽出的留出测试集**而不是训练集本身来评估精度？",
            "en": "After fitting a surrogate, why must accuracy be assessed on a **held-out test set drawn from the same design** rather than on the training set itself?"
          },
          [
            [
              "因为训练集上的误差计算需要额外的模型求解",
              "Because computing the error on the training set requires extra model solves",
              false,
              "训练集上本来就有精确解 $f(\\theta_i)$，算训练误差不需要新求解；问题不是成本而是**有效性**。",
              "The training set already contains the exact solutions $f(\\theta_i)$, so no new solves are needed; the issue is validity, not cost."
            ],
            [
              "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
              "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate.",
              true,
              "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
              "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate."
            ],
            [
              "因为测试集可以用来调参，从而把 RRMSE 压到 1% 以下",
              "Because the test set can be used for tuning, pushing RRMSE below 1%",
              false,
              "这是把测试集当验证集用，会造成**乐观偏差**；源文的 $N_{\\text{test}}$ 是**留出**集，用于无偏地度量泛化，调参应在拟合集/验证集上进行。",
              "That treats the test set as a validation set and induces **optimistic bias**; the source's $N_{\\text{test}}$ is a **held-out** set used to measure generalization without bias, while tuning belongs on the fitting/validation split."
            ],
            [
              "因为留出集可以顺便替代概率单位变换",
              "Because the held-out set can double as a probability-unit transformation",
              false,
              "概率单位变换是无关的干扰项；参数变换的使用先验边界做归一化，与测试集的用途没有关系。",
              "Probability-unit transformation is an irrelevant distractor; the parameter transformation normalizes with prior bounds and has nothing to do with the role of the test set."
            ]
          ]
        ],
        [
          "vis",
          "surrogateFit",
          {
            "zh": "该组件使用说明性的标量插值映射。留出网格上的误差展示设计取舍，不给出通用推断阈值，也不声称与配对数值基准相同。",
            "en": "This widget uses an illustrative scalar interpolation map. Its held-out-grid error demonstrates a design trade-off, not a universal inference threshold or equality with the chapter's paired numerical benchmark."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "代理误差如何传导到参数估计",
        "en": "How surrogate error propagates to parameter estimates"
      },
      "bl": [
        [
          "p",
          {
            "zh": "代理 $g_\\phi$ 在参数空间的**每一点**都引入近似误差 $\\varepsilon(\\theta) = g_\\phi(\\theta) - f(\\theta)$。这个误差影响代理准则，从而影响代理估计量。理解近似误差**如何传导到推断**，是判断\"代理够不够准\"以及\"该构造什么修正\"的前提。",
            "en": "A surrogate $g_\\phi$ introduces approximation error $\\varepsilon(\\theta) = g_\\phi(\\theta) - f(\\theta)$ at **every point** in parameter space. This error affects the surrogate criterion and therefore the surrogate estimator. Understanding how approximation error **propagates to inference** is essential for deciding when a surrogate is accurate enough and for constructing appropriate corrections."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**设定错误的矩函数下的 SMM。** 代理 SMM 估计量最小化 $\\tilde{Q}(\\theta) = \\bigl(\\hat{m} - g_\\phi(\\theta)\\bigr)' W \\bigl(\\hat{m} - g_\\phi(\\theta)\\bigr) = \\bigl(\\hat{m} - f(\\theta) - \\varepsilon(\\theta)\\bigr)' W \\bigl(\\hat{m} - f(\\theta) - \\varepsilon(\\theta)\\bigr)$。这等价于用一个**被扰动的矩函数** $\\tilde{f}(\\theta) = f(\\theta) + \\varepsilon(\\theta)$ 做 SMM。围绕真极小点 $\\theta^*$ 作标准 Taylor 展开即得下一式。",
            "en": "**SMM with a misspecified moment function.** The surrogate SMM estimator minimizes $\\tilde{Q}(\\theta) = \\bigl(\\hat{m} - g_\\phi(\\theta)\\bigr)' W \\bigl(\\hat{m} - g_\\phi(\\theta)\\bigr) = \\bigl(\\hat{m} - f(\\theta) - \\varepsilon(\\theta)\\bigr)' W \\bigl(\\hat{m} - f(\\theta) - \\varepsilon(\\theta)\\bigr)$. This is equivalent to SMM with a **perturbed moment function** $\\tilde{f}(\\theta) = f(\\theta) + \\varepsilon(\\theta)$. A standard Taylor expansion around the true minimizer $\\theta^*$ then gives the expression below."
          }
        ],
        [
          "eq",
          "\\tilde{\\theta} - \\theta^* \\approx -\\left(\\frac{\\partial^2 Q}{\\partial\\theta\\,\\partial\\theta'}\\right)^{-1} \\frac{\\partial \\tilde{Q}}{\\partial\\theta}\\bigg|_{\\theta^*}",
          "代理偏差的一阶近似（式 (26.2)）：曲率矩阵的逆乘以真最优处的代理梯度扰动",
          "First-order approximation to surrogate bias (eq. 26.2): inverse curvature times the perturbed surrogate gradient at $\\theta^*$"
        ],
        [
          "eq",
          "\\frac{\\partial \\tilde{Q}}{\\partial\\theta}\\bigg|_{\\theta^*} = -2 \\left(\\frac{\\partial \\varepsilon}{\\partial\\theta}\\right)' W \\bigl(\\hat{m} - f(\\theta^*)\\bigr) + 2 \\left(\\frac{\\partial f}{\\partial\\theta} + \\frac{\\partial \\varepsilon}{\\partial\\theta}\\right)' W \\varepsilon(\\theta^*)",
          "梯度的扰动：第一项来自 $\\frac{\\partial\\varepsilon}{\\partial\\theta}$，第二项来自最优点处的误差 $\\varepsilon(\\theta^*)$",
          "The perturbation to the gradient: the first term comes from $\\frac{\\partial\\varepsilon}{\\partial\\theta}$, the second from the error at the optimum $\\varepsilon(\\theta^*)$"
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（本站按改正版呈现）。** 上式的第二项原先把符号写反了：由 $\\tilde Q=(\\hat m-g_\\phi)'W(\\hat m-g_\\phi)$ 求导得 $\\frac{\\partial\\tilde Q}{\\partial\\theta}=-2(\\frac{\\partial g_\\phi}{\\partial\\theta})'W(\\hat m-g_\\phi)$，代入 $g_\\phi=f+\\varepsilon$ 后交叉项带**正号**：$+2(\\frac{\\partial f}{\\partial\\theta}+\\frac{\\partial\\varepsilon}{\\partial\\theta})'W\\varepsilon(\\theta^*)$。数值检验（标量 $f(\\theta)=\\theta$、$g(\\theta)=\\theta+0.1\\theta^2$、$\\hat m=1$、$\\theta^*=1$）给出真值 $\\frac{\\partial\\tilde Q}{\\partial\\theta}=+0.24$，原式给 $-0.24$，改正后为 $+0.24$。本站正文、推导与解析均已按此改正。",
            "en": "**Erratum (this site follows the corrected version).** The sign of the second term above was reversed in the source. Differentiating $\\tilde Q=(\\hat m-g_\\phi)'W(\\hat m-g_\\phi)$ gives $\\frac{\\partial\\tilde Q}{\\partial\\theta}=-2(\\frac{\\partial g_\\phi}{\\partial\\theta})'W(\\hat m-g_\\phi)$; after substituting $g_\\phi=f+\\varepsilon$ the cross term carries a **plus** sign, $+2(\\frac{\\partial f}{\\partial\\theta}+\\frac{\\partial\\varepsilon}{\\partial\\theta})'W\\varepsilon(\\theta^*)$. A numerical check (scalar $f(\\theta)=\\theta$, $g(\\theta)=\\theta+0.1\\theta^2$, $\\hat m=1$, $\\theta^*=1$) gives the true $\\frac{\\partial\\tilde Q}{\\partial\\theta}=+0.24$, whereas the source's expression gives $-0.24$ and the corrected one gives $+0.24$. The text, derivation and solutions on this site have been corrected accordingly."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "**偏差有两个来源**：一是**最优点处的近似误差** $\\varepsilon(\\theta^*)$，二是 **$g_\\phi$ 的雅可比与 $f$ 的雅可比之间的不匹配**。第二项常被忽视：代理可能把函数**值**拟合得很好，但把**斜率**拟合歪了，而 SMM 的一阶条件恰恰是关于斜率的。",
            "en": "**Two sources of bias emerge:** the **approximation error at the optimum** $\\varepsilon(\\theta^*)$, and the **mismatch between the Jacobian of $g_\\phi$ and the Jacobian of $f$**. The second is often overlooked: the surrogate may fit function **values** well while getting the **slopes** wrong — and the SMM first-order condition is precisely about slopes."
          }
        ],
        [
          "deriv",
          [
            [
              "\\frac{\\partial \\tilde{Q}}{\\partial \\theta}\\bigg|_{\\tilde{\\theta}} = 0, \\qquad \\tilde{\\theta} - \\theta^* \\approx -\\left(\\frac{\\partial^2 Q}{\\partial \\theta\\,\\partial \\theta'}\\right)^{-1} \\frac{\\partial \\tilde{Q}}{\\partial \\theta}\\bigg|_{\\theta^*}",
              "在代理最优 $\\tilde{\\theta}$ 处一阶条件为零。对 $\\tilde{\\theta}-\\theta^*$ 作一阶展开：偏差约等于真最优处曲率矩阵之逆，左乘真最优处的代理梯度扰动。",
              "The first-order condition vanishes at the surrogate optimum $\\tilde{\\theta}$. Expanding $\\tilde{\\theta}-\\theta^*$ to first order gives the deviation as the inverse curvature matrix at the true optimum times the perturbed surrogate gradient there."
            ],
            [
              "\\frac{\\partial \\tilde{Q}}{\\partial \\theta} = -2 \\left(\\frac{\\partial g_\\phi}{\\partial \\theta}\\right)' W \\bigl(\\hat{m} - g_\\phi(\\theta)\\bigr)",
              "对 $\\tilde{Q} = (\\hat m - g_\\phi)'W(\\hat m - g_\\phi)$ 关于 $\\theta$ 求导：因为 $\\hat m$ 不依赖 $\\theta$，只有 $-g_\\phi$ 的雅可比贡献导数。",
              "Differentiate $\\tilde{Q} = (\\hat m - g_\\phi)'W(\\hat m - g_\\phi)$ in $\\theta$: since $\\hat m$ does not depend on $\\theta$, only the Jacobian of $-g_\\phi$ contributes."
            ],
            [
              "\\frac{\\partial \\tilde{Q}}{\\partial \\theta}\\bigg|_{\\theta^*} = -2 \\left(\\frac{\\partial \\varepsilon}{\\partial \\theta}\\right)' W \\bigl(\\hat{m} - f(\\theta^*)\\bigr) + 2 \\left(\\frac{\\partial f}{\\partial \\theta} + \\frac{\\partial \\varepsilon}{\\partial \\theta}\\right)' W \\varepsilon(\\theta^*)",
              "代入 $g_\\phi = f + \\varepsilon$ 与 $\\hat{m} - g_\\phi(\\theta^*) = \\bigl(\\hat{m} - f(\\theta^*)\\bigr) - \\varepsilon(\\theta^*)$，并利用 $\\frac{\\partial g_\\phi}{\\partial\\theta} = \\frac{\\partial f}{\\partial\\theta} + \\frac{\\partial\\varepsilon}{\\partial\\theta}$ 展开。",
              "Substitute $g_\\phi = f + \\varepsilon$ and $\\hat{m} - g_\\phi(\\theta^*) = \\bigl(\\hat{m} - f(\\theta^*)\\bigr) - \\varepsilon(\\theta^*)$, and expand using $\\frac{\\partial g_\\phi}{\\partial\\theta} = \\frac{\\partial f}{\\partial\\theta} + \\frac{\\partial\\varepsilon}{\\partial\\theta}$."
            ],
            [
              "\\| \\tilde{\\theta} - \\theta^* \\| \\leq \\| H^{-1} \\| \\cdot \\Bigl\\| \\tfrac{\\partial \\tilde{Q}}{\\partial \\theta}\\big|_{\\theta^*} \\Bigr\\| = O\\!\\left(\\frac{\\epsilon}{\\lambda_{\\min}}\\right)",
              "在 $\\sup_\\theta \\|\\varepsilon(\\theta)\\| \\leq \\epsilon$、$\\frac{\\partial\\varepsilon}{\\partial\\theta}$ 有界、准则在 $\\theta^*$ 附近以 $\\lambda_{\\min}$ 强凹（故 $\\|H^{-1}\\| \\leq 1/\\lambda_{\\min}$）、且 $\\frac{\\partial f}{\\partial\\theta}$ 列满秩下，梯度扰动是 $O(\\epsilon)$，于是偏差是 $O(\\frac{\\epsilon}{\\lambda_{\\min}})$。",
              "Under $\\sup_\\theta \\|\\varepsilon(\\theta)\\| \\leq \\epsilon$, a bounded $\\frac{\\partial\\varepsilon}{\\partial\\theta}$, a criterion strongly concave near $\\theta^*$ with curvature $\\lambda_{\\min}$ (so $\\|H^{-1}\\| \\leq 1/\\lambda_{\\min}$), and a full-column-rank $\\frac{\\partial f}{\\partial\\theta}$, the gradient perturbation is $O(\\epsilon)$ and the bias is $O(\\frac{\\epsilon}{\\lambda_{\\min}})$."
            ]
          ]
        ],
        [
          "co",
          "formal",
          {
            "zh": "若 $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ 且 $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$，全局极小点满足 $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。有界矩及一致值误差 $\\epsilon$ 通常给出 $O(\\sqrt\\epsilon)$，不是 $O(\\epsilon)$。局部线性位移界还需要受控梯度误差与非奇异 Hessian。被最小化的目标局部为凸。",
            "en": "If $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ and $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$, global minimizers satisfy $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$. Bounded moments with uniform value error $\\epsilon$ generally yield $O(\\sqrt\\epsilon)$, not $O(\\epsilon)$. A local linear displacement bound needs controlled gradient error and a nonsingular Hessian. The minimized criterion is locally convex."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "若 $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ 且 $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$，全局极小点满足 $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。有界矩及一致值误差 $\\epsilon$ 通常给出 $O(\\sqrt\\epsilon)$，不是 $O(\\epsilon)$。局部线性位移界还需要受控梯度误差与非奇异 Hessian。被最小化的目标局部为凸。",
            "en": "If $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ and $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$, global minimizers satisfy $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$. Bounded moments with uniform value error $\\epsilon$ generally yield $O(\\sqrt\\epsilon)$, not $O(\\epsilon)$. A local linear displacement bound needs controlled gradient error and a nonsingular Hessian. The minimized criterion is locally convex."
          }
        ],
        [
          "p",
          {
            "zh": "代理对数似然后验为 $\\tilde p(\\theta\\mid y)\\propto\\exp(\\tilde\\ell(\\theta))\\pi(\\theta)$，指数前为正号。高斯矩模型中，$\\tilde\\ell-\\ell=\\frac{2\\langle y-f,\\varepsilon\\rangle-\\|\\varepsilon\\|^2}{2\\sigma^2}$，包含残差交叉项。",
            "en": "For a surrogate log likelihood, $\\tilde p(\\theta\\mid y)\\propto\\exp(\\tilde\\ell(\\theta))\\pi(\\theta)$, with a positive exponent. In the Gaussian moment model, $\\tilde\\ell-\\ell=\\frac{2\\langle y-f,\\varepsilon\\rangle-\\|\\varepsilon\\|^2}{2\\sigma^2}$. This includes the residual cross term."
          }
        ],
        [
          "eq",
          "\\tilde{\\ell}(\\theta) - \\ell(\\theta) = \\frac{2\\langle y - f(\\theta),\\, \\varepsilon(\\theta)\\rangle - \\|\\varepsilon(\\theta)\\|^2}{2\\sigma^2}, \\qquad \\bigl|\\tilde{\\ell}(\\theta) - \\ell(\\theta)\\bigr| \\leq \\frac{2\\|y - f(\\theta)\\|\\,\\|\\varepsilon(\\theta)\\| + \\|\\varepsilon(\\theta)\\|^2}{2\\sigma^2}",
          "对数似然差的精确分解与真界：误差通过与残差的内积进入，而不只是平方误差",
          "Exact log-likelihood difference and a true bound: the error enters through its inner product with the residual, not through squared error alone"
        ],
        [
          "co",
          "intuition",
          {
            "zh": "只有残差精确为零时才消去一阶交叉项；小而非零的残差仍线性贡献。一致的对数似然差在所规定的域上控制 KL 界。仅在代理众数附近精确，不能排除遗漏众数或扭曲尾部。",
            "en": "Only an exactly zero residual removes the first-order cross term; a small nonzero residual still contributes linearly. A uniform log-likelihood discrepancy controls a KL bound over its stated domain. Accuracy near a surrogate mode alone cannot exclude missing modes or distorted tails."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（KL 界）。** 原书曾声称 $\\mathrm{KL}(\\tilde p\\,\\|\\,p) \\leq \\frac{1}{2\\sigma^2}\\int \\|\\varepsilon\\|^2 \\tilde p\\,d\\theta$。这对高斯似然是**假的**：反例（先验 $N(0,1)$、$y=0$、$\\sigma=1$、$f(\\theta)=\\theta$、$g(\\theta)=\\theta+a\\theta^2$、$a=0.001$）给出 $\\mathrm{KL}=9.375\\times10^{-7}$，而右端只有 $3.750\\times10^{-7}$，违反 2.5 倍，且比值随 $a\\to0$ 保持约 2.5。漏掉的正是与残差的内积交叉项；现以上面真正成立的分解与上界替代。",
            "en": "**Erratum (KL bound).** The text claimed $\\mathrm{KL}(\\tilde p\\,\\|\\,p) \\leq \\frac{1}{2\\sigma^2}\\int \\|\\varepsilon\\|^2 \\tilde p\\,d\\theta$. For a Gaussian likelihood this is **false**: the counterexample (prior $N(0,1)$, $y=0$, $\\sigma=1$, $f(\\theta)=\\theta$, $g(\\theta)=\\theta+a\\theta^2$, $a=0.001$) gives $\\mathrm{KL}=9.375\\times10^{-7}$ against a claimed right-hand side of $3.750\\times10^{-7}$ — a 2.5x violation, with the ratio staying near 2.5 as $a\\to0$. The missing term is exactly the inner product with the residual; the exact decomposition and a true bound replace it above."
          }
        ],
        [
          "p",
          {
            "zh": "**梯度偏差与二阶效应。** 即使代理的**函数值** $g_\\phi(\\theta)$ 很准，不准确的**雅可比** $\\frac{\\partial g_\\phi}{\\partial\\theta}$ 也会使准则的估计梯度产生偏差，从而把 L-BFGS 或其他基于梯度的优化器带到**错误的极小点**。因此，**梯度精度是与函数值精度分离的一项独立要求**。",
            "en": "**Gradient bias and second-order effects.** Even if the surrogate values $g_\\phi(\\theta)$ are accurate, inaccurate Jacobians $\\frac{\\partial g_\\phi}{\\partial\\theta}$ can bias the estimated gradient of the criterion and lead L-BFGS or other gradient-based optimizers to the **wrong minimum**. **Gradient accuracy is therefore a separate requirement from value accuracy.**"
          }
        ],
        [
          "p",
          {
            "zh": "在实践中，代理雅可比往往比代理函数值更不准，因为要拟合雅可比，训练数据必须包含关于 $f$ **局部斜率**的信息，而这又要求训练点在**各个方向上都足够密集**，使代理能够精确插值。换言之，值精度可以靠插值获得，梯度精度却要求**局部密度**。",
            "en": "In practice, surrogate Jacobians are often less accurate than surrogate values, because fitting the Jacobian requires the training data to contain information about the **local slope** of $f$, which in turn requires training points to be **dense enough in all directions** for the surrogate to interpolate accurately. In other words, value accuracy can be bought with interpolation, but gradient accuracy demands **local density**."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**必须单独检查雅可比精度**：把 $\\frac{\\partial g_\\phi}{\\partial\\theta}$ 与 $f$ 在**留出测试点**上的**有限差分梯度**作比较。这是代理验证中的推荐步骤（见第 8 节）；跳过它，就等于默认\"值准\"蕴含\"梯度准\"，而这个推论一般不成立。",
            "en": "**Surrogate Jacobian accuracy must be checked separately**, by comparing $\\frac{\\partial g_\\phi}{\\partial\\theta}$ to the **finite-difference gradient** of $f$ at **held-out test points**. This is a recommended step in surrogate validation (Section 8); skipping it amounts to assuming that \"accurate values\" imply \"accurate gradients\", an implication that generally fails."
          }
        ],
        [
          "p",
          {
            "zh": "矩误差相对边际标准误小可以有帮助，但推断还依赖协方差加权、导数敏感性、识别及所覆盖区域。须沿相关方向检查精确模型与代理估计或后验；无权误差本身不推出普遍的偏差可忽略结论。",
            "en": "Small moment error relative to marginal standard errors can be encouraging, but inference also depends on covariance weighting, derivative sensitivity, identification and the region covered. Inspect exact-model and surrogate estimates/posteriors in relevant directions; no universal negligible-bias conclusion follows from an unweighted error alone."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "在代理最优值处检查精确模型只是局部诊断，不能排除最优点移位、遗漏众数或尾部扭曲。须结合值及梯度检查、曲率或敏感性分析，以及额外候选的精确评价或有依据的后验修正。",
            "en": "An exact-model check at the surrogate optimum is one local diagnostic. It cannot rule out a displaced optimum, omitted modes or tail distortion. Combine value and gradient checks, curvature/sensitivity analysis and exact evaluation at additional candidates or justified posterior corrections."
          }
        ],
        [
          "q",
          {
            "zh": "一个代理在留出测试集上的**函数值** RRMSE 只有 0.3%，但用它做梯度型估计时 L-BFGS 收敛到了一个错误的点。最可能的解释是什么？",
            "en": "A surrogate has a **value** RRMSE of only 0.3% on the held-out test set, yet gradient-based estimation with it converges L-BFGS to a wrong point. What is the most likely explanation?"
          },
          [
            [
              "测试集太小，0.3% 不可信",
              "The test set is too small, so 0.3% is not credible",
              false,
              "这可能是个问题，但源文给出的机制性解释是**雅可比不匹配**：梯度精度是**与值精度分离**的另一项要求。MRMSE 小并不能推出梯度准。",
              "That could be an issue, but the mechanism the source identifies is **Jacobian mismatch**: gradient accuracy is a requirement **separate from** value accuracy, so a small value RRMSE does not imply accurate gradients."
            ],
            [
              "代理雅可比 $\\frac{\\partial g_\\phi}{\\partial\\theta}$ 不准确：优化器跟随的是代理的梯度地形而非真实梯度地形，而拟合斜率的训练数据包含的信息比拟合值少",
              "The surrogate Jacobian $\\frac{\\partial g_\\phi}{\\partial\\theta}$ is inaccurate: the optimizer follows the surrogate gradient landscape rather than the true one, and the training data carry less information about slopes than about values",
              true,
              "源文明确：即使 $g_\\phi$ 的值准确，不准确的雅可比也会使准则的估计梯度有偏，把 L-BFGS 带到错误极小点。原因是拟合雅可比要求训练点在**各个方向上足够密集**（局部斜率信息），而值精度只靠插值即可获得。诊断方式：在留出测试点上把代理雅可比与精确模型的**有限差分梯度**作比较。第 8 节还给出量化阈值：**梯度误差超过 10%** 就可能让 L-BFGS 收敛到错误的点。",
              "The source states that even when $g_\\phi$ values are accurate, inaccurate Jacobians bias the estimated criterion gradient and lead L-BFGS to the wrong minimum, because fitting the Jacobian requires training points **dense in all directions** (local slope information), whereas value accuracy is obtainable by interpolation alone. Diagnose it by comparing the surrogate Jacobian with the **finite-difference gradient** of the exact model at held-out test points. Section 8 adds the quantitative threshold: **gradient errors above 10%** can cause L-BFGS to converge to the wrong point."
            ],
            [
              "因为 $O(\\frac{\\epsilon}{\\lambda_{\\min}})$ 表明偏差一定很大",
              "Because $O(\\frac{\\epsilon}{\\lambda_{\\min}})$ says the bias must be large",
              false,
              "恰恰相反：若 $\\epsilon$ 小、$\\lambda_{\\min}$ 不小，偏差界本身是**小**的；问题出在梯度这一条**独立**要求上，而不是偏差界的常数。",
              "On the contrary: if $\\epsilon$ is small and $\\lambda_{\\min}$ is not, the bound itself is **small**; the failure lies in the **separate** gradient requirement, not in the constant of the bias bound."
            ],
            [
              "因为权重矩阵 $W$ 必须随代理重新估计",
              "Because the weight matrix $W$ must be re-estimated along with the surrogate",
              false,
              "$W$ 是研究者选择的对象，与梯度型优化收敛到错误点这件事没有因果关系；源文这里讨论的是雅可比精度。",
              "$W$ is chosen by the researcher and has no causal link to a gradient-based optimizer landing on a wrong point; the source here is discussing Jacobian accuracy."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "主动学习与自适应代理",
        "en": "Active learning and adaptive surrogates"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**从先验支撑集均匀抽取的固定训练集，把训练预算平均分配到参数空间的各个区域**，而不问后验集中在哪里。对**后验很紧**的模型——数据信息量大、先验支撑的绝大部分后验权重可忽略——这种均匀分配把训练求解浪费在**对推断毫无贡献**的区域上。**主动学习把训练预算重新导向真正重要的区域**。",
            "en": "A fixed training set drawn uniformly from the prior support **allocates training budget evenly across all regions of parameter space**, regardless of where the posterior concentrates. For models with **tight posteriors** — where the data are informative and most of the prior support has negligible posterior weight — this uniform allocation wastes training solves on regions that **contribute nothing to inference**. **Active learning redirects training budget to the regions that matter.**"
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**基本主动学习循环**在\"拟合代理\"与\"定向采集数据\"之间交替：",
            "en": "**The basic active learning loop** alternates between surrogate fitting and targeted data collection:"
          }
        ],
        [
          "ol",
          [
            {
              "zh": "**初始化。** 从**拉丁超立方抽样**之类的空间填充设计中抽取初始训练集 $\\mathcal{T}_0 = \\{(\\theta_i, f(\\theta_i))\\}_{i=1}^{N_0}$，在 $\\mathcal{T}_0$ 上拟合代理 $g_\\phi^{(0)}$。",
              "en": "**Initialize.** Draw an initial training set $\\mathcal{T}_0 = \\{(\\theta_i, f(\\theta_i))\\}_{i=1}^{N_0}$ from a space-filling design such as Latin hypercube sampling. Fit a surrogate $g_\\phi^{(0)}$ on $\\mathcal{T}_0$."
            },
            {
              "zh": "**跑代理 MCMC。** 用当前代理 $g_\\phi^{(t)}$ 代替 $f$，运行一条 MCMC 链，近似代理后验 $\\tilde{p}^{(t)}(\\theta \\mid y)$。",
              "en": "**Run surrogate MCMC.** Using the current surrogate $g_\\phi^{(t)}$ in place of $f$, run an MCMC chain to approximate the surrogate posterior $\\tilde{p}^{(t)}(\\theta \\mid y)$."
            },
            {
              "zh": "**识别高密度区域。** 从集中在高后验密度区域的 MCMC 抽样中收集候选点集 $\\{\\theta_j^*\\}$。",
              "en": "**Identify high-density regions.** Collect a set of candidate points $\\{\\theta_j^*\\}$ from the MCMC draws concentrated in high-posterior-density regions."
            },
            {
              "zh": "**求值精确模型。** 对候选点计算 $f(\\theta_j^*)$，并把 $\\{(\\theta_j^*, f(\\theta_j^*))\\}$ 加入训练集：$\\mathcal{T}_{t+1} = \\mathcal{T}_t \\cup \\{(\\theta_j^*, f(\\theta_j^*))\\}$。",
              "en": "**Evaluate the exact model.** Compute $f(\\theta_j^*)$ for the candidate points. Add $\\{(\\theta_j^*, f(\\theta_j^*))\\}$ to the training set: $\\mathcal{T}_{t+1} = \\mathcal{T}_t \\cup \\{(\\theta_j^*, f(\\theta_j^*))\\}$."
            },
            {
              "zh": "**重新拟合代理。** 在 $\\mathcal{T}_{t+1}$ 上训练 $g_\\phi^{(t+1)}$。",
              "en": "**Refit the surrogate.** Train $g_\\phi^{(t+1)}$ on $\\mathcal{T}_{t+1}$."
            },
            {
              "zh": "**重复**步骤 2–5，直到代理后验**稳定**。",
              "en": "**Repeat** steps 2–5 until the surrogate posterior **stabilizes**."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
            "en": "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
            "en": "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
          }
        ],
        [
          "p",
          {
            "zh": "若后验质量集中在先验空间的一小部分，主动设计可能减少无用求解，但节省比例依赖实际模型、采集规则与精度目标。未保留支持“20 参数、十倍减少”这一 Creel2017 数值归因的基准，因此撤回该比例；应报告相同验证精度下的求解次数与总运行时间。",
            "en": "When posterior mass occupies a small part of the prior domain, active design can reduce wasted solves. The gain depends on the model, acquisition rule and accuracy target. No retained benchmark supports the former20-parameter, tenfold reduction attributed to Creel2017, so that numerical attribution is withdrawn. Report solve counts and total runtime at the same validated accuracy."
          }
        ],
        [
          "p",
          {
            "zh": "**采集函数。** 步骤 3 中可用若干种**采集函数**来选取新训练点。",
            "en": "**Acquisition functions.** Several **acquisition functions** can be used to select new training points in step 3."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**后验加权抽样。** 直接从代理后验 $\\tilde{p}^{(t)}$ 中抽取新点。这把新点集中到后验有质量的地方——正是代理精度起作用的地方。只要步骤 2 的 MCMC 链还在手边，实现就很直接。",
              "en": "**Posterior-weighted sampling.** Draw new points directly from the surrogate posterior $\\tilde{p}^{(t)}$. This concentrates new points where the posterior has mass — exactly the region where surrogate accuracy matters. Implementation is straightforward if the MCMC chain from step 2 is available."
            },
            {
              "zh": "**不确定性抽样。** 若代理是**高斯过程**或**深度集成（deep ensemble）**这类能给出不确定性估计的对象，就在**高后验密度区域内部**预测方差最大处加点。这把探索与利用结合起来：同时瞄准\"对推断重要\"和\"当前代理拟合得差\"的区域。",
              "en": "**Uncertainty sampling.** If the surrogate is a **Gaussian process** or a **deep ensemble** that provides uncertainty estimates, add points where the predicted variance is largest **within the high-posterior-density region**. This combines exploration with exploitation: it targets regions that are both important for inference and poorly approximated by the current surrogate."
            },
            {
              "zh": "**期望改进。** 在概率型代理和无噪声参照求值下，以参照求解器目前获得的最佳准则值作为改进门槛。求后验众数时，准则同时包含似然与先验。按代理预测分布计算各候选点的期望改进，把下一次参照求解分配给期望改进最大的点。",
              "en": "**Expected improvement.** With a probabilistic surrogate and noiseless reference evaluations, use the best criterion value obtained from the reference solver as the improvement threshold. A posterior-mode objective includes likelihood and prior. Compute improvement under the surrogate's predictive distribution and allocate the next reference solve to the point with the largest expected gain."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
            "en": "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
          }
        ],
        [
          "p",
          {
            "zh": "**实践考虑。** 每一轮新增的训练点**可以并行**：如果精确模型求解是**易并行（embarrassingly parallel）**的，研究者可以在集群上同时跑许多新求值，再以**单批**方式加入训练集。随后在扩大的训练集上用**相同的架构与优化器**重新拟合代理，并从上一轮参数 $\\phi^{(t)}$ **热启动**以降低再训练成本。",
            "en": "**Practical considerations.** New training points added in each active learning round **can be parallelized**: if the exact model solves are **embarrassingly parallel**, the researcher can run many new evaluations simultaneously on a cluster, adding them to the training set in a **single batch**. The surrogate is then refitted on the enlarged training set using the **same architecture and optimizer** as before, **warm-started** from the previous parameter values $\\phi^{(t)}$ to reduce retraining cost."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**初始训练集 $N_0$ 必须足够大，使第一个代理后验 $\\tilde{p}^{(0)}$ 是合理的。** 一个与真实后验**毫无重叠**的代理后验会把后续所有训练努力导向**错误的区域**，而且这个错误无法自我纠正。一个保守的选择是 $N_0 = 5d$ 到 $10d$，并**补充任何预备估计附近的点**。",
            "en": "**The initial training set size $N_0$ must be large enough that the first surrogate posterior $\\tilde{p}^{(0)}$ is reasonable.** A surrogate posterior with **no overlap** with the true posterior will direct all subsequent training effort to the **wrong region**, and that error cannot correct itself. A conservative choice is $N_0 = 5d$ to $10d$, supplemented by design points near any preliminary estimates."
          }
        ],
        [
          "q",
          {
            "zh": "为何集中于后验的主动学习仍须保留探索与精确模型检查？",
            "en": "Why must posterior-focused active learning retain exploration and exact-model checks?"
          },
          [
            [
              "因为尾部误差不会进入 $f(\\theta)$ 的计算",
              "Because tail error never enters the computation of $f(\\theta)$",
              false,
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
            ],
            [
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness.",
              true,
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
            ],
            [
              "因为尾部的高误差可以靠增加网络宽度消除",
              "Because high tail error can be removed by widening the network",
              false,
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
            ],
            [
              "因为只有后验众数被用来做点估计，尾部不影响任何结论",
              "Because only the posterior mode is used for point estimation and the tails affect nothing",
              false,
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "基于模拟的推断",
        "en": "Simulation-based inference"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**无似然推断（likelihood-free inference），也称基于模拟的推断（SBI）**，针对的是一类结构模型：似然 $p(y \\mid \\theta)$ **不可处理（intractable）**，但**从模型中模拟很容易**。经济学中许多结构模型都属于这一类——研究者可以在任意参数值上从模型抽取人工数据，但给定参数时观测数据的概率没有闭式。SBI 方法用**在模拟数据上训练出来的、可处理的近似**取代不可处理的似然。",
            "en": "**Likelihood-free inference, also called simulation-based inference (SBI),** addresses a class of structural models where the likelihood $p(y \\mid \\theta)$ is **intractable** but **simulation from the model is easy**. Many structural models in economics fall into this category: the researcher can draw artificial data from the model at any parameter value, but the probability of the observed data given the parameters has no closed form. SBI methods replace the intractable likelihood with a **learned approximation trained on simulated data**."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**近似贝叶斯计算（ABC）**是最古老的无似然方法。给定观测数据 $y_{\\text{obs}}$ 与距离函数 $d$，ABC 从先验抽取提议 $\\theta \\sim \\pi(\\theta)$，模拟人工数据 $y_{\\text{sim}} \\sim p(\\cdot \\mid \\theta)$，**保留满足 $d(S(y_{\\text{sim}}), S(y_{\\text{obs}})) < \\varepsilon$ 的提议**，其中 $S$ 是**摘要统计量**向量，$\\varepsilon$ 是**容差**。被接受的提议构成后验 $p(\\theta \\mid d(S(y), S(y_{\\text{obs}})) < \\varepsilon)$ 的近似样本；**当 $\\varepsilon \\to 0$ 且 $S$ 充分时，它收敛到真实后验**。",
            "en": "**Approximate Bayesian Computation (ABC)** is the oldest likelihood-free approach. Given observed data $y_{\\text{obs}}$ and a distance function $d$, ABC generates proposals $\\theta \\sim \\pi(\\theta)$ from the prior, simulates artificial data $y_{\\text{sim}} \\sim p(\\cdot \\mid \\theta)$, and **retains proposals for which $d(S(y_{\\text{sim}}), S(y_{\\text{obs}})) < \\varepsilon$**, where $S$ is a vector of **summary statistics** and $\\varepsilon$ is a **tolerance**. Accepted proposals form an approximate sample from the posterior $p(\\theta \\mid d(S(y), S(y_{\\text{obs}})) < \\varepsilon)$; this **converges to the true posterior as $\\varepsilon \\to 0$ if $S$ is sufficient**."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**ABC 有两个众所周知的局限。** 第一，它需要一个**精心挑选的摘要统计量向量**：统计量不充分会导致后验有偏，而对复杂结构模型而言，**最优充分统计量一般是未知的**。第二，它在计算上**浪费**：大多数提议被拒绝，而且**接受率随 $S$ 的维数增长而指数下降**。",
            "en": "**ABC has two well-known limitations.** First, it requires a **carefully chosen vector of summary statistics**: insufficient statistics lead to biased posteriors, but the **optimal sufficient statistics for a complex structural model are generally unknown**. Second, it is computationally **wasteful**: most proposals are rejected, and the **acceptance rate falls exponentially as the dimension of $S$ grows**."
          }
        ],
        [
          "p",
          {
            "zh": "**神经后验估计（NPE）。** Papamakarios & Murray (2016) 提出了 NPE，一种**直接的摊销式（amortized）**后验推断方法。NPE 不去接受或拒绝单个提议，而是训练一个**条件密度估计器** $q_\\phi(\\theta \\mid y)$ 直接近似后验 $p(\\theta \\mid y)$，训练集是模拟配对 $(\\theta_i, y_i)$，其中 $\\theta_i \\sim \\pi$、$y_i \\sim p(\\cdot \\mid \\theta_i)$。",
            "en": "**Neural posterior estimation (NPE).** Papamakarios & Murray (2016) introduced NPE as a **direct, amortized** approach to posterior inference. Rather than accepting or rejecting individual proposals, NPE trains a **conditional density estimator** $q_\\phi(\\theta \\mid y)$ to approximate the posterior $p(\\theta \\mid y)$ directly, using a training set of simulated pairs $(\\theta_i, y_i)$ with $\\theta_i \\sim \\pi$ and $y_i \\sim p(\\cdot \\mid \\theta_i)$."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（NPE 的出处）。** 原书（正文与文献注记）把 NPE 归于 Cranmer, Brehmer & Louppe (2020) 提出，但该文是关于基于模拟推断的**综述**；NPE（及其序列变体 SNPE）的提出者是 Papamakarios & Murray (2016)。",
            "en": "**Erratum (attribution of NPE).** The text (both the body and the bibliographic notes) credited Cranmer, Brehmer & Louppe (2020) with introducing NPE, but that paper is a **survey** of simulation-based inference; NPE (and its sequential variant SNPE) are due to Papamakarios & Murray (2016)."
          }
        ],
        [
          "p",
          {
            "zh": "密度估计器 $q_\\phi$ 通常是一个**标准化流（normalizing flow）**：一串**可逆变换**，把简单的基础分布（标准高斯）映射到灵活的近似族（Papamakarios et al., 2021）。训练目标是参数在流之下的**期望对数似然**：",
            "en": "The density estimator $q_\\phi$ is typically a **normalizing flow**: a sequence of **invertible transformations** that maps a simple base distribution (standard Gaussian) to a flexible approximating family (Papamakarios et al., 2021). The training objective is the **expected log-likelihood** of the parameters under the flow:"
          }
        ],
        [
          "eq",
          "\\max_\\phi \\; \\mathbb{E}_{(\\theta, y) \\sim \\pi(\\theta) p(y \\mid \\theta)} \\bigl[ \\log q_\\phi(\\theta \\mid y) \\bigr]",
          "NPE 的训练目标（式 (26.3)）：在模拟配对上的期望对数似然",
          "The NPE training objective (eq. 26.3): expected log-likelihood over simulated pairs"
        ],
        [
          "p",
          {
            "zh": "摊销允许对模拟设计支持内的多个观测评价训练条件密度。稀有或支持外观测需要额外校准、模拟或重训；某个输入能数值评价，不建立该处后验准确性。",
            "en": "Amortization permits evaluating the trained conditional density for many observations within its supported simulation design. Rare or unsupported observed data require additional calibration, simulations or retraining; numerical availability for an input does not establish posterior accuracy there."
          }
        ],
        [
          "p",
          {
            "zh": "顺序后验估计把提议调整到有希望的区域，训练修正必须计入该提议并保留支持。集中但错误的近似可能遗漏众数。模拟节省与一致性取决于算法及覆盖，不是普遍十倍改善。",
            "en": "Sequential posterior estimation adapts the proposal toward promising regions. The training correction must account for that proposal and preserve support; a concentrated wrong approximation can miss modes. Simulation savings and consistency depend on the algorithm and coverage, rather than a universal tenfold improvement."
          }
        ],
        [
          "p",
          {
            "zh": "**神经似然估计（NLE）。** 另一条路是不直接近似后验，而是用**神经密度估计器** $q_\\phi(y \\mid \\theta)$ 近似**似然** $p(y \\mid \\theta)$，同样在模拟配对集上训练——这就是 NLE（Papamakarios, Sterratt & Murray, 2019）。代理似然 $q_\\phi(y_{\\text{obs}} \\mid \\theta)$ 随后可以插入**任意**后验推断算法：MCMC、变分推断，或直接优化。**NLE 比 NPE 更灵活的地方在于：同一个训练好的似然可以配不同先验使用，而无需重新训练。**",
            "en": "**Neural likelihood estimation (NLE).** An alternative to approximating the posterior directly is approximating the **likelihood** $p(y \\mid \\theta)$ with a neural density estimator $q_\\phi(y \\mid \\theta)$, trained on simulated pairs — this is NLE (Papamakarios, Sterratt & Murray, 2019). The surrogate likelihood $q_\\phi(y_{\\text{obs}} \\mid \\theta)$ can then be inserted into **any** posterior inference algorithm: MCMC, variational inference, or direct optimization. **NLE is more flexible than NPE in that the same trained likelihood can be used with different priors without retraining.**"
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "NPE 学习条件后验；NLE 学习用于后验目标的似然；ABC 使用模拟接受核。这些目标不同。参数到期望矩的映射不是观测数据的摘要，除非另有数据到摘要的映射。学习摘要不必充分，效率取决于模型。",
            "en": "NPE learns a conditional posterior; NLE learns a likelihood used in a posterior criterion; ABC uses a simulation acceptance kernel. These are different objectives. A parameter-to-expected-moment map is not a summary of observed data unless a separate data-to-summary map is specified. Learned summaries need not be sufficient, and efficiency is model dependent."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "ABC 与神经后验估计都使用模拟参数-数据对，但统计构造不同。把神经密度换成核不会使 NPE 目标变成 ABC 接受规则。学习摘要不必充分，任何一种方法都不一致优于另一种，应比较校准、覆盖及计算成本。",
            "en": "ABC and neural posterior estimation use simulated parameter-data pairs but different statistical constructions. Replacing a neural density by a kernel does not make the NPE objective an ABC acceptance rule. Learned summaries need not be sufficient and neither method uniformly dominates the other; compare calibration, coverage and compute cost."
          }
        ],
        [
          "deriv",
          [
            [
              "q_\\phi(\\theta \\mid y) \\;\\longrightarrow\\; \\hat q_\\varepsilon(\\theta \\mid y) \\propto \\sum_{i \\in \\mathcal{A}} K_\\varepsilon\\bigl(\\theta - \\theta_i\\bigr), \\qquad \\mathcal{A} = \\{i : d(S(y_i), S(y_{\\text{obs}})) < \\varepsilon\\}",
              "把流换成带宽为 $\\varepsilon$、中心在**被接受提议** $\\mathcal{A}$ 上的核密度估计器。",
              "Replace the flow with a kernel density estimator of bandwidth $\\varepsilon$ centered on the **accepted proposals** $\\mathcal{A}$."
            ],
            [
              "\\log \\hat q_\\varepsilon(\\theta \\mid y) = \\text{const} \\iff \\theta \\in \\text{support of the accepted kernels}",
              "对被接受的提议而言对数似然是常数，未被接受处为 $-\\infty$；于是期望对数似然目标在满足接受条件的提议上取常数值。",
              "The log-likelihood is constant on accepted proposals and $-\\infty$ elsewhere, so the expected log-likelihood objective is constant exactly on proposals satisfying the acceptance condition."
            ],
            [
              "\\max_\\phi \\mathbb{E}\\bigl[\\log q_\\phi(\\theta \\mid y)\\bigr] \\;\\rightsquigarrow\\; \\text{retain } \\theta \\text{ with } d(S(y_{\\text{sim}}), S(y_{\\text{obs}})) < \\varepsilon",
              "最大化该目标即等价于保留通过阈值检验的提议——这就是 ABC 的接受准则。差别在于：流对**所有**模拟赋予正的权重并从中学习，核密度版本只使用被接受的那部分。",
              "Maximizing that objective is equivalent to retaining the proposals that pass the threshold — the ABC acceptance criterion. The difference: the flow assigns positive weight to **all** simulations and learns from them, whereas the kernel version uses only the accepted subset."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "在 NPE 中，为什么训练好的流 $q_\\phi(\\cdot \\mid y_{\\text{obs}})$ 对**新的**观测数据也能直接用，而 ABC 不能？",
            "en": "In NPE, why can the trained flow $q_\\phi(\\cdot \\mid y_{\\text{obs}})$ be applied to a **new** dataset directly, whereas ABC cannot?"
          },
          [
            [
              "因为流是可逆的，可以反解出 $\\theta$",
              "Because the flow is invertible, so $\\theta$ can be backed out",
              false,
              "可逆性是流的构造特征，使密度可计算、可训练；但让估计器对新数据可用的机制是**摊销**（把 $y$ 当作输入条件），不是可逆性本身。",
              "Invertibility is what makes the density computable and trainable; the mechanism that makes the estimator reusable for new data is **amortization** (conditioning on $y$ as an input), not invertibility per se."
            ],
            [
              "摊销条件密度可对训练设计支持内的多个观测数据集评价，因此无需为每个典型观测重训，但异常或支持外数据需要校准、新模拟或重训。ABC 拒绝样本依赖选定观测及容忍度；保存的模拟库有时可重复使用。",
              "An amortized conditional density can be evaluated for multiple observed datasets within the supported training design. This avoids retraining for each typical observation, but unusual or unsupported data require calibration, new simulations or retraining. ABC rejection samples are conditional on their chosen observation/tolerance; retained simulation banks can sometimes be reused.",
              true,
              "摊销条件密度可对训练设计支持内的多个观测数据集评价，因此无需为每个典型观测重训，但异常或支持外数据需要校准、新模拟或重训。ABC 拒绝样本依赖选定观测及容忍度；保存的模拟库有时可重复使用。",
              "An amortized conditional density can be evaluated for multiple observed datasets within the supported training design. This avoids retraining for each typical observation, but unusual or unsupported data require calibration, new simulations or retraining. ABC rejection samples are conditional on their chosen observation/tolerance; retained simulation banks can sometimes be reused."
            ],
            [
              "因为 ABC 不接受任何提议",
              "Because ABC accepts no proposals at all",
              false,
              "ABC 当然接受提议（$d(S(y_{\\text{sim}}),S(y_{\\text{obs}}))<\\varepsilon$ 的那些），问题在于接受率随摘要统计量维数指数下降、且接受集合不具摊销性。",
              "ABC certainly accepts proposals (those with $d(S(y_{\\text{sim}}),S(y_{\\text{obs}}))<\\varepsilon$); the problems are that the acceptance rate falls exponentially with the dimension of the summary vector and that the accepted set is not amortized."
            ],
            [
              "因为 NPE 不需要摘要统计量，而 ABC 必须先用神经网络学一个",
              "Because NPE needs no summary statistics while ABC must first learn one with a neural network",
              false,
              "事实相反：**ABC 需要人为指定**摘要统计量（不充分则后验有偏），而 **NPE 隐式地学出**最优摘要统计量，这正是它严格更有效率的理由之一。",
              "It is the reverse: **ABC requires summary statistics to be supplied** (insufficient ones bias the posterior), whereas **NPE learns optimal summary statistics implicitly**, which is one stated reason it is strictly more efficient."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "值函数与策略的神经网络",
        "en": "Neural networks for value functions and policies"
      },
      "bl": [
        [
          "p",
          {
            "zh": "代理方法近似的是**从结构参数到模型隐含矩的映射**，把模型的内部求解当作黑箱。另一条路是**直接用神经网络近似模型内部的对象**——值函数、策略函数或决策规则。这条路针对的是动态规划中的**维数灾难**：把值函数表示在**连续状态空间**而非网格上，神经网络就能求解那些用常规网格方法在计算上不可行的模型。",
            "en": "Surrogate methods approximate the **mapping from structural parameters to model-implied moments**, treating the internal model solution as a black box. An alternative is to approximate the model's **internal objects directly** — the value function, the policy function, or the decision rule — using neural networks. This targets the **curse of dimensionality** in dynamic programming: by representing value functions on **continuous state spaces** rather than grids, neural networks can solve models that are computationally infeasible with conventional grid methods."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**神经网络值函数近似。** 在标准离散时间动态规划问题中，值函数满足 $V(s; \\theta) = \\max_a \\bigl\\{ u(s, a; \\theta) + \\beta \\mathbb{E}[V(s'; \\theta) \\mid s, a] \\bigr\\}$，其中 $s$ 是状态向量、$a$ 是行动、$\\theta$ 是结构参数。常规方法在 $s$ 上铺网格表示 $V$，对每个维度 $n$ 个点、共 $d$ 维的状态空间，需要 **$n^d$ 个网格点**。",
            "en": "**Neural network value function approximation.** In a standard discrete-time dynamic programming problem the value function satisfies $V(s; \\theta) = \\max_a \\bigl\\{ u(s, a; \\theta) + \\beta \\mathbb{E}[V(s'; \\theta) \\mid s, a] \\bigr\\}$, where $s$ is the state vector, $a$ the action, and $\\theta$ the structural parameters. Conventional methods represent $V$ on a grid over $s$, which requires **$n^d$ grid points** for a $d$-dimensional state space with $n$ points per dimension."
          }
        ],
        [
          "eq",
          "V(s; \\theta) = \\max_a \\bigl\\{ u(s, a; \\theta) + \\beta \\mathbb{E}[V(s'; \\theta) \\mid s, a] \\bigr\\}, \\qquad \\mathcal{L}(\\psi) = \\mathbb{E}_s \\left\\| V_\\psi(s; \\theta) - \\max_a \\bigl\\{u(s,a;\\theta) + \\beta \\mathbb{E}[V_\\psi(s';\\theta) \\mid s, a]\\bigr\\} \\right\\|^2",
          "Bellman 方程与 Bellman 残差损失：把 $V$ 参数化为 $V(s;\\theta) \\approx V_\\psi(s;\\theta)$，最小化残差",
          "The Bellman equation and the Bellman residual loss: parameterize $V(s;\\theta) \\approx V_\\psi(s;\\theta)$ and minimize the residual"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**维数灾难有多严重？** 对 $d = 10$、$n = 10$，网格量是 $10^{10}$ 个点——**在计算上不可行**。这不是一个\"慢\"的问题，而是一个\"根本做不了\"的问题。神经网络参数化 $V_\\psi(s;\\theta)$ 把表示成本从格点数量转移到网络权重数量，从而绕开这个乘法式爆炸。",
            "en": "**How severe is the curse of dimensionality?** For $d = 10$ and $n = 10$, the grid has $10^{10}$ points — **computationally infeasible**. This is not a matter of being \"slow\"; it is a matter of being impossible. Parameterizing $V_\\psi(s;\\theta)$ as a network shifts representation cost from the number of grid points to the number of network weights, sidestepping that multiplicative explosion."
          }
        ],
        [
          "p",
          {
            "zh": "政策网络可支持批量评价并避免完整张量网格。准确性及耗时取决于架构、硬件、训练状态覆盖及数值残差；在任意状态可评价并不认证该处政策最优。",
            "en": "Policy networks can permit batched evaluation and avoid a full tensor grid. Accuracy and runtime depend on architecture, hardware, training-state coverage and numerical residuals; their evaluation at arbitrary states is not a certificate of an optimal policy there."
          }
        ],
        [
          "p",
          {
            "zh": "声称从小时缩至分钟或后验推断可行前，须与参考求解器比较完整求解残差、状态覆盖、训练及全流程估计成本。这里没有保留该类量化耗时基准。",
            "en": "Before claiming an hours-to-minutes speedup or feasible posterior inference, compare full solution residuals, state coverage, training cost and end-to-end estimation cost with the reference solver. No such quantitative runtime benchmark is retained here."
          }
        ],
        [
          "p",
          {
            "zh": "对以财富、生产率和总量资本为状态变量的模型，神经网络方法把求解时间从**小时**（网格方法）降到**分钟**，从而使那些**此前不可行**的结构参数后验推断成为可能。",
            "en": "For a model with wealth, productivity, and aggregate capital as state variables, the neural network approach reduces solution time from **hours** (with grid methods) to **minutes**, enabling posterior inference over structural parameters that was **previously infeasible**."
          }
        ],
        [
          "p",
          {
            "zh": "**深度强化学习作为计算工具。** 深度强化学习（deep RL）为在高维状态空间中计算策略提供了另一套算法框架。**近端策略优化（PPO）**等策略梯度方法，直接对策略网络参数做梯度上升以优化期望累积效用。对结构估计而言，deep RL 的用处是作为**内层优化问题的求解器**——在模型中外层估计需要**在许多参数值上**得到最优策略时。",
            "en": "**Deep reinforcement learning as a computational tool.** Deep reinforcement learning (deep RL) provides an alternative algorithmic framework for computing policies in high-dimensional state spaces. Policy gradient methods such as **proximal policy optimization (PPO)** directly optimize the expected cumulative utility by gradient ascent on the policy network parameters. For structural estimation, deep RL is useful as a **solver for the inner optimization problem** in models where the researcher needs the optimal policy **at many parameter values** during outer estimation."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "**与结构估计的连接是直接的**：一旦对给定 $\\theta$ 算出神经策略 $a_\\psi(s; \\theta)$，研究者就可以**模拟模型**、计算模型隐含矩，并与数据比较。于是矩函数 $f(\\theta)$ 的代理就是**神经策略、模拟过程与矩计算三者的复合**。用第 22 章的不动点方法**穿过策略网络求导**，就为外层估计量提供了梯度信息。",
            "en": "**The connection to structural estimation is direct:** once the neural policy $a_\\psi(s; \\theta)$ is computed for a given $\\theta$, the researcher can **simulate the model** to compute model-implied moments and compare them to data. The surrogate for the moment function $f(\\theta)$ is then the **composition of the neural policy, the simulation, and the moment calculation**. **Differentiating through the policy network** using the methods of Chapter 22 provides gradient information for the outer estimator."
          }
        ],
        [
          "p",
          {
            "zh": "通用微分方程保留已知方程部分，并灵活参数化未知部分，但不自动精确施加全部均衡、边界或市场出清约束。有些限制可编码，另一些以残差训练；须明确检查数值解及每条预期限制。",
            "en": "Universal differential equations retain known equation components and parameterize unknown components flexibly. This does not automatically enforce all equilibrium, boundary or market-clearing constraints exactly: some restrictions can be encoded and others trained as residuals. Check the numerical solution and each intended restriction explicitly."
          }
        ],
        [
          "p",
          {
            "zh": "对结构估计而言，UDE 允许研究者**施加已知的结构限制**——预算约束、一阶条件、市场出清——同时**灵活地近似那些难以解析计算的组成部分**。训练出来的神经网络组件还可以被**检视**，以评估数据是否与**经济理论蕴含的额外限制**相容。",
            "en": "For structural estimation, UDEs allow the researcher to **impose known structural restrictions** — budget constraints, first-order conditions, market clearing — while **flexibly approximating components that are difficult to compute analytically**. The estimated neural network components can also be **inspected** to assess whether the data are consistent with **additional restrictions implied by economic theory**."
          }
        ],
        [
          "p",
          {
            "zh": "**降维。** 一个实际担忧是：如果**有效维度**很高，神经网络会随状态空间维数**扩展得很差**。有两种有用的降维策略。第一，宏观模型中的**充分统计量论证**常常意味着，个体决策的相关状态是**低维的**，即使总量状态是高维的。第二，对模拟出的状态历史做**主成分分析**，可以识别出**捕捉大部分变异的低维子空间**，策略网络就可以在**投影后的状态**而非完整状态上训练。",
            "en": "**Dimension reduction.** A practical concern is that neural networks scale poorly with the dimension of the state space if the **effective dimension** is high. Two dimension-reduction strategies are useful. First, **sufficient statistic arguments** in macro models often imply that the relevant state for individual decisions is **low-dimensional** even if the aggregate state is high-dimensional. Second, **principal component methods** applied to simulated state histories can identify the **low-dimensional subspace that captures most of the variation**, and the policy network can be trained on the **projected state** rather than the full state."
          }
        ],
        [
          "q",
          {
            "zh": "把 PPO 这类深度强化学习用于结构估计时，它在整个工作流中扮演的**角色**是什么？",
            "en": "When deep RL such as PPO is used in structural estimation, what **role** does it play in the overall workflow?"
          },
          [
            [
              "它是外层估计量，直接优化 SMM 准则",
              "It is the outer estimator, directly optimizing the SMM criterion",
              false,
              "deep RL 优化的是**期望累积效用**、求的是模型内部的最优策略；外层的 SMM 准则最小化仍然由结构估计器完成。",
              "Deep RL optimizes **expected cumulative utility** and computes the model's internal optimal policy; minimizing the outer SMM criterion is still the job of the structural estimator."
            ],
            [
              "它是**内层优化问题的求解器**：在 外 层估计需要很多参数值下的最优策略时，用它算出策略 $a_\\psi(s;\\theta)$，再由模拟与矩计算组成 $f(\\theta)$ 的代理",
              "It is a **solver for the inner optimization problem**: when outer estimation needs the optimal policy at many parameter values, it delivers $a_\\psi(s;\\theta)$, and simulation plus moment calculation then form the surrogate for $f(\\theta)$",
              true,
              "源文：\"deep RL 的用处是作为内层优化问题的求解器，在模型中外层估计需要在许多参数值上得到最优策略时\"。随后矩函数 $f(\\theta)$ 的代理就是**神经策略 + 模拟 + 矩计算**的复合；用第 22 章的不动点方法穿过策略网络求导，为外层估计量提供梯度。",
              "The source: \"deep RL is useful as a solver for the inner optimization problem in models where the researcher needs the optimal policy at many parameter values during outer estimation\". The surrogate for the moment function $f(\\theta)$ is then the composition of **neural policy + simulation + moment calculation**; differentiating through the policy network with the methods of Chapter 22 supplies gradients to the outer estimator."
            ],
            [
              "它取代权重矩阵 $W$ 的估计",
              "It replaces estimation of the weight matrix $W$",
              false,
              "PPO 与权重矩阵的选择无关；两者处在工作流的不同层次上。",
              "PPO has nothing to do with choosing the weight matrix; the two sit at different layers of the workflow."
            ],
            [
              "它是用于选择摘要统计量的采集函数",
              "It is an acquisition function for selecting summary statistics",
              false,
              "采集函数与摘要统计量属于第 5、6 节（主动学习与 SBI）的范畴；deep RL 在这里的角色是策略求解器。",
              "Acquisition functions and summary statistics belong to Sections 5 and 6 (active learning and SBI); deep RL's role here is a policy solver."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "验证基于代理的估计",
        "en": "Validating surrogate-based estimates"
      },
      "bl": [
        [
          "p",
          {
            "zh": "基于代理的估计**只和代理本身一样可靠**。验证必须确立两点：代理在参数空间的**相关区域内**足够精确；以及所得的后验或点估计**未被代理误差实质影响**。需要**四层验证**：样本内拟合、样本外精度、后验一致性，以及在最终结果处对代理估计与精确模型估计的**直接比较**。",
            "en": "A surrogate-based estimate is **only as reliable as the surrogate itself**. Validation must establish that the surrogate is accurate enough **over the relevant region** of parameter space and that the resulting posterior or point estimates are **not materially affected by surrogate error**. **Four layers of validation** are needed: in-sample fit, out-of-sample accuracy, posterior consistency, and a **direct comparison** of surrogate and exact-model estimates at the final result."
          }
        ],
        [
          "p",
          {
            "zh": "**样本内与样本外精度。** 最基本的检查是**从与训练集同一设计抽取的留出测试集**上的相对 RMSE，其中 $\\bar{f}$ 是测试集上的平均矩向量。（注意这个定义比第 3 节那版更显式：分母直接写成测试集上的离差平方和。）",
            "en": "**In-sample and out-of-sample accuracy.** The most basic check is the relative RMSE on a **held-out test set drawn from the same design as the training set**, where $\\bar{f}$ is the mean moment vector over the test set. (Note this definition is more explicit than the Section 3 version: the denominator is written directly as the test-set sum of squared deviations.)"
          }
        ],
        [
          "eq",
          "\\text{RRMSE} = \\sqrt{ \\frac{\\sum_{j \\in \\mathcal{T}_{\\text{test}}} \\| g_\\phi(\\theta_j) - f(\\theta_j) \\|^2}{\\sum_{j \\in \\mathcal{T}_{\\text{test}}} \\| f(\\theta_j) - \\bar{f} \\|^2} }",
          "验证用的相对 RMSE：分母是测试集上矩向量相对其均值的离差平方和",
          "The validation relative RMSE: the denominator is the test-set sum of squared deviations of the moment vector about its mean"
        ],
        [
          "co",
          "warn",
          {
            "zh": "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
            "en": "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate."
          }
        ],
        [
          "p",
          {
            "zh": "弱识别方向上的近似误差可能尤其严重。应检查协方差权重与敏感性，不可据此认为相应矩可有可无。",
            "en": "Poor approximation along weakly identified directions may matter especially strongly. Examine covariance weighting and sensitivity rather than treating those moments as dispensable."
          }
        ],
        [
          "p",
          {
            "zh": "**后验一致性检查。** 跑完代理 MCMC 链后，把**后验均值 $\\bar{\\theta}$ 处的代理隐含矩**与**精确模型解**作比较，得到下面的比值。",
            "en": "**Posterior consistency check.** After running the surrogate MCMC chain, compare the surrogate-implied moments at the **posterior mean $\\bar{\\theta}$** to the **exact model solution**, giving the ratio below."
          }
        ],
        [
          "eq",
          "\\text{posterior check:} \\quad \\frac{\\| f(\\bar{\\theta}) - g_\\phi(\\bar{\\theta}) \\|}{\\| f(\\bar{\\theta}) - \\hat{m} \\|}",
          "后验一致性比值：后验均值处的代理误差，相对于模型隐含矩与观测矩之间的距离",
          "The posterior consistency ratio: surrogate error at the posterior mean relative to the distance between model-implied and observed moments"
        ],
        [
          "co",
          "warn",
          {
            "zh": "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
            "en": "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate."
          }
        ],
        [
          "p",
          {
            "zh": "用精确模型重新计算后验抽样子集。要近似精确后验，仅在重叠及权重诊断充分时使用似然比重要性重加权，或使用精确修正抽样器。仅重新计算不会改变抽样分布。",
            "en": "Re-evaluate a random subsample of posterior draws with the exact model. To approximate the exact posterior, use likelihood-ratio importance reweighting only when overlap and weight diagnostics are adequate, or an exact-correction sampler. Re-evaluating draws alone does not change their distribution."
          }
        ],
        [
          "p",
          {
            "zh": "**矩覆盖检查。** 在代理最优参数向量 $\\tilde{\\theta}$ 处，用**精确模型**算出模型隐含矩 $f(\\tilde{\\theta})$，并与观测矩 $\\hat{m}$ 比较。距离 $\\| f(\\tilde{\\theta}) - \\hat{m} \\|$ 应当与**从 $\\tilde{\\theta}$ 出发启动精确模型优化器**所达到的距离**相当**。",
            "en": "**Moment coverage check.** At the surrogate-optimal parameter vector $\\tilde{\\theta}$, compute the model-implied moments $f(\\tilde{\\theta})$ using the **exact model** and compare them to the observed moments $\\hat{m}$. The distance $\\| f(\\tilde{\\theta}) - \\hat{m} \\|$ should be **comparable** to the distance achieved by **starting the exact model optimizer from $\\tilde{\\theta}$**."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**若这个距离大得多**，说明代理把优化器带到了一个**在代理下虚假地好、在真实模型下并不好**的参数向量处。这直接表明**代理在 $\\tilde{\\theta}$ 附近的函数地形（landscape）是不准确的**——注意这是关于**局部形状**的失败，可能并不伴随全局 RMSE 的显著恶化。",
            "en": "**If that distance is much larger**, the surrogate has led the optimizer to a parameter vector that is **spuriously good under the surrogate but not under the true model**. This directly indicates that the surrogate's **landscape near $\\tilde{\\theta}$ is inaccurate** — a failure of **local shape** that may well coexist with an unremarkable global RMSE."
          }
        ],
        [
          "p",
          {
            "zh": "**梯度精度。** 对使用代理的**基于梯度的估计**，雅可比 $\\frac{\\partial g_\\phi}{\\partial\\theta}$ **也必须准确**。验证方式是在**后验区域**内随机选取测试点，把代理雅可比与精确模型的**有限差分雅可比**作比较，得到梯度 RRMSE（$\\|\\cdot\\|_F$ 为 Frobenius 范数）。",
            "en": "**Gradient accuracy.** For **gradient-based estimation** using the surrogate, the Jacobian $\\frac{\\partial g_\\phi}{\\partial\\theta}$ **must also be accurate**. Validate gradient accuracy by comparing the surrogate Jacobian to the **finite-difference Jacobian** of the exact model at a random selection of test points in the **posterior region**, giving the gradient RRMSE (with $\\|\\cdot\\|_F$ the Frobenius norm)."
          }
        ],
        [
          "eq",
          "\\text{gradient RRMSE} = \\frac{ \\| \\frac{\\partial g_\\phi(\\theta_j)}{\\partial\\theta} - \\frac{\\partial f(\\theta_j)}{\\partial\\theta} \\|_F }{ \\| \\frac{\\partial f(\\theta_j)}{\\partial\\theta} \\|_F }",
          "梯度 RRMSE：代理雅可比与精确模型有限差分雅可比之差的 Frobenius 范数，按真实雅可比范数归一",
          "Gradient RRMSE: the Frobenius norm of the surrogate-minus-exact Jacobian, normalized by the true Jacobian norm"
        ],
        [
          "co",
          "warn",
          {
            "zh": "值误差与导数误差不同。应在相关尺度方向比较精确及代理梯度，并在候选附近检查精确准则；不存在普遍10% 梯度阈值区分有效与无效估计。内部求解容差及弱曲率会改变敏感性。",
            "en": "Value and derivative errors are distinct. Compare exact and surrogate gradients over relevant scaled directions and check the exact criterion near candidates; no universal10% gradient-error threshold separates valid and invalid estimates. Inner-solve tolerance and weak curvature can change sensitivity."
          }
        ],
        [
          "p",
          {
            "zh": "**在模拟数据上复现。** 最严格的验证是一项 **Monte Carlo 练习**：在已知真参数向量 $\\theta_0$ 处从模型生成人工数据，用代理做估计，然后检查基于代理的估计是否能在**抽样不确定性之内**还原 $\\theta_0$。如果代理引入了系统性偏差，它会在许多次 Monte Carlo 抽样中表现为 $\\tilde{\\theta}$ 与 $\\theta_0$ 之间**持续存在的差异**。这项练习同时提供了基于代理与基于精确模型两种估计的**直接比较**，用**对推断真正重要的单位**度量了近似的代价。",
            "en": "**Replication on simulated data.** The most stringent validation is a **Monte Carlo exercise**: generate artificial data from the model at a known true parameter vector $\\theta_0$, estimate using the surrogate, and check that the surrogate-based estimate recovers $\\theta_0$ **within sampling uncertainty**. If the surrogate introduces systematic bias, it will show up as a **persistent discrepancy** between $\\tilde{\\theta}$ and $\\theta_0$ across many Monte Carlo draws. This exercise also provides a **direct comparison** between surrogate-based and exact-model-based estimates, quantifying the cost of approximation **in the units that matter for inference**."
          }
        ],
        [
          "q",
          {
            "zh": "后验一致性比值为 0.03，但梯度 RRMSE 为 18%。应当怎么处理？",
            "en": "The posterior check ratio is 0.03, but the gradient RRMSE is 18%. What should be done?"
          },
          [
            [
              "不用管：后验一致性比值远小于 1，说明代理没问题",
              "Ignore it: the posterior check ratio is well below 1, so the surrogate is fine",
              false,
              "这混淆了两层验证。比值 0.03 说的是**函数值**在后验均值处很准；它**不能**推出雅可比准确，而源文把梯度精度列为**独立要求**。",
              "This conflates two layers of validation. A ratio of 0.03 says the **values** at the posterior mean are accurate; it does **not** imply an accurate Jacobian, which the source lists as a **separate requirement**."
            ],
            [
              "两个比率度量不同的局部诊断，都不认证推断。应检查尺度、精确有限差分稳定性、弱曲率方向与优化位置偏移，补充相关精确模型设计点、重新拟合并重复独立梯度及值检查。报告准则与后验变化，不能把10% 当普遍阈值。",
              "The two ratios measure different local diagnostics and neither certifies inference. Inspect scaling, exact finite-difference stability, weak-curvature directions and optimizer displacement; add relevant exact-model design points, refit and repeat independent gradient/value checks. Report the resulting criterion and posterior differences without using10% as a universal threshold.",
              true,
              "两个比率度量不同的局部诊断，都不认证推断。应检查尺度、精确有限差分稳定性、弱曲率方向与优化位置偏移，补充相关精确模型设计点、重新拟合并重复独立梯度及值检查。报告准则与后验变化，不能把10% 当普遍阈值。",
              "The two ratios measure different local diagnostics and neither certifies inference. Inspect scaling, exact finite-difference stability, weak-curvature directions and optimizer displacement; add relevant exact-model design points, refit and repeat independent gradient/value checks. Report the resulting criterion and posterior differences without using10% as a universal threshold."
            ],
            [
              "把权重矩阵改为单位矩阵，以降低梯度误差",
              "Set the weight matrix to the identity to reduce gradient error",
              false,
              "权重矩阵的选择与代理雅可比是否准确无关；改 $W$ 不会改变 $\\frac{\\partial g_\\phi}{\\partial\\theta}$ 与 $\\frac{\\partial f}{\\partial\\theta}$ 的差距。",
              "The choice of weight matrix has nothing to do with whether the surrogate Jacobian is accurate; changing $W$ does not narrow the gap between $\\frac{\\partial g_\\phi}{\\partial\\theta}$ and $\\frac{\\partial f}{\\partial\\theta}$."
            ],
            [
              "改为直接对准则 $\\tilde Q(\\theta)$ 做无梯度优化，从此不需要梯度",
              "Switch to gradient-free optimization of $\\tilde Q(\\theta)$ so no gradients are needed",
              false,
              "放弃梯度只是回避问题：无梯度优化在 20 参数模型上仍需**数百到数千次求解**（第 1 节），而且代理函数地形在 $\\tilde\\theta$ 附近的错误（矩覆盖检查关心的那种）并不会因此消失。",
              "Abandoning gradients merely dodges the problem: gradient-free optimization still needs **hundreds to thousands of solves** on a 20-parameter model (Section 1), and errors in the surrogate's landscape near $\\tilde\\theta$ (what the moment coverage check targets) do not disappear."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "习题与文献注记",
        "en": "Exercises and bibliographic notes"
      },
      "bl": [
        [
          "p",
          {
            "en": "Exercises 26.1–26.8 connect surrogate construction with approximation bounds, weak identification, sufficient summaries and end-to-end cost. Worked solutions accompany each exercise.",
            "zh": "习题 26.1–26.8 讨论代理构建、近似界、弱识别、充分摘要及端到端成本，每题均附参考解题过程。"
          }
        ],
        [
          "p",
          {
            "en": "**Exercise 23.1: Neural network surrogate for the Rust model.** Use the bus-engine replacement model from Chapter 11 as the exact model, with $\\theta=(RC,\\theta_{11})$. The three moments are expected mileage at replacement, replacement frequency, and average mileage between replacements, in that order. Write $f(\\theta)=(f_1,f_2,f_3)$ for this ordered moment vector.",
            "zh": "**习题26.1：Rust模型的神经网络代理。** 以第 11 章的公交发动机更换模型为精确模型，参数为 $\\theta=(RC,\\theta_{11})$。三个矩依次为更换时的期望里程、更换频率，以及两次更换之间的平均里程。 将这一按序排列的矩向量记为 $f(\\theta)=(f_1,f_2,f_3)$。"
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（交叉引用）。** 习题 26.1 原说公交–发动机更换模型来自“可微结构估计”一章（第 22 章）；该模型实际是第 11 章的 Rust 公交引擎模型。",
            "en": "**Erratum (cross-reference).** Exercise 23.1 originally said the bus-engine replacement model comes from the differentiable-structural-estimation chapter (Chapter 22); the model is actually the Rust bus-engine model of Chapter 11."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "(a) 在 $RC \\in [4, 20]$ 与 $\\theta_{11} \\in [0.02, 0.20]$ 上生成 $N = 500$ 个点的**拉丁超立方**训练集。在每个设计点上**精确求解**模型。训练一个**两个隐层（128 单元、ReLU 激活）**的网络，从两个参数预测三个矩。",
              "en": "(a) Generate a Latin hypercube training set of $N = 500$ points over $RC \\in [4, 20]$ and $\\theta_{11} \\in [0.02, 0.20]$. Solve the model **exactly** at each design point. Train a **two-hidden-layer network (128 units, ReLU activations)** to predict the three moments from the two parameters."
            },
            {
              "zh": "在未经使用的留出集上评估误差，并与抽样协方差及参数敏感性比较，不套用通用百分比阈值。",
              "en": "Evaluate errors on an untouched held-out set; compare them with sampling covariance and parameter sensitivity instead of applying a universal percentage threshold."
            },
            {
              "zh": "(c) 用训练好的代理最小化 SMM 准则 $Q(\\theta) = (\\hat{m} - g_\\phi(\\theta))' W (\\hat{m} - g_\\phi(\\theta))$，其中 $\\hat{m}$ 取为精确模型在 $\\theta^* = (11.7, 0.094)$ 处的矩。比较 $\\tilde{\\theta}$ 与 $\\theta^*$。",
              "en": "(c) Using the trained surrogate, minimize the SMM criterion $Q(\\theta) = (\\hat{m} - g_\\phi(\\theta))' W (\\hat{m} - g_\\phi(\\theta))$ with $\\hat{m}$ set to the exact model moments at $\\theta^* = (11.7, 0.094)$. Compare $\\tilde{\\theta}$ to $\\theta^*$."
            },
            {
              "zh": "在代理极值点附近及敏感方向计算精确模型，检查优化及后验推断的影响，不能只看单点相对误差。",
              "en": "Evaluate the exact model near the surrogate optimum and in sensitive directions; test the consequences for optimization and posterior inference, beyond a one-point relative error."
            }
          ]
        ],
        [
          "q",
          {
            "zh": "**26.1 解题**：在 (b) 中，判定代理\"精确到足以用于推断\"的正确做法是什么？",
            "en": "**Exercise 23.1 solution:** in part (b), what is the correct way to decide whether the surrogate is \"accurate enough for inference\"?"
          },
          [
            [
              "用训练集上的样本内 MSE 判断，因为它能反映网络对 $f$ 的拟合程度",
              "Use the in-sample MSE on the training set, since it reflects how well the network fits $f$",
              false,
              "**错。** 训练误差会随网络容量与 $N$ 自动下降，容量足够时可以逼近零，因而不能作为精度判据。完整解法是：(a) 在 $RC \\in [4,20]$、$\\theta_{11} \\in [0.02,0.20]$ 上做 $N=500$ 的 LHS，逐点精确求解得到 $\\{(\\theta_i, f(\\theta_i))\\}$，用两个隐层、每层 **128** 个 ReLU 单元的网络拟合 $\\theta \\mapsto f$；(b) 从**同一设计**抽 **100** 个留出点，计算 $\\text{RRMSE}=\\sqrt{\\text{MSE}_{\\text{test}}/\\text{Var}(f)}$。判据是 **RRMSE $<1\\%$**：低于 1% 说明代理捕捉了矩函数中 99% 以上的变异，通常足以支持可靠推断；高于 5% 则要加训练点或换架构。",
              "**Wrong.** Training error falls automatically with capacity and with $N$, and can be driven to near zero, so it cannot serve as the accuracy criterion. The full solution: (a) build a Latin hypercube of $N=500$ points over $RC \\in [4,20]$, $\\theta_{11} \\in [0.02,0.20]$, solve exactly at each point to get $\\{(\\theta_i, f(\\theta_i))\\}$, and fit $\\theta \\mapsto f$ with a network having two hidden layers of **128** ReLU units each; (b) draw **100** held-out points from the **same design** and compute $\\text{RRMSE}=\\sqrt{\\text{MSE}_{\\text{test}}/\\text{Var}(f)}$. The criterion is **RRMSE $<1\\%$**: below 1% the surrogate captures more than 99% of the variation in the moment function and is generally sufficient for reliable inference, while above 5% calls for more training points or a different architecture."
            ],
            [
              "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
              "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate.",
              true,
              "没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。",
              "No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate."
            ],
            [
              "只看 (c) 中 $\\tilde{\\theta}$ 与 $\\theta^*$ 是否接近，因为估计结果才是最终目的",
              "Just check whether $\\tilde{\\theta}$ is close to $\\theta^*$ in part (c), since the estimate is the final goal",
              false,
              "**错。** 在 (c) 中 $\\hat m$ 取的是 $\\theta^*$ 处的精确矩，所以 $\\tilde\\theta \\approx \\theta^*$ 在很大程度上是**构造出来的**，不能作为代理精度的独立证据。(b) 的留出 RRMSE 才是精度判据，(d) 的 $\\tilde\\theta$ 处精确模型求值才是**验证**步骤（矩覆盖检查：$\\|f(\\tilde\\theta)-\\hat m\\|$ 应与从 $\\tilde\\theta$ 出发的精确优化器所达到的距离相当）。",
              "**Wrong.** In (c) $\\hat m$ is set to the exact moments at $\\theta^*$, so $\\tilde\\theta \\approx \\theta^*$ is largely **built in** and cannot serve as independent evidence about surrogate accuracy. Part (b)'s held-out RRMSE is the accuracy criterion, and part (d)'s exact-model evaluation at $\\tilde\\theta$ is the **validation** step (the moment coverage check: $\\|f(\\tilde\\theta)-\\hat m\\|$ should be comparable to what an exact optimizer started from $\\tilde\\theta$ achieves)."
            ],
            [
              "用 5% 作为阈值，因为 5% 是标准判据",
              "Use 5% as the threshold, since 5% is the standard criterion",
              false,
              "**错。** 5% 是\"明显不足、必须动手\"的阈值，不是\"足够\"的判据。源文的两档是：**低于 1%** 通常足够支持可靠推断；**高于 5%** 需要更多训练点、更大的网络或再加一轮主动学习。把 5% 当达标线会系统性高估代理质量。",
              "**Wrong.** 5% is the \"clearly inadequate, act now\" threshold, not the \"sufficient\" criterion. The source's two tiers are: **below 1%** is typically sufficient for reliable inference, and **above 5%** warrants more training points, a larger network, or another active-learning round. Using 5% as the pass mark systematically overstates surrogate quality."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**习题 26.2：两参数 DSGE 的主动学习。** 考虑一个两方程的新凯恩斯模型（产出缺口方程、Phillips 曲线），参数为 $(\\kappa, \\phi_\\pi)$（Phillips 曲线斜率与货币政策对通胀的反应）。目标是模型隐含的产出与通胀的**二阶矩**。",
            "en": "**Exercise 23.2: Active learning for a two-parameter DSGE.** Consider a two-equation New Keynesian model (output gap equation, Phillips curve) with parameters $(\\kappa, \\phi_\\pi)$ (slope of the Phillips curve and monetary policy response to inflation). The model-implied **second moments** of output and inflation are the targets."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "(a) 在 $\\kappa \\in [0.05, 0.5]$、$\\phi_\\pi \\in [1.1, 3.0]$ 上从拉丁超立方抽取 $N_0 = 50$ 个初始训练点，在这个初始集上训练代理。",
              "en": "(a) Draw $N_0 = 50$ initial training points from a Latin hypercube over $\\kappa \\in [0.05, 0.5]$ and $\\phi_\\pi \\in [1.1, 3.0]$. Train a surrogate on this initial set."
            },
            {
              "zh": "(b) 用方差为 $\\sigma^2 = 0.01$ 的高斯似然跑 **5000 次**代理 MCMC 抽样，$\\hat{m}$ 取为精确模型在 $(\\kappa^*, \\phi_\\pi^*) = (0.15, 1.5)$ 处的矩。识别**后验密度最高的 100 个抽样**作为新的候选训练点。",
              "en": "(b) Run **5000** draws of surrogate MCMC using a Gaussian likelihood with $\\hat{m}$ set to the exact model moments at $(\\kappa^*, \\phi_\\pi^*) = (0.15, 1.5)$ and $\\sigma^2 = 0.01$. Identify the **100 draws with highest posterior density** as new candidate training points."
            },
            {
              "zh": "(c) 在这 **100** 个候选点上求值精确模型并加入训练集。重新训练代理并重跑 MCMC。比较主动学习**之前与之后**的代理后验。",
              "en": "(c) Evaluate the exact model at the **100** candidate points and add them to the training set. Retrain the surrogate and repeat the MCMC. Compare the surrogate posterior **before and after** the active learning round."
            },
            {
              "zh": "(d) 评估收敛：$\\kappa$ 的 **90% 可信区间**在第 1 轮与第 2 轮之间是否**实质变化**？主动学习后的代理后验与**精确模型后验**相比如何？",
              "en": "(d) Assess convergence: does the **90% credible interval** for $\\kappa$ change **materially** between round 1 and round 2? How does the active-learning surrogate posterior compare to the **exact-model posterior**?"
            }
          ]
        ],
        [
          "q",
          {
            "zh": "**26.2 解题**：(d) 中判断主动学习循环已收敛的**正确诊断**是什么？",
            "en": "**Exercise 23.2 solution:** in part (d), what is the **correct diagnostic** for concluding that the active-learning loop has converged?"
          },
          [
            [
              "训练损失不再下降",
              "The training loss stops falling",
              false,
              "**错。** 训练损失下降只说明网络对**当前训练集**拟合得更好了；循环的停止准则是关于**后验**的。完整解法：(a) 在 $\\kappa\\in[0.05,0.5]$、$\\phi_\\pi\\in[1.1,3.0]$ 上 LHS 抽 $N_0=50$ 点，逐点精确求解得二阶矩，拟合 $g_\\phi^{(0)}$（初始集大小的保守参照是 $N_0=5d$ 到 $10d$，此处 $d=2$，$50$ 已远超，安全）。(b) 用高斯似然（$\\sigma^2=0.01$，$\\hat m$ 取 $(\\kappa^*,\\phi_\\pi^*)=(0.15,1.5)$ 处的精确矩）跑 **5000** 次代理 MCMC，取后验密度最高的 **100** 个抽样作候选点。(c) 在这 **100** 点上求值精确模型、并入训练集 $\\mathcal{T}_1=\\mathcal{T}_0\\cup\\{(\\theta_j^*,f(\\theta_j^*))\\}$，用相同架构与优化器、从 $\\phi^{(0)}$ 热启动重新训练，再跑 MCMC。(d) 收敛判据有两条：其一，**第 5、第 50、第 95 百分位**的边缘后验在相邻轮次之间移动小于给定容差；其二，在**高密度区**（第 1 轮 MCMC 的随机子样本上求值精确模型）的相对 RMSE 低于目标阈值。",
              "**Wrong.** A falling training loss only says the network fits the **current training set** better; the loop's stopping criterion is about the **posterior**. Full solution: (a) draw $N_0=50$ LHS points over $\\kappa\\in[0.05,0.5]$, $\\phi_\\pi\\in[1.1,3.0]$, solve exactly for the second moments at each, and fit $g_\\phi^{(0)}$ (the conservative reference for the initial set is $N_0=5d$ to $10d$; here $d=2$, so $50$ is comfortably above it). (b) Run **5000** surrogate MCMC draws with a Gaussian likelihood ($\\sigma^2=0.01$, $\\hat m$ the exact moments at $(\\kappa^*,\\phi_\\pi^*)=(0.15,1.5)$) and take the **100** draws with highest posterior density as candidates. (c) Evaluate the exact model at those **100** points, merge them into the training set $\\mathcal{T}_1=\\mathcal{T}_0\\cup\\{(\\theta_j^*,f(\\theta_j^*))\\}$, retrain with the same architecture and optimizer warm-started from $\\phi^{(0)}$, and rerun MCMC. (d) There are two convergence diagnostics: the **5th, 50th, and 95th percentiles** of the marginal posteriors shifting by less than a specified tolerance between rounds, and the relative RMSE in the **high-density region** (exact model evaluated at a random subsample of round-1 MCMC draws) falling below the target threshold."
            ],
            [
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness.",
              true,
              "集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
              "Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
            ],
            [
              "候选点数达到 100 就说明收敛",
              "Reaching 100 candidate points means it has converged",
              false,
              "**错。** $100$ 是 (b) 中每轮**新增**的候选点数（源文设定），与收敛与否无关；循环要在\"给定预算内交替加点与重训、直到后验稳定\"的意义下运行。",
              "**Wrong.** $100$ is simply the number of **new candidate points per round** specified in (b); it says nothing about convergence. The loop must alternate adding points and refitting **within a budget** until the posterior stabilizes."
            ],
            [
              "90% 可信区间变窄就说明收敛",
              "A narrower 90% credible interval means it has converged",
              false,
              "**错。** 源文的问题是区间是否\"**实质变化**\"，而不是变宽还是变窄；主动学习通常会让区间**收窄**（代理更准、后验更集中），但这本身不是停止准则。停止准则看的是相邻轮次的**分位数移动**与**高密度区精度**。",
              "**Wrong.** The source asks whether the interval changes **materially**, not whether it narrows or widens; active learning will typically **narrow** it (a better surrogate sharpens the posterior), but that is not itself the stopping rule. The stopping rule looks at the **quantile shift** across rounds and the **accuracy in the high-density region**."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**习题 26.3：比较 ABC 与代理 MCMC 的后验。** 在 $\\theta^* = (11.7, 0.094)$ 处从 Rust 模型生成人工数据，用两种方法估计后验。",
            "en": "**Exercise 23.3: Comparing ABC and surrogate MCMC posteriors.** Generate artificial data from the Rust model at $\\theta^* = (11.7, 0.094)$. Estimate the posterior using two methods."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "(a) ABC，容差 $\\varepsilon$ 取为使 **1% 的提议被接受**。以习题 26.1 的三个矩作为摘要统计量。从先验抽取 **50,000 个**提议。",
              "en": "(a) ABC with tolerance $\\varepsilon$ chosen so that **1% of proposals are accepted**. Use the three moments from Exercise 23.1 as summary statistics. Draw **50,000** proposals from the prior."
            },
            {
              "zh": "(b) 用习题 26.1 的神经网络作为代理似然做代理 MCMC，在**高斯似然**下跑 **10,000 次**抽样。",
              "en": "(b) Surrogate MCMC using the neural network from Exercise 23.1 as the surrogate likelihood. Run **10,000** draws with a **Gaussian likelihood**."
            },
            {
              "zh": "(c) 把两种方法给出的 $RC$ 与 $\\theta_{11}$ 边缘后验画在同一张图上。报告后验均值与 **90% 可信区间**。哪种方法的可信区间更窄，为什么？",
              "en": "(c) Plot the marginal posteriors for $RC$ and $\\theta_{11}$ from both methods on the same axes. Report the posterior mean and **90% credible intervals**. Which method produces narrower credible intervals, and why?"
            },
            {
              "zh": "(d) 考察 ABC 后验对摘要统计量选择的敏感度：把三矩向量换成**只有更换频率**。后验如何变化？这揭示了单矩摘要统计量的什么性质（充分性）？",
              "en": "(d) Evaluate the ABC posterior sensitivity to the choice of summary statistics: replace the three-moment vector with **only the replacement frequency**. How does the posterior change, and what does this reveal about the sufficiency of the one-moment summary?"
            }
          ]
        ],
        [
          "q",
          {
            "zh": "**26.3 解题**：(c) 中哪种方法的可信区间更窄，为什么？",
            "en": "**Exercise 23.3 solution:** in part (c), which method produces narrower credible intervals, and why?"
          },
          [
            [
              "ABC 更窄，因为它在摘要统计量上做硬阈值筛选",
              "ABC is narrower, because it hard-thresholds on the summary statistics",
              false,
              "**错。** 硬阈值筛选会**丢弃大量信息**：被拒绝的模拟完全不被使用，而且接受率随摘要统计量维数增长而**指数下降**（这里只接受 1%）。在三维摘要统计量下，ABC 后验通常**更宽、更粗糙**，且对 $\\varepsilon$ 敏感。",
              "**Wrong.** Hard thresholding **discards information**: rejected simulations are unused entirely, and the acceptance rate **falls exponentially** with the dimension of the summary vector (here only 1% is accepted). With a three-dimensional summary, the ABC posterior is typically **wider and coarser**, and sensitive to $\\varepsilon$."
            ],
            [
              "ABC 与代理 MCMC 的可信区间没有普遍排序。须比较实际目标、摘要、ABC 容差、近似误差及 Monte Carlo 诊断；更窄区间可能表示遗漏不确定性，而不是推断更好。",
              "There is no universal credible-interval ordering between ABC and surrogate MCMC. Compare the actual targets, summaries, ABC tolerance, approximation error and Monte Carlo diagnostics; narrower intervals can indicate lost uncertainty rather than better inference.",
              true,
              "ABC 与代理 MCMC 的可信区间没有普遍排序。须比较实际目标、摘要、ABC 容差、近似误差及 Monte Carlo 诊断；更窄区间可能表示遗漏不确定性，而不是推断更好。",
              "There is no universal credible-interval ordering between ABC and surrogate MCMC. Compare the actual targets, summaries, ABC tolerance, approximation error and Monte Carlo diagnostics; narrower intervals can indicate lost uncertainty rather than better inference."
            ],
            [
              "两者必然一样宽，因为用的是同一批数据",
              "Both must be equally wide, since they use the same data",
              false,
              "**错。** 后验宽度取决于**用了多少信息**以及似然近似的精度；ABC 的接受/拒绝把 99% 的模拟丢掉了，代理似然则从全部模拟中学习，两者不会相同。",
              "**Wrong.** Posterior width depends on **how much information is used** and on the accuracy of the likelihood approximation; ABC's accept/reject step throws away 99% of simulations while the surrogate likelihood learns from all of them, so the two need not coincide."
            ],
            [
              "ABC 更窄，因为容差 $\\varepsilon \\to 0$ 时它会收敛到真实后验",
              "ABC is narrower, because as $\\varepsilon \\to 0$ it converges to the true posterior",
              false,
              "**半对但结论错。** $\\varepsilon \\to 0$ 且 $S$ **充分**时 ABC 确实收敛到真实后验——这是源文陈述的性质；但（i）本题的 $\\varepsilon$ 由 1% 接受率**固定**，并非 $\\to 0$；（ii）收敛到真实后验**并不意味着**区间比代理后验更窄，代理后验可能因代理误差而**过窄**或**过宽**。",
              "**Half right, wrong conclusion.** As $\\varepsilon \\to 0$ with **sufficient** $S$, ABC does converge to the true posterior — a property the source states; but (i) here $\\varepsilon$ is **fixed** by the 1% acceptance rate, not driven to zero, and (ii) converging to the true posterior does **not** imply a narrower interval than the surrogate posterior, which may be too narrow or too wide because of surrogate error."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**习题 26.4：储蓄模型的值函数神经网络。** 考虑一个**局部均衡**储蓄问题：CRRA 效用 $u(c) =\\frac{c^{1-\\gamma}}{1-\\gamma}$，$\\gamma = 2$，贴现 $\\beta = 0.96$，对数正态收入冲击的持续性 $\\rho = 0.9$、标准差 $\\sigma_\\varepsilon = 0.2$。状态空间为 $(a, z) \\in [0, 50] \\times \\mathbb{R}$，离散化为 **50 个资产格点**与 **7 个收入状态**。",
            "en": "**Exercise 23.4: Neural network value function for a savings model.** Consider a **partial-equilibrium** savings problem with CRRA utility $u(c) =\\frac{c^{1-\\gamma}}{1-\\gamma}$, $\\gamma = 2$, discount $\\beta = 0.96$, and log-normal income shocks with persistence $\\rho = 0.9$ and standard deviation $\\sigma_\\varepsilon = 0.2$. The state space is $(a, z) \\in [0, 50] \\times \\mathbb{R}$, discretized to **50 asset grid points** and **7 income states**."
          }
        ],
        [
          "ol",
          [
            {
              "zh": "(a) 用标准**值函数迭代**在网格上求解模型。",
              "en": "(a) Solve the model by standard **value function iteration** on the grid."
            },
            {
              "zh": "(b) 用**Bellman 残差损失**，在一组 **5000 个随机抽取的状态点**上训练神经网络值函数 $V_\\psi(a, z)$。",
              "en": "(b) Train a neural network value function $V_\\psi(a, z)$ using the **Bellman residual loss** on a set of **5000 randomly sampled state points**."
            },
            {
              "zh": "(c) 在 **200 个样本外状态点**上把神经网络值函数与网格解比较。神经近似的 RRMSE 是多少？",
              "en": "(c) Compare the neural network value function to the grid solution at **200 out-of-sample state points**. What is the RRMSE of the neural approximation?"
            },
            {
              "zh": "(d) 对 **200 个资产格点**版本的模型再训练一次神经网络值函数，比较训练时间与精度与 50 点网格的结果。神经网络的精度如何随参考解的**网格密度**变化？",
              "en": "(d) Train the neural network value function for a version of the model with a **200-asset-point grid** and compare training time and accuracy to the **50-point** grid. How does the neural network's accuracy scale with the **grid density** of the reference solution?"
            }
          ]
        ],
        [
          "q",
          {
            "zh": "**26.4 解题**：(d) 中比较 50 点与 200 点网格时，**该怎样解读**神经网络精度随参考网格密度的变化？",
            "en": "**Exercise 23.4 solution:** in part (d), when comparing the 50-point and 200-point grids, **how should** the change in neural accuracy with reference-grid density be interpreted?"
          },
          [
            [
              "神经网络精度与参考网格密度无关，因为它直接在连续状态空间上参数化",
              "Neural accuracy is independent of reference-grid density, since it parameterizes the continuous state space directly",
              false,
              "**太绝对。** 网络确实在**连续**状态上参数化（这正是它绕开 $n^d$ 网格的原因），但 (c)(d) 度量的 RRMSE 是**相对参考解**算的，参考解本身随网格变密而变化，所以测得的 RRMSE 不会与网格密度无关。",
              "**Too absolute.** The network does parameterize the **continuous** state (which is exactly how it avoids the $n^d$ grid), but the RRMSE measured in (c)–(d) is computed **against the reference solution**, and that reference itself changes as the grid is refined, so the measured RRMSE is not independent of grid density."
            ],
            [
              "RRMSE 是**相对参考解**度量的：参考解本身随网格加密而改变，因此 (d) 的变化同时包含\"神经网络逼近真实值函数的能力\"与\"参考解本身的网格离散误差\"两部分；正确解读需要把这两者分开（并与 (a) 的 VFI 解对照）",
              "The RRMSE is measured **against the reference solution**, which itself changes as the grid is refined, so the change in (d) mixes \"how well the network approximates the true value function\" with \"the grid discretization error of the reference\"; a correct reading separates the two (and cross-checks against the VFI solution from (a))",
              true,
              "**对。** 完整解法：(a) 在 $50$ 个资产格点 $\\times$ $7$ 个收入状态上做值函数迭代，$u(c)=\\frac{c^{1-\\gamma}}{1-\\gamma}$、$\\gamma=2$、$\\beta=0.96$、$\\rho=0.9$、$\\sigma_\\varepsilon=0.2$，$a\\in[0,50]$，得到网格解 $V^{\\text{grid}}$。(b) 用 **Bellman 残差损失** $\\mathcal{L}(\\psi)=\\mathbb{E}_s\\|V_\\psi(s)-\\max_a\\{u(s,a)+\\beta\\mathbb{E}[V_\\psi(s')\\mid s,a]\\}\\|^2$ 在 **5000** 个随机状态点上训练 $V_\\psi(a,z)$；训练在\"用当前网络求 Bellman 右端\"与\"更新 $\\psi$ 降残差\"之间交替，即**拟合值迭代**的精神。(c) 在 **200** 个**样本外**状态点上把 $V_\\psi$ 与 $V^{\\text{grid}}$ 比较，按 $\\text{RRMSE}=\\sqrt{\\frac{\\sum_j(V_\\psi(s_j)-V^{\\text{grid}}(s_j))^2}{\\sum_j(V^{\\text{grid}}(s_j)-\\bar V)^2}}$ 报告。(d) 用 **200** 个资产格点重做 (a) 得到新的参考解，再重训网络，比较**训练时间**与**精度**：网格加密会拉长 VFI 的训练时间（格点数从 $50\\times7$ 增到 $200\\times7$），而神经网络的前向求值成本与状态维数无关——这正是源文强调的优势（策略网络在**任意状态**上以**微秒**级求值、可用 GPU 批训练、不需要存储总量状态的网格；对以财富、生产率和总量资本为状态的模型，求解时间从**小时**降到**分钟**）。解读 RRMSE 变化时必须注意它是**相对参考解**的度量：参考解的离散误差随网格加密缩小，因此 200 点下测得的 RRMSE 可能**上升**，那不是网络变差了，而是标尺变严了。",
              "**Correct.** Full solution: (a) run value function iteration on $50$ asset grid points $\\times$ $7$ income states with $u(c)=\\frac{c^{1-\\gamma}}{1-\\gamma}$, $\\gamma=2$, $\\beta=0.96$, $\\rho=0.9$, $\\sigma_\\varepsilon=0.2$, $a\\in[0,50]$, obtaining the grid solution $V^{\\text{grid}}$. (b) Train $V_\\psi(a,z)$ with the **Bellman residual loss** $\\mathcal{L}(\\psi)=\\mathbb{E}_s\\|V_\\psi(s)-\\max_a\\{u(s,a)+\\beta\\mathbb{E}[V_\\psi(s')\\mid s,a]\\}\\|^2$ on **5000** randomly sampled state points; training alternates between evaluating the Bellman right-hand side with the current network and updating $\\psi$ to cut the residual — the spirit of **fitted value iteration**. (c) At **200 out-of-sample** state points compare $V_\\psi$ with $V^{\\text{grid}}$ and report $\\text{RRMSE}=\\sqrt{\\frac{\\sum_j(V_\\psi(s_j)-V^{\\text{grid}}(s_j))^2}{\\sum_j(V^{\\text{grid}}(s_j)-\\bar V)^2}}$. (d) Redo (a) with a **200**-asset-point grid to get a new reference, retrain the network, and compare **training time** and **accuracy**: refining the grid lengthens VFI (the grid grows from $50\\times7$ to $200\\times7$), while the network's forward evaluation cost is independent of state dimension — exactly the advantage the source stresses (the policy network evaluates in **microseconds** on any state, can be trained on GPUs in batches, and needs no grid over the aggregate state; for a model with wealth, productivity, and aggregate capital as states, solution time drops from **hours** to **minutes**). When interpreting the RRMSE change, remember it is measured **against the reference**: the reference's discretization error shrinks as the grid is refined, so the RRMSE at 200 points may **rise** — not because the network got worse, but because the yardstick got stricter."
            ],
            [
              "神经网络精度会随网格加密而单调提升，因为参考解更准",
              "Neural accuracy improves monotonically with grid density, because the reference solution is more accurate",
              false,
              "**错。** 参考解更准会**收紧标尺**，从而**抬高**测得的 RRMSE；网络本身的泛化并不因此自动变好。把\"参考解更准\"与\"网络更准\"混为一谈是本题要避免的推理错误。",
              "**Wrong.** A more accurate reference **tightens the yardstick** and therefore **raises** the measured RRMSE; the network's own generalization does not improve automatically. Conflating \"a more accurate reference\" with \"a more accurate network\" is exactly the error this part is designed to expose."
            ],
            [
              "200 点网格上无法训练神经网络，因为网格太大",
              "A neural network cannot be trained on a 200-point grid because the grid is too large",
              false,
              "**错。** $200\\times7$ 的网格对现代计算完全可行；网络训练使用的是**随机抽取的状态点**（本题为 5000 个），与参考网格的点数没有绑定关系。",
              "**Wrong.** A $200\\times7$ grid is entirely feasible on modern hardware, and the network is trained on **randomly sampled state points** (5000 here), not tied to the number of reference-grid points."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**文献注记。** 神经后验估计（NPE）及其序列变体 SNPE 均由 Papamakarios & Murray (2016) 提出；Cranmer, Brehmer & Louppe (2020) 对科学模型的基于模拟的推断给出了全面**综述**。关于用于密度估计的标准化流的详细综述见 Papamakarios et al. (2021)。ABC 文献的综述见 Sisson, Fan & Beaumont (2018)。",
            "en": "**Bibliographic notes.** Neural posterior estimation (NPE) and its sequential variant SNPE are both due to Papamakarios & Murray (2016); Cranmer, Brehmer & Louppe (2020) provide a comprehensive **survey** of simulation-based inference for scientific models. A detailed review of normalizing flows for density estimation appears in Papamakarios et al. (2021). The ABC literature is reviewed in Sisson, Fan & Beaumont (2018)."
          }
        ],
        [
          "p",
          {
            "zh": "异质性主体模型的神经网络解由 Maliar, Maliar & Winant (2021) 发展，他们把深度学习用于求解那些用网格方法不可处理的、含总量冲击的模型。通用微分方程框架由 Rackauckas et al. (2020) 提出，作为把机理模型与学习组件结合起来的工具。关于把深度强化学习方法作为经济学的计算工具，同样可参见 Maliar, Maliar & Winant (2021)。",
            "en": "Neural network solutions for heterogeneous-agent models are developed by Maliar, Maliar & Winant (2021), who apply deep learning to solve models with aggregate shocks that are intractable with grid methods. The universal differential equation framework is introduced by Rackauckas et al. (2020) as a tool for combining mechanistic models with learned components. For an overview of deep reinforcement learning methods as computational tools for economics, see Maliar, Maliar & Winant (2021)."
          }
        ],
        [
          "p",
          {
            "zh": "Bai、Kolter 与 Koltun（2019）发展隐式神经均衡层，并非经济动态规划综述。经济代理应针对实际经济求解器及推断目标验证。",
            "en": "Bai, Kolter and Koltun (2019) develop implicit neural equilibrium layers. They do not survey economic dynamic programming. Validate an economic surrogate against the actual economic solver and its inference target."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**弱识别下的近似敏感性。** 若真实准则满足二次增长条件且一致准则误差不超过 $\\delta$，全局极小点位移界为 $\\sqrt{\\frac{2\\delta}{c}}$。矩的值误差本身通常只给出平方根量级的位移；线性局部界还需梯度误差控制与非奇异 Hessian。弱曲率会放大敏感性，但不能从小的值误差推出通用的统计偏差或后验保证，应检查实际模型中的方向、众数及尾部。",
            "en": "**Approximation sensitivity under weak identification.** Under quadratic criterion growth and uniform criterion error bounded by $\\delta$, the global minimizer displacement is bounded by $\\sqrt{\\frac{2\\delta}{c}}$. Moment-value error alone generally gives square-root displacement; a local linear bound also needs controlled gradient error and a nonsingular Hessian. Weak curvature can amplify sensitivity. Small value error does not supply a universal statistical-bias or posterior guarantee; inspect directions, modes and tails in the actual model."
          }
        ],
        [
          "q",
          {
            "zh": "**文献定位题**：哪一项陈述**与源文一致**？",
            "en": "**Bibliographic placement:** which statement **agrees with the source**?"
          },
          [
            [
              "SNPE 与 NPE 总是需要同样多的模拟才能达到相同的后验精度",
              "SNPE and NPE always need the same number of simulations to reach the same posterior accuracy",
              false,
              "**错。** 既不能保证总是相同，也不能保证普遍节省十倍。顺序提议可能把模拟集中于后验相关区域，也可能遗漏众数或降低效率。提议校正需要相应的支持与权重条件，密度估计仍须验证。应在相同后验校准精度下比较模拟数与总运行时间。",
              "**Wrong.** Neither universal equality nor a universal tenfold saving follows. Sequential proposals can focus simulations near relevant posterior regions, but may omit modes or lose efficiency. Proposal correction needs the stated support and weighting conditions, and density estimation still needs validation. Compare runtime/simulations at the same calibrated posterior accuracy."
            ],
            [
              "弱识别可放大近似敏感性；Bai、Kolter 与 Koltun（2019）发展隐式神经均衡层，并非经济动态规划综述。",
              "Weak identification can amplify approximation sensitivity; Bai, Kolter and Koltun (2019) develop implicit neural equilibrium layers rather than an economic dynamic-programming survey.",
              true,
              "若 $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ 且 $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$，全局极小点满足 $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。有界矩及一致值误差 $\\epsilon$ 通常给出 $O(\\sqrt\\epsilon)$，不是 $O(\\epsilon)$。局部线性位移界还需要受控梯度误差与非奇异 Hessian。被最小化的目标局部为凸。 所引 DEQ 论文研究隐式神经网络层，不能因此得到经济后验的近似保证。经济模型需要针对实际求解器、识别强度与抽样不确定性的独立验证。",
              "If $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ and $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$, global minimizers satisfy $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$. Bounded moments with uniform value error $\\epsilon$ generally yield $O(\\sqrt\\epsilon)$, not $O(\\epsilon)$. A local linear displacement bound needs controlled gradient error and a nonsingular Hessian. The minimized criterion is locally convex. The cited DEQ paper concerns implicit neural layers; this does not establish approximation guarantees for an economic posterior."
            ],
            [
              "UDE 框架要求把所有结构约束都写成软惩罚项",
              "The UDE framework requires all structural constraints to be written as soft penalties",
              false,
              "**错。** 源文说的是**相反**：UDE 把**已知的结构约束精确施加**，把经济结构**嵌入架构**，\"而不是把它留作一个软惩罚项\"。",
              "**Wrong.** The source says the **opposite**: UDEs impose **known structural constraints exactly**, embedding economic structure in the architecture \"rather than leaving it as a soft penalty\"."
            ],
            [
              "ABC 不需要事先指定摘要统计量，因为它隐式地学出最优摘要统计量",
              "ABC needs no summary statistics specified in advance because it learns the optimal ones implicitly",
              false,
              "**错，张冠李戴。** 需要事先指定摘要统计量的是 **ABC**（其第一条批评就是统计量不充分会导致后验有偏）；**隐式学出最优摘要统计量**的是 **NPE**，这也是 NPE 严格比 ABC 更有效率的理由之一。",
              "**Wrong — the attribution is reversed.** It is **ABC** that requires summary statistics to be specified (its first criticism is that insufficient statistics bias the posterior); it is **NPE** that **learns optimal summary statistics implicitly**, one stated reason NPE is strictly more efficient than ABC."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Exercise 23.5.** If $\\sup_\\theta|\\widetilde Q-Q|\\le\\delta$ and $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$, bound the error of a global surrogate minimizer. What can derivative control add?",
            "zh": "**习题 26.5。** 若准则一致误差至多 $\\delta$，且精确准则具有系数 $c$ 的二次增长，求代理全局极小点的参数误差界，并解释导数控制的作用。"
          },
          [
            [
              "$\\|\\widetilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。",
              "$\\|\\widetilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$.",
              true,
              "代理全局最优性与一致误差界给出 $Q(\\widetilde\\theta)\\le\\widetilde Q(\\widetilde\\theta)+\\delta\\le\\widetilde Q(\\theta^*)+\\delta\\le Q(\\theta^*)+2\\delta$。再结合二次增长即可得到参数界。若局部强凸且梯度误差受控，可以利用一阶条件得到与导数误差成正比的界；仅控制函数值误差只能保证这里的平方根速率。",
              "Global surrogate optimality implies $Q(\\widetilde\\theta)\\le\\widetilde Q(\\widetilde\\theta)+\\delta\\le\\widetilde Q(\\theta^*)+\\delta\\le Q(\\theta^*)+2\\delta$. Combine this inequality with quadratic growth. With local strong convexity and controlled gradient error, first-order conditions can instead give a bound linear in derivative error. The uniform value bound alone yields the square-root rate."
            ],
            [
              "参数误差至多 $\\delta$，与 $c$ 无关。",
              "Parameter error is at most $\\delta$, regardless of $c$.",
              false,
              "代理全局最优性与一致误差界给出 $Q(\\widetilde\\theta)\\le\\widetilde Q(\\widetilde\\theta)+\\delta\\le\\widetilde Q(\\theta^*)+\\delta\\le Q(\\theta^*)+2\\delta$。再结合二次增长即可得到参数界。若局部强凸且梯度误差受控，可以利用一阶条件得到与导数误差成正比的界；仅控制函数值误差只能保证这里的平方根速率。",
              "Global surrogate optimality implies $Q(\\widetilde\\theta)\\le\\widetilde Q(\\widetilde\\theta)+\\delta\\le\\widetilde Q(\\theta^*)+\\delta\\le Q(\\theta^*)+2\\delta$. Combine this inequality with quadratic growth. With local strong convexity and controlled gradient error, first-order conditions can instead give a bound linear in derivative error. The uniform value bound alone yields the square-root rate."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Exercise 23.6.** Let $f(\\theta)=(\\theta_1,10^{-3}\\theta_2)$, identity weights and zero target, with $g=f+(0,10^{-3})$. Find both minimizers and interpret the weak direction.",
            "zh": "**习题 26.6。** 令 $f(\\theta)=(\\theta_1,10^{-3}\\theta_2)$、权重为单位矩阵、观测矩为零，代理为 $g=f+(0,10^{-3})$。求两个极小点并解释弱方向。"
          },
          [
            [
              "精确极小点为 $(0,0)$，代理极小点为 $(0,-1)$。",
              "Exact minimizer $(0,0)$; surrogate minimizer $(0,-1)$.",
              true,
              "两个准则分别为 $\\theta_1^2+10^{-6}\\theta_2^2$ 和 $\\theta_1^2+10^{-6}(\\theta_2+1)^2$。矩误差的范数只有 $10^{-3}$，却使参数移动一单位。矩 Jacobian 的最小奇异值为 $10^{-3}$，所以弱方向的误差会被放大一千倍。评价代理时，应把预测误差与参数敏感性放在一起考察。",
              "The criteria are $\\theta_1^2+10^{-6}\\theta_2^2$ and $\\theta_1^2+10^{-6}(\\theta_2+1)^2$. Thus a moment error of norm $10^{-3}$ moves the parameter by one unit. The moment Jacobian has smallest singular value $10^{-3}$, so inversion amplifies error in its weak direction by a factor of 1000. Evaluate approximation error together with parameter sensitivity."
            ],
            [
              "预测误差很小，所以两个极小点都为零。",
              "Both minimizers equal zero because prediction error is small.",
              false,
              "两个准则分别为 $\\theta_1^2+10^{-6}\\theta_2^2$ 和 $\\theta_1^2+10^{-6}(\\theta_2+1)^2$。矩误差的范数只有 $10^{-3}$，却使参数移动一单位。矩 Jacobian 的最小奇异值为 $10^{-3}$，所以弱方向的误差会被放大一千倍。评价代理时，应把预测误差与参数敏感性放在一起考察。",
              "The criteria are $\\theta_1^2+10^{-6}\\theta_2^2$ and $\\theta_1^2+10^{-6}(\\theta_2+1)^2$. Thus a moment error of norm $10^{-3}$ moves the parameter by one unit. The moment Jacobian has smallest singular value $10^{-3}$, so inversion amplifies error in its weak direction by a factor of 1000. Evaluate approximation error together with parameter sensitivity."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Exercise 23.7.** For $N$ independent Bernoulli observations and a $\\operatorname{Beta}(a,b)$ prior, show sufficiency of the success count and derive the posterior. How does positive ABC tolerance change it?",
            "zh": "**习题 26.7。** 对 $N$ 个独立 Bernoulli 观测与 $\\operatorname{Beta}(a,b)$ 先验，证明成功次数充分并推导后验，解释正 ABC 容差的影响。"
          },
          [
            [
              "成功次数为 $S$ 时，后验为 $\\operatorname{Beta}(a+S,b+N-S)$。",
              "For count $S$, the posterior is $\\operatorname{Beta}(a+S,b+N-S)$.",
              true,
              "似然可分解为 $\\theta^S(1-\\theta)^{N-S}$，样本对参数的信息完全通过成功次数进入。乘以 Beta 先验即可得到所列后验。若 ABC 精确模拟并只接受与观测成功次数完全相同的样本，就能重现该后验。若正容差还接受不同次数，则会混合其他次数的似然贡献，通常改变后验。摘要充分性与容差近似是两个问题。",
              "The likelihood factors as $\\theta^S(1-\\theta)^{N-S}$, so the count contains all sample information about $\\theta$. Multiplication by the beta prior yields the displayed posterior. ABC accepting exactly the observed count reproduces this target under exact simulation. A tolerance that also admits unequal counts mixes their likelihood contributions and generally changes the posterior, even though the count itself is sufficient."
            ],
            [
              "只要摘要充分，任意 ABC 容差都给出精确后验。",
              "Any ABC tolerance gives the exact posterior whenever the summary is sufficient.",
              false,
              "似然可分解为 $\\theta^S(1-\\theta)^{N-S}$，样本对参数的信息完全通过成功次数进入。乘以 Beta 先验即可得到所列后验。若 ABC 精确模拟并只接受与观测成功次数完全相同的样本，就能重现该后验。若正容差还接受不同次数，则会混合其他次数的似然贡献，通常改变后验。摘要充分性与容差近似是两个问题。",
              "The likelihood factors as $\\theta^S(1-\\theta)^{N-S}$, so the count contains all sample information about $\\theta$. Multiplication by the beta prior yields the displayed posterior. ABC accepting exactly the observed count reproduces this target under exact simulation. A tolerance that also admits unequal counts mixes their likelihood contributions and generally changes the posterior, even though the count itself is sufficient."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "**Exercise 23.8.** An exact solve costs 2s; a surrogate evaluation costs 0.01s. Setup requires 500 solves, 1000s fitting and 100 validation solves. Find the smallest subsequent evaluation count that saves time at equal statistical accuracy.",
            "zh": "**习题 26.8。** 精确求解需 2 秒，代理求值需 0.01 秒；准备使用 500 次求解、1000 秒训练和 100 次验证求解。在统计精度相同时，最少多少次后续求值才省时？"
          },
          [
            [
              "1106 次后续求值。",
              "1106 subsequent evaluations.",
              true,
              "准备成本为 $500(2)+1000+100(2)=2200$ 秒。比较 $2200+0.01K$ 与 $2K$，严格省时要求 $K>\\frac{2200}{1.99}$，最小整数即 1106。比较后验抽样时还要记录有效样本量、混合、失败、编译及并行执行成本，并检查精确统计目标。只有统计精度可比时，端到端耗时才有明确含义。",
              "Setup costs $500(2)+1000+100(2)=2200$ seconds. Compare $2200+0.01K$ with $2K$; strict improvement requires $K>\\frac{2200}{1.99}$, so the smallest integer is 1106. A posterior-sampling comparison also measures effective sample size, mixing, failures, compilation and parallel execution, and checks the exact statistical target. Count end-to-end cost at matched accuracy."
            ],
            [
              "500 次，因为训练用了 500 个设计点。",
              "500 evaluations, because training uses 500 design points.",
              false,
              "准备成本为 $500(2)+1000+100(2)=2200$ 秒。比较 $2200+0.01K$ 与 $2K$，严格省时要求 $K>\\frac{2200}{1.99}$，最小整数即 1106。比较后验抽样时还要记录有效样本量、混合、失败、编译及并行执行成本，并检查精确统计目标。只有统计精度可比时，端到端耗时才有明确含义。",
              "Setup costs $500(2)+1000+100(2)=2200$ seconds. Compare $2200+0.01K$ with $2K$; strict improvement requires $K>\\frac{2200}{1.99}$, so the smallest integer is 1106. A posterior-sampling comparison also measures effective sample size, mixing, failures, compilation and parallel execution, and checks the exact statistical target. Count end-to-end cost at matched accuracy."
            ]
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
        "zh": "若 $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ 且 $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$，全局极小点满足 $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$。有界矩及一致值误差 $\\epsilon$ 通常给出 $O(\\sqrt\\epsilon)$，不是 $O(\\epsilon)$。局部线性位移界还需要受控梯度误差与非奇异 Hessian。被最小化的目标局部为凸。 没有通用的1%、5%或0.1%相对 RMSE 阈值能认证推断。在指定设计分布下验证，模型选择后保留未经使用的最终测试集，按抽样协方差加权的矩或对数似然单位比较误差，检查导数及敏感方向，并在极值点附近、可能的众数及尾部计算精确模型。单点或后验均值比较是诊断，不是认证。 集中于后验的采集可节省求解，但跨轮稳定只认证代理输出稳定。还须结合独立探索与精确模型检查，寻找遗漏众数及尾部问题。正式抽样时冻结最终代理，或使用经论证的自适应/精确修正方法；不存在保证正确性的通用百分比取舍。",
        "en": "If $\\sup_\\theta|\\tilde Q-Q|\\le\\delta$ and $Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2$, global minimizers satisfy $\\|\\tilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}$. Bounded moments with uniform value error $\\epsilon$ generally yield $O(\\sqrt\\epsilon)$, not $O(\\epsilon)$. A local linear displacement bound needs controlled gradient error and a nonsingular Hessian. The minimized criterion is locally convex. No universal 1%, 5% or 0.1% relative-RMSE threshold certifies inference. Validate under a specified design distribution, preserve an untouched final test set after model selection, compare errors in sampling-covariance-weighted moment or log-likelihood units, inspect derivatives and sensitive directions, and evaluate the exact model near optima, possible modes and tails. A single-point or posterior-mean comparison is a diagnostic, not a certificate. Posterior-focused acquisition can save solves, but stabilization across rounds certifies only surrogate stability. Combine it with independent exploration and exact-model checks for missing modes and tails. Freeze the final surrogate during production sampling or use a justified adaptive/exact-correction method; no universal percentage trade-off guarantees correctness."
      }
    ],
    [
      "q",
      {
        "zh": "综合全章：下面哪一条**最准确**地概括了\"代理估计何时可靠\"？",
        "en": "Putting the chapter together: which statement **most accurately** summarizes when surrogate-based estimation is reliable?"
      },
      [
        [
          "只要留出测试集的 RRMSE 低于 1%，代理估计就一定可靠",
          "As long as the held-out RRMSE is below 1%, surrogate-based estimation is certainly reliable",
          false,
          "**不充分。** RRMSE < 1% 只覆盖四层验证中的样本外精度一层。第 4 节指出**梯度精度是与值精度分离的独立要求**（雅可比不准会把 L-BFGS 带到错误极小点，第 8 节给出 **10%** 的风险阈值）；后验一致性比值 **>0.1** 也仍然可能出问题；矩覆盖检查失败意味着代理在 $\\tilde\\theta$ 附近的函数地形是错的，而全局 RMSE 未必显著恶化。",
          "**Insufficient.** RRMSE < 1% covers only the out-of-sample layer of the four-layer validation. Section 4 shows **gradient accuracy is a requirement separate from value accuracy** (a bad Jacobian sends L-BFGS to the wrong minimum, and Section 8 sets the **10%** risk threshold); the posterior consistency ratio can still exceed **0.1**; and a failed moment coverage check means the surrogate's landscape near $\\tilde\\theta$ is wrong even when the global RMSE looks unremarkable."
        ],
        [
          "在相关区域进行精确模型检查，探索可能遗漏的众数及尾部，验证梯度与按不确定性缩放的误差，必要时使用经论证的后验修正。",
          "Use exact-model checks in relevant regions, explore possible omitted modes and tails, validate gradients and uncertainty-scaled errors, and use justified posterior correction when needed.",
          true,
          "在相关区域进行精确模型检查，探索可能遗漏的众数及尾部，验证梯度与按不确定性缩放的误差，必要时使用经论证的后验修正。",
          "Use exact-model checks in relevant regions, explore possible omitted modes and tails, validate gradients and uncertainty-scaled errors, and use justified posterior correction when needed."
        ],
        [
          "只要网络足够大、训练点足够多，代理误差就可以降到零",
          "With a large enough network and enough training points, surrogate error can be driven to zero",
          false,
          "**错。** 源文的立场是 $g_\\phi(\\theta) \\neq f(\\theta)$ **一般成立**：代价就是近似误差。可控的只是它相对 $\\lambda_{\\min}$ 与矩抽样标准误 $\\sigma_m$ 的大小（$\\epsilon \\ll \\sigma_m$ 时偏差相对于估计方差可忽略），而不是\"降为零\"。",
          "**Wrong.** The source's position is that $g_\\phi(\\theta) \\neq f(\\theta)$ **in general**: approximation error is the price paid. What can be controlled is its size relative to $\\lambda_{\\min}$ and to the moment standard error $\\sigma_m$ (when $\\epsilon \\ll \\sigma_m$ the bias is negligible relative to estimation variance) — not its elimination."
        ],
        [
          "只要用主动学习，就不需要任何验证步骤",
          "As long as active learning is used, no validation step is needed",
          false,
          "**错。** 主动学习只是把训练预算搬到高密度区，它**不替代**验证：循环本身还需要**收敛诊断**（5/50/95 百分位移动、高密度区相对 RMSE），并且第 8 节明确说主动学习循环可能因初始集过小而收敛到错误的区域（$N_0=5d$–$10d$ 的保守下界正为此而设）。",
          "**Wrong.** Active learning only relocates training budget to the high-density region; it does **not** replace validation. The loop itself needs **convergence diagnostics** (5/50/95 percentile movement, high-density relative RMSE), and Section 8's warning that a too-small initial set can make the loop converge to the wrong region is exactly why the conservative floor $N_0=5d$–$10d$ exists."
        ]
      ]
    ]
  ]
};
