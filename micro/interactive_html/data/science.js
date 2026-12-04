/* Finalized scientific content. Generated tables retain the source rows below. */
(function () {
  "use strict";
  var sources={
  "latex/chapters/ch03/main.tex": "eb7ff0d881f2b74842ca69af4fba03310102daecc552b3d773382016267c0b36",
  "latex/chapters/ch04/main.tex": "eba3940d91f5ce5abc22124d670c3c54eaf6d13b3a30dd2f41909bf51e74d084",
  "latex/chapters/ch11/main.tex": "048576393e05115e478ff5ba9a78034c058ea82b4eaa8ddc59855fe26098ae2b",
  "latex/chapters/ch20/02_correspondence.tex": "cb5ebeb5b171a27d49d396814a41cc51550b6524dcf864eafc1f19510404810d",
  "results/ch03/identification_diagnostics_results.json": "20883a24aa7c413879a47be40be690571695e7b2bb7f0c1573fee66385768fe3",
  "results/ch04/estimator_comparison/results.json": "c295867b5ac206745b5dfb56bfa551f4652cb4847da2612e827ab0ba807e2c87",
  "results/ch04/estimator_comparison/baseline_estimates.csv": "ba596ae8724122b6f72128f4d391ac3d3da37e7039770cb920e4c59e573baf8f",
  "results/ch04/estimator_comparison/mc_summary.csv": "5f973fa629f6af02f7d36e1654d8e3b5a248ea0715a52910fb78768389675d48",
  "results/ch04/estimator_comparison/misspecification_projection.csv": "bfee419ac113694740dd83d6d91a48896f9d0514fb481c7d89e20d3a4ffac19f",
  "results/ch11/flagship/summary.json": "fb32882c0ff9896094cf3ae68f2121d7d88ff5b2b824e793132d8ee9815ab97b",
  "results/ch11/flagship/parameter_summary.csv": "0ba6a9f817c4d8fac892cad53bf7ea429e4d075351cc3a72414e98fc84167d30",
  "results/ch11/flagship/fit_summary.csv": "0e0ee7223a12542914897f9db2d9fc3770db8860f9740e4e2ae83bbd35696437",
  "results/ch11/flagship/scenario_summary.csv": "9a38333b6ea3db9df03b3769ebf8a5a6a7f0eb058b13ead6ea57fcf60a7caa41",
  "results/ch11/flagship/baseline_bins.csv": "763237813715d0b049c6015fcbfea1cb700c1655e265acb6d1eb8ee084c94bbc",
  "latex/answers/ch07.tex": "84983f363bd7a3cab742a78e2ff71e2b787c7c843da1b2c9de7dfa5fc75a7aff",
  "latex/answers/ch08.tex": "01222001ef813ec1966716a79108fce45856d54e6a8c4cd903c1868c5658db17",
  "latex/chapters/ch12/main.tex": "0bd77a1d28ca186a63d2df0fae2ea53b98cb453c895861a834daa1e599b1f80c",
  "latex/chapters/ch22/03_linearization_solution.tex": "e16ae205dc861f9aadd91ba6f97fcc755ed3be6f9a10e115b1eab0f61be48a65",
  "latex/chapters/ch22/12_exercises.tex": "d8db7adfa9f0538f9089bd586b6816e58981f736885bc79fbdc9817fed3df4ad",
  "latex/answers/ch22.tex": "af352cbfe20e21ced5558ef85b2c26a28985c386733648071467ab77ceee3ee7",
  "latex/chapters/ch23/07_exercises_notes.tex": "ba6c83a6b1496a3b5dc285ee1fe8b4111481afd896dc1491e9c9627724fd58a8",
  "latex/chapters/ch26/04_error_propagation.tex": "33e48435974dc932542471ab9c42022b3c07de67a58715e5297ceb16fe4a404e",
  "latex/chapters/ch26/08_validation.tex": "3a5ad145be0537aeff53655b16ac1cdec83ea602ff9848d77ca706e38c6eaf25",
  "latex/chapters/ch26/09_exercises_notes.tex": "78fa0176adc0dd175fb1098e25196109976cae1fe725ed2c728e15b7f67f9b3b",
  "latex/chapters/ch27/05_numerical_trust.tex": "5b0960719e3607191b91d94e39bcba5b8c83414aee1336c9272395a36bd0e2e1",
  "latex/chapters/ch27/06_simulation_vs_empirical.tex": "4bba7ca7972d8e475ef229be5c514ef20f48c9d11a764f92193242d397ae1561",
  "latex/chapters/ch27/07_manifest_and_version.tex": "fabf458da958788a0aa336494b5c9b579241a98bdb2253e3056e849210e36a47",
  "latex/answers/ch27.tex": "7c44bf04b8290f7b294b8a413db1967a3b5140f89fc076ce8f45e1691a2867a7",
  "results/ch11/flagship/policy_summary.csv": "68ce4c220461376d37111db3394ed84e1b07f5db8abde343c3391dd1ce04014a",
  "latex/chapters/ch20/06_exercises_notes.tex": "917542e8ecd0f1f6b5f122178261f53117480c2107c737a1a6117d523bd231a8",
  "latex/answers/ch20.tex": "95c00fa8276d79060c4da4fbe0327dbd301da960e0d9fd381e3d09f1ba559f13"
};
  var changes=[
  [
    "11",
    [
      "secs",
      6,
      "bl",
      3,
      2
    ],
    {
      "zh": "当前的检查点表格里**没有标准误**。代码核对的是点估计、残差与一个导数恒等式。在完整的转移与支付估计流程被重抽样、或实现了分析性修正之前，该表**不是**一份完成的不确定性报告（参见 Newey–McFadden, 1994）。",
      "en": "The current checkpoint table contains **no standard errors**. The code verifies point estimates, residuals, and a derivative identity. Until the complete transition and payoff estimation pipeline is resampled, or an analytic correction is implemented, the table is **not** a finished uncertainty report (see Newey–McFadden, 1994)."
    },
    {
      "en": "The full whole-bus pipeline now supplies bootstrap standard deviations and ordinary percentile intervals. It conditions on the parser, mileage grid, pooled model, fixed discounting and normalized shocks. Independent buses and regular estimation at the population target remain the inferential assumptions.",
      "zh": "完整的整车流程现已给出 bootstrap 标准差与普通百分位区间。计算条件化于解析规则、里程网格、合并模型、固定贴现与归一化冲击。推断仍要求车辆相互独立，且估计在总体目标处满足正则条件。"
    }
  ],
  [
    "11",
    [
      "secs",
      7,
      "bl",
      4,
      2
    ],
    {
      "zh": "该表把 $\\beta$、转移法则、冲击分布与保养成本函数都**固定住**，并**剔除了不确定性**。因此它只隔离了更换成本这一条机制；要做采购评估，还需要其余所有政策渠道。",
      "en": "The table holds $\\beta$, the transition law, the shock distribution, and the maintenance-cost function **fixed**, and **omits uncertainty**. It therefore isolates the replacement-cost mechanism alone; a procurement evaluation would require the remaining policy channels."
    },
    {
      "en": "Within each draw, the scenario changes replacement cost while holding that draw’s maintenance and transitions fixed. Transition uncertainty varies across draws. Every scenario re-solves the Bellman equation and invariant distribution, and the reported percentile intervals propagate the whole-bus estimation pipeline.",
      "zh": "每次抽样内，情景改变更换成本，同时固定该次抽样的保养成本与转移。转移不确定性在抽样之间变化。每个情景重新求解 Bellman 方程与不变分布，报告的百分位区间传递整车估计流程的不确定性。"
    }
  ],
  [
    "11",
    [
      "secs",
      7,
      "bl",
      2
    ],
    [
      "table",
      {
        "head": [
          {
            "zh": "情景",
            "en": "scenario"
          },
          "RC",
          {
            "zh": "更换率",
            "en": "replacement rate"
          },
          {
            "zh": "平均里程",
            "en": "mean mileage"
          }
        ],
        "align": [
          "left",
          "right",
          "right",
          "right"
        ],
        "capZh": "观测到的处理后教学抽取，基于模型的反事实 —— 重新求解 90 状态模型",
        "capEn": "OBSERVED PROCESSED TEACHING EXTRACT, MODEL-BASED COUNTERFACTUAL — re-solving the 90-state model",
        "rows": [
          [
            {
              "zh": "RC 降低 20%",
              "en": "RC lower by 20%"
            },
            "7.8046",
            "0.01522",
            "123,940"
          ],
          [
            {
              "zh": "基准",
              "en": "baseline"
            },
            "9.7557",
            "0.01235",
            "146,959"
          ],
          [
            {
              "zh": "RC 提高 20%",
              "en": "RC higher by 20%"
            },
            "11.7069",
            "0.01059",
            "167,875"
          ]
        ]
      }
    ],
    [
      "table",
      {
        "head": [
          {
            "en": "RC multiplier",
            "zh": "RC 倍数"
          },
          {
            "en": "RC [95% interval]",
            "zh": "RC [95% 区间]"
          },
          {
            "en": "Rate [95% interval]",
            "zh": "更换率 [95% 区间]"
          },
          {
            "en": "Mean mileage [95% interval]",
            "zh": "平均里程 [95% 区间]"
          }
        ],
        "rows": [
          [
            {
              "en": "$0.8 \\times$ baseline RC",
              "zh": "$0.8 \\times$ 基准 RC"
            },
            "7.8046 [7.0052, 9.1747]",
            "0.01522 [0.01413, 0.01638]",
            "123940 [115741, 132310]"
          ],
          [
            {
              "en": "$1.0 \\times$ baseline RC",
              "zh": "$1.0 \\times$ 基准 RC"
            },
            "9.7557 [8.7565, 11.4684]",
            "0.01235 [0.01144, 0.01337]",
            "146959 [135875, 158805]"
          ],
          [
            {
              "en": "$1.2 \\times$ baseline RC",
              "zh": "$1.2 \\times$ 基准 RC"
            },
            "11.7069 [10.5078, 13.7621]",
            "0.01059 [0.00965, 0.01157]",
            "167875 [153634, 185291]"
          ]
        ],
        "capEn": "Observed processed teaching extract: every scenario target has 999 valid draws.",
        "capZh": "观测处理后的教学样本：每个情景目标都有 999 次有效抽样。",
        "align": [
          "left",
          "right",
          "right",
          "right"
        ]
      }
    ]
  ],
  [
    "20",
    [
      "secs",
      1,
      "bl",
      2,
      1
    ],
    {
      "zh": "在参数空间的每一处均衡唯一的模型上，识别集退化为单点，即点识别。当某些参数区域出现多重均衡，识别集可能是一个区间、一片多维区域，或若干不相连的分片。",
      "en": "Where an equilibrium is unique everywhere the set collapses to a point; where multiplicity arises, the set can be an interval, a region, or a union of disconnected pieces."
    },
    {
      "en": "Unique equilibrium at every parameter does not by itself imply point identification: distinct parameters may still induce the same observable distribution. Point identification requires an injective parameter-to-observation map on the supported variation.",
      "zh": "每个参数下的均衡唯一，并不自动带来点识别：不同参数仍可能产生相同观测分布。点识别还要求参数到观测的映射在数据支持的变异上为单射。"
    }
  ],
  [
    "20",
    [
      "secs",
      1,
      "bl",
      7,
      1
    ],
    {
      "zh": "因此**尖锐识别集**是等值集合 $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$——一般是一条曲线或一个点，而**不是**两条不等式所描述的区间。在 $0<\\beta<\\alpha$ 的区域里 $b=F(\\beta-\\alpha)$ 严格递增，固定 $\\alpha$ 时 $2r-s^2$ 对 $\\beta$ 严格递增，故水平集在 $\\beta$ 方向至多是一个点。换言之，Tamer 式的两条界对本设定**有效但不尖锐**：下界松 $s^2$，上界松 $a^2$。",
      "en": "The **sharp identified set** is therefore the level set $\\{\\theta:2r-s^2=p_{\\text{obs}}\\}$ — generically a curve or a point, **not** the interval described by the two inequalities. On $0<\\beta<\\alpha$ the map $\\beta\\mapsto 2r-s^2$ is strictly increasing, so for fixed $\\alpha$ the level set meets the axis in at most one point. The Tamer-style bounds are **valid but not sharp** for this specification: the lower bound is loose by $s^2$ and the upper bound by $a^2$."
    },
    {
      "en": "For a record containing only the one-entrant event, the sharp set is the level set $\\{\\theta:2r-s^2=p_{\\mathrm{obs}}(X)\\text{ for every supported }X\\}$. The outer bounds have slack $s^2$ below and $a^2$ above. A continuous shock CDF may have flat stretches, so continuity alone does not give unique inversion or strict monotonicity in the payoff thresholds.",
      "zh": "若记录只包含一家进入的事件，尖锐集就是水平集 $\\{\\theta:2r-s^2=p_{\\mathrm{obs}}(X)\\text{ for every supported }X\\}$。外界的下侧松弛为 $s^2$，上侧为 $a^2$。连续冲击 CDF 可以存在平坦区间，因此仅靠连续性不能保证支付阈值的唯一反演或严格单调性。"
    }
  ],
  [
    "20",
    [
      "secs",
      1,
      "bl",
      9,
      2
    ],
    {
      "zh": "**勘误（本站按改正版呈现）。** 教材正文原先称这两条界是“尖锐(sharp)”的，并把识别集说成它们之间的区间。对本设定的二元进入博弈，这一说法**不成立**：进入者个数其实是 $(\\epsilon_1,\\epsilon_2)$ 的确定性函数——唯一有正测度的多重性出现在 $(1,0)$ 与 $(0,1)$ 同时成立时，而两者都恰好只有一家进入者，所以**任何选择规则都无法改变计数**。精确概率为 $2r-s^2=1-a^2-(1-b)^2$（其中 $a=F(-\\alpha)$、$b=F(\\beta-\\alpha)$、$r=(1-a)b$、$s=b-a$），尖锐识别集是等值集合 $\\{2r-s^2=p_{\\text{obs}}\\}$；原文的两条界只是**有效但不尖锐的外集**（下界松 $s^2$、上界松 $a^2$）。本站正文、练习与解析均按此改正。",
      "en": "**Erratum (this site follows the corrected version).** The printed chapter called the two bounds “sharp” and described the identified set as the interval between them. For this binary entry game that is **false**: the entry count is in fact a deterministic function of $(\\epsilon_1,\\epsilon_2)$ — the only positive-measure multiplicity is between $(1,0)$ and $(0,1)$, and both have exactly one entrant, so **no selection rule can move the count**. The exact probability is $2r-s^2=1-a^2-(1-b)^2$ (with $a=F(-\\alpha)$, $b=F(\\beta-\\alpha)$, $r=(1-a)b$, $s=b-a$), and the sharp identified set is the level set $\\{2r-s^2=p_{\\text{obs}}\\}$. The printed inequalities are valid but outer (lower bound loose by $s^2$, upper by $a^2$). The text, exercises and solutions on this site follow the corrected version."
    },
    {
      "en": "The finalized count calculation distinguishes necessary outer bounds from the sharp law. Selection changes entrant identity within the multiplicity square, while every equilibrium there has one entrant. The full count record therefore imposes joint equalities, whose sufficiency follows from a measurable equilibrium selector.",
      "zh": "最终的计数计算区分必要外界与尖锐分布。在多重性方块内，选择改变进入者身份，但每个均衡都只有一家进入。因此完整计数记录施加联合等式，其充分性由可测均衡选择器建立。"
    }
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      0,
      0
    ],
    "对每个模拟市场、每个产品 $k$，在 $p_k\\pm h$ 处重算份额（每次都重新反演 $\\delta$，且**固定同一组积分抽样**），用 $D_h\\widehat s_j=\\frac{\\widehat s_j(p_k+h)-\\widehat s_j(p_k-h)}{2h}$ 与解析 Jacobian 比较，记录 $\\max_{j,k}|\\text{analytic}-\\text{numeric}|$。步长取与价格尺度成比例的值（例如 $h=\\max(|p_k|,1)\\cdot10^{-6}$，与测试文件中 $h=10^{-6}$ 的做法一致），并注意中心差分误差界 $\\frac{M}{6}h^2+\\frac{\\eta}{h}$：$h$ 太小会被份额求解容差与舍入主导，$h$ 太大则截断误差上升。份额积分规则必须写明：$R$ 个固定消费者类型（确定性中点分位或同一随机抽样），$s_{jm}=\\frac{1}{R}\\sum_r P_{rjm}$，且同一组抽样用于解析与差分两条路径。结果应在 $10^{-8}$ 量级内一致（与测试断言的容差相当）；若某个市场的差异偏大，先检查是否在 $p_k\\pm h$ 处没重新收敛压缩、或抽样未固定。",
    "在每个扰动价格 $p_k\\pm h$ 处，固定效用截距、价格敏感度、异质性与同一组积分抽样，重新计算份额。均值效用随价格变化，不能重新反演到原目标份额。在二十个市场上，把中心差分 $\\frac{\\widehat s_j(p_k+h)-\\widehat s_j(p_k-h)}{2h}$ 与解析 Jacobian 比较，保留步长扫描、各市场误差与积分规则。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      0,
      1
    ],
    "For each simulated market and each product $k$, recompute shares at $p_k\\pm h$ — re-inverting $\\delta$ each time with the **same fixed integration draws** — and compare $D_h\\widehat s_j=\\frac{\\widehat s_j(p_k+h)-\\widehat s_j(p_k-h)}{2h}$ with the analytic Jacobian, recording $\\max_{j,k}|\\text{analytic}-\\text{numeric}|$. Choose a step proportional to the price scale (for example $h=\\max(|p_k|,1)\\cdot10^{-6}$, consistent with $h=10^{-6}$ in the test file), remembering the centered-difference bound $\\frac{M}{6}h^2+\\frac{\\eta}{h}$: too small an $h$ is dominated by the share-solver tolerance and rounding, too large an $h$ raises truncation error. The share-integration rule must be stated: $R$ fixed consumer types (deterministic midpoint quantiles or one fixed random sample), $s_{jm}=\\frac{1}{R}\\sum_r P_{rjm}$, with the same draws used on both the analytic and the difference path. Agreement should be at the $10^{-8}$ level, matching the test tolerance; if one market disagrees, first check whether the contraction was re-converged at $p_k\\pm h$ or whether the draws were held fixed.",
    "At each perturbed price $p_k\\pm h$, evaluate shares with utility intercepts, price sensitivities, heterogeneity and the same integration draws fixed. Change mean utility through price; do not re-invert to the original target shares. Compare the centered difference $\\frac{\\widehat s_j(p_k+h)-\\widehat s_j(p_k-h)}{2h}$ with the analytic Jacobian over all twenty markets. Retain the step-size sweep, market errors and integration rule."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      0,
      3
    ],
    "差分是对**份额**做的，因此每次扰动都要把内层 $\\delta$ 重新解到同一容差，并复用同一组积分抽样；否则测到的差异混入求解残差与积分噪声。写入步长与积分规则，读者才能判断 $10^{-8}$ 的一致来自实现正确而非误差抵消。",
    "重新反演到固定目标份额会把其导数强制为零。价格导数改变价格，同时固定需求原始对象。复用抽样让两种计算针对同一个平滑模拟份额函数；步长扫描区分截断与求值误差。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      0,
      4
    ],
    "The difference is taken on **shares**, so each perturbation must re-solve the inner $\\delta$ to the same tolerance and reuse the same integration draws; otherwise the measured difference mixes in solver residual and integration noise. Stating the step and the integration rule lets a reader see that the $10^{-8}$ agreement reflects a correct implementation rather than cancelling errors.",
    "Re-inverting to fixed target shares would force their derivative to zero. A price derivative changes price while holding demand primitives fixed. Reusing draws keeps both calculations on one smooth simulated share function; a step sweep separates truncation and evaluation error."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      1,
      3
    ],
    "截断误差确实随 $h^2$ 下降，但求值误差 $\\frac{\\eta}{h}$ 随 $h$ 减小而上升，总误差呈 U 形，最优步长约 $(3\\eta/M)^{1/3}$。此处 $\\eta$ 还包含份额压缩未完全收敛带来的误差，$h$ 太小会把求解残差当成导数误差。",
    "中心差分的截断误差随 $h^2$ 下降，但步长缩小时，份额求值误差被放大。应固定抽样与需求原始对象并扫描步长；价格扰动中不应重新反演份额。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      1,
      4
    ],
    "Truncation error does fall with $h^2$, but evaluation error $\\frac{\\eta}{h}$ rises as $h$ falls; the total is U-shaped with optimum about $(3\\eta/M)^{1/3}$. Here $\\eta$ also includes the share-contraction residual, so too small an $h$ mistakes solver residual for derivative error.",
    "Centered truncation error falls with $h^2$, while amplified share-evaluation error grows as the step shrinks. Use a step sweep with fixed draws and demand primitives. No share reinversion belongs in this price perturbation."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      0,
      0
    ],
    "对每条起点求解 $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$：外层迭代价格，内层在每次价格处反演份额并构造 $\\Omega_m^{cf}$，直到价格更新与一阶残差同时低于容差。逐条记录：起点、终点价格向量、终止消息（真正收敛、步长过小、迭代上限等）、最终一阶残差 $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}}{\\partial p_{jm}}|$、以及内层压缩残差。然后比较四条被接受解：取 $\\max_{a,b}\\|p_a-p_b\\|_\\infty$，并检查每条解是否真的满足同一组 FOC。若四条起点收敛到相同价格向量且在容差内满足 FOC，报告“该模拟设定下均衡解稳定”；若它们落到不同向量且各自残差都很小，则均衡不唯一（或存在多个解），必须把多个解一并报告，而不是静默挑一个。",
    "对四个起点，固定需求原始对象与积分抽样，价格改变时更新均值效用，并计算反事实份额与价格导数。求解新所有权下一阶条件，保留每条终止消息、终点、需求水平与残差。用最大距离比较被接受候选价格。作 Nash 均衡判断前还要检查企业联合价格偏离是否获利；有限偏离网格不证明全局最优性。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      0,
      1
    ],
    "For each start, solve $p_m^{cf}=c_m+\\left[\\Omega_m^{cf}(p_m^{cf})\\right]^{-1}s_m(p_m^{cf})$: iterate on prices, inverting shares and constructing $\\Omega_m^{cf}$ at every price, until both the price update and the first-order residual fall below tolerance. Record for each run the start, the final price vector, the termination message (genuine convergence, step too small, iteration limit, …), the final first-order residual $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\frac{\\partial s_{km}}{\\partial p_{jm}}|$, and the inner contraction residual. Then compare the accepted solutions: compute $\\max_{a,b}\\|p_a-p_b\\|_\\infty$ and check that each satisfies the same first-order conditions. If all four starts reach the same price vector within tolerance, report that the equilibrium is stable in this simulated setting; if they reach different vectors with small residuals each, the equilibrium is not unique (or has multiple solutions), and all solutions must be reported rather than one chosen silently.",
    "For each of the four starts, evaluate counterfactual shares and price derivatives at fixed demand primitives and integration draws, updating mean utilities as prices change. Solve the new ownership first-order conditions, retaining every termination message, endpoint, demand level and residual. Compare accepted candidate prices using their maximum distance. Check profitable joint-price deviations before making a Nash claim; a finite deviation grid does not prove global optimality."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      0,
      3
    ],
    "解析：对每条起点求解 $p_m^{cf}=c_m+[\\Omega_m^{cf}(p_m^{cf})]^{-1}s_m(p_m^{cf})$，外层迭代价格，内层在每次价格处反演份额并构造 $\\Omega_m^{cf}$，直到价格更新与一阶残差同时低于容差；逐条记录起点、终点价格向量、终止消息（真正收敛、步长过小、迭代上限等）、最终一阶残差 $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\partial s_{km}/\\partial p_{jm}|$ 与内层压缩残差。再比较被接受解，取 $\\max_{a,b}\\|p_a-p_b\\|_\\infty$ 并核对每条解是否满足同一组一阶条件。结论：四条起点收敛到相同价格向量且 FOC 在容差内成立，才能报告“该模拟设定下均衡解稳定”；若它们落到不同向量而各自残差都很小，则均衡不唯一，必须把多个解一并报告。选项 1 见到“收敛”就取第一个价格向量，忽略了其他起点可能落到另一个同样满足 FOC 的解；选项 2 对不同解取平均，平均通常不满足任何一阶条件、也没有经济解释；选项 3 只在最终解处检查一次残差，但合并求解是价格与份额的联立不动点，中间份额未随价格重新反演就可能违反 FOC。",
    "反事实份额是新价格下的模型预测，不是要重新反演的目标。多个小残差一阶根未必是多个 Nash 均衡。需求趋于零也会让失败终点的原始残差很小。应报告失败、按尺度或需求限定的接受规则，以及偏离检查。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      0,
      4
    ],
    "For each start solve $p_m^{cf}=c_m+[\\Omega_m^{cf}(p_m^{cf})]^{-1}s_m(p_m^{cf})$, iterating on prices and, at each price, inverting shares and constructing $\\Omega_m^{cf}$ until the price update and the first-order residual are both below tolerance; record the start, the final price vector, the termination message, the final residual $\\max_j|s_{jm}+\\sum_{k\\in\\mathcal J_{fm}}(p_{km}-c_{km})\\partial s_{km}/\\partial p_{jm}|$, and the inner contraction residual. Then compare the accepted solutions with $\\max_{a,b}\\|p_a-p_b\\|_\\infty$ and check that each satisfies the same first-order conditions. Conclusion: only if all four starts reach the same price vector within tolerance may one report that the equilibrium is stable in this simulated setting; if they reach different vectors with small residuals, the equilibrium is not unique and all solutions must be reported. Option 1 takes the first converged price vector, although another start may reach a different solution that also satisfies the first-order conditions; option 2 averages distinct solutions, and an average typically satisfies no first-order condition and has no economic interpretation; option 3 checks the residual only once at the end, yet the merger solve is a simultaneous fixed point in prices and shares and shares must be re-inverted as prices move.",
    "Counterfactual shares are model predictions at new prices, not targets to re-invert. Several small-residual first-order roots need not be several Nash equilibria. Vanishing demand can also make raw residuals tiny at failed endpoints. Report failures, scaled or demand-qualified acceptance and deviation checks."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      1,
      3
    ],
    "“收敛”只说明该次迭代满足了某个停止规则；它不排除其他起点落到另一个同样满足 FOC 的解。多起点记录的意义正是暴露这种多重性；静默取一个会把均衡选择的歧义藏起来。",
    "求解器终止消息本身不验证驻点、有意义的需求或获利偏离。应保留所有起点与终点。被接受一阶候选的一致性描述已搜索区域，不证明全局唯一性。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      1,
      4
    ],
    "“Convergence” only means this run met some stopping rule; it does not rule out another start reaching a different solution that also satisfies the first-order conditions. The point of multistart records is to expose that multiplicity; choosing one silently hides the equilibrium-selection ambiguity.",
    "A solver termination message alone does not verify stationarity, meaningful demand or profitable deviations. Retain every start and endpoint. Agreement among accepted first-order candidates describes the searched region; it does not establish global uniqueness."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      3,
      0
    ],
    "一阶残差只需在最终解处检查一次。",
    "整个价格搜索固定原份额，只检查最终价格更新。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      3,
      1
    ],
    "The first-order residual need only be checked once at the final solution.",
    "Keep the original shares fixed throughout the price search and check only the final price update."
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      3,
      3
    ],
    "合并求解是价格与份额的联立不动点；若中间步骤份额没有随价格重新反演，最终价格可能满足价格更新而违反 FOC。必须在最终解处显式核对 FOC，并报告内层份额残差。",
    "每个试探价格下都要固定原始对象、重新计算份额与需求导数。最终一阶残差也必须使用这些预测份额与导数。固定基线份额会求解另一个系统。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      19,
      2,
      3,
      4
    ],
    "The merger solve is a simultaneous fixed point; if shares are not re-inverted as prices move, the final price can satisfy the price update while violating the first-order conditions. Check them explicitly at the final solution and report the inner share residual.",
    "Shares and demand derivatives must be evaluated at every trial price with primitives fixed. The final first-order residual must use those same predicted shares and derivatives. Holding baseline shares fixed solves a different system."
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      0,
      0
    ],
    "目标变为 $u(v-b)G_n(b)^{n-1}$，一阶条件为 $-u'(v-b)G_n^{n-1}+u(v-b)(n-1)G_n^{n-2}g_n=0$，约简得 $\\frac{G_n(b)}{(n-1)g_n(b)}=\\frac{u(v-b)}{u'(v-b)}$，即 $v=b+\\frac{u(v-b)}{u'(v-b)}$。GPV 反演缺失的正是曲率项 $\\frac{u(\\cdot)}{u'(\\cdot)}$。",
    "若未中标效用为 $u(0)$，期望效用为 $[u(v-b)-u(0)]G_n(b)^{n-1}+u(0)$。其内点一阶条件给出 $\\frac{u(v-b)-u(0)}{u^\\prime(v-b)}=\\frac{G_n(b)}{(n-1)g_n(b)}$。令 $z=v-b$，先解这个效用比方程得到 $z$，再恢复 $v=b+z$。风险中性 GPV 把该比值替换为 $z$。"
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      0,
      1
    ],
    "The objective becomes $u(v-b)G_n(b)^{n-1}$, whose first-order condition is $-u'(v-b)G_n^{n-1}+u(v-b)(n-1)G_n^{n-2}g_n=0$, reducing to $\\frac{G_n(b)}{(n-1)g_n(b)}=\\frac{u(v-b)}{u'(v-b)}$, i.e. $v=b+\\frac{u(v-b)}{u'(v-b)}$. What the GPV inversion omits is exactly the curvature term $\\frac{u(\\cdot)}{u'(\\cdot)}$.",
    "With losing-state utility $u(0)$, expected utility is $[u(v-b)-u(0)]G_n(b)^{n-1}+u(0)$. Its interior first-order condition gives $\\frac{u(v-b)-u(0)}{u^\\prime(v-b)}=\\frac{G_n(b)}{(n-1)g_n(b)}$. Set $z=v-b$ and solve this utility-ratio equation for $z$ before recovering $v=b+z$. Risk-neutral GPV replaces the ratio by $z$."
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      0,
      3
    ],
    "正确。风险中性意味着 $u$ 为线性，$\\frac{u(z)}{u'(z)}=z$，于是回到 $v=b+\\frac{G_n}{(n-1)g_n}$。风险厌恶时 $u$ 凹，$\\frac{u(z)}{u'(z)}>z$，投标人要求的风险补偿被误读成更大的加成，因此把风险中性反演用于风险厌恶数据会系统性地把价值估高，并把风险态度混入价值分布。识别风险态度或假设其函数形式是额外负担。",
    "非线性效用需要反演效用与边际效用之比。对 $u(z)=1-e^{-\\alpha z}$，书中得到 $z=\\alpha^{-1}\\log[1+\\frac{\\alpha G_n}{(n-1)g_n}]$。若风险曲率与价值分布均未知，还需额外限制才能分别识别。"
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      0,
      4
    ],
    "Correct. Risk neutrality makes $u$ linear, so $\\frac{u(z)}{u'(z)}=z$ and the formula collapses to $v=b+\\frac{G_n}{(n-1)g_n}$. With risk aversion $u$ is concave, so $\\frac{u(z)}{u'(z)}>z$: the risk premium the bidder demands is misread as a larger markup, so applying the risk-neutral inversion to risk-averse data systematically overstates values and mixes risk attitudes into the value distribution. Identifying risk attitudes, or assuming their functional form, is an extra burden.",
    "Nonlinear utility requires the inverse of the utility-to-marginal-utility ratio. For $u(z)=1-e^{-\\alpha z}$, the book gives $z=\\alpha^{-1}\\log[1+\\frac{\\alpha G_n}{(n-1)g_n}]$. Unknown risk curvature and an unknown value law require additional restrictions for separate identification."
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      2,
      3
    ],
    "效用比正好坐在加成项的位置上，因此曲率直接改变加成。",
    "效用曲率改变剩余与投标分布比值之间的关系，因此改变价值反演，而不只是增加常数。"
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      2,
      4
    ],
    "The utility ratio sits exactly in the markup, so curvature changes the markup directly.",
    "Utility curvature changes the relation between surplus and the bid-distribution ratio. It therefore changes value inversion rather than merely adding a constant."
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      3,
      3
    ],
    "递增不足以保证 $\\frac{u(z)}{u'(z)}=z$；正是凹性（曲率）使该比值大于 $z$。",
    "效用递增保证 $u^\\prime>0$，但不保证 $\\frac{u(z)-u(0)}{u^\\prime(z)}=z$。线性效用下才有这个等式；非线性效用需要隐式反演。"
  ],
  [
    "08",
    [
      "secs",
      11,
      "bl",
      12,
      2,
      3,
      4
    ],
    "Monotonicity does not guarantee $\\frac{u(z)}{u'(z)}=z$; concavity (curvature) is exactly what makes the ratio exceed $z$.",
    "Increasing utility ensures $u^\\prime>0$ but does not make $\\frac{u(z)-u(0)}{u^\\prime(z)}=z$. That equality holds for linear utility; nonlinear utility needs the implicit inversion."
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      19,
      2,
      2,
      3
    ],
    "一致性说的是随样本量增大趋同，但低里程格子在小样本中**没有更换**，一致性对当前样本内的 $\\Delta v$ 没有帮助；而且原始频率在这些格子上根本无定义，无法单独报告。",
    "非空且零次更换格子的样本频率被定义为零，其对数几率没有有限值。固定正截断下限未必能一致估计低于该下限的真实 CCP。应声明每种平滑或截断规则，并结合格子计数比较有限样本后果。"
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      19,
      2,
      2,
      4
    ],
    "Consistency concerns agreement as the sample grows, but the low-mileage cells contain **no replacements** in this sample, so consistency does not help the in-sample $\\Delta v$; moreover the raw frequency is simply undefined in those cells and cannot be reported alone.",
    "The empirical frequency in a nonempty zero-replacement bin is defined as zero. Its log odds have no finite value. A fixed positive clipping floor need not be consistent for a true CCP below that floor. Declare all smoothing or clipping rules and compare their finite-sample consequences alongside bin counts."
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      20,
      2,
      0,
      0
    ],
    "这是一张**方法示意图**：源数据只包含三条路线的名称、各自的动态限制、主要计算对象与不可省略的诊断量（NFXP 的 Bellman 残差与外层得分、MPEC 的约束残差与最优性条件、两步 CCP 的概率支撑与第一步敏感性、NPL 的参数与政策不动点残差）。图中**不含**任何运行时测量，也不含实证估计器排名；本地 CCP 代码只是策略评价演示，不是完整估计器。逐项核对源数据即可确认没有 runtime 或参数估计进入。",
    "这是一张**方法示意图**：源数据只包含四条路线的名称、各自的动态限制、主要计算对象与不可省略的诊断量（NFXP 的 Bellman 残差与外层得分、MPEC 的约束残差与最优性条件、两步 CCP 的概率支撑与第一步敏感性、NPL 的参数与政策不动点残差）。图中**不含**任何运行时测量，也不含实证估计器排名；本地 CCP 代码只是策略评价演示，不是完整估计器。逐项核对源数据即可确认没有 runtime 或参数估计进入。"
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      20,
      2,
      0,
      3
    ],
    "解析：先看图的类型：`fig:ch12-method-routes` 是一张**方法示意图**，源数据只包含三条路线的名称、各自的动态限制、主要计算对象，以及不可省略的诊断量——NFXP 的 Bellman 残差与外层得分、MPEC 的约束残差与最优性条件、两步 CCP 的概率支撑与第一步敏感性、NPL 的参数与政策不动点残差。逐项核对即可确认源数据里没有运行时列，也没有估计参数：图中**不含**任何运行时测量与实证估计器排名，本地 CCP 代码只是策略评价演示，不是完整估计器。结论：把图中每个元素与上表的“主要计算对象/诊断量”对齐即可完成核对，任何速度或数值精度结论都超出源数据支持。选项 1 说图中按运行时间排名；选项 2 说它使用了公交面板估计出的支付参数，而图是纯示意的、不读取任何估计参数；选项 3 说出现相同的方法名称就等于比较数值精度，而精度比较需要统一的样本、容差与目标，这些都不在图中，也不在源数据里。",
    "解析：先看图的类型：`fig:ch12-method-routes` 是一张**方法示意图**，源数据只包含四条路线的名称、各自的动态限制、主要计算对象，以及不可省略的诊断量——NFXP 的 Bellman 残差与外层得分、MPEC 的约束残差与最优性条件、两步 CCP 的概率支撑与第一步敏感性、NPL 的参数与政策不动点残差。逐项核对即可确认源数据里没有运行时列，也没有估计参数：图中**不含**任何运行时测量与实证估计器排名，本地 CCP 代码只是策略评价演示，不是完整估计器。结论：把图中每个元素与上表的“主要计算对象/诊断量”对齐即可完成核对，任何速度或数值精度结论都超出源数据支持。选项 1 说图中按运行时间排名；选项 2 说它使用了公交面板估计出的支付参数，而图是纯示意的、不读取任何估计参数；选项 3 说出现相同的方法名称就等于比较数值精度，而精度比较需要统一的样本、容差与目标，这些都不在图中，也不在源数据里。"
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      20,
      2,
      3,
      0
    ],
    "只要图中出现相同的三种方法名称，就说明它比较了它们的数值精度。",
    "图中出现同样的四种方法名称，就证明它比较了它们的数值精度。"
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      20,
      2,
      3,
      1
    ],
    "As long as the same three method names appear, the figure compares their numerical accuracy.",
    "The appearance of the same four method names proves that the figure compares their numerical accuracy."
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      23,
      2,
      2,
      3
    ],
    "共同的一致性目标不保证相同的渐近方差或有限样本估计：两步法把估计政策作为生成对象代入，NFXP 则在每个 $\\theta$ 上解 Bellman 方程；两者在有限样本可以不同，而这种差异正是要量化报告的对象。",
    "共同的一致总体目标不意味着渐近方差相等，也不意味着有限样本反事实完全一致。两步法使用估计策略，应比较其第一步敏感性与维持模型下的 NFXP 结果。"
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      23,
      2,
      2,
      4
    ],
    "Asymptotic equivalence is not finite-sample equality: the two-step method inserts an estimated policy as a generated object while NFXP solves the Bellman equation at each $\\theta$; they can differ in finite samples, and that difference is exactly what is to be quantified.",
    "A common consistent population target does not imply equal asymptotic variances or identical finite-sample counterfactuals. The two-step method uses an estimated policy; compare its first-stage sensitivity with the maintained-model NFXP result."
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      13,
      2,
      0,
      1
    ],
    "If $A(p^\\star,\\mathcal P^\\star)$ has full column rank, the linear system $A\\theta=\\delta-b$ has at most one solution, so $\\theta$ is point identified within the maintained model; if some $a\\ne0$ satisfies $Aa=0$, and both $\\theta$ and $\\theta+a$ are admissible, and both $\\theta$ and $\\theta+a$ are admissible, then $A(\\theta+a)=A\\theta$, and the two parameter vectors produce **identical** value differences and CCPs and cannot be distinguished. Collinear example: two states and $\\theta=(\\theta_0,\\theta_1)$ with $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$; the second column is exactly twice the first, $a=(-2,1)^{\\top}$ satisfies $Aa=0$, and the CCPs identify only the combination $\\theta_0+2\\theta_1$, so with unrestricted $\\theta\\in\\mathbb R^2$ the identified set is a line rather than a point.",
    "If $A(p^\\star,\\mathcal P^\\star)$ has full column rank, the linear system $A\\theta=\\delta-b$ has at most one solution, so $\\theta$ is point identified within the maintained model; if some $a\\ne0$ satisfies $Aa=0$, and both $\\theta$ and $\\theta+a$ are admissible, then $A(\\theta+a)=A\\theta$, and the two parameter vectors produce **identical** value differences and CCPs and cannot be distinguished. Collinear example: two states and $\\theta=(\\theta_0,\\theta_1)$ with $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$; the second column is exactly twice the first, $a=(-2,1)^{\\top}$ satisfies $Aa=0$, and the CCPs identify only the combination $\\theta_0+2\\theta_1$, so with unrestricted $\\theta\\in\\mathbb R^2$ the identified set is a line rather than a point."
  ],
  [
    "22",
    [
      "secs",
      2,
      "bl",
      15
    ],
    [
      "deriv",
      [
        [
          "c_t^{-\\gamma} = \\beta(1+i_t)\\mathbb{E}_t\\left[\\frac{c_{t+1}^{-\\gamma}}{1+\\pi_{t+1}}\\right]",
          "从原始欧拉方程出发。",
          "Start from the raw Euler equation."
        ],
        [
          "-\\gamma \\log c_t = \\log\\beta + \\log(1+i_t) + \\mathbb{E}_t[\\log c_{t+1}^{-\\gamma} - \\log(1+\\pi_{t+1})]",
          "两边取对数，把乘积拆成和、把 $c_{t+1}^{-\\gamma}$ 的指数提出来。",
          "Take logs of both sides, splitting the product into a sum and pulling the exponent out of $c_{t+1}^{-\\gamma}$."
        ],
        [
          "-\\gamma \\log c_t = \\log\\beta + i_t - \\gamma \\mathbb{E}_t[\\log c_{t+1}] - \\mathbb{E}_t[\\pi_{t+1}]",
          "对小的 $x$ 使用 $\\log(1+x) \\approx x$。",
          "Use $\\log(1+x) \\approx x$ for small $x$."
        ],
        [
          "-\\gamma \\log \\bar{c} = \\log\\beta + \\bar{i} - \\gamma \\log \\bar{c} \\quad \\Rightarrow \\quad \\beta(1+\\bar{i}) = 1",
          "稳态即去掉时间下标与期望算子；自洽性要求 $\\beta(1+\\bar{i}) = 1$。",
          "The steady state drops time subscripts and the expectation operator; consistency requires $\\beta(1+\\bar{i}) = 1$."
        ],
        [
          "-\\gamma(\\log c_t - \\log \\bar{c}) = (i_t - \\bar{i}) - \\gamma \\mathbb{E}_t[(\\log c_{t+1} - \\log \\bar{c})] - \\mathbb{E}_t[\\pi_{t+1}]",
          "两式相减，消掉稳态。",
          "Subtract the steady state from the log-linear equation."
        ],
        [
          "\\widehat{c}_t = \\mathbb{E}_t[\\widehat{c}_{t+1}] - \\frac{1}{\\gamma}(\\widehat{i}_t - \\mathbb{E}_t[\\pi_{t+1}])",
          "整理得到**动态 IS 曲线**：消费缺口的当期值等于预期未来值减去实际利率缺口（按 $1/\\gamma$ 缩放）。",
          "Rearranging gives the **dynamic IS curve**: today’s consumption gap equals its expected future value minus the real-rate gap, scaled by $1/\\gamma$."
        ]
      ]
    ],
    [
      "deriv",
      [
        [
          "c_t^{-\\gamma}=\\beta(1+i_t)E_t\\left[\\frac{c_{t+1}^{-\\gamma}}{1+\\pi_{t+1}}\\right]",
          "从期望欧拉条件出发，在确定性零通胀稳态附近直接作一阶展开。",
          "Start from the expected Euler condition and expand directly around the deterministic zero-inflation steady state."
        ],
        [
          "\\beta(1+\\bar i)=1,\\qquad \\widehat c_t=\\log(\\frac{c_t}{\\bar c}),\\qquad \\widehat i_t=\\log\\frac{1+i_t}{1+\\bar i}\\approx\\frac{i_t-\\bar i}{1+\\bar i}",
          "固定稳态关系，并声明总利率的对数偏离；不能把期望的对数换成对数的期望。",
          "Fix the steady-state relation and define the gross-rate log deviation. The log of an expectation cannot be replaced by the expectation of the log."
        ],
        [
          "-\\gamma\\widehat c_t=\\widehat i_t-\\gamma E_t\\widehat c_{t+1}-E_t\\pi_{t+1}",
          "对欧拉条件中的各项作一阶展开并取条件期望。",
          "Expand the terms in the Euler condition to first order and take the conditional expectation."
        ],
        [
          "\\widehat c_t=E_t\\widehat c_{t+1}-\\gamma^{-1}(\\widehat i_t-E_t\\pi_{t+1})",
          "整理得到动态 IS 关系。若使用未缩放净利率偏离，利率项系数须为 $\\frac{1}{\\gamma(1+\\bar i)}$。",
          "Rearrange to obtain the dynamic IS relation. An unscaled net-rate deviation instead has coefficient $\\frac{1}{\\gamma(1+\\bar i)}$ on the interest-rate term."
        ]
      ]
    ]
  ],
  [
    "22",
    [
      "secs",
      6,
      "bl",
      14,
      1
    ],
    {
      "zh": "**An 和 Schorfheide (2007)：先验的角色。** An and Schorfheide (2007) 强调，贝叶斯先验**不是**弱点，而是对弱识别的一种**解决方案**。当似然平坦时，后验集中在先验众数附近——这是**正确的**贝叶斯更新。先验编码了来自总量时间序列之外的信息：微观研究、长期均值，或经济理论。例如：",
      "en": "**An and Schorfheide (2007): the role of priors.** An and Schorfheide (2007) emphasize that Bayesian priors are not a weakness but a solution to weak identification. When the likelihood is flat, the posterior concentrates around the prior mode. This is correct Bayesian updating. The prior encodes information from sources other than the aggregate time series: microeconomic studies, long-run averages, or economic theory. For example:"
    },
    {
      "en": "An and Schorfheide (2007) discuss how priors combine outside information with the likelihood. A likelihood that is constant over the prior support leaves the posterior equal to the prior; it supplies no new concentration. In nearly flat directions, posterior conclusions can remain sensitive to information from microeconomic studies, long-run averages or economic restrictions. For example:",
      "zh": "An and Schorfheide (2007) 讨论先验如何把外部信息与似然结合。若似然在先验支持上为常数，后验就等于先验，不产生新的集中性。在近乎平坦的方向上，后验结论可能仍对微观研究、长期均值或经济限制提供的信息敏感。例如："
    }
  ],
  [
    "22",
    [
      "secs",
      2,
      "bl",
      45,
      2,
      3,
      3
    ],
    "Taylor 原理是确定性的**必要**条件，但原文明确说它**不总是充分**的；一般情形仍要数单位圆外的特征值个数。",
    "含平滑的系统需要广义根计数与相应秩条件。在不含平滑的基本模型中，非负产出反馈可通过 $\\kappa_x(\\phi_\\pi-1)+(1-\\beta)\\phi_y>0$ 补偿 $\\phi_\\pi<1$。因此 Taylor 原则并非普遍必要条件。"
  ],
  [
    "22",
    [
      "secs",
      2,
      "bl",
      45,
      2,
      3,
      4
    ],
    "The Taylor principle is necessary for determinacy but the source states explicitly that it is not always sufficient; in general one still has to count the eigenvalues outside the unit circle.",
    "The smoothed system requires the generalized root count and the relevant rank condition. In the basic model without smoothing, nonnegative output feedback can compensate for $\\phi_\\pi<1$ through $\\kappa_x(\\phi_\\pi-1)+(1-\\beta)\\phi_y>0$. The Taylor principle is therefore not a universal necessary condition."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      3,
      2,
      2,
      3
    ],
    "校准的是 $\\beta$（由稳态利率钉住），不是 $\\theta$。$\\theta$ 是**估计**出来的，其先验为 $\\text{Beta}(5,1.5)$，而美国数据的后验 0.81 明显比先验更紧，说明是数据在识别它。",
    "校准施加一个数值，并不提供该参数的数据识别。若估计 Calvo 参数，应检查它对观测分布映射与实际似然的影响。本题没有复现的后验数值或精度排名。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      3,
      2,
      2,
      4
    ],
    "It is $\\beta$, pinned by the steady-state interest rate, that is calibrated, not $\\theta$. $\\theta$ is **estimated** with a $\\text{Beta}(5,1.5)$ prior, and the U.S. posterior of 0.81 is markedly tighter than the prior, which shows the data are identifying it.",
    "Calibration imposes a value and supplies no data-based identification of that parameter. If the Calvo parameter is estimated, inspect its effect on the observable-distribution map and the actual likelihood. No reproduced posterior value or precision ranking is available for this exercise."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      5,
      2,
      1,
      3
    ],
    "方向反了。更高的预期通胀意味着**维持价格不变的机会成本更大**（相对价格被侵蚀），理性企业会更快调价：$\\theta$ 下降，$\\kappa$ 上升，效应被**放大**。",
    "本模型中固定的 Calvo 调价概率不会内生响应通胀。若改为状态依赖定价，须先指定调价机制，才能推断响应的方向与幅度。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      5,
      2,
      1,
      4
    ],
    "The direction is reversed. Higher expected inflation means a **larger opportunity cost of leaving the price unchanged** (the relative price erodes), so a rational firm resets sooner: $\\theta$ falls, $\\kappa$ rises, and the effect is **amplified**.",
    "The fixed Calvo adjustment probability does not respond endogenously to inflation in this model. A state-dependent pricing extension must specify its adjustment mechanism before the direction or size of the response can be inferred."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      7,
      2,
      1,
      3
    ],
    "把 $\\kappa$ 倒置了。价格加总线性化给出 $\\pi_t = \\frac{1-\\theta}{\\theta}(\\widehat{p}_t^* - \\widehat{p}_{t-1}^*)$，所以 $\\theta$ 上升会**同时**缩小重置厂商的比例 $1-\\theta$ 并放大分母 $\\theta$，净效应是 $\\kappa$ **下降**，与本章明确的“更粘 $\\Rightarrow$ 更平”一致。",
    "倒数形式不正确。把重置价格与当期加总对数价格相比，得到 $\\pi_t=\\frac{(1-\\theta)(p_t^*-p_t)}{\\theta}$。斜率为 $\\kappa=\\frac{1}{\\theta}-(1+\\beta)+\\beta\\theta$，在 $0<\\theta,\\beta<1$ 上导数为 $\\beta-\\frac{1}{\\theta^2}<0$。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      7,
      2,
      1,
      4
    ],
    "This inverts $\\kappa$. Linearizing the price aggregate gives $\\pi_t = \\frac{1-\\theta}{\\theta}(\\widehat{p}_t^* - \\widehat{p}_{t-1}^*)$, so a higher $\\theta$ **both** shrinks the resetting share $1-\\theta$ and enlarges the denominator $\\theta$; the net effect is that $\\kappa$ **falls**, consistent with the chapter’s “stickier means flatter.”",
    "The reciprocal expression is incorrect. Using the reset price relative to the current aggregate log price gives $\\pi_t=\\frac{(1-\\theta)(p_t^*-p_t)}{\\theta}$. The stated slope is $\\kappa=\\frac{1}{\\theta}-(1+\\beta)+\\beta\\theta$, with derivative $\\beta-\\frac{1}{\\theta^2}<0$ on $0<\\theta,\\beta<1$."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      8,
      2,
      2,
      3
    ],
    "一阶项在**有效**稳态处恰好为零（稳态没有扭曲），这才使得二阶项成为损失的主项。正是这个二阶（而非一阶）损失使政策权衡成为实质性的：在 $\\phi_\\pi = 2.03$ 与 1.2 之间，损失从 0.000040 上升到 0.000080。",
    "在有效稳态，一阶福利项消失，正确归一化的二阶损失成为主要比较对象。本题在声明假设下推导产出缺口权重，没有提供复现的数值政策损失比较。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      8,
      2,
      2,
      4
    ],
    "First-order terms vanish at the **efficient** steady state (which has no distortion), which is exactly why the second-order terms become the leading part of the loss. It is this second-order loss that makes the policy trade-off substantive: between $\\phi_\\pi = 2.03$ and 1.2 the loss rises from 0.000040 to 0.000080.",
    "At the efficient steady state, the first-order welfare terms vanish, leaving the properly normalized second-order loss as the leading comparison. The exercise derives the output-gap weight under stated assumptions; it does not provide a reproduced numerical policy-loss comparison."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      9,
      2,
      1,
      3
    ],
    "23% 是 **RWMH 提议协方差**的最优接受率（Roberts-Gelman-Gilks 1997），与卡尔曼增益完全不同。$K_t$ 由 $P_{t|t-1}, Z, F_t$ 唯一决定，不需要也不允许调节，并具有最小 MSE 与贝叶斯后验均值的最优性。",
    "Kalman 增益由预测与观测协方差决定。随机游走 Metropolis 的接受率经验规则针对另一个算法，并依赖特定渐近目标条件，不能用于自由调节增益。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      9,
      2,
      1,
      4
    ],
    "The 23% figure is the optimal acceptance rate for the **RWMH proposal covariance** (Roberts-Gelman-Gilks 1997), an entirely different object. $K_t$ is pinned down by $P_{t|t-1}, Z, F_t$; it cannot be tuned and it carries the minimum-MSE and Bayesian-posterior-mean optimality properties.",
    "The Kalman gain is determined by forecast and observation covariances. Random-walk Metropolis acceptance heuristics concern a different algorithm and hold under specific asymptotic target assumptions; they are not a free tuning rule for the gain."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      10,
      2,
      2,
      3
    ],
    "向量化把隐式方程变成了**显式线性系统**，因此可以直接求解；迭代法在 $T$ 平稳时也**收敛**到 $P_\\infty$（它是压缩映射）。两种方法都可行，直接线性求解更精确，`solve_discrete_lyapunov` 则综合了两者的优点。",
    "向量化得到显式线性系统。若 $\\rho(T)<1$，$T$ 的幂衰减，协方差迭代因而收敛；但这不一定是在所选矩阵范数下的单步压缩。应比较直接解与迭代解的数值残差。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      10,
      2,
      2,
      4
    ],
    "Vectorization turns the implicit equation into an **explicit linear system** that can be solved directly, and the iteration also **converges** to $P_\\infty$ when $T$ is stationary (it is a contraction). Both routes work; the direct solve is more accurate and `solve_discrete_lyapunov` combines the advantages.",
    "Vectorization gives an explicit linear system. If $\\rho(T)<1$, the covariance iteration converges because powers of $T$ decay. This need not be a one-step contraction in the chosen matrix norm. Compare numerical residuals for the direct and iterative solutions."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      15,
      2,
      2,
      3
    ],
    "统一缩放只改变先验的**紧度**，每个参数的后验变化幅度取决于该方向上**似然的信息量**。信息丰富的方向（$\\theta$）几乎不动，信息贫乏的方向（$\\gamma,\\varphi$）大幅移动——异质性正是这道题的要点。",
    "统一缩放先验标准差不会强制后验等比例移动。似然信息、相关性与支持决定敏感性。应报告实际后验变化，不预先排列参数敏感程度。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      15,
      2,
      2,
      4
    ],
    "A uniform rescaling changes only the **tightness** of the priors; how much each posterior moves depends on how much **information the likelihood** carries in that direction. Informative directions ($\\theta$) barely move while uninformative ones ($\\gamma,\\varphi$) move a lot — that heterogeneity is the point of the exercise.",
    "Uniformly rescaling prior standard deviations does not force equal posterior shifts. Likelihood information, correlations and support determine sensitivity. Report the actual posterior changes without a predetermined ranking of parameters."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      16,
      2,
      1,
      3
    ],
    "随机游走 MH 的接受率是**结果**而不是**目标值**，无法“强制设为 23%”——只能通过缩放 $\\Sigma$ 去接近它。另外，若在保留期持续自适应，链就**不再是马尔可夫的**，标准收敛诊断与后验推断的合法性都会受损；恰当做法是让适应在烧入期结束后停止或衰减。",
    "接受百分比是运行结果，不能强制达到。保留抽样前冻结调节可得到固定核。持续自适应需要经过论证的递减调节与稳定性或包含性条件；只有递减调节并不充分。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      16,
      2,
      1,
      4
    ],
    "The acceptance rate of random-walk MH is an **outcome**, not a target that can be “forced” to 23%; it can only be approached by scaling $\\Sigma$. And if adaptation continues through the retained draws the chain is **no longer Markovian**, which undermines the standard convergence diagnostics and the validity of posterior inference; the appropriate fix is to stop or vanish the adaptation after burn-in.",
    "An acceptance percentage is an outcome, not a target that can be forced. Freezing adaptation before retained draws provides a fixed kernel. Continued adaptation requires justified diminishing-adaptation and stability or containment conditions; diminishing adaptation alone is insufficient."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      23,
      2,
      2,
      3
    ],
    "“出现在不同方程”只保证**理论上的**可识别性，不保证**实践中的**识别强度。本章的核心教训恰恰是：许多 DSGE 参数在理论上是可识别的，但似然在某些方向近乎平坦（弱识别），因此必须显式检验并报告先验–后验重叠程度。",
    "在不同均衡方程中出现不证明到观测量的映射为单射。应补全解与测量系统，再检查价格、工资黏性参数的联合敏感度或秩。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      23,
      2,
      2,
      4
    ],
    "“Appearing in different equations” guarantees **theoretical** identifiability, not **practical** identification strength. The chapter’s central lesson is precisely that many DSGE parameters are theoretically identified while the likelihood is nearly flat in some directions (weak identification), so this must be tested explicitly and prior-posterior overlap reported.",
    "Appearance in different equilibrium equations does not prove an injective mapping to observables. Complete the solution and measurement system, then inspect the joint sensitivity or rank of the price- and wage-stickiness parameters."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      26,
      2,
      2,
      3
    ],
    "状态空间**表示**（以及卡尔曼滤波）确实要求线性高斯结构，但这只说明**滤波与似然评估**需要线性近似；**求解**本身完全可以用二阶扰动，随后改用无迹卡尔曼滤波、粒子滤波或伪边际方法来做估计——这正是第 13 节与本章“与第 6 章的联系”所提示的路线。",
    "状态空间表示可以有非线性转移或非 Gaussian 冲击。标准精确 Kalman 似然使用线性 Gaussian 限制。二阶均衡解因此需要与其声明转移和测量法则一致的似然方法。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      26,
      2,
      2,
      4
    ],
    "The state-space **representation** (and the Kalman filter) does require a linear-Gaussian structure, but that only means **filtering and likelihood evaluation** need a linear approximation; the **solution** itself can certainly be second order, after which one switches to an unscented Kalman filter, a particle filter, or a pseudo-marginal method — exactly the route flagged in Section 13 and in the chapter’s “connection to Chapter 6.”",
    "A state-space representation can have nonlinear transitions or non-Gaussian shocks. The standard exact Kalman likelihood uses linear Gaussian restrictions. A second-order equilibrium solution therefore needs a likelihood method consistent with its stated transition and measurement law."
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      28,
      2,
      1,
      3
    ],
    "方向反了。$\\lambda$ 是 DSGE 先验的**紧度**：$\\lambda$ 越大，DSGE 限制越**强**（趋近纯 DSGE）；$\\lambda \\to 0$ 时先验变平，趋近**无限制 VAR**——这也与“$\\lambda \\approx 0 \\Rightarrow$ 数据拒绝 DSGE 限制”的解读自洽。",
    "更大的先验紧度强化 DSGE 隐含矩限制。计算模型证据时，零紧度极限仍须定义正规的 VAR 先验；估计紧度小并不是不依赖模型的拒绝检验。应在声明先验下比较留出预测。"
  ],
  [
    "22",
    [
      "secs",
      11,
      "bl",
      28,
      2,
      1,
      4
    ],
    "The direction is reversed. $\\lambda$ is the **tightness** of the DSGE prior: larger $\\lambda$ means **stronger** DSGE restrictions (approaching pure DSGE), while $\\lambda \\to 0$ flattens the prior toward the **unrestricted VAR** — which is also what makes the reading “$\\lambda \\approx 0$ means the data reject the DSGE restrictions” coherent.",
    "Larger prior tightness strengthens the DSGE-implied moment restrictions. A zero-tightness limit must still define a proper VAR prior for evidence calculations; small estimated tightness is not a model-free rejection test. Compare held-out forecasts under the declared prior."
  ],
  [
    "22",
    [
      "secs",
      12,
      "bl",
      16,
      1
    ],
    {
      "zh": "**Del Negro-Schorfheide (2004)** 提出 DSGE-VAR 框架：把 DSGE 嵌套进一个灵活 VAR，并估计 DSGE 先验上的权重 $\\lambda$。若 $\\lambda \\approx 0$，数据**拒绝** DSGE 限制。预测比较（样本外 RMSE）很常见，但它**不直接检验结构有效性**——无限制 VAR 常常比 DSGE 预测更好，却并不意味着 DSGE 对政策分析无用。",
      "en": "Del Negro-Schorfheide (2004) propose the DSGE-VAR framework: nest the DSGE in a flexible VAR and estimate the weight $\\lambda$ on the DSGE prior. If $\\lambda \\approx 0$, the data reject the DSGE restrictions. Forecasting comparisons (out-of-sample RMSE) are common but do not directly test structural validity — unrestricted VARs often forecast better than DSGE models without implying DSGE models are useless for policy analysis."
    },
    {
      "en": "Del Negro and Schorfheide (2004) develop DSGE-informed VAR priors with a tightness parameter. Small estimated tightness indicates limited support for the imposed moment restrictions under the specified prior, rather than a model-free rejection of the DSGE. Keep the prior proper when evaluating evidence and compare held-out forecast scores separately from structural policy validity.",
      "zh": "Del Negro and Schorfheide (2004) 构建带紧度参数的 DSGE 信息型 VAR 先验。估计紧度小，表示在所指定先验下对施加矩限制的支持有限，并不是不依赖模型的 DSGE 拒绝结论。计算模型证据时须保持先验正规，并把留出预测评分与结构政策有效性分开评估。"
    }
  ],
  [
    "26",
    [
      "secs",
      3,
      "bl",
      6,
      1,
      3
    ],
    [
      "\\| \\tilde{\\theta} - \\theta^* \\| \\leq \\| H^{-1} \\| \\cdot \\Bigl\\| \\tfrac{\\partial \\tilde{Q}}{\\partial \\theta}\\big|_{\\theta^*} \\Bigr\\| = O\\!\\left(\\frac{\\epsilon}{\\lambda_{\\min}}\\right)",
      "在 $\\sup_\\theta \\|\\varepsilon(\\theta)\\| \\leq \\epsilon$、$\\frac{\\partial\\varepsilon}{\\partial\\theta}$ 有界、准则在 $\\theta^*$ 附近以 $\\lambda_{\\min}$ 强凹（故 $\\|H^{-1}\\| \\leq 1/\\lambda_{\\min}$）、且 $\\frac{\\partial f}{\\partial\\theta}$ 列满秩下，梯度扰动是 $O(\\epsilon)$，于是偏差是 $O(\\frac{\\epsilon}{\\lambda_{\\min}})$。",
      "Under $\\sup_\\theta \\|\\varepsilon(\\theta)\\| \\leq \\epsilon$, a bounded $\\frac{\\partial\\varepsilon}{\\partial\\theta}$, a criterion strongly concave near $\\theta^*$ with curvature $\\lambda_{\\min}$ (so $\\|H^{-1}\\| \\leq 1/\\lambda_{\\min}$), and a full-column-rank $\\frac{\\partial f}{\\partial\\theta}$, the gradient perturbation is $O(\\epsilon)$ and the bias is $O(\\frac{\\epsilon}{\\lambda_{\\min}})$."
    ],
    [
      "\\sup_\\theta|\\widetilde Q(\\theta)-Q(\\theta)|\\le\\delta,\\quad Q(\\theta)-Q(\\theta^*)\\ge c\\|\\theta-\\theta^*\\|^2\\quad\\Longrightarrow\\quad\\|\\widetilde\\theta-\\theta^*\\|\\le\\sqrt{\\frac{2\\delta}{c}}",
      "对全局最小值，统一准则误差与二次增长给出这个界。矩误差为 $\\epsilon$ 且矩与权重有界时，通常只有 $\\delta=O(\\epsilon)$，即 $O(\\sqrt\\epsilon)$ 保证。$O(\\epsilon)$ 的局部位移另需受控梯度扰动与非奇异 Hessian；最小化准则的局部曲率为凸。",
      "For global minimizers, uniform criterion error and quadratic growth give this bound. With bounded moments and weights, moment error $\\epsilon$ generally gives $\\delta=O(\\epsilon)$ and an $O(\\sqrt\\epsilon)$ guarantee. An $O(\\epsilon)$ local displacement additionally requires a controlled gradient perturbation and nonsingular Hessian. The minimized criterion has convex local curvature."
    ]
  ],
  [
    "26",
    [
      "secs",
      3,
      "bl",
      18,
      2,
      1,
      3
    ],
    "源文明确：即使 $g_\\phi$ 的值准确，不准确的雅可比也会使准则的估计梯度有偏，把 L-BFGS 带到错误极小点。原因是拟合雅可比要求训练点在**各个方向上足够密集**（局部斜率信息），而值精度只靠插值即可获得。诊断方式：在留出测试点上把代理雅可比与精确模型的**有限差分梯度**作比较。第 8 节还给出量化阈值：**梯度误差超过 10%** 就可能让 L-BFGS 收敛到错误的点。",
    "函数值精度不保证 Jacobian 精度。应在独立留出点与敏感方向，把代理 Jacobian 与稳定的精确模型有限差分比较。关于 10% 误差的条件性警告不是普遍通过或失败阈值。还要计算精确准则与优化位置偏移。"
  ],
  [
    "26",
    [
      "secs",
      3,
      "bl",
      18,
      2,
      1,
      4
    ],
    "The source states that even when $g_\\phi$ values are accurate, inaccurate Jacobians bias the estimated criterion gradient and lead L-BFGS to the wrong minimum, because fitting the Jacobian requires training points **dense in all directions** (local slope information), whereas value accuracy is obtainable by interpolation alone. Diagnose it by comparing the surrogate Jacobian with the **finite-difference gradient** of the exact model at held-out test points. Section 8 adds the quantitative threshold: **gradient errors above 10%** can cause L-BFGS to converge to the wrong point.",
    "Value accuracy does not ensure Jacobian accuracy. Compare the surrogate Jacobian with stable exact-model finite differences at independent held-out points and in sensitive directions. A conditional warning about a 10% error does not supply a universal pass/fail threshold. Evaluate the exact criterion and the resulting optimizer displacement."
  ],
  [
    "26",
    [
      "secs",
      3,
      "bl",
      18,
      2,
      2,
      3
    ],
    "恰恰相反：若 $\\epsilon$ 小、$\\lambda_{\\min}$ 不小，偏差界本身是**小**的；问题出在梯度这一条**独立**要求上，而不是偏差界的常数。",
    "矩误差界需要声明的曲率与导数条件。较小值误差仍可在弱方向造成明显位移，未受控导数误差也可改变优化结果。应检查实际加权准则，不能推断偏误必然很大。"
  ],
  [
    "26",
    [
      "secs",
      3,
      "bl",
      18,
      2,
      2,
      4
    ],
    "On the contrary: if $\\epsilon$ is small and $\\lambda_{\\min}$ is not, the bound itself is **small**; the failure lies in the **separate** gradient requirement, not in the constant of the bias bound.",
    "A moment-error bound needs the stated curvature and derivative conditions. Small value error can still yield substantial displacement in a weak direction, and uncontrolled derivative error can distort the optimizer. Inspect the actual weighted criterion rather than inferring a mandatory large bias."
  ],
  [
    "26",
    [
      "secs",
      7,
      "bl",
      15,
      2,
      3,
      3
    ],
    "放弃梯度只是回避问题：无梯度优化在 20 参数模型上仍需**数百到数千次求解**（第 1 节），而且代理函数地形在 $\\tilde\\theta$ 附近的错误（矩覆盖检查关心的那种）并不会因此消失。",
    "无梯度优化不使用代理 Jacobian，但仍优化近似准则，可能错过精确模型最优点。廉价代理求值不等于精确结构求解。应比较候选处的精确准则，并在相同精度下报告总成本。"
  ],
  [
    "26",
    [
      "secs",
      7,
      "bl",
      15,
      2,
      3,
      4
    ],
    "Abandoning gradients merely dodges the problem: gradient-free optimization still needs **hundreds to thousands of solves** on a 20-parameter model (Section 1), and errors in the surrogate's landscape near $\\tilde\\theta$ (what the moment coverage check targets) do not disappear.",
    "Gradient-free optimization avoids using the surrogate Jacobian, but it still optimizes an approximate criterion and can miss the exact-model optimum. Its cheap surrogate evaluations are not exact structural solves. Compare exact criteria at candidates and report total cost at matched accuracy."
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      4,
      2,
      0,
      3
    ],
    "**错。** 训练误差会随网络容量与 $N$ 自动下降，容量足够时可以逼近零，因而不能作为精度判据。完整解法是：(a) 在 $RC \\in [4,20]$、$\\theta_{11} \\in [0.02,0.20]$ 上做 $N=500$ 的 LHS，逐点精确求解得到 $\\{(\\theta_i, f(\\theta_i))\\}$，用两个隐层、每层 **128** 个 ReLU 单元的网络拟合 $\\theta \\mapsto f$；(b) 从**同一设计**抽 **100** 个留出点，计算 $\\text{RRMSE}=\\sqrt{\\text{MSE}_{\\text{test}}/\\text{Var}(f)}$。判据是 **RRMSE $<1\\%$**：低于 1% 说明代理捕捉了矩函数中 99% 以上的变异，通常足以支持可靠推断；高于 5% 则要加训练点或换架构。",
    "训练误差衡量对反复使用的训练点的拟合。本题另保留 $N=500$ 设计、两个各含 128 个 ReLU 单元的隐层与 100 个留出点。其 RRMSE 是诊断量。应比较按抽样协方差加权的误差与参数敏感度，并在模型选择后保留未使用的最终测试集；普遍的 1% 或 5% 截点不能建立推断有效性。"
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      4,
      2,
      0,
      4
    ],
    "**Wrong.** Training error falls automatically with capacity and with $N$, and can be driven to near zero, so it cannot serve as the accuracy criterion. The full solution: (a) build a Latin hypercube of $N=500$ points over $RC \\in [4,20]$, $\\theta_{11} \\in [0.02,0.20]$, solve exactly at each point to get $\\{(\\theta_i, f(\\theta_i))\\}$, and fit $\\theta \\mapsto f$ with a network having two hidden layers of **128** ReLU units each; (b) draw **100** held-out points from the **same design** and compute $\\text{RRMSE}=\\sqrt{\\text{MSE}_{\\text{test}}/\\text{Var}(f)}$. The criterion is **RRMSE $<1\\%$**: below 1% the surrogate captures more than 99% of the variation in the moment function and is generally sufficient for reliable inference, while above 5% calls for more training points or a different architecture.",
    "Training error measures fit to reused training points. The exercise separately retains the $N=500$ design, two hidden layers of 128 ReLU units and 100 held-out points. Their RRMSE is a diagnostic. Compare sampling-covariance-weighted errors and parameter sensitivity, and preserve an untouched final test set after model selection; no universal 1% or 5% cutoff establishes inference."
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      4,
      2,
      2,
      3
    ],
    "**错。** 在 (c) 中 $\\hat m$ 取的是 $\\theta^*$ 处的精确矩，所以 $\\tilde\\theta \\approx \\theta^*$ 在很大程度上是**构造出来的**，不能作为代理精度的独立证据。(b) 的留出 RRMSE 才是精度判据，(d) 的 $\\tilde\\theta$ 处精确模型求值才是**验证**步骤（矩覆盖检查：$\\|f(\\tilde\\theta)-\\hat m\\|$ 应与从 $\\tilde\\theta$ 出发的精确优化器所达到的距离相当）。",
    "在一个选定生成参数处恢复真值，只检查一个局部任务，不建立整个设计域的精度、正确导数、覆盖率或后验尾部。应使用本题要求的独立测试与精确模型检查。"
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      4,
      2,
      2,
      4
    ],
    "**Wrong.** In (c) $\\hat m$ is set to the exact moments at $\\theta^*$, so $\\tilde\\theta \\approx \\theta^*$ is largely **built in** and cannot serve as independent evidence about surrogate accuracy. Part (b)'s held-out RRMSE is the accuracy criterion, and part (d)'s exact-model evaluation at $\\tilde\\theta$ is the **validation** step (the moment coverage check: $\\|f(\\tilde\\theta)-\\hat m\\|$ should be comparable to what an exact optimizer started from $\\tilde\\theta$ achieves).",
    "Recovery at one chosen generating parameter checks one local task. It does not establish design-wide accuracy, correct derivatives, coverage or posterior tails. Use the independent tests and exact-model checks requested by the exercise."
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      4,
      2,
      3,
      3
    ],
    "**错。** 5% 是\"明显不足、必须动手\"的阈值，不是\"足够\"的判据。源文的两档是：**低于 1%** 通常足够支持可靠推断；**高于 5%** 需要更多训练点、更大的网络或再加一轮主动学习。把 5% 当达标线会系统性高估代理质量。",
    "没有误差尺度、设计分布与目标敏感度的百分比截点不能建立推断。应比较加权近似误差、导数，以及候选最优点与相关后验区域的精确模型准则。"
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      4,
      2,
      3,
      4
    ],
    "**Wrong.** 5% is the \"clearly inadequate, act now\" threshold, not the \"sufficient\" criterion. The source's two tiers are: **below 1%** is typically sufficient for reliable inference, and **above 5%** warrants more training points, a larger network, or another active-learning round. Using 5% as the pass mark systematically overstates surrogate quality.",
    "A percentage cutoff without an error scale, design distribution and target sensitivity does not establish inference. Compare weighted approximation error, derivatives and exact-model criteria near candidate optima and relevant posterior regions."
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      18,
      2,
      2,
      3
    ],
    "**错。** 源文说的是**相反**：UDE 把**已知的结构约束精确施加**，把经济结构**嵌入架构**，\"而不是把它留作一个软惩罚项\"。",
    "UDE 保留声明的已知方程，并参数化未知部分。有些限制可嵌入架构，另一些通过残差方程训练或求解。应核查实际实现的可行性、边界与市场出清残差；UDE 名称不意味着每项限制都被精确施加。"
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      18,
      2,
      2,
      4
    ],
    "**Wrong.** The source says the **opposite**: UDEs impose **known structural constraints exactly**, embedding economic structure in the architecture \"rather than leaving it as a soft penalty\".",
    "A UDE retains stated known equations and parameterizes unknown components. Some restrictions can be encoded in the architecture, while others are trained or solved through residual equations. Verify feasibility, boundary and market-clearing residuals for the actual implementation; exact enforcement of every restriction does not follow from the UDE label."
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      18,
      2,
      3,
      3
    ],
    "**错，张冠李戴。** 需要事先指定摘要统计量的是 **ABC**（其第一条批评就是统计量不充分会导致后验有偏）；**隐式学出最优摘要统计量**的是 **NPE**，这也是 NPE 严格比 ABC 更有效率的理由之一。",
    "ABC 条件化于所选摘要与容差规则。NPE 在训练分布及其支持下，让学习的密度条件化于声明的数据或摘要。两种方法都不会自动学得充分摘要，也不能在相同后验精度下普遍优于另一种。应对声明任务比较校准结果与模拟成本。"
  ],
  [
    "26",
    [
      "secs",
      8,
      "bl",
      18,
      2,
      3,
      4
    ],
    "**Wrong — the attribution is reversed.** It is **ABC** that requires summary statistics to be specified (its first criticism is that insufficient statistics bias the posterior); it is **NPE** that **learns optimal summary statistics implicitly**, one stated reason NPE is strictly more efficient than ABC.",
    "ABC conditions on chosen summaries and a tolerance rule. NPE conditions a learned density on its stated data or summaries, under its training distribution and support. Neither approach automatically learns sufficient summaries or dominates the other at matched posterior accuracy. Use calibration and simulation-cost comparisons for the declared task."
  ],
  [
    "26",
    [
      "secs",
      5,
      "bl",
      13,
      2,
      3,
      3
    ],
    "事实相反：**ABC 需要人为指定**摘要统计量（不充分则后验有偏），而 **NPE 隐式地学出**最优摘要统计量，这正是它严格更有效率的理由之一。",
    "NPE 可以使用数据或学习的摘要，但充分压缩与校准后的后验精度需要验证。效率取决于模拟设计、支持与精度目标。书中没有给出对 ABC 的普遍严格优势。"
  ],
  [
    "26",
    [
      "secs",
      5,
      "bl",
      13,
      2,
      3,
      4
    ],
    "It is the reverse: **ABC requires summary statistics to be supplied** (insufficient ones bias the posterior), whereas **NPE learns optimal summary statistics implicitly**, which is one stated reason it is strictly more efficient.",
    "NPE can use data or learned summaries, but sufficient compression and calibrated posterior accuracy require validation. Efficiency depends on simulation design, support and the accuracy target. The book provides no universal strict dominance over ABC."
  ],
  [
    "26",
    [
      "secs",
      0,
      "bl",
      10,
      2,
      1,
      3
    ],
    "源文明确写道：GMM \"通过要求更少的目标函数求值在一定程度上缓解了问题\"，但无梯度优化器仍需数百到数千次求解。求解次数下降只带来常数因子收益，$O(d^2)$ 混合与 $10$ 秒/次的单次成本都还在。",
    "模拟矩计算及其优化器不是 Markov 链。成本取决于矩求值、精确求解、导数与搜索。随机游走混合性质只针对声明的目标类别，不能转用于 GMM 优化。"
  ],
  [
    "26",
    [
      "secs",
      0,
      "bl",
      10,
      2,
      1,
      4
    ],
    "The source states that GMM \"mitigates the problem somewhat by requiring fewer objective evaluations\", yet a gradient-free optimizer still needs hundreds to thousands of solves. Cutting the count is a constant-factor gain; the $O(d^2)$ mixing and the 10-second per-solve cost both remain.",
    "A simulated-moment calculation and its optimizer are not a Markov chain. Their costs depend on moment evaluation, exact-solve cost, derivatives and the search. Random-walk mixing claims apply only to a stated target class and cannot be transferred to GMM optimization."
  ],
  [
    "26",
    [
      "tail",
      1,
      2,
      0,
      3
    ],
    "**不充分。** RRMSE < 1% 只覆盖四层验证中的样本外精度一层。第 4 节指出**梯度精度是与值精度分离的独立要求**（雅可比不准会把 L-BFGS 带到错误极小点，第 8 节给出 **10%** 的风险阈值）；后验一致性比值 **>0.1** 也仍然可能出问题；矩覆盖检查失败意味着代理在 $\\tilde\\theta$ 附近的函数地形是错的，而全局 RMSE 未必显著恶化。",
    "留出值 RRMSE 是一项诊断。梯度精度、协方差加权、弱方向及众数与尾部附近的精确模型检查，都可能改变推断结论。10% 梯度误差与 0.1 残差相对比值都不是普遍推断阈值。"
  ],
  [
    "26",
    [
      "tail",
      1,
      2,
      0,
      4
    ],
    "**Insufficient.** RRMSE < 1% covers only the out-of-sample layer of the four-layer validation. Section 4 shows **gradient accuracy is a requirement separate from value accuracy** (a bad Jacobian sends L-BFGS to the wrong minimum, and Section 8 sets the **10%** risk threshold); the posterior consistency ratio can still exceed **0.1**; and a failed moment coverage check means the surrogate's landscape near $\\tilde\\theta$ is wrong even when the global RMSE looks unremarkable.",
    "Held-out value RRMSE is one diagnostic. Gradient accuracy, covariance weighting, weak directions and exact-model checks near modes and tails can change the inference conclusion. Neither 10% gradient error nor a residual-relative ratio of 0.1 is a universal inference threshold."
  ],
  [
    "26",
    [
      "tail",
      1,
      2,
      2,
      3
    ],
    "**错。** 源文的立场是 $g_\\phi(\\theta) \\neq f(\\theta)$ **一般成立**：代价就是近似误差。可控的只是它相对 $\\lambda_{\\min}$ 与矩抽样标准误 $\\sigma_m$ 的大小（$\\epsilon \\ll \\sigma_m$ 时偏差相对于估计方差可忽略），而不是\"降为零\"。",
    "网络规模与训练点数本身不证明近似误差为零。较小未加权误差仍可能使估计沿弱方向移动。应检查加权误差、导数、区域覆盖，以及精确模型最优点或后验抽样。"
  ],
  [
    "26",
    [
      "tail",
      1,
      2,
      2,
      4
    ],
    "**Wrong.** The source's position is that $g_\\phi(\\theta) \\neq f(\\theta)$ **in general**: approximation error is the price paid. What can be controlled is its size relative to $\\lambda_{\\min}$ and to the moment standard error $\\sigma_m$ (when $\\epsilon \\ll \\sigma_m$ the bias is negligible relative to estimation variance) — not its elimination.",
    "Network size and training count alone do not establish zero approximation error. Even small unweighted errors can move estimates along weak directions. Check weighted errors, derivatives, region coverage and exact-model optima or posterior draws."
  ],
  [
    "26",
    [
      "tail",
      1,
      2,
      3,
      3
    ],
    "**错。** 主动学习只是把训练预算搬到高密度区，它**不替代**验证：循环本身还需要**收敛诊断**（5/50/95 百分位移动、高密度区相对 RMSE），并且第 8 节明确说主动学习循环可能因初始集过小而收敛到错误的区域（$N_0=5d$–$10d$ 的保守下界正为此而设）。",
    "主动学习改变训练预算投向的位置。之后仍需独立验证，并探索初始提议遗漏的区域或众数。代理分位数稳定，或每参数五至十个点的规则，都不保证充分覆盖。"
  ],
  [
    "26",
    [
      "tail",
      1,
      2,
      3,
      4
    ],
    "**Wrong.** Active learning only relocates training budget to the high-density region; it does **not** replace validation. The loop itself needs **convergence diagnostics** (5/50/95 percentile movement, high-density relative RMSE), and Section 8's warning that a too-small initial set can make the loop converge to the wrong region is exactly why the conservative floor $N_0=5d$–$10d$ exists.",
    "Active learning changes where the training budget is spent. Validate independently afterward and explore regions or modes excluded by the initial proposal. Stable surrogate quantiles and a rule such as five to ten points per parameter do not guarantee adequate coverage."
  ],
  [
    "27",
    [
      "lead",
      2,
      2
    ],
    {
      "zh": "本章反复出现三个具体对象：第 11 章的 **Rust (1987) 公共汽车引擎更换模型**（NFXP 估计、Zurcher 数据、条件选择概率图）、一份 **NFXP 的配置文件**，以及一份**收敛诊断日志**。若对 NFXP 的内层（Bellman 方程求解）与外层（似然最大化）循环不熟悉，请先回看第 10–11 章的嵌套不动点算法；本章关心的不是如何算，而是**如何记录与核查**所算的东西。",
      "en": "Three concrete objects recur throughout this chapter: the **Rust (1987) bus engine replacement model** of Chapter 11 (NFXP estimation, the Zurcher data, the conditional choice probability plot), a **configuration file for NFXP**, and a **convergence diagnostics log**. If the inner (Bellman equation solution) and outer (likelihood maximization) loops of NFXP are unfamiliar, revisit the nested fixed point algorithm of Chapters 10–11 first; this chapter is not about how to compute those objects but about **how to record and verify** what was computed."
    },
    {
      "en": "The recurring bus example connects raw histories, the NFXP configuration and numerical diagnostics. Review dynamic programming in Chapter 10 and the Rust NFXP, MPEC, and full bus model construction in Chapter 11. Here the task is to record the inputs, restrictions and achieved calculation so another reader can verify the result.",
      "zh": "反复使用的公交例子连接原始车史、NFXP 配置与数值诊断。动态规划可回看第 10 章，Rust 的 NFXP、MPEC 与完整公交模型构造均见第 11 章。本章把输入、限制与实际完成的计算记录下来，使其他读者能够核查结果。"
    }
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      18,
      2,
      1,
      3
    ],
    "方向反了：**最大化**问题的二阶条件是 Hessian **负定**（似然在极大值处局部凹），所以所有特征值应为负。正值是警告信号。",
    "光滑内点局部极大值要求 Hessian 特征值非正。严格负定足以保证严格局部极大值，但并非必要条件。正曲率需要核查驻点、导数精度与约束；约束最优点须检查可行方向或 KKT 条件。"
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      18,
      2,
      1,
      4
    ],
    "The direction is reversed: the second-order condition for a **maximum** is that the Hessian is **negative definite** (the likelihood is locally concave at a maximum), so all eigenvalues should be negative. Positive values are a warning sign.",
    "A smooth interior local maximum requires nonpositive Hessian eigenvalues. Strict negativity is sufficient for a strict local maximum but is not necessary. Positive curvature calls for checking stationarity, derivative accuracy and constraints; a constrained optimum needs feasible-direction or KKT checks."
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      18,
      2,
      3,
      3
    ],
    "本章说的是**弱识别**（a weakly identified parameter combination），这属于秩/曲率不足的问题，与“矩条件个数多于参数个数”的过度识别是不同概念，源文也未提及过度识别。",
    "零特征值描述局部曲率不足，可能反映弱信息、尺度或数值误差。它本身不证明总体非识别，也不表示模型过度识别。"
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      18,
      2,
      3,
      4
    ],
    "The chapter says **weakly identified** (a weakly identified parameter combination), a rank/curvature deficiency, which is a different concept from over-identification (more moments than parameters) and is not mentioned in the source.",
    "A zero eigenvalue describes deficient local curvature and may reflect weak information, scaling or numerical error. It does not by itself establish population nonidentification, and it has no implication that the model is overidentified."
  ],
  [
    "27",
    [
      "secs",
      4,
      "bl",
      19,
      2
    ],
    {
      "zh": "数值容差如何移动估计：求解器在梯度降到 $\\tau$ 以下时停止，$\\tau$ 越松，报告的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远——所以要写下容差，而不只是写下估计值。",
      "en": "How numerical tolerance moves an estimate: the solver stops once the gradient falls below $\\tau$, and a looser $\\tau$ leaves the reported $\\hat\\theta$ further from the true $\\theta^*$. That is why the tolerance belongs in the paper, not just the estimate."
    },
    {
      "en": "This tolerance demonstration compares a stated numerical path. Record the stopping rule, achieved gradient or residual and reference calculation. A looser tolerance does not universally move an estimate farther from the optimum; sensitivity depends on the criterion, curvature and algorithm path.",
      "zh": "这个容差演示比较一条声明的数值路径。应记录停止规则、实际梯度或残差，以及参照计算。较松容差不一定使估计离最优点更远；敏感度取决于准则、曲率与算法路径。"
    }
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      0,
      1
    ],
    {
      "zh": "一本结构估计教科书必然使用**多种证据**。有些结果由真实数据与真实估计运行产生——那种会出现在已发表论文里的结果；有些由**已知参数**下的模拟数据产生，用来演示估计量的某个性质；还有些由**为教学目的而处理与压缩过的真实数据**产生，其计算环境是被控制的，数字被选得整齊。**这三类在认识论上相互区别，把它们混为一谈会误导读者。**",
      "en": "A textbook on structural estimation necessarily uses **multiple kinds of evidence**. Some results are produced from actual data and actual estimation runs, the kind of result that would appear in a published paper. Some are produced from simulated data with known parameters, to illustrate a property of an estimator. Some are produced from actual data that has been processed and condensed for teaching purposes, where the computational environment is controlled and the numbers are chosen to be clean. **These three categories are epistemically distinct, and conflating them misleads the reader.**"
    },
    {
      "en": "The input record determines how to read a result. The book uses five caption labels: historical record, observed processed teaching extract, simulated data, method schematic and exact model classification. An archived estimate, a fitted observed sample, a synthetic recovery experiment and an exact equilibrium classification support different claims.",
      "zh": "输入记录决定结果的解读方式。本书使用五种图表证据标签：历史记录、观测处理后的教学样本、模拟数据、方法示意、精确模型分类。归档估计、观测样本拟合、人工恢复实验与精确均衡分类支持不同的结论。"
    }
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      1
    ],
    [
      "p",
      {
        "zh": "本书**显式区分**三类证据，并且这个区分贯穿**从正文到代码、再到表格与图形标题**的全过程。",
        "en": "This book distinguishes three evidence categories explicitly, and the distinction carries through **from the text to the code to the table and figure captions**."
      }
    ],
    [
      "table",
      {
        "head": [
          {
            "en": "Evidence label",
            "zh": "证据标签"
          },
          {
            "en": "What is established",
            "zh": "所建立的内容"
          }
        ],
        "rows": [
          [
            {
              "en": "Historical record",
              "zh": "历史记录"
            },
            {
              "en": "A cited paper, archive or event; identify its source and setting.",
              "zh": "引用的论文、档案或事件；说明来源与背景。"
            }
          ],
          [
            {
              "en": "Observed processed teaching extract",
              "zh": "观测处理后的教学样本"
            },
            {
              "en": "Real observations with documented selection, cleaning and measurement.",
              "zh": "真实观测及记录完整的选择、清洗和测量规则。"
            }
          ],
          [
            {
              "en": "Simulated data",
              "zh": "模拟数据"
            },
            {
              "en": "A declared generating law, seed and design for recovery or sampling comparisons.",
              "zh": "为恢复或抽样比较声明的生成法则、种子与设计。"
            }
          ],
          [
            {
              "en": "Method schematic",
              "zh": "方法示意"
            },
            {
              "en": "Objects and operations defining an algorithm or identifying contract.",
              "zh": "定义算法或识别约定的对象与操作。"
            }
          ],
          [
            {
              "en": "Exact model classification",
              "zh": "精确模型分类"
            },
            {
              "en": "A derived identity or exhaustive classification under explicit assumptions.",
              "zh": "明确假设下推导的恒等式或穷尽分类。"
            }
          ]
        ],
        "capEn": "Match captions, input paths and generating configurations.",
        "capZh": "图表说明、输入路径与生成配置须相互对应。",
        "align": [
          "left",
          "left"
        ]
      }
    ]
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      5,
      1
    ],
    {
      "zh": "**类别 2：示意性模拟例子。** 它使用在**已知参数值**下由模型生成的数据。**真值由构造已知。** 其目的是在正确答案可供对照的设定中，演示估计量的某个性质，例如收敛行为、有限样本偏误，或误设（misspecification）的影响。",
      "en": "**Category 2: Illustrative simulated example.** An illustrative simulated example uses data generated from the model at known parameter values. **The truth is known by construction.** The purpose is to demonstrate a property of the estimator — convergence behavior, finite-sample bias, or the effect of misspecification — in a setting where the correct answer is available for comparison."
    },
    {
      "en": "Simulated data are generated at stated parameters with recorded initial conditions and draws. Their known law supports recovery and repeated-sampling comparisons. Bias, dispersion and behavior remain findings for that declared design.",
      "zh": "模拟数据在声明参数下生成，并记录初始条件与抽样。已知生成法则支持恢复与重复抽样比较。偏误、离散度与模型行为都是该声明设计下的结果。"
    }
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      7,
      1
    ],
    {
      "zh": "在代码中，模拟数据由 `simulations/` 子目录下的脚本生成，并在配置文件中记录**固定的随机种子**。**种子是结果的一部分**：使用不同种子的复现者会得到不同的数据、并可能得到不同的估计，因为示意性例子通常基于小样本。在标题中，这些结果被标注为：“[Illustrative simulated example: parameters set to $(RC, c) = (11.7, 2.4)$, $N = 50$, $T = 30$, seed = 42.]”",
      "en": "In the code, simulated data are generated by scripts in a `simulations/` subdirectory with a **fixed random seed** recorded in the configuration file. **The seed is part of the result**: a replicator who uses a different seed will obtain different data and potentially different estimates, because the illustrative example is typically based on a small sample. In captions, these results are labeled: “[Illustrative simulated example: parameters set to $(RC, c) = (11.7, 2.4)$, $N = 50$, $T = 30$, seed = 42.]”"
    },
    {
      "en": "An illustrative caption may state $(RC,c)=(11.7,2.4)$, $N=50$, $T=30$ and seed 42. These are declared synthetic settings, not an observed bus estimate. Record the actual generating script and registered paths rather than assuming a simulations directory.",
      "zh": "示意说明可以写明 $(RC,c)=(11.7,2.4)$、$N=50$、$T=30$ 与种子 42。这些是声明的人工设定，不是观测公交估计。应记录实际生成脚本与注册路径，不能假定存在 simulations 目录。"
    }
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      8,
      1
    ],
    {
      "zh": "**类别 3：实证应用。** 它使用真实数据与生产性估计代码，其中的选择是出于**识别与估计理由**、而非教学理由。这类结果**对真实数据生成过程的参数作出论断**。它们应当可以用归档数据与有记录的数值设定，从复现包中复现出来。",
      "en": "**Category 3: Empirical application.** An empirical application uses real data and production estimation code, with choices made for **identification and estimation reasons** rather than pedagogical ones. These results **make claims about parameters of the actual data generating process**. They should be reproducible from the replication package using the archived data and the documented numerical settings."
    },
    {
      "en": "An observed-data estimate uses real observations and a defended observation model. Its interpretation remains conditional on the supported variation, identification restrictions and processing choices. Reproducing its bytes or numerical fit does not establish economic validity.",
      "zh": "观测数据估计使用真实观测与有依据的观测模型。解释仍条件化于数据支持的变异、识别限制与处理选择。复现其字节或数值拟合不建立经济有效性。"
    }
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      9,
      1
    ],
    {
      "zh": "在标题中，这些结果被标注为：“[Empirical application: Zurcher (1987) bus data, full sample, Groups 1--4.]”",
      "en": "In captions, these results are labeled: “[Empirical application: Zurcher (1987) bus data, full sample, Groups 1–4.]”"
    },
    {
      "en": "For the bus fit, use the observed processed teaching extract label and identify the actual retained sample and parser. A historical estimate summarized from a paper remains a historical record until its empirical calculation has also been reproduced.",
      "zh": "公交拟合使用观测处理后的教学样本标签，并说明实际保留样本与解析器。仅从论文概述的历史估计仍属于历史记录，直到其经验计算也得到复现。"
    }
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      13,
      2,
      0,
      3
    ],
    "这正是“类别 2”的定义。注意标注里的三个要素如何与代码和配置对应：参数 $(RC,c)=(11.7,2.4)$ 是被设定的真值，$N=50$、$T=30$ 说明这是小样本示意，seed = 42 是配置文件里记录的固定种子——本章强调**种子是结果的一部分**，因为小样本示意例子换种子就会换数据。",
    "这属于声明法则下的模拟数据。$(RC,c)=(11.7,2.4)$ 是设定参数，$N=50$ 与 $T=30$ 指定设计，种子 42 标识抽样。其证据针对这个设计；扩大模拟样本也不会把它变为观测数据计算。"
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      13,
      2,
      0,
      4
    ],
    "This is the definition of Category 2. Note how the three elements of the label map onto code and configuration: the parameters $(RC,c)=(11.7,2.4)$ are the set truth, $N=50$ and $T=30$ flag a small-sample illustration, and seed = 42 is the fixed seed recorded in the config file — the chapter stresses that **the seed is part of the result**, because in a small-sample illustration a different seed gives different data.",
    "This is simulated data under a declared law. The values $(RC,c)=(11.7,2.4)$ are set parameters, $N=50$ and $T=30$ specify the design, and seed 42 identifies the draws. Their evidence concerns this design; a larger simulation still does not become an observed-data calculation."
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      13,
      2,
      2,
      3
    ],
    "该标注明确指出数据是**模拟**产生的（illustrative simulated example），不是真实数据的处理版本。类别 1 的标注形式是 “[Observed processed teaching extract: …]”，且其数据在 `data/teaching/` 而非由 `simulations/` 生成。",
    "标签声明输入来自模拟。观测处理后的教学样本则保留真实观测并记录处理规则。证据类别由实际输入记录决定，不由假定的目录名称决定。"
  ],
  [
    "27",
    [
      "secs",
      5,
      "bl",
      13,
      2,
      2,
      4
    ],
    "The label states that the data are **simulated** (illustrative simulated example), not a processed version of real data. Category 1 is labeled “[Observed processed teaching extract: …]” and draws from `data/teaching/` rather than being generated by `simulations/`.",
    "The stated label declares simulated inputs. An observed processed teaching extract instead preserves real observations with documented processing. The evidence class follows the actual input record, not an assumed directory name."
  ],
  [
    "27",
    [
      "secs",
      6,
      "bl",
      5,
      2
    ],
    {
      "zh": "清单里同时挂着 **`git_commit`（代码版本）与 `config_hash`（配置版本）**：哈希不匹配的两种可能来源恰好对应这两个字段。这也是为什么“输出哈希 + 原始数据哈希”合起来才能闭合复现回路（见本节目最后一段）。",
      "en": "The manifest carries both a **`git_commit`** (code version) and a **`config_hash`** (configuration version): the two possible sources of a hash mismatch correspond exactly to these two fields. This is also why only “output hashes + raw-data hashes” together close the replication loop (see the last paragraph of this section)."
    },
    {
      "en": "The source version and configuration hash bind different inputs to the run. A mismatch may reflect code, data, settings, draws, metadata or platform-dependent output. Hashes check file identity; the executed dependency record shows how those files entered the calculation. Investigate differing fields before accepting the result.",
      "zh": "源版本与配置哈希把不同输入绑定到运行。差异可能来自代码、数据、设定、抽样、元数据或平台相关输出。哈希检查文件身份，执行依赖记录说明文件如何进入计算。接受结果前应调查不同字段。"
    }
  ],
  [
    "27",
    [
      "secs",
      8,
      "bl",
      2,
      2,
      0,
      3
    ],
    "**完整解答。** 清单的字段结构应当是 `{\"generated_at\": ..., \"git_commit\": ..., \"config_hash\": ..., \"outputs\": { \"<输出路径>\": {\"sha256\": ..., \"produced_by\": ..., \"config\": ...}, ... }}`——本章示例中 `git_commit` 是 `a3f2b7c`、`config_hash` 是 `d4e1...`，表 1 的 `sha256` 是 `8f3a...`、由 `code/output/tables.py` 产生、配置为 `config/estimation_settings.yaml`，图 2 的 `sha256` 是 `2e7b...`、由 `code/output/figures.py` 产生、配置为 `config/model_settings.yaml`。**为什么两个版本字段都要有**：哈希不匹配恰好只可能有两个来源——输出由**另一个版本的代码**产生，或输出在构建之后被**修改过**；`git_commit` 与 `config_hash` 分别对应这两个来源。**验证步骤**：构建完成后手动改动 `output/figures/fig2_ccp.pdf`，重跑校验会报出该文件的哈希与 `2e7b...` 不符——这检出的是“构建后被修改”；再重跑完整流水线，输出被重新生成，哈希恢复为存储值。**接入构建系统**是关键：本章要求一条**验证清单的规则**，若任何输出哈希与存储值不符就报错中止，这防止了“提交的复现包的输出由另一个版本的代码产生”这一常见失败。",
    "成功运行后，把参照清单与新运行清单分开保存。记录完整输出摘要、源版本、输入与配置哈希、生成程序及 UTC 时间。故意修改图形必须检出差异。只有渲染确定且元数据稳定，重建才恢复原字节；否则保留差异并采用预先声明的数值或视觉比较。检查前不能覆盖参照清单。源与配置字段不能穷尽输出字节变化的原因。"
  ],
  [
    "27",
    [
      "secs",
      8,
      "bl",
      2,
      2,
      0,
      4
    ],
    "**Worked solution.** The manifest’s field structure should be `{\"generated_at\": ..., \"git_commit\": ..., \"config_hash\": ..., \"outputs\": { \"<output path>\": {\"sha256\": ..., \"produced_by\": ..., \"config\": ...}, ... }}` — in the chapter’s example `git_commit` is `a3f2b7c`, `config_hash` is `d4e1...`, Table 1’s `sha256` is `8f3a...` produced by `code/output/tables.py` under `config/estimation_settings.yaml`, and Figure 2’s `sha256` is `2e7b...` produced by `code/output/figures.py` under `config/model_settings.yaml`. **Why both version fields**: a hash mismatch can have exactly two sources — the output was produced by a **different version of the code**, or the output was **modified after the build** — and `git_commit` and `config_hash` correspond to those two sources. **The verification step**: after the build completes, manually edit `output/figures/fig2_ccp.pdf`; re-running the check reports that its hash no longer matches `2e7b...`, which detects “modified after the build.” Re-run the full pipeline and the output is regenerated, restoring the stored hash. **Wiring it into the build system** is essential: the chapter requires a **rule that verifies the manifest**, halting with an error if any output hash does not match the stored value, which prevents the common failure of a submitted package whose outputs came from a different code version.",
    "After a successful run, keep a reference manifest separate from the new-run manifest. Record full output digests with source, input and configuration hashes, producing programs and UTC time. Deliberately changing a figure must produce a detected mismatch. Rebuilding restores bytes only with deterministic rendering and stable metadata; otherwise retain the mismatch and apply the predeclared numerical or visual comparison. Do not overwrite the reference before checking. Source and configuration fields do not exhaust the causes of changed output bytes."
  ],
  [
    "27",
    [
      "secs",
      3,
      "bl",
      13,
      1
    ],
    {
      "zh": "**(4) 方法一致性。** 作为**独立**估计例程实现的 NFXP 与 MPEC，应当在极优点处一致。测试：在已知参数下，从相同起始值出发把两种方法都跑在模拟数据上，估计值应当在数值精度以内相符。",
      "en": "**(4) Method agreement.** NFXP and MPEC, implemented as **separate** estimation routines, should agree at the optimum. Test: run both methods from the same starting values on simulated data with known parameters. The estimates should agree to within numerical precision."
    },
    {
      "en": "Implement NFXP and MPEC separately and compare feasible solutions, objective values and residuals across multiple starts under the same simulated data. Equivalent formulations need not return the same local solution or numerical trajectory. Assess solver tolerances and competing local minima.",
      "zh": "分别实现 NFXP 与 MPEC，在相同模拟数据下，跨多个起点比较可行解、目标值与残差。等价表述不一定返回相同局部解或数值路径。应评估求解容差与竞争局部极小值。"
    }
  ],
  [
    "12",
    [
      "secs",
      11,
      "bl",
      13,
      2,
      0,
      0
    ],
    "若 $A(p^\\star,\\mathcal P^\\star)$ 满列秩，线性系统 $A\\theta=\\delta-b$ 至多有一个解，故 $\\theta$ 在维护模型内点识别；若存在 $a\\ne0$ 使 $Aa=0$，且 $\\theta$ 与 $\\theta+a$ 均可容许，且 $\\theta$ 与 $\\theta+a$ 均可容许，则 $A(\\theta+a)=A\\theta$，两组参数给出**完全相同**的价值差与 CCP，无法区分。共线例子：两个状态、$\\theta=(\\theta_0,\\theta_1)$，取 $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$，第二列恰为第一列的 $2$ 倍，$a=(-2,1)^{\\top}$ 满足 $Aa=0$；此时 CCP 只能识别组合 $\\theta_0+2\\theta_1$，在不受限的 $\\theta\\in\\mathbb R^2$ 下在不受限的 $\\theta\\in\\mathbb R^2$ 下识别集是一条直线而不是一个点。",
    "若 $A(p^\\star,\\mathcal P^\\star)$ 满列秩，线性系统 $A\\theta=\\delta-b$ 至多有一个解，故 $\\theta$ 在维护模型内点识别；若存在 $a\\ne0$ 使 $Aa=0$，且 $\\theta$ 与 $\\theta+a$ 均可容许，则 $A(\\theta+a)=A\\theta$，两组参数给出**完全相同**的价值差与 CCP，无法区分。共线例子：两个状态、$\\theta=(\\theta_0,\\theta_1)$，取 $A=\\begin{pmatrix}1&2\\\\3&6\\end{pmatrix}$，第二列恰为第一列的 $2$ 倍，$a=(-2,1)^{\\top}$ 满足 $Aa=0$；此时 CCP 只能识别组合 $\\theta_0+2\\theta_1$，在不受限的 $\\theta\\in\\mathbb R^2$ 下识别集是一条直线而不是一个点。"
  ],
  [
    "20",
    [
      "sub"
    ],
    {
      "zh": "同一个结构参数与同一组外生变量可以对应不止一种结果——多重均衡不是理论怪癖，而会阻止点识别，甚至在样本无限大、工具理想时仍然如此。",
      "en": "The same structural parameters and the same exogenous variables can be consistent with more than one outcome. Multiplicity is not a curiosity; it can block point identification even with an arbitrarily large sample and ideal instruments."
    },
    {
      "en": "The same structural parameters and exogenous realization can admit more than one equilibrium. The observable distribution then depends on what is observed and, where relevant, how equilibrium is selected.",
      "zh": "同一结构参数与外生变量实现可以容许多个均衡。观测分布因此取决于记录了什么，以及相关情形下如何选择均衡。"
    }
  ],
  [
    "20",
    [
      "lead",
      0,
      1
    ],
    {
      "zh": "进入博弈、定价博弈与带网络效应的市场结构模型，是产业组织里使用最广的一类对象。多重性给计量带来的问题，与第 3 章的**内生性**在性质上不同：内生性要工具变量或控制函数来恢复一致参数，而多重性加上无法观察的均衡选择，可能让同一观测与多组参数 $\\theta$ 及均衡选择规则兼容。",
      "en": "Simultaneous entry games, pricing games, and market-structure models sit at the center of empirical industrial organization. Multiplicity produces an identification problem different in kind from the endogeneity of earlier chapters: endogeneity needs instruments or control functions, while multiplicity plus an unobserved selection rule can make one observed outcome compatible with many combinations of parameters $\\theta$ and equilibrium selection rules."
    },
    {
      "en": "Entry, pricing and network models can have several equilibria at one parameter and shock realization. Endogeneity requires restrictions connecting observables to latent payoff or outcome errors. Multiplicity additionally requires an equilibrium correspondence and, for selection-dependent observables, a selection rule. The two-firm count example shows why the observed object matters.",
      "zh": "进入、定价与网络模型可以在同一参数和冲击实现下具有多个均衡。内生性需要连接观测量与潜在支付或结果误差的限制。多重性还需要均衡对应，并在观测量依赖选择时说明选择规则。两企业计数例子说明观测对象为何重要。"
    }
  ],
  [
    "20",
    [
      "lead",
      1,
      2
    ],
    {
      "zh": "一条出路是给选择规则一个参数模型（如总是选最高盈余均衡），换回点识别，却添一个数据本身无法检验的假设。本章坚持第二条路：对选择保持不可知，退而刻画与数据相容的参数集合——**部分识别(partial identification)**。",
      "en": "One response is to model the selection rule that restores point identification but adds an assumption the data alone cannot test. This chapter follows the second route: stay agnostic about selection and characterize the set of parameters consistent with the data."
    },
    {
      "en": "A specified selection rule supplies one observable distribution at each parameter under the maintained payoff and shock law. Point identification still requires that mapping to be injective. An alternative is to characterize every parameter consistent with some admissible selection rule, using inequalities and joint feasibility.",
      "zh": "在维持的支付与冲击法则下，指定选择规则为每个参数给出一个观测分布。点识别仍要求该映射为单射。另一种做法是用不等式与联合可行性，刻画能在某个可容许选择规则下与记录相容的全部参数。"
    }
  ],
  [
    "20",
    [
      "secs",
      0,
      "bl",
      3,
      2
    ],
    {
      "zh": "两种回应于是成型： (i) 把“选哪个均衡”写进模型（效率均衡、等概率混合、先动者）换点识别；(ii) 保持不可知，收集无论哪种选择都必须成立的限制，刻画参数集合——Tamer(2003) 形式化这条路，即本章主线。",
      "en": "Two responses follow: model which equilibrium is played to restore point identification, or remain agnostic and collect restrictions that hold no matter how selection works, characterizing the set of parameters — the route formalized by Tamer (2003) that this chapter follows."
    },
    {
      "en": "One approach specifies how an equilibrium is selected and assesses the resulting observable-distribution map for identification. Another retains all admissible selection rules and derives restrictions that each must satisfy. The latter can give a parameter set; sharpness requires a joint-feasibility argument.",
      "zh": "一种方法指定均衡如何选择，再评估所得观测分布映射的识别。另一种方法保留所有可容许选择规则，推导每个规则都必须满足的限制。后者可以得到参数集合；尖锐性还需要联合可行性论证。"
    }
  ],
  [
    "20",
    [
      "secs",
      0,
      "bl",
      0,
      2
    ],
    "对称二元进入博弈：独立进入利润 $\\alpha$、竞争者进入的负作用 $-\\beta a_{-i}$ 与私有冲击",
    "对称二元进入博弈：独自进入利润 $\\alpha$、竞争者进入的作用 $-\\beta a_{-i}$，以及双方都观测的支付冲击。"
  ],
  [
    "20",
    [
      "secs",
      0,
      "bl",
      0,
      3
    ],
    "A symmetric two-entrant entry game: standalone profit $\\alpha$, the rival's adverse effect $-\\beta a_{-i}$, and a private shock with CDF $F$.",
    "A symmetric two-firm complete-information game: standalone profit $\\alpha$, the rival effect $-\\beta a_{-i}$, and payoff shocks observed by both firms."
  ],
  [
    "20",
    [
      "secs",
      2,
      "bl",
      0,
      1
    ],
    {
      "zh": "对完全不可知的界作另一种取舍：把选择规则显式写进模型，换回点识别，代价是对“玩家究竟选了哪一种均衡”再加一条假设。它的可信度取决于这条规则是经济环境的真实特征，还是研究者硬加的统计方便。",
      "en": "The alternative to agnostic bounds is to make selection part of the model, regaining point identification at the price of an assumption about which equilibrium is played — credible only when the rule reflects the economics rather than statistical convenience."
    },
    {
      "en": "Explicit selection turns the equilibrium correspondence into an observable distribution under the specified payoff and joint shock law. The rule needs an economic basis, and identification of structural and selection parameters requires an injective joint mapping. Specifying a rule alone does not establish point identification.",
      "zh": "在指定支付与联合冲击法则下，显式选择把均衡对应转为观测分布。规则需要经济依据，结构与选择参数的识别要求联合映射为单射。仅指定规则并不建立点识别。"
    }
  ],
  [
    "20",
    [
      "secs",
      2,
      "bl",
      2,
      2
    ],
    "Berry 随机选择：市场结构是同时进入的**内生结果**，某个含 $n$ 家进入者的均衡被选中",
    "联合选择似然：对联合支付冲击与每个实现博弈中的均衡选择权重积分，得到进入数 $N$ 的条件分布。"
  ],
  [
    "20",
    [
      "secs",
      2,
      "bl",
      2,
      3
    ],
    "Berry's correlated mixing: market structure is the endogenous outcome of simultaneous entry, weighted over equilibrium configurations.",
    "Joint selection likelihood: integrate the joint payoff shocks and equilibrium-selection weights to obtain the conditional distribution of the entry count $N$."
  ],
  [
    "20",
    [
      "tail",
      0,
      2
    ],
    {
      "zh": "多重均衡从“讨厌的例外”变成需要正面处理的识别对象：要么给选择规则一个（多半无法检验的）参数模型换点识别；要么保持不可知，用矩不等式得到对选择稳健的**参数集合**。尖锐与否决定不确定性是否被高估。",
      "en": "Multiple equilibria go from anomaly to the identifying object: model selection to regain a point, or stay agnostic and characterize a set with inequalities that hold for every selection rule. Sharpness decides whether uncertainty is overstated."
    },
    {
      "en": "Multiplicity changes the equilibrium object and may make the observable law depend on selection. A specified rule needs an injective parameter-to-observable map for point identification. Selection-robust inequalities give necessary restrictions; a sharp set requires one admissible selector to reproduce the entire observed law. Sampling coverage and policy predictions need their own conditions.",
      "zh": "多重性改变均衡对象，并可能让观测法则依赖选择。指定规则后，点识别仍要求参数到观测量的映射为单射。选择稳健的不等式给出必要限制；尖锐集要求一个可容许选择器重现完整观测法则。抽样覆盖率与政策预测另有条件。"
    }
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      0,
      3
    ],
    "重新反演到固定目标份额会把其导数强制为零。价格导数改变价格，同时固定需求原始对象。复用抽样让两种计算针对同一个平滑模拟份额函数；步长扫描区分截断与求值误差。",
    "重新反演到固定目标份额会把其导数强制为零。价格导数改变价格，同时固定需求原始对象。复用抽样让两种计算针对同一个平滑模拟份额函数；步长扫描区分截断与求值误差。若某个市场不一致，应先确认扰动只改变了价格，再检查误差在步长扫描中是否稳定。"
  ],
  [
    "07",
    [
      "secs",
      13,
      "bl",
      18,
      2,
      0,
      4
    ],
    "Re-inverting to fixed target shares would force their derivative to zero. A price derivative changes price while holding demand primitives fixed. Reusing draws keeps both calculations on one smooth simulated share function; a step sweep separates truncation and evaluation error.",
    "Re-inverting to fixed target shares would force their derivative to zero. A price derivative changes price while holding demand primitives fixed. Reusing draws keeps both calculations on one smooth simulated share function; a step sweep separates truncation and evaluation error. If a market disagrees, first confirm that the perturbation changes price alone, then inspect whether its error is stable across the step-size sweep."
  ]
];
  var additions=[
  [
    "03",
    "s2",
    "A fare point with no slope",
    [
      [
        "p",
        {
          "en": "The same-law class can be written for any interior baseline share. Fix the logistic shock scale and outside utility, let the admissible slope set be nonempty, and keep the population and choice set common across candidate structures.",
          "zh": "这个等价类可推广到任意内点基线份额。固定 Logistic 冲击尺度与外部选项效用，斜率的可容许集合非空，并保持各候选结构面对同一总体与选择集。"
        }
      ],
      [
        "eq",
        "\\ell^0=\\log\\frac{s^0}{1-s^0},\\qquad \\Theta_I=\\{(\\ell^0+\\beta p^0,\\beta):\\beta\\in B\\},\\qquad s(p^1;\\beta)=\\Lambda(\\ell^0-\\beta\\Delta p)",
        "完整的观测等价类及政策份额像，其中 $\\Delta p=p^1-p^0$。",
        "The entire equivalence class and its policy-share image, with $\\Delta p=p^1-p^0$."
      ],
      [
        "eq",
        "\\mathcal S_I(p^1)=\\left[\\Lambda(\\ell^0-\\overline b\\Delta p),\\Lambda(\\ell^0-\\underline b\\Delta p)\\right],\\qquad \\mathcal R_I(p^1)=p^1\\mathcal S_I(p^1)",
        "当 $p^1>p^0$、$p^1>0$ 且 $B=[\\underline b,\\overline b]\\subset(0,\\infty)$ 时的尖锐目标集。",
        "Sharp target sets when $p^1>p^0$, $p^1>0$ and $B=[\\underline b,\\overline b]\\subset(0,\\infty)$."
      ],
      [
        "p",
        {
          "en": "Inverting the baseline share gives the equivalence line. Substituting a higher fare gives a continuous, strictly decreasing function of the slope, so every share between the endpoints is attained. First intersect that line with any additional coefficient restrictions. For $B=(0,\\infty)$, the share image is $(0,s^0)$ and neither endpoint is attained by a finite slope.",
          "zh": "反演基线份额得到等价线。代入更高票价后，份额随斜率连续且严格下降，因此区间内每个份额都由某个可容许斜率达到。若另有系数限制，应先与等价线取交集。若 $B=(0,\\infty)$，份额像为 $(0,s^0)$，有限斜率无法达到两个端点。"
        }
      ],
      [
        "co",
        "formal",
        {
          "en": "More generally, a defined policy target is point identified exactly when it is constant on the nonempty parameter identified set. The proof follows by taking the image of every observationally admissible structure.",
          "zh": "更一般地，一个已定义的政策目标被点识别，当且仅当它在非空参数识别集上为常数。证明就是考察每个观测相容结构在目标映射下的像。"
        }
      ]
    ]
  ],
  [
    "03",
    "s4",
    "Rank and inversion reveal the source of separation",
    [
      [
        "eq",
        "J_Q=\\operatorname{diag}\\{s^a(1-s^a),s^b(1-s^b)\\}\\begin{pmatrix}1&-p^a\\\\1&-p^b\\end{pmatrix}",
        "两个不同票价处的内点份额使行列式非零。只有一个票价时，$(p^0,1)^\\top$ 是零方向。",
        "Two interior shares at distinct fares give a nonzero determinant. At one fare, $(p^0,1)^\\top$ is a null direction."
      ],
      [
        "p",
        {
          "en": "Full column rank supplies a nonsingular square minor and a local inverse for its submap. Equality of the full map then rules out a second solution nearby. At zero, $Q(\\theta)=\\theta^2$ still has the singleton equivalent set $\\{0\\}$, although every two-sided neighborhood contains some pair with equal images. Pointwise identification and a regular inverse on a neighborhood are different conditions.",
          "zh": "满列秩提供一个非奇异方阵子式，其对应子映射存在局部逆。完整映射相等便排除了附近的第二个解。在零点，$Q(\\theta)=\\theta^2$ 的等价集仍为单点 $\\{0\\}$，尽管任意双侧邻域都包含像相同的两个点。给定点的识别与整个邻域上的正则可逆性是不同条件。"
        }
      ]
    ]
  ],
  [
    "03",
    "s6",
    "When a flat criterion sends the wrong diagnosis",
    [
      [
        "p",
        {
          "en": "The retained diagnostic uses 2,000 artificial choices and master seed 20261003. At a single fare the population share is 0.5, while the sample share is 0.5115. The population ridge and sample maximum ridge therefore have different intercepts, even though both criteria remain constant along their respective paths.",
          "zh": "保留的诊断使用 2,000 个人工选择，主种子为 20261003。单一票价下总体份额为 0.5，样本份额为 0.5115。总体脊线与样本最大值脊线的截距因此不同，但各自准则沿对应路径都保持不变。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Fare half-width",
              "zh": "票价半宽"
            },
            {
              "en": "Population rank",
              "zh": "总体秩"
            },
            {
              "en": "Minimum information eigenvalue",
              "zh": "最小信息特征值"
            },
            {
              "en": "Empirical slope",
              "zh": "样本反演斜率"
            },
            {
              "en": "Positive-slope interior fit",
              "zh": "正斜率内点拟合"
            }
          ],
          "rows": [
            [
              "0.500",
              "2",
              "0.0275466",
              "0.9671",
              {
                "en": "accepted",
                "zh": "接受"
              }
            ],
            [
              "0.025",
              "2",
              "7.81006e-05",
              "-0.8010",
              {
                "en": "failed: nonpositive slope",
                "zh": "失败：斜率非正"
              }
            ]
          ],
          "capEn": "Simulated data and exact population information: the two designs share uniform choice draws.",
          "capZh": "模拟数据与精确总体信息：两种设计使用相同的均匀选择抽样。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "p",
        {
          "en": "Both positive fare widths identify the two population coefficients. The narrow design nevertheless yields an empirical inverse with a nonpositive slope, so it fails the maintained positive-slope interior check. This retained finite-sample failure does not prove population nonidentification.",
          "zh": "两个正票价宽度在总体上都识别两个系数。窄设计的样本反演却得到非正斜率，未通过模型要求的正斜率内点检查。保留这个有限样本失败，并不能证明总体非识别。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Evaluation",
              "zh": "求值方式"
            },
            {
              "en": "Distinct grid values",
              "zh": "不同网格值数"
            },
            {
              "en": "Directional derivative / centered difference",
              "zh": "方向导数／中心差分"
            }
          ],
          "rows": [
            [
              {
                "en": "Unrounded criterion",
                "zh": "未舍入准则"
              },
              "21",
              "0.002979665592"
            ],
            [
              {
                "en": "Four decimal places",
                "zh": "保留四位小数"
              },
              "1",
              "0.0"
            ],
            [
              {
                "en": "Eight decimal places",
                "zh": "保留八位小数"
              },
              "21",
              "0.002999999998"
            ],
            [
              {
                "en": "Analytic derivative",
                "zh": "解析导数"
              },
              "—",
              "0.002979665601"
            ]
          ],
          "capEn": "Simulated data: deliberate rounding on the same evaluation grid.",
          "capZh": "模拟数据：在同一求值网格上刻意舍入。",
          "align": [
            "left",
            "right",
            "right"
          ]
        }
      ],
      [
        "p",
        {
          "en": "The exact criterion range is 5.95933e-07 with step 1e-05. Four-decimal rounding creates a plateau. Eight decimals resolve the grid, but the rounded finite difference still has quantization error. The unrounded analytic-versus-difference error is 8.88758e-12. These demonstrations retain the canonical likelihood.",
          "zh": "步长为 1e-05 时，精确准则的变化范围为 5.95933e-07。四位小数舍入产生平台；八位小数能区分网格值，但舍入后的差分仍有量化误差。未舍入的解析导数与差分误差为 8.88758e-12。这些演示保留原有的标准似然。"
        }
      ]
    ]
  ],
  [
    "04",
    "s3",
    "Moments let the researcher state what is trusted",
    [
      [
        "p",
        {
          "en": "The comparison uses four instruments for each nonreference choice residual: a constant, scaled match difference, price difference centered at its base-price difference and scaled by the declared noise unit, and the squared scaled price difference. These eight moments contain the four MNL person scores as fixed linear combinations.",
          "zh": "比较为每个非参照选择残差配四个工具：常数、按尺度缩放的匹配差、以基准价格差为中心并按声明噪声单位缩放的价格差，以及缩放价格差的平方。这八个矩通过固定线性组合包含四个 MNL 个体得分。"
        }
      ],
      [
        "eq",
        "h_j(X)=\\left(1,\\frac{q_j-q_0}{\\sqrt2},\\frac{p_j-p_0-c_j}{d},\\left[\\frac{p_j-p_0-c_j}{d}\\right]^2\\right)^\\top,\\qquad d=0.12\\sqrt2,\\qquad j=1,2",
        "精确工具单位：$c_j$ 是选项 $j$ 与选项 0 的基准价格差。",
        "Exact instrument units: $c_j$ is the base-price difference between alternatives $j$ and 0."
      ],
      [
        "p",
        {
          "en": "Here $q_j$ and $p_j$ are match and positive-price features. The noise scale and base prices come from the retained generator. The fixed $d$ sets instrument units; because prices are clipped, it need not equal the actual standard deviation of their difference. Stack $r_{ij}(\\theta)=\\mathbf1\\{Y_i=j\\}-P_j(X_i;\\theta)$ against these instruments for $j=1,2$.",
          "zh": "这里 $q_j$ 与 $p_j$ 是匹配和正价格特征。噪声尺度与基准价格来自保留的生成器。固定的 $d$ 规定工具单位；价格经过截断，因此它未必等于实际价格差的标准差。对 $j=1,2$，将 $r_{ij}(\\theta)=\\mathbf1\\{Y_i=j\\}-P_j(X_i;\\theta)$ 与这些工具相乘后堆叠。"
        }
      ],
      [
        "co",
        "formal",
        {
          "en": "Under the correct normalized MNL law, positive definite expected conditional information and integrable moments and derivatives, the eight-moment zero is unique and its Jacobian has full column rank. If $Cm_i=s_i$, differentiation gives $CG=-I$. Strict concavity of the expected likelihood identifies the common population zero. Eight sample discrepancies need not all vanish with four coefficients, so the finite-sample GMM compromise can differ from MLE.",
          "zh": "在正确的归一化 MNL 法则、正定总体条件信息及矩与导数可积的条件下，八个矩的共同零点唯一，Jacobian 满列秩。若 $Cm_i=s_i$，微分得 $CG=-I$。总体似然的严格凹性识别共同零点；四个系数未必能让八个样本偏差同时为零，所以有限样本 GMM 的折中可不同于 MLE。"
        }
      ],
      [
        "eq",
        "\\mathcal V(G,W,\\Omega_c)=(G^\\top WG)^{-1}G^\\top W\\Omega_c WG(G^\\top WG)^{-1},\\qquad \\Omega_c=\\operatorname{Var}(m_i)",
        "独立个体记录、一致内点估计、固定正定权重、满秩 $G$、有限协方差及局部导数条件下的根号 $N$ 协方差。比较固定 $W=I_8$。",
        "Root-$N$ covariance for independent person records, a consistent interior estimate, fixed positive definite weight, full-rank $G$, finite covariance and the local derivative conditions. The comparison fixes $W=I_8$."
      ]
    ]
  ],
  [
    "04",
    "s4",
    "Simulation enters when the model moment is unavailable",
    [
      [
        "p",
        {
          "en": "The smooth global simulator draws an independent synthetic covariate sample and averages conditional choice probabilities against the same instruments. It integrates the categorical choice shock analytically while simulating the covariates. This known marginal covariate law is an additional restriction. Common random numbers keep the covariates fixed within a fit; every repeated fit receives a fresh independent simulation economy.",
          "zh": "平滑的全局模拟器独立抽取人工协变量样本，把条件选择概率与相同工具相乘后平均。它解析积分掉类别选择冲击，同时模拟协变量。已知的协变量边际法则是一项额外限制。共同随机数在单次拟合中固定协变量；每次重复拟合使用新的独立模拟经济。"
        }
      ],
      [
        "eq",
        "\\psi(Z)=\\binom{\\mathbf1\\{Y=1\\}h_1(X)}{\\mathbf1\\{Y=2\\}h_2(X)},\\qquad \\phi(X;\\theta)=\\binom{P_1(X;\\theta)h_1(X)}{P_2(X;\\theta)h_2(X)}",
        "全局 SMM 匹配 $\\bar\\psi_N-\\bar\\phi_R(\\theta)$。",
        "Global SMM matches $\\bar\\psi_N-\\bar\\phi_R(\\theta)$."
      ],
      [
        "eq",
        "\\Omega_s=\\operatorname{Var}_0(\\psi)+\\kappa\\operatorname{Var}_X(\\phi)=\\Omega_c+(1+\\kappa)\\operatorname{Var}_X(\\phi),\\qquad\\frac{N}{R}\\to\\kappa<\\infty",
        "两个独立样本共同进入根号 $N$ 协方差 $\\mathcal V(D,W,\\Omega_s)$，其中 $D=E[\\frac{\\partial\\phi}{\\partial\\theta^\\top}]$。",
        "Two independent samples contribute to the root-$N$ covariance $\\mathcal V(D,W,\\Omega_s)$, where $D=E[\\frac{\\partial\\phi}{\\partial\\theta^\\top}]$."
      ],
      [
        "co",
        "formal",
        {
          "en": "The limit requires independent i.i.d. data and simulation samples under the correct covariate law, $N,R\\to\\infty$, finite second moments, a unique population zero, full-rank $D$, a consistent interior estimate, fixed positive definite weight and local derivative convergence with negligible numerical-gradient error. The independent CLTs supply the two covariance components; the usual quadratic expansion supplies the sandwich. Even infinitely many simulation draws leave the data covariate-mix component. This argument applies to smooth probability averages; simulated choice indicators need their own regularity argument.",
          "zh": "该极限要求数据与模拟样本相互独立、各自为正确协变量法则下的独立同分布抽样，$N,R\\to\\infty$，有限二阶矩、唯一总体零点、满秩 $D$、一致内点估计、固定正定权重，以及局部导数收敛和可忽略的数值梯度误差。两个独立中心极限定理给出协方差分量，二次展开给出三明治形式。即使模拟抽样无限多，数据中的协变量构成分量仍保留。此论证针对平滑概率平均；模拟选择指示变量需要另行说明正则条件。"
        }
      ]
    ]
  ],
  [
    "04",
    "s5",
    "Worked thread: one MNL score, several interpretations",
    [
      [
        "p",
        {
          "en": "All three estimators use the same retained 20,000 person records. Their comparison domain is the compact coefficient box $[-5,5]^3\\times[-5,-10^{-2}]$. Raw optimizer messages, numerical acceptance, covariance validity and interior status are recorded separately. A binding-boundary fit has no ordinary interior Wald interval.",
          "zh": "三种估计器使用同一组保留的 20,000 个体记录，比较域为紧致系数盒 $[-5,5]^3\\times[-5,-10^{-2}]$。原始优化器消息、数值接受、协方差有效性与内点状态分别记录。边界拟合不报告普通内点 Wald 区间。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Estimator",
              "zh": "估计器"
            },
            "ASC1",
            "ASC2",
            {
              "en": "Match",
              "zh": "匹配"
            },
            {
              "en": "Price",
              "zh": "价格"
            },
            {
              "en": "Policy share",
              "zh": "政策份额"
            }
          ],
          "rows": [
            [
              "MLE",
              "0.5702",
              "-0.2955",
              "0.9111",
              "-1.0633",
              "0.4173"
            ],
            [
              {
                "en": "MLE SE",
                "zh": "MLE 标准误"
              },
              "0.0380",
              "0.0704",
              "0.0124",
              "0.0841",
              "—"
            ],
            [
              "GMM",
              "0.5899",
              "-0.2918",
              "0.9104",
              "-1.0544",
              "0.4214"
            ],
            [
              {
                "en": "GMM SE",
                "zh": "GMM 标准误"
              },
              "0.0423",
              "0.0766",
              "0.0132",
              "0.0891",
              "—"
            ],
            [
              "SMM",
              "0.6213",
              "-0.2096",
              "0.9030",
              "-1.1482",
              "0.4174"
            ],
            [
              {
                "en": "SMM SE",
                "zh": "SMM 标准误"
              },
              "0.0865",
              "0.1521",
              "0.0320",
              "0.1830",
              "—"
            ]
          ],
          "capEn": "Simulated data: estimates, coefficient standard errors and the alternative-1 share after its 10% price increase.",
          "capZh": "模拟数据：估计值、系数标准误及选项 1 提价 10% 后的份额。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "p",
        {
          "en": "GMM uses the eight conditional residual moments; SMM additionally uses the independent global covariate draw. The policy column holds empirical nonprice attributes and the choice set fixed. Likelihood and moment objectives have different units and do not form a common goodness-of-fit scale.",
          "zh": "GMM 使用八个条件残差矩；SMM 还使用独立的全局协变量抽样。政策列固定样本中的非价格属性与选择集。似然与矩目标的单位不同，不能作为统一的拟合优度尺度。"
        }
      ],
      [
        "p",
        {
          "en": "The repeated-sample calculation retains all 1,000 attempts, each with $N=R=20,000$. A failed fit is not replaced with a fresh sample. Empirical dispersion uses numerically fitted estimates; mean estimated variance and interval coverage use valid interior intervals. Operational coverage counts an unavailable interval as noncoverage over all attempts.",
          "zh": "重复样本计算保留全部 1,000 次尝试，每次 $N=R=20,000$。拟合失败不会用新样本替换。经验离散度使用通过数值检查的估计；平均估计方差与区间覆盖率使用有效内点区间。操作覆盖率以全部尝试为分母，把无法提供区间计为未覆盖。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Method / coefficient",
              "zh": "方法／系数"
            },
            {
              "en": "Fitted / valid",
              "zh": "拟合／有效区间"
            },
            {
              "en": "Empirical SD",
              "zh": "经验标准差"
            },
            {
              "en": "Mean SE squared",
              "zh": "平均标准误平方"
            },
            {
              "en": "Valid coverage (MCSE)",
              "zh": "有效覆盖率（MC 标准误）"
            },
            {
              "en": "Operational coverage",
              "zh": "操作覆盖率"
            }
          ],
          "rows": [
            [
              "MLE / asc1",
              "992 / 992",
              "0.0394",
              "0.00145",
              "0.934 (0.008)",
              "0.927"
            ],
            [
              "MLE / asc2",
              "992 / 992",
              "0.0724",
              "0.00497",
              "0.934 (0.008)",
              "0.927"
            ],
            [
              "MLE / match",
              "992 / 992",
              "0.0127",
              "0.00015",
              "0.957 (0.006)",
              "0.949"
            ],
            [
              "MLE / price",
              "992 / 992",
              "0.0872",
              "0.00708",
              "0.935 (0.008)",
              "0.928"
            ],
            [
              "GMM / asc1",
              "1000 / 1000",
              "0.0427",
              "0.00178",
              "0.949 (0.007)",
              "0.949"
            ],
            [
              "GMM / asc2",
              "1000 / 1000",
              "0.0765",
              "0.00580",
              "0.942 (0.007)",
              "0.942"
            ],
            [
              "GMM / match",
              "1000 / 1000",
              "0.0133",
              "0.00017",
              "0.946 (0.007)",
              "0.946"
            ],
            [
              "GMM / price",
              "1000 / 1000",
              "0.0909",
              "0.00796",
              "0.944 (0.007)",
              "0.944"
            ],
            [
              "SMM / asc1",
              "1000 / 1000",
              "0.0869",
              "0.00726",
              "0.942 (0.007)",
              "0.942"
            ],
            [
              "SMM / asc2",
              "1000 / 1000",
              "0.1517",
              "0.02238",
              "0.939 (0.008)",
              "0.939"
            ],
            [
              "SMM / match",
              "1000 / 1000",
              "0.0325",
              "0.00102",
              "0.940 (0.008)",
              "0.940"
            ],
            [
              "SMM / price",
              "1000 / 1000",
              "0.1833",
              "0.03274",
              "0.944 (0.007)",
              "0.944"
            ]
          ],
          "capEn": "Simulated data: the denominator is part of each reported coverage calculation.",
          "capZh": "模拟数据：分母是每项覆盖率计算的一部分。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "eq",
        "\\operatorname{MCSE}(\\widehat c)=\\sqrt{\\frac{\\widehat c(1-\\widehat c)}{M}}",
        "以 $M$ 个有效区间计算覆盖率的蒙特卡洛不确定性；它不改变名义区间。",
        "Monte Carlo uncertainty in coverage based on $M$ valid intervals; it does not alter the nominal interval."
      ]
    ]
  ],
  [
    "04",
    "s6",
    "When the model is an approximation",
    [
      [
        "p",
        {
          "en": "The separate exact population gives equal weight to fare-response types $(0.5,0.5)$ and $(2,2)$ and to observed fares $1,1.5,2$. A single logit approximates that mixture. KL cross-entropy and fixed-weight fare-cell moments define different projections; the policy fare is $2.5$. Every expectation is an exact finite sum.",
          "zh": "另一个精确总体对票价响应类型 $(0.5,0.5)$ 与 $(2,2)$ 赋予相同权重，观测票价 $1,1.5,2$ 也等概率。单一 Logit 近似这个混合总体。KL 交叉熵与固定权重的票价格子矩定义不同投影；政策票价为 $2.5$。所有期望都用精确有限求和计算。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Criterion",
              "zh": "准则"
            },
            {
              "en": "Intercept",
              "zh": "截距"
            },
            {
              "en": "Slope",
              "zh": "斜率"
            },
            "KL",
            {
              "en": "Policy share",
              "zh": "政策份额"
            }
          ],
          "rows": [
            [
              {
                "en": "KL projection",
                "zh": "KL 投影"
              },
              "1.0974",
              "1.1125",
              "0.000063",
              "0.1566"
            ],
            [
              {
                "en": "GMM: equal weight",
                "zh": "GMM：等权"
              },
              "1.1050",
              "1.1184",
              "0.000064",
              "0.1556"
            ],
            [
              {
                "en": "GMM: high-fare weight",
                "zh": "GMM：高票价加权"
              },
              "1.0819",
              "1.0983",
              "0.000070",
              "0.1592"
            ],
            [
              {
                "en": "True mixture",
                "zh": "真实混合"
              },
              "—",
              "—",
              "0",
              "0.1841"
            ]
          ],
          "capEn": "Exact declared population: the high-fare GMM weight is diag(1,1,4).",
          "capZh": "声明的精确总体：高票价 GMM 权重为 diag(1,1,4)。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "p",
        {
          "en": "The strictly convex cross-entropy verifies the interior KL projection globally on the declared box. The GMM rows are qualified candidates selected from declared starts; a diagnostic grid does not certify their global minimum. Changing weights changes the trade-off because the three population fare-cell moments cannot vanish together.",
          "zh": "严格凸的交叉熵验证了声明盒域内 KL 内点投影的全局最优性。GMM 行是从声明起点中选出的合格候选；诊断网格不证明其全局最小值。三个总体票价格子矩无法同时为零，因此改变权重就改变了折中。"
        }
      ],
      [
        "eq",
        "\\mathcal V_{\\rm KL}=H^{-1}BH^{-\\top},\\qquad A=G^\\top WG+\\sum_r(Wg)_r\\nabla^2g_r,\\qquad a_i=G^\\top W(m_i-g)+(J_i-G)^\\top Wg",
        "误设 MLE 使用真实得分协方差 $B$。固定权重的误设 GMM 使用 $A^{-1}\\operatorname{Var}(a_i)A^{-\\top}$，并保留残差曲率与随机 Jacobian 项。",
        "Misspecified MLE uses the true score covariance $B$. Fixed-weight misspecified GMM uses $A^{-1}\\operatorname{Var}(a_i)A^{-\\top}$ and retains residual-curvature and random-Jacobian terms."
      ],
      [
        "p",
        {
          "en": "These local covariances require a consistent interior target, the relevant CLT and derivative convergence, and nonsingular curvature. Information equality needs its own conditions. A common aggregate response from types with different money coefficients also does not justify homogeneous money-metric welfare.",
          "zh": "这些局部协方差要求一致内点目标、相应中心极限定理与导数收敛，以及非奇异曲率。信息等式另有条件。货币系数不同的类型即使产生相同加总响应，也不能据此使用同质模型的货币福利公式。"
        }
      ]
    ]
  ],
  [
    "11",
    "s7",
    "Uncertainty begins at the bus level",
    [
      [
        "p",
        {
          "en": "All 999 attempted whole-bus draws passed the declared parameter and target checks. Duplicate raw histories receive distinct identifiers before the canonical parser reconstructs decisions. Every draw re-estimates transitions and both cost indices, then re-solves its policy and cost scenarios. The primary start required additional fixed starts in 139 draws; every candidate and termination message is retained.",
          "zh": "全部 999 次整车抽样都通过声明的参数与目标检查。重复抽中的原始车史先获得不同编号，再由标准解析器重建决策。每次抽样重新估计转移与两个成本指数，然后重新求解策略和成本情景。139 次抽样需要额外固定起点；每个候选与终止消息均保留。"
        }
      ],
      [
        "p",
        {
          "en": "Numerical acceptance requires the raw mean-score infinity norm to be at most $10^{-8}$, an independently evaluated Bellman residual at most $2\\times10^{-10}$, and no observed choice probability at or below the $10^{-14}$ likelihood floor. Optimizer success is a separate recorded field. Resampling monthly rows independently would destroy the within-bus path.",
          "zh": "数值接受要求原始平均得分无穷范数不超过 $10^{-8}$，独立计算的 Bellman 残差不超过 $2\\times10^{-10}$，且观测选择概率都高于 $10^{-14}$ 似然下限。优化器成功标记另行记录。逐月独立重抽会破坏车内路径。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Cost index",
              "zh": "成本指数"
            },
            {
              "en": "Estimate",
              "zh": "估计值"
            },
            {
              "en": "Bootstrap SD",
              "zh": "Bootstrap 标准差"
            },
            "2.5%",
            "97.5%",
            {
              "en": "Valid draws",
              "zh": "有效抽样"
            }
          ],
          "rows": [
            [
              {
                "en": "Replacement cost RC",
                "zh": "更换成本 RC"
              },
              "9.7557",
              "0.7162",
              "8.7565",
              "11.4684",
              "999"
            ],
            [
              {
                "en": "Maintenance slope c",
                "zh": "保养斜率 c"
              },
              "2.6276",
              "0.4468",
              "1.9861",
              "3.6920",
              "999"
            ]
          ],
          "capEn": "Observed processed teaching extract: uncertainty includes transition and cost estimation.",
          "capZh": "观测处理后的教学样本：不确定性包含转移与成本估计。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "p",
        {
          "en": "Policy bands use the same valid whole-bus draws and ordinary percentiles at each state. They provide pointwise intervals, not simultaneous coverage of the curve. Mileage states beyond 77 have no observed decisions; their policy and bands rely on the maintained model.",
          "zh": "策略带在各状态上使用同一组有效整车抽样与普通百分位数。它们给出逐点区间，不提供整条曲线的同时覆盖。里程状态 77 以上没有观测决策，其策略与区间依赖维持的模型。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Mileage state",
              "zh": "里程状态"
            },
            {
              "en": "Fitted replacement probability",
              "zh": "拟合更换概率"
            },
            {
              "en": "95% pointwise interval",
              "zh": "95% 逐点区间"
            },
            {
              "en": "Valid draws",
              "zh": "有效抽样"
            }
          ],
          "rows": [
            [
              "0",
              "0.000058",
              "[0.000010, 0.000157]",
              "999"
            ],
            [
              "10",
              "0.000395",
              "[0.000131, 0.000761]",
              "999"
            ],
            [
              "20",
              "0.001838",
              "[0.000990, 0.002742]",
              "999"
            ],
            [
              "30",
              "0.005983",
              "[0.004149, 0.008034]",
              "999"
            ],
            [
              "40",
              "0.014370",
              "[0.010854, 0.019274]",
              "999"
            ],
            [
              "50",
              "0.027280",
              "[0.020623, 0.037494]",
              "999"
            ],
            [
              "60",
              "0.043739",
              "[0.032252, 0.061478]",
              "999"
            ],
            [
              "70",
              "0.062218",
              "[0.045333, 0.087946]",
              "999"
            ],
            [
              "80",
              "0.080326",
              "[0.057550, 0.114642]",
              "999"
            ],
            [
              "89",
              "0.090034",
              "[0.063451, 0.131085]",
              "999"
            ]
          ],
          "capEn": "Observed processed teaching extract: selected states from the 90-state pointwise band.",
          "capZh": "观测处理后的教学样本：从 90 状态逐点区间中列出部分状态。",
          "align": [
            "left",
            "right",
            "right",
            "right"
          ]
        }
      ]
    ]
  ],
  [
    "11",
    "s8",
    "Changing replacement cost",
    [
      [
        "p",
        {
          "en": "Keep the fitted policy fixed and change its state weights to locate the stationary-to-record gap. Let $\\mu$ be the invariant mass and $\\nu$ the processed sample-state frequency. The sample-weighted fitted rate bridges the stationary model rate and the observed action fraction.",
          "zh": "固定拟合策略、只改变状态权重，可以定位平稳与记录之间的差异。令 $\\mu$ 为不变分布，$\\nu$ 为处理后样本的状态频率。样本状态加权拟合率连接平稳模型率与观测动作比例。"
        }
      ],
      [
        "eq",
        "r_\\mu=\\sum_x\\mu(x)p_1(x),\\quad r_\\nu=\\sum_x\\nu(x)p_1(x),\\quad r_D=N^{-1}\\sum_{i,t}D_{it},\\qquad r_\\mu-r_D=(r_\\mu-r_\\nu)+(r_\\nu-r_D)",
        "成对的状态构成与条件拟合分解。",
        "A paired state-composition and conditional-fit decomposition."
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "Quantity",
              "zh": "数量"
            },
            {
              "en": "Estimate",
              "zh": "估计值"
            },
            {
              "en": "Bootstrap SD",
              "zh": "Bootstrap 标准差"
            },
            "2.5%",
            "97.5%",
            {
              "en": "Valid",
              "zh": "有效抽样"
            }
          ],
          "rows": [
            [
              {
                "en": "Stationary fitted rate",
                "zh": "平稳拟合更换率"
              },
              "0.01235",
              "0.00049",
              "0.01144",
              "0.01337",
              "999"
            ],
            [
              {
                "en": "Sample-weighted fitted rate",
                "zh": "样本状态加权拟合率"
              },
              "0.00749",
              "0.00055",
              "0.00640",
              "0.00851",
              "999"
            ],
            [
              {
                "en": "Observed replacement fraction",
                "zh": "观测更换比例"
              },
              "0.00736",
              "0.00053",
              "0.00630",
              "0.00834",
              "999"
            ],
            [
              {
                "en": "State-distribution TV",
                "zh": "状态分布总变差"
              },
              "0.14438",
              "0.00986",
              "0.12617",
              "0.16481",
              "999"
            ],
            [
              {
                "en": "State-composition gap",
                "zh": "状态构成差"
              },
              "0.00486",
              "0.00036",
              "0.00421",
              "0.00557",
              "999"
            ],
            [
              {
                "en": "Conditional-fit gap",
                "zh": "条件拟合差"
              },
              "0.00013",
              "0.00004",
              "0.00006",
              "0.00020",
              "999"
            ],
            [
              {
                "en": "Total stationary–observed gap",
                "zh": "平稳与观测总差"
              },
              "0.00499",
              "0.00035",
              "0.00434",
              "0.00569",
              "999"
            ]
          ],
          "capEn": "Observed processed teaching extract: differences are recomputed within each draw.",
          "capZh": "观测处理后的教学样本：差值在每次抽样内重新计算。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "p",
        {
          "en": "State composition accounts for most of the aggregate gap. The small conditional-fit gap can conceal offsetting discrepancies across bins. Compute percentiles of paired differences directly; subtracting separate interval endpoints would lose the dependence between rates.",
          "zh": "状态构成解释了加总差异的大部分。较小的条件拟合总差可能掩盖格子间相互抵消的偏差。应直接计算成对差值的百分位数；相减两个独立报告的区间端点会丢失更换率之间的依赖。"
        }
      ],
      [
        "table",
        {
          "head": [
            {
              "en": "States",
              "zh": "状态"
            },
            {
              "en": "Decisions",
              "zh": "决策数"
            },
            "$\\nu_b$",
            "$\\mu_b$",
            {
              "en": "Observed rate",
              "zh": "观测率"
            },
            {
              "en": "Sample-weighted fit",
              "zh": "样本加权拟合"
            },
            "$1000C_b$",
            "$1000F_b$"
          ],
          "rows": [
            [
              "0–9",
              "2196",
              "0.2692",
              "0.1741",
              "0.0000",
              "0.0002",
              "-0.015",
              "0.044"
            ],
            [
              "10–19",
              "1872",
              "0.2295",
              "0.1849",
              "0.0000",
              "0.0009",
              "-0.036",
              "0.202"
            ],
            [
              "20–29",
              "1428",
              "0.1751",
              "0.1797",
              "0.0042",
              "0.0033",
              "0.031",
              "-0.158"
            ],
            [
              "30–39",
              "1110",
              "0.1361",
              "0.1643",
              "0.0117",
              "0.0094",
              "0.249",
              "-0.318"
            ],
            [
              "40–49",
              "871",
              "0.1068",
              "0.1332",
              "0.0207",
              "0.0194",
              "0.531",
              "-0.138"
            ],
            [
              "50–59",
              "446",
              "0.0547",
              "0.0896",
              "0.0359",
              "0.0332",
              "1.211",
              "-0.148"
            ],
            [
              "60–69",
              "206",
              "0.0253",
              "0.0474",
              "0.0194",
              "0.0509",
              "1.120",
              "0.796"
            ],
            [
              "70–79",
              "27",
              "0.0033",
              "0.0190",
              "0.1111",
              "0.0666",
              "1.093",
              "-0.147"
            ],
            [
              "80–89",
              "0",
              "0.0000",
              "0.0078",
              "—",
              "—",
              "0.673",
              "0.000"
            ]
          ],
          "capEn": "Observed processed teaching extract: all nine bins and contributions per 1,000 decisions.",
          "capZh": "观测处理后的教学样本：保留九个格子；贡献按每 1,000 个决策表示。",
          "align": [
            "left",
            "right",
            "right",
            "right",
            "right",
            "right",
            "right",
            "right"
          ]
        }
      ],
      [
        "eq",
        "C_b=\\sum_{x\\in b}(\\mu(x)-\\nu(x))p_1(x),\\qquad F_b=\\sum_{x\\in b}\\nu(x)p_1(x)-N^{-1}\\sum_{i,t:X_{it}\\in b}D_{it}",
        "未舍入的格子贡献相加恢复加总差。",
        "Unrounded bin contributions sum to the aggregate gaps."
      ],
      [
        "p",
        {
          "en": "The final bin has positive model-implied stationary mass and no sample decisions, so its observed and sample-weighted conditional averages are undefined. This decomposition locates differences under the maintained model. Calendar changes, censoring or omitted bus condition would need further evidence to explain them.",
          "zh": "最后一个格子的模型平稳质量为正，但没有样本决策，因此观测与样本加权条件平均值未定义。这个分解在维持的模型下定位差异；日历变化、删失或遗漏的车辆状况是否解释这些差异，还需其他证据。"
        }
      ]
    ]
  ],
  [
    "20",
    "s2",
    "The identified set",
    [
      [
        "p",
        {
          "en": "Maintain pure-strategy Nash selection, $\\beta>0$, and shocks that are conditionally independent and identically distributed with continuous CDF $F$. Write $a=F(-\\alpha)$ and $b=F(\\beta-\\alpha)$. Indifference thresholds have zero probability. Observing the full count $N\\in\\{0,1,2\\}$ gives more restrictions than observing only the one-entrant indicator.",
          "zh": "维持纯策略 Nash 均衡选择、$\\beta>0$，并假设冲击条件独立同分布，CDF $F$ 连续。记 $a=F(-\\alpha)$、$b=F(\\beta-\\alpha)$。无差异阈值的概率为零。观测完整计数 $N\\in\\{0,1,2\\}$ 比只观测一家进入指示变量提供更多限制。"
        }
      ],
      [
        "eq",
        "q_0(X)=a(X;\\theta)^2,\\qquad q_1(X)=1-a(X;\\theta)^2-[1-b(X;\\theta)]^2,\\qquad q_2(X)=[1-b(X;\\theta)]^2",
        "在每个有数据支持的 $X$ 上，联合等式刻画完整计数的尖锐集。",
        "Joint equalities characterize the sharp full-count set at every supported $X$."
      ],
      [
        "co",
        "formal",
        {
          "en": "Necessity follows because every admissible equilibrium has the same count at a shock realization outside null boundaries. For sufficiency, select $(0,0)$ if it is an equilibrium, then $(1,1)$, then $(1,0)$, and otherwise $(0,1)$. With $\\beta>0$ the threshold regions cover the shock space. This finite priority rule is measurable and always chooses an equilibrium. Integrating its count reproduces all three probabilities jointly. The same selector proves sufficiency for the binary-event level set.",
          "zh": "必要性来自：除零概率边界外，同一冲击实现下的每个可容许均衡都有相同进入数。为证明充分性，优先在 $(0,0)$ 为均衡时选它，其次选 $(1,1)$，再选 $(1,0)$，其余情况选 $(0,1)$。当 $\\beta>0$ 时，阈值区域覆盖冲击空间。这个有限优先规则可测，且始终选择均衡。对其进入数积分便同时恢复三个概率；同一选择器也证明二元事件水平集的充分性。"
        }
      ],
      [
        "eq",
        "E[N\\mid X]=1-a^2+(1-b)^2,\\qquad E[N\\mid X]-2(1-b)=(b-a)(a+b),\\qquad 2(1-a)-E[N\\mid X]=(b-a)(2-a-b)",
        "精确计数均值与个体最优反应均值界的松弛。",
        "Exact count mean and the slack in the individual best-response mean bounds."
      ],
      [
        "p",
        {
          "en": "Sharpness establishes population feasibility. Sampling coverage, numerical grid accuracy and agreement of policy targets across feasible structures require separate arguments. In a general game, separate outcome bounds need not be jointly feasible under one selector.",
          "zh": "尖锐性建立总体可行性。抽样覆盖率、数值网格精度，以及政策目标在可行结构间是否一致，仍需分别论证。一般博弈中的逐个结果界，未必能由同一个选择器联合实现。"
        }
      ]
    ]
  ]
];

  changes.forEach(function (change) {
    var holder=window.SE_P[change[0]], path=change[1];
    for (var i=0;i<path.length-1;i++) holder=holder[path[i]];
    var key=path[path.length-1];
    if (JSON.stringify(holder[key])!==JSON.stringify(change[2]))
      throw new Error("Stale scientific source: "+change[0]+"/"+path.join("/"));
    holder[key]=change[3];
  });
  additions.forEach(function (entry) {
    var sections=window.SE_P[entry[0]].secs.filter(function (section) {return section.id===entry[1];});
    if (sections.length!==1 || sections[0].t.en!==entry[2])
      throw new Error("Stale scientific section: "+entry[0]+"/"+entry[1]);
    Array.prototype.push.apply(sections[0].bl,entry[3]);
  });
  window.SE_SCIENCE_SOURCES=sources;
})();
