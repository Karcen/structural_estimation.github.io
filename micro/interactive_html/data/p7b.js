/* Chapter 25 continuation; original route and exercise IDs retained. */
window.SE_P["25"].secs.push(...[
  {
    "id": "s5",
    "t": {
      "zh": "自动微分框架",
      "en": "Automatic differentiation frameworks"
    },
    "bl": [
      [
        "p",
        {
          "en": "AD differentiates supported program operations. Forward mode propagates a direction in one pass, while a full gradient uses d directions. Reverse mode has no factor d for a scalar output, but its tape, primitive derivatives and recomputation determine the cost. A hypothetical incremental backward cost of 2–5 forward passes would yield the earlier solve-count ratios; it is not a measured universal runtime factor.",
          "zh": "AD 对受支持程序操作求导。前向模式一次传播一个方向，完整梯度需 d 个方向。反向模式对标量输出没有 d 倍算术因子，但 tape、基本操作导数与重计算决定实际成本。假设增量反向成本为 2–5 个前向时可得到先前求解次数比值，它不是测量到的普遍时间倍数。"
        }
      ],
      [
        "p",
        {
          "zh": "JAX 支持正向/反向 AD、编译、批处理及自定义根敏感性。动态终止的 `lax.while_loop` 不能直接反向求导；应使用合适自定义 JVP/VJP，或检查近似误差的固定展开。AD 求的是已实现数值程序的导数，并不认证均衡精度。",
          "en": "JAX supports forward/reverse AD, compilation, batching and custom root sensitivities. A dynamically terminated `lax.while_loop` is not directly reverse-mode differentiable; use a suitable custom JVP/VJP or a fixed unroll with approximation error checked. AD differentiates the implemented numerical program and does not certify equilibrium accuracy."
        }
      ],
      [
        "co",
        "why",
        {
          "en": "JAX and PyTorch support automatic differentiation and custom derivatives. Choose a framework by the actual model operations, available solvers, compilation and batching behavior, and measured runtime. Neither framework has a universal peak-performance ranking for structural models.",
          "zh": "JAX 与 PyTorch 支持自动微分及自定义导数。应按实际模型操作、可用求解器、编译批处理行为及测量时间选择框架，结构模型中不存在普遍峰值性能排序。"
        }
      ]
    ]
  },
  {
    "id": "s6",
    "t": {
      "zh": "不光滑的情形",
      "en": "Non-smooth cases"
    },
    "bl": [
      [
        "p",
        {
          "zh": "仿真离散选择里的示性函数 $\\mathbb{1}\\{u_i(\\theta)>0\\}$ 在阈值下取值 0、上为 1；对 $\\theta$ 的导数几乎处处为 0、在阈值处无定义。含示性的仿真估计器（如 probit 的频率模拟器）继承这一点：模拟概率逐段恒定，转折点就是参数越过阈值处。max 算子令 Bellman 算子 Lipschitz 却不必处处可微（两行动打平处出现尖点）。排序与配置模型的目标在每次排序变化处斜率突变。",
          "en": "An indicator $\\mathbb{1}\\{u_i(\\theta)>0\\}$ is 0 below and 1 above its threshold; its derivative is 0 almost everywhere and undefined at the threshold. Simulation estimators using indicators — the probit frequency simulator — inherit this: simulated probability is piecewise-constant with kinks at threshold crossings. Max operators make Bellman operators Lipschitz but not everywhere differentiable (kinks where two actions tie). Assignment/sorting objectives change slope at every re-ranking."
        }
      ],
      [
        "co",
        "formal",
        {
          "zh": "**Clarke 次微分**是邻近可微点梯度极限的凸包。对于有限个光滑函数的最大值 $f=\\max_i f_i$，最大化函数唯一时，次微分只包含它的梯度；多个函数并列最大时，次微分是这些函数梯度的凸包。",
          "en": "The **Clarke subdifferential** is the convex hull of limits of gradients from nearby differentiable points. For a finite maximum of smooth functions, $f=\\max_i f_i$, a unique maximizer gives its gradient; a tie gives the convex hull of the active gradients."
        }
      ],
      [
        "ul",
        [
          {
            "en": "For $n$ finite branches and $\\tau>0$, $0\\le\\tau\\log\\sum_{i=1}^n\\exp(\\frac{f_i}{\\tau})-\\max_i f_i\\le\\tau\\log n$. Positive $\\tau$ smooths a maximum, while an extreme-value taste-shock model gives the logsum a structural interpretation. Changing $\\tau$ changes the target unless the model fixes the shock scale.",
            "zh": "对 $n$ 个有限分支及 $\\tau>0$，有 $0\\le\\tau\\log\\sum_{i=1}^n\\exp(\\frac{f_i}{\\tau})-\\max_i f_i\\le\\tau\\log n$。正的 $\\tau$ 平滑最大值；极值分布偏好冲击模型则赋予logsum结构含义。除非模型固定了冲击尺度，改变 $\\tau$ 就改变目标。"
          },
          {
            "en": "A sigmoid converges to the strict indicator as $\\tau\\to0$ for $u\\ne0$; at $u=0$ it stays at $\\frac{1}{2}$. For fixed finite simulation draws without ties, the probabilities converge to the frequency simulator; convergence of their logarithms also requires positive limiting probabilities. At positive temperature the expectation generally differs from the original probability, and the logarithm of an unbiased probability estimate need not be unbiased.",
            "zh": "当 $u\\ne0$ 时，sigmoid 随 $\\tau\\to0$ 收敛到严格示性函数；在 $u=0$ 处始终为 $\\frac{1}{2}$。固定的有限模拟抽样若没有阈值平局，平滑概率收敛到频率模拟器；其对数收敛还要求极限概率为正。正温度下的期望通常不同于原概率，无偏概率估计的对数也未必无偏。"
          },
          {
            "zh": "**选 $\\tau$**：小 $\\tau$ 逼近原目标准但梯度近乎不连续、数值困难；大 $\\tau$ 光滑却引入显著偏差。实践中把 $\\tau$ 当调参量：先取中等定位最优，再降 $\\tau$ 精化（continuation homotopy，continuation）。",
            "en": "**Choosing $\\tau$**: small $\\tau$ is accurate but gives a near-discontinuous gradient; large $\\tau$ smooths but biases. Treat it as a tuning parameter — start moderate to locate the optimum, then decrease and refine (the continuation homotopy approach)."
          }
        ]
      ],
      [
        "co",
        "why",
        {
          "zh": "折点处 AD 选出的次梯度未必等于所需方向导数。平滑会改变模型或数值准则，需要敏感性检查。GHK 在其条件下估计概率；logsum 对应指定偏好冲击分布，并非 max 的普遍无偏替代。",
          "en": "At a kink, an AD-selected subgradient need not equal the requested directional derivative. Smoothing changes the model or numerical criterion and requires sensitivity checks. GHK estimates probabilities under its conditions; logsum corresponds to a stated taste-shock distribution, not a universal unbiased substitute for max."
        }
      ]
    ]
  },
  {
    "id": "s7",
    "t": {
      "zh": "实践中的梯度估计与推断",
      "en": "Gradient-based estimation and inference in practice"
    },
    "bl": [
      [
        "p",
        {
          "zh": "最大化时应对 −Q 使用最小化器或使用上升方向。L-BFGS-B 可处理界限，边界处应检查投影/KKT 梯度。速率与迭代比较需指定基准，不能给 BLP 一般保证。",
          "en": "For a maximization, apply a minimizer to −Q or use an ascent direction. L-BFGS-B handles bounds; inspect projected/KKT gradients at boundaries. Rate and iteration comparisons require a specified benchmark, not a generic guarantee for BLP."
        }
      ],
      [
        "p",
        {
          "zh": "HMC 使用对数后验梯度及辅助动量。有效样本成本取决于几何、调节、积分精度及求解失败。特殊渐近目标类的维数指数不能提供普遍 RWMH 或 DSGE 速率。",
          "en": "HMC uses log-posterior gradients with auxiliary momentum. Its effective sample cost depends on geometry, tuning, integration accuracy and solution failures. Dimension-only exponents from special asymptotic target classes do not establish universal RWMH or DSGE rates."
        }
      ],
      [
        "eq",
        "\\frac{d\\theta}{dt}=r,\\qquad \\frac{dr}{dt}=\\nabla_\\theta\\log p(\\theta\\mid y)",
        "HMC 的 Hamiltonian 动力学",
        "HMC Hamiltonian dynamics"
      ],
      [
        "p",
        {
          "en": "For the book’s illustrative cost calculation, assume L=20 leapfrog steps and a gradient costing 3 times a forward model solve. The proposal then costs about 60 solve equivalents; a hypothetical 0.1-second solve gives 6 seconds per proposal. These are conditional arithmetic inputs, not measured DSGE runtimes or effective-sample guarantees. Measure gradient cost, integration error and mixing on the actual target.",
          "zh": "书中的成本示例假定 L=20 个 leapfrog 步，且一次梯度耗时是前向模型求解的 3 倍。因此一次提议约需 60 次求解的等价成本；若假设求解耗时为 0.1 秒，则每次提议约为 6 秒。这是条件性算术输入，不是实测 DSGE 运行时间或有效样本保证。应在实际目标上测量梯度成本、积分误差及混合情况。"
        }
      ],
      [
        "p",
        {
          "zh": "应报告每秒有效样本、接受率、轨迹发散、初值敏感性及实际模型求解成本。NUTS 调整轨迹，但精确梯度不能消除多峰、弱识别或不稳定均衡求解器。",
          "en": "Report effective samples per second, acceptance, trajectory divergences, sensitivity to initialization and actual model-solve cost. NUTS adapts trajectories, but accurate gradients do not remove multimodality, weak identification or an unstable equilibrium solver."
        }
      ],
      [
        "co",
        "extra",
        {
          "zh": "应报告每秒有效样本、接受率、轨迹发散、初值敏感性及实际模型求解成本。NUTS 调整轨迹，但精确梯度不能消除多峰、弱识别或不稳定均衡求解器。",
          "en": "Report effective samples per second, acceptance, trajectory divergences, sensitivity to initialization and actual model-solve cost. NUTS adapts trajectories, but accurate gradients do not remove multimodality, weak identification or an unstable equilibrium solver."
        }
      ]
    ]
  },
  {
    "id": "s8",
    "t": {
      "zh": "验证梯度计算",
      "en": "Validating gradient computations"
    },
    "bl": [
      [
        "p",
        {
          "zh": "使用相同模拟抽样，在多个步长与内点对比解析或自动导数和中心差分。不存在与尺度和内部求解精度无关的普遍误差阈值，应寻找稳定一致区间。",
          "en": "Compare analytic or automatic derivatives with central differences over several step sizes and interior points, using the same simulation draws. There is no universal error threshold independent of scaling and inner-solve accuracy; look for a stable agreement region."
        }
      ],
      [
        "ul",
        [
          {
            "en": "Use $\\delta_k=|g_k-g_k^{\\text{FD}}|/\\max(|g_k|,|g_k^{\\text{FD}}|,1)$ as a stated scaled discrepancy. Its acceptable magnitude depends on objective units, $h$, inner residual, quadrature and simulation precision. Test several interior points and step sizes and record a stable agreement region instead of calling a universal $10^{-3}$ cutoff a bug.",
            "zh": "可用 $\\delta_k=|g_k-g_k^{\\text{FD}}|/\\max(|g_k|,|g_k^{\\text{FD}}|,1)$ 表示明确缩放差。可接受大小取决于准则单位、$h$、内残差、求积及模拟精度。应检查多个内点与步长，记录稳定一致区间，不能把普遍 $10^{-3}$ 阈值称作错误。"
          },
          {
            "zh": "**复步长：** 所有相关操作都需全纯延拓。比较、裁剪、共轭及非解析求解可能使其失效。O(h²) 截断没有相减抵消，但浮点影响并非普遍 O(h²)。 源文的 $h=10^{-30}$ 只是候选极小步长，并非普遍安全设置；需检查扰动是否保留，并跨步长比较结果。",
            "en": "**Complex step:** needs a holomorphic extension of every relevant operation. Comparisons, clipping, conjugation and nonanalytic solves can invalidate it. Its O(h²) truncation lacks subtractive cancellation, but floating-point effects are not universally O(h²). The source’s $h=10^{-30}$ is a candidate tiny step, not a universally safe setting; test perturbation preservation and agreement over step sizes."
          },
          {
            "zh": "**对称性检查** $\\max_{j\\ne k}\\frac{|H_{jk}-H_{kj}|}{|H_{jk}|+|H_{kj}|+1}<10^{-8}$；不对称提示二阶导数有错或前向不可复现（如仿真目标在不同调用间漂移）。",
            "en": "**Hessian symmetry** $\\max_{j\\ne k}\\frac{|H_{jk}-H_{kj}|}{|H_{jk}|+|H_{kj}|+1}<10^{-8}$; asymmetry flags a second-derivative bug or non-reproducible randomness."
          },
          {
            "zh": "**Hessian：** 内点最大值检查有符号曲率，边界检查 KKT/可行曲率。正信息特征值的条件数为 $\\lambda_{\\max}/\\lambda_{\\min}$。差曲率既可能来自弱识别，也可能来自尺度或数值缺陷。",
            "en": "**Hessian:** inspect signed curvature for an interior maximum, and KKT/feasible curvature at boundaries. For positive information eigenvalues, conditioning is $\\lambda_{\\max}/\\lambda_{\\min}$. Poor curvature can reflect scale or numerical defects as well as weak identification."
          }
        ]
      ],
      [
        "co",
        "extra",
        {
          "en": "Independent analytic and automatic derivative implementations should agree within their measured numerical errors. A discrepancy can reveal a formula, solver, quadrature or implementation problem; there is no universal1e−10 cutoff independent of scaling and solve precision. Compare residuals and the finite program being differentiated.",
          "zh": "独立解析与自动导数实现应在测量数值误差内一致。差异可揭示公式、求解器、求积或实现问题，不存在独立于尺度及求解精度的普遍 1e−10 阈值。需比较残差与实际微分的有限程序。"
        }
      ],
      [
        "vis",
        "tolDrift",
        {
          "zh": "梯度验证要盯住容差：当优化器在梯度范数低于 $\\tau$ 时停止，$\\tau$ 越松，报告的 $\\hat\\theta$ 偏离 $\\theta^*$ 越远。光滑化、有限差分与自动微分给出的是同一个量的不同误差，容差决定了你实际停在哪里。",
          "en": "Gradient validation is a statement about tolerance: when the optimiser halts once the gradient norm drops below $\\tau$, a looser $\\tau$ leaves the reported $\\hat\\theta$ further from $\\theta^*$. Smoothing, finite differences and automatic differentiation differ in their error, and the tolerance decides where you actually stop."
        }
      ]
    ]
  },
  {
    "id": "s9",
    "t": {
      "zh": "练习与文献注记",
      "en": "Exercises and bibliographic notes"
    },
    "bl": [
      [
        "p",
        {
          "en": "Exercises 25.1–25.8 connect implicit gradients, conditioning, policy kinks and normalized invariant distributions. Each quiz includes a worked solution.",
          "zh": "习题 25.1–25.8 讨论隐式梯度、条件性、政策拐点及归一化不变分布，每题均附解题过程。"
        }
      ],
      [
        "p",
        {
          "en": "Use the book’s Appendix E for the full reference answers and retained numerical benchmarks.",
          "zh": "完整参考答案及已验证的数值基准见书末附录 E。"
        }
      ],
      [
        "q",
        {
          "zh": "**练习 22.1：BLP 收缩的 IFT 梯度。** 考虑一个简单的随机系数 logit 模型：$J=5$ 个产品，价格上只有一个随机系数 $\\sigma$。产品 $j$ 的市场份额为 $s_j(\\delta,\\sigma)=\\int\\frac{\\exp(\\delta_j-\\sigma\\nu p_j)}{1+\\sum_{k=1}^{J}\\exp(\\delta_k-\\sigma\\nu p_k)}\\phi(\\nu)\\,d\\nu$，用 $R=500$ 点 Gauss–Hermite 求积近似。BLP 收缩找到 $\\delta^*(\\sigma)$ 使 $s(\\delta^*(\\sigma),\\sigma)=\\hat s$。\n(a) 写出方程组 $F(\\delta,\\sigma)=s(\\delta,\\sigma)-\\hat s=0$，并解析地识别 $\\frac{\\partial F}{\\partial\\delta}$ 与 $\\frac{\\partial F}{\\partial\\sigma}$。\n(b) 应用 IFT 公式推导 $\\frac{d\\delta^*}{d\\sigma}$。验证你的公式量纲正确。\n(c) 在 Python 或 Julia 中实现收缩、IFT 梯度与中心差分数值梯度。确认在测试点 $\\sigma=0.5$、$p=(1,2,1.5,1.8,0.9)$ 处，解析梯度与数值梯度至少一致到 $10^{-5}$ 的相对误差。\n(d) 对代价做基准测试：每次梯度计算需要多少次内层收缩？ 人工份额使用 $\\delta^0=(0.2,-0.1,0.1,0.05,-0.2)$ 与 $\\sigma^0=0.5$，保持 500 节点求积不变。",
          "en": "**Exercise 22.1: IFT gradient for the BLP contraction.** Consider a simple random-coefficients logit model with $J=5$ products and a single random coefficient $\\sigma$ on price. The market share of product $j$ is $s_j(\\delta,\\sigma)=\\int\\frac{\\exp(\\delta_j-\\sigma\\nu p_j)}{1+\\sum_{k=1}^{J}\\exp(\\delta_k-\\sigma\\nu p_k)}\\phi(\\nu)\\,d\\nu$, approximated by an $R=500$ point Gauss–Hermite quadrature. The BLP contraction finds $\\delta^*(\\sigma)$ such that $s(\\delta^*(\\sigma),\\sigma)=\\hat s$.\n(a) Write out the system $F(\\delta,\\sigma)=s(\\delta,\\sigma)-\\hat s=0$ and identify $\\frac{\\partial F}{\\partial\\delta}$ and $\\frac{\\partial F}{\\partial\\sigma}$ analytically.\n(b) Apply the IFT formula to derive $\\frac{d\\delta^*}{d\\sigma}$. Verify that your formula has the correct units.\n(c) Implement the contraction, the IFT gradient, and a central-difference numerical gradient in Python or Julia. Confirm that the analytic and numerical gradients agree to at least $10^{-5}$ relative error at a test point $\\sigma=0.5$, $p=(1,2,1.5,1.8,0.9)$.\n(d) Benchmark the cost: how many inner contractions does each gradient computation require? Artificial shares use $\\delta^0=(0.2,-0.1,0.1,0.05,-0.2)$ and $\\sigma^0=0.5$, holding the 500-node quadrature fixed."
        },
        [
          [
            "正内部与外部份额下，$s_\\delta=\\sum_r w_r[\\operatorname{diag}(L_r)-L_rL_r^\\top]$ 为正定，$d\\delta/d\\sigma=-s_\\delta^{-1}s_\\sigma$。",
            "$s_\\delta=\\sum_r w_r[\\operatorname{diag}(L_r)-L_rL_r^\\top]$ is positive definite with positive inside/outside shares; $d\\delta/d\\sigma=-s_\\delta^{-1}s_\\sigma$.",
            true,
            "节点 $r$ 中 $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$，故 $s_\\delta$ 是含外部选择的正类别协方差矩阵。权重及外部份额为正时正定。又 $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$，应求 $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$。$\\sigma$ 为价格倒数单位时导数单位为价格。差分需相同求积及逐渐严格的反演残差。IFT 用一次基准反演加线性求解，差分每方向需两次扰动反演；给定人工份额的独立中心差分检查中，缩放后最大误差为 $8.81\\times 10^{-11}$；原始结果由 scripts/check_reference_answers.py 导出。",
            "At node $r$, $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$, so $s_\\delta$ is a positive categorical covariance matrix including an outside option. With positive weights and positive outside share it is positive definite. Also $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$, hence solve $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$. Its units are price when $\\sigma$ has reciprocal-price units. Compare central differences using identical quadrature and increasingly tight contraction residuals. IFT needs one base inversion and a linear solve; finite differences need two perturbed inversions per direction. For the stated artificial shares, the independent central-difference check gives maximum scaled error $8.81\\times 10^{-11}$, exported by scripts/check_reference_answers.py."
          ],
          [
            "$\\frac{\\partial s_j}{\\partial\\delta_l}$ 只在 $j=l$ 时非零、等于 $L_j(1-L_j)$，因为多项 logit 份额按产品可分。",
            "$\\frac{\\partial s_j}{\\partial\\delta_l}$ is nonzero only when $j=l$, where it equals $L_j(1-L_j)$, because multinomial logit shares are separable across products.",
            false,
            "节点 $r$ 中 $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$，故 $s_\\delta$ 是含外部选择的正类别协方差矩阵。权重及外部份额为正时正定。又 $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$，应求 $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$。$\\sigma$ 为价格倒数单位时导数单位为价格。差分需相同求积及逐渐严格的反演残差。IFT 用一次基准反演加线性求解，差分每方向需两次扰动反演；给定人工份额的独立中心差分检查中，缩放后最大误差为 $8.81\\times 10^{-11}$；原始结果由 scripts/check_reference_answers.py 导出。",
            "At node $r$, $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$, so $s_\\delta$ is a positive categorical covariance matrix including an outside option. With positive weights and positive outside share it is positive definite. Also $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$, hence solve $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$. Its units are price when $\\sigma$ has reciprocal-price units. Compare central differences using identical quadrature and increasingly tight contraction residuals. IFT needs one base inversion and a linear solve; finite differences need two perturbed inversions per direction. For the stated artificial shares, the independent central-difference check gives maximum scaled error $8.81\\times 10^{-11}$, exported by scripts/check_reference_answers.py."
          ],
          [
            "$\\frac{d\\delta^*}{d\\sigma}=(\\frac{\\partial s}{\\partial\\delta})^{-1}\\frac{\\partial s}{\\partial\\sigma}$，符号为正；量纲上它是无量纲效用。",
            "$\\frac{d\\delta^*}{d\\sigma}=(\\frac{\\partial s}{\\partial\\delta})^{-1}\\frac{\\partial s}{\\partial\\sigma}$, positive in sign, and dimensionless in utility.",
            false,
            "节点 $r$ 中 $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$，故 $s_\\delta$ 是含外部选择的正类别协方差矩阵。权重及外部份额为正时正定。又 $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$，应求 $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$。$\\sigma$ 为价格倒数单位时导数单位为价格。差分需相同求积及逐渐严格的反演残差。IFT 用一次基准反演加线性求解，差分每方向需两次扰动反演；给定人工份额的独立中心差分检查中，缩放后最大误差为 $8.81\\times 10^{-11}$；原始结果由 scripts/check_reference_answers.py 导出。",
            "At node $r$, $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$, so $s_\\delta$ is a positive categorical covariance matrix including an outside option. With positive weights and positive outside share it is positive definite. Also $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$, hence solve $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$. Its units are price when $\\sigma$ has reciprocal-price units. Compare central differences using identical quadrature and increasingly tight contraction residuals. IFT needs one base inversion and a linear solve; finite differences need two perturbed inversions per direction. For the stated artificial shares, the independent central-difference check gives maximum scaled error $8.81\\times 10^{-11}$, exported by scripts/check_reference_answers.py."
          ],
          [
            "数值梯度只要在固定 $\\delta=\\delta^*(\\sigma)$ 处对 $\\sigma$ 做中心差分 $\\frac{s(\\delta,\\sigma+h)-s(\\delta,\\sigma-h)}{2h}$ 即可，无须重新解收缩。",
            "The numerical gradient can be formed at fixed $\\delta=\\delta^*(\\sigma)$ by central-differencing in $\\sigma$, $\\frac{s(\\delta,\\sigma+h)-s(\\delta,\\sigma-h)}{2h}$, with no re-solving of the contraction.",
            false,
            "节点 $r$ 中 $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$，故 $s_\\delta$ 是含外部选择的正类别协方差矩阵。权重及外部份额为正时正定。又 $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$，应求 $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$。$\\sigma$ 为价格倒数单位时导数单位为价格。差分需相同求积及逐渐严格的反演残差。IFT 用一次基准反演加线性求解，差分每方向需两次扰动反演；给定人工份额的独立中心差分检查中，缩放后最大误差为 $8.81\\times 10^{-11}$；原始结果由 scripts/check_reference_answers.py 导出。",
            "At node $r$, $\\partial L_j/\\partial\\delta_k=L_j(\\mathbf{1}[j=k]-L_k)$, so $s_\\delta$ is a positive categorical covariance matrix including an outside option. With positive weights and positive outside share it is positive definite. Also $s_\\sigma=\\sum_r w_r\\nu_r L_r(\\bar p_r-p)$, hence solve $s_\\delta(d\\delta/d\\sigma)=-s_\\sigma$. Its units are price when $\\sigma$ has reciprocal-price units. Compare central differences using identical quadrature and increasingly tight contraction residuals. IFT needs one base inversion and a linear solve; finite differences need two perturbed inversions per direction. For the stated artificial shares, the independent central-difference check gives maximum scaled error $8.81\\times 10^{-11}$, exported by scripts/check_reference_answers.py."
          ]
        ]
      ],
      [
        "q",
        {
          "en": "**Exercise 22.2: Differentiating value iteration with JAX.** Use states $x\\in\\{0,1\\}$, actions $a\\in\\{0,1\\}$, $\\beta=0.9$, payoffs $u(x,a;\\theta)=\\theta_1x+\\theta_2a$, and a specified transition kernel. Solve the max Bellman problem to tolerance $10^{-10}$ with a fixed-length unroll or custom implicit derivative. Check the active solution branch and compare derivatives against $(I-D_VT)^{-1}D_\\theta T$ and central differences over solve tolerances. Explain dynamic while_loop’s reverse-mode restriction, and compare custom-root and unrolled memory on a 100-state version. Use $P_0=\\left(\\begin{smallmatrix}0.8&0.2\\\\0.1&0.9\\end{smallmatrix}\\right)$, $P_1=\\left(\\begin{smallmatrix}0.4&0.6\\\\0.6&0.4\\end{smallmatrix}\\right)$ and $\\theta=(0.5,0.2)$.",
          "zh": "**练习 22.2：用 JAX 微分价值迭代。** 使用状态 $x\\in\\{0,1\\}$、行动 $a\\in\\{0,1\\}$、$\\beta=0.9$、收益 $u(x,a;\\theta)=\\theta_1x+\\theta_2a$ 及明确指定的转移核。通过固定长度展开或自定义隐式导数，将 max Bellman 问题求解至 $10^{-10}$ 容差。检查活跃解分支，对比 $(I-D_VT)^{-1}D_\\theta T$ 与不同求解容差下的中心差分。解释动态 while_loop 的反向求导限制，并在 100 状态版本中比较 custom-root 与展开的内存使用。 使用 $P_0=\\left(\\begin{smallmatrix}0.8&0.2\\\\0.1&0.9\\end{smallmatrix}\\right)$、$P_1=\\left(\\begin{smallmatrix}0.4&0.6\\\\0.6&0.4\\end{smallmatrix}\\right)$ 与 $\\theta=(0.5,0.2)$。"
        },
        [
          [
            "使用固定展开或自定义根规则，以及正号固定点 IFT 导数。",
            "Use a fixed unroll or custom root rule, with the positive fixed-point IFT derivative.",
            true,
            "动态 lax.while_loop 不能直接反向求导。固定展开微分有限程序，自定义隐式规则则用 $(I-D_V T)^{-1}D_\\theta T$ 微分已收敛平滑根。需检查根残差与矩阵条件，再在多个 $h$ 和求解容差下比较中心差分。仅一个步长的一致不能区分截断与残差误差。",
            "Dynamic lax.while_loop cannot be directly reverse-mode differentiated. A fixed unroll differentiates a finite program; a custom implicit rule differentiates a converged smooth root via $(I-D_V T)^{-1}D_\\theta T$. Check the root residual and matrix conditioning, then compare central differences at several $h$ and solve tolerances. Agreement at one step size alone cannot distinguish truncation from residual error."
          ],
          [
            "$\\frac{\\partial T}{\\partial V}$ 的谱半径等于 1，因为 $P$ 是随机矩阵、$P\\mathbf 1=\\mathbf 1$；于是 Neumann 级数在 $\\beta=0.9$ 下发散，必须直接解线性系统。",
            "The spectral radius of $\\frac{\\partial T}{\\partial V}$ equals 1 because $P$ is a stochastic matrix with $P\\mathbf 1=\\mathbf 1$; hence the Neumann series diverges at $\\beta=0.9$ and one must solve the linear system directly.",
            false,
            "动态 lax.while_loop 不能直接反向求导。固定展开微分有限程序，自定义隐式规则则用 $(I-D_V T)^{-1}D_\\theta T$ 微分已收敛平滑根。需检查根残差与矩阵条件，再在多个 $h$ 和求解容差下比较中心差分。仅一个步长的一致不能区分截断与残差误差。",
            "Dynamic lax.while_loop cannot be directly reverse-mode differentiated. A fixed unroll differentiates a finite program; a custom implicit rule differentiates a converged smooth root via $(I-D_V T)^{-1}D_\\theta T$. Check the root residual and matrix conditioning, then compare central differences at several $h$ and solve tolerances. Agreement at one step size alone cannot distinguish truncation from residual error."
          ],
          [
            "$\\frac{\\partial V^*}{\\partial\\theta}=(I-\\beta P^{a^*})^{-1}\\frac{\\partial u^{a^*}}{\\partial\\theta}$ 是错的；必须额外对活跃集变化求导，加上 $\\frac{\\mathrm{d}a^*}{\\mathrm{d}\\theta}$ 项。",
            "$\\frac{\\partial V^*}{\\partial\\theta}=(I-\\beta P^{a^*})^{-1}\\frac{\\partial u^{a^*}}{\\partial\\theta}$ is wrong; one must additionally differentiate the change in the active set, adding a $\\frac{\\mathrm{d}a^*}{\\mathrm{d}\\theta}$ term.",
            false,
            "动态 lax.while_loop 不能直接反向求导。固定展开微分有限程序，自定义隐式规则则用 $(I-D_V T)^{-1}D_\\theta T$ 微分已收敛平滑根。需检查根残差与矩阵条件，再在多个 $h$ 和求解容差下比较中心差分。仅一个步长的一致不能区分截断与残差误差。",
            "Dynamic lax.while_loop cannot be directly reverse-mode differentiated. A fixed unroll differentiates a finite program; a custom implicit rule differentiates a converged smooth root via $(I-D_V T)^{-1}D_\\theta T$. Check the root residual and matrix conditioning, then compare central differences at several $h$ and solve tolerances. Agreement at one step size alone cannot distinguish truncation from residual error."
          ],
          [
            "`jax.jacrev` 穿过 `jax.lax.while_loop` 的反向与 `custom_root` 一样是 $O(n)$ 内存，因为 JAX 对循环做隐式微分。",
            "The `jax.jacrev` backward through `jax.lax.while_loop` uses $O(n)$ memory just like `custom_root`, because JAX differentiates loops implicitly.",
            false,
            "动态 lax.while_loop 不能直接反向求导。固定展开微分有限程序，自定义隐式规则则用 $(I-D_V T)^{-1}D_\\theta T$ 微分已收敛平滑根。需检查根残差与矩阵条件，再在多个 $h$ 和求解容差下比较中心差分。仅一个步长的一致不能区分截断与残差误差。",
            "Dynamic lax.while_loop cannot be directly reverse-mode differentiated. A fixed unroll differentiates a finite program; a custom implicit rule differentiates a converged smooth root via $(I-D_V T)^{-1}D_\\theta T$. Check the root residual and matrix conditioning, then compare central differences at several $h$ and solve tolerances. Agreement at one step size alone cannot distinguish truncation from residual error."
          ]
        ]
      ],
      [
        "q",
        {
          "en": "**Exercise 22.3: Rust likelihood gradient validation.** Implement the 90-state Rust likelihood under the fully specified Chapter 11 sample, transition kernel, cost scale and shock normalization. Derive the positive fixed-point IFT sensitivity and total score, including transition-parameter effects through both likelihood terms. Compare central differences across step sizes and residual tolerances, and inspect interior or feasible boundary curvature.",
          "zh": "**练习 22.3：Rust 似然梯度验证。** 按第 11 章完整指定样本、转移核、成本尺度及冲击归一化实现 90 状态 Rust 似然。推导正号不动点 IFT 敏感性及总得分，包含转移参数通过两似然项的效应。跨步长及残差容差比较中心差分，检查内点或可行边界曲率。"
        },
        [
          [
            "$F=V-T(V,\\theta)$ 给 $V_\\theta=(I-D_V T)^{-1}D_\\theta T$，转移参数也影响继续价值及选择概率。",
            "For $F=V-T(V,\\theta)$, $V_\\theta=(I-D_V T)^{-1}D_\\theta T$. Transition parameters also affect continuation values and choice probabilities.",
            true,
            "微分 $V=T(V,\\theta)$ 给 $(I-D_V T)V_\\theta=D_\\theta T$，右端为正号。logsum 价值的 $D_V T$ 按模型 CCP 加权动作转移。需用直接效用、转移导数及 $V_\\theta$ 微分对数选择概率，再加直接转移对数密度得分。转移参数并非天然近似独立于价值。应检查相同抽样、残差及多个差分 $h$，复步长需全纯实现。内点局部最大需非正 Hessian 曲率，边界检查可行或 KKT 曲率；正信息条件数用 $\\lambda_{\\max}/\\lambda_{\\min}$ 并先检查符号及尺度。",
            "Differentiating $V=T(V,\\theta)$ gives $(I-D_V T)V_\\theta=D_\\theta T$, with positive right side. For logsum values, $D_V T$ weights action transitions by model CCPs. Differentiate log choice probabilities using direct utilities, transition derivatives and $V_\\theta$, then add the direct transition-log-density score. The transition parameter is not nearly independent of value by construction. Check identical draws, residuals and several finite-difference $h$; complex step needs a holomorphic implementation. At an interior local maximum require nonpositive Hessian curvature; at boundaries use feasible/KKT curvature. Information conditioning uses $\\lambda_{\\max}/\\lambda_{\\min}$ after sign and scale checks."
          ],
          [
            "解析得分无法只用一次线性求解，因为每个参数分量都要重解 Bellman 方程；IFT 相比直接差分没有成本优势。",
            "The analytic score cannot be obtained with a single linear solve, because each parameter component requires re-solving the Bellman equation; the IFT has no cost advantage over differencing.",
            false,
            "微分 $V=T(V,\\theta)$ 给 $(I-D_V T)V_\\theta=D_\\theta T$，右端为正号。logsum 价值的 $D_V T$ 按模型 CCP 加权动作转移。需用直接效用、转移导数及 $V_\\theta$ 微分对数选择概率，再加直接转移对数密度得分。转移参数并非天然近似独立于价值。应检查相同抽样、残差及多个差分 $h$，复步长需全纯实现。内点局部最大需非正 Hessian 曲率，边界检查可行或 KKT 曲率；正信息条件数用 $\\lambda_{\\max}/\\lambda_{\\min}$ 并先检查符号及尺度。",
            "Differentiating $V=T(V,\\theta)$ gives $(I-D_V T)V_\\theta=D_\\theta T$, with positive right side. For logsum values, $D_V T$ weights action transitions by model CCPs. Differentiate log choice probabilities using direct utilities, transition derivatives and $V_\\theta$, then add the direct transition-log-density score. The transition parameter is not nearly independent of value by construction. Check identical draws, residuals and several finite-difference $h$; complex step needs a holomorphic implementation. At an interior local maximum require nonpositive Hessian curvature; at boundaries use feasible/KKT curvature. Information conditioning uses $\\lambda_{\\max}/\\lambda_{\\min}$ after sign and scale checks."
          ],
          [
            "极大似然估计处的 Hessian 应正半定，因为似然函数在 $\\hat\\theta$ 取得最大值。",
            "The Hessian at the maximum likelihood estimate should be positive semi-definite, because the likelihood attains its maximum at $\\hat\\theta$.",
            false,
            "微分 $V=T(V,\\theta)$ 给 $(I-D_V T)V_\\theta=D_\\theta T$，右端为正号。logsum 价值的 $D_V T$ 按模型 CCP 加权动作转移。需用直接效用、转移导数及 $V_\\theta$ 微分对数选择概率，再加直接转移对数密度得分。转移参数并非天然近似独立于价值。应检查相同抽样、残差及多个差分 $h$，复步长需全纯实现。内点局部最大需非正 Hessian 曲率，边界检查可行或 KKT 曲率；正信息条件数用 $\\lambda_{\\max}/\\lambda_{\\min}$ 并先检查符号及尺度。",
            "Differentiating $V=T(V,\\theta)$ gives $(I-D_V T)V_\\theta=D_\\theta T$, with positive right side. For logsum values, $D_V T$ weights action transitions by model CCPs. Differentiate log choice probabilities using direct utilities, transition derivatives and $V_\\theta$, then add the direct transition-log-density score. The transition parameter is not nearly independent of value by construction. Check identical draws, residuals and several finite-difference $h$; complex step needs a holomorphic implementation. At an interior local maximum require nonpositive Hessian curvature; at boundaries use feasible/KKT curvature. Information conditioning uses $\\lambda_{\\max}/\\lambda_{\\min}$ after sign and scale checks."
          ],
          [
            "中心差分无法用于验证解析梯度，因为它只能精确到 $O(h)$，而解析梯度是精确的。",
            "Central differences cannot validate an analytic gradient because they are only accurate to $O(h)$ while the analytic gradient is exact.",
            false,
            "微分 $V=T(V,\\theta)$ 给 $(I-D_V T)V_\\theta=D_\\theta T$，右端为正号。logsum 价值的 $D_V T$ 按模型 CCP 加权动作转移。需用直接效用、转移导数及 $V_\\theta$ 微分对数选择概率，再加直接转移对数密度得分。转移参数并非天然近似独立于价值。应检查相同抽样、残差及多个差分 $h$，复步长需全纯实现。内点局部最大需非正 Hessian 曲率，边界检查可行或 KKT 曲率；正信息条件数用 $\\lambda_{\\max}/\\lambda_{\\min}$ 并先检查符号及尺度。",
            "Differentiating $V=T(V,\\theta)$ gives $(I-D_V T)V_\\theta=D_\\theta T$, with positive right side. For logsum values, $D_V T$ weights action transitions by model CCPs. Differentiate log choice probabilities using direct utilities, transition derivatives and $V_\\theta$, then add the direct transition-log-density score. The transition parameter is not nearly independent of value by construction. Check identical draws, residuals and several finite-difference $h$; complex step needs a holomorphic implementation. At an interior local maximum require nonpositive Hessian curvature; at boundaries use feasible/KKT curvature. Information conditioning uses $\\lambda_{\\max}/\\lambda_{\\min}$ after sign and scale checks."
          ]
        ]
      ],
      [
        "q",
        {
          "en": "**Exercise 22.4: L-BFGS-B versus Nelder–Mead.** Construct a synthetic 20-product BLP-like objective with generating parameters $\\theta^*=(0.5,1.2,-0.8)$ and a 10-moment GMM criterion. Compare both methods from the same 10 random starts, using matched tolerances. Record actual model-solve, derivative and wall-time costs together with achieved objective and optimality diagnostics. Repeat dimensions and investigate whether any measured tenfold gain is stable; do not assume it from a rate formula.",
          "zh": "**练习 22.4：L-BFGS-B 与 Nelder–Mead。** 构造 20 产品的人工 BLP 类目标，生成参数为 $\\theta^*=(0.5,1.2,-0.8)$，并采用 10 个矩的 GMM 准则。让两种方法从相同的 10 个随机起点出发，匹配容差。记录实际模型求解、求导及运行时间成本，以及最终准则值和最优性诊断。改变维数，检查实测十倍优势是否稳定，不从速率公式预设这一结论。"
        },
        [
          [
            "应在多个维数与初值测量实际求值成本和优化表现。",
            "Measure actual evaluation cost and optimization behavior at several dimensions and starts.",
            true,
            "两方法需相同初值与匹配容差，报告准则、梯度或最优性诊断、模型残差、时间及真实求解次数。梯度成本必须测量，不能预设等于一次求解。不存在普遍 Nelder–Mead 进展指数或固定记忆 L-BFGS 超线性保证，故不能推出必然十倍优势的维数。",
            "Run both methods from the same starts using matched tolerances and report objective, gradient or optimality diagnostic, model residual, wall time and actual solve counts. Gradient cost must be measured rather than assumed to equal one solve. Neither a universal Nelder–Mead progress exponent nor fixed-memory L-BFGS superlinear convergence gives a dimension at which a10x advantage must occur."
          ],
          [
            "两种方法的模型求解次数都随 $d$ 线性增长，所以 L-BFGS 不可能达到 10 倍加速。",
            "Both methods' model-solve counts grow linearly in $d$, so L-BFGS can never reach a 10x speedup.",
            false,
            "两方法需相同初值与匹配容差，报告准则、梯度或最优性诊断、模型残差、时间及真实求解次数。梯度成本必须测量，不能预设等于一次求解。不存在普遍 Nelder–Mead 进展指数或固定记忆 L-BFGS 超线性保证，故不能推出必然十倍优势的维数。",
            "Run both methods from the same starts using matched tolerances and report objective, gradient or optimality diagnostic, model residual, wall time and actual solve counts. Gradient cost must be measured rather than assumed to equal one solve. Neither a universal Nelder–Mead progress exponent nor fixed-memory L-BFGS superlinear convergence gives a dimension at which a10x advantage must occur."
          ],
          [
            "只有在 $d=20$ 时才有 10 倍加速，因为源文只对 $d=20$ 的 BLP 报告了 50–200 次迭代。",
            "The 10x speedup appears only at $d=20$, because the source reports 50–200 iterations only for the $d=20$ BLP.",
            false,
            "两方法需相同初值与匹配容差，报告准则、梯度或最优性诊断、模型残差、时间及真实求解次数。梯度成本必须测量，不能预设等于一次求解。不存在普遍 Nelder–Mead 进展指数或固定记忆 L-BFGS 超线性保证，故不能推出必然十倍优势的维数。",
            "Run both methods from the same starts using matched tolerances and report objective, gradient or optimality diagnostic, model residual, wall time and actual solve counts. Gradient cost must be measured rather than assumed to equal one solve. Neither a universal Nelder–Mead progress exponent nor fixed-memory L-BFGS superlinear convergence gives a dimension at which a10x advantage must occur."
          ],
          [
            "Nelder–Mead 在高维更省，因为它不需要梯度、每次迭代只算 $d+1$ 个顶点。",
            "Nelder–Mead is cheaper in high dimensions because it needs no gradient and only touches $d+1$ vertices per iteration.",
            false,
            "两方法需相同初值与匹配容差，报告准则、梯度或最优性诊断、模型残差、时间及真实求解次数。梯度成本必须测量，不能预设等于一次求解。不存在普遍 Nelder–Mead 进展指数或固定记忆 L-BFGS 超线性保证，故不能推出必然十倍优势的维数。",
            "Run both methods from the same starts using matched tolerances and report objective, gradient or optimality diagnostic, model residual, wall time and actual solve counts. Gradient cost must be measured rather than assumed to equal one solve. Neither a universal Nelder–Mead progress exponent nor fixed-memory L-BFGS superlinear convergence gives a dimension at which a10x advantage must occur."
          ]
        ]
      ],
      [
        "co",
        "extra",
        {
          "zh": "**文献注记**：嵌套不动点方法及其解析得分来自 Rust (1987)。MPEC 改写由 Su and Judd (2012) 发展，他们表明把 Bellman 方程当作显式约束、让最先进的非线性规划求解器处理内层问题，可以把公交引擎问题上的总函数求值次数降低一个数量级。深度均衡模型框架由 Bai、Kolter 与 Koltun (2019) 提出，他们把 IFT 反向传播用于神经网络中的隐式层；与结构估计的联系在 Blondel 等 (2022) 中显式给出。复步长导数法见 Martins、Sturdza 与 Alonso (2003)；L-BFGS 出自 Nocedal (1980)，带框约束的 L-BFGS-B 出自 Byrd、Lu、Nocedal 与 Zhu (1995)；Hamiltonian Monte Carlo 由 Neal (2011) 发展，NUTS 扩展出自 Hoffman 与 Gelman (2014)。",
          "en": "**Bibliographic notes:** the nested fixed-point approach and its analytic score are from Rust (1987). The MPEC reformulation is developed by Su and Judd (2012), who show that treating the Bellman equation as an explicit constraint allows a state-of-the-art nonlinear programming solver to handle the inner problem, reducing total function evaluations by an order of magnitude on the bus-engine problem. The Deep Equilibrium Model framework is introduced by Bai, Kolter, and Koltun (2019), who apply the IFT backward pass to implicit layers in neural networks; the connection to structural estimation is explicit in Blondel et al. (2022). The complex-step derivative method is described in Martins, Sturdza, and Alonso (2003); L-BFGS is due to Nocedal (1980) and the box-constrained variant L-BFGS-B is from Byrd, Lu, Nocedal, and Zhu (1995); Hamiltonian Monte Carlo is developed in Neal (2011) and the NUTS extension is from Hoffman and Gelman (2014)."
        }
      ],
      [
        "q",
        {
          "en": "**Exercise 22.5.** For $ax-\\theta=0$, known $a>0$, derive the parameter derivative and the primal error bound for residual tolerance $\\eta$. What changes as $a$ tends to zero?",
          "zh": "**习题 25.5。** 对 $ax-\\theta=0$、已知 $a>0$，推导参数导数与残差容差 $\\eta$ 下的原问题误差。$a$ 趋近零时如何变化？"
        },
        [
          [
            "$\\frac{dx^*}{d\\theta}=\\frac{1}{a}$，误差至多 $\\frac{\\eta}{a}$。",
            "$\\frac{dx^*}{d\\theta}=\\frac{1}{a}$ and error at most $\\frac{\\eta}{a}$.",
            true,
            "精确解为 $x^*=\\frac{\\theta}{a}$。近似解的残差等于 $a(\\widetilde x-x^*)$，所以解误差至多 $\\frac{\\eta}{a}$。当 $a$ 趋近零，参数敏感性与残差误差的放大同时增强。$a=0$ 时，非零参数没有解；零参数下任意 $x$ 都是解，无法定义唯一的隐式导数。容差必须结合方程的条件性来解释。",
            "The exact solution is $x^*=\\frac{\\theta}{a}$. For any approximate solution, its residual is $a(\\widetilde x-x^*)$, so $|\\widetilde x-x^*|\\le\\frac{\\eta}{a}$. Both parameter sensitivity and residual amplification grow as $a$ approaches zero. At $a=0$, nonzero $\\theta$ gives no solution; zero $\\theta$ leaves every $x$ a solution. There is then no uniquely defined implicit derivative."
          ],
          [
            "导数为 $a$，误差至多 $a\\eta$。",
            "The derivative is $a$, and the error is at most $a\\eta$.",
            false,
            "精确解为 $x^*=\\frac{\\theta}{a}$。近似解的残差等于 $a(\\widetilde x-x^*)$，所以解误差至多 $\\frac{\\eta}{a}$。当 $a$ 趋近零，参数敏感性与残差误差的放大同时增强。$a=0$ 时，非零参数没有解；零参数下任意 $x$ 都是解，无法定义唯一的隐式导数。容差必须结合方程的条件性来解释。",
            "The exact solution is $x^*=\\frac{\\theta}{a}$. For any approximate solution, its residual is $a(\\widetilde x-x^*)$, so $|\\widetilde x-x^*|\\le\\frac{\\eta}{a}$. Both parameter sensitivity and residual amplification grow as $a$ approaches zero. At $a=0$, nonzero $\\theta$ gives no solution; zero $\\theta$ leaves every $x$ a solution. There is then no uniquely defined implicit derivative."
          ]
        ]
      ],
      [
        "q",
        {
          "en": "**Exercise 22.6.** For $d=\\beta Pd+b$, row-stochastic $P$ and $0<\\beta<1$, derive the $K$-term series, its sup-norm error, and a sufficient $K$ for error $\\epsilon$.",
          "zh": "**习题 25.6。** 对 $d=\\beta Pd+b$、行随机矩阵 $P$ 与 $0<\\beta<1$，推导 $K$ 项级数、上确界范数误差及达到 $\\epsilon$ 所需的充分 $K$。"
        },
        [
          [
            "$d_K=\\sum_{k=0}^{K-1}(\\beta P)^kb$，误差至多 $\\frac{\\beta^K\\|b\\|_\\infty}{1-\\beta}$。",
            "$d_K=\\sum_{k=0}^{K-1}(\\beta P)^kb$, with error at most $\\frac{\\beta^K\\|b\\|_\\infty}{1-\\beta}$.",
            true,
            "行随机性意味着 $\\|P\\|_\\infty=1$。每个遗漏项的范数至多为 $\\beta^k\\|b\\|_\\infty$，几何尾和给出上述界。$b$ 非零时，取 $K\\ge\\max\\{0,\\lceil\\frac{\\log[\\frac{\\epsilon(1-\\beta)}{\\|b\\|_\\infty}]}{\\log\\beta}\\rceil\\}$ 即充分；$b=0$ 则所有项均为零。折现因子接近一时，达到同一误差界需要更多项。",
            "Row stochasticity gives $\\|P\\|_\\infty=1$. Bound each omitted term by $\\beta^k\\|b\\|_\\infty$ and sum the geometric tail. If $b\\ne0$, it suffices to take $K\\ge\\max\\{0,\\lceil\\frac{\\log[\\frac{\\epsilon(1-\\beta)}{\\|b\\|_\\infty}]}{\\log\\beta}\\rceil\\}$; if $b=0$, the derivative and approximation are zero. A discount factor close to one slows convergence."
          ],
          [
            "误差为 $\\frac{\\beta}{K}$，与 $b$ 无关。",
            "The error is $\\frac{\\beta}{K}$ regardless of $b$.",
            false,
            "行随机性意味着 $\\|P\\|_\\infty=1$。每个遗漏项的范数至多为 $\\beta^k\\|b\\|_\\infty$，几何尾和给出上述界。$b$ 非零时，取 $K\\ge\\max\\{0,\\lceil\\frac{\\log[\\frac{\\epsilon(1-\\beta)}{\\|b\\|_\\infty}]}{\\log\\beta}\\rceil\\}$ 即充分；$b=0$ 则所有项均为零。折现因子接近一时，达到同一误差界需要更多项。",
            "Row stochasticity gives $\\|P\\|_\\infty=1$. Bound each omitted term by $\\beta^k\\|b\\|_\\infty$ and sum the geometric tail. If $b\\ne0$, it suffices to take $K\\ge\\max\\{0,\\lceil\\frac{\\log[\\frac{\\epsilon(1-\\beta)}{\\|b\\|_\\infty}]}{\\log\\beta}\\rceil\\}$; if $b=0$, the derivative and approximation are zero. A discount factor close to one slows convergence."
          ]
        ]
      ],
      [
        "q",
        {
          "en": "**Exercise 22.7.** For $V(\\theta)=\\max\\{0,\\theta\\}$, find one-sided and directional derivatives at zero. Compare a centered difference with a branch derivative from AD.",
          "zh": "**习题 25.7。** 对 $V(\\theta)=\\max\\{0,\\theta\\}$，求零点的单侧与方向导数，比较中心差分和 AD 返回的分支导数。"
        },
        [
          [
            "左斜率为 0，右斜率为 1；方向导数为 $\\max\\{0,h\\}$。",
            "Left slope 0, right slope 1; the directional derivative is $\\max\\{0,h\\}$.",
            true,
            "零点任意正步长的中心差分均为 $\\frac{1}{2}$，但左右斜率分别为零和一，因此它不是经典导数。AD 会按照程序的平局或分支规则返回某个分支斜率。沿方向 $h$ 的局部政策变化应使用方向导数 $\\max\\{0,h\\}$；单个线性梯度无法同时描述向左和向右的变化。应先明确干预方向，再选择相应导数。",
            "A centered difference at zero is $\\frac{1}{2}$ for every positive step. It is not a classical derivative, since the two one-sided slopes differ. AD follows its tie or branch convention and can return a branch slope. For a local intervention in direction $h$, the valid first-order change is the directional derivative $\\max\\{0,h\\}$; a single linear gradient cannot represent both directions."
          ],
          [
            "中心差分 $\\frac{1}{2}$ 就是唯一导数。",
            "The centered difference $\\frac{1}{2}$ is the unique derivative.",
            false,
            "零点任意正步长的中心差分均为 $\\frac{1}{2}$，但左右斜率分别为零和一，因此它不是经典导数。AD 会按照程序的平局或分支规则返回某个分支斜率。沿方向 $h$ 的局部政策变化应使用方向导数 $\\max\\{0,h\\}$；单个线性梯度无法同时描述向左和向右的变化。应先明确干预方向，再选择相应导数。",
            "A centered difference at zero is $\\frac{1}{2}$ for every positive step. It is not a classical derivative, since the two one-sided slopes differ. AD follows its tie or branch convention and can return a branch slope. For a local intervention in direction $h$, the valid first-order change is the directional derivative $\\max\\{0,h\\}$; a single linear gradient cannot represent both directions."
          ]
        ]
      ],
      [
        "q",
        {
          "en": "**Exercise 22.8.** Differentiate a normalized invariant column vector $\\mu$ of a differentiable irreducible finite-state matrix $P(\\theta)$. Why is normalization required?",
          "zh": "**习题 25.8。** 对可微、不可约有限状态矩阵 $P(\\theta)$ 的归一化不变列向量 $\\mu$ 求导。为什么必须加入归一化？"
        },
        [
          [
            "$(I-P^\\top)\\mu_\\theta=P_\\theta^\\top\\mu$，并满足 $\\mathbf1^\\top\\mu_\\theta=0$。",
            "$(I-P^\\top)\\mu_\\theta=P_\\theta^\\top\\mu$, with $\\mathbf1^\\top\\mu_\\theta=0$.",
            true,
            "分别对 $P^\\top\\mu=\\mu$ 与 $\\mathbf1^\\top\\mu=1$ 求导，就得到所列方程和总质量导数为零的约束。$P$ 的特征值包含一，所以 $I-P^\\top$ 是奇异矩阵。不可约性使零空间为一维。用归一化方程替换一个冗余方程，或求解带边框的线性系统，即可得到唯一的归一化导数。",
            "Differentiate $P^\\top\\mu=\\mu$ and $\\mathbf1^\\top\\mu=1$. The first equation gives the displayed system; the second fixes the derivative of total mass at zero. Since $P$ has eigenvalue one, $I-P^\\top$ is singular. Irreducibility gives a one-dimensional nullspace; replace a redundant equation by the normalization equation, or use a bordered linear system, to recover the unique normalized derivative."
          ],
          [
            "直接求逆 $I-P^\\top$，不必约束总质量。",
            "Invert $I-P^\\top$ directly, without a mass constraint.",
            false,
            "分别对 $P^\\top\\mu=\\mu$ 与 $\\mathbf1^\\top\\mu=1$ 求导，就得到所列方程和总质量导数为零的约束。$P$ 的特征值包含一，所以 $I-P^\\top$ 是奇异矩阵。不可约性使零空间为一维。用归一化方程替换一个冗余方程，或求解带边框的线性系统，即可得到唯一的归一化导数。",
            "Differentiate $P^\\top\\mu=\\mu$ and $\\mathbf1^\\top\\mu=1$. The first equation gives the displayed system; the second fixes the derivative of total mass at zero. Since $P$ has eigenvalue one, $I-P^\\top$ is singular. Irreducibility gives a one-dimensional nullspace; replace a redundant equation by the normalization equation, or use a bordered linear system, to recover the unique normalized derivative."
          ]
        ]
      ]
    ]
  }
]);
window.SE_P["25"].tail = [
  [
    "co",
    "takeaway",
    {
      "zh": "残差 IFT 使用负号，固定点使用正号导数 $(I-D_x T)^{-1}D_\\theta T$。需检查归一化、活跃约束、方程残差与差分稳定性。AD 是求导工具，并不证明识别或全局收敛。",
      "en": "Use residual IFT with its minus sign, and the positive $(I-D_x T)^{-1}D_\\theta T$ derivative for a fixed point. Check normalization, active sets, equation residuals and finite-difference stability. AD is a derivative tool, not proof of identification or global convergence."
    }
  ]
];
