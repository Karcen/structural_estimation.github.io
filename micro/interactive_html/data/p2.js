/* data/p2.js — Part II · Ch.03: What the fare record can identify; Ch.04: How the model listens to data.
   Defines window.SE_P["03"] and window.SE_P["04"]. Both live in this file;
   a rewrite that keeps only one of them silently erases the other chapter. */window.SE_P = window.SE_P || {};
window.SE_P["03"] = {
  "sub": {
    "zh": "同一个票价点，为什么能通过无数条需求曲线？区分“识别”与“估计”：先问总体映射，再谈样本规则。",
    "en": "One fare point admits infinitely many demand curves. Separate identification from estimation: ask about the population mapping before touching a sample rule."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "到 1975 年，湾区快速交通（BART）已经从一项被提议的备选方案，变成一个被观测到的选择。",
        "en": "By 1975, Bay Area Rapid Transit had moved from a proposed alternative to an observed choice."
      }
    ],
    [
      "lead",
      {
        "zh": "第二章留下一个张力：模型对 BART 份额的预测接近观测值（6.4% vs 6.2%），对整体公交份额却差得更远（21.3% vs 18.4%）。这个差异属于“总体问题”——在估计之前就该问：1972 年之前的那份记录，究竟把通勤行为的哪些特征钉死了？又有多少特征其实是从分析者的假设里进来的？本章把这个问题做成一套精确的语言。",
        "en": "Chapter 2 left a tension: the model predicted BART’s share closely (6.4% vs. 6.2%) while missing total transit more widely (21.3% vs. 18.4%). That gap is a population question — before estimation, ask: what did the pre-BART record actually pin down about travel behavior, and how much entered through the analyst’s restrictions? This chapter builds the precise language for that question."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "观察等价：起点",
        "en": "Observational equivalence is the starting point"
      },
      "bl": [
        [
          "co",
          "formal",
          {
            "zh": "记 $e^0$ 为观测到的政策环境，$P_0$ 为其可观测量的总体分布，$\\mathcal A$ 为维持假设集。结构 $\\theta$ 与假设在 $e^0$ 下诱导分布 $P_{\\theta,e^0}^{\\mathcal A}$。两个结构 $\\theta_1,\\theta_2$ 称为**观察等价**，若 $P_{\\theta_1,e^0}^{\\mathcal A}=P_{\\theta_2,e^0}^{\\mathcal A}$。识别集是 $\\Theta_I(P_0;\\mathcal A)=\\{\\theta: P_{\\theta,e^0}^{\\mathcal A}=P_0\\}$。",
            "en": "Let $e^0$ be the observed policy environment, $P_0$ the population distribution of its observables, $\\mathcal A$ the maintained assumptions. A structure $\\theta$ with assumptions induces $P_{\\theta,e^0}^{\\mathcal A}$ in $e^0$. Two structures are **observationally equivalent** when $P_{\\theta_1,e^0}^{\\mathcal A}=P_{\\theta_2,e^0}^{\\mathcal A}$. The identified set is $\\Theta_I(P_0;\\mathcal A)=\\{\\theta: P_{\\theta,e^0}^{\\mathcal A}=P_0\\}$. Point identification means this set is a singleton."
          }
        ],
        [
          "p",
          {
            "zh": "总体数据能做且只能做一件事：把数据生成结构所在的**观察等价类**定位出来。它无法在该类内部二选一。换一个假设就换一个集合——加一条限制 $A_1$ 会使 $\\Theta_I$ 缩小，但“更小”不是“更可信”的证据，它只记录这条前提的识别力量。",
            "en": "Population data can do exactly one thing: locate the observational-equivalence class containing the DGP. They cannot choose within it. A different assumption means a different set — adding a restriction shrinks $\\Theta_I$, but smaller is not evidence of credibility; it records the identifying force of that premise."
          }
        ],
        [
          "p",
          {
            "zh": "点识别分**局部**与**全局**。局部识别排除 $\\theta_0$ 邻域内的等价值；全局识别排除整个 $\\Theta$ 内的等价值。非线性映射或对称性可能制造“远处的”等价解，这正是两者区分的意义。",
            "en": "Point identification is local or global. Local rules out equivalent values near $\\theta_0$; global rules them out over all of $\\Theta$. Symmetry or nonlinearity can create distant equivalent solutions — that is why the distinction matters."
          }
        ],
        [
          "co",
          "why",
          {
            "zh": "政策目标需要的可能少于完整参数向量。设 $\\tau(\\theta,e^1)$ 是新环境中的结果，其识别集是 $\\mathcal T_I(e^1;P_0,\\mathcal A)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0;\\mathcal A)\\}$。目标 $\\tau$ 点识别 ⟺ 它在识别集上取常值。**先问目标，再问参数。**",
            "en": "The policy target may need less than the whole parameter vector. For an outcome $\\tau(\\theta,e^1)$ in $e^1$, its identified set is $\\mathcal T_I(e^1;P_0,\\mathcal A)=\\{\\tau(\\theta,e^1):\\theta\\in\\Theta_I(P_0;\\mathcal A)\\}$. The target is point identified iff it is constant on $\\Theta_I$. **Ask about the target first, parameters second.**"
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "一个票价点，没有斜率",
        "en": "A fare point with no slope"
      },
      "bl": [
        [
          "co",
          "intuition",
          {
            "zh": "二元 logit 设定 $s(p)=\\Lambda(\\alpha-\\beta p)$，$\\beta>0$。基线票价归一 $p^0=1$，观测份额 $s(1)=0.5$。因为 $\\Lambda(0)=0.5$，观测只给出 $\\alpha=\\beta$ 这一条“等价线”。结构 L $(0.5,0.5)$ 与结构 H $(2,2)$ 都精确复现基线份额；在 $p^1=2$ 处却给出相反的收入结论。",
            "en": "Consider binary logit $s(p)=\\Lambda(\\alpha-\\beta p)$, $\\beta>0$, baseline fare $p^0=1$ with $s(1)=0.5$. Since $\\Lambda(0)=0.5$, the observation only pins $\\alpha=\\beta$ — an “equivalence line”. Structures L $(0.5,0.5)$ and H $(2,2)$ both reproduce the baseline share exactly, yet give opposite receipt predictions at $p^1=2$."
          }
        ],
        [
          "p",
          {
            "zh": "这不是四舍五入的误差，也没有哪条曲线把观测点拟合得更好——两条曲线只在记录沉默的地方分道扬镳。样本量在同一票价上再大，也消不掉这个总体歧义。",
            "en": "This is not rounding error, and neither curve fits the observed point better. The curves diverge exactly where the record is silent. No increase in sample size at the same single fare removes this population ambiguity."
          }
        ],
        [
          "eq",
          "s_L(2)=\\Lambda(0.5-0.5\\times2)=\\Lambda(-0.5)\\approx0.3775,\\qquad s_H(2)=\\Lambda(2-2\\times2)=\\Lambda(-2)\\approx0.1192",
          "结构 L 与 H 在票价翻倍时的份额预测",
          "Predicted shares under structures L and H at a doubled fare"
        ],
        [
          "p",
          {
            "zh": "把潜在乘客数归一为 1，预期收入 $R(p)=p\\,s(p)$：结构 L 给出 $R(2)\\approx0.7551$（收入上升），结构 H 给出 $R(2)\\approx0.2384$（收入下降）。$\\alpha-\\beta$ 被识别了，两个系数没有；票价翻倍的结果因此不被点识别。",
            "en": "With one potential rider as market size, expected receipts $R(p)=p\\,s(p)$: L implies $R(2)\\approx0.7551$ (receipts rise), H implies $R(2)\\approx0.2384$ (receipts fall). The index $\\alpha-\\beta$ is identified; the two coefficients are not — so the doubled-fare outcome is not point identified."
          }
        ],
        [
          "vis",
          "curveThroughPoint",
          {
            "zh": "穿过同一点的曲线族：滑动 $\\beta$（等价线上 $\\alpha=\\beta$）观察份额与收入预测",
            "en": "A family of curves through one point: slide $k$ along the equivalence line $\\alpha=\\beta=k$ and watch share & receipt predictions"
          },
          {
            "note": {
              "zh": "人工示例：数值只为说明“一个观测点无法识别斜率”，不代表任何真实公交系统（与书内 ch01–ch03 的 Artificial example 标签一致）。",
              "en": "Artificial example: numbers illustrate that one observation cannot identify a slope; they describe no real transit system (consistent with the textbook labels)."
            }
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**识别 $\\ne$ 估计 $\\ne$ 数值**。识别是“总体映射是否一对一”；估计是“用样本规则逼近”；数值是“代码算出了什么”。同一个 $P_0$ 下识别失败，换任何优化器都救不回来。",
            "en": "**Identification $\\ne$ estimation $\\ne$ computation.** Identification is whether the population map is one-to-one; estimation is the sample rule approximating it; computation is what the code returns. If identification fails at the population level, no optimizer can fix it."
          }
        ],
        [
          "co",
          "prereq",
          {
            "zh": "第二个外生票价点能在二元 logit 规格内分离 $\\alpha,\\beta$——但前提是票价变化没有夹带未记录的服务质量变化。若真实效用是 $U^*=\\alpha-\\beta p+\\gamma q+\\varepsilon$ 而 $q$ 与票价同动却被省略，两个价格点同样无法识别 $\\beta$。缺的是**排除性变化**：一种移动票价、却不进入未观测效用成分的变异来源。",
            "en": "A second exogenous fare point separates $\\alpha$ and $\\beta$ within binary logit — provided the fare change carries no unrecorded service-quality change. If true utility is $U^*=\\alpha-\\beta p+\\gamma q+\\varepsilon$ and $q$ moves with fare but is omitted, two price points still fail to identify $\\beta$. What is missing is exclusionary variation: a source that moves fare without entering the unobserved utility component."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "归一化去除冗余表示，而非经济歧义",
        "en": "Normalization removes representation, not economic ambiguity"
      },
      "bl": [
        [
          "p",
          {
            "zh": "离散选择只揭示效用比较，不揭示零点与单位。对 $U_i^*=X_i^{\\top}\\beta+\\varepsilon_i,\\;Y_i=\\ind\\{U_i^*\\ge0\\}$，把潜在效用的两项同乘 $c>0$，每个选择都不变。",
            "en": "Discrete choice reveals utility comparisons, not an origin or a unit. In $U_i^*=X_i^{\\top}\\beta+\\varepsilon_i,\\;Y_i=\\ind\\{U_i^*\\ge0\\}$, scaling both terms of latent utility by $c>0$ leaves every choice unchanged."
          }
        ],
        [
          "deriv",
          [
            [
              "(\\beta,F_\\varepsilon)\\ \\text{与}\\ (c\\beta,F_{c\\varepsilon})\\ \\text{诱导相同的条件选择概率}",
              "要证：两类“表示”给出同样的行为。",
              "Claim: the two representations give identical behavior."
            ],
            [
              "\\Prb(X^{\\top}\\beta+\\varepsilon\\ge0)=\\Prb(cX^{\\top}\\beta+c\\varepsilon\\ge0)",
              "事件 ${X^{\\top}\\beta+\\varepsilon\\ge0}$ 与 ${cX^{\\top}\\beta+c\\varepsilon\\ge0}$ 是**同一个事件**：$c>0$ 不改变不等号方向。",
              "The events are identical because $c>0$ preserves the inequality."
            ],
            [
              "\\therefore\\ \\Prb(Y=1\\mid X)=(\\beta,F_\\varepsilon)\\text{ 表示下}=(c\\beta,F_{c\\varepsilon})\\text{ 表示下}",
              "条件概率逐点相同 —— 正尺度不变性得证。",
              "Conditional probabilities coincide at every $X$ — positive scale invariance."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "在所维持的 logistic 分布族内固定正尺度，是选择潜在效用单位。选择 logistic 的分布形状属于实质性限制，不能由尺度归一化证明。工具独立性同样是识别假设。静态 MNL 中，同一个体的公共效用平移不改变选择，因此备选常数相对参照项度量。",
            "en": "Fixing a positive scale within a maintained logistic family chooses the latent-utility unit. Selecting the logistic distributional shape is a substantive restriction; it is not justified by scale normalization. Instrument independence is likewise an identifying assumption. In static MNL, a common person-specific utility shift leaves choices unchanged, so alternative constants are measured relative to a reference."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**归一化 $\\ne$ 识别假设**。判定法：换坐标约定，再把估计映射回原始经济单位——选择概率与正确定义的政策目标应保持不变。若弹性或福利变了，说明“无害的归一化”偷偷携带了经济内容。",
            "en": "**Normalization $\\ne$ an identifying assumption.** Test: change the coordinate convention and map estimates back to original units — probabilities and properly defined targets must stay fixed. If an elasticity or welfare result moves, the “harmless” normalization carried economic content."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "秩与反演：分离的来源",
        "en": "Rank and inversion reveal the source of separation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "许多识别论证把可观测分布压缩成一个总体对象 $q_0\\in\\R^m$，模型给出映射 $q_0=Q(\\theta):\\Theta\\subseteq\\R^k\\to\\R^m$。识别问题 = 方程 $Q(\\theta)=q_0$ 有多少个解。",
            "en": "Many identification arguments compress the observable distribution into a population object $q_0\\in\\R^m$, with model map $q_0=Q(\\theta):\\Theta\\subseteq\\R^k\\to\\R^m$. Identification asks how many solutions solve $Q(\\theta)=q_0$."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "若 $\\Theta$ 开、$Q$ 在 $\\theta_0$ 附近连续可微且 Jacobian $J_Q(\\theta_0)\\in\\R^{m\\times k}$ 满足 $\\mathrm{rank}\\,J_Q(\\theta_0)=k$（**满列秩**），则存在 $\\theta_0$ 的邻域，其中 $Q(\\theta)=Q(\\theta_0)$ 有唯一解。这是**局部**且**充分**的条件：$Q(\\theta)=\\theta^3$ 在 0 处导数消失却全局一对一——秩只是诊断，不是定义。",
            "en": "If $\\Theta$ is open, $Q$ is $C^1$ near $\\theta_0$, and the Jacobian $J_Q(\\theta_0)\\in\\R^{m\\times k}$ has $\\mathrm{rank}\\,J_Q(\\theta_0)=k$ (**full column rank**), then a neighborhood of $\\theta_0$ exists in which $Q(\\theta)=Q(\\theta_0)$ has a unique solution. This is local and sufficient only: $Q(\\theta)=\\theta^3$ is globally one-to-one with a zero derivative at 0. Rank is a diagnostic, not the definition."
          }
        ],
        [
          "p",
          {
            "zh": "更直接的是**显式反演**：若 $\\theta=R(q_0)$，则任何生成 $q_0$ 的结构都必须给出同一个 $R(q_0)$。第二章的同质份额反演 $\\delta_j=\\log s_j-\\log s_0$ 正是这种形式；后面章节会对市场份额、出价与条件选择概率用同一逻辑。",
            "en": "More direct is an **explicit inversion**: if $\\theta=R(q_0)$, any structure generating $q_0$ must yield the same $R(q_0)$. Ch.2’s share inversion $\\delta_j=\\log s_j-\\log s_0$ has exactly this form; later chapters apply the same logic to market shares, bids, and CCPs."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "排除、相关性与支持",
        "en": "Exclusion, relevance, and support"
      },
      "bl": [
        [
          "p",
          {
            "zh": "线性 IV 模型 $Y=\\beta X+U$，$\\E[ZU]=0$。乘 $Z$ 取期望得 $\\E[ZY]=\\beta\\E[ZX]$，于是 $\\beta=\\frac{\\E[ZY]}{\\E[ZX]}$。分子与分母做两件不同的事：**排除/外生性**让 $Z$ 与结构冲击无关；**相关性**让 $Z$ 真的推动 $X$。强第一阶段救不了坏的排除限制；可信的排除若无第一阶段也识别不了 $\\beta$。",
            "en": "In the linear IV model $Y=\\beta X+U$ with $\\E[ZU]=0$, multiply by $Z$ and take expectations: $\\E[ZY]=\\beta\\E[ZX]$, so $\\beta=\\frac{\\E[ZY]}{\\E[ZX]}$. Numerator and denominator do two different jobs: **exclusion/exogeneity** keeps $Z$ out of the structural shock; **relevance** makes $Z$ move $X$. A strong first stage cannot defend a bad exclusion; a credible exclusion with no first stage identifies nothing."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "交通价格就是教材级警示：对意外高需求做出的票价调整相对需求冲击是内生的；与更频繁服务捆绑的票价变化违反“服务质量不入效用”的排除；机构规则可能提供有用变异，但必须只通过设定渠道影响客流。",
            "en": "Transit fares illustrate the point: a fare set in response to unexpectedly high demand is endogenous; a fare bundled with more frequent service violates exclusion; an institutional rule may supply variation, but only through the specified channel."
          }
        ],
        [
          "p",
          {
            "zh": "**支持**设另一条边界。设 $\\mathcal X_0$ 为观测环境中状态与政策变量的支撑，$\\mathcal X_1(\\theta)$ 为政策可达的状态。若 $\\mathcal X_1$ 的实质部分落在 $\\mathcal X_0$ 之外，就存在**反事实支持缺口**：计算在数据未约束的区域里进行，logit 公式在那里给出数字，但**公式提供了外推**。",
            "en": "**Support** draws another boundary. Let $\\mathcal X_0$ be the support of states/policies observed and $\\mathcal X_1(\\theta)$ the states a proposed policy can reach. If a consequential part of $\\mathcal X_1$ lies outside $\\mathcal X_0$, there is a **counterfactual support gap**: the calculation uses behavior outside the region disciplined by data — the logit formula supplies the extrapolation."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**供需系统**：$Q^d=\\alpha_d-\\beta P+\\gamma Z_d+U_d$，$Q^s=\\alpha_s+\\delta P+\\lambda Z_s+U_s$，$Q^d=Q^s$。均衡点的 $(P,Q)$ 相关不能识别任何一条斜率；排除于需求（demand）的成本移动者可以描出需求曲线，反之亦然。",
            "en": "**Supply–demand system**: observed equilibrium correlation between $P$ and $Q$ identifies neither slope; a cost shifter excluded from demand traces the demand curve, and a demand shifter excluded from supply traces supply."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "平坦的准则：三种不同的病因",
        "en": "When a flat criterion sends the wrong diagnosis"
      },
      "bl": [
        [
          "p",
          {
            "zh": "似然或矩准则看起来平坦，原因有三，治法各异：**(1) 总体非识别**——不同结构诱导同一分布；要靠排除限制或新变异。**(2) 弱识别**——总体映射只在被观测的方向上勉强分开；换更大的样本或更佳支持。**(3) 数值平坦**——实现的准则、导数或求解器无法分辨精确总体问题里存在的差异；重定标、收紧内层求解、导数检查或换算法。三者不能互相替代。",
            "en": "A likelihood or moment criterion can look flat for three reasons with different cures: **(1) population nonidentification** — distinct structures induce the same distribution; need exclusion or new variation. **(2) weak identification** — the population map barely separates in the available direction; need more or better-placed data. **(3) numerical flatness** — the implemented criterion cannot resolve differences the exact problem contains; rescale, tighten inner solves, check derivatives, change algorithm. None substitutes for another."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "**样本 Hessian 不证明总体识别**（一个样本、一个参数化、一次数值求值）；**多起点收敛也不证明全局识别**（可能是编码错误或非凸准则）。总体映射必须单独检查。",
            "en": "A **sample Hessian does not prove population identification** (one sample, one parameterization, one numerical evaluation), and **multistart agreement does not prove global identification** (could be a coding error or nonconvexity). The population map must be examined separately."
          }
        ],
        [
          "q",
          {
            "zh": "一个软件返回了唯一的最优点。下列哪种情况最能说明“识别仍未解决”？",
            "en": "Software returns a unique optimum. Which situation best shows identification is still unresolved?"
          },
          [
            [
              "它来自平坦得无法分辨任何方向的准则",
              "The criterion is too flat to resolve any direction",
              false,
              "数值平坦也要处理，但它不是识别问题本身。",
              "Numerical flatness needs fixing too, but it is not an identification problem per se."
            ],
            [
              "两条不同的结构曲线在观测分布下完全重合",
              "Two distinct structures induce exactly the same observed distribution",
              true,
              "这正是总体非识别：$\\Theta_I(P_0)$ 含多个元素；换成更大样本也不会消失。",
              "That is population nonidentification: $\\Theta_I(P_0)$ has several elements; more data will not remove it."
            ],
            [
              "优化器迭代次数不足就停了",
              "The optimizer stopped early on iteration count",
              false,
              "这是数值问题：改容差与迭代上限即可。",
              "That is computational: relax tolerances and limits."
            ],
            [
              "样本中的价格变异非常小",
              "Price variation in the sample is tiny",
              false,
              "这是弱信息/有限样本问题，与总体映射是否一对一无关。",
              "That is weak sample information, not a failure of the population map."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "本章确立了什么",
        "en": "What the investigation established"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "识别是“维持假设下的总体映射”的性质；归一化去除冗余表示，排除与支持限制添加经验内容。",
              "en": "Identification is a property of a population mapping under stated assumptions; normalization removes redundancy while exclusion and support add empirical content."
            },
            {
              "zh": "局部秩条件能分开近旁参数，却挡不住远处的观察等价。",
              "en": "A local rank condition separates nearby parameters without ruling out distant observational equivalence."
            },
            {
              "zh": "政策目标只有在所有可容许结构上取常值时才被点识别——先识别目标，再识别参数。",
              "en": "A policy target is identified only when all admissible structures agree on it — targets first, parameters second."
            },
            {
              "zh": "一个份额、一个票价的例子确认了负面结论：在二元 logit 下它既不识别斜率，也不识别翻倍票价的结果；$s(2),R(2)$ 沿等价线的变化范围就是目标识别集。",
              "en": "One share at one fare identifies neither the slope nor the doubled-fare outcome under binary logit; the range of $s(2),R(2)$ along the equivalence line is the target identified set."
            }
          ]
        ],
        [
          "q",
          {
            "zh": "观测：票价与客流量同年同向上升。下列哪一组「需求侧解释＋供给侧解释＋区分证据」在逻辑上站得住？",
            "en": "Ridership and fares rose in the same year. Which combination of a demand-side account, a supply-side account and a separating trace is logically sound?"
          },
          [
            [
              "需求侧：票价不变，但收入/人口增长推高需求；供给侧：同时期成本上升使供给关系上移，新均衡点沿需求关系移动（票价上升）。区分证据：不受需求冲击影响的成本移动者（如燃油税、工资合同）能否预测价格变化。",
              "Demand side: demand grew (income/population) while fare was sticky; supply side: costs rose, shifting the supply relation up so the new equilibrium moves along the demand relation (a higher fare). Separating trace: a cost shifter excluded from demand (fuel tax, wage contract) predicting price changes.",
              true,
              "这是排除性变异的基本用法：只移动供给的成本变量，可以描出需求关系。",
              "This is exclusion in action: a cost shifter that moves supply alone traces out the demand relationship."
            ],
            [
              "同向上升说明需求曲线向上倾斜，所以把客流量对票价做最小二乘回归，斜率就是需求弹性，不需要额外变异。",
              "Co-movement proves the demand curve slopes upward, so regressing ridership on fare by least squares delivers the demand elasticity and no extra variation is needed.",
              false,
              "混淆了「沿曲线的移动」与「曲线本身的斜率」，并且忽略了票价与客流量是由同一个均衡同时决定的：最小二乘斜率把供给侧移动也吸收了进来，它不是需求弹性。",
              "It conflates movement along a curve with the slope of the curve, and ignores that fare and ridership are jointly determined in the same equilibrium: the least-squares slope absorbs the supply shifts too, so it is not the demand elasticity."
            ],
            [
              "既然两个变量会一起变动，就不存在识别问题；识别只是样本量够不够大的问题。",
              "If the two variables move together there is no identification problem; identification is only a matter of having a large enough sample.",
              false,
              "识别问的是「外生变异从哪里来」，与样本量无关。本章开头的观测等价与第 5 节的排除性变异都是反例：样本再大，也只能把等价线上的位置估计得更精确。",
              "Identification asks where the exogenous variation comes from, not how large the sample is. Observational equivalence at the start of this chapter and the exclusion argument in section 5 are the counterexamples: a bigger sample only locates you more precisely along the equivalence line."
            ],
            [
              "需求侧解释是成本下降；供给侧解释是票价管制放松；区分证据是当年的广告支出。",
              "Demand side: costs fell; supply side: fare regulation was relaxed; the separating trace is that year’s advertising spend.",
              false,
              "成本与管制都是供给侧因素，被误标成需求侧；而广告支出本身同时随需求与供给变动，不具备排除性，不能用来分离两条曲线。",
              "Costs and regulation are supply-side factors mislabelled as demand-side, and advertising spend itself responds to both sides, so it is not excluded and cannot separate the two curves."
            ]
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（解读）**：一个模型在票价 1.00 到 1.20 之间被点识别，而政策把票价设为 2.00。解释为什么基线环境中的点识别并不能确定反事实的可信度。",
            "en": "**Exercise (interpretation):** a model is point identified for fares between 1.00 and 1.20, while the policy sets the fare to 2.00. Explain why point identification in the baseline environment does not settle the credibility of the counterfactual."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（计算与可复现性）**：用第 2 章的模拟 MNL 数据，把样本限制在一个窄价格带内重新估计模型。比较标准误与 10% 提价反事实。解释为什么这是一次信息练习，而不是对 BART 票价识别的检验。",
            "en": "**Exercise (computation and reproducibility):** using the simulated MNL data from Chapter 2, restrict the sample to a narrow price band and reestimate the model. Compare standard errors and the 10% price counterfactual. Explain why this is an information exercise, not a test of BART fare identification."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "识别先于估计：样本估计器可以等。若识别所需的变异缺失，一个精确的系数仍可能来自归一化、函数形式或参数边界——它的“精确”是有名字的原因。",
            "en": "Identification comes first; the sample estimator can wait. When identifying variation is absent, a precise coefficient can still emerge from a normalization, functional form, or narrow bound — its precision has a name."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "以下练习对应教材第 3 章 Exercises 的三个分组：解读、推导、计算与可复现性；每道题都给出详细解析。",
            "en": "The exercises below reproduce Chapter 3’s Exercises in its three groups: Interpretation, Derivation, and Computation and reproducibility; each carries a detailed solution."
          }
        ],
        [
          "p",
          {
            "zh": "**解读（Interpretation）**",
            "en": "**Interpretation**"
          }
        ],
        [
          "q",
          {
            "zh": "某公交机构观察到，某年客流量与票价同时上升。请给出一个需求侧解释与一个供给侧解释，并说明一个能帮助区分二者的额外线索。",
            "en": "A transit agency observes that ridership and fares rose in the same year. Give a demand-side explanation and a supply-side explanation. State one additional trace that would help separate them."
          },
          [
            [
              "需求侧：收入或人口增长推高了出行需求，而票价短期黏性；供给侧：运营成本上升使供给关系左移，新均衡点沿需求关系移动，票价上升。区分线索：一个被排除在需求之外的成本移动者（如燃油税或工资合同）能否预测票价变化。",
              "Demand side: income or population growth raised travel demand while the fare was sticky; supply side: operating costs rose, shifting the supply relation left so the new equilibrium moves along the demand relation and the fare rises. Separating trace: a cost shifter excluded from demand (a fuel tax or a wage contract) predicting fare changes.",
              true,
              "这正是**排除性变异**的用法：成本移动者只移动供给，因此均衡点沿需求关系移动，可以描出需求斜率；反过来，只移动需求的需求移动者可以描出供给关系。观测到的同向变动只是均衡点的移动，本身不能说明是哪条曲线在动。",
              "This is **exclusion** in action: a cost shifter moves only supply, so equilibrium points trace the demand relation and identify its slope; symmetrically a demand shifter excluded from supply traces supply. The observed co-movement is just movement of the equilibrium point and cannot by itself say which curve moved."
            ],
            [
              "同向上升说明需求曲线向上倾斜，所以把客流量对票价做最小二乘回归，斜率就是需求弹性。",
              "Co-movement proves the demand curve slopes upward, so regressing ridership on fare by least squares delivers the demand elasticity.",
              false,
              "混淆了「沿曲线的移动」与「曲线的斜率」，也忽略了票价与客流量由同一个均衡同时决定。最小二乘斜率把供给侧的移动也吸收了进来，它不是需求弹性。",
              "It conflates movement along a curve with its slope and ignores that fare and ridership are jointly determined in one equilibrium. Least squares absorbs the supply shifts too, so it is not the demand elasticity."
            ],
            [
              "既然两个变量一起变动，就不存在识别问题；识别只是样本量够不够大的问题。",
              "If the two variables move together there is no identification problem; identification is only about sample size.",
              false,
              "识别问的是外生变异从哪里来，与样本量无关。本章的观察等价与排除性变异都说明：样本再大也只能把等价线上的位置估得更精确。",
              "Identification asks where exogenous variation comes from, independent of sample size. Observational equivalence and the exclusion argument show that a larger sample only locates you more precisely along the equivalence line."
            ],
            [
              "需求侧解释是成本下降；供给侧解释是票价管制放松；区分线索是当年的广告支出。",
              "Demand-side explanation: costs fell; supply-side explanation: fare regulation was relaxed; the separating trace is that year’s advertising spend.",
              false,
              "成本与管制都是供给侧因素，被误标成需求侧；广告支出本身同时随需求与供给变动，不具备排除性，不能分离两条曲线。",
              "Costs and regulation are supply-side factors mislabelled as demand-side, and advertising spend responds to both sides, so it is not excluded and cannot separate the two curves."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "解释为什么把某个备选方案的常数（ASC）设为零是一种位置归一化。再把它与「假设票价与未观测效用冲击独立」作对比。",
            "en": "Explain why setting one alternative-specific constant to zero is a location normalization. Contrast it with assuming that fare is independent of the unobserved utility shock."
          },
          [
            [
              "给每个备选加上同一个个体常数不改变 $\\arg\\max_j U_{ij}$，只有效用差可识别；把一个 ASC 归零只是选定效用的原点，其余常数相对它重新解释，任何选择概率都不变。而「票价与效用冲击独立」限制的是可容许数据生成过程的类，排除了票价内生性，是**识别性假设**。",
              "Adding one person-specific constant to every alternative leaves $\\arg\\max_j U_{ij}$ unchanged, so only utility differences are identified; fixing one ASC to zero merely chooses the origin of utility and re-centers the other constants without changing any choice probability. Assuming fare is independent of the utility shock instead restricts the class of admissible data-generating processes and rules out fare endogeneity — an **identifying assumption**.",
              true,
              "位置归一化去除的是**冗余表示**：$U_{ij}$ 与 $U_{ij}+c_i$ 给出同一个选择，所以原点不可观测，必须人为固定。检验法是改变坐标约定并把估计映射回经济单位，选择概率与政策目标应保持不变。票价独立性做不到这一点——它改变的是数据生成过程的类。",
              "Location normalization removes a **redundant representation**: $U_{ij}$ and $U_{ij}+c_i$ give the same choice, so the origin is unobservable and must be fixed by convention. The test is to change the convention and map estimates back to economic units: probabilities and policy targets should not move. Fare independence fails that test because it changes the class of data-generating processes."
            ],
            [
              "把 ASC 设为零会添加一个观测变异，因此它与票价独立假设性质相同。",
              "Setting an ASC to zero adds observed variation, so it has the same status as the fare-independence assumption.",
              false,
              "归一化不添加任何观测变异，它只固定一个不可观测的原点；票价独立假设则通过排除一个相关渠道来添加经验内容。",
              "A normalization adds no observed variation; it fixes an unobservable origin. Fare independence adds empirical content by ruling out a correlation channel."
            ],
            [
              "把 ASC 设为零是实质性限制，因为它改变了模型的预测；票价独立只是技术性归一化。",
              "Setting an ASC to zero is a substantive restriction because it changes predictions, whereas fare independence is a technical normalization.",
              false,
              "恰好相反：ASC 归零不改变任何预测（只是换个原点），是归一化；票价独立才改变可容许分布、因而改变预测。",
              "It is the reverse: ASC zeroing changes no prediction (it only moves the origin) and is a normalization, while fare independence changes the admissible distributions and hence predictions."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "某模型在票价 1.00 到 1.20 之间被点识别，而政策把票价设为 2.00。解释为什么基线环境中的点识别并不能确定反事实的可信度。",
            "en": "A model is point identified for fares between 1.00 and 1.20, while the policy sets the fare to 2.00. Explain why point identification in the baseline environment does not settle the credibility of the counterfactual."
          },
          [
            [
              "点识别是关于观测环境下总体映射的性质，其支持是 $[1.00,1.20]$；2.00 落在支持之外，因此计算必须靠函数形式外推，形成**反事实支持缺口**。落在数据未约束区域的行为不是由记录决定的。",
              "Point identification is a property of the population map in the observed environment, whose support is $[1.00,1.20]$; the fare 2.00 lies outside it, so the calculation extrapolates through the functional form — a **counterfactual support gap**. Behavior outside the region disciplined by the data is not settled by the record.",
              true,
              "支持缺口与识别失败不同：识别可以成立而外推仍不可信。诊断法是把政策点与观测支撑并排画出来；若 $\\mathcal X_1(\\theta)$ 的实质部分落在 $\\mathcal X_0$ 之外，就必须说明函数形式为什么可信。",
              "A support gap differs from nonidentification: identification can hold while extrapolation is still not credible. The diagnostic is to compare the policy point with the observed support; if a consequential part of $\\mathcal X_1(\\theta)$ lies outside $\\mathcal X_0$, the functional form must be defended."
            ],
            [
              "既然在 1.00 到 1.20 上点识别，斜率就被唯一确定，因此 2.00 处的预测自动可信。",
              "Since the model is point identified on 1.00 to 1.20, the slope is uniquely determined, so the prediction at 2.00 is automatically credible.",
              false,
              "点识别是区间内的性质；唯一确定的斜率只在观测支撑内被数据约束。把区间内的唯一性当成区间外的可信度，是把「识别」与「外推」混为一谈。",
              "Point identification is an in-interval property; the unique slope is disciplined by data only inside the observed support. Treating uniqueness inside the interval as credibility outside confuses identification with extrapolation."
            ],
            [
              "只要把标准误算得足够小，反事实就变得可信，因为精度可以代替支持。",
              "If the standard error is made small enough the counterfactual becomes credible, because precision substitutes for support.",
              false,
              "标准误度量的是样本信息，不能创造观测支撑。样本再大，2.00 处的行为仍然由函数形式的外推决定。",
              "Standard errors measure sample information; they cannot create support. However large the sample, behavior at 2.00 is still determined by functional-form extrapolation."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "举出一个「参数未被点识别、而政策目标被点识别」的例子，并援引目标识别命题说明所需性质。",
            "en": "Give an example in which a parameter is not point identified but a policy target is. Use the target-identification proposition to state the required property."
          },
          [
            [
              "在二元 logit 的单一票价例中，$(\\alpha,\\beta)$ 的识别集是整条等价线 $\\alpha=\\beta$（不点识别），但保持票价不变的基线份额 $\\tau=s(1)=0.5$ 在整条线上取常值，因而被点识别；翻倍票价的目标 $s(2)=\\Lambda(-\\beta)$ 随 $\\beta$ 变化，不被识别。命题要求：目标点识别 $\\iff$ 它在识别集上取常值。",
              "In the one-fare binary logit the identified set for $(\\alpha,\\beta)$ is the whole equivalence line $\\alpha=\\beta$ (not point identified), yet the baseline share $\\tau=s(1)=0.5$ at an unchanged fare is constant along that line and is point identified, while the doubled-fare target $s(2)=\\Lambda(-\\beta)$ varies with $\\beta$ and is not. The proposition requires: the target is point identified $\\iff$ it is constant on the identified set.",
              true,
              "关键在于目标只需在 $\\Theta_I$ 上取常值，而不需要在每个参数上唯一。因此分析顺序应当反过来：先问政策目标是否在所有可容许结构上一致，再决定是否需要识别全部参数。",
              "The key is that the target need only be constant on $\\Theta_I$, not that each parameter be unique. Hence the order of work reverses: ask first whether the target agrees across all admissible structures, then decide whether all parameters must be identified."
            ],
            [
              "只有当参数向量被点识别时，任何政策目标才可能被点识别。",
              "A policy target can be point identified only if the parameter vector is point identified.",
              false,
              "这比命题更强、而且不成立。目标识别只要求 $\\tau$ 在识别集上常值；参数可以有多个可容许值而目标不变。",
              "This is stronger than the proposition and false. Target identification only requires $\\tau$ to be constant on the identified set; the parameter may take several admissible values while the target does not move."
            ],
            [
              "只要目标在观测数据下可计算，它就自动被点识别。",
              "Any target computable from the observed data is automatically point identified.",
              false,
              "可计算不等于唯一：目标必须在整条等价线上取同一个值。$s(2)=\\Lambda(-\\beta)$ 可由模型算出来，却随 $\\beta$ 变化。",
              "Computability is not uniqueness: the target must take one value along the whole equivalence line. $s(2)=\\Lambda(-\\beta)$ is computable from the model yet varies with $\\beta$."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**推导（Derivation）**",
            "en": "**Derivation**"
          }
        ],
        [
          "q",
          {
            "zh": "在二元 logit $s(p)=\\Lambda(\\alpha-\\beta p)$ 中，设 $s(1)=0.5$ 且 $\\beta\\in[0.25,2.5]$。推导 $(\\alpha,\\beta)$ 的识别集，并推导 $s(2)$ 与 $R(2)$ 的识别集。",
            "en": "Derive the identified set for $(\\alpha,\\beta)$ in the binary logit $s(p)=\\Lambda(\\alpha-\\beta p)$ when $s(1)=0.5$ and $\\beta\\in[0.25,2.5]$. Derive the corresponding identified sets for $s(2)$ and $R(2)$."
          },
          [
            [
              "由 $\\Lambda(\\alpha-\\beta)=0.5\\iff\\alpha-\\beta=0$，识别集是线段 $\\{(\\beta,\\beta):\\beta\\in[0.25,2.5]\\}$。于是 $s(2)=\\Lambda(\\alpha-2\\beta)=\\Lambda(-\\beta)$，因 $\\Lambda$ 单调递增而随 $\\beta$ 递减，得 $s(2)\\in[\\Lambda(-2.5),\\Lambda(-0.25)]\\approx[0.0759,0.4378]$；$R(2)=2s(2)\\in[0.1517,0.8756]$。",
              "From $\\Lambda(\\alpha-\\beta)=0.5\\iff\\alpha-\\beta=0$, the identified set is the segment $\\{(\\beta,\\beta):\\beta\\in[0.25,2.5]\\}$. Then $s(2)=\\Lambda(\\alpha-2\\beta)=\\Lambda(-\\beta)$, which decreases in $\\beta$ because $\\Lambda$ is increasing, giving $s(2)\\in[\\Lambda(-2.5),\\Lambda(-0.25)]\\approx[0.0759,0.4378]$ and $R(2)=2s(2)\\in[0.1517,0.8756]$.",
              true,
              "两步：先用 $\\Lambda(0)=0.5$ 把观测限制化为 $\\alpha=\\beta$，再把目标写成 $\\beta$ 的函数并在参数区间上取像。本章的两点计算 $s_L(2)\\approx0.3775$（$\\beta=0.5$）与 $s_H(2)\\approx0.1192$（$\\beta=2$）正是这条曲线上的两个点，而端点 $\\beta=0.25$ 与 $\\beta=2.5$ 给出完整的**目标范围**。",
              "Two steps: use $\\Lambda(0)=0.5$ to reduce the observation to $\\alpha=\\beta$, then express the target as a function of $\\beta$ and take its image over the parameter interval. The chapter’s two calculations, $s_L(2)\\approx0.3775$ at $\\beta=0.5$ and $s_H(2)\\approx0.1192$ at $\\beta=2$, are two points on this curve, while the endpoints $\\beta=0.25$ and $\\beta=2.5$ give the full **target range**."
            ],
            [
              "识别集是整个矩形 $(\\alpha,\\beta)\\in[0.25,2.5]^2$，因为 $\\alpha$ 不受任何限制。",
              "The identified set is the whole rectangle $(\\alpha,\\beta)\\in[0.25,2.5]^2$, since $\\alpha$ is unrestricted.",
              false,
              "漏用了观测限制：$s(1)=0.5$ 把 $\\alpha$ 钉在 $\\beta$ 上，识别集是一条线段而非矩形。",
              "It drops the observed restriction: $s(1)=0.5$ pins $\\alpha$ to $\\beta$, so the identified set is a segment, not a rectangle."
            ],
            [
              "目标范围是 $[0.1192,0.3775]$，即结构 H 与结构 L 两点。",
              "The target range is $[0.1192,0.3775]$, the two structures H and L.",
              false,
              "那只是 $\\beta=0.5$ 与 $\\beta=2$ 两点的值，遗漏了题目要求的 $\\beta\\in[0.25,2.5]$ 的端点 $\\Lambda(-0.25)\\approx0.4378$ 与 $\\Lambda(-2.5)\\approx0.0759$。目标识别集是整段像，不是两个样本点。",
              "Those are only the values at $\\beta=0.5$ and $\\beta=2$; they omit the interval endpoints $\\Lambda(-0.25)\\approx0.4378$ and $\\Lambda(-2.5)\\approx0.0759$ required by $\\beta\\in[0.25,2.5]$. The target identified set is the whole image, not two selected points."
            ],
            [
              "$s(2)$ 在 $\\beta$ 上单调递增，所以范围是 $[\\Lambda(-2.5),\\Lambda(-0.25)]$。",
              "$s(2)$ is increasing in $\\beta$, so the range is $[\\Lambda(-2.5),\\Lambda(-0.25)]$.",
              false,
              "区间写对了但单调性说反了：$s(2)=\\Lambda(-\\beta)$ 随 $\\beta$ 递减，结论「递增」会误导后续的符号判断。",
              "The interval is right but the monotonicity is wrong: $s(2)=\\Lambda(-\\beta)$ decreases in $\\beta$; the claim of an increasing relation misleads later sign reasoning."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "证明正尺度不变性命题。然后解释为什么系数的**符号**在正尺度归一化下保持不变，而**大小**不然。",
            "en": "Prove positive scale invariance. Then explain why the sign of a coefficient survives a positive scale normalization while its magnitude does not."
          },
          [
            [
              "证明：$\\{X^{\\top}\\beta+\\varepsilon\\ge0\\}$ 与 $\\{cX^{\\top}\\beta+c\\varepsilon\\ge0\\}$（$c>0$）是同一个事件，因为正数不改变不等号方向，故条件概率逐点相等。符号方面，$c>0$ 使 $\\mathrm{sign}(c\\beta_k)=\\mathrm{sign}(\\beta_k)$，符号不变；大小方面，$\\beta_k$ 变为 $c\\beta_k$，只有比值 $\\frac{\\beta_j}{\\beta_k}$ 不变。",
              "Proof: $\\{X^{\\top}\\beta+\\varepsilon\\ge0\\}$ and $\\{cX^{\\top}\\beta+c\\varepsilon\\ge0\\}$ with $c>0$ are the same event because a positive scale preserves the inequality, so conditional probabilities coincide at every $X$. For signs, $c>0$ gives $\\mathrm{sign}(c\\beta_k)=\\mathrm{sign}(\\beta_k)$, so the sign is unchanged; for magnitudes, $\\beta_k$ becomes $c\\beta_k$, so only ratios $\\frac{\\beta_j}{\\beta_k}$ survive.",
              true,
              "系数的量纲由潜在效用的单位决定，而单位是人为选定的；符号是序数性质，与单位无关。这就是为什么离散选择通常只报告支付意愿比值（如 $\\frac{\\beta_p}{\\beta_q}$）而不报告原始系数的大小。",
              "Magnitudes carry the units of latent utility, which are chosen by convention; signs are ordinal and unit-free. That is why discrete-choice work reports willingness-to-pay ratios such as $\\frac{\\beta_p}{\\beta_q}$ rather than raw coefficient magnitudes."
            ],
            [
              "符号与大小都保持不变，因为 $c$ 只是单位换算。",
              "Both sign and magnitude are preserved because $c$ is just a change of units.",
              false,
              "单位换算恰恰改变大小：$\\beta_k\\mapsto c\\beta_k$。不变的只有符号与系数之间的比值。",
              "A unit change is exactly what alters magnitude: $\\beta_k\\mapsto c\\beta_k$. Only signs and coefficient ratios are invariant."
            ],
            [
              "当 $c$ 为负时命题仍成立，因为取绝对值即可。",
              "The proposition also holds for negative $c$ after taking absolute values.",
              false,
              "证明的关键是 $c>0$ 保持不等号方向。$c<0$ 会反转事件并改变行为，命题不覆盖这种情况。",
              "The proof uses $c>0$ to preserve the inequality. A negative $c$ flips the event and changes behavior, so the proposition does not cover it."
            ],
            [
              "不变性只在 $\\varepsilon$ 服从标准 logistic 时成立。",
              "The invariance holds only when $\\varepsilon$ follows the standard logistic distribution.",
              false,
              "命题对任意误差分布成立，因为它来自事件相等，与分布族无关。在所维持的分布族内固定尺度是单位约定；选择 logistic 分布形状则是另外的实质性限制。",
              "The result follows from equality of events and holds for any error distribution. Fixing scale within a maintained family chooses a unit; selecting the logistic distributional shape is a separate substantive restriction."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "对 $Q(\\theta)=\\theta^2$、参数空间 $[-2,2]$，刻画每个 $\\theta$ 处的局部与全局识别。对 $Q(\\theta)=\\theta^3$ 重复。",
            "en": "For $Q(\\theta)=\\theta^2$ and parameter space $[-2,2]$, characterize local and global identification at every $\\theta$. Repeat for $Q(\\theta)=\\theta^3$."
          },
          [
            [
              "$\\theta^2$：$Q'(\\theta)=2\\theta$ 在 $\\theta_0\\ne0$ 处非零，秩条件成立，局部识别。$\\theta_0=0$ 处秩条件失效，但 $Q(\\theta)=Q(0)=0$ 在 $0$ 的**任何**邻域内只有 $\\theta=0$ 这一个解，所以 $\\theta_0=0$ **仍然局部识别**——真正失效的是**全局**识别：$\\pm\\theta$ 给出同一个 $Q$，故 $\\theta_0\\ne0$ 不全局识别，而 $\\theta_0=0$ 因原像唯一而全局识别。$\\theta^3$：$Q'(\\theta)=3\\theta^2$ 在 $\\theta\\ne0$ 处非零；$\\theta=0$ 处导数消失，但映射在 $[-2,2]$ 上严格单调、全局一对一，故处处局部与全局识别。结论：秩条件是**充分**诊断，不是识别的定义。",
              "For $\\theta^2$: $Q'(\\theta)=2\\theta$ is nonzero at $\\theta_0\\ne0$, so the rank condition holds and the parameter is locally identified. At $\\theta_0=0$ the rank condition fails, yet $Q(\\theta)=Q(0)=0$ has the unique solution $\\theta=0$ in **every** neighborhood of $0$, so $\\theta_0=0$ **is still locally identified** — what actually fails is **global** identification: $\\pm\\theta$ give the same $Q$, so $\\theta_0\\ne0$ is not globally identified, while $\\theta_0=0$ is, because its preimage is unique. For $\\theta^3$: $Q'(\\theta)=3\\theta^2$ is nonzero away from $0$; at $\\theta=0$ the derivative vanishes, but on $[-2,2]$ the map is strictly monotone and one-to-one, so it is identified locally and globally everywhere. The rank condition is a **sufficient** diagnostic, not the definition of identification.",
              true,
              "两个例子指向同一结论：$\\theta^2$ 在 $0$ 处**秩条件失效却仍局部识别**（邻域内 $Q(\\theta)=Q(0)$ 只有 $\\theta=0$ 一个解），$\\theta^3$ 在 $0$ 处**秩条件失效却处处识别**（严格单调）。所以「满秩」是识别的充分条件而非必要条件，判断识别要看映射有多少个解，而不是只看 Jacobian。还要分清层次：$\\theta^2$ 的 $\\pm\\theta$ 对称性破坏的是**全局**识别（且只在 $\\theta\\ne0$ 处），与 $0$ 处的局部识别是两回事。",
              "Both examples point the same way: for $\\theta^2$ the rank condition fails at $0$ **yet the parameter is still locally identified** ($Q(\\theta)=Q(0)$ has only $\\theta=0$ in any neighborhood), and for $\\theta^3$ the rank condition fails at $0$ **yet the parameter is identified everywhere** (strict monotonicity). Full rank is therefore sufficient for identification, not necessary, and identification must be read from the number of solutions of the map rather than from the Jacobian alone. Keep the levels distinct: the $\\pm\\theta$ symmetry of $\\theta^2$ breaks **global** identification, and only at $\\theta\\ne0$; it says nothing about local identification at $0$."
            ],
            [
              "$\\theta^2$ 在 $\\theta=0$ 处不局部识别，因为 $\\pm\\theta$ 给出相同的 $Q$。",
              "$\\theta^2$ is not locally identified at $\\theta=0$ because $\\pm\\theta$ give the same $Q$.",
              false,
              "把**全局**非单射与**局部**识别混为一谈。局部识别只看 $\\theta_0$ 的邻域内 $Q(\\theta)=Q(\\theta_0)$ 有多少个解：在 $0$ 的任意邻域里 $Q(\\theta)=\\theta^2=0$ 只有 $\\theta=0$，所以 $0$ 处是局部识别的。$\\pm\\theta$ 的对称性破坏的是 $\\theta_0\\ne0$ 处的全局识别，与 $0$ 的局部识别无关。",
              "This conflates **global** non-injectivity with **local** identification. Local identification asks how many solutions $Q(\\theta)=Q(\\theta_0)$ has inside a neighborhood of $\\theta_0$: in any neighborhood of $0$, $Q(\\theta)=\\theta^2=0$ has only the solution $\\theta=0$, so $0$ is locally identified. The $\\pm\\theta$ symmetry breaks global identification at $\\theta_0\\ne0$; it is unrelated to local identification at $0$."
            ],
            [
              "$\\theta^3$ 在 $\\theta=0$ 处不识别，因为导数等于零，秩条件失效。",
              "$\\theta^3$ is not identified at $\\theta=0$ because its derivative vanishes and the rank condition fails.",
              false,
              "秩条件是充分而非必要。$\\theta^3$ 在 $[-2,2]$ 上严格递增、一对一，故 $\\theta=0$ 有唯一解，是识别的。",
              "The rank condition is sufficient, not necessary. On $[-2,2]$, $\\theta^3$ is strictly increasing and one-to-one, so $\\theta=0$ has a unique solution and is identified."
            ],
            [
              "两者都在整个参数空间上全局识别，因为它们的总体准则都有唯一最小值。",
              "Both are globally identified on the whole parameter space because each population criterion has a unique minimum.",
              false,
              "$\\theta^2$ 的唯一最小值是 0，但 $\\theta_0\\ne0$ 时 $Q(\\theta_0)=Q(-\\theta_0)$，所以并不全局识别。唯一最小值不等于映射一对一。",
              "For $\\theta^2$ the unique minimum is 0, yet $Q(\\theta_0)=Q(-\\theta_0)$ for $\\theta_0\\ne0$, so it is not globally identified. A unique minimum is not the same as a one-to-one map."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "推导 IV 比率 $\\beta=\\frac{\\E[ZY]}{\\E[ZX]}$，并说明当 $\\E[ZX]=0$ 时识别集会发生什么。",
            "en": "Derive the IV ratio $\\beta=\\frac{\\E[ZY]}{\\E[ZX]}$, and show what happens to the identified set when $\\E[ZX]=0$."
          },
          [
            [
              "由 $Y=\\beta X+U$ 与 $\\E[ZU]=0$，两边乘 $Z$ 取期望：$\\E[ZY]=\\beta\\E[ZX]+\\E[ZU]=\\beta\\E[ZX]$。若 $\\E[ZX]\\ne0$，则 $\\beta=\\frac{\\E[ZY]}{\\E[ZX]}$。若 $\\E[ZX]=0$，方程对任何 $\\beta$ 都成立（当 $\\E[ZY]=0$）或对任何 $\\beta$ 都不成立（当 $\\E[ZY]\\ne0$），识别集分别是整个 $\\Theta$ 或空集——工具在相关意义上**没有第一阶段**。",
              "From $Y=\\beta X+U$ and $\\E[ZU]=0$, multiply by $Z$ and take expectations: $\\E[ZY]=\\beta\\E[ZX]+\\E[ZU]=\\beta\\E[ZX]$. If $\\E[ZX]\\ne0$ then $\\beta=\\frac{\\E[ZY]}{\\E[ZX]}$. If $\\E[ZX]=0$ the equation holds for every $\\beta$ (when $\\E[ZY]=0$) or for none (when $\\E[ZY]\\ne0$): the identified set is all of $\\Theta$ or empty — the instrument has **no first stage**.",
              true,
              "注意这里有两件事：排除与外生性让 $\\E[ZU]=0$，相关性让分母非零。分母为零时工具不提供关于 $\\beta$ 的任何信息；若同时 $\\E[ZY]\\ne0$，维持假设彼此矛盾（模型误设），识别集为空。",
              "Note the division of labor: exclusion and exogeneity give $\\E[ZU]=0$, relevance makes the denominator nonzero. With a zero denominator the instrument carries no information about $\\beta$; if in addition $\\E[ZY]\\ne0$ the maintained assumptions contradict each other (misspecification) and the identified set is empty."
            ],
            [
              "当 $\\E[ZX]=0$ 时识别集收缩为 $\\{0\\}$，因为比率的分母为零。",
              "When $\\E[ZX]=0$ the identified set collapses to $\\{0\\}$ because the ratio’s denominator vanishes.",
              false,
              "分母为零不会令 $\\beta=0$；它使矩条件完全不含 $\\beta$ 的信息，识别集是整条直线（或空集），不是单点。",
              "A zero denominator does not force $\\beta=0$; it removes all information about $\\beta$ from the moment, so the identified set is a line (or empty), not a point."
            ],
            [
              "比率在 $\\E[ZX]=0$ 处可以按连续性延拓，仍得到唯一值。",
              "The ratio can be extended by continuity at $\\E[ZX]=0$ and still yields a unique value.",
              false,
              "连续性延拓需要分子同时为零且极限与路径无关；这里商本身没有定义，更谈不上唯一。",
              "A continuous extension would require the numerator to vanish too and the limit to be path-independent; here the quotient is undefined rather than uniquely extendable."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "在供需系统 $Q^d=\\alpha_d-\\beta P+\\gamma Z_d+U_d$，$Q^s=\\alpha_s+\\delta P+\\lambda Z_s+U_s$，$Q^d=Q^s$ 中，给出识别需求斜率的排除与相关性条件，并解释为什么加入一个同时移动两条方程的变量未必有帮助。",
            "en": "In the supply and demand system $Q^d=\\alpha_d-\\beta P+\\gamma Z_d+U_d$, $Q^s=\\alpha_s+\\delta P+\\lambda Z_s+U_s$, $Q^d=Q^s$, state exclusion and relevance conditions that identify the demand slope, and explain why adding a variable that shifts both equations need not help."
          },
          [
            [
              "要识别需求斜率 $\\beta$，需要一个**被排除在需求之外**的成本移动者 $Z_s$（不出现在需求方程中）、与 $U_d$ 独立，且相关：$\\lambda\\ne0$ 从而使 $\\E[Z_s P]\\ne0$。这样 $Z_s$ 只移动供给，均衡点沿需求曲线移动，识别 $\\beta$；对偶地，$Z_d$ 识别供给斜率 $\\delta$。同时进入两条方程的变量在两个方程中都不被排除，它同时移动两条曲线，观测到的均衡点不再描出任何一条，因此不能分离 $\\beta$。",
              "To identify the demand slope $\\beta$ we need a cost shifter $Z_s$ **excluded from demand** (absent from the demand equation), independent of $U_d$, and relevant: $\\lambda\\ne0$ so that $\\E[Z_s P]\\ne0$. Then $Z_s$ moves only supply and the equilibrium points trace the demand curve, identifying $\\beta$; dually $Z_d$ identifies the supply slope $\\delta$. A variable entering both equations is excluded from neither, shifts both curves, and the observed equilibrium points trace neither curve, so it cannot separate $\\beta$.",
              true,
              "排除与相关性是两个可以分别检验、也分别会出错的条件：强第一阶段（大 $\\lambda$）救不了坏的排除（$Z_s$ 悄悄进入需求）；可信的排除若无相关性（$\\lambda=0$）也无法识别。",
              "Exclusion and relevance can fail separately: a strong first stage (large $\\lambda$) cannot rescue a bad exclusion ($Z_s$ quietly entering demand), and a credible exclusion with no relevance ($\\lambda=0$) identifies nothing."
            ],
            [
              "需求移动者 $Z_d$ 识别需求斜率，因为它移动的正是需求曲线。",
              "The demand shifter $Z_d$ identifies the demand slope because it moves the demand curve itself.",
              false,
              "移动需求曲线的变量描出的是**供给**关系。要识别需求斜率，需要移动供给的变量。",
              "A variable that moves demand traces the **supply** relation. Identifying the demand slope requires a variable that moves supply."
            ],
            [
              "同时移动两条方程的变量有帮助，因为它提供了额外的外生变异。",
              "A variable that shifts both equations helps because it supplies extra exogenous variation.",
              false,
              "变异必须能被分配到一个方程才有识别力；同时移动两条曲线不构成排除限制，只是把两个移动混在一起。",
              "Variation must be assignable to one equation to be informative; shifting both curves is not an exclusion restriction — it merely mixes two shifts."
            ],
            [
              "只要工具的数量不少于参数个数，斜率就自动被识别。",
              "As long as the number of instruments is at least the number of parameters, the slope is automatically identified.",
              false,
              "秩亏可以发生在过度识别的系统中；识别由 $g(\\theta)$ 的形状与经济变异决定，而不是矩的个数。",
              "Rank deficiency can occur in an overidentified system; identification is decided by the shape of $g(\\theta)$ and the economic variation, not by counting moments."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**计算与可复现性（Computation and reproducibility）**",
            "en": "**Computation and reproducibility**"
          }
        ],
        [
          "q",
          {
            "zh": "运行 `code/ch01/scripts/make_textbook_outputs.py`，复现观察等价图，并核对 $s_L(2)=\\Lambda(-0.5)\\approx0.3775$、$s_H(2)=\\Lambda(-2)\\approx0.1192$ 两式。",
            "en": "Run `code/ch01/scripts/make_textbook_outputs.py`. Reproduce the observational-equivalence figure and verify the two calculations $s_L(2)=\\Lambda(-0.5)\\approx0.3775$ and $s_H(2)=\\Lambda(-2)\\approx0.1192$."
          },
          [
            [
              "脚本应重现两条结构曲线在 $p=1$ 处穿过同一点 $(1,0.5)$，输出 $\\Lambda(-0.5)\\approx0.3775$ 与 $\\Lambda(-2)\\approx0.1192$，以及由 $R(p)=p\\,s(p)$ 得到的 $R(2)\\approx0.7551$ 与 $R(2)\\approx0.2384$。核对的判据是：两个结构在基线处份额相等、在 $p=2$ 处不等。",
              "The script should reproduce two structural curves crossing at the same point $(1,0.5)$, print $\\Lambda(-0.5)\\approx0.3775$ and $\\Lambda(-2)\\approx0.1192$, and give $R(2)\\approx0.7551$ and $R(2)\\approx0.2384$ from $R(p)=p\\,s(p)$. The check is: equal baseline shares, unequal shares at $p=2$.",
              true,
              "$(1,0.5)$ 与 $\\Lambda$ 的取值是纯代数结果，脚本只是把它们数值化。若输出与解析值有差异，应检查 $\\Lambda$ 的定义、索引 $\\alpha-\\beta p$ 的符号与单位，而不是怀疑数据。",
              "The point $(1,0.5)$ and the $\\Lambda$ values are pure algebra; the script only evaluates them. If output differs, check the definition of $\\Lambda$, the sign of the index $\\alpha-\\beta p$, and units — not the data."
            ],
            [
              "图中的两条曲线来自真实 BART 数据，脚本用极大似然估计出唯一的斜率。",
              "The two curves come from real BART data and the script estimates a unique slope by maximum likelihood.",
              false,
              "这是人工解析示例，不是 BART 数据；正因为只有一个票价点，斜率不能被唯一估计。",
              "This is an artificial analytical example, not BART data; precisely because there is a single fare point, the slope is not uniquely estimable."
            ],
            [
              "两个结构在 $p=2$ 处的差异来自抽样误差，扩大样本即可消除。",
              "The difference between the two structures at $p=2$ comes from sampling error and disappears with a larger sample.",
              false,
              "差异来自总体识别失败，不是抽样误差；同一票价下任何样本量的总体份额都相同。",
              "The difference comes from population nonidentification, not sampling error; at the same fare the population shares coincide at any sample size."
            ],
            [
              "脚本核对的是 $R(2)=\\frac{s(2)}{2}$，因为收入按人均摊。",
              "The script verifies $R(2)=\\frac{s(2)}{2}$ because receipts are shared per capita.",
              false,
              "收入定义为 $R(p)=p\\,s(p)$，在 $p=2$ 处是份额的两倍而非一半。",
              "Receipts are defined as $R(p)=p\\,s(p)$, which at $p=2$ is twice the share, not half."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "沿等价线 $\\alpha=\\beta$ 追踪 $\\beta\\in[0.25,2.5]$ 上的 $s(2)$ 与 $R(2)$。请报告目标范围，而不是选取单个参数值。",
            "en": "Trace $s(2)$ and $R(2)$ along $\\alpha=\\beta$ for $\\beta\\in[0.25,2.5]$. Report the target ranges rather than selecting one parameter value."
          },
          [
            [
              "沿等价线 $s(2)=\\Lambda(-\\beta)$、$R(2)=2\\Lambda(-\\beta)$，二者随 $\\beta$ 递减，故目标范围为 $s(2)\\in[\\Lambda(-2.5),\\Lambda(-0.25)]\\approx[0.0759,0.4378]$、$R(2)\\in[0.1517,0.8756]$。报告范围本身就说明了目标未被点识别。",
              "Along the equivalence line $s(2)=\\Lambda(-\\beta)$ and $R(2)=2\\Lambda(-\\beta)$ decrease in $\\beta$, so the target ranges are $s(2)\\in[\\Lambda(-2.5),\\Lambda(-0.25)]\\approx[0.0759,0.4378]$ and $R(2)\\in[0.1517,0.8756]$. Reporting the ranges is itself the statement that the target is not point identified.",
              true,
              "在二元 logit 下 $s(p)=\\Lambda(\\alpha-\\beta p)$，基线观测 $(1,0.5)$ 把等价类压成射线 $\\alpha=\\beta$，因此沿这条射线每一个 $\\beta$ 都生成同一份票价记录。若只挑一个估计值 $\\widehat\\beta$ 代入，算出的 $s(2),R(2)$ 看似是点，其实只是识别集里的一个任意元素，把不确定性整个藏了起来。正确做法是让 $\\beta$ 在 $[0.25,2.5]$ 上遍历等价线，把 $s(2)$ 与 $R(2)$ 的取值画成区间（像集）并报告；只有当这个像集退化为单点、即政策目标在所有可容许结构上取同一个值时，才谈得上目标点识别。",
              "Picking one value of $\\beta$ (say $\\widehat\\beta$) hides the identified set. The correct practice is to sweep the identified set and report the image; only when the image is a singleton is the target point identified."
            ],
            [
              "报告 $\\beta=0.5$ 处的 $s(2)\\approx0.3775$ 即可，因为它是一个代表性取值。",
              "Reporting $s(2)\\approx0.3775$ at $\\beta=0.5$ suffices because it is a representative value.",
              false,
              "识别集里没有「代表性」取值：$\\beta=0.5$ 与 $\\beta=2$ 同等可容许，选择任一点都是在用并不存在的信息挑出结论。",
              "No value in the identified set is “representative”: $\\beta=0.5$ and $\\beta=2$ are equally admissible, and selecting one smuggles in information that is not there."
            ],
            [
              "目标范围是 $[0.2384,0.7551]$，因为要乘上基线份额。",
              "The target range is $[0.2384,0.7551]$ because one multiplies by the baseline share.",
              false,
              "0.2384 与 0.7551 是 $R(2)$ 在 $\\beta=2$ 与 $\\beta=0.5$ 两点的值，不是 $\\beta\\in[0.25,2.5]$ 上的完整范围；把缩放规则说成乘基线份额也是错的。",
              "0.2384 and 0.7551 are the $R(2)$ values at $\\beta=2$ and $\\beta=0.5$, not the full range over $\\beta\\in[0.25,2.5]$; the stated scaling rule is also wrong."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "给 $Q(\\theta)=\\theta^2$ 与 $Q(\\theta)=\\theta^3$ 加入小的抽样噪声，构造样本准则。比较剖面图、数值曲率与总体识别结论。",
            "en": "Create sample criteria for $Q(\\theta)=\\theta^2$ and $Q(\\theta)=\\theta^3$ after adding small sampling noise. Compare profile plots, numerical curvature, and the population identification conclusions."
          },
          [
            [
              "$Q_N(\\theta)=\\theta^2+\\eta_N(\\theta)$ 的剖面在 0 附近近似对称且数值曲率很小，样本最小点可能在两侧游走；$\\theta^3$ 同样在 0 附近曲率很小，但总体映射一对一，噪声只扰动位置、不制造第二支。结论：数值平坦说明实现分辨不了差异，不能推出总体非识别；样本曲率不是总体识别的证据。",
              "The sample profile of $Q_N(\\theta)=\\theta^2+\\eta_N(\\theta)$ is nearly symmetric with tiny numerical curvature near 0, and the sample minimizer may wander to either side; $\\theta^3$ also has small curvature near 0, but its population map is one-to-one, so noise perturbs location without creating a second branch. Conclusion: numerical flatness means the implementation cannot resolve differences; it does not imply population nonidentification, and sample curvature is not evidence of population identification.",
              true,
              "这正是本章第一节区分的三种「平坦」：**总体非识别**——总体映射不是一对一，不同结构诱导同一分布，$Q(\\theta)=q_0$ 有多个解，样本再多也无济于事；**弱识别**——总体映射确实有唯一解但极为平坦，有限样本的噪声会把样本最小点推得很远；**数值平坦**——总体与样本信息都充足，只是优化器在容差处停下或步长不当，造成误判。三者的诊断顺序不能颠倒：先看总体映射是否有唯一解，再检查样本信息（准则的曲率与梯度量级），最后才怀疑算法。把顺序搞反，就会把识别问题误诊成软件问题，于是不断调参而永远看不到真正的病根。",
              "This is exactly the three-way distinction of “flatness” from section 1: **population nonidentification** — the population map is not one-to-one, since distinct structures induce the same distribution and $Q(\\theta)=q_0$ has several solutions, and more data will not remove it; **weak identification** — the population map has a unique solution but is very flat, so finite-sample noise pushes the sample minimiser far away; **numerical flatness** — population and sample information are both adequate and only the optimizer stops at a tolerance or takes a poor step. Diagnose the population map first, then sample information, and only then the algorithm; reversing that order misdiagnoses an identification problem as a software problem and leaves the real cause unseen."
            ],
            [
              "两个准则在 0 附近的平坦剖面都证明 $\\theta=0$ 不被识别。",
              "The flat profiles near 0 prove that $\\theta=0$ is unidentified for both criteria.",
              false,
              "$\\theta^3$ 的总体映射在 0 处一对一，平坦是数值或弱信息现象，不是非识别；对 $\\theta^2$，不识别来自 $\\pm\\theta$ 的总体等价，也不是「剖面平坦」本身。",
              "The population map $\\theta^3$ is one-to-one at 0, so flatness there is numerical or weak-information, not nonidentification; for $\\theta^2$ nonidentification comes from the population symmetry $\\pm\\theta$, not from flat profiles as such."
            ],
            [
              "加入噪声后可以把两个准则区分开，说明噪声能修复总体非识别。",
              "Adding noise separates the two criteria, showing noise can repair population nonidentification.",
              false,
              "噪声只改变样本准则的随机实现，不改变总体映射；$\\theta^2$ 的对称性在任何样本量下都存在。",
              "Noise changes only the sample criterion’s random realization, not the population map; the symmetry of $\\theta^2$ survives every sample size."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "用第 2 章的模拟 MNL 数据，把样本限制在一个窄价格带内重新估计模型。比较标准误与 10% 提价反事实，并解释为什么这是一次信息练习，而不是对 BART 票价识别的检验。",
            "en": "Using the simulated MNL data from Chapter 2, restrict the sample to a narrow price band and reestimate the model. Compare standard errors and the 10% price counterfactual. Explain why this is an information exercise, not a test of BART fare identification."
          },
          [
            [
              "窄价格带削弱了识别价格系数的变异，标准误变大、10% 提价反事实更不稳定；但总体映射没有改变，变的是样本信息量。而且数据是模拟的，因此结论只关于有限信息下的估计精度，不能外推到 BART 票价是否被识别。",
              "A narrow price band weakens the variation that identifies the price coefficient, so standard errors widen and the 10% price counterfactual becomes less stable; the population map is unchanged — what changed is sample information. Because the data are simulated, the lesson is about estimation precision under limited information, not about whether BART fares are identified.",
              true,
              "区分两件事：总体识别（$P_0$ 下映射是否一对一，不随样本变）与样本信息（支持与变异大小）。窄价格带属于后者，它的正确诊断是弱识别或信息有限，而不是识别失败。",
              "Separate two objects: population identification (whether the map is one-to-one at $P_0$, invariant to the sample) and sample information (support and variation). A narrow band concerns the latter, whose correct diagnosis is weak identification, not identification failure."
            ],
            [
              "更大的标准误证明 BART 票价参数在总体上未被识别。",
              "The larger standard errors prove that the BART fare parameter is not identified in the population.",
              false,
              "标准误是样本量与变异的结果；总体非识别要求存在取值不同但诱导同一分布的结构。而且数据是模拟的，与 BART 无关。",
              "Standard errors reflect sample size and variation; population nonidentification requires distinct structures inducing the same distribution. The data are simulated and say nothing about BART."
            ],
            [
              "限制样本会改变总体识别集，因此反事实失去意义。",
              "Restricting the sample changes the population identified set, so the counterfactual becomes meaningless.",
              false,
              "识别集由 $P_0$ 与维持假设决定，不随样本选择而变；样本选择只影响估计量的分布。",
              "The identified set is determined by $P_0$ and the maintained assumptions, not by sample selection; selection affects only the estimator’s distribution."
            ],
            [
              "窄价格带下系数不变，所以反事实也完全不变。",
              "The coefficient is unchanged in a narrow band, so the counterfactual is exactly unchanged too.",
              false,
              "系数是估计量，样本一变就变；即使点估计偶然接近，其抽样分布与反事实的稳定性也会变差。",
              "The coefficient is an estimator and changes with the sample; even if the point estimate happens to be close, its sampling distribution and the counterfactual’s stability deteriorate."
            ]
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "**站点更正。** 本站本节有两处文字问题已改正：(1) 原先把 $\\Theta_I(P_0)$ 印成 `Theta_I(P_0)`（缺少反斜杠，渲染为斜体字母而非希腊字母 $\\Theta$）；(2) 原先把总体非识别描述为“$Q(\\theta)$ 没有唯一极大值”，但本书的准则是最小化的（$\\argmin$），且教材把非识别定义为“不同结构诱导同一分布”（映射不是一一、$Q(\\theta)=q_0$ 有多个解），与极值无关。改正后的表述与教材原文一致。",
            "en": "**Site correction.** Two wording problems in this chapter have been fixed: (1) $\\Theta_I(P_0)$ had lost its backslash and rendered as the italic letters “Theta_I” rather than the Greek $\\Theta$; (2) population nonidentification had been described as “$Q(\\theta)$ having no unique maximum”, whereas the book’s criterion is minimized ($\\argmin$) and nonidentification is defined as distinct structures inducing the same distribution (the map is not one-to-one and $Q(\\theta)=q_0$ has several solutions), which has nothing to do with extrema. The corrected wording matches the printed source."
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章的文献脉络与各自贡献如下（作者、年份、出处与作用）。",
            "en": "The chapter’s bibliographic notes, with each source’s contribution."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "Rothenberg (1971)，*Identification in Parametric Models*，Econometrica：把正则参数模型中的局部识别与信息矩阵的秩联系起来。",
              "en": "Rothenberg (1971), *Identification in Parametric Models*, Econometrica: connects local identification in regular parametric models to the rank of an information matrix."
            },
            {
              "zh": "Matzkin (2007)，*Nonparametric Identification*，Handbook of Econometrics：综述非参数识别论证，包括单调性、支持与排除各自的作用。",
              "en": "Matzkin (2007), *Nonparametric Identification*, Handbook of Econometrics: surveys nonparametric identification arguments, including the roles of monotonicity, support, and exclusion."
            },
            {
              "zh": "Manski (2003)，*Partial Identification of Probability Distributions*，Springer；Tamer (2010)，*Partial Identification in Econometrics*，Annual Review of Economics；Kline and Tamer (2023)，*Recent Developments in Partial Identification*，Annual Review of Economics：当维持假设不能把可容许集缩成单点时，发展部分识别与相应的推断方法。",
              "en": "Manski (2003), *Partial Identification of Probability Distributions*, Springer; Tamer (2010), *Partial Identification in Econometrics*, Annual Review of Economics; and Kline and Tamer (2023), *Recent Developments in Partial Identification*, Annual Review of Economics: develop partial identification and inference when maintained assumptions do not reduce the admissible set to one value."
            },
            {
              "zh": "Koopmans (1949)，*Identification Problems in Economic Model Construction*，Econometrica；Fisher (1966)，*The Identification Problem in Econometrics*，McGraw-Hill：本章供需例子所遵循的识别逻辑与处理。",
              "en": "Koopmans (1949), *Identification Problems in Economic Model Construction*, Econometrica, and Fisher (1966), *The Identification Problem in Econometrics*, McGraw-Hill: the identification logic and treatment followed by the chapter’s demand and supply example."
            },
            {
              "zh": "McFadden (2000)，*Disaggregate Behavioral Travel Demand’s RUM Side: A 30-Year Retrospective*：开篇与回访所用的 BART 预测比较记录。",
              "en": "McFadden (2000), *Disaggregate Behavioral Travel Demand’s RUM Side: A 30-Year Retrospective*: the documented BART forecast comparison used at the chapter’s opening and return."
            }
          ]
        ]
      ]
    }
  ],
  "tail": [
    [
      "co",
      "why",
      {
        "zh": "下一章接受一个**已指定**的模型，并问：观测记录中的哪些部分应当进入它的似然、矩条件或模拟准则？MLE、GMM、SMM 是三种“听数据”的方式。",
        "en": "The next chapter takes a specified model and asks which parts of the observed record should enter its likelihood, moments, or simulation criterion — three ways for a model to listen to data."
      }
    ]
  ]
};
window.SE_P["04"] = {
  "sub": {
    "zh": "MLE 用模型诱导的分布打分，GMM 用研究者信任的矩，SMM 在矩不可得时用模拟近似——同一个行为模型，三种听数据的方式。",
    "en": "MLE scores the model’s induced distribution, GMM uses moments the researcher trusts, SMM approximates them by simulation — one behavioral model, three ways of listening."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "1975 年的 BART 对照包含了好几种证据：一个已实现的 BART 份额、一个已实现的整体公交份额，以及通勤者所面对的各种属性上的变异。模型接近了前一个加总指标，却在更大程度上错过了第二个。",
        "en": "The 1975 BART comparison contained several kinds of evidence: a realized BART share, a realized total transit share, and variation in the attributes faced by commuters. The model came close to the first aggregate and missed more of the second."
      }
    ],
    [
      "lead",
      {
        "zh": "识别给出“总体限制”，估计把它变成“随样本变化的规则”。本章用第二章的 MNL 模拟项目做线索：20,000 个模拟通勤者、三个中性标签的备选方案、种子 20260831。目标是看懂**极值估计的统一形式**，以及似然、矩与模拟三条路各自信任什么。",
        "en": "Identification supplies a population restriction; estimation turns it into a rule that varies across samples. The thread is Ch.2’s MNL project: 20,000 simulated commuters, three neutrally labelled alternatives, seed 20260831. The goal is the unified extremum form, and what likelihood, moments, and simulation each trust."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "从总体限制到样本准则",
        "en": "A population restriction becomes a sample criterion"
      },
      "bl": [
        [
          "co",
          "formal",
          {
            "zh": "设总体准则 $Q(\\theta)$、样本准则 $Q_N(\\theta)$。理想样本估计量是 $\\widehat\\theta_N\\in\\argmin_{\\theta\\in\\Theta}Q_N(\\theta)$。这个记号同时覆盖极大似然（负对数似然取反号）、GMM、最小距离与多数模拟估计。**共同形式 $\\ne$ 等价**：它们的总体准则可以选不同的对象。",
            "en": "With population criterion $Q(\\theta)$ and sample criterion $Q_N(\\theta)$, the ideal estimator is $\\widehat\\theta_N\\in\\argmin_{\\theta\\in\\Theta}Q_N(\\theta)$ — covering MLE (minus log-likelihood), GMM, minimum distance, and many simulation estimators. The common form does not make them equivalent: population criteria can select different objects."
          }
        ],
        [
          "p",
          {
            "zh": "代码求值的通常是第三个对象 $\\widetilde Q_{N,a_N,R}(\\theta)$：$a_N$ 是确定性近似控制（网格、容差、积分规则），$R$ 是模拟次数。本章先把样本准则当作精确的，第五章专门研究 $Q_N$ 与 $\\widetilde Q$ 之间的缝隙。",
            "en": "Code usually evaluates a third object, $\\widetilde Q_{N,a_N,R}(\\theta)$: $a_N$ collects deterministic approximation controls, $R$ simulation draws. This chapter treats the sample criterion as exact; Ch.5 studies the gap between $Q_N$ and $\\widetilde Q$."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "一致性需要两种分离：**总体准则选择唯一目标**（识别），**样本准则在估计量可能选到的所有参数上都接近总体准则**（一致逼近）。点态收敛通常不够——一个窄的随机凹陷会随 $N$ 移动，而最小化点会追着它跑。",
            "en": "Consistency needs two separations: the population criterion selects one target (identification), and the sample criterion stays close to it uniformly over the parameter values the estimator may choose. Pointwise convergence is usually insufficient — a narrow random dip can wander and the minimizer chases it."
          }
        ],
        [
          "eq",
          "\\sup_{\\theta\\in\\Theta}\\left|Q_N(\\theta)-Q(\\theta)\\right|\\xrightarrow{p}0,\\qquad Q_N(\\widehat\\theta_N)\\le\\inf_{\\theta\\in\\Theta}Q_N(\\theta)+o_p(1)",
          "一致收敛 + 近似最小化：极值估计量一致性的两个条件",
          "Uniform convergence + approximate minimization: the two conditions behind consistency of extremum estimators"
        ],
        [
          "co",
          "confusion",
          {
            "zh": "若总体准则有多个全局最小点，一致收敛只能把估计量带到那个集合，不能挑出一个总体值。**换算法不会恢复缺失的总体分离。**",
            "en": "If the population criterion has several global minimizers, uniform convergence carries the estimator toward the set but cannot choose a value. **Changing the algorithm does not restore the missing population separation.**"
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "似然使用诱导分布",
        "en": "Likelihood uses the induced distribution"
      },
      "bl": [
        [
          "p",
          {
            "zh": "模型与观测过程共同推出单个记录的密度 $f_\\theta(z)$。独立记录下，平均对数似然 $\\ell_N(\\theta)=\\frac{1}{N}\\sum_i\\log f_\\theta(Z_i)$，MLE 最大化它。**必须使用真正被观测到的记录的密度**：若数据是市场、面板或历史，正确对象可能是联合或条件似然。",
            "en": "The model plus observation process imply a density $f_\\theta(z)$ per record. For independent records, $\\ell_N(\\theta)=\\frac{1}{N}\\sum_i\\log f_\\theta(Z_i)$ and MLE maximizes it. The density must match the records actually observed: markets, panels, or histories may need a joint or conditional likelihood."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "设 $P_0=P_{\\theta_0}$（设定正确），总体对数似然 $\\ell(\\theta)=\\E_0[\\log f_\\theta(Z)]$。则 $\\ell(\\theta_0)-\\ell(\\theta)=D_{\\mathrm{KL}}(P_{\\theta_0}\\Vert P_\\theta)\\ge0$，等号当且仅当两密度几乎处处相等。若模型在 $\\theta_0$ 点识别，$\\theta_0$ 是唯一最大化点。",
            "en": "With correct specification $P_0=P_{\\theta_0}$ and population log-likelihood $\\ell(\\theta)=\\E_0[\\log f_\\theta(Z)]$, $\\ell(\\theta_0)-\\ell(\\theta)=D_{\\mathrm{KL}}(P_{\\theta_0}\\Vert P_\\theta)\\ge0$ with equality iff the densities agree a.e. Point identification makes $\\theta_0$ the unique maximizer."
          }
        ],
        [
          "p",
          {
            "zh": "**似然不绕过识别**：观察等价值有相同的总体对数似然。它也不保证分布假设可信——冲击分布、依赖结构、选择规则、测量过程都进入 $f_\\theta$。潜在异质性常把似然求值变成积分：$f_\\theta(z)=\\int f_\\theta(z\\mid\\nu)\\,dF_\\theta(\\nu)$。积分不改变 MLE 的定义，只改变**要计算什么**。",
            "en": "**Likelihood does not bypass identification** — observationally equivalent values share the population log-likelihood — nor does it make distributional assumptions credible. Latent heterogeneity turns evaluation into integration: $f_\\theta(z)=\\int f_\\theta(z\\mid\\nu)\\,dF_\\theta(\\nu)$. The integral does not change the definition of MLE; it changes what must be computed."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "加总改变统计对象。模型描述个人选择而数据只有市场份额时，不能把未观测的个人选择当成被抽样处理——需要一个针对加总记录的抽样模型或矩准则。",
            "en": "Aggregation changes the statistical object. If the model describes individuals but data record only shares, unobserved individual choices cannot be treated as sampled; you need a sampling model for aggregates or a moment criterion."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "矩：由研究者声明信任什么",
        "en": "Moments let the researcher state what is trusted"
      },
      "bl": [
        [
          "co",
          "formal",
          {
            "zh": "设 $g(\\theta_0):=\\E[m(Z_i,\\theta_0)]=0$，样本矩 $\\bar g_N(\\theta)=\\frac{1}{N}\\sum_i m(Z_i,\\theta)$。GMM 估计量 $\\widehat\\theta_{\\mathrm{GMM}}\\in\\argmin_{\\theta}\\bar g_N(\\theta)^{\\top}W_N\\bar g_N(\\theta)$，$W_N$ 为半正定加权矩阵。",
            "en": "With population moments $g(\\theta_0):=\\E[m(Z_i,\\theta_0)]=0$ and sample moments $\\bar g_N$, the GMM estimator minimizes $\\bar g_N(\\theta)^{\\top}W_N\\bar g_N(\\theta)$ for a positive-semidefinite weight $W_N$."
          }
        ],
        [
          "p",
          {
            "zh": "若 $W$ 正定且总体零点集非空，$\\argmin g^{\\top}Wg=\\{g=0\\}$：**正定权重不会创造识别**。矩的数量也不决定识别——过度识别系统仍可秩亏，恰好识别系统可以全局唯一。做分离工作的是经济变异与 $g(\\theta)$ 的形状。",
            "en": "If $W$ is positive definite with a nonempty zero set, $\\argmin g^{\\top}Wg=\\{g=0\\}$: **a positive-definite weight cannot create identification**. Nor does the number of moments settle it — an overidentified system can still be rank-deficient. Economic variation and the shape of $g(\\theta)$ do the separating."
          }
        ],
        [
          "p",
          {
            "zh": "条件限制产生很多可用矩：由 $\\E[\\rho(Z_i,\\theta_0)\\mid X_i]=0$，任意允许的工具函数 $h(X_i)$ 给出 $\\E[h(X_i)\\rho(Z_i,\\theta_0)]=0$。工具选择影响识别与精度；每个工具都需要经济或抽样论证——**长矩向量不是论证的替代品**。",
            "en": "Conditional restrictions generate many moments: from $\\E[\\rho(Z_i,\\theta_0)\\mid X_i]=0$, any admissible instrument $h(X_i)$ yields $\\E[h(X_i)\\rho(Z_i,\\theta_0)]=0$. Instrument choice affects identification and precision; each needs an economic or sampling argument — a long moment vector is not a substitute."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "当模型矩不可得：模拟进入",
        "en": "Simulation enters when the model moment is unavailable"
      },
      "bl": [
        [
          "co",
          "formal",
          {
            "zh": "设数据矩 $\\mu_0=\\E_0[\\psi(Z)]$，模型矩 $\\mu(\\theta)=\\E_\\theta[\\psi(Z^{\\mathrm{sim}})]$ 无闭式。用 $R$ 个模拟实现近似 $\\widehat\\mu_R^{\\mathrm{sim}}(\\theta)$，SMM 准则为 $(\\widehat\\mu_N^{\\mathrm{data}}-\\widehat\\mu_R^{\\mathrm{sim}})^{\\top}W_{N,R}(\\widehat\\mu_N^{\\mathrm{data}}-\\widehat\\mu_R^{\\mathrm{sim}})$。",
            "en": "With data moment $\\mu_0=\\E_0[\\psi(Z)]$ and no closed form for $\\mu(\\theta)=\\E_\\theta[\\psi(Z^{\\mathrm{sim}})]$, approximate by $R$ draws. The SMM criterion minimizes the distance between data moments and simulated moments."
          }
        ],
        [
          "p",
          {
            "zh": "两种模拟设计行为不同。**观测级**设计对每个观测 $i$ 抽 $\\nu_{ir}$，先对 $r$ 平均再对 $i$ 平均——外层平均也可能平均掉模拟噪声。**全局**设计模拟一个规模 $R$ 的经济并与数据矩比较——固定的 $R$ 留下共同的模拟误差，即使 $N\\to\\infty$ 也不消失。",
            "en": "Two simulation designs differ. An **observation-level** design draws $\\nu_{ir}$ per observation and averages over $r$ then $i$ — the outer average can also average out simulation noise. A **global** design simulates one economy of size $R$: a fixed $R$ leaves common simulation error even as $N$ grows."
          }
        ],
        [
          "p",
          {
            "zh": "**公共随机数**让邻近参数使用同一组底层抽样：$Z_r^{\\mathrm{sim}}(\\theta)=G(\\theta,\\nu_r)$。这把“抽与抽之间的无关差异”从跨参数比较中移除。它是计算准则的设计，不是关于出行者行为的声明；独立的种子检查仍必要。",
            "en": "**Common random numbers** couple nearby parameter values to the same underlying draws, $Z_r^{\\mathrm{sim}}(\\theta)=G(\\theta,\\nu_r)$, removing draw-to-draw noise from cross-parameter comparisons. This is a design for the computed criterion, not a behavioral claim; an independent seed check is still needed."
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "例：随机价格系数 $\\beta_{p,i}=\\bar\\beta_p+\\sigma_p\\nu_i$，$\\nu_i\\sim\\mathcal N(0,1)$。选择概率要对 $\\nu_i$ 积分 logit 概率。SMM 实现可以匹配加总份额与价格条件份额——这是教学模型的模拟扩展，不是关于 BART 乘客异质性的经验声明。",
            "en": "Example: random price coefficient $\\beta_{p,i}=\\bar\\beta_p+\\sigma_p\\nu_i$ with $\\nu_i\\sim\\mathcal N(0,1)$. Choice probabilities integrate the logit probability over $\\nu_i$; SMM can match aggregate and price-conditioned shares — a simulated extension, not an empirical claim about BART riders."
          }
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "模拟进入以后，准则就不再是「算出来的」而是「模拟出来的」，求解器也仍然停在某个容差处：$\\tau$ 越松，报告的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远。这正是矩模拟与数值优化两重误差叠加的地方。",
            "en": "Once simulation enters, the criterion is no longer computed but simulated — and the solver still stops at a tolerance: a looser $\\tau$ leaves the reported $\\hat\\theta$ further from the true $\\theta^*$. This is where simulation error and numerical error compound."
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "线索：同一条 MNL 得分的几种解读",
        "en": "Worked thread: one MNL score, several interpretations"
      },
      "bl": [
        [
          "p",
          {
            "zh": "模拟样本观测份额 $\\widehat s^{\\mathrm{data}}=(0.3979,0.4459,0.1562)^{\\top}$，估计 $\\widehat\\beta=(0.5702,-0.2955,0.9111,-1.0633)^{\\top}$（模拟证据）。对备选常数 $\\alpha_j$，MNL 得分是 $\\frac{\\partial\\ell_N}{\\partial\\alpha_j}=\\frac{1}{N}\\sum_i[\\ind\\{Y_i=j\\}-P_{ij}(\\beta)]$。内点 MLE 处得分为零 $\\to$ **带常数的备选，其拟合加总份额必须等于观测份额**——这是得分方程的结果，不是独立的模型评估。",
            "en": "Simulated shares are $\\widehat s^{\\mathrm{data}}=(0.3979,0.4459,0.1562)^{\\top}$ and $\\widehat\\beta=(0.5702,-0.2955,0.9111,-1.0633)^{\\top}$ (simulated evidence). For an alternative-specific constant, the score is $\\frac{\\partial\\ell_N}{\\partial\\alpha_j}=\\frac{1}{N}\\sum_i[\\ind\\{Y_i=j\\}-P_{ij}(\\beta)]$, zero at an interior MLE — so fitted aggregate shares must equal observed shares. That equality is an algebraic consequence of the score equations, not independent validation."
          }
        ],
        [
          "p",
          {
            "zh": "仓库记录下的拟合份额是 0.397900000022、0.445900000014 与 0.156199999964。它们与模拟份额的一致性是得分方程的代数结果，误差只来自数值计算。",
            "en": "The repository records fitted shares of 0.397900000022, 0.445900000014, and 0.156199999964. Their agreement with the simulated shares is an algebraic consequence of the score equations, up to numerical error."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "同一组方程可作为 GMM 矩：含完整得分向量且唯一零点时，根与 MLE 重合（与权重无关）。",
              "en": "The same equations serve as GMM moments: with the full score and a unique zero, the GMM root coincides with MLE regardless of weight."
            },
            {
              "zh": "只用两个独立的加总份额矩，无法识别全部四个系数——需要涉及匹配质量与价格的条件矩来暴露其余方向。",
              "en": "With only the two independent aggregate-share moments, all four coefficients are unidentified; conditional moments in quality and price expose the remaining directions."
            },
            {
              "zh": "区别到达政策：10% 提价把备选 1 份额从 0.4459 降到 0.4173、人均预期收入从 0.6213 升到 0.6391、平均消费者剩余变化 −0.0601（人工价格单位）。只匹配基线的矩估计器，若没有更多限制，不能确定同样的价格响应。",
              "en": "The distinction reaches policy: a 10% price rise moves alternative-1 share $0.4459 \\to 0.4173$, expected receipts $0.6213 \\to 0.6391$, mean CS change $-0.0601$. A moment estimator matching only baseline shares would not determine the same price response."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "在 $\\widehat\\beta$ 处，把备选 1 的模拟价格乘以 1.1，其拟合份额从 0.4459 降到 0.4173；人均预期收入从 0.6213 升到 0.6391，平均消费者剩余变化为 −0.0601（人工价格单位）。这些输出用的是完整的拟合 MNL 概率映射。",
            "en": "At $\\widehat\\beta$, multiplying the simulated price of alternative 1 by 1.1 lowers its fitted share from 0.4459 to 0.4173. Expected payment receipts per simulated person rise from 0.6213 to 0.6391, and mean consumer surplus changes by $-0.0601$ in the artificial price unit. These outputs use the complete fitted MNL probability map."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "当模型只是近似",
        "en": "When the model is an approximation"
      },
      "bl": [
        [
          "co",
          "formal",
          {
            "zh": "真实分布未必属于模型族，但估计量仍有总体极限，其极限由准则定义：$\\theta^*(Q,P_0)\\in\\argmin_{\\theta\\in\\Theta}Q(\\theta;P_0)$ 称为**伪真参数**。设定错误的 MLE 选择 KL 距离最小的族成员；设定错误的 GMM 选择按 $W$ 权衡非零总体矩的参数——**权重可以改变伪真参数本身**。",
            "en": "The true distribution need not lie in the model family, yet an estimator still has a population limit defined by its criterion: the **pseudo-true parameter** $\\theta^*(Q,P_0)\\in\\argmin_{\\theta\\in\\Theta}Q(\\theta;P_0)$. Misspecified MLE picks the KL-closest member; misspecified GMM trades off nonzero moments according to $W$ — a different weight can change the pseudo-true parameter itself."
          }
        ],
        [
          "p",
          {
            "zh": "估计准则下的“最近模型”未必是政策目标下的最近。似然可以拟合常见选择，却错过驱动产品下架或票价政策的稀有替代边际；矩估计若瞄准对应的条件响应则可以保护该边际，但会忽略其他特征。**估计量选择 = 你信任什么证据 + 模型要支撑什么决策。**",
            "en": "Closest under the estimation criterion need not be closest for the policy target. A likelihood may fit common choices while missing a rare substitution margin that drives a removal or fare policy; a moment estimator can protect that margin if it targets the conditional response, ignoring other features. Estimator choice is tied to the evidence you trust and the decision the model must support."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "本章确立了什么",
        "en": "What the investigation established"
      },
      "bl": [
        [
          "ul",
          [
            {
              "zh": "估计量 = 连接模型限制与数据的样本规则；MLE 用诱导分布，GMM 用声明的总体矩，SMM 用模拟近似矩。",
              "en": "An estimator is the sample rule connecting a model restriction to data; MLE uses the induced distribution, GMM stated moments, SMM simulated moments."
            },
            {
              "zh": "三者共享极值形式，但在设定错误下总体目标可以不同。",
              "en": "They share an extremum form, yet need not share a population target under misspecification."
            },
            {
              "zh": "一致逼近 + 总体分离解释一致性；正定 GMM 权重造不出唯一零点。",
              "en": "Uniform approximation and population separation explain consistency; a positive-definite weight cannot manufacture a unique zero."
            },
            {
              "zh": "在模拟线索中，精确份额拟合来自常数得分方程——不提供独立的替代行为证据。",
              "en": "In the simulated thread, exact share fit follows from the constant-score equations and supplies no independent evidence on substitution."
            }
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（计算与可复现性）**：运行 `code/ch09/scripts/make_textbook_outputs.py`，并用 `results/ch02/manifest.json` 核对模拟份额、模拟估计与 10% 提价输出。",
            "en": "**Exercise (computation and reproducibility):** run `code/ch09/scripts/make_textbook_outputs.py` and use `results/ch02/manifest.json` to verify the simulated shares, the simulated estimate, and the 10% price outputs."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "一旦准则选定，另一个区分出现：数学估计量 $\\widehat\\theta_N$ 还不是代码返回的数——积分、容差、导数与停止规则决定那个数。第五章处理的就是这条缝隙。",
            "en": "Once the criterion is chosen, another gap appears: the mathematical estimator is not yet the number returned by code — integration, tolerances, derivatives, stopping rules decide it. That gap is Chapter 5."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "以下练习对应教材第 4 章 Exercises 的三个分组：解读、推导、计算与可复现性；每道题都给出详细解析。",
            "en": "The exercises below reproduce Chapter 4’s Exercises in its three groups: Interpretation, Derivation, and Computation and reproducibility; each carries a detailed solution."
          }
        ],
        [
          "p",
          {
            "zh": "**解读（Interpretation）**",
            "en": "**Interpretation**"
          }
        ],
        [
          "q",
          {
            "zh": "一个数据集包含个人选择，而一份公开报告只包含线路份额。解释为什么这两个来源一般不具有相同的似然。",
            "en": "A dataset contains individual choices, while a public report contains only route shares. Explain why the two sources do not generally have the same likelihood."
          },
          [
            [
              "似然必须是**真正被观测到的记录**的密度。个人数据给出 $\\prod_i P_{ij}$；只观测到份额时，记录是份额向量，其抽样分布（多项分布或渐近正态，均值与协方差结构不同）不等于个人选择的乘积，未观测的个人选择不能被当成已抽样。正确做法是为加总记录写一个抽样模型，或改用矩准则。",
              "The likelihood must be the density of the records **actually observed**. Individual data give $\\prod_i P_{ij}$; when only shares are recorded, the record is the share vector, whose sampling distribution (multinomial or asymptotically normal, with a different mean-covariance structure) is not the product over individuals, and unobserved individual choices cannot be treated as sampled. Either write a sampling model for the aggregate records or use a moment criterion.",
              true,
              "似然必须是真正被观测到的记录 $y$ 的密度 $f(y;\\theta)$。个人数据下记录是每个人的选择，似然是 $\\prod_i P_{ij}$；只观测到份额时记录是份额向量，它的抽样分布是多项分布或渐近正态，均值为 $s(\\theta)$，协方差携带份额之间的约束结构，与个人选择的乘积不是同一个函数，未观测的个人选择也不能被当成已抽样。把份额当作 $N$ 个独立个人观测会高估信息量、低估标准误，因为份额分量之和为 1、彼此相互约束。正确做法是为加总记录写一个抽样模型，或者改用矩准则 $g(\\theta)=\\E[m]-\\widehat\\mu^{\\mathrm{data}}$。选项 1 以均值相同推出似然相同，忽略了分布；选项 2 反过来否定个人选择被真正观测到时个人似然的正确性。",
              "The likelihood must be the density $f(y;\\theta)$ of the record $y$ that is actually observed. With individual data the record is each person choice, giving $\\prod_i P_{ij}$; when only shares are recorded the record is the share vector, whose sampling distribution is multinomial or asymptotically normal with mean $s(\\theta)$ and a covariance that carries the constraint structure of shares, not a product over individuals, and the unobserved individual choices cannot be treated as sampled. Treating shares as $N$ independent individual observations overstates the information and understates standard errors, because the share components sum to one and are mutually constrained. The right response is to write a sampling model for the aggregate records or to switch to a moment criterion such as $g(\\theta)=\\E[m]-\\widehat\\mu^{\\mathrm{data}}$. Option 1 infers equal likelihoods from equal means and ignores the distribution, and option 2 wrongly denies that the individual likelihood is the correct object when individual choices are genuinely recorded."
            ],
            [
              "两者的似然完全相同，因为份额就是个人选择的平均值。",
              "The two likelihoods are identical because shares are averages of individual choices.",
              false,
              "均值相同不等于分布相同。个人似然刻画选择的联合概率；份额的分布还依赖抽样方案，且含有更少的独立信息。",
              "Equal means do not imply equal distributions. The individual likelihood describes the joint probability of choices, while the share distribution also depends on the sampling scheme and contains less independent information."
            ],
            [
              "个人似然忽略了加总，所以它总是错的。",
              "The individual likelihood ignores aggregation, so it is always wrong.",
              false,
              "当个人选择确实被观测到时，个人似然是正确的对象；错误只会发生在把加总记录当作个人记录时。",
              "When individual choices are genuinely observed, the individual likelihood is the correct object; the error arises only when aggregate records are passed off as individual ones."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "针对 BART 对照，提出一个似然对象、一个矩对象和一个未被瞄准的事实，并说明各自需要什么额外数据。",
            "en": "For the BART comparison, propose one likelihood object, one moment object, and one untargeted fact. State what extra data each would require."
          },
          [
            [
              "似然对象：给定属性的个人方式选择概率 $\\prod_i P_{ij}$，需要个人层面的选择记录与抽样框。矩对象：已实现的 BART 份额与整体公交份额等目标矩，$g(\\theta)=\\E[m]-\\widehat\\mu^{\\mathrm{data}}$，需要实现份额加上属性的联合分布。未瞄准事实：出行者在含步行接驳的备选之间的分配误差（McFadden 回顾中提到的模式分配错误），保留在准则之外作为独立检查，需要分方式的分配记录。",
              "Likelihood object: individual mode-choice probabilities given attributes, $\\prod_i P_{ij}$, requiring individual choice records and the sampling frame. Moment object: realized BART and total-transit shares, $g(\\theta)=\\E[m]-\\widehat\\mu^{\\mathrm{data}}$, requiring the realized shares plus the joint distribution of attributes. Untargeted fact: the misallocation of travellers among alternatives involving walk access reported in McFadden’s retrospective, held out as an independent check and requiring the mode-allocation record.",
              true,
              "三者在估计流程中的角色不同，这正是要区分它们的理由。似然对象需要个人层面的选择记录：$\\prod_i P_{ij}$ 是关于个人选择记录的密度，需要个人数据与抽样框。矩对象需要实现份额与属性分布：$g(\\theta)=\\E[m]-\\widehat\\mu^{\\mathrm{data}}$ 把已实现的 BART 与整体公交份额当作目标矩，估计时进入准则。未被瞄准的事实必须留在准则之外：例如 McFadden 回顾中提到的含步行接驳备选之间的分配误差，估计时不匹配它，估计完成后才用它检验模型；若把它也放进准则，它「通过」就只是机械拟合，不能构成独立评估。选项 1 抹掉了这个区别，选项 2 重复了第 1 题的错误，以为似然对象只需要公开份额。",
              "The three objects play different roles in the estimation pipeline, which is why they must be separated. The likelihood object needs individual-level choice records: $\\prod_i P_{ij}$ is a density for individual records, so it requires individual data and the sampling frame. The moment object needs realized shares plus the distribution of attributes: $g(\\theta)=\\E[m]-\\widehat\\mu^{\\mathrm{data}}$ uses the realized BART and total-transit shares as target moments and enters the criterion at estimation time. The untargeted fact must be held out of the criterion: the misallocation of travellers among walk-access alternatives reported in the McFadden retrospective is not matched during estimation and is used only afterwards as an independent check; were it included as a moment, passing it would be mere mechanical fit. Option 1 erases that distinction, and option 2 repeats the error of exercise 1 by implying that an individual likelihood can be built from public shares alone."
            ],
            [
              "未瞄准事实就是矩对象，两者没有区别。",
              "The untargeted fact is just the moment object; there is no distinction.",
              false,
              "矩对象进入准则、被用来选择参数；未瞄准事实不进入准则，用来事后检验。二者在估计流程中的角色不同。",
              "The moment object enters the criterion and selects the parameters; the untargeted fact stays out and tests the model afterwards. Their roles in the estimation pipeline differ."
            ],
            [
              "似然对象只需要公开报告中的线路份额。",
              "The likelihood object requires only the route shares in the public report.",
              false,
              "这正是第 1 题的错误：个人似然需要个人选择记录；只有份额时对象必须换成加总抽样模型或矩。",
              "This repeats the error of exercise 1: an individual likelihood needs individual records; with shares alone the object must become an aggregate sampling model or a moment."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "解释为什么正定 GMM 权重在设定正确时改变效率，而在设定错误时可能改变伪真参数。",
            "en": "Explain why a positive definite GMM weight changes efficiency under correct specification but may change the pseudo-true parameter under misspecification."
          },
          [
            [
              "设定正确时 $g(\\theta_0)=0$，任何正定 $W$ 都使 $\\theta_0$ 成为总体准则的零点，故总体目标不变；$W$ 只通过渐近方差影响效率，最优权重取矩的协方差逆。设定错误时 $g(\\theta)\\ne0$ 对所有 $\\theta$ 成立，最小化 $g^{\\top}Wg$ 就是在不同 $W$ 下权衡非零矩，伪真参数 $\\theta^*(Q,P_0)$ 因此随 $W$ 改变。",
              "Under correct specification $g(\\theta_0)=0$, so every positive definite $W$ makes $\\theta_0$ a zero of the population criterion; the target is unchanged and $W$ affects only asymptotic variance, with the optimal weight the inverse covariance of the moments. Under misspecification $g(\\theta)\\ne0$ for all $\\theta$, so minimizing $g^{\\top}Wg$ trades off nonzero moments differently for different $W$, and the pseudo-true parameter $\\theta^*(Q,P_0)$ changes with $W$.",
              true,
              "设定正确时 $g(\\theta_0)=0$，于是对任何正定 $W$ 都有 $g(\\theta_0)^{\\top}Wg(\\theta_0)=0$，而 $g^{\\top}Wg\\ge0$，所以 $\\theta_0$ 总是总体准则的最小点，总体目标不随 $W$ 改变；此时 $W$ 只通过渐近方差影响效率，最优权重取矩的协方差逆 $\\Omega^{-1}$。设定错误时 $g(\\theta)\\ne0$ 对所有 $\\theta$ 成立，最小化 $g^{\\top}Wg$ 就是在不同的 $W$ 下权衡各个非零矩，伪真参数 $\\theta^*(Q,P_0)$ 因而随 $W$ 改变。结论：权重不能创造识别，也不能在设定正确时改变总体目标，但它在设定错误时是准则的一部分，参与定义「最近」的参数。选项 1 以为设定正确时权重也移动目标，选项 2 以为权重能创造识别，而正定性只保证 $\\arg\\min g^{\\top}Wg=\\{g=0\\}$。",
              "Under correct specification $g(\\theta_0)=0$, so for every positive definite $W$ we get $g(\\theta_0)^{\\top}Wg(\\theta_0)=0$ while $g^{\\top}Wg\\ge0$; hence $\\theta_0$ is always a minimizer of the population criterion and the population target does not move with $W$. The weight then affects only the asymptotic variance, and the efficient choice is $W=\\Omega^{-1}$, the inverse covariance of the moments. Under misspecification $g(\\theta)\\ne0$ for every $\\theta$, so minimizing $g^{\\top}Wg$ trades the nonzero moments off differently for different $W$, and the pseudo-true parameter $\\theta^*(Q,P_0)$ changes with $W$. The conclusion is that a weight can neither create identification nor change the population target under correct specification, but under misspecification it is part of the criterion and helps define which parameter is closest. Option 1 wrongly says a weight moves the pseudo-true parameter under correct specification, and option 2 credits the weight with creating identification, whereas positive definiteness only guarantees $\\arg\\min g^{\\top}Wg=\\{g=0\\}$."
            ],
            [
              "正定权重在设定正确时也会改变伪真参数，所以应当使用单位矩阵。",
              "A positive definite weight changes the pseudo-true parameter even under correct specification, so the identity matrix should be used.",
              false,
              "设定正确时总体零点固定，$W$ 只影响方差；用单位矩阵只会损失效率，不会「修正」任何目标。",
              "Under correct specification the population zero is fixed and $W$ affects only variance; using the identity matrix sacrifices efficiency without correcting any target."
            ],
            [
              "正定权重可以创造识别，因此设定错误时选择正确的 $W$ 能恢复一致估计。",
              "A positive definite weight can create identification, so choosing the right $W$ restores consistency under misspecification.",
              false,
              "正定 $W$ 不创造识别：$\\arg\\min g^{\\top}Wg=\\{g=0\\}$。设定错误时零点集可能为空，换 $W$ 只是换一个权衡，不恢复 $g=0$。",
              "Positive definiteness creates no identification: $\\arg\\min g^{\\top}Wg=\\{g=0\\}$. Under misspecification the zero set may be empty, and changing $W$ only changes the trade-off, not the absence of a zero."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "区分「观测级模拟」与「单一全局模拟经济」。对观测个体取平均可以削减哪一种误差？",
            "en": "Distinguish observation-level simulation from a single global simulated economy. Which error can averaging over observed people reduce?"
          },
          [
            [
              "观测级设计对每个观测 $i$ 抽 $\\nu_{ir}$，先对 $r$ 平均再对 $i$ 平均；外层对观测的平均也会平均掉模拟噪声，故该模拟误差随 $N$ 减小。全局设计只模拟一个规模 $R$ 的经济并与数据矩比较，$R$ 固定时留下**共同的模拟误差**，$N\\to\\infty$ 也不消失。对观测个体取平均削减的是观测级设计的模拟噪声。",
              "An observation-level design draws $\\nu_{ir}$ for each observed $i$ and averages over $r$ then $i$; the outer average over observations also averages out simulation noise, so that error shrinks with $N$. A global design simulates one economy of size $R$ and compares its moments with the data moments; with $R$ fixed it leaves a **common simulation error** that does not vanish as $N\\to\\infty$. Averaging over observed people reduces the observation-level simulation noise.",
              true,
              "两种设计都近似同一个 $\\mu(\\theta)$，差别在模拟误差的随机结构。观测级设计对每个观测 $i$ 抽 $\\nu_{ir}$，得到 $\\widehat P_{ij}^{(R)}=\\frac{1}{R}\\sum_r P_j(x_i,\\nu_{ir};\\theta)$，先对 $r$ 平均、再对观测 $i$ 平均，外层平均把每个观测上的模拟噪声也平均掉，故该误差随 $N$ 减小。全局设计只抽一个规模 $R$ 的模拟经济，$\\widehat s_j^{\\mathrm{sim}}=\\frac{1}{R}\\sum_r P_j(x_r,\\nu_r;\\theta)$，它与数据矩的差含一个共同模拟误差：$R$ 固定时这个成分不随 $N$ 缩小，再多观测也削减不了它。所以对观测个体取平均削减的是观测级设计的模拟噪声。选项 1 以为两者都随 $N$ 消失；选项 2 以为对观测平均能削减全局设计的共同误差，但那个误差在模拟经济内部，不在数据矩上。",
              "Both designs approximate the same $\\mu(\\theta)$, and they differ in the random structure of the simulation error. The observation-level design draws $\\nu_{ir}$ for each observation $i$ and forms $\\widehat P_{ij}^{(R)}=\\frac{1}{R}\\sum_r P_j(x_i,\\nu_{ir};\\theta)$; averaging over $r$ and then over observations also averages the simulation noise attached to each observation, so that error shrinks with $N$. The global design draws one simulated economy of size $R$, $\\widehat s_j^{\\mathrm{sim}}=\\frac{1}{R}\\sum_r P_j(x_r,\\nu_r;\\theta)$, and its gap from the data moments contains a common simulation error that does not shrink with $N$ at fixed $R$. Averaging over observed people therefore reduces the observation-level simulation noise. Option 1 wrongly says both errors vanish with $N$, and option 2 wrongly expects averaging over observations to reduce the common error, which lives inside the simulated economy rather than in the data moments."
            ],
            [
              "两种模拟误差都会在 $R$ 固定时随 $N\\to\\infty$ 消失。",
              "Both simulation errors vanish as $N\\to\\infty$ with $R$ fixed.",
              false,
              "全局设计的共同模拟误差在 $R$ 固定时不随 $N$ 消失；这正是它需要额外处理的原因。",
              "The global design’s common simulation error does not vanish with $N$ at fixed $R$; that is exactly why it needs separate treatment."
            ],
            [
              "对观测个体取平均可以削减全局设计中的共同模拟误差。",
              "Averaging over observed people reduces the common simulation error of the global design.",
              false,
              "全局设计只有一个模拟经济，对观测取平均作用在数据矩上，削减不了模拟经济内部的共同误差。",
              "The global design has a single simulated economy; averaging over observations acts on the data moments and cannot reduce the common error inside that simulated economy."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**推导（Derivation）**",
            "en": "**Derivation**"
          }
        ],
        [
          "q",
          {
            "zh": "证明极值估计量一致性定理，并给出 $C_\\epsilon$ 上的显式分离常数。",
            "en": "Prove the extremum consistency theorem with an explicit separation constant for $C_\\epsilon$."
          },
          [
            [
              "取 $C_\\epsilon=\\{\\theta:\\|\\theta-\\theta_0\\|\\ge\\epsilon\\}$，由紧性、$Q$ 连续与唯一最小值，$\\delta_\\epsilon:=\\inf_{\\theta\\in C_\\epsilon}Q(\\theta)-Q(\\theta_0)>0$。在 $\\sup_\\Theta|Q_N-Q|<\\frac{\\delta_\\epsilon}{3}$ 上，$\\theta\\in C_\\epsilon$ 时 $Q_N(\\theta)\\ge Q(\\theta)-\\frac{\\delta_\\epsilon}{3}\\ge Q(\\theta_0)+\\frac{2\\delta_\\epsilon}{3}$；而近似最小化给出 $Q_N(\\widehat\\theta_N)\\le Q_N(\\theta_0)+o_p(1)\\le Q(\\theta_0)+\\frac{\\delta_\\epsilon}{3}+o_p(1)$。故 $\\widehat\\theta_N\\in C_\\epsilon$ 的概率趋于零，即 $\\widehat\\theta_N\\xrightarrow{p}\\theta_0$。",
              "Let $C_\\epsilon=\\{\\theta:\\|\\theta-\\theta_0\\|\\ge\\epsilon\\}$. Compactness, continuity and a unique minimum give the explicit constant $\\delta_\\epsilon:=\\inf_{\\theta\\in C_\\epsilon}Q(\\theta)-Q(\\theta_0)>0$. On $\\sup_\\Theta|Q_N-Q|<\\frac{\\delta_\\epsilon}{3}$, for $\\theta\\in C_\\epsilon$ we have $Q_N(\\theta)\\ge Q(\\theta)-\\frac{\\delta_\\epsilon}{3}\\ge Q(\\theta_0)+\\frac{2\\delta_\\epsilon}{3}$, while approximate minimization gives $Q_N(\\widehat\\theta_N)\\le Q_N(\\theta_0)+o_p(1)\\le Q(\\theta_0)+\\frac{\\delta_\\epsilon}{3}+o_p(1)$. Hence $\\Prb(\\widehat\\theta_N\\in C_\\epsilon)\\to0$ and $\\widehat\\theta_N\\xrightarrow{p}\\theta_0$.",
              true,
              "分离常数 $\\delta_\\epsilon$ 的作用是把「总体唯一最小值」翻译成一个可以在样本准则上量化的正间隙。三个条件各司其职：紧性加唯一性给出 $\\delta_\\epsilon>0$，一致收敛让样本准则保持这个间隙，近似最小化排除 $C_\\epsilon$ 内的点。",
              "The separation constant $\\delta_\\epsilon$ translates “a unique population minimum” into a positive gap that can be measured on the sample criterion. The conditions divide the work: compactness plus uniqueness give $\\delta_\\epsilon>0$, uniform convergence preserves the gap in the sample, and approximate minimization rules out points of $C_\\epsilon$."
            ],
            [
              "$\\delta_\\epsilon$ 可以取零，因为 $Q$ 连续。",
              "$\\delta_\\epsilon$ can be taken to be zero because $Q$ is continuous.",
              false,
              "连续性配合紧性与唯一最小值恰好保证 $\\delta_\\epsilon>0$；若 $\\delta_\\epsilon=0$，分离不成立，结论无法得到。",
              "Continuity together with compactness and a unique minimizer is exactly what makes $\\delta_\\epsilon>0$; with $\\delta_\\epsilon=0$ there is no separation and the argument fails."
            ],
            [
              "点态收敛就足够，不需要一致收敛。",
              "Pointwise convergence suffices; uniform convergence is unnecessary.",
              false,
              "点态收敛允许一个窄的随机凹陷在参数空间游走，最小化点可能追着它跑；定理用的是上确界形式的一致收敛。",
              "Pointwise convergence allows a narrow random dip to wander across the parameter space and the minimizer to chase it; the theorem uses uniform (sup-norm) convergence."
            ],
            [
              "结论可以直接推出，因为 $Q_N$ 是 $Q$ 的无偏估计。",
              "The result follows directly because $Q_N$ is an unbiased estimator of $Q$.",
              false,
              "定理不假设无偏性，也无法由无偏性推出；它需要的是准则函数上的一致逼近与近似最小化条件。",
              "The theorem assumes neither unbiasedness nor needs it; it requires uniform approximation of the criterion and an approximate-minimizer condition."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "推导 $\\ell(\\theta_0)-\\ell(\\theta)=D_{\\mathrm{KL}}(P_{\\theta_0}\\Vert P_\\theta)\\ge0$，并说明点识别在何处进入、何处不进入。",
            "en": "Derive $\\ell(\\theta_0)-\\ell(\\theta)=D_{\\mathrm{KL}}(P_{\\theta_0}\\Vert P_\\theta)\\ge0$. Explain where point identification enters and where it does not."
          },
          [
            [
              "在 $P_{\\theta_0}$ 下取期望：$\\ell(\\theta_0)-\\ell(\\theta)=\\E_0[\\log(\\frac{f_{\\theta_0}}{f_\\theta})]$，即 KL 散度；由 Jensen 不等式（$-\\log$ 为凸）非负，等号当且仅当两密度几乎处处相等。**非负性与等号条件不需要识别**；点识别只在把 $\\theta_0$ 变成唯一最大化点时进入：若 $\\theta'$ 与 $\\theta_0$ 观察等价，则 $f_{\\theta'}=f_{\\theta_0}$ 几乎处处成立，KL 间隙为零。",
              "Take expectations under $P_{\\theta_0}$: $\\ell(\\theta_0)-\\ell(\\theta)=\\E_0[\\log(\\frac{f_{\\theta_0}}{f_\\theta})]$, the KL divergence. Jensen’s inequality (convexity of $-\\log$) makes it nonnegative, with equality iff the densities agree almost everywhere. **Nonnegativity and the equality condition need no identification**; point identification enters only to make $\\theta_0$ the unique maximizer: an observationally equivalent $\\theta'$ satisfies $f_{\\theta'}=f_{\\theta_0}$ almost everywhere and yields a zero KL gap.",
              true,
              "在 $P_{\\theta_0}$ 下取期望：$\\ell(\\theta_0)-\\ell(\\theta)=\\E_0[\\log(\\frac{f_{\\theta_0}}{f_\\theta})]=D_{\\mathrm{KL}}(P_{\\theta_0}\\Vert P_\\theta)$。由于 $-\\log$ 是凸函数，Jensen 不等式给出该期望不小于 $-\\log\\E_0[\\frac{f_\\theta}{f_{\\theta_0}}]=-\\log 1=0$，等号当且仅当 $f_\\theta=f_{\\theta_0}$ 几乎处处成立。这个非负性与等号条件只是代数事实，不需要识别；点识别只在把 $\\theta_0$ 变成唯一最大化点时进入：若 $\\theta\\prime$ 与 $\\theta_0$ 观察等价，则 $f_{\\theta\\prime}=f_{\\theta_0}$ 几乎处处，KL 间隙为零，$\\theta\\prime$ 与 $\\theta_0$ 并列为最大化点。结论：似然不绕过识别，观察等价值有相同的总体对数似然。选项 2 把 KL 非负性当成需要识别的结论；选项 3 忘了推导显式用了 $P_0=P_{\\theta_0}$，设定错误时伪真参数取代 $\\theta_0$。",
              "Take expectations under $P_{\\theta_0}$: $\\ell(\\theta_0)-\\ell(\\theta)=\\E_0[\\log(\\frac{f_{\\theta_0}}{f_\\theta})]=D_{\\mathrm{KL}}(P_{\\theta_0}\\Vert P_\\theta)$. Since $-\\log$ is convex, Jensen gives a value at least $-\\log\\E_0[\\frac{f_\\theta}{f_{\\theta_0}}]=-\\log 1=0$, with equality if and only if $f_\\theta=f_{\\theta_0}$ almost everywhere. Nonnegativity and the equality condition are algebra and need no identification; point identification enters only to make $\\theta_0$ the unique maximizer, because an observationally equivalent $\\theta\\prime$ satisfies $f_{\\theta\\prime}=f_{\\theta_0}$ almost everywhere, has a zero KL gap, and ties with $\\theta_0$. The conclusion is that likelihood does not bypass identification: observationally equivalent values share the population log-likelihood. Option 2 wrongly makes KL nonnegativity require identification, and option 3 forgets that the derivation uses $P_0=P_{\\theta_0}$ explicitly, so under misspecification a pseudo-true parameter replaces $\\theta_0$."
            ],
            [
              "KL 非负性本身要求模型在 $\\theta_0$ 处点识别。",
              "The nonnegativity of the KL divergence itself requires point identification at $\\theta_0$.",
              false,
              "非负性来自 Jensen 不等式，与识别无关；两个不同参数可以有零 KL 间隙（即同一分布）。",
              "Nonnegativity comes from Jensen’s inequality and has nothing to do with identification; two distinct parameters can have a zero KL gap (the same distribution)."
            ],
            [
              "即使设定错误，$\\ell(\\theta_0)-\\ell(\\theta)=D_{\\mathrm{KL}}$ 也成立，因为 $P_0=P_{\\theta_0}$ 总可假设。",
              "Even under misspecification $\\ell(\\theta_0)-\\ell(\\theta)=D_{\\mathrm{KL}}$ holds, since $P_0=P_{\\theta_0}$ can always be assumed.",
              false,
              "推导显式使用了 $P_0=P_{\\theta_0}$（设定正确）；设定错误时总体准则变为 KL 距离最小化，伪真参数取代 $\\theta_0$。",
              "The derivation explicitly uses $P_0=P_{\\theta_0}$ (correct specification); under misspecification the population criterion becomes KL minimization and a pseudo-true parameter replaces $\\theta_0$."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "证明正定权重不创造识别的命题，并构造一个两参数、三矩、在每点秩为一的矩映射。",
            "en": "Prove that a positive definite weight does not create identification, and construct a two-parameter moment map with three moments whose rank is one at every parameter value."
          },
          [
            [
              "证明：$W$ 正定 $\\Rightarrow x^{\\top}Wx\\ge0$，等号仅当 $x=0$；故 $g^{\\top}Wg$ 的最小值 0 恰在零点集 $\\{g(\\theta)=0\\}$ 上达到，$\\arg\\min g^{\\top}Wg=\\{g=0\\}$。构造：$g(\\theta)=(\\theta_1+\\theta_2,\\,2(\\theta_1+\\theta_2),\\,3(\\theta_1+\\theta_2))$，其 Jacobian 的两列都是 $(1,2,3)^{\\top}$，处处秩一，零点集是直线 $\\theta_1+\\theta_2=0$ 而非单点——$q=3>k=2$ 但不识别。",
              "Proof: positive definiteness gives $x^{\\top}Wx\\ge0$ with equality only at $x=0$, so $g^{\\top}Wg$ reaches its minimum 0 exactly on the zero set, $\\arg\\min g^{\\top}Wg=\\{g=0\\}$. Construction: $g(\\theta)=(\\theta_1+\\theta_2,\\,2(\\theta_1+\\theta_2),\\,3(\\theta_1+\\theta_2))$, whose Jacobian has $(1,2,3)^{\\top}$ in both columns — rank one everywhere, with zero set the line $\\theta_1+\\theta_2=0$ rather than a point: $q=3>k=2$ yet unidentified.",
              true,
              "这个构造直接反驳「矩多于参数就一定识别」：三个矩都只是同一个标量函数的倍数，所以它们携带的信息与一个矩相同。识别由 $g(\\theta)$ 的形状决定，不由 $q$ 与 $k$ 的比较决定。",
              "The construction refutes “more moments than parameters implies identification”: all three moments are multiples of one scalar function, so they carry the information of a single moment. Identification is decided by the shape of $g(\\theta)$, not by comparing $q$ with $k$."
            ],
            [
              "$q>k$ 保证 Jacobian 满列秩，因此该命题多余。",
              "$q>k$ guarantees full column rank of the Jacobian, so the proposition is redundant.",
              false,
              "秩亏可以发生在 $q>k$ 时，上面的构造正是例子；$q>k$ 只是说系统可能过度识别，不保证秩。",
              "Rank deficiency can occur with $q>k$, as the construction shows; $q>k$ only says the system may be overidentified, not that it has full rank."
            ],
            [
              "正定 $W$ 通过加权把零点集缩成单点，因此它可以帮助识别。",
              "A positive definite $W$ shrinks the zero set to a point through weighting, so it can help identification.",
              false,
              "加权不改变零点集：$g^{\\top}Wg=0\\iff g=0$。收缩零点集需要修改矩函数或增加外生变异。",
              "Weighting does not change the zero set: $g^{\\top}Wg=0\\iff g=0$. Shrinking it requires different moments or additional exogenous variation."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "从 MNL 似然出发推导份额得分方程，并说明为什么带常数的备选在内点最优处其拟合加总份额必须等于观测份额。",
            "en": "Starting from an MNL likelihood, derive the share score. Show why alternative constants force fitted aggregate shares to match observed shares at an interior optimum."
          },
          [
            [
              "设 $P_{ij}=\\frac{\\exp(\\alpha_j+x_{ij}^{\\top}\\beta)}{\\sum_k\\exp(\\alpha_k+x_{ik}^{\\top}\\beta)}$。对 $\\alpha_j$ 求导：$\\frac{\\partial P_{ij}}{\\partial\\alpha_j}=P_{ij}(1-P_{ij})$，而 $k\\ne j$ 时 $\\frac{\\partial P_{ik}}{\\partial\\alpha_j}=-P_{ij}P_{ik}$。于是 $\\frac{\\partial\\ell_N}{\\partial\\alpha_j}=\\frac{1}{N}\\sum_i[\\ind\\{Y_i=j\\}-P_{ij}]$。内点 MLE 处该式为零，故 $\\frac{1}{N}\\sum_i P_{ij}=\\frac{1}{N}\\sum_i\\ind\\{Y_i=j\\}$：每个带常数备选的拟合加总份额等于观测份额。",
              "With $P_{ij}=\\frac{\\exp(\\alpha_j+x_{ij}^{\\top}\\beta)}{\\sum_k\\exp(\\alpha_k+x_{ik}^{\\top}\\beta)}$, differentiation gives $\\frac{\\partial P_{ij}}{\\partial\\alpha_j}=P_{ij}(1-P_{ij})$ and, for $k\\ne j$, $\\frac{\\partial P_{ik}}{\\partial\\alpha_j}=-P_{ij}P_{ik}$. Hence $\\frac{\\partial\\ell_N}{\\partial\\alpha_j}=\\frac{1}{N}\\sum_i[\\ind\\{Y_i=j\\}-P_{ij}]$. At an interior MLE this is zero, so $\\frac{1}{N}\\sum_i P_{ij}=\\frac{1}{N}\\sum_i\\ind\\{Y_i=j\\}$: the fitted aggregate share equals the observed share for each alternative with an estimated constant.",
              true,
              "这是**得分方程**的代数结果。仓库记录的拟合份额 0.397900000022、0.445900000014、0.156199999964 与观测份额 0.3979、0.4459、0.1562 的接近，只说明优化收敛与数值精度，不构成对替代行为的独立检验。",
              "This is an algebraic consequence of the **score equations**. The repository’s fitted shares 0.397900000022, 0.445900000014, 0.156199999964 matching 0.3979, 0.4459, 0.1562 only reflects optimizer convergence and numerical precision — not independent evidence on substitution."
            ],
            [
              "份额相等说明模型在替代模式上设定正确。",
              "Equal shares show the model is correctly specified in its substitution patterns.",
              false,
              "相等是常数得分方程的结果，无论替代模式对错都成立；它不携带关于替代的信息。",
              "Equality follows from the constant-score equations regardless of the substitution pattern, so it carries no information about substitution."
            ],
            [
              "得分恒为零，与参数取值无关。",
              "The score is identically zero for every parameter value.",
              false,
              "得分只在最优处为零；它是参数与数据的函数，一般非零。恒为零意味着似然对常数不敏感，与 MNL 不符。",
              "The score is zero only at the optimum; it is a nontrivial function of parameters and data. Identically zero would mean the likelihood is insensitive to the constants, which is not true for MNL."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "对 $\\beta_{p,i}=\\bar\\beta_p+\\sigma_p\\nu_i$，写出选择概率的观测级模拟器，以及针对加总份额的全局 SMM 准则。",
            "en": "For $\\beta_{p,i}=\\bar\\beta_p+\\sigma_p\\nu_i$, write an observation-level simulator for choice probabilities and a global SMM criterion for aggregate shares."
          },
          [
            [
              "观测级：对每个观测 $i$ 与 $r=1,\\dots,R$ 抽 $\\nu_{ir}$，$\\beta_{p,ir}=\\bar\\beta_p+\\sigma_p\\nu_{ir}$，$\\widehat P_{ij}^{(R)}=\\frac{1}{R}\\sum_r\\frac{\\exp(\\alpha_j+x_{ij}^{\\top}\\beta_{ir})}{\\sum_k\\exp(\\alpha_k+x_{ik}^{\\top}\\beta_{ir})}$。全局：抽一个规模 $R$ 的模拟经济，$\\widehat s_j^{\\mathrm{sim}}(\\theta)=\\frac{1}{R}\\sum_r\\frac{\\exp(\\alpha_j+x_{rj}^{\\top}\\beta_r)}{\\sum_k\\exp(\\alpha_k+x_{rk}^{\\top}\\beta_r)}$，再最小化 $[\\widehat s^{\\mathrm{data}}-\\widehat s^{\\mathrm{sim}}(\\theta)]^{\\top}W[\\widehat s^{\\mathrm{data}}-\\widehat s^{\\mathrm{sim}}(\\theta)]$。",
              "Observation-level: for each observed $i$ and each $r=1,\\dots,R$ draw $\\nu_{ir}$ and set $\\beta_{p,ir}=\\bar\\beta_p+\\sigma_p\\nu_{ir}$, giving $\\widehat P_{ij}^{(R)}=\\frac{1}{R}\\sum_r\\frac{\\exp(\\alpha_j+x_{ij}^{\\top}\\beta_{ir})}{\\sum_k\\exp(\\alpha_k+x_{ik}^{\\top}\\beta_{ir})}$. Global: draw one simulated economy of size $R$, $\\widehat s_j^{\\mathrm{sim}}(\\theta)=\\frac{1}{R}\\sum_r\\frac{\\exp(\\alpha_j+x_{rj}^{\\top}\\beta_r)}{\\sum_k\\exp(\\alpha_k+x_{rk}^{\\top}\\beta_r)}$, and minimize $[\\widehat s^{\\mathrm{data}}-\\widehat s^{\\mathrm{sim}}(\\theta)]^{\\top}W[\\widehat s^{\\mathrm{data}}-\\widehat s^{\\mathrm{sim}}(\\theta)]$.",
              true,
              "两者都用同一组参数与同一正态分布，区别在于属性从哪来：观测级用每个观测的真实 $x_i$，全局用一个模拟经济的 $x_r$。若匹配的是加总份额，观测级先对每个人积分再平均，全局直接对模拟经济平均。",
              "Both use the same parameters and the same normal distribution; they differ in where attributes come from: observation-level uses each observed $x_i$, while the global design uses the attributes $x_r$ of a simulated economy. For aggregate shares, the observation-level design integrates each person first and then averages, whereas the global design averages the simulated economy directly."
            ],
            [
              "全局准则是把 $\\nu$ 换成其期望 0，把模型当作同质 logit 来匹配份额。",
              "The global criterion replaces $\\nu$ by its mean 0 and matches shares with a homogeneous logit.",
              false,
              "那等于令 $\\sigma_p=0$，抹掉了要估计的随机系数维度；模拟的意义正在于对 $\\nu$ 求积分，而不是把期望代进去。",
              "That sets $\\sigma_p=0$ and removes the random-coefficient dimension being estimated; simulation exists precisely to integrate over $\\nu$ rather than plug in its mean."
            ],
            [
              "观测级与全局设计在 $R$ 固定时具有相同的渐近性质，因为都近似同一个 $\\mu(\\theta)$。",
              "Observation-level and global designs share the same asymptotics at fixed $R$ because both approximate the same $\\mu(\\theta)$.",
              false,
              "两者都近似 $\\mu(\\theta)$，但误差结构不同：观测级的模拟噪声可随 $N$ 被平均掉，全局的共同模拟误差在 $R$ 固定时不随 $N$ 消失。",
              "Both approximate $\\mu(\\theta)$, but their errors differ: observation-level simulation noise can be averaged out with $N$, while the global design’s common error persists at fixed $R$ as $N$ grows."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**计算与可复现性（Computation and reproducibility）**",
            "en": "**Computation and reproducibility**"
          }
        ],
        [
          "q",
          {
            "zh": "运行 `code/ch09/scripts/make_textbook_outputs.py`，并用 `results/ch02/manifest.json` 核对模拟份额、模拟估计与 10% 提价输出。",
            "en": "Run `code/ch09/scripts/make_textbook_outputs.py`. Use `results/ch02/manifest.json` to verify the simulated shares, the simulated estimate, and the 10% price outputs."
          },
          [
            [
              "清单应记录 $\\widehat s^{\\mathrm{data}}=(0.3979,0.4459,0.1562)^{\\top}$、$\\widehat\\beta=(0.5702,-0.2955,0.9111,-1.0633)^{\\top}$，以及 10% 提价后备选 1 份额从 0.4459 降到 0.4173、人均预期收入从 0.6213 升到 0.6391、平均消费者剩余变化 $-0.0601$。核对的正确姿势是逐项比对清单与代码输出，并确认所有标签都写着「模拟」。",
              "The manifest should record $\\widehat s^{\\mathrm{data}}=(0.3979,0.4459,0.1562)^{\\top}$ and $\\widehat\\beta=(0.5702,-0.2955,0.9111,-1.0633)^{\\top}$, and the 10% price outputs: alternative-1 share from 0.4459 down to 0.4173, receipts per person from 0.6213 up to 0.6391, and mean consumer-surplus change $-0.0601$. The check is to compare manifest and code item by item and to confirm every label says simulated.",
              true,
              "这些是**模拟证据**，不是关于 BART 的经验结论；核对的目标是可复现性（同种子 20260831、同 $N=20{,}000$ 得到同一组数），而不是外部效度。",
              "These are **simulated evidence**, not empirical claims about BART; the goal of the check is reproducibility (the same seed 20260831 and $N=20{,}000$ reproduce the same numbers), not external validity."
            ],
            [
              "清单里的数字是 BART 的真实观测值，可用于评估模型的样本外表现。",
              "The manifest numbers are real BART observations and can assess out-of-sample performance.",
              false,
              "它们来自第二章的模拟 MNL 项目（20,000 个模拟人、三个中性标签备选、种子 20260831），不能用于 BART 的经验评估。",
              "They come from the Chapter 2 simulated MNL project (20,000 simulated people, three neutrally labelled alternatives, seed 20260831) and cannot support empirical assessment of BART."
            ],
            [
              "只要点估计一致，10% 提价的反事实就不需要核对。",
              "As long as the point estimates agree, the 10% price counterfactual needs no check.",
              false,
              "反事实是完整概率映射的输出，对系数的微小差异也可能敏感；它是清单中独立记录的一组数字，应当逐项核对。",
              "The counterfactual is an output of the full probability map and can be sensitive to small coefficient differences; it is separately recorded in the manifest and should be checked item by item."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "用极大似然估计模拟 MNL，并把完整得分向量当作 GMM 矩来求解。比较估计值、目标值与一阶残差。",
            "en": "Estimate the simulated MNL by maximizing the likelihood and by solving its full score vector as GMM moments. Compare estimates, objective values, and first-order residuals."
          },
          [
            [
              "含完整得分向量且零点唯一时，GMM 的根与 MLE 重合，**与正定权重无关**：两组估计值在数值精度内相同，GMM 目标值在根处约为 0，一阶残差（样本矩）约为 0。差异只来自优化容差与数值误差，不来自统计目标。",
              "With the full score vector and a unique zero, the GMM root coincides with the MLE **regardless of the positive definite weight**: the two estimates agree to numerical precision, the GMM objective is about 0 at the root, and the first-order residuals (sample moments) are about 0. Any difference is optimization tolerance and numerical error, not a difference in statistical target.",
              true,
              "MLE 的一阶条件是 $\\frac{1}{N}\\sum_i\\nabla_\\theta\\log f(Y_i;\\widehat\\theta)=0$，把整条向量当作矩条件 $g(\\theta)=\\E[\\nabla_\\theta\\log f(Y;\\theta)]$ 就得到 GMM。正定 $W$ 下 GMM 最小化 $g^{\\top}Wg$，而 $g^{\\top}Wg\\ge0$ 且等号仅在 $g=0$ 时成立，故 $\\arg\\min g^{\\top}Wg=\\{g=0\\}$ 与 $W$ 无关；零点唯一时 GMM 的根与 MLE 重合，两组估计值在数值精度内相同，GMM 目标值在根处约为 0，一阶残差即样本矩也约为 0。差异只来自优化容差与数值误差，不来自统计目标：这就是同一组方程的两种解读。选项 1 以为权重改变目标函数就必然改变估计值；选项 2 以为最优点处矩可以任意大，与最优处的一阶条件矛盾。",
              "The MLE first-order conditions are $\\frac{1}{N}\\sum_i\\nabla_\\theta\\log f(Y_i;\\widehat\\theta)=0$, and treating that whole vector as the moment function $g(\\theta)=\\E[\\nabla_\\theta\\log f(Y;\\theta)]$ defines the GMM problem. With a positive definite $W$ the GMM criterion minimizes $g^{\\top}Wg$, and since $g^{\\top}Wg\\ge0$ with equality only at $g=0$, we have $\\arg\\min g^{\\top}Wg=\\{g=0\\}$ independently of $W$; when the zero is unique the GMM root coincides with the MLE, the estimates agree to numerical precision, the GMM objective is about 0 at the root, and the first-order residuals, that is the sample moments, are about 0. Any difference is optimization tolerance and numerical error, not a different statistical target: this is the same set of equations read two ways. Option 1 wrongly expects the estimates to differ because the weight changes the objective, and option 2 expects arbitrarily large residuals at the optimum, contradicting the first-order conditions."
            ],
            [
              "GMM 与 MLE 的估计值一般不同，因为权重矩阵改变了目标函数。",
              "GMM and MLE estimates generally differ because the weighting matrix changes the objective.",
              false,
              "当矩就是得分向量且零点唯一时，任何正定权重都在同一个零点取最小值 0，因此根相同；权重只影响方差。",
              "When the moments are the score and the zero is unique, every positive definite weight attains its minimum 0 at the same root, so the roots agree; the weight affects only variance."
            ],
            [
              "一阶残差应当在最优点取任意大值，因为矩被加权。",
              "First-order residuals should be arbitrarily large at the optimum because the moments are weighted.",
              false,
              "最优点处矩条件被满足，残差约为 0；若残差显著非零，说明求解未收敛或矩有误设。",
              "At the optimum the moment conditions hold, so residuals are about 0; clearly nonzero residuals indicate nonconvergence or misspecified moments."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "只用加总份额矩重新估计，并对两个参数方向做剖面，解释由此产生的识别缺失。",
            "en": "Reestimate with only aggregate-share moments. Profile two parameter directions and explain the resulting lack of identification."
          },
          [
            [
              "三个备选只有两个独立的份额矩，而参数有四个；份额矩的 Jacobian 对四个系数最多秩 2，准则在其余方向上平坦，剖面图沿这些方向不弯曲，最小点不是单点。要暴露剩余方向，需要涉及匹配质量与价格的条件矩。",
              "Three alternatives give only two independent share moments against four parameters; the Jacobian of the share moments has rank at most 2 in the four coefficients, so the criterion is flat along the remaining directions and the profile plots do not curve — the minimizer is not unique. Conditional moments in quality and price are needed to expose the remaining directions.",
              true,
              "三个备选只有两个独立份额矩，因为 $s_1+s_2+s_3=1$，而参数有四个，所以份额矩映射 $g(\\theta)=s(\\theta)-\\widehat s$ 的 Jacobian 最多秩 2，零点集是参数空间中维数至少为 2 的流形而不是单点；准则沿这些方向平坦，剖面图不弯曲，最小点不唯一。扩大样本只会把同一个平坦准则估得更精确，不改变零点集的维数，因此这不是样本量问题而是矩的信息内容问题：加总份额只约束常数与参考备选的相对位置，单一行情下的价格响应无法与质量系数分离。要暴露剩余方向，需要涉及匹配质量与价格的条件矩。选项 1 把总体秩亏误当成样本量问题，选项 2 把总体秩亏误当成数值容差问题。",
              "Three alternatives provide only two independent share moments because $s_1+s_2+s_3=1$, while there are four parameters, so the Jacobian of the share map $g(\\theta)=s(\\theta)-\\widehat s$ has rank at most 2 and the zero set is a manifold of dimension two or more rather than a point; the criterion is flat along those directions, the profiles do not curve, and the minimizer is not unique. A larger sample only estimates the same flat criterion more precisely and does not change the dimension of the zero set, so the problem is the information content of the moments, not the sample size: aggregate shares pin only the constants relative to the reference, and a single price regime cannot separate the price response from the quality coefficients. Exposing the remaining directions requires conditional moments in quality and price. Option 1 mistakes population rank deficiency for a sample-size problem, and option 2 mistakes it for a numerical-tolerance problem."
            ],
            [
              "加总份额矩足以识别全部参数，只要样本足够大。",
              "Aggregate-share moments identify all parameters once the sample is large enough.",
              false,
              "秩亏是总体矩映射的性质，扩大样本只会把同一平坦准则估得更精确，不改变零点集的维度。",
              "Rank deficiency is a property of the population moment map; a larger sample only estimates the same flat criterion more precisely and does not change the dimension of the zero set."
            ],
            [
              "剖面图平坦说明数值求解器需要更好的容差，与识别无关。",
              "A flat profile means the numerical solver needs better tolerances and has nothing to do with identification.",
              false,
              "这里平坦的原因是总体秩亏（矩不足以分离方向），不是数值分辨力；但诊断时仍应把总体秩与数值容差分开检查。",
              "Here flatness comes from population rank deficiency (too few informative moments), not numerical resolution; still, the diagnosis should separate population rank from numerical tolerance."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "实现一维随机价格系数模拟器并加入公共随机数。在固定种子与每次重抽种子两种方案下，画出 SMM 准则沿 $\\sigma_p$ 的曲线。所有输出都标注为模拟。",
            "en": "Implement the one-dimensional random-price-coefficient simulator with common random numbers. Plot the SMM criterion along $\\sigma_p$ under fixed and freshly redrawn seeds. Label every output as simulated."
          },
          [
            [
              "固定种子（公共随机数）时，$\\nu_r$ 在 $\\sigma_p$ 网格上不变，准则曲线平滑，参数比较只反映目标函数的真实形状；每次重抽种子会把抽样噪声注入准则，曲线出现锯齿甚至伪局部极小。所有图都应标注「模拟」。",
              "With a fixed seed (common random numbers) the draws $\\nu_r$ are held fixed across the $\\sigma_p$ grid, so the criterion is smooth and parameter comparisons reflect the true shape of the objective; redrawing seeds at every point injects sampling noise, producing a jagged criterion and even spurious local minima. Every plot should be labelled simulated.",
              true,
              "公共随机数把模拟器的抽样固定下来：$\\nu_r$ 在整个 $\\sigma_p$ 网格上不变，于是计算准则中的模拟噪声成为跨参数共同的成分，参数间的比较只反映目标函数的真实形状，曲线平滑可辨。若在每个网格点重抽种子，抽样噪声被注入准则，$\\widetilde Q_{N,R}(\\sigma_p)$ 出现锯齿甚至伪局部极小，最优点可能落在噪声的凹陷里。要强调的是，公共随机数是计算准则的设计，不是关于出行者行为的假设；它降低的是跨参数比较中的无关抽样差异，有限 $R$ 留下的共同模拟误差仍然存在，因此不能替代独立的多种子检查。选项 1 把方向说反了，选项 2 以为固定种子让模拟误差完全消失。",
              "Common random numbers fix the simulator draws: the $\\nu_r$ are held fixed across the whole $\\sigma_p$ grid, so the simulation noise inside the computed criterion becomes a component shared by all parameter values and comparisons across parameters reflect the true shape of the objective, giving a smooth readable curve. Redrawing the seed at every grid point injects sampling noise into the criterion, producing a jagged $\\widetilde Q_{N,R}(\\sigma_p)$ and even spurious local minima, so the minimizer can land in a noise trough. Note that common random numbers are a design for the computed criterion, not an assumption about traveller behavior; they remove irrelevant draw-to-draw differences in cross-parameter comparisons, while the common simulation error from finite $R$ remains, so they do not replace an independent multi-seed check. Option 1 reverses the direction of the argument, and option 2 wrongly claims that a fixed seed removes simulation error entirely."
            ],
            [
              "公共随机数让邻近参数使用不同抽样，从而减少模拟偏差。",
              "Common random numbers make nearby parameters use different draws, thereby reducing simulation bias.",
              false,
              "说反了：公共随机数让邻近参数使用**同一组**抽样，减少的是比较中的噪声；它也不消除偏差，偏差来自 $R$ 有限。",
              "It is the reverse: common random numbers make nearby parameters use the **same** draws, reducing comparison noise; they also do not remove bias, which comes from finite $R$."
            ],
            [
              "只要用固定种子，模拟误差就完全消失。",
              "With a fixed seed the simulation error disappears entirely.",
              false,
              "固定种子消除的是跨参数比较中的抽样差异，有限 $R$ 带来的共同模拟误差仍在；这正是需要独立种子检查与增大 $R$ 的原因。",
              "A fixed seed removes draw-to-draw differences across parameters, but the common simulation error from finite $R$ remains; hence the need for an independent seed check and larger $R$."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "用三个递增的 $R$ 重复 SMM 计算，报告参数估计与 10% 提价反事实的变化。",
            "en": "Repeat the SMM calculation with three increasing values of $R$. Report the change in the parameter estimate and in the 10% price counterfactual."
          },
          [
            [
              "随着 $R$ 增大，模拟噪声下降，$\\widehat\\theta$ 与 10% 提价反事实逐步稳定，相邻 $R$ 之间的变化幅度收窄并趋向 $R\\to\\infty$ 的极限。报告方式是列出每个 $R$ 的估计与反事实，并把变化幅度当作模拟误差的指标。",
              "As $R$ grows the simulation noise falls, so $\\widehat\\theta$ and the 10% price counterfactual gradually stabilize, the change between successive $R$ values shrinks, and both approach their $R\\to\\infty$ limits. Report the estimate and counterfactual at each $R$ and read the size of the change as an indicator of simulation error.",
              true,
              "在本章记号中 $R$ 属于近似控制：它影响计算出的 $\\widetilde Q_{N,a_N,R}$，而不改变总体目标 $Q$。因此报告 $R$ 的敏感性是计算可信度的一部分，与识别无关。",
              "In the chapter’s notation $R$ is an approximation control: it affects the computed $\\widetilde Q_{N,a_N,R}$ without changing the population target $Q$. Reporting sensitivity to $R$ is therefore part of computational credibility and is unrelated to identification."
            ],
            [
              "增大 $R$ 会改变总体识别，因此估计值应当系统性漂移。",
              "Increasing $R$ changes population identification, so the estimate should drift systematically.",
              false,
              "总体识别由 $P_0$ 与维持假设决定，与 $R$ 无关；估计值随 $R$ 的变化是模拟误差收敛，不是目标改变。",
              "Population identification is determined by $P_0$ and the maintained assumptions, independent of $R$; movement in the estimate as $R$ grows is simulation error shrinking, not a changing target."
            ],
            [
              "$R$ 与估计精度无关，因此三个 $R$ 的结果应当完全一致。",
              "$R$ is unrelated to estimation precision, so the three $R$ values must give identical results.",
              false,
              "SMM 的模拟误差随 $R$ 下降，因此不同 $R$ 的有限样本结果一般不同；在数值精度之外完全一致，反而可能说明模拟器没有真正重新抽样。",
              "The SMM simulation error decreases in $R$, so finite-sample results generally differ across $R$; identical results beyond numerical precision would instead suggest the simulator is not really resampling."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章的文献脉络与各自贡献如下（作者、年份、出处与作用）。",
            "en": "The chapter’s bibliographic notes, with each source’s contribution."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "Newey and McFadden (1994)，*Large Sample Estimation and Hypothesis Testing*，Handbook of Econometrics：对极值估计、一致性与渐近分布理论的统一处理。",
              "en": "Newey and McFadden (1994), *Large Sample Estimation and Hypothesis Testing*, Handbook of Econometrics: a unified treatment of extremum estimation, consistency, and asymptotic distribution theory."
            },
            {
              "zh": "Hansen (1982)，*Large Sample Properties of Generalized Method of Moments Estimators*，Econometrica：在其所述矩条件下发展 GMM 与有效加权。",
              "en": "Hansen (1982), *Large Sample Properties of Generalized Method of Moments Estimators*, Econometrica: develops GMM and efficient weighting under its stated moment conditions."
            },
            {
              "zh": "McFadden (1989)，*A Method of Simulated Moments for Estimation of Discrete Response Models without Numerical Integration*，Econometrica；Pakes and Pollard (1989)，*Simulation and the Asymptotics of Optimization Estimators*，Econometrica：离散响应与非光滑设定下影响深远的模拟估计结果。",
              "en": "McFadden (1989), *A Method of Simulated Moments for Estimation of Discrete Response Models without Numerical Integration*, Econometrica, and Pakes and Pollard (1989), *Simulation and the Asymptotics of Optimization Estimators*, Econometrica: influential simulation-based estimation results for discrete-response and nonsmooth settings."
            },
            {
              "zh": "Train (2009)，*Discrete Choice Methods with Simulation*（第 2 版），Cambridge University Press：随机效用模型中的似然与模拟。",
              "en": "Train (2009), *Discrete Choice Methods with Simulation* (2nd ed.), Cambridge University Press: likelihood and simulation in random utility models."
            },
            {
              "zh": "White (1982)，*Maximum Likelihood Estimation of Misspecified Models*，Econometrica：设定错误下的极大似然；Hall and Inoue (2003)，*The Large Sample Behaviour of the Generalized Method of Moments Estimator in Misspecified Models*，Journal of Econometrics：设定错误的矩模型。",
              "en": "White (1982), *Maximum Likelihood Estimation of Misspecified Models*, Econometrica: maximum likelihood under misspecification, and Hall and Inoue (2003), *The Large Sample Behaviour of the Generalized Method of Moments Estimator in Misspecified Models*, Journal of Econometrics: misspecified moment models."
            },
            {
              "zh": "McFadden (2000)，*Disaggregate Behavioral Travel Demand’s RUM Side: A 30-Year Retrospective*：本章使用的 BART 预测记录。",
              "en": "McFadden (2000), *Disaggregate Behavioral Travel Demand’s RUM Side: A 30-Year Retrospective*: the BART forecast record used in this chapter."
            }
          ]
        ]
      ]
    }
  ]
};
