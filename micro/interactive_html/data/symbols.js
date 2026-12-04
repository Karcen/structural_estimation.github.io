/* data/symbols.js — global symbol/term glossary. Rendered as [[sym:id]] chips
   and on the Notation page. Fields: math (KaTeX source), name, def, econ. */
(function () {
  'use strict';
  window.SE_SYMS = (function () {
  var arr = [
    { id: 'theta', tex: '\\theta', name: { zh: '结构参数 / 原始对象', en: 'Structural parameter vector' },
      def: { zh: '模型中拟跨环境保持不变的对象的集合（偏好、技术、约束、信念、时序）。', en: 'The collection of objects the model proposes to carry across environments (preferences, technology, constraints, beliefs, timing).' },
      econ: { zh: '“structural”是相对于一类政策环境的：当政策在 $\\mathcal E$ 内变化时，该对象被当作不变量。', en: '“Structural” is relative to a policy class $\\mathcal E$: the object is treated as invariant while policies vary within it.' } },
    { id: 'e', tex: 'e\\in\\mathcal E', name: { zh: '政策环境', en: 'Policy environment' },
      def: { zh: '政策规则与外部条件，$e^0$ 为基准（观测到的）环境，$e^1$ 为反事实环境。', en: 'Policy rules and external conditions; $e^0$ is the baseline observed environment, $e^1$ the counterfactual one.' },
      econ: { zh: '反事实 = 换一个 $e$ 后把模型重新解一遍，而不是直接改系数。', en: 'A counterfactual changes $e$ and re-solves the model; it does not decree new coefficients.' } },
    { id: 'eps', tex: '\\varepsilon_{ij}', name: { zh: '研究者不可观测的效用冲击', en: 'Utility shock unobserved by the researcher' },
      def: { zh: '决策者已知、研究者未观测的偏好/信息残差；MNL 中假设其跨备选项独立同分布 Type I 极值。', en: 'What the agent knows but the researcher does not; iid Type-I extreme value across alternatives in MNL.' },
      econ: { zh: '它不是“决策错误”——低系统效用的选择可能只是因为冲击很大。', en: 'It is not a decision error — a low-systematic-utility choice can simply reflect a large shock.' } },
    { id: 'vij', tex: 'V_{ij}=X_{ij}^{\\top}\\beta', name: { zh: '系统效用', en: 'Systematic utility' },
      def: { zh: '可观测变量驱动的效用部分。', en: 'The observable-covariate-driven part of utility.' },
      econ: { zh: '离散选择只揭示效用排序，因此系统效用需要位置与尺度归一化。', en: 'Discrete choice reveals rankings only, so location and scale normalizations are required.' } },
    { id: 'uij', tex: 'U_{ij}=V_{ij}+\\varepsilon_{ij}', name: { zh: '总效用 / 随机效用模型', en: 'Total utility — random utility model' },
      def: { zh: '个体 $i$ 选择效用最大的 $j$：$Y_i\\in\\arg\\max_j U_{ij}$。', en: 'Agent $i$ picks the argmax alternative: $Y_i\\in\\arg\\max_j U_{ij}$.' },
      econ: { zh: 'RUM 是整本书“行为 $\\to$ 概率”的起点。', en: 'The RUM is where behavior becomes probability in this book.' } },
    { id: 'pij', tex: 'P_{ij}(\\beta)=\\Pr(Y_i=j\\mid X_i)', name: { zh: '选择概率', en: 'Choice probability' },
      def: { zh: '在给定可观测特征下选择 $j$ 的概率。', en: 'Probability of choosing $j$ given observed characteristics.' },
      econ: { zh: "MNL 下等于 softmax：$\\frac{e^{V_{ij}}}{\\sum_k e^{V_{ik}}}$。", en: "Under MNL it is the softmax $\\frac{e^{V_{ij}}}{\\sum_k e^{V_{ik}}}$." } },
    { id: 'gumbel', tex: 'F(\\varepsilon)=\\exp\\{-e^{-\\varepsilon}\\}', name: { zh: 'Type I 极值（Gumbel）分布', en: 'Type-I extreme-value (Gumbel) distribution' },
      def: { zh: 'MNL 背后的冲击分布；两独立同分布 Gumbel 之差服从 logistic。', en: 'The shock law behind MNL; the difference of two iid Gumbels is logistic.' },
      econ: { zh: '正是它把“效用比较”闭合成“logit 概率”。', en: 'It is what closes utility comparisons into logit probabilities.' } },
    { id: 'locscale', tex: '\\alpha_j-\\alpha_0,\\ \\sigma=1', name: { zh: '位置与尺度归一化', en: 'Location & scale normalizations' },
      def: { zh: '效用加常数、乘正常数均不改变选择；固定参考项常数与冲击方差以消除冗余。', en: 'Adding a constant or scaling utility does not change choices; fix the reference constant and shock variance.' },
      econ: { zh: '归一化只删冗余表示；排除/外生性等才是真正的识别假设。', en: 'Normalization removes redundancy; exclusion/exogeneity restrictions carry identifying content.' } },
    { id: 'iia', tex: 'P_{ij}/P_{ik}=e^{V_{ij}-V_{ik}}', name: { zh: '无关备选项独立性（IIA）', en: 'Independence of irrelevant alternatives' },
      def: { zh: '任意两个备选项的几率比与第三个备选项无关。', en: 'The odds between two alternatives do not depend on a third alternative.' },
      econ: { zh: '预测总份额可以准，替代方向仍可能错——BART 1975 对比的核心张力。', en: 'Aggregate fit can be right while substitution is wrong — the core tension of the 1975 BART comparison.' } },
    { id: 'obsEq', tex: 'P_{\\theta,e^0}=P_{\\theta\',e^0}', name: { zh: '观测等价', en: 'Observational equivalence' },
      def: { zh: '两个结构在基准环境中诱导出相同的可观测分布。', en: 'Two structures induce the same distribution of observables in $e^0$.' },
      econ: { zh: '人口数据只能锁定等价类；识别 = 排除类内其他成员。', en: 'Population data locate an equivalence class; identification separates members within it.' } },
    { id: 'idSet', tex: '\\Theta_I(P_0)=\\{\\theta:P_{\\theta,e^0}=P_0\\}', name: { zh: '识别集', en: 'Identified set' },
      def: { zh: '与真实分布相容的全部结构。单点 $\\Rightarrow$ 点识别。', en: 'All structures compatible with $P_0$; a singleton means point identification.' },
      econ: { zh: '目标识别只需要 $\\tau(\\theta,e^1)$ 在识别集上为常数，不必识别每个参数。', en: 'A target is identified if $\\tau(\\theta,e^1)$ is constant on the set — parameters need not all be identified.' } },
    { id: 'tau', tex: '\\tau(\\theta,e^1)', name: { zh: '政策目标', en: 'Policy target' },
      def: { zh: '拟报告的反事实结果：份额、收入、福利等。', en: 'The counterfactual outcome to report: share, receipts, welfare, etc.' },
      econ: { zh: '先写目标，再写估计量——估计量救不了未定义的目标。', en: 'State the target before the estimator; an estimator cannot repair an undefined target.' } },
    { id: 'lik', tex: '\\ell_N(\\theta)=\\tfrac1N\\sum_i\\log f_\\theta(Z_i)', name: { zh: '（对数）似然', en: '(Log) likelihood' },
      def: { zh: '模型在“实际观测到的记录”上的平均对数密度。', en: 'Average log density of the records actually observed.' },
      econ: { zh: '似然 $\\ne$ 概率：概率从参数预测数据，似然从数据评估参数。', en: 'Likelihood is not probability: probability predicts data from parameters; likelihood scores parameters from data.' } },
    { id: 'gmm', tex: '\\bar g_N(\\theta)^{\\top}W_N\\bar g_N(\\theta)', name: { zh: 'GMM 准则', en: 'GMM criterion' },
      def: { zh: '让研究者声明“信任哪些矩”：样本矩的加权二次型。', en: 'Lets the researcher state which moments are trusted: a weighted quadratic form in sample moments.' },
      econ: { zh: '正定权重不会创造识别；识别由矩映射的形状决定。', en: 'A positive-definite weight cannot create identification; the shape of the moment map does.' } },
    { id: 'theta0', tex: '\\theta_0,\\ \\widehat\\theta_N,\\ \\widetilde\\theta_{N,a}', name: { zh: '三个参数对象', en: 'Three parameter objects' },
      def: { zh: '总体目标 $\\to$ 理想样本估计量 $\\to$ 计算机实际算出的估计量。', en: 'Population target $\\to$ ideal sample estimator $\\to$ computed estimator.' },
      econ: { zh: '打印出来的数字是第三个对象的实现；数值设定可改变极限问题（numerical estimand）。', en: 'The printed number realizes the third object; fixed numerical settings can change the limiting problem.' } },
    { id: 'sandwich', tex: 'A^{-1}BA^{-\\top}', name: { zh: '三明治方差', en: 'Sandwich variance' },
      def: { zh: '准则敏感性 $A$ 与得分变异 $B$ 的组合。', en: 'Combines criterion sensitivity $A$ with score variation $B$.' },
      econ: { zh: '优化器的逆 Hessian 一般不是它的估计；依赖结构须按抽样设计处理。', en: 'An inverse Hessian is generally not its estimate; dependence must follow the sampling design.' } },
    { id: 'po', tex: 'P_{\\theta,e}', name: { zh: '模型诱导分布 / 拟合对象', en: 'Induced distribution' },
      def: { zh: '模型 $\\theta$ 在环境 $e$ 下对“可观测记录 $Z$”的分布。', en: 'The model’s distribution over recorded data $Z$ in environment $e$.' },
      econ: { zh: '似然必须匹配 $Z$（含测量/截断/聚合），而非理想化的 $Y$。', en: 'The likelihood must match $Z$ — measurement, selection, aggregation — not an idealized $Y$.' } },
    { id: 'cf', tex: 'e^1=\\mathcal I(e^0),\\ \\tau=T(s,e^1,z(s,e^1))', name: { zh: '结构反事实', en: 'Structural counterfactual' },
      def: { zh: '施加政策算子 $\\mathcal I$ 得到新环境，在原结构上重新求解均衡并读出目标。', en: 'Apply a policy operator, re-solve the model in the new environment, and read the target.' },
      econ: { zh: '改变的是环境方程，不是“拍脑袋”改系数；需同时给出不变性清单与闭包。', en: 'The policy changes environment equations, not coefficients by decree; invariance and closure must be stated.' } },
    { id: 'delta', tex: '\\delta_j=\\log s_j-\\log s_0', name: { zh: '平均效用 / 份额反演', en: 'Mean utility / share inversion' },
      def: { zh: '同质市场 MNL 中，外部选项的系统效用归一为 0 后，平均效用由份额对数比唯一恢复。', en: 'With the outside option’s systematic utility normalized to zero, homogeneous-MNL mean utilities are uniquely recovered from log share ratios.' },
      econ: { zh: 'BLP 第 7 章把它推广为“市场份额 $\\to$ 平均效用”的数值反演。', en: 'Chapter 7 generalizes this to numerical inversion of market shares in BLP.' } },
    { id: 'vstar', tex: 'V^\\ast=T(V^\\ast)', name: { zh: '值函数 / 贝尔曼不动点', en: 'Value function — Bellman fixed point' },
      def: { zh: '动态模型的解：收缩算子 $T$ 的唯一不动点；残差 $r=\\lVert \\widetilde V-T(\\widetilde V)\\rVert$。', en: 'The solution of a dynamic model: unique fixed point of a contraction $T$; residual $r=\\lVert \\widetilde V-T(\\widetilde V)\\rVert$.' },
      econ: { zh: "误差界 $\\le\\frac{r}{1-\\kappa}$：$\\kappa$ 接近 $1$ 时同样残差保证的精度差一个量级。", en: "Error is bounded by $\\frac{r}{1-\\kappa}$; near $\\kappa=1$ the same residual guarantees far less." } },
    { id: 'ccp', tex: 'p_j(x)=\\Pr(a_j\\mid x)', name: { zh: '条件选择概率（CCP）', en: 'Conditional choice probability' },
      def: { zh: '给定状态选择某动作的概率；在所维持的冲击分布下，Hotz–Miller 反演从内点 CCP 恢复选择专项价值差。', en: 'Probability of an action given state; under the maintained shock distribution, Hotz–Miller inversion recovers choice-specific value differences from interior CCPs.' },
      econ: { zh: '两步方法先估计策略，再做反演与固定策略评价；支付恢复还需要识别限制及明确的第二步判据。', en: 'Two-step methods estimate the policy, then invert probabilities and evaluate a fixed policy; payoff recovery also needs identifying restrictions and a stated second-stage criterion.' } }
  ];
  var out = {};
  arr.forEach(function (e) {
    if (!e.math && e.tex) e.math = e.tex;
    if (!e.math && e.sym) e.math = e.sym;
    out[e.id] = e;
  });
  return out;
})();

})();
