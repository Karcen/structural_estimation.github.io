/* Chapter25 base; p7b appends remaining sections. */
window.SE_P = window.SE_P || {};
window.SE_P["25"] = {
  "sub": {
    "zh": "结构估计在计算上就是最大化一个准则函数，而每一次求值都要先解一个模型。梯度告诉我们该朝哪里走、该走多远；没有梯度，优化器只能靠猜。",
    "en": "Structural estimation is optimization: maximize a criterion whose every evaluation first solves a model. The gradient says where to move and how far; without it the optimizer is guessing."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "前面每一章的估计器，落到计算上都是同一个形状：在参数空间里最大化（或最小化）一个准则 $Q_n(\\theta)$，而准则的每一次求值都要先解一个模型。Rust 的公交引擎要跑 Bellman 迭代；BLP 要反演市场份额；动态博弈要求不动点。梯度告诉你该朝哪走、该走多远。没有梯度，优化器只能靠猜。",
        "en": "Every estimator in the previous chapters has the same computational shape: maximize a criterion $Q_n(\\theta)$ over parameters, where each evaluation first solves a model. Rust’s bus engine runs Bellman iterations; BLP inverts market shares; a dynamic game demands a fixed point. The gradient says which way to move and how far. Without it, the optimizer is guessing."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "问题不是“要不要梯度”，而是“如何廉价地得到它”。本章的主角是可微结构估计：隐函数定理、穿过不动点与穿过优化器的微分、自动微分，以及在光滑性失效时如何补救。",
        "en": "The question is not whether to use gradients but how to obtain them cheaply. This chapter develops differentiable structural estimation: the implicit function theorem, differentiating through fixed points and through the optimizer, automatic differentiation, and what to do when smoothness fails."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "为什么结构估计需要梯度",
        "en": "Why gradients matter for structural estimation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "梯度法利用局部几何。固定记忆 L-BFGS 适用于大型平滑问题，但没有普遍超线性速率；局部 Newton 速率需正则 Hessian 与精确导数。无梯度法也有自己的假设，没有一般 O(d²) 进展规律。",
            "en": "Gradient methods use local geometry. Fixed-memory L-BFGS is useful for large smooth problems but has no universal superlinear rate; local Newton rates need a regular Hessian and accurate derivatives. Gradient-free methods have their own assumptions and no general O(d²) progress law."
          }
        ],
        [
          "p",
          {
            "zh": "求梯度的三种途径代价差别悬殊。**有限差分**：前向每参数多一次函数求值，中心差分多两次；$d$ 个参数要 $O(d)$ 次模型求解，还带来 $h$（前向）或 $h^2$（中心）的截断误差与随 $h\\to0$ 增长的舍入误差。**解析梯度**：$O(1)$ 次模型求解，但推导费力。**自动微分（AD）**：对计算图机械应用链式法则，反向模式一次反向约一个小常数倍的前向。",
            "en": "Three routes to a gradient differ sharply in cost. Finite differences: forward needs one extra evaluation per parameter, central needs two, so a full gradient costs $O(d)$ model solves, plus truncation error of order $h$ (forward) or $h^2$ (central) and roundoff that grows as $h\\to0$. Analytic gradients: $O(1)$ model solves but real derivation effort. Automatic differentiation: the chain rule applied mechanically to the computation graph; reverse mode costs a small constant multiple of one forward pass."
          }
        ],
        [
          "eq",
          "\\hat\\theta = \\argmax_{\\theta\\in\\Theta} Q_n(\\theta)",
          "结构估计的统一计算形状",
          "The common computational shape of structural estimation"
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "20 参数中心差分梯度可能需要 40 次扰动求解。实际 AD 速度取决于容差、编译、内存、微分规则与重复使用分解；数值加速需在实际模型上测量。",
            "en": "A 20-parameter central-difference gradient can require 40 perturbed solves. Actual AD speed depends on solve tolerances, compilation, memory, derivative rules and reused factorizations; a numerical speedup must be benchmarked on the implemented model."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "20 参数中心差分梯度可能需要 40 次扰动求解。实际 AD 速度取决于容差、编译、内存、微分规则与重复使用分解；数值加速需在实际模型上测量。",
            "en": "A 20-parameter central-difference gradient can require 40 perturbed solves. Actual AD speed depends on solve tolerances, compilation, memory, derivative rules and reused factorizations; a numerical speedup must be benchmarked on the implemented model."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "20 参数中心差分梯度可能需要 40 次扰动求解。实际 AD 速度取决于容差、编译、内存、微分规则与重复使用分解；数值加速需在实际模型上测量。",
            "en": "A 20-parameter central-difference gradient can require 40 perturbed solves. Actual AD speed depends on solve tolerances, compilation, memory, derivative rules and reused factorizations; a numerical speedup must be benchmarked on the implemented model."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "隐函数定理",
        "en": "The implicit function theorem"
      },
      "bl": [
        [
          "p",
          {
            "zh": "许多结构模型的内生对象 $x$ 由方程 $F(x,\\theta)=0$ 隐式定义，而非显式公式：供需均衡价格、BLP 的份额反演、动态规划的值函数、纳什均衡的策略，都是如此。要对准则关于 $\\theta$ 求导，需要在解 $x^*(\\theta)$ 处的 $\\frac{dx^*}{d\\theta}$。隐函数定理（IFT）免去重解系统即可给出它。",
            "en": "Many structural models define an endogenous object $x$ implicitly by $F(x,\\theta)=0$ rather than by a formula: the equilibrium price, the BLP share inversion, the dynamic-programming value function, and a Nash strategy profile are all of this form. To differentiate the criterion in $\\theta$ one needs $\\frac{dx^*}{d\\theta}$ at the solution $x^*(\\theta)$. The implicit function theorem delivers it without re-solving the system."
          }
        ],
        [
          "eq",
          "\\frac{dx^*}{d\\theta} = -\\left(\\frac{\\partial F}{\\partial x}\\right)^{-1}\\frac{\\partial F}{\\partial \\theta}",
          "IFT 导数：解一次线性系统即可",
          "The IFT derivative: one linear solve"
        ],
        [
          "p",
          {
            "zh": "设 $F:\\mathbb{R}^n\\times\\mathbb{R}^d\\to\\mathbb{R}^n$ 在 $(x^*,\\theta^*)$ 附近连续可微、$F(x^*,\\theta^*)=0$，且 Jacobian $\\frac{\\partial F}{\\partial x}$ 在该点非奇异。则存在邻域内连续可微的隐函数 $x^*(\\theta)$，其导数即上式——两个 Jacobian 都在解点取值。关键是：一旦解 $x^*$ 到手，敏感性只需解一个系数矩阵为 $\\frac{\\partial F}{\\partial x}$ 的线性系统。",
            "en": "If $F:\\mathbb{R}^n\\times\\mathbb{R}^d\\to\\mathbb{R}^n$ is continuously differentiable near $(x^*,\\theta^*)$ with $F(x^*,\\theta^*)=0$ and the Jacobian $\\frac{\\partial F}{\\partial x}$ nonsingular there, a continuously differentiable implicit function $x^*(\\theta)$ exists with the derivative above — both Jacobians evaluated at the solution. Once $x^*$ is in hand, the sensitivity costs a single linear solve whose coefficient matrix is $\\frac{\\partial F}{\\partial x}$."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "BLP 反演使用 $F(\\delta,\\theta)=s(\\delta,\\theta)-\\hat s=0$ 及 $d\\delta/d\\theta=-s_\\delta^{-1}s_\\theta$。份额 Jacobian $s_\\delta$ 微分平均效用，价格导数还需价格载荷及效用对价格的依赖。",
              "en": "BLP inversion uses $F(\\delta,\\theta)=s(\\delta,\\theta)-\\hat s=0$ and $d\\delta/d\\theta=-s_\\delta^{-1}s_\\theta$. The share Jacobian $s_\\delta$ differentiates mean utilities; price derivatives additionally require the price loading and any dependence of utility on price."
            },
            {
              "zh": "**Rust：** $F(V,\\theta)=V-T_\\theta(V)$，所以 $dV^*/d\\theta=(I-D_V T)^{-1}D_\\theta T$，固定点导数为正号。不能把非线性 Bellman 映射当作乘 $V$ 的矩阵。",
              "en": "**Rust:** $F(V,\\theta)=V-T_\\theta(V)$. Hence $dV^*/d\\theta=(I-D_V T)^{-1}D_\\theta T$, with a positive fixed-point sign. The nonlinear Bellman map must not be treated as a matrix multiplying $V$."
            },
            {
              "zh": "**纳什均衡**：$F(\\sigma,\\theta)=\\sigma-\\text{BR}(\\sigma,\\theta)=0$；最佳反应光滑时 IFT 直接适用，Markov 完美均衡可把策略与值函数联合写成一个固定点系统后套用。",
              "en": "**Nash equilibrium**: $F(\\sigma,\\theta)=\\sigma-\\text{BR}(\\sigma,\\theta)=0$; with smooth best responses the IFT applies directly, and a Markov-perfect equilibrium generalizes it to the jointly stacked fixed-point system."
            }
          ]
        ],
        [
          "p",
          {
            "en": "IFT requires a nonsingular residual Jacobian on an isolated smooth solution branch. Large conditioning measures equilibrium sensitivity and numerical instability; it does not alone establish weak parameter identification. Identification requires the observation or moment map. Active-set changes and bifurcations need separate one-sided or branch analysis.",
            "zh": "IFT 要求孤立光滑解分支上的残差 Jacobian 非奇异。差条件反映均衡敏感性及数值不稳定，本身不能建立参数弱识别；识别需观测或矩映射。活跃集合变化及分岔需单侧或分支分析。"
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "穿过不动点的微分",
        "en": "Differentiating through fixed points"
      },
      "bl": [
        [
          "p",
          {
            "zh": "固定点方程 $x=T(x,\\theta)$ 遍布结构估计：BLP 收缩、动态规划的值迭代、异质主体模型的分布不动点。对 $\\theta$ 求导需要 $x^*=T(x^*,\\theta)$ 处的 $\\frac{dx^*}{d\\theta}$。两种策略：穿过迭代的前向微分，和对残差 $F(x,\\theta)=x-T(x,\\theta)=0$ 应用 IFT。",
            "en": "The fixed-point equation $x=T(x,\\theta)$ appears everywhere in structural estimation: the BLP contraction, value-function iteration in dynamic programming, the distributional fixed point in heterogeneous-agent models. Differentiating the estimator needs $\\frac{dx^*}{d\\theta}$ where $x^*=T(x^*,\\theta)$. Two strategies: forward differentiation through the iteration, and the IFT applied to the residual $F(x,\\theta)=x-T(x,\\theta)=0$."
          }
        ],
        [
          "eq",
          "\\frac{dx^*}{d\\theta} = \\left(I-\\frac{\\partial T}{\\partial x}\\Big|_{x^*}\\right)^{-1}\\frac{\\partial T}{\\partial \\theta}\\Big|_{x^*}",
          "不动点的 IFT 形式",
          "The IFT form for a fixed point"
        ],
        [
          "ul",
          [
            {
              "en": "Forward sensitivity runs $J_{\\text{next}}=D_x T\\,J+D_\\theta T$ alongside the primal iteration. Each parameter direction is an $n$-dimensional tangent vector when the state has $n$ coordinates. Cost depends on Jacobian-vector products, sparsity, parameter dimension and how convergence is tested.",
              "zh": "前向敏感性在原迭代旁运行 $J_{\\text{next}}=D_x T\\,J+D_\\theta T$。状态有 $n$ 坐标时，每个参数方向是 $n$ 维切向量。成本取决于 Jacobian 向量乘、稀疏性、参数维数及收敛检查。"
            },
            {
              "zh": "**反向展开**：对从 $x^{(0)}$ 到 $x^{(K)}$ 的展开迭代反向传播，每反向 $O(1)$ 参数，但内存 $O(K)$——$K=1000$ 的高维 $x$ 可能占 GB 级内存。补救：梯度检查点（重算部分中间量）与截断反向传播（只展开最后 $K’$ 步）。",
              "en": "**Reverse-mode unrolling**: backpropagate through the unrolled iteration $x^{(0)}\\dots x^{(K)}$; cost $O(1)$ in parameters per backward pass but $O(K)$ memory — $K=1000$ with high-dimensional $x$ can mean gigabytes. Remedies: gradient checkpointing (recompute some intermediates) and truncated backprop (unroll only the last $K’$ steps)."
            },
            {
              "zh": "**深度均衡（IFT）**：只用收敛点 $x^*$ 与 $T$ 在 $x^*$ 的 Jacobian，内存 $O(1)$ 于迭代次数；线性系统可用 Neumann 级数 $v=\\sum_{k=0}^{\\infty}(\\frac{\\partial T}{\\partial x})^k\\frac{\\partial T}{\\partial\\theta}\\,u$ 迭代求解，$\\frac{\\partial T}{\\partial x}$ 的谱半径小于 1（收缩）时收敛。",
              "en": "**Deep equilibrium (IFT)**: use only the converged point $x^*$ and the Jacobians of $T$ there; memory $O(1)$ in iterations. The linear system is solvable by the Neumann series $v=\\sum_{k=0}^{\\infty}(\\frac{\\partial T}{\\partial x})^k\\frac{\\partial T}{\\partial\\theta}\\,u$, which converges when the spectral radius of $\\frac{\\partial T}{\\partial x}$ is below 1 (contraction)."
            }
          ]
        ],
        [
          "co",
          "intuition",
          {
            "zh": "三者的取舍：展开反向实现最省力（AD 自动完成）但内存随迭代增长；前向模式内存小但随参数数线性增长；深度均衡内存最优但要解一个线性系统。收缩越慢（谱半径越接近 1），Neumann 级数收敛越慢，与 Bellman 算子残差界 $\\frac{r}{1-\\kappa}$ 的直觉一致。",
            "en": "The trade-off: unrolled reverse mode is the least work to implement (AD does it) but memory grows with iterations; forward mode is memory-light but grows linearly in parameters; deep equilibrium is memory-optimal but requires a linear solve. The slower the contraction (spectral radius near 1), the slower the Neumann series — matching the Bellman residual bound $\\frac{r}{1-\\kappa}$."
          }
        ],
        [
          "p",
          {
            "zh": "平稳分布存在单位特征值，I−Qᵀ 因而奇异。需施加总质量一及导数零和，并在孤立平稳分布条件下求归一化系统。普通未归一化不动点 IFT 在此无效。",
            "en": "Stationary distributions have a unit eigenvalue, so I−Qᵀ is singular. Impose total mass one and zero-sum derivatives, then solve the normalized system under an isolated stationary distribution. Ordinary unnormalized fixed-point IFT is invalid there."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "穿过优化器的微分",
        "en": "Differentiating through the optimizer"
      },
      "bl": [
        [
          "p",
          {
            "zh": "许多结构模型要把一个优化问题作为模型求解的一部分：厂商选投入最大化利润、消费者选束最大化效用、MPEC 把嵌套不动点改写为带 Bellman 约束的约束优化。于是准则依赖优化问题的解 $x^*(\\theta)$，求梯度要“穿过优化器”。包络定理与 KKT 条件正是为此。",
            "en": "Many structural models solve an optimization problem as part of the model: a firm chooses inputs to maximize profit, a consumer chooses a bundle to maximize utility, MPEC reformulates the nested fixed point as constrained optimization with the Bellman equation as a constraint. The criterion then depends on the solution $x^*(\\theta)$, and the gradient must differentiate through the optimizer. The envelope theorem and KKT conditions are the tools."
          }
        ],
        [
          "eq",
          "\\frac{dV}{d\\theta} = \\frac{\\partial f}{\\partial\\theta}\\Big|_{x=x^*(\\theta)}, \\qquad V(\\theta)=\\min_x f(x,\\theta)",
          "包络定理：最优值对参数的导数 = 偏导数",
          "Envelope theorem: the derivative of the optimal value is the partial derivative"
        ],
        [
          "p",
          {
            "en": "For a smooth unconstrained interior optimum, $f_x=0$ removes the optimizer’s indirect contribution to the value derivative. With equality constraints $g(x,\\theta)=0$ and $L=f+\\lambda^\\top g$, the constrained envelope is $V_\\theta=f_\\theta+\\lambda^\\top g_\\theta$ under regularity. Parameter-independent constraints remove their explicit term; inequalities require an appropriate active-set and multiplier treatment.",
            "zh": "平滑无约束内点最优时，$f_x=0$ 去除优化器对价值导数的间接贡献。带等式约束 $g(x,\\theta)=0$ 且 $L=f+\\lambda^\\top g$ 时，规则条件下包络为 $V_\\theta=f_\\theta+\\lambda^\\top g_\\theta$。参数无关约束去除显式项，不等式则需正确活跃集合及乘子处理。"
          }
        ],
        [
          "ul",
          [
            {
              "en": "The equality KKT residual stacks $\\nabla_x L=0$ and $g=0$. Differentiation solves a bordered system only when its Jacobian is nonsingular, with an isolated solution and suitable constraint qualification/second-order conditions. Inequalities also require stable active-set conditions or a generalized derivative. KKT equations alone do not guarantee unique sensitivities.",
              "zh": "等式 KKT 残差叠加 $\\nabla_x L=0$ 与 $g=0$。只有边界系统 Jacobian 非奇异、解孤立且满足适当约束资格及二阶条件时，微分才给可解带边系统。不等式还需稳定活跃集合或广义导数，KKT 方程本身不保证唯一敏感性。"
            },
            {
              "en": "MPEC makes the Bellman residual an explicit constraint while optimizing value and parameters jointly. Its multipliers measure local criterion sensitivity to relaxing that constraint. Their size also depends on normalization; it is not a parameter-identification statistic.",
              "zh": "MPEC 将 Bellman 残差作为显式约束，联合优化价值与参数。乘子衡量放松约束的局部准则敏感性，也依赖归一化，不能当作参数识别统计量。"
            },
            {
              "zh": "**可微二次规划层**：$f(x,\\theta)=\\frac{1}{2} x^{\\prime}Q(\\theta)x+p(\\theta)^{\\prime}x$、约束线性时，KKT 关于 $(x,\\lambda)$ 线性，$\\frac{dx^*}{d\\theta}$ 与 $\\frac{d\\lambda^*}{d\\theta}$ 可用解 $x^*$ 的同一次分解得到。",
              "en": "**Differentiable QP layer**: for $f(x,\\theta)=\\frac{1}{2} x^{\\prime}Q(\\theta)x+p(\\theta)^{\\prime}x$ with linear constraints, the KKT conditions are linear in $(x,\\lambda)$, so $\\frac{dx^*}{d\\theta}$ and $\\frac{d\\lambda^*}{d\\theta}$ come from the same factorization used to compute $x^*$."
            }
          ]
        ],
        [
          "co",
          "takeaway",
          {
            "en": "Envelope and KKT equations can supply first- and second-order solution sensitivities under their regularity conditions. Quadratic outer Newton convergence additionally needs a suitable smooth objective, nonsingular curvature, a close enough start and sufficiently accurate steps. Obtaining a derivative does not guarantee that rate.",
            "zh": "包络及 KKT 方程在规则条件下可提供一阶与二阶解敏感性。外层 Newton 二次收敛还需适当光滑准则、非奇异曲率、足够近初值及精确步骤。获得导数并不保证该速率。"
          }
        ]
      ]
    }
  ],
  "tail": []
};
