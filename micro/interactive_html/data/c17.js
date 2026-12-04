/* Revised bilingual Chapter17; preserves section and interaction identifiers. */
window.SE_P = window.SE_P || {};
window.SE_P["17"] = {
  "sub": {
    "zh": "上学一年会放弃当期收入并改变以后的工资机会；工作一年则积累职业经验。有限期职业模型比较这些路径，观测工资还受职业选择影响。",
    "en": "A year in school gives up current earnings and changes later wage offers; a year at work builds occupation-specific experience. The finite-horizon career model compares those paths, with observed wages selected by occupational choices."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "Keane 与 Wolpin（1997）把上学和职业选择建模为对未来机会的投资。本章采用 16 至 26 岁、五种选择的截断教学设定。NLSY79 研究提供经济问题的背景，现有可执行例子没有重新估计原始职业面板。",
        "en": "Keane and Wolpin (1997) model schooling and occupational choices as investments in future opportunities. This chapter uses a truncated teaching specification with five alternatives from age 16 through 26. The NLSY79 study motivates the economic problem; the retained executable examples do not reestimate its original career panel."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "这是 Keane 与 Wolpin (1997) 的中心洞见。本章发展这个模型、它的求解、它的估计，以及它使能的反事实实验；随后把同一套机制用到两个**吸收性决策**上：带消费下限的退休决定，以及住宅屋顶光伏的安装决定。",
        "en": "This is the central insight of Keane and Wolpin (1997). This chapter develops that model, its solution, its estimation, and the counterfactual experiments it enables; it then applies the same machinery to two **absorbing decisions**: retirement with a consumption floor, and the installation of a residential solar panel."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "Keane–Wolpin 模型：状态与工资方程",
        "en": "The Keane–Wolpin model: states and wages"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章采用受 Keane–Wolpin 启发的课堂有限期限职业选择模型。16–26 岁可以是观测窗口，真正决策期限需独立终值假设。教学模型不是原始实证设定的复现。",
            "en": "The chapter uses a classroom finite-horizon occupational-choice model inspired by Keane–Wolpin. Ages 16–26 can describe an observation window; a true decision horizon needs a separate terminal assumption. The teaching model is not a replication of the original empirical specification."
          }
        ],
        [
          "eq",
          "\\log w^{wc}_t=\\alpha^{wc}_0+\\alpha^{wc}_1s_t+\\alpha^{wc}_2e^{wc}_t-\\alpha^{wc}_3(e^{wc}_t)^2+\\varepsilon^{wc}_t",
          "Mincer 型工资方程（白领）；蓝领与军部形式相同、参数不同",
          "A Mincer-style wage equation (white-collar); blue-collar and military share the form with their own parameters"
        ],
        [
          "p",
          {
            "zh": "白领的流效用是已实现工资加职业专项非货币项；上学没有工资，但有直接消费价值与学费成本；在家是固定消费价值且不积累人力资本。冲击每期从**无约束协方差** $\\Sigma$ 的多元正态中抽取。",
            "en": "The white-collar flow utility is the realized wage plus an occupation-specific non-pecuniary term; school pays no wage but carries a direct consumption value and a tuition cost; home yields a fixed consumption value and no human-capital investment. Shocks are drawn each period from a multivariate normal with an **unrestricted covariance** $\\Sigma$."
          }
        ],
        [
          "eq",
          "u^{sc}(x_t,\\varepsilon_t)=\\delta^{sc}_0+\\delta^{sc}_1\\mathbf 1[s_t\\geq 12]-\\tau+\\varepsilon^{sc}_t",
          "上学效用：$\\tau$ 是扣除奖助学金后的学费，$\\delta^{sc}_1$ 使“达到 12 年学历之后继续念书”的效用相对高中毕业发生跃升",
          "School utility: $\\tau$ is tuition net of grants, and $\\delta^{sc}_1$ shifts the utility of attending college relative to high school, i.e. once $s_t\\geq 12$"
        ],
        [
          "eq",
          "V_t(x_t,\\varepsilon_t)=\\max_{a\\in\\mathcal A}\\bigl\\{u^a(x_t,\\varepsilon_t)+\\beta\\,\\mathbb{E}[V_{t+1}(x_{t+1},\\varepsilon_{t+1})\\mid x_t,\\varepsilon_t,a_t=a]\\bigr\\}",
          "Bellman 方程；由于 $x_{t+1}$ 确定，右侧唯一的不确定性来源是 $\\varepsilon_{t+1}$",
          "The Bellman equation; because $x_{t+1}$ is deterministic, the only source of uncertainty on the right is $\\varepsilon_{t+1}$"
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "有限视野、逆向归纳与插值",
        "en": "Finite horizon, backward induction, and interpolation"
      },
      "bl": [
        [
          "p",
          {
            "zh": "26 岁后结束观测，不等于经济生活结束。教学模型截断决策期限，以终端价值 $\\bar V_{T+1}(x_{T+1})=\\psi(x_{T+1};\\theta_\\psi)$ 概括以后的机会。其形式与参数须有假设、外部信息或有支持的估计，并做敏感性检查。向后递推省去平稳不动点循环，但仍要控制积分与插值误差。",
            "en": "Closing the observation window after age 26 does not end the economic life. The teaching model truncates the decision horizon and specifies a terminal value $\\bar V_{T+1}(x_{T+1})=\\psi(x_{T+1};\\theta_\\psi)$ for later opportunities. Its form and parameters require assumptions, external information or supported estimation, followed by sensitivity checks. Backward induction avoids a stationary fixed-point loop, while integration and interpolation errors still need control."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**第 1 步**：对每个状态抽 $S$ 组偏好冲击；**第 2 步**：计算选择专项价值 $v^a_t=u^a+\\beta\\bar V_{t+1}(x_{t+1}(x_t,a))$；**第 3 步**：模拟事前价值 $\\bar V_t(x_t)\\approx\\frac{1}{S}\\sum_s\\max_av^a_t$；**第 4 步**：存储全部 $\\bar V_t$，$t$ 减一重复。估计时这张表在**每个候选参数**处都要重算。",
              "en": "**Step 1:** draw $S$ shock vectors per state; **Step 2:** compute choice-specific values $v^a_t=u^a+\\beta\\bar V_{t+1}(x_{t+1}(x_t,a))$; **Step 3:** the simulated ex-ante value $\\bar V_t(x_t)\\approx\\frac{1}{S}\\sum_s\\max_av^a_t$; **Step 4:** store all $\\bar V_t$, decrement $t$, and repeat. During estimation the table is recomputed at **every candidate parameter vector**."
            }
          ]
        ],
        [
          "co",
          "warn",
          {
            "zh": "固定初始存量时，五类活动的新增年数合计为 $t-16$，因此 $|\\mathcal X_t|=\\binom{t-12}{4}$。十一种年龄合计为 $\\sum_{t=16}^{26}\\binom{t-12}{4}=\\binom{15}{5}=3{,}003$。若 $|\\mathcal X|$ 已跨年龄求和，一遍完整递推的成本为 $O(|\\mathcal X||\\mathcal A|S)$，再乘 $T$ 会重复计数时间。增加初始状态或存量会扩大可达集合。",
            "en": "For fixed initial stocks, five activity categories sum to $t-16$, giving $|\\mathcal X_t|=\\binom{t-12}{4}$. Across eleven ages, $\\sum_{t=16}^{26}\\binom{t-12}{4}=\\binom{15}{5}=3{,}003$. A full pass costs $O(|\\mathcal X||\\mathcal A|S)$ when $|\\mathcal X|$ already sums over ages; multiplying by $T$ again would count time twice. Additional initial states or stocks enlarge the reachable set."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "$3{,}003$ 是在固定初始存量、五类活动下，16 至 26 岁十一种年龄的可达状态总数，不是每个年龄的状态数。比较运行时间或插值覆盖时，应一并报告初始状态限制。",
            "en": "The count $3{,}003$ sums the reachable states over eleven ages from 16 through 26, conditional on fixed initial stocks and five activity categories. It is not the number of states at each age. Report the initial-state restrictions when comparing runtime or interpolation coverage across implementations."
          }
        ],
        [
          "eq",
          "\\hat V_t(x)\\approx\\phi(x)^{\\top}\\hat\\gamma_t",
          "Keane–Wolpin 随机插值：在 $N^*$ 个选定状态上计算模拟积分，再拟合多项式。选定状态的积分成本为 $O(TN^*|\\mathcal A|S)$；这不包括全部查询点的插值评价、支持检查与误差验证。",
          "Keane–Wolpin random interpolation evaluates simulated integrals at $N^*$ selected states and fits a polynomial. Their integration cost is $O(TN^*|\\mathcal A|S)$; full-grid queries, support checks and approximation validation add costs."
        ],
        [
          "co",
          "confusion",
          {
            "zh": "插值依赖价值函数能被低阶多项式很好地近似。**在拐点附近**（例如最高受教育年限这样的约束边界），多项式可能在子集上拟合就不准，于是在别处预测得更差。补救办法是把随机子集放在**分层网格**上以覆盖边角与边界；关键诊断是：在留出的、精确求解过的状态上，**样本外预测误差相对于价值函数本身的变异是否足够小**。",
            "en": "Interpolation relies on the value function being well approximated by a low-degree polynomial. **Near kinks** (for instance at the boundary of a binding constraint such as a maximum years-of-schooling limit) it may fit poorly even on the subset and predict badly elsewhere. A practical remedy is to place the random subset on a **stratified grid** covering corners and boundaries; the key diagnostic is whether the **out-of-sample prediction error** on a held-out set of exactly solved states is small relative to the variation in the value function."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "采用无限期近似，需要另外的经济论证。年龄增长、经验积累与机会集合变化，不会因终点较远就自动变成平稳过程。应在相同冲击与精度控制下，比较更长期限及不同终端设定中的早期政策。测试状态上的差异较小，可以支持相应近似，却不能免去对未来机会的说明。",
            "en": "An infinite-horizon approximation needs a separate economic argument. Aging, accumulating experience and a changing opportunity set do not become stationary merely because the terminal date is distant. Compare early-life policies across longer horizons and terminal specifications, using the same shocks and accuracy controls. A small comparison error supports that approximation on the tested states, rather than removing the need to specify future opportunities."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**插值练习。** 使用三部门模型，取 $T=10$、$\\alpha_0=1$、$\\alpha_1=0.08$、$\\alpha_2=0.05$、$\\delta^{sc}=0.3$、$\\delta^h=0.2$、$\\tau=0.1$、$\\beta=0.95$，冲击为独立标准正态，$\\bar V_{11}(x)=0$。用 $S=500$ 个共同抽取计算全状态向后解，并报告 $\\bar V_0(0,0)$。各年龄最多抽取 $N^*=10$ 个已有状态；只有设计矩阵秩充分时才拟合 $(s_t,e_t^{wc})$ 的二次式，否则说明低阶替代。用相同抽取在留出状态上分年龄检查误差，重复子集并改变 $N^*$。唯一的初始状态不能诊断整体近似精度。",
            "en": "**Interpolation exercise.** Use the three-sector model with $T=10$, $\\alpha_0=1$, $\\alpha_1=0.08$, $\\alpha_2=0.05$, $\\delta^{sc}=0.3$, $\\delta^h=0.2$, $\\tau=0.1$, $\\beta=0.95$, i.i.d. standard-normal shocks and $\\bar V_{11}(x)=0$. Compute the full-state backward solution with $S=500$ common draws and report $\\bar V_0(0,0)$. At each age sample at most $N^*=10$ available states; fit a quadratic in $(s_t,e_t^{wc})$ only when its design has sufficient rank, or document a lower-order fallback. Evaluate errors by age on held-out states with the same draws, repeat the subsets and vary $N^*$. The sole initial state cannot diagnose general approximation accuracy."
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "人力资本、选择与教育回报",
        "en": "Human capital, selection, and returns to schooling"
      },
      "bl": [
        [
          "p",
          {
            "zh": "教育与职业经验改变三个市场选项的未来工资机会，其回报由模型中的技术系数决定。Ben-Porath 的投资框架说明了积累人力资本所占时间的机会成本，以及年龄增长后回报期限缩短的作用。收入曲线的凹性，或受教育者更陡的曲线，需要技术、价格与选择条件，不能仅由“教育是投资”推出。",
            "en": "Schooling and occupation-specific experience change future wage offers in the three market alternatives. The coefficients of those technologies determine their returns in this model. Ben-Porath's investment framework motivates the opportunity cost of time spent building human capital and the shorter remaining payoff horizon later in life. Concave earnings profiles or steeper profiles for educated workers need technology, price and selection conditions; they are not guaranteed by calling schooling an investment."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "工资是在职业选择后观测的。在白领样本中，教育系数的遗漏冲击偏误，等于对纳入控制变量残差化后的教育与所选工资冲击的协方差，除以教育残差方差。符号取决于其他选项、冲击依赖、动态继续价值与教育历史。受限标量正态门槛例子中的选择溢价递减，并不确定五选项动态模型中的偏误方向。",
            "en": "Wages are observed after occupational selection. In a selected white-collar sample, the schooling coefficient's omitted-shock bias is the covariance between schooling residualized on included controls and the selected wage shock, divided by the residual schooling variance. Its sign depends on the alternatives, shock dependence, dynamic continuation values and schooling histories. A decreasing selection premium in a restricted scalar normal-threshold example does not establish that sign in the five-alternative dynamic model."
          }
        ],
        [
          "p",
          {
            "zh": "结构模型的做法是**把选择规则与工资方程一起估计**：观测到状态 $x_t$ 处一份白领工资 $w^{wc}_t$ 的似然，是在“白领为最优选择”条件下对 $(\\varepsilon^{wc},\\varepsilon^{bc},\\varepsilon^{m},\\varepsilon^{sc},\\varepsilon^{h})$ 的联合分布积分，即 $f(\\log w^{wc}_t\\mid a_t=wc,x_t;\\theta)=\\frac{f(\\log w^{wc}_t,\\,a_t=wc\\mid x_t;\\theta)}{P(a_t=wc\\mid x_t;\\theta)}$。因为模型同时参数化了工资方程与选择概率，式中的选择项**被联合似然吸收**。这正是结构方法相对简约回归的核心优势：它通过模型的**选择规则向非工作者外推**，而一个回归只能描述那些被观测到的、被选择出来的工作样本。",
            "en": "The structural model **estimates the selection rule jointly with the wage equation**: the likelihood of observing a white-collar wage $w^{wc}_t$ at state $x_t$ integrates the joint distribution of $(\\varepsilon^{wc},\\varepsilon^{bc},\\varepsilon^{m},\\varepsilon^{sc},\\varepsilon^{h})$ over the event that white-collar is optimal, i.e. $f(\\log w^{wc}_t\\mid a_t=wc,x_t;\\theta)=\\frac{f(\\log w^{wc}_t,\\,a_t=wc\\mid x_t;\\theta)}{P(a_t=wc\\mid x_t;\\theta)}$. Because the model parameterizes both the wage equation and the choice probabilities, the selection term is **absorbed by the joint likelihood**. This is the core advantage of the structural approach over a reduced-form regression: it **extrapolates to non-workers through the model’s choice rule**, whereas a regression can only describe the selected sample of workers who are observed."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**教材习题（从模拟数据估计教育回报）**：沿用上面的三部门模型与习题参数，从 $t=0$ 到 $t=10$ 模拟 $N=1000$ 个体的面板。只对观测到白领工作的个体，把对数工资对学历与经验做 OLS，把估计到的 $\\alpha_1$ 与真值 0.08 比较：OLS 是偏大还是偏小？用“进入白领工作”的选择来解释偏误方向；再对模拟数据做极大似然，检查结构估计能否恢复真值。",
            "en": "**Textbook exercise (returns to schooling from simulated data):** using the three-sector model and the parameter values above, simulate a panel of $N=1000$ individuals from $t=0$ to $t=10$. Regress log wages on schooling and experience by OLS for individuals observed in white-collar work, and compare the estimate of $\\alpha_1$ with the true value of 0.08: is the OLS estimate too large or too small, and what is the direction of the bias implied by selection into white-collar work? Then estimate $\\alpha_1$ by maximum likelihood on the simulated data and ask whether the structural estimator recovers the true value."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "应在指定模拟中计算选择协方差，而不是预设偏误符号。结构似然使用观测工资与已选动作的联合密度，并包含工资变换的 Jacobian。模型设定与识别仍须检验；数值估计本身不验证潜在工资分布。",
            "en": "Measure the selection covariance in the stated simulation rather than imposing a bias sign. A structural likelihood uses the joint density of the observed wage and the chosen action, including the wage transformation Jacobian. Correct specification and identification still need to be assessed; numerical estimation alone does not validate the latent wage distribution."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "模拟极大似然估计",
        "en": "Simulated maximum likelihood"
      },
      "bl": [
        [
          "p",
          {
            "zh": "完整 NLSY79 队列在 1979 年包含 14–22 岁的男女；Keane–Wolpin 的年轻男性样本与这里 16–26 岁的年度选择、工资观测窗口是更窄的对象。进入似然的关键变量是：选择序列、仅在市场期观测到的工资序列、以及捕捉面板开始前学历与工作历史的**初始条件**。因为冲击是多元正态而非极值分布，选择概率 $P(a_t=a\\mid x_t;\\theta)=\\Pr(v^a_t\\geq v^{a'}_t\\ \\forall a'\\neq a)$ **没有闭式**，必须用模拟逼近。",
            "en": "The full NLSY79 cohort included women and men aged 14–22 in 1979. The Keane–Wolpin young-male sample and the annual choice/wage observation window from ages 16 to 26 are narrower objects. The key variables entering the likelihood are the choice sequence, the wage sequence observed only in market periods, and **initial conditions** capturing schooling and work history before the panel begins. Because the shocks are multivariate normal rather than extreme value, the choice probability $P(a_t=a\\mid x_t;\\theta)=\\Pr(v^a_t\\geq v^{a'}_t\\ \\forall a'\\neq a)$ **has no closed form** and must be approximated by simulation."
          }
        ],
        [
          "eq",
          "\\hat P(A_i\\mid X_i;\\theta)=\\frac{1}{R}\\sum_{r=1}^{R}\\prod_{t=16}^{26}\\mathbf 1[a^{(r)}_{i,t}=a_{i,t}]",
          "模拟概率：抽 $R$ 条冲击序列，用当前参数下的决策规则模拟选择路径",
          "The simulated probability: draw $R$ shock sequences and simulate choice paths using the decision rule at the current parameter vector"
        ],
        [
          "p",
          {
            "zh": "观测工资需要工资与选择的联合贡献，不能仅使用无条件工资密度。应以实现工资条件化其他冲击，再用工资边际密度乘以选择该部门的条件概率。水平工资还需对数正态 1/w Jacobian。",
            "en": "An observed wage requires a joint wage-and-choice contribution, not an unconditional wage density alone. Condition the other shocks on the realized wage and multiply its marginal density by the conditional probability of choosing that sector. Wages in levels require the lognormal 1/w Jacobian."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "状态查询数、积分抽取数与插值精度决定向后递推的成本，优化器的评价次数再决定总成本。两者都应测量，不能宣称固定秒数或评价次数。梯度优化需要足够平滑的模拟目标；方差计算须满足似然与模拟条件，必要时加入 sandwich 或依赖调整。",
            "en": "State queries, integration draws, and interpolation accuracy determine the backward-pass cost; the optimizer's evaluation count determines total cost. Measure both rather than asserting seconds or a fixed evaluation count. Gradient-based refinement needs a sufficiently smooth simulated objective. Variance calculations require the likelihood and simulation assumptions, with a sandwich or dependence adjustment when appropriate."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**教材习题（未观测异质性类型）**：把三部门模型扩展为两个类型。类型 1（$\\pi_1=0.6$）有 $\\alpha^1_1=0.10$ 与 $\\delta^{1,sc}=0.4$；类型 2（$\\pi_2=0.4$）有 $\\alpha^2_1=0.05$ 与 $\\delta^{2,sc}=0.1$。从混合分布中抽取类型，模拟 $N=2000$ 个体的面板，报告各类型中完成至少 12 年学历的个体比例；写出混合模型的模拟似然，说明 EM 算法如何利用混合结构简化最大化；最后讨论当 $\\pi_1\\to\\pi_2$ 时两个类型及其参数的识别会怎样。",
            "en": "**Textbook exercise (unobserved heterogeneity types):** extend the three-sector model to two types. Type 1 ($\\pi_1=0.6$) has $\\alpha^1_1=0.10$ and $\\delta^{1,sc}=0.4$; Type 2 ($\\pi_2=0.4$) has $\\alpha^2_1=0.05$ and $\\delta^{2,sc}=0.1$. Simulate a panel of $N=2000$ individuals drawing types from the mixture, and report the fraction of individuals who complete at least 12 years of schooling by type; write the simulated likelihood for the mixture and explain how the EM algorithm exploits the structure of the mixture to simplify maximization; finally discuss what happens to the identification of the two types and their parameters as $\\pi_1\\to\\pi_2$."
          }
        ],
        [
          "eq",
          "L_{it}=f_j(w_{it}\\mid x_{it},\\theta)\\Pr(a_{it}=j\\mid w_{it},x_{it},\\theta)",
          "经选择工资的联合似然",
          "Joint selected-wage likelihood"
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "生命周期模型中的识别",
        "en": "Identification in lifecycle models"
      },
      "bl": [
        [
          "p",
          {
            "zh": "模型包含三个市场选项的工资系数、全部五个选择的非货币支付、冲击依赖、贴现与类型概率。对每组参数，都要区分有观测支持的限制与分布或函数形式假设。职业选择后的工资数据，不能单独验证未选职业的工资机会。",
            "en": "The model contains wage coefficients for three market alternatives, nonpecuniary payoffs for all five choices, shock dependence, discounting and type probabilities. For each parameter group, distinguish supported observable restrictions from distributional and functional-form assumptions. Wage data selected by occupation cannot by themselves validate offers in unchosen occupations."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**年龄变异识别动态**：两个处于同一观测状态、但年龄不同的人，其继续价值不同。靠近终止时点时 $\\beta\\bar V_{t+1}$ 相对当期支付很小，远离时则很大，因此**选择频率的年龄剖面**（例如上学率在 20 岁后急剧下降）识别当期价值与继续价值的相对大小。",
              "en": "**Age variation identifies the dynamics:** two individuals in the same observed state but at different ages face different continuation values. Near the terminal date $\\beta\\bar V_{t+1}$ is small relative to the current payoff, and far from it large, so the **age profile of choice frequencies** (for instance the sharp fall in school attendance after age 20) identifies the relative magnitudes of current and continuation values."
            },
            {
              "zh": "**工资观测识别工资方程**：同一部门内不同年龄的经验增长识别经验斜率；相同经验但学历不同者的对比识别学历系数。但这些都**条件于选择规则**；模型对非工作者的工资外推**无法直接与数据核对**，这正是协方差矩阵的参数化假设承担真实重量的地方。",
              "en": "**Wage observations identify the wage equation:** within-worker wage growth over ages identifies the experience slope, while comparing workers with the same experience but different schooling identifies the schooling coefficient. All of this is **conditional on the selection rule**; the model’s wage extrapolation to non-workers **cannot be checked directly against data**, which is exactly where the parametric assumption on the covariance matrix carries real weight."
            },
            {
              "zh": "**排除限制**：家庭背景变量进入上学的效用、但不直接影响工资报价；当地劳动力市场条件移动市场工作相对上学与在家的吸引力，而不进入人力资本生产函数；队列与地区层面的学费变异把学费敏感度与工资回报分开。",
              "en": "**Exclusion restrictions:** family background variables enter the school utility but are assumed not to affect wage offers directly; local labor-market conditions shift the attractiveness of market work relative to school and home without entering the human-capital production function; cohort and regional tuition variation separates tuition sensitivity from wage returns."
            },
            {
              "zh": "多上一年学对贴现的限制，是给定竞争流量支付、偏好、工资技术和终端价值后的条件结论。$0.95$ 与 $0.90$ 这样的校准值可用于敏感性分析。识别持久类型需要不同的历史分布、有支持的初始条件与混合秩限制，历史聚集或相等权重本身都不是识别定理。",
              "en": "An extra year in school restricts discounting only conditional on the competing flow payoffs, tastes, earnings technology, and terminal values. Calibrations such as $0.95$ and $0.90$ are sensitivity cases. Persistent types require distinct history distributions, supported initial conditions, and mixture-rank restrictions; clustering or equal weights alone supplies no identification theorem."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**年龄变异的识别逻辑**：考虑两个在 20 岁到达同一观测状态 $(s,e^{wc},e^{bc},e^{m})$ 的人，他们面对的继续价值并不相同；20 岁主体与 25 岁主体在同一状态下选择的差异，识别出行为中由未来回报驱动的那一部分。换句话说，模型能把**因为工资回报高而上学**的 20 岁主体，与**因为今天上学是通往 21 岁更高价值状态的入口而上学**的主体区分开来。",
            "en": "**The identification logic of age variation:** consider two individuals who arrive at age 20 in the same observed state $(s,e^{wc},e^{bc},e^{m})$; they do not face the same continuation values, and the difference in choices between a 20-year-old and a 25-year-old in that state identifies the component of behavior driven by future returns. In other words, the model distinguishes a 20-year-old who attends school because the wage return is high from one who attends because school today is a gateway to higher-value states at age 21."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "反事实：学费补贴与 IV 的对照",
        "en": "Counterfactuals: tuition subsidies against IV"
      },
      "bl": [
        [
          "p",
          {
            "zh": "每年学费降低 5,000，只有在学费与学校效用采用所述美元等价、拟线性尺度时，才对应 $\\tau-5000$。改变流量支付后重新向后求解，再以相同初始条件与冲击从 16 岁向前模拟。两次模拟之差是在偏好和工资机制稳定假设下的模型条件政策响应。采用其他效用尺度或税收融资机制时，须另行建立映射。",
            "en": "A tuition reduction of 5,000 per year maps to $\\tau-5000$ only when tuition and school utility share the stated dollar-equivalent, quasilinear scale. Re-solve backward with the changed flow payoff and simulate forward from age 16 with common initial conditions and shocks. The difference measures a model-conditional policy response, assuming the preference and earnings mechanisms remain stable. A different utility scale or tax-financing mechanism requires its own mapping."
          }
        ],
        [
          "eq",
          "u^{sc}_{\\text{cf}}(x_t,\\varepsilon_t)=\\delta^{sc}_0+\\delta^{sc}_1\\mathbf 1[s_t\\geq 12]-(\\tau-5000)+\\varepsilon^{sc}_t",
          "此式假定学费与效用采用美元等价、拟线性尺度。$s_t\\ge12$ 的指示变量调整非货币学校支付；公式中的学费项未被该门槛相乘。",
          "This expression assumes a dollar-equivalent, quasilinear scale. The $s_t\\ge12$ indicator shifts the nonpecuniary school payoff; it does not multiply the tuition term in the displayed formula."
        ],
        [
          "co",
          "confusion",
          {
            "zh": "IV 解释需要有效排除、独立性、相关性，以及适当单调性和结果观测条件。即使回报同质，仅在一个职业观测工资的 Wald 比也未必识别教育系数，因为经验和选择也会变化。比较结构与 IV 对象前应匹配干预及总体。",
            "en": "An IV interpretation requires valid exclusion, independence, relevance and the appropriate monotonicity and outcome observation conditions. A Wald ratio for wages observed only in one occupation need not identify the schooling coefficient even with homogeneous returns: experience and selection can also change. Match the intervention and population before comparing structural and IV objects."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**反事实的可靠性上限由设定决定**：(1) 工资方程假定人力资本技术**稳定**——大学入学率大幅上升可能通过劳动力市场一般均衡改变大学工资溢价，而模型把工资参数固定住；(2) 模型把个体当作**独立**求解优化问题——若学费补贴由税收融资，全体工人的工资剖面会移动，这个反馈被部分均衡模型忽略；(3) 有限混合类型强加了特定的异质性形式——若真实分布更灵活，跨类型的处理效应分布会被**误述**。",
            "en": "**The counterfactual is only as reliable as the specification:** (1) the wage equations assume the human-capital technology is **stable** — a large rise in college attendance may change the college wage premium through labor-market general equilibrium, but the model holds wage parameters fixed; (2) the model treats individuals as solving the optimization problem **independently** — if tuition subsidies are financed by taxes the wage profile of all workers shifts, a feedback the partial-equilibrium model ignores; (3) the finite mixture imposes a specific form of unobserved heterogeneity, so if the true distribution is more flexible the distribution of treatment effects across types may be **misrepresented**."
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "应用一：带消费下限的退休决策",
        "en": "Application: retirement with a consumption floor"
      },
      "bl": [
        [
          "p",
          {
            "zh": "Keane–Wolpin 模型把每一年的生命周期看作在上学、职业与军部之间的选择；一个更简单的同族成员只隔离**最后一条边际**：要不要继续工作。这一节的退休模型用第 13 章的 DC-EGM 求解器，遵循 Iskhakov 等 (2017) 随课程分发的代码（`code/ch17/phelps_retirement.py`，同时转换 `model_retirement.m` 与 Phelps (1962) 的 `model_phelps.m`）。家庭存活 $T=25$ 期，第 $t$ 期年龄为 $t+19$。工作期收入 $y_t=\\exp(\\mathrm{inc}_0+\\mathrm{inc}_1\\mathrm{age}_t-\\mathrm{inc}_2\\mathrm{age}_t^2+\\varepsilon_t)$，$\\varepsilon_t\\sim\\mathcal N(0,\\sigma^2)$，其中 $\\mathrm{inc}_0=0.75$、$\\mathrm{inc}_1=0.04$、$\\mathrm{inc}_2=0.0002$、$\\sigma=0.25$；贴现因子 $\\beta=0.95$，终值 $V^{\\text{retire}}_{T+1}\\equiv0$；退休者不再有收入，但领取消费下限 $c_{\\min}=0.001$。",
            "en": "The Keane–Wolpin model treats each year of the lifecycle as a choice among schooling, occupations and the military; a simpler member of the same family isolates **the last margin**: whether to keep working. This retirement model uses the DC-EGM solver of Chapter 13, following the course code distributed with Iskhakov et al. (2017) (`code/ch17/phelps_retirement.py`, which converts both `model_retirement.m` and the Phelps (1962) `model_phelps.m`). The household lives $T=25$ periods, with age $t+19$ in period $t$. Working income is $y_t=\\exp(\\mathrm{inc}_0+\\mathrm{inc}_1\\mathrm{age}_t-\\mathrm{inc}_2\\mathrm{age}_t^2+\\varepsilon_t)$ with $\\varepsilon_t\\sim\\mathcal N(0,\\sigma^2)$, where $\\mathrm{inc}_0=0.75$, $\\mathrm{inc}_1=0.04$, $\\mathrm{inc}_2=0.0002$ and $\\sigma=0.25$, with discount factor $\\beta=0.95$ and terminal value $V^{\\text{retire}}_{T+1}\\equiv0$; a retiree earns nothing but receives a consumption floor $c_{\\min}=0.001$."
          }
        ],
        [
          "eq",
          "a_{t+1}=\\max\\{c_{\\min},(1+r)s_t+\\mathbf1[d_t=\\mathrm{work}]y_{t+1}\\},\\qquad s_t=a_t-c_t\\ge0",
          "资源转移（$r=0.05$）：当前工作决定下一期收入，安全网补足现金下限。",
          "Resource transition ($r=0.05$): current work delivers next-period income; the safety net tops up the cash floor."
        ],
        [
          "p",
          {
            "zh": "流效用是曲率 $\\theta=1.95$ 的 CRRA 减去固定的工作负效用 $\\mathrm{duw}=0.35$。每期工人抽取独立同分布的 I 型极值口味冲击（尺度 $\\lambda=0.02$），在“工作/退休”两项上选择；**退休是吸收态**。离散选择因此进入标准 logit 形式：$\\Pr(\\text{work}\\mid a,t)=\\frac{\\exp(\\frac{V^{\\text{work}}_t(a)}{\\lambda})}{\\exp(\\frac{V^{\\text{work}}_t(a)}{\\lambda})+\\exp(\\frac{V^{\\text{retire}}_t(a)}{\\lambda})}$，且 $\\bar V_t(a)=\\lambda\\log\\sum_de^{\\frac{V^d_t(a)}{\\lambda}}$。",
            "en": "Flow utility is CRRA with curvature $\\theta=1.95$ minus a constant disutility of work $\\mathrm{duw}=0.35$. Each period a worker draws i.i.d. Type I extreme-value taste shocks (scale $\\lambda=0.02$) over the two alternatives; **retirement is absorbing**. The discrete choice therefore enters through the standard logit forms: $\\Pr(\\text{work}\\mid a,t)=\\frac{\\exp(\\frac{V^{\\text{work}}_t(a)}{\\lambda})}{\\exp(\\frac{V^{\\text{work}}_t(a)}{\\lambda})+\\exp(\\frac{V^{\\text{retire}}_t(a)}{\\lambda})}$ and $\\bar V_t(a)=\\lambda\\log\\sum_de^{\\frac{V^d_t(a)}{\\lambda}}$."
          }
        ],
        [
          "p",
          {
            "en": "Let $p_{t+1}(a')$ be the next-period work probability. A worker's continuation marginal value is $m^{\\mathrm{work}}_{t+1}=p_{t+1}u'(c^{\\mathrm{work}}_{t+1})+(1-p_{t+1})u'(c^{\\mathrm{retire}}_{t+1})$, with all terms evaluated at $a'$. Absorbing retirement instead gives $m^{\\mathrm{retire}}_{t+1}=u'(c^{\\mathrm{retire}}_{t+1})$. On a smooth interior saving branch, $u'(c)=\\beta\\mathbb E[m^d_{t+1}(g_d(s,y'))g_{d,s}(s,y')]$, where $g_d=\\max\\{c_{\\min},(1+r)s+\\mathbf1[d=\\mathrm{work}]y'\\}$ and $g_{d,s}=(1+r)\\mathbf1\\{(1+r)s+\\mathbf1[d=\\mathrm{work}]y'>c_{\\min}\\}$. Below the cash floor, continuation is flat in saving. At floor kinks and zero saving, compare feasible Bellman values rather than imposing the interior equality. The retiree branch checks every interpolated continuation segment. Independent direct-search tests check the floor solution and baseline policy accuracy.",
            "zh": "令 $p_{t+1}(a')$ 为下一期工作概率。工人的继续边际价值为 $m^{\\mathrm{work}}_{t+1}=p_{t+1}u'(c^{\\mathrm{work}}_{t+1})+(1-p_{t+1})u'(c^{\\mathrm{retire}}_{t+1})$，各项均在 $a'$ 处评价。退休为吸收态，因此退休者使用 $m^{\\mathrm{retire}}_{t+1}=u'(c^{\\mathrm{retire}}_{t+1})$。在光滑的内点储蓄分支上，$u'(c)=\\beta\\mathbb E[m^d_{t+1}(g_d(s,y'))g_{d,s}(s,y')]$，其中 $g_d=\\max\\{c_{\\min},(1+r)s+\\mathbf1[d=\\mathrm{work}]y'\\}$，$g_{d,s}=(1+r)\\mathbf1\\{(1+r)s+\\mathbf1[d=\\mathrm{work}]y'>c_{\\min}\\}$。低于现金下限时，继续价值对储蓄平坦。在下限拐点与零储蓄处，应比较可行候选的 Bellman 值，不能强加内点等式。退休分支逐段检查插值继续价值。独立直接搜索检验下限解与基准策略精度。"
          }
        ],
        [
          "co",
          "intuition",
          {
            "zh": "工人在退休区域附近的继续价值可能非凹。内生网格若发生回弯，次级包络会比较同一动作内的连续候选解并保留较优者；离散选择不会保证每个校准都出现回弯或跳跃。初始资产从 [10,30] 抽取，保留图形展示模拟消费与退休路径，并非实证退休拟合。",
            "en": "The worker's continuation value can be nonconcave near the retirement region. If an endogenous grid folds, the secondary envelope compares competing continuous solutions within that action and retains the best one; a discrete action does not guarantee a fold or jump in every calibration. With initial assets drawn on [10,30], the retained figures show simulated consumption and retirement paths, not an empirical retirement fit."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "给定资产的退休年龄可提供工作负效用信息，资产消耗可提供偏好信息，但二者各自都不能证明参数识别。Phelps 教学模型没有劳动收入，采用对数效用及对数正态总收益；其无收入、无底限模型在正回报方差下也成立的闭式解用于求解检查，而非实证退休估计。",
            "en": "Retirement age conditional on assets can inform work disutility, and decumulation can inform preferences, but neither alone proves parameter identification. The Phelps teaching model has no labor income and log utility with lognormal gross returns; its no-income, no-floor closed form applies with positive return variance too and supplies a solver check, not an empirical retirement estimate."
          }
        ],
        [
          "p",
          {
            "zh": "模拟中初始资产在 $[10,30]$ 上均匀抽取，工资冲击与退休选择分别来自收入方程与 logit 概率；报告出的图形是**十条模拟消费路径**（左，每条标出最后一年工作）与**退休年龄分布**（右）。Phelps 模型的图形则报告按年龄划分的最优消费规则（左，它们位于 45 度线**下方**）以及对数正态回报 $R_t$ 下的十条模拟财富路径（右）。",
            "en": "Initial assets are drawn uniformly on $[10,30]$, wage shocks come from the income equation and retirement choices from the logit probability; the reported figure shows **ten simulated consumption paths** (left, each marked with the last year of work) and the **distribution of retirement ages** (right). The Phelps figure reports optimal consumption rules by age (left, which lie below the 45-degree line) and ten simulated wealth paths under the lognormal return $R_t$ (right)."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**延伸阅读**：Phelps (1962) 提出风险资本积累问题；French (2005) 估计退休决策所权衡的那些劳动供给边际；Rust 与 Phelan (1997) 把退休与社会保障的收入检验放进一个动态离散选择模型，这正是本节所用“吸收性退休”假设的经验对应物。",
            "en": "**Further reading:** Phelps (1962) states the risky-capital accumulation problem; French (2005) estimates the labor-supply margins that the retirement decision trades off; Rust and Phelan (1997) combine retirement with the Social Security earnings test in a dynamic discrete-choice model, which is the empirical counterpart of the absorbing-retirement assumption used here."
          }
        ],
        [
          "vis",
          "aiyagariWealth",
          {
            "zh": "生命周期储蓄的机制用一个可解的不完备市场模型画出来：借贷约束 $a_{\\min}$ 与贴现因子 $\\beta$ 决定政策函数，政策函数决定财富分布，而集中在约束附近的家庭正是消费下限与退休决策研究关心的那部分人。",
            "en": "The mechanism behind lifecycle saving, drawn with a solvable incomplete-markets model: the borrowing limit $a_{\\min}$ and the discount factor $\\beta$ set the policy function, the policy function sets the wealth distribution, and the households piled up at the constraint are exactly the ones a consumption-floor or retirement study cares about."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "应用二：屋顶光伏采用",
        "en": "Application: solar PV adoption"
      },
      "bl": [
        [
          "p",
          {
            "en": "Feger, Pavanini and Radulescu (2022) study Swiss households over 2008–2014, including the move toward self-consumption from 2014. The teaching equation uses location-zero, unit-scale EV1 shocks, whose mean is Euler's constant $\\gamma_E=0.5772$. Its expected next-period maximum therefore includes $\\gamma_E+\\log(e^{V^1}+e^{V^0})$. The waiting value retains this uncentered mean correction and discount calibration $\\rho=0.877$. Its analytic mechanism and input requirements are presented here.",
            "zh": "Feger、Pavanini 与 Radulescu（2022）研究 2008–2014 年的瑞士家庭，包括 2014 年起向自用方案的转变。教学方程使用位置为零、尺度为一的 EV1 冲击，其均值为欧拉常数 $\\gamma_E=0.5772$，因此下一期期望最大值包含 $\\gamma_E+\\log(e^{V^1}+e^{V^0})$。等待价值保留这项未中心化均值修正及贴现校准 $\\rho=0.877$。本节介绍其解析机制及所需输入。"
          }
        ],
        [
          "p",
          {
            "en": "The solar adoption model analyzes an absorbing installation decision under uncertain revenue and installation cost. Capitalized installed benefits are compared with a stationary option-to-wait value solved as a fixed point. The teaching calibration uses discount factor 0.877 and the stated shock convention.",
            "zh": "太阳能采用模型分析收益与安装成本不确定时的吸收式安装决策。资本化安装收益与由不动点求解的平稳等待价值进行比较。教学校准使用贴现因子0.877及所述冲击约定。"
          }
        ],
        [
          "p",
          {
            "en": "On the retained $21\\times21$ teaching grid, omitting $\\gamma_E$ while holding the capitalized adoption payoff fixed raises mean adoption probability from $0.0079$ to $0.1358$, with maximum change $0.168$. This is a simulated teaching comparison under the reference calibration. Matching the centered model requires adding $\\frac{\\rho\\gamma_E}{1-\\rho}\\approx4.12$ to the uncentered model's capitalized adoption value. Its waiting value then rises by the same amount, preserving the action-value difference. The absorbing adoption payoff is already capitalized; it does not acquire the common continuation shift automatically. The application therefore retains location-zero shocks explicitly. The separate Chapter 12 game has a common additive value level that cancels from action-value differences. The comparison and its synthetic estimation outputs are retained in `code/ch17/solar_shock_location.py` and `results/ch17/solar_shock_location.json`.",
            "zh": "在保留的 $21\\times21$ 教学网格上，固定资本化采用支付而省略 $\\gamma_E$，会使平均采用概率从 $0.0079$ 升至 $0.1358$，最大变化为 $0.168$。这是参考校准下的模拟教学比较。为匹配中心化模型，须将未中心化模型的资本化采用价值增加 $\\frac{\\rho\\gamma_E}{1-\\rho}\\approx4.12$。其等待价值随之增加相同数额，动作价值差因此保持不变。吸收式采用支付已经资本化，不会自动获得共同的延续价值平移。因此，本应用明确保留位置参数为零的冲击。另一个第 12 章博弈中的共同加性价值水平会在动作价值差中抵消。比较及合成估计输出保存在 `code/ch17/solar_shock_location.py` 和 `results/ch17/solar_shock_location.json` 中。"
          }
        ],
        [
          "p",
          {
            "en": "An observed adoption fit requires the original household panel, tariff mapping, demand inputs, waiting-value solution, and network-cost recovery account. These inputs are unavailable for the retained teaching module. The chapter therefore presents the adoption equations and conditional calculation, with the unsupported numerical fit withdrawn.",
            "zh": "观测采用拟合需要原始家庭面板、费率映射、需求输入、等待价值解及电网成本回收账户。保留的教学模块缺少这些输入，因此本章展示采用方程与条件计算，并撤下缺乏输入支持的数值拟合。"
          }
        ],
        [
          "p",
          {
            "en": "Tauchen discretization approximates the state transitions. Document tariff rules, payoff units, decision timing, and the absorbing installed state when defining the application.",
            "zh": "Tauchen离散化近似状态转移。定义应用时应说明费率规则、支付单位、决策时序及吸收式安装状态。"
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**第一组（练习 1–5）：Keane–Wolpin 生命周期与教育回报。**",
            "en": "**Group 1 (Exercises 1–5): the Keane–Wolpin lifecycle and the returns to schooling.**"
          }
        ],
        [
          "q",
          {
            "zh": "**练习 1（三部门模型的 Bellman 方程）** 考虑一个简化的 Keane–Wolpin 模型，有三个选择：上学（$sc$）、白领工作（$wc$）与在家（$h$）。状态为 $x_t=(s_t,e^{wc}_t,t)$，$t\\in\\{0,1,\\ldots,T\\}$。白领部门的对数工资报价为 $\\log w^{wc}_t=\\alpha_0+\\alpha_1 s_t+\\alpha_2 e^{wc}_t+\\varepsilon^{wc}_t$。上学的效用为 $\\delta^{sc}-\\tau+\\varepsilon^{sc}_t$，在家的效用为 $\\delta^h+\\varepsilon^h_t$。冲击 $(\\varepsilon^{wc}_t,\\varepsilon^{sc}_t,\\varepsilon^h_t)$ 在时间上独立同分布，并联合服从三元正态分布。(a) 写出 $V_t(x_t,\\varepsilon_t)$ 的 Bellman 方程与事前价值函数 $\\bar V_t(x_t)$。(b) 写出三种选择下 $(s_{t+1},e^{wc}_{t+1})$ 的状态转移方程。(c) 这个三部门模型在年龄 $t$ 的状态空间 $\\mathcal X_t$ 的维数是多少？与五部门 Keane–Wolpin 模型相比如何？",
            "en": "**Exercise 1 (Bellman equation for a three-sector model).** Consider a simplified Keane–Wolpin model with three alternatives: school ($sc$), white-collar work ($wc$), and home ($h$). The state is $x_t=(s_t,e^{wc}_t,t)$ with $t\\in\\{0,1,\\ldots,T\\}$. The log wage offer in the white-collar sector is $\\log w^{wc}_t=\\alpha_0+\\alpha_1 s_t+\\alpha_2 e^{wc}_t+\\varepsilon^{wc}_t$. The school utility is $\\delta^{sc}-\\tau+\\varepsilon^{sc}_t$ and the home utility is $\\delta^h+\\varepsilon^h_t$. The shocks $(\\varepsilon^{wc}_t,\\varepsilon^{sc}_t,\\varepsilon^h_t)$ are i.i.d. over time and drawn jointly from a trivariate normal distribution. (a) Write the Bellman equation for $V_t(x_t,\\varepsilon_t)$ and the ex-ante value function $\\bar V_t(x_t)$. (b) Write the state transition equations for $(s_{t+1},e^{wc}_{t+1})$ under each of the three choices. (c) What is the dimension of the state space $\\mathcal X_t$ at age $t$? How does it compare with the five-sector Keane–Wolpin model?"
          },
          [
            [
              "选择价值取最大、事前价值对**当期**冲击取期望、转移在给定动作下确定，且 $|\\mathcal X_t|=\\frac{(t+1)(t+2)}{2}$，即随 $t$ 二次增长。",
              "Maximize over choice-specific values, take the ex-ante expectation over the **current** shocks, transitions are deterministic given the action, and $|\\mathcal X_t|=\\frac{(t+1)(t+2)}{2}$, i.e. quadratic in $t$.",
              true,
              "**求解。** (a) Bellman 方程为 $V_t(x_t,\\varepsilon_t)=\\max_{a\\in\\{sc,wc,h\\}}\\{u^a(x_t,\\varepsilon_t)+\\beta\\,\\bar V_{t+1}(x_{t+1}(x_t,a))\\}$，其中三种当期效用分别为 $u^{wc}=e^{\\alpha_0+\\alpha_1 s_t+\\alpha_2 e^{wc}_t+\\varepsilon^{wc}_t}$（对数工资报价对应的工资水平）、$u^{sc}=\\delta^{sc}-\\tau+\\varepsilon^{sc}_t$、$u^h=\\delta^h+\\varepsilon^h_t$。由于 $x_{t+1}$ 在给定 $(x_t,a)$ 后是确定的，右端唯一的不确定性来自下一期冲击，故继续价值写成 $\\bar V_{t+1}$。事前价值把**当期**冲击积掉：$\\bar V_t(x_t)=\\mathbb E_{\\varepsilon_t}[V_t(x_t,\\varepsilon_t)]=\\int \\max_a\\{\\cdot\\}\\,dF(\\varepsilon_t)$。(b) 转移由指示函数给出：若 $a=sc$ 则 $(s_{t+1},e^{wc}_{t+1})=(s_t+1,e^{wc}_t)$；若 $a=wc$ 则 $(s_t,e^{wc}_t+1)$；若 $a=h$ 则 $(s_t,e^{wc}_t)$ 不变；三种情形都有 $t\\to t+1$。(c) 在家是残项，故可行状态为满足 $s_t\\ge0$、$e^{wc}_t\\ge0$、$s_t+e^{wc}_t\\le t$ 的整数对，计数等于三角数 $\\frac{(t+1)(t+2)}{2}$，随 $t$ 二次增长。五部门模型的状态含 $s_t,e^{wc}_t,e^{bc}_t,e^{m}_t$ 四个存量，可行状态数是约束 $s_t+e^{wc}_t+e^{bc}_t+e^{m}_t+h_t=t-16$ 的非负整数解个数，即 $|\\mathcal X_t|=\\binom{t-12}{4}$；十一期加总为 $\\sum_{t=16}^{26}\\binom{t-12}{4}=\\binom{15}{5}=3{,}003$（约三千），仍按 $t$ 的四次多项式增长，这正是随着存量增加仍需要 Keane–Wolpin 插值的原因。",
              "**Solution.** (a) The Bellman equation is $V_t(x_t,\\varepsilon_t)=\\max_{a\\in\\{sc,wc,h\\}}\\{u^a(x_t,\\varepsilon_t)+\\beta\\,\\bar V_{t+1}(x_{t+1}(x_t,a))\\}$ with $u^{wc}=e^{\\alpha_0+\\alpha_1 s_t+\\alpha_2 e^{wc}_t+\\varepsilon^{wc}_t}$ (the wage level corresponding to the log offer), $u^{sc}=\\delta^{sc}-\\tau+\\varepsilon^{sc}_t$, and $u^h=\\delta^h+\\varepsilon^h_t$. Since $x_{t+1}$ is deterministic given $(x_t,a)$, the only uncertainty on the right is next period’s shock, so continuation enters through $\\bar V_{t+1}$. The ex-ante value integrates out the **current** shock: $\\bar V_t(x_t)=\\mathbb E_{\\varepsilon_t}[V_t(x_t,\\varepsilon_t)]$. (b) Transitions follow indicator functions: $a=sc$ gives $(s_t+1,e^{wc}_t)$; $a=wc$ gives $(s_t,e^{wc}_t+1)$; $a=h$ leaves the state unchanged; in all three $t\\to t+1$. (c) Home is the residual activity, so feasible states are integer pairs with $s_t,e^{wc}_t\\ge0$ and $s_t+e^{wc}_t\\le t$; the count is the triangular number $\\frac{(t+1)(t+2)}{2}$, quadratic in $t$. The five-sector model carries four human-capital stocks, so the feasible-state count is $|\\mathcal X_t|=\\binom{t-12}{4}$, the number of non-negative integer solutions of $s_t+e^{wc}_t+e^{bc}_t+e^{m}_t+h_t=t-16$; summed over the eleven decision periods this is $\\sum_{t=16}^{26}\\binom{t-12}{4}=\\binom{15}{5}=3{,}003$, about three thousand. The count still grows as a quartic polynomial in $t$, which is why Keane–Wolpin interpolation becomes necessary as further stocks are added."
            ],
            [
              "事前价值对下一期冲击取期望，且状态转移因冲击而随机。",
              "The ex-ante value integrates next period’s shock, and transitions are random because shocks affect the state.",
              false,
              "两者都不对。事前价值 $\\bar V_t$ 把**当期**冲击 $\\varepsilon_t$ 积掉；下一期冲击的期望已经包含在 Bellman 右端的 $\\bar V_{t+1}$ 中。同时，给定动作后状态转移是确定的：$\\varepsilon_t$ 只影响当期效用与选择，不进入状态，这正是 $\\mathcal X_t$ 是有限确定集的原因。",
              "Both claims are wrong. The ex-ante value integrates out the **current** shock $\\varepsilon_t$; next period’s shock is already inside the continuation term $\\bar V_{t+1}$. And given the action the state transition is deterministic: $\\varepsilon_t$ affects only current payoffs and the choice, not the state, which is exactly why $\\mathcal X_t$ is a finite deterministic set."
            ],
            [
              "状态空间维数为 $t+1$，与五部门模型同阶。",
              "The state space has dimension $t+1$, the same order as the five-sector model.",
              false,
              "可行状态计数不是 $t+1$，而是满足 $s_t+e^{wc}_t\\le t$ 的整数对数目，即 $\\frac{(t+1)(t+2)}{2}$。五部门模型多出两个经验存量，计数是四次多项式，远大于二次。",
              "The count is not $t+1$ but the number of integer pairs with $s_t+e^{wc}_t\\le t$, namely $\\frac{(t+1)(t+2)}{2}$. The five-sector model adds two more experience stocks, giving quartic rather than quadratic growth."
            ],
            [
              "选择在家也会累积白领经验，故 $e^{wc}_{t+1}=e^{wc}_t+1$。",
              "Choosing home also accumulates white-collar experience, so $e^{wc}_{t+1}=e^{wc}_t+1$.",
              false,
              "只有选择白领工作时 $e^{wc}$ 才增加，转移由 $\\mathbf{1}[a_t=wc]$ 给出；在家不积累任何市场经验，$h_t$ 只是让恒等式 $s_t+e^{wc}_t+h_t=t$ 成立的残项。",
              "Only $a=wc$ increments $e^{wc}$; the transition is governed by $\\mathbf{1}[a_t=wc]$. Home accumulates no market experience — it is the residual that makes $s_t+e^{wc}_t+h_t=t$ hold."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "For the three-sector model with $T=10$ and the stated parameters, enumerate the 21 states at $t=5$ and solve backward with 500 common Monte Carlo draws and $V_{11}=0$. Use at most 10 available states for interpolation, checking quadratic-basis rank. Report errors by age and across repeated subsets as $N^*$ varies.",
            "zh": "对 $T=10$ 及给定参数的三部门模型，列出 $t=5$ 的 21 状态，用 500 个共同 Monte Carlo 抽样及 $V_{11}=0$ 向后求解。插值最多选择 10 个可用状态，检查二次基函数秩。改变 $N^*$，按年龄和重复子集报告误差。"
          },
          [
            [
              "t=5 有 21 状态；近似误差需测量，不保证单调下降。",
              "There are21 states at t=5; approximation error must be measured and need not decline monotonically.",
              true,
              "可行格点满足 $s+e \\le 5$，因此有 21 状态。全状态 Monte Carlo 递归仍含模拟误差，并非精确期望。早期不足 10 状态，二次基函数的六列也可能不满秩，应直接求解这些年龄或减少基函数。使用共同冲击，报告各年龄 RMSE 与重复子集不确定性；$t=0$ 只有一个状态。增加格点可减少拟合噪声，但条件数、基函数偏差及递归误差传播不允许统一单调下降或$\\sqrt{N}$ 速率断言。",
              "Feasible pairs satisfy $s+e \\le 5$, giving 21 states. The full-state Monte Carlo recursion supplies a reference with simulation error, not an exact expectation. At early ages fewer than 10 states exist, and six quadratic columns may lack full rank. Solve those ages directly or reduce the basis. Use common shocks and report age-specific RMSE and repeated-subset uncertainty; at $t=0$ there is only one state. More points can reduce estimation noise, but conditioning, basis bias and recursively propagated errors prevent a universal monotone or $\\sqrt{N}$ rate claim."
            ],
            [
              "(a) $t=5$ 只有 15 个状态（$s_5+e^{wc}_5=5$）；(c) 随 $N^*$ 增加会过拟合，RMSE 单调上升。",
              "(a) There are only 15 states at $t=5$ (those with $s_5+e^{wc}_5=5$); (c) raising $N^*$ causes overfitting, so the RMSE rises monotonically.",
              false,
              "可行格点满足 $s+e \\le 5$，因此有 21 状态。全状态 Monte Carlo 递归仍含模拟误差，并非精确期望。早期不足 10 状态，二次基函数的六列也可能不满秩，应直接求解这些年龄或减少基函数。使用共同冲击，报告各年龄 RMSE 与重复子集不确定性；$t=0$ 只有一个状态。增加格点可减少拟合噪声，但条件数、基函数偏差及递归误差传播不允许统一单调下降或$\\sqrt{N}$ 速率断言。",
              "Feasible pairs satisfy $s+e \\le 5$, giving 21 states. The full-state Monte Carlo recursion supplies a reference with simulation error, not an exact expectation. At early ages fewer than 10 states exist, and six quadratic columns may lack full rank. Solve those ages directly or reduce the basis. Use common shocks and report age-specific RMSE and repeated-subset uncertainty; at $t=0$ there is only one state. More points can reduce estimation noise, but conditioning, basis bias and recursively propagated errors prevent a universal monotone or $\\sqrt{N}$ rate claim."
            ],
            [
              "模型有闭式解，因此无需模拟，RMSE 恒为零。",
              "The model has a closed-form solution, so simulation is unnecessary and the RMSE is identically zero.",
              false,
              "可行格点满足 $s+e \\le 5$，因此有 21 状态。全状态 Monte Carlo 递归仍含模拟误差，并非精确期望。早期不足 10 状态，二次基函数的六列也可能不满秩，应直接求解这些年龄或减少基函数。使用共同冲击，报告各年龄 RMSE 与重复子集不确定性；$t=0$ 只有一个状态。增加格点可减少拟合噪声，但条件数、基函数偏差及递归误差传播不允许统一单调下降或$\\sqrt{N}$ 速率断言。",
              "Feasible pairs satisfy $s+e \\le 5$, giving 21 states. The full-state Monte Carlo recursion supplies a reference with simulation error, not an exact expectation. At early ages fewer than 10 states exist, and six quadratic columns may lack full rank. Solve those ages directly or reduce the basis. Use common shocks and report age-specific RMSE and repeated-subset uncertainty; at $t=0$ there is only one state. More points can reduce estimation noise, but conditioning, basis bias and recursively propagated errors prevent a universal monotone or $\\sqrt{N}$ rate claim."
            ],
            [
              "RMSE 与 $N^*$ 无关，因为误差完全由多项式阶数决定。",
              "The RMSE is independent of $N^*$ because the error is governed entirely by the polynomial degree.",
              false,
              "可行格点满足 $s+e \\le 5$，因此有 21 状态。全状态 Monte Carlo 递归仍含模拟误差，并非精确期望。早期不足 10 状态，二次基函数的六列也可能不满秩，应直接求解这些年龄或减少基函数。使用共同冲击，报告各年龄 RMSE 与重复子集不确定性；$t=0$ 只有一个状态。增加格点可减少拟合噪声，但条件数、基函数偏差及递归误差传播不允许统一单调下降或$\\sqrt{N}$ 速率断言。",
              "Feasible pairs satisfy $s+e \\le 5$, giving 21 states. The full-state Monte Carlo recursion supplies a reference with simulation error, not an exact expectation. At early ages fewer than 10 states exist, and six quadratic columns may lack full rank. Solve those ages directly or reduce the basis. Use common shocks and report age-specific RMSE and repeated-subset uncertainty; at $t=0$ there is only one state. More points can reduce estimation noise, but conditioning, basis bias and recursively propagated errors prevent a universal monotone or $\\sqrt{N}$ rate claim."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**练习 3（模拟数据中的教育回报）** 用练习 2 的三部门模型与参数值，从 $t=0$ 到 $t=10$ 模拟 $N=1000$ 个个体的面板，为每个个体与每一期抽取独立同分布的偏好冲击。(a) 对观测到从事白领工作的个体，用对数工资对学历与经验做 OLS 回归以估计 $\\alpha_1$，并与真值 $0.08$ 比较。OLS 估计偏大还是偏小？用进入白领工作的选择解释偏误方向。(b) 用模拟数据做极大似然估计结构参数 $\\alpha_1$，结构估计量能否恢复真值？",
            "en": "**Exercise 3 (returns to schooling from simulated data).** Using the three-sector model and the parameter values from Exercise 2, simulate a panel of $N=1000$ individuals from $t=0$ to $t=10$, drawing i.i.d. preference shocks for each individual and period. (a) Compute the OLS estimate of $\\alpha_1$ by regressing log wages on schooling and experience for individuals observed in white-collar work. Compare it with the true value of $0.08$. Is the OLS estimate too large or too small? Explain the direction of the bias in terms of selection into white-collar work. (b) Compute the structural estimate of $\\alpha_1$ by maximum likelihood on the simulated data. Does the structural estimator recover the true value?"
          },
          [
            [
              "OLS 偏误符号必须由选择样本计算；结构估计需重复样本恢复检查。",
              "The OLS bias sign must be computed from the selected sample; a structural estimator needs repeated-sample recovery checks.",
              true,
              "白领选择样本中的 OLS 偏误为教育残差与所选工资冲击的协方差除以教育残差方差。符号需在指定动态模拟中测量。结构估计应使用 f(w)Pr(选择|w) 的联合选择工资密度，并保留工资变换 Jacobian；一次样本不能证明精确恢复，需报告重复样本表现。",
              "In the selected white-collar sample, the OLS bias is Cov(residualized schooling, selected wage shock)/Var(residualized schooling). Its sign must be measured under the stated dynamic simulation. For structural estimation use the joint selected-wage density f(w)Pr(choice|w), including the wage Jacobian, and report repeated-sample behavior rather than asserting exact one-sample recovery."
            ],
            [
              "OLS 偏小，因为学历存在测量误差导致衰减偏误。",
              "OLS is too small because measurement error in schooling causes attenuation.",
              false,
              "白领选择样本中的 OLS 偏误为教育残差与所选工资冲击的协方差除以教育残差方差。符号需在指定动态模拟中测量。结构估计应使用 f(w)Pr(选择|w) 的联合选择工资密度，并保留工资变换 Jacobian；一次样本不能证明精确恢复，需报告重复样本表现。",
              "In the selected white-collar sample, the OLS bias is Cov(residualized schooling, selected wage shock)/Var(residualized schooling). Its sign must be measured under the stated dynamic simulation. For structural estimation use the joint selected-wage density f(w)Pr(choice|w), including the wage Jacobian, and report repeated-sample behavior rather than asserting exact one-sample recovery."
            ],
            [
              "OLS 无偏，因为冲击在时间上独立同分布。",
              "OLS is unbiased because the shocks are i.i.d. over time.",
              false,
              "白领选择样本中的 OLS 偏误为教育残差与所选工资冲击的协方差除以教育残差方差。符号需在指定动态模拟中测量。结构估计应使用 f(w)Pr(选择|w) 的联合选择工资密度，并保留工资变换 Jacobian；一次样本不能证明精确恢复，需报告重复样本表现。",
              "In the selected white-collar sample, the OLS bias is Cov(residualized schooling, selected wage shock)/Var(residualized schooling). Its sign must be measured under the stated dynamic simulation. For structural estimation use the joint selected-wage density f(w)Pr(choice|w), including the wage Jacobian, and report repeated-sample behavior rather than asserting exact one-sample recovery."
            ],
            [
              "OLS 与结构估计都偏大，因为模拟数据仍含选择。",
              "Both OLS and the structural estimator are too large, because the simulated data still contain selection.",
              false,
              "白领选择样本中的 OLS 偏误为教育残差与所选工资冲击的协方差除以教育残差方差。符号需在指定动态模拟中测量。结构估计应使用 f(w)Pr(选择|w) 的联合选择工资密度，并保留工资变换 Jacobian；一次样本不能证明精确恢复，需报告重复样本表现。",
              "In the selected white-collar sample, the OLS bias is Cov(residualized schooling, selected wage shock)/Var(residualized schooling). Its sign must be measured under the stated dynamic simulation. For structural estimation use the joint selected-wage density f(w)Pr(choice|w), including the wage Jacobian, and report repeated-sample behavior rather than asserting exact one-sample recovery."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**练习 4（结构估计与 IV 估计）** 在练习 2 的三部门模型中加入一个二元工具 $z_i\\in\\{0,1\\}$ 来移动上学效用：$z_i=1$ 的个体获得 $\\Delta\\tau=0.2$ 的学费减免。(a) 模拟两个面板：基准面板（所有 $z_i=0$）与补贴面板（所有 $z_i=1$）。分别计算平均受教育年限，以及 $t=10$ 时白领工作者（限定白领）的平均对数工资。(b) 以 $z_i$ 为工具计算教育回报的 IV 估计。这个估计识别的是哪个人群？(c) 在学费补贴 $\\Delta\\tau=0.2$ 下重解模型，计算全体个体上的平均反事实教育回报。把结构反事实与 IV 估计比较：哪个更大？解释原因。",
            "en": "**Exercise 4 (structural versus IV estimates).** Consider the three-sector model with a binary instrument $z_i\\in\\{0,1\\}$ that shifts the school utility: individuals with $z_i=1$ receive a tuition discount of $\\Delta\\tau=0.2$. (a) Simulate two panels: a baseline panel (all $z_i=0$) and a subsidized panel (all $z_i=1$). Compute average years of schooling and the average log wage at $t=10$ among white-collar workers in each panel. (b) Compute the IV estimate of the return to schooling using $z_i$ as an instrument. What population does this estimate identify? (c) Re-solve the model under $\\Delta\\tau=0.2$ and compute the average counterfactual return to schooling over all individuals. Compare this structural counterfactual with the IV estimate: which is larger, and why?"
          },
          [
            [
              "IV 估计识别的是 $z$ 所诱导的**依从者局部平均处理效应(LATE)**；结构反事实在全体类型上重新求解，是政策相关的总体平均。本例中依从者是被补贴推到多上学的边际学生，其回报低于边际内学生，故结构平均回报通常更大。",
              "The IV estimate identifies the **local average treatment effect (LATE) for compliers** induced by $z$; the structural counterfactual re-solves for the whole type distribution and is the policy-relevant population average. Here compliers are the marginal students pushed into more schooling by the subsidy, whose returns are below those of infra-marginal students, so the structural average is typically larger.",
              false,
              "补贴改变教育、经验及进入白领的人群。所选工资均值差除以教育差同时混合这些渠道。LATE 解释需共同可观测结果、排除与单调性，模型并未自动建立它们。应重解两种政策，分别报告总体及选择样本效应，不预设结构与 IV 结果的大小排序。",
              "The subsidy changes schooling, experience and who chooses white-collar work. A ratio of selected wage-mean changes to schooling changes mixes all three channels. A LATE interpretation requires a common observed outcome, exclusion and monotonicity; the model does not establish them automatically. Resolve both policies and report population and selected-sample effects separately."
            ],
            [
              "IV 在回报异质时仍识别 ATE，因为 Wald 比是总体上的简单平均。",
              "IV identifies the ATE even under heterogeneous returns, because the Wald ratio is a simple population average.",
              false,
              "补贴改变教育、经验及进入白领的人群。所选工资均值差除以教育差同时混合这些渠道。LATE 解释需共同可观测结果、排除与单调性，模型并未自动建立它们。应重解两种政策，分别报告总体及选择样本效应，不预设结构与 IV 结果的大小排序。",
              "The subsidy changes schooling, experience and who chooses white-collar work. A ratio of selected wage-mean changes to schooling changes mixes all three channels. A LATE interpretation requires a common observed outcome, exclusion and monotonicity; the model does not establish them automatically. Resolve both policies and report population and selected-sample effects separately."
            ],
            [
              "IV 识别全体白领工作者的平均回报。",
              "IV identifies the average return for all white-collar workers.",
              false,
              "补贴改变教育、经验及进入白领的人群。所选工资均值差除以教育差同时混合这些渠道。LATE 解释需共同可观测结果、排除与单调性，模型并未自动建立它们。应重解两种政策，分别报告总体及选择样本效应，不预设结构与 IV 结果的大小排序。",
              "The subsidy changes schooling, experience and who chooses white-collar work. A ratio of selected wage-mean changes to schooling changes mixes all three channels. A LATE interpretation requires a common observed outcome, exclusion and monotonicity; the model does not establish them automatically. Resolve both policies and report population and selected-sample effects separately."
            ],
            [
              "即使教育回报同质，经选择工资 Wald 比也未必等于 $\\alpha_1$。",
              "The selected-wage Wald ratio need not equal $\\alpha_1$, even with homogeneous schooling returns.",
              true,
              "补贴改变教育、经验及进入白领的人群。所选工资均值差除以教育差同时混合这些渠道。LATE 解释需共同可观测结果、排除与单调性，模型并未自动建立它们。应重解两种政策，分别报告总体及选择样本效应，不预设结构与 IV 结果的大小排序。",
              "The subsidy changes schooling, experience and who chooses white-collar work. A ratio of selected wage-mean changes to schooling changes mixes all three channels. A LATE interpretation requires a common observed outcome, exclusion and monotonicity; the model does not establish them automatically. Resolve both policies and report population and selected-sample effects separately."
            ]
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "同质教育系数不会使经选择工资 Wald 比自动等于结构系数。需检查经验、职业选择及每人的结果观测。",
            "en": "Homogeneous schooling coefficients do not make a selected-wage Wald ratio equal the structural coefficient automatically. Check experience, occupational selection and the outcome observed for each individual."
          }
        ],
        [
          "q",
          {
            "zh": "**练习 5（不可观测异质性类型）** 把练习 1 的三部门模型扩展为两个类型。类型 1（$\\pi_1=0.6$）有 $\\alpha^1_1=0.10$、$\\delta^{1,sc}=0.4$；类型 2（$\\pi_2=0.4$）有 $\\alpha^2_1=0.05$、$\\delta^{2,sc}=0.1$。(a) 模拟 $N=2000$ 个体，按混合分布抽取类型，报告各类型完成至少 12 年学校教育的比例。(b) 写出该混合模型中个体 $i$ 的模拟似然。EM 算法如何利用混合结构简化最大化？(c) 用模拟极大似然估计该模型。估计量能否恢复两个类型及其参数？当 $\\pi_1\\to\\pi_2$ 时识别会发生什么？",
            "en": "**Exercise 5 (unobserved heterogeneity types).** Extend the three-sector model to two types. Type 1 ($\\pi_1=0.6$) has $\\alpha^1_1=0.10$ and $\\delta^{1,sc}=0.4$; Type 2 ($\\pi_2=0.4$) has $\\alpha^2_1=0.05$ and $\\delta^{2,sc}=0.1$. (a) Simulate a panel of $N=2000$ individuals, drawing types from the mixture, and report the fraction who add at least five years of schooling by type. (b) Write the simulated likelihood for individual $i$ in this mixture model; how does the EM algorithm exploit the mixture structure to simplify the maximization? (c) Estimate the model by simulated maximum likelihood. Can the estimator recover the two types and their parameters? Explain what happens when type-specific history laws coincide or a weight vanishes; does equal weighting alone destroy identification?"
          },
          [
            [
              "类型依靠条件历史分布区分，而非不相等混合权重。",
              "Types are distinguished by their conditional history distributions, not unequal mixture weights.",
              true,
              "持久类型 $k$ 应先把各期似然相乘再混合：$L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$。EM 的后验权重使用完整历史，并在标签归一化下更新类型参数。混合权重相同不会合并不同的行为规律；观测等价、权重趋零或历史支持不足才会削弱识别。",
              "For persistent type $k$, multiply its period likelihoods before mixing: $L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$. EM posterior weights use the whole history and update type-specific parameters under label normalization. Equal mixing weights do not merge different behavioral laws; identification weakens with observational equivalence, vanishing weights or insufficient history support."
            ],
            [
              "当 $\\pi_1\\to\\pi_2$ 时模型反而变成点识别，因为混合是对称的。",
              "As $\\pi_1\\to\\pi_2$ the model becomes point-identified because the mixture is symmetric.",
              false,
              "持久类型 $k$ 应先把各期似然相乘再混合：$L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$。EM 的后验权重使用完整历史，并在标签归一化下更新类型参数。混合权重相同不会合并不同的行为规律；观测等价、权重趋零或历史支持不足才会削弱识别。",
              "For persistent type $k$, multiply its period likelihoods before mixing: $L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$. EM posterior weights use the whole history and update type-specific parameters under label normalization. Equal mixing weights do not merge different behavioral laws; identification weakens with observational equivalence, vanishing weights or insufficient history support."
            ],
            [
              "EM 直接观测到类型并最大化包含潜在类型的联合似然。",
              "EM observes the type directly and maximizes the joint likelihood including latent types.",
              false,
              "持久类型 $k$ 应先把各期似然相乘再混合：$L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$。EM 的后验权重使用完整历史，并在标签归一化下更新类型参数。混合权重相同不会合并不同的行为规律；观测等价、权重趋零或历史支持不足才会削弱识别。",
              "For persistent type $k$, multiply its period likelihoods before mixing: $L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$. EM posterior weights use the whole history and update type-specific parameters under label normalization. Equal mixing weights do not merge different behavioral laws; identification weakens with observational equivalence, vanishing weights or insufficient history support."
            ],
            [
              "两个类型完成 12 年学校教育的比例相同，因为上学只由 $\\alpha_1$ 决定。",
              "Both types complete 12 years at the same rate because schooling depends only on $\\alpha_1$.",
              false,
              "持久类型 $k$ 应先把各期似然相乘再混合：$L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$。EM 的后验权重使用完整历史，并在标签归一化下更新类型参数。混合权重相同不会合并不同的行为规律；观测等价、权重趋零或历史支持不足才会削弱识别。",
              "For persistent type $k$, multiply its period likelihoods before mixing: $L_i=\\sum_k\\pi_k\\prod_t L_{it,k}$. EM posterior weights use the whole history and update type-specific parameters under label normalization. Equal mixing weights do not merge different behavioral laws; identification weakens with observational equivalence, vanishing weights or insufficient history support."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**第二组（练习 6–8）：带消费下限的退休。**",
            "en": "**Group 2 (Exercises 6–8): retirement with a consumption floor.**"
          }
        ],
        [
          "q",
          {
            "en": "Specify a two-period retirement problem with observed current taste shocks, explicit terminal income and separate optimal consumption choices. Explain resource monotonicity and test whether the optimized work–retirement gap $\\Delta(a)$ is single crossing. Derive the logit response and its zero-gap threshold.",
            "zh": "明确两期退休问题的当期可见口味冲击、终期收入及两动作分别最优消费。解释资源单调性，并检验优化后的工作与退休差 $\\Delta(a)$ 是否单交叉。推导 logit 响应及价值差为零的门槛。"
          },
          [
            [
              "$p(a)=\\operatorname{expit}(\\Delta(a)/\\lambda)$，导数符号与 $\\Delta'(a)$ 相同；单交叉需额外条件或明确数值检查。",
              "$p(a)=\\operatorname{expit}(\\Delta(a)/\\lambda)$; its derivative has the sign of $\\Delta'(a)$. Single crossing needs an additional condition or a stated numerical check.",
              true,
              "更多资源扩大各动作的可行集，在自由处置下价值不减。固定相同储蓄时，凹效用使固定正收入增量的效用收益随财富下降。但分别优化消费和储蓄会改变比较，这本身不能证明 $\\Delta$ 递减。$\\lambda > 0$ 时 $p'=p(1-p)\\Delta'/\\lambda$，任何 $\\Delta$ 零点都给 $p=.5$。若 $\\Delta$ 有唯一递减交叉，则 $\\lambda\\to 0$ 在非无差异点给门槛策略。产生 logit 选择的口味冲击必须在选择时可见。",
              "More resources expand each feasible set, so values are nondecreasing under free disposal. Concavity makes the utility gain from a fixed positive income fall when the same saving level is held fixed. Separately optimized consumption and saving can change that comparison, so this is not by itself a proof that $\\Delta$ decreases. For positive $\\lambda$, $p'=p(1-p)\\Delta'/\\lambda$ and $p=.5$ at every zero of $\\Delta$. With a unique decreasing crossing, $\\lambda\\to 0$ gives a threshold policy away from the tie; shocks must be observed when the logit action is chosen."
            ],
            [
              "两者都递增，差的绝对值也递增，故越富越可能工作。",
              "Both increase and so does the absolute difference, so richer workers are more likely to work.",
              false,
              "更多资源扩大各动作的可行集，在自由处置下价值不减。固定相同储蓄时，凹效用使固定正收入增量的效用收益随财富下降。但分别优化消费和储蓄会改变比较，这本身不能证明 $\\Delta$ 递减。$\\lambda > 0$ 时 $p'=p(1-p)\\Delta'/\\lambda$，任何 $\\Delta$ 零点都给 $p=.5$。若 $\\Delta$ 有唯一递减交叉，则 $\\lambda\\to 0$ 在非无差异点给门槛策略。产生 logit 选择的口味冲击必须在选择时可见。",
              "More resources expand each feasible set, so values are nondecreasing under free disposal. Concavity makes the utility gain from a fixed positive income fall when the same saving level is held fixed. Separately optimized consumption and saving can change that comparison, so this is not by itself a proof that $\\Delta$ decreases. For positive $\\lambda$, $p'=p(1-p)\\Delta'/\\lambda$ and $p=.5$ at every zero of $\\Delta$. With a unique decreasing crossing, $\\lambda\\to 0$ gives a threshold policy away from the tie; shocks must be observed when the logit action is chosen."
            ],
            [
              "$\\lambda\\to0$ 时工作概率处处为二分之一，无法定义阈值。",
              "As $\\lambda\\to0$ the work probability is one half everywhere, so no threshold exists.",
              false,
              "更多资源扩大各动作的可行集，在自由处置下价值不减。固定相同储蓄时，凹效用使固定正收入增量的效用收益随财富下降。但分别优化消费和储蓄会改变比较，这本身不能证明 $\\Delta$ 递减。$\\lambda > 0$ 时 $p'=p(1-p)\\Delta'/\\lambda$，任何 $\\Delta$ 零点都给 $p=.5$。若 $\\Delta$ 有唯一递减交叉，则 $\\lambda\\to 0$ 在非无差异点给门槛策略。产生 logit 选择的口味冲击必须在选择时可见。",
              "More resources expand each feasible set, so values are nondecreasing under free disposal. Concavity makes the utility gain from a fixed positive income fall when the same saving level is held fixed. Separately optimized consumption and saving can change that comparison, so this is not by itself a proof that $\\Delta$ decreases. For positive $\\lambda$, $p'=p(1-p)\\Delta'/\\lambda$ and $p=.5$ at every zero of $\\Delta$. With a unique decreasing crossing, $\\lambda\\to 0$ gives a threshold policy away from the tie; shocks must be observed when the logit action is chosen."
            ],
            [
              "$a^{*}$ 是消费恰好等于下限 $c_{\\min}$ 的资产水平。",
              "$a^{*}$ is the asset level at which consumption equals the floor $c_{\\min}$.",
              false,
              "更多资源扩大各动作的可行集，在自由处置下价值不减。固定相同储蓄时，凹效用使固定正收入增量的效用收益随财富下降。但分别优化消费和储蓄会改变比较，这本身不能证明 $\\Delta$ 递减。$\\lambda > 0$ 时 $p'=p(1-p)\\Delta'/\\lambda$，任何 $\\Delta$ 零点都给 $p=.5$。若 $\\Delta$ 有唯一递减交叉，则 $\\lambda\\to 0$ 在非无差异点给门槛策略。产生 logit 选择的口味冲击必须在选择时可见。",
              "More resources expand each feasible set, so values are nondecreasing under free disposal. Concavity makes the utility gain from a fixed positive income fall when the same saving level is held fixed. Separately optimized consumption and saving can change that comparison, so this is not by itself a proof that $\\Delta$ decreases. For positive $\\lambda$, $p'=p(1-p)\\Delta'/\\lambda$ and $p=.5$ at every zero of $\\Delta$. With a unique decreasing crossing, $\\lambda\\to 0$ gives a threshold policy away from the tie; shocks must be observed when the logit action is chosen."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Derive the probability-weighted continuation marginal value and the Euler equation under unit asset loading and gross return1+r. Explain the zero-work-probability limit and check the borrowing-constraint regions in the specified calibration.",
            "zh": "在资产单位进入预算、总回报为 1+r 的条件下，推导概率加权继续边际价值及 Euler 方程。解释工作概率为零的极限，并在给定校准中检查借贷约束区域。"
          },
          [
            [
              "内点解 $u'(c)=\\beta(1+r)\\E[\\sum_d p_d u'(c_{d,\\text{next}})]$；储蓄约束绑定时用 Euler 不等式。",
              "At an interior solution $u'(c)=\\beta(1+r)\\E[\\sum_d p_d u'(c_{d,\\text{next}})]$; at a binding saving constraint use the Euler inequality.",
              true,
              "$\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ 的导数是 $\\sum_d p_dV'_d$。若资产以单位系数进入资源，各优化动作的包络条件给出 $V'_d=u'(c_d)$；其他载荷系数需要相应的链式因子。Euler 等式仅适用于内点，并应包含带现金下限的资源转移导数。工作概率趋零时，在给定资源处，积分边际价值趋向退休分支；要与退休者的 Euler 方程相同，还需具有相同的收入与转移法则。在下限拐点比较 Bellman 值，零储蓄时使用单侧条件。预期收入可影响借款意愿，但约束绑定区域的位置及排序取决于完整的收入与选择模型，必须计算，不能作普遍断言。",
              "The derivative of $\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ is $\\sum_d p_dV'_d$. Within each optimized action the envelope gives $V'_d=u'(c_d)$ when assets enter resources one for one; a different loading requires its chain factor. The Euler equation applies only in the interior and includes the derivative of the floored resource transition. If work probability tends to zero, the integrated marginal value tends to the retiree branch at the given resources; equality with the retiree Euler equation also requires the same income and transition law. At floor kinks compare Bellman values and at zero saving use the one-sided condition. Anticipated income can affect desired borrowing, but the location and ordering of binding regions depend on the full income and choice model; they must be computed rather than universally asserted."
            ],
            [
              "$m_{t+1}$ 取两个部门边际效用的最大值，因为 log-sum 对应 $\\max$。",
              "$m_{t+1}$ takes the maximum of the two marginal utilities because the log-sum corresponds to $\\max$.",
              false,
              "$\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ 的导数是 $\\sum_d p_dV'_d$。若资产以单位系数进入资源，各优化动作的包络条件给出 $V'_d=u'(c_d)$；其他载荷系数需要相应的链式因子。Euler 等式仅适用于内点，并应包含带现金下限的资源转移导数。工作概率趋零时，在给定资源处，积分边际价值趋向退休分支；要与退休者的 Euler 方程相同，还需具有相同的收入与转移法则。在下限拐点比较 Bellman 值，零储蓄时使用单侧条件。预期收入可影响借款意愿，但约束绑定区域的位置及排序取决于完整的收入与选择模型，必须计算，不能作普遍断言。",
              "The derivative of $\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ is $\\sum_d p_dV'_d$. Within each optimized action the envelope gives $V'_d=u'(c_d)$ when assets enter resources one for one; a different loading requires its chain factor. The Euler equation applies only in the interior and includes the derivative of the floored resource transition. If work probability tends to zero, the integrated marginal value tends to the retiree branch at the given resources; equality with the retiree Euler equation also requires the same income and transition law. At floor kinks compare Bellman values and at zero saving use the one-sided condition. Anticipated income can affect desired borrowing, but the location and ordering of binding regions depend on the full income and choice model; they must be computed rather than universally asserted."
            ],
            [
              "$p=0$ 时 Euler 方程仍含 $-\\text{duw}$，故与退休者不同。",
              "When $p=0$ the Euler equation still contains $-\\text{duw}$, so it differs from the retiree’s.",
              false,
              "$\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ 的导数是 $\\sum_d p_dV'_d$。若资产以单位系数进入资源，各优化动作的包络条件给出 $V'_d=u'(c_d)$；其他载荷系数需要相应的链式因子。Euler 等式仅适用于内点，并应包含带现金下限的资源转移导数。工作概率趋零时，在给定资源处，积分边际价值趋向退休分支；要与退休者的 Euler 方程相同，还需具有相同的收入与转移法则。在下限拐点比较 Bellman 值，零储蓄时使用单侧条件。预期收入可影响借款意愿，但约束绑定区域的位置及排序取决于完整的收入与选择模型，必须计算，不能作普遍断言。",
              "The derivative of $\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ is $\\sum_d p_dV'_d$. Within each optimized action the envelope gives $V'_d=u'(c_d)$ when assets enter resources one for one; a different loading requires its chain factor. The Euler equation applies only in the interior and includes the derivative of the floored resource transition. If work probability tends to zero, the integrated marginal value tends to the retiree branch at the given resources; equality with the retiree Euler equation also requires the same income and transition law. At floor kinks compare Bellman values and at zero saving use the one-sided condition. Anticipated income can affect desired borrowing, but the location and ordering of binding regions depend on the full income and choice model; they must be computed rather than universally asserted."
            ],
            [
              "两个问题的借贷约束在同一财富水平绑定，因为利率相同。",
              "The borrowing constraint binds at the same wealth level in both problems because the interest rate is the same.",
              false,
              "$\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ 的导数是 $\\sum_d p_dV'_d$。若资产以单位系数进入资源，各优化动作的包络条件给出 $V'_d=u'(c_d)$；其他载荷系数需要相应的链式因子。Euler 等式仅适用于内点，并应包含带现金下限的资源转移导数。工作概率趋零时，在给定资源处，积分边际价值趋向退休分支；要与退休者的 Euler 方程相同，还需具有相同的收入与转移法则。在下限拐点比较 Bellman 值，零储蓄时使用单侧条件。预期收入可影响借款意愿，但约束绑定区域的位置及排序取决于完整的收入与选择模型，必须计算，不能作普遍断言。",
              "The derivative of $\\lambda\\log\\sum_d\\exp\\left(\\frac{V_d}{\\lambda}\\right)$ is $\\sum_d p_dV'_d$. Within each optimized action the envelope gives $V'_d=u'(c_d)$ when assets enter resources one for one; a different loading requires its chain factor. The Euler equation applies only in the interior and includes the derivative of the floored resource transition. If work probability tends to zero, the integrated marginal value tends to the retiree branch at the given resources; equality with the retiree Euler equation also requires the same income and transition law. At floor kinks compare Bellman values and at zero saving use the one-sided condition. Anticipated income can affect desired borrowing, but the location and ordering of binding regions depend on the full income and choice model; they must be computed rather than universally asserted."
            ]
          ]
        ],
        [
          "q",
          {
            "en": "Implement backward value-function recursion and EGM for log-utility risky savings with no labor income and $R=\\exp(r+\\varepsilon-\\sigma^2/2)$. Compare both to the finite-horizon analytic consumption fraction for positive $\\sigma$, recording the largest discrepancy and its actual location. Separate numerical floors and interpolation from the ideal model.",
            "zh": "为无劳动收入、$R=\\exp(r+\\varepsilon-\\sigma^2/2)$ 的对数效用风险储蓄实现向后价值递归和 EGM。将两者与正 $\\sigma$ 下有限期解析消费比例比较，记录最大偏差及实际位置，区分数值底限、插值和理想模型。"
          },
          [
            [
              "没有加性收入或底限时，即使回报方差为正，$c_t(w)=w/\\sum_{j=0}^{T-t}\\beta^j$。",
              "Without additive income or floors, $c_t(w)=w/\\sum_{j=0}^{T-t}\\beta^j$ even with positive return variance.",
              true,
              "设 $V_t(w)=A_t+B_t\\log w$，$B_T=1$。代入得 $B_t=1+\\beta B_{t+1}$，最大化 $\\log c+\\beta B_{t+1}\\log(w-c)$ 得 $c=w/B_t$。独立正回报在期望对数有限时改变截距而非消费比例。因此理想模型并不必然具有低财富曲率。代码加了微小数值底限并使用有限插值网格。应实测 VFI 与 EGM 的偏差位置，细化求积、搜索及边界处理，不能预设最大误差位置或网格间 Euler 方程精确成立。",
              "Use $V_t(w)=A_t+B_t\\log w$ with $B_T=1$. Substitution gives $B_t=1+\\beta B_{t+1}$; optimizing $\\log c+\\beta B_{t+1}\\log(w-c)$ yields $c=w/B_t$. Independent positive returns with finite expected log change the intercept, not the fraction. Hence low-wealth curvature is not a necessary feature of this ideal model. The code adds a small numerical floor and uses finite interpolation grids. Measure where VFI and EGM differ and refine quadrature, search and boundary treatment; do not assume the largest error location or an exact Euler solution between grid nodes."
            ],
            [
              "两者完全相同，因为都在解同一个 Euler 方程。",
              "The two are identical because both solve the same Euler equation.",
              false,
              "设 $V_t(w)=A_t+B_t\\log w$，$B_T=1$。代入得 $B_t=1+\\beta B_{t+1}$，最大化 $\\log c+\\beta B_{t+1}\\log(w-c)$ 得 $c=w/B_t$。独立正回报在期望对数有限时改变截距而非消费比例。因此理想模型并不必然具有低财富曲率。代码加了微小数值底限并使用有限插值网格。应实测 VFI 与 EGM 的偏差位置，细化求积、搜索及边界处理，不能预设最大误差位置或网格间 Euler 方程精确成立。",
              "Use $V_t(w)=A_t+B_t\\log w$ with $B_T=1$. Substitution gives $B_t=1+\\beta B_{t+1}$; optimizing $\\log c+\\beta B_{t+1}\\log(w-c)$ yields $c=w/B_t$. Independent positive returns with finite expected log change the intercept, not the fraction. Hence low-wealth curvature is not a necessary feature of this ideal model. The code adds a small numerical floor and uses finite interpolation grids. Measure where VFI and EGM differ and refine quadrature, search and boundary treatment; do not assume the largest error location or an exact Euler solution between grid nodes."
            ],
            [
              "最大差异出现在网格高端，因为对数正态回报的尾部最厚。",
              "The largest difference is at the top of the grid because the lognormal return has the fattest tail there.",
              false,
              "设 $V_t(w)=A_t+B_t\\log w$，$B_T=1$。代入得 $B_t=1+\\beta B_{t+1}$，最大化 $\\log c+\\beta B_{t+1}\\log(w-c)$ 得 $c=w/B_t$。独立正回报在期望对数有限时改变截距而非消费比例。因此理想模型并不必然具有低财富曲率。代码加了微小数值底限并使用有限插值网格。应实测 VFI 与 EGM 的偏差位置，细化求积、搜索及边界处理，不能预设最大误差位置或网格间 Euler 方程精确成立。",
              "Use $V_t(w)=A_t+B_t\\log w$ with $B_T=1$. Substitution gives $B_t=1+\\beta B_{t+1}$; optimizing $\\log c+\\beta B_{t+1}\\log(w-c)$ yields $c=w/B_t$. Independent positive returns with finite expected log change the intercept, not the fraction. Hence low-wealth curvature is not a necessary feature of this ideal model. The code adds a small numerical floor and uses finite interpolation grids. Measure where VFI and EGM differ and refine quadrature, search and boundary treatment; do not assume the largest error location or an exact Euler solution between grid nodes."
            ],
            [
              "VFI 与 EGM 的差异与网格无关，是模型设定差异。",
              "The VFI–EGM gap is independent of the grid and reflects a model-specification difference.",
              false,
              "设 $V_t(w)=A_t+B_t\\log w$，$B_T=1$。代入得 $B_t=1+\\beta B_{t+1}$，最大化 $\\log c+\\beta B_{t+1}\\log(w-c)$ 得 $c=w/B_t$。独立正回报在期望对数有限时改变截距而非消费比例。因此理想模型并不必然具有低财富曲率。代码加了微小数值底限并使用有限插值网格。应实测 VFI 与 EGM 的偏差位置，细化求积、搜索及边界处理，不能预设最大误差位置或网格间 Euler 方程精确成立。",
              "Use $V_t(w)=A_t+B_t\\log w$ with $B_T=1$. Substitution gives $B_t=1+\\beta B_{t+1}$; optimizing $\\log c+\\beta B_{t+1}\\log(w-c)$ yields $c=w/B_t$. Independent positive returns with finite expected log change the intercept, not the fraction. Hence low-wealth curvature is not a necessary feature of this ideal model. The code adds a small numerical floor and uses finite interpolation grids. Measure where VFI and EGM differ and refine quadrature, search and boundary treatment; do not assume the largest error location or an exact Euler solution between grid nodes."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**第三组（练习 9–10）：屋顶光伏采用。**",
            "en": "**Group 3 (Exercises 9–10): solar PV adoption.**"
          }
        ],
        [
          "q",
          {
            "en": "Treat $V^1(s)=\\theta'X(s)$ as the capitalized adoption payoff. Under the stated uncentered unit extreme-value normalization, prove $V^0(s)\\ge\\rho\\sum P(s'\\mid s)V^1(s')$ from the waiting fixed point. Explain why a positive adoption payoff does not alone imply immediate adoption.",
            "zh": "将 $V^1(s)=\\theta'X(s)$ 视为资本化采用支付。在明确的未中心化单位极值冲击归一化下，从等待不动点证明 $V^0(s)\\ge\\rho\\sum P(s'\\mid s)V^1(s')$，解释为何正采用支付不必导致立即采用。"
          },
          [
            [
              "该归一化下 logsum 下界成立；选择比较当期采用与完整等待价值。",
              "The logsum bound holds under this normalization; choice compares current adoption with the complete waiting value.",
              true,
              "$\\log(\\exp a+\\exp b)\\ge a$ 且 $\\gamma_E>0$，乘非负 $\\rho P$ 再求和可得下界。等待价值保留未来状态依赖选择及未来口味抽样。其数值水平和该下界依赖冲击位置归一化，整个差额不能解释成不依赖归一化的金融期权溢价。采用 logit 取决于 $V^1(s)-V^0(s)$，其中 $V^1$ 是资本化支付，并非每期当期流量。因此仅 $V^1$ 为正并不能决定选择。",
              "$\\log(\\exp a+\\exp b)\\ge a$ and $\\gamma_E>0$ give the stated inequality after weighting by nonnegative $\\rho P$. The waiting value retains future state-contingent choices and future taste draws. Its numerical level and this bound depend on the shock-location normalization; the entire gap should not be interpreted as a normalization-free financial option premium. The adoption logit depends on $V^1(s)-V^0(s)$, where $V^1$ is a capitalized payoff rather than a recurring current flow. A positive $V^1$ alone therefore does not determine which alternative is chosen."
            ],
            [
              "不等式方向相反：$V^0\\le\\rho\\sum pV^1$，因为不采用就得不到收入。",
              "The inequality goes the other way: $V^0\\le\\rho\\sum pV^1$ because a non-adopter earns no revenue.",
              false,
              "$\\log(\\exp a+\\exp b)\\ge a$ 且 $\\gamma_E>0$，乘非负 $\\rho P$ 再求和可得下界。等待价值保留未来状态依赖选择及未来口味抽样。其数值水平和该下界依赖冲击位置归一化，整个差额不能解释成不依赖归一化的金融期权溢价。采用 logit 取决于 $V^1(s)-V^0(s)$，其中 $V^1$ 是资本化支付，并非每期当期流量。因此仅 $V^1$ 为正并不能决定选择。",
              "$\\log(\\exp a+\\exp b)\\ge a$ and $\\gamma_E>0$ give the stated inequality after weighting by nonnegative $\\rho P$. The waiting value retains future state-contingent choices and future taste draws. Its numerical level and this bound depend on the shock-location normalization; the entire gap should not be interpreted as a normalization-free financial option premium. The adoption logit depends on $V^1(s)-V^0(s)$, where $V^1$ is a capitalized payoff rather than a recurring current flow. A positive $V^1$ alone therefore does not determine which alternative is chosen."
            ],
            [
              "采用是吸收性的，因此没有等待的期权价值。",
              "Adoption is absorbing, so there is no option value of waiting.",
              false,
              "$\\log(\\exp a+\\exp b)\\ge a$ 且 $\\gamma_E>0$，乘非负 $\\rho P$ 再求和可得下界。等待价值保留未来状态依赖选择及未来口味抽样。其数值水平和该下界依赖冲击位置归一化，整个差额不能解释成不依赖归一化的金融期权溢价。采用 logit 取决于 $V^1(s)-V^0(s)$，其中 $V^1$ 是资本化支付，并非每期当期流量。因此仅 $V^1$ 为正并不能决定选择。",
              "$\\log(\\exp a+\\exp b)\\ge a$ and $\\gamma_E>0$ give the stated inequality after weighting by nonnegative $\\rho P$. The waiting value retains future state-contingent choices and future taste draws. Its numerical level and this bound depend on the shock-location normalization; the entire gap should not be interpreted as a normalization-free financial option premium. The adoption logit depends on $V^1(s)-V^0(s)$, where $V^1$ is a capitalized payoff rather than a recurring current flow. A positive $V^1$ alone therefore does not determine which alternative is chosen."
            ],
            [
              "只有当 $\\gamma=0$ 时两者才可能相等，否则总是 $V^0=V^1$。",
              "The two can be equal only when $\\gamma=0$; otherwise $V^0=V^1$.",
              false,
              "$\\log(\\exp a+\\exp b)\\ge a$ 且 $\\gamma_E>0$，乘非负 $\\rho P$ 再求和可得下界。等待价值保留未来状态依赖选择及未来口味抽样。其数值水平和该下界依赖冲击位置归一化，整个差额不能解释成不依赖归一化的金融期权溢价。采用 logit 取决于 $V^1(s)-V^0(s)$，其中 $V^1$ 是资本化支付，并非每期当期流量。因此仅 $V^1$ 为正并不能决定选择。",
              "$\\log(\\exp a+\\exp b)\\ge a$ and $\\gamma_E>0$ give the stated inequality after weighting by nonnegative $\\rho P$. The waiting value retains future state-contingent choices and future taste draws. Its numerical level and this bound depend on the shock-location normalization; the entire gap should not be interpreted as a normalization-free financial option premium. The adoption logit depends on $V^1(s)-V^0(s)$, where $V^1$ is a capitalized payoff rather than a recurring current flow. A positive $V^1$ alone therefore does not determine which alternative is chosen."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "安装成本以 $\\theta_FF(1-s)$ 进入采用支付，且 $\\theta_F<0$。固定等待价值，推导 logit 采用概率对补贴的直接导数。再写出永久补贴的总导数，包括重新求解后的等待价值变化。其符号需要什么限制或数值证据？",
            "en": "Let installation cost enter the adoption payoff as $\\theta_FF(1-s)$ with $\\theta_F<0$. Hold the waiting value fixed and derive the direct subsidy derivative of the logit adoption probability. Then write the total derivative for a permanent subsidy, including its effect on the re-solved waiting value. Under what restrictions, or numerical evidence, can its sign be established?"
          },
          [
            [
              "固定等待价值时，$p_s=-p(1-p)\\theta_FF>0$；永久政策还会改变等待价值。",
              "Holding the waiting value fixed gives $p_s=-p(1-p)\\theta_FF>0$; a permanent policy also changes that waiting value.",
              true,
              "固定等待价值时，价值差的直接导数为 $-\\theta_FF$，所以 logit 导数为 $p(1-p)(-\\theta_FF)>0$。永久补贴的总导数则是 $p(1-p)(-\\theta_FF-V^0_s)$。须对同一政策与转移下的等待不动点求导或重新求解，得到 $V^0_s$；采用是吸收状态，并不允许省略该项。",
              "The direct index derivative is $-\\theta_FF$ when the waiting value is held fixed, so the logit derivative is $p(1-p)(-\\theta_FF)>0$. Under a permanent subsidy, the correct total derivative is $p(1-p)(-\\theta_FF-V^0_s)$. Obtain $V^0_s$ by differentiating or re-solving the waiting fixed point with the same policy and transitions. Its sign cannot be dropped merely because adoption is absorbing."
            ],
            [
              "$\\frac{\\partial p}{\\partial s}=p(1-p)\\theta_F F<0$，补贴反而降低采用。",
              "$\\frac{\\partial p}{\\partial s}=p(1-p)\\theta_F F<0$, so the subsidy lowers adoption.",
              false,
              "固定等待价值时，价值差的直接导数为 $-\\theta_FF$，所以 logit 导数为 $p(1-p)(-\\theta_FF)>0$。永久补贴的总导数则是 $p(1-p)(-\\theta_FF-V^0_s)$。须对同一政策与转移下的等待不动点求导或重新求解，得到 $V^0_s$；采用是吸收状态，并不允许省略该项。",
              "The direct index derivative is $-\\theta_FF$ when the waiting value is held fixed, so the logit derivative is $p(1-p)(-\\theta_FF)>0$. Under a permanent subsidy, the correct total derivative is $p(1-p)(-\\theta_FF-V^0_s)$. Obtain $V^0_s$ by differentiating or re-solving the waiting fixed point with the same policy and transitions. Its sign cannot be dropped merely because adoption is absorbing."
            ],
            [
              "$\\frac{\\partial p}{\\partial s}=p\\,\\theta_F F$，不含 $(1-p)$。",
              "$\\frac{\\partial p}{\\partial s}=p\\,\\theta_F F$, with no $(1-p)$ factor.",
              false,
              "固定等待价值时，价值差的直接导数为 $-\\theta_FF$，所以 logit 导数为 $p(1-p)(-\\theta_FF)>0$。永久补贴的总导数则是 $p(1-p)(-\\theta_FF-V^0_s)$。须对同一政策与转移下的等待不动点求导或重新求解，得到 $V^0_s$；采用是吸收状态，并不允许省略该项。",
              "The direct index derivative is $-\\theta_FF$ when the waiting value is held fixed, so the logit derivative is $p(1-p)(-\\theta_FF)>0$. Under a permanent subsidy, the correct total derivative is $p(1-p)(-\\theta_FF-V^0_s)$. Obtain $V^0_s$ by differentiating or re-solving the waiting fixed point with the same policy and transitions. Its sign cannot be dropped merely because adoption is absorbing."
            ],
            [
              "采用概率与 $s$ 无关，因为家庭可以选择等待。",
              "The adoption probability is independent of $s$ because the household can wait.",
              false,
              "固定等待价值时，价值差的直接导数为 $-\\theta_FF$，所以 logit 导数为 $p(1-p)(-\\theta_FF)>0$。永久补贴的总导数则是 $p(1-p)(-\\theta_FF-V^0_s)$。须对同一政策与转移下的等待不动点求导或重新求解，得到 $V^0_s$；采用是吸收状态，并不允许省略该项。",
              "The direct index derivative is $-\\theta_FF$ when the waiting value is held fixed, so the logit derivative is $p(1-p)(-\\theta_FF)>0$. Under a permanent subsidy, the correct total derivative is $p(1-p)(-\\theta_FF-V^0_s)$. Obtain $V^0_s$ by differentiating or re-solving the waiting fixed point with the same policy and transitions. Its sign cannot be dropped merely because adoption is absorbing."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "文献注记",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "本章的模型源自 Keane 与 Wolpin (1997)，他们在 NLSY79 队列上估计了它。用随机状态子集上的多项式插值逼近价值函数的计算方法由 Keane 与 Wolpin (1994) 提出。这两篇论文共同确立了估计具有丰富状态空间的生命周期模型的模板。",
            "en": "The model in this chapter is due to Keane and Wolpin (1997), who estimated it on the NLSY79 cohort. The computational method for approximating the value function by polynomial interpolation on a random subset of states was introduced in Keane and Wolpin (1994). Together these two papers established the template for estimating lifecycle models with rich state spaces."
          }
        ],
        [
          "p",
          {
            "zh": "把人力资本视为投资存量的框架来自 Ben-Porath (1967)。把职业分选处理为工人基于比较优势选择部门的自选择问题，源于 Roy (1951)。Roy 模型是结构劳动经济学中关于工资不平等与教育回报的大量文献的基础。",
            "en": "The framework of human capital as an investment stock derives from Ben-Porath (1967). The treatment of occupational sorting as a self-selection problem in which workers choose sectors based on comparative advantage is due to Roy (1951). The Roy model underlies much of the structural labor economics literature on wage inequality and the returns to schooling."
          }
        ],
        [
          "p",
          {
            "zh": "结构估计与工具变量估计在教育回报上的比较，见 Card (1999) 的综述。Card 综述的工具包括到大学的距离、出生季度与义务教育法。本章关于为什么结构反事实能回答 IV 无法回答的问题的讨论，在 Keane 与 Wolpin (1997) 以及 Heckman 与 Vytlacil (2007) 关于结构模型与处理效应关系的方法论评论中有更详细的展开。",
            "en": "The comparison between structural estimates and instrumental variables estimates of the return to schooling is surveyed by Card (1999). Card’s survey covers instruments including distance to college, quarter of birth, and compulsory schooling laws. The discussion in this chapter of why the structural counterfactual answers questions that IV cannot is developed at length in Keane and Wolpin (1997) and in the methodological commentary by Heckman and Vytlacil (2007) on the relationship between structural models and treatment effects."
          }
        ],
        [
          "p",
          {
            "zh": "关于生命周期模型识别的批评性视角——包括反事实对贴现因子与终值设定的敏感性——见 Keane (2010)。Keane–Wolpin 框架向婚姻、生育与家庭劳动供给的扩展见 Keane 与 Wolpin (2010)。",
            "en": "For a critical perspective on the identification of lifecycle models, including the sensitivity of counterfactuals to the discount factor and terminal value, see Keane (2010). Extensions of the Keane–Wolpin framework to marriage, fertility, and household labor supply appear in Keane and Wolpin (2010)."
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
        "zh": "生命周期似然联合历史、经选择工资和持久类型。观测日期不同于决策期限。退休、Phelps 和采用模块是教学模型；采用数据缺失不能支持拟合或补贴结果。",
        "en": "Lifecycle likelihoods join histories, selected wages and persistent types. Observation dates differ from decision horizons. The retirement, Phelps and adoption modules are teaching models; missing adoption data cannot support fit or subsidy results."
      }
    ]
  ]
};
