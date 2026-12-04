/* data/translations.js — UI copy for the whole site.
   Structure: window.SE_UI = { key: string | {zh,en} | nested dict }
   Every user-facing sentence that lives in the shell, home, map,
   notation page or component chrome is defined here. Teaching prose
   lives in the chapter data files as inline {zh,en} pairs. */
window.SE_UI = {
  shell: {
    brand: { zh: '微观经济学中的结构估计 · 交互式课程', en: 'Structural Estimation in Microeconomics · Interactive Course' },
    brandShort: { zh: '微观结构估计', en: 'Structural Estimation' },
    nav: { zh: '目录', en: 'Contents' },
    search: { zh: '搜索', en: 'Search' },
    theme: { zh: '切换明暗主题', en: 'Toggle theme' },
    close: { zh: '关闭', en: 'Close' },
    menu: { zh: '菜单', en: 'Menu' },
    home: { zh: '首页', en: 'Home' },
    map: { zh: '全书地图', en: 'Course Map' },
    notation: { zh: '记号约定', en: 'Notation' },
    resources: { zh: 'Python、证明与学习资源', en: 'Python, proofs, and resources' },
    reader: { zh: '教材阅读器', en: 'Manuscript reader' },
    bookPdf: { zh: '教材 PDF', en: 'Book PDF' },
    credits: { zh: '致谢与来源说明', en: 'Credits and source notes' },
    resourceNav: { zh: '学习资源', en: 'Course resources' },
    progress: { zh: '课程进度', en: 'Course Progress' },
    searchHint: { zh: '搜索概念、公式、模型或章节…', en: 'Search concepts, equations, models, chapters…' },
    searchEmpty: { zh: '没有匹配结果。试试概念名，例如 “logit”、“identification”、“Gumbel”。',
                   en: 'No matches. Try a concept, e.g. “logit”, “identification”, “Gumbel”.' },
    part: { zh: '部分', en: 'Part' },
    chapter: { zh: '章', en: 'Ch' },
    nextChapter: { zh: '下一章', en: 'Next chapter' },
    prevChapter: { zh: '上一章', en: 'Previous chapter' },
    backToTop: { zh: '回到顶部', en: 'Back to top' },
    learned: { zh: '已学', en: 'learned' },
    read: { zh: '读过', en: 'read' },
    notRead: { zh: '未读', en: 'unread' },
    onThisPage: { zh: '本页内容', en: 'On this page' },
    originalHeading: { zh: '原书英文节标题', en: 'Original section headings (EN)' },
    guideBadge: { zh: '导读页', en: 'Guide page' },
    guideNote: { zh: '本章是导读页：呈现该章在书中的位置、主题和学习路径。逐节精讲正在分批上线；已经完成的章节直接显示完整交互页，其余章节显示本导读页。',
                 en: 'This is a guide page: it shows where the chapter sits in the book, what it covers, and a learning path. Full interactive lessons are being added chapter by chapter. Finished chapters open as full lessons; the rest show this guide page.' },
    madeFor: { zh: '基于教材《微观经济学中的结构估计》(Zhang & Zheng, 24 章) 构建',
               en: 'Built on the textbook Structural Estimation in Microeconomics (Zhang & Zheng, 24 chapters)' },
    notFound: { zh: '找不到该页面', en: 'Page not found' }
  },

  common: {
    yes: { zh: '是', en: 'Yes' },
    no: { zh: '否', en: 'No' },
    submit: { zh: '提交答案', en: 'Submit' },
    reveal: { zh: '显示解释', en: 'Show explanation' },
    next: { zh: '下一步', en: 'Next step' },
    reset: { zh: '重新开始', en: 'Reset' },
    check: { zh: '检查答案', en: 'Check' },
    tryAgain: { zh: '再试一次', en: 'Try again' }
  },

  callouts: {
    motivation: { zh: '问题', en: 'Question' },
    intuition: { zh: '直觉', en: 'Intuition' },
    formal: { zh: '形式化', en: 'Formalization' },
    takeaway: { zh: 'Key Takeaway', en: 'Key Takeaway' },
    confusion: { zh: 'Common Confusion', en: 'Common Confusion' },
    why: { zh: 'Why does this matter?', en: 'Why does this matter?' },
    prereq: { zh: '前置回顾', en: 'Prerequisite reminder' },
    warn: { zh: '注意', en: 'Careful' },
    extra: { zh: '补充理解', en: 'Additional Intuition' },
    derivation: { zh: '逐步推导', en: 'Progressive derivation' },
    revealSteps: { zh: '逐步推导（点击逐行展开）', en: 'Progressive derivation, revealed step by step' },
    step: { zh: '步骤', en: 'Step' }
  },

  quiz: {
    check: { zh: '检查你的理解', en: 'Check your understanding' },
    picked: { zh: '你选择了', en: 'You picked' },
    correct: { zh: '正确 ✓', en: 'Correct' },
    incorrect: { zh: '再想想：', en: 'Not quite: ' },
    single: { zh: '单项选择', en: 'Single choice' },
    tf: { zh: '判断', en: 'True / False' }
  },

  vis: {
    live: { zh: '实时', en: 'LIVE' },
    playground: { zh: '交互实验', en: 'Playground' },
    reset: { zh: '重置', en: 'Reset' }
  },

  home: {
    kicker: { zh: '本书的学习伴侣', en: 'A learning companion for the book' },
    heroEn: 'Structural Estimation in Microeconomics',
    heroZh: '微观经济学中的结构估计',
    lede: {
      zh: '这是《微观经济学中的结构估计》的交互式学习伴侣。它把 24 章内容重新组织成一条连续的学习路径：每一章从一个真实的经济决策出发，只有当观测记录不足以回答问题、需要模型介入时才引入形式化工具。你在推导、图表与小实验之间建立联系，并始终知道自己走到哪里、为什么走这一步。',
      en: 'An interactive learning companion for Structural Estimation in Microeconomics. It reorganizes the 24 chapters into one continuous learning path: every chapter starts from a decision recorded in a real economic setting, and the model appears only when the observed record no longer answers the question. You connect derivations, plots, and small experiments, and you always know where you are and why you are there.'
    },
    whatIs: {
      h: { zh: '什么是 Structural Estimation？', en: 'What is structural estimation?' },
      zh: '结构估计用经济理论来读数据。先写下一个模型（偏好、技术、约束、信念、信息、时机），从模型推出行为或均衡，再把模型预测与观测数据匹配（极大似然、矩条件或模拟），最后在政策改变的条件下重新求解模型，得到反事实结论。',
      en: "Structural estimation uses economic theory to read the data. Write down a model (preferences, technology, constraints, beliefs, information, timing), derive behavior or equilibrium from it, match the model's predictions to observed data by likelihood, moments, or simulation, then re-solve the model under a different policy to get counterfactual answers."
    },
    why: {
      h: { zh: '为什么需要它？', en: 'Why do we need it?' },
      zh: '很多政策问题问的是还没有发生的世界：一条还没开通的地铁、一次还没实施的并轨、一个还没有人见过的票价。观测数据只记录了旧世界里的一个点。结构模型负责跨过这段距离，并说清答案的哪一部分来自数据、哪一部分来自模型假设、哪一部分会随政策环境改变而暴露出来。',
      en: 'Many policy questions are about worlds that have not happened yet: a train that does not run, a merger that has not been implemented, a fare nobody has faced. The data record only a point in the old world. A structural model crosses that gap and says which part of the answer comes from the data, which from maintained assumptions, and which will be exposed when the policy environment changes.'
    },
    red: {
      h: { zh: 'Reduced-form 与 Structural 的区别', en: 'Reduced-form vs. structural' },
      zh: 'Reduced-form 方法在既有制度（政策规则）下寻找稳定的条件关系，适合回答已经发生的变化的因果效应；但它不保证这种关系在制度改变后仍然成立。结构方法显式建模行为与均衡，把观测环境与政策环境连起来，这是做反事实、福利与内生响应（价格、服务质量、市场均衡）的必要条件。卢卡斯批判针对的正是这一点。',
      en: 'Reduced-form methods look for stable conditional relationships within a given institutional regime, which suits causal effects of changes that have already happened, but they do not promise that the relationship survives a change of regime. Structural methods model behavior and equilibrium explicitly and connect the observed environment to the policy environment. That is what makes counterfactuals, welfare, and endogenous responses such as prices, service quality, and market equilibrium possible. It is also the point of the Lucas critique.'
    },
    learn: {
      h: { zh: '学完这本书你能做什么', en: 'What you will be able to do' },
      items: {
        zh: [
          '把模糊的政策问题写成精确的目标：总体、环境 $e^0$ 与 $e^1$、时间范围、可观测结果；',
          '从随机效用模型出发，自己推出 MNL 概率、似然、得分与份额反演；',
          '区分识别（population mapping）与估计（sample rule）与计算（approximation），读懂“平坦的准则”；',
          '用 MLE / GMM / SMM / NFXP / MPEC / CCP 估计模型，并报告数值诊断而非只报一个终止标志；',
          '评估模型：哪些事实被估计器“机械拟合”，哪些才是独立证据；反事实、政策不变性与 closure；',
          '进入前沿：BLP、拍卖、进入博弈、动态规划、动态博弈、DSGE、HANK、可微估计与 ML 代理模型。'
        ],
        en: [
          'Turn a vague policy question into a precise target: population, environments $e^0$ and $e^1$, horizon, outcome;',
          'Derive MNL probabilities, likelihood, score, and share inversion yourself from a random utility model;',
          'Separate identification (population mapping) from estimation (sample rule) and computation (approximation), and read a “flat criterion”;',
          'Estimate with MLE / GMM / SMM / NFXP / MPEC / CCP and report numerical diagnostics, not a single flag;',
          'Assess a model: which facts the estimator mechanically matched, which are independent evidence; counterfactuals, invariance, closure;',
          'Reach the frontier: BLP, auctions, entry games, dynamic programming, dynamic games, DSGE, HANK, differentiable estimation, ML surrogates.'
        ]
      }
    },
    story: {
      h: { zh: '贯穿全书的“学习主线”', en: 'The spine of the book' },
      zh: '这本书像论证一样向前推进。前六章围绕同一个案例（BART 湾区捷运通勤预测）建立并“解剖”一个 MNL 模型；第七至九章换成三个静态市场（汽车需求、木材拍卖、航空进入）；第十至二十章走向跨期决策与产业动态（麦迪逊公交引擎、生命周期、动态博弈、企业动态）；第二十一至二十四章进入宏观结构估计（一般均衡、DSGE、状态空间、异质性主体）；最后三章收束于计算前沿（可微估计、机器学习代理、可复现研究）。',
      en: 'The book reads forward like an argument. Chapters 1-6 build and dissect one MNL model around a single case (BART commuter forecasting); 7-9 switch to three static markets (automobile demand, timber auctions, airline entry); 10-20 move to intertemporal decisions and industry dynamics (the Madison bus engine, life-cycle choice, dynamic games, firm dynamics); 21-24 enter macroeconomic structural estimation (GE, DSGE, state-space, heterogeneous agents); 25-27 close with computational frontiers (differentiable estimation, ML surrogates, reproducible research).'
    },
    route: { zh: '全书路径', en: 'The route' },
    routeNote: {
      zh: '点击任一“部”展开其章节；从第 1 章开始，或从地图页看到全书 11 步框架。',
      en: 'Open a part to see its chapters; start at Chapter 1, or open the Course Map for the book’s 11-step framework.'
    },
    progressTitle: { zh: '学习进度', en: 'Your progress' },
    howto: {
      h: { zh: '如何使用本课程', en: 'How to use this course' },
      zh: [
        '按顺序读第一、二部分：它们在概念上支撑全书（先模型后一般理论）。',
        '推导块“逐行展开”：先自己推下一步，再点开对照。',
        '动手拖 playground 的参数；它比 10 段文字更能解释 logit 概率或识别。',
        '用 每节 Quiz 自检，Common Confusion 提醒容易混淆之处。',
        '学习进度、主题、语言都保存在本地浏览器，无需账号。'
      ],
      en: [
        'Read Parts I and II in order: they carry the conceptual machinery of the whole book (model first, general theory second).',
        'For each derivation block, try the next line yourself before revealing it.',
        'Move the sliders in playgrounds. They explain logit probabilities or identification faster than ten paragraphs.',
        'Self-check with the quizzes and read the Common Confusion boxes.',
        'Progress, theme, and language are stored locally in your browser; no account needed.'
      ]
    },
    chapterBadges: { zh: '交互精讲', en: 'Interactive lesson' },
    notStarted: { zh: '尚未开始', en: 'Not started' },
    inProgress: { zh: '学习中', en: 'In progress' },
    completed: { zh: '已完成', en: 'Completed' }
  },

  map: {
    kicker: { zh: '全书地图', en: 'The course map' },
    title: { zh: '一条连续的论证链', en: 'One continuous argument' },
    intro: {
      zh: '结构估计的答案经过 11 个步骤。向下读：每一步都用到上一步的产物，识别先于估计，估计先于反事实。每一步下方标注它在书中的位置。深色 = 你已经学过的章节。',
      en: 'A structural answer moves through eleven steps. Read downward: each step uses the output of the one above it. Identification comes before estimation, and estimation before counterfactual. Each step notes where it appears in the book. Dark = chapters you have already covered.'
    },
    steps: [
      { zh: '经济与政策问题', en: 'Policy question' },
      { zh: '环境与制度设定', en: 'Setting & institutions' },
      { zh: '结构性原始对象：偏好 · 技术 · 约束 · 信念 · 时机', en: 'Primitives: preferences · tech · constraints · beliefs · timing' },
      { zh: '行为或均衡', en: 'Behavior / equilibrium' },
      { zh: '观测与抽样过程', en: 'Observation & sampling' },
      { zh: '模型 $\\to$ 可观测分布（映射）', en: 'Model $\\to$ observable mapping' },
      { zh: '识别：primitive 能否被恢复', en: 'Identification: recover primitives?' },
      { zh: '估计与计算', en: 'Estimation & computation' },
      { zh: '验证与诊断', en: 'Validation & diagnostics' },
      { zh: '反事实重新求解', en: 'Counterfactual re-solution' },
      { zh: '经济结果与福利', en: 'Outcomes & welfare' }
    ],
    stepNotes: [
      { zh: '四类问题：描述 / 预测 / 因果处理效应 / 结构政策反事实', en: 'Four question types: description · prediction · causal effect · structural counterfactual' },
      { zh: '$e^0$ 观测环境；$e^1$ 政策环境', en: '$e^0$ observed environment; $e^1$ policy environment' },
      { zh: '“结构性”是相对政策类别的：在 $\\mathcal A(e)$ 内不变的对象', en: '“Structural” is relative to a policy class: objects invariant over $\\mathcal A(e)$' },
      { zh: 'argmax 效用、市场均衡、博弈均衡、闭包规则', en: 'argmax utility, market equilibrium, game equilibrium, closure rules' },
      { zh: '记录变量 $Z \\ne$ 经济结果 $Y$；抽样、截断、加总', en: 'recorded $Z \\ne$ outcome $Y$; sampling, truncation, aggregation' },
      { zh: '$P_{\\theta,e^0}$；观察等价类由此定义', en: '$P_{\\theta,e^0}$; observational equivalence lives here' },
      { zh: '$\\Theta_I(P_0)$；目标识别集 $\\mathcal T_I(e^1)$；排除、支持、归一化', en: '$\\Theta_I(P_0)$; target identified set $\\mathcal T_I(e^1)$; exclusion, support, normalization' },
      { zh: 'MLE / GMM / SMM；数值估计量 $\\ne$ 数学估计量', en: 'MLE / GMM / SMM; the computed estimator $\\ne$ the mathematical one' },
      { zh: 'targeted vs untargeted facts；外部环境；结构敏感性', en: 'targeted vs untargeted facts; external environments; structural sensitivity' },
      { zh: '政策改变 $e$，而不是按 decree 改变系数；重新求解 $F(z,e,\\theta)=0$', en: 'policy changes the environment, not the coefficient; re-solve $F(z,e,\\theta)=0$' },
      { zh: '消费者剩余、CV/EV、社会账户、分布权重', en: 'consumer surplus, CV/EV, social accounts, distributional weights' }
    ],
    location: { zh: '在书中的位置', en: 'Where it appears' },
    partsTitle: { zh: '七个部分 · 24 章', en: 'Seven parts · 24 chapters' },
    backHome: { zh: '返回首页', en: 'Back to home' }
  },

  notation: {
    title: { zh: '记号与约定', en: 'Notation and conventions' },
    intro: {
      zh: '本书（和本课程）采用以下记号约定。',
      en: 'The book (and this course) uses the following conventions.'
    },
    rows: [
      { zh: '随机变量用大写，实现值用小写：如 $Y$ 与 $y$。', en: 'Random variables are uppercase, realized values lowercase: $Y$ vs. $y$.' },
      { zh: '集合用花体：可行集 $\\mathcal A(e)$、参数空间 $\\Theta$、政策环境类 $\\mathcal E$。', en: 'Sets use calligraphic letters: feasible set $\\mathcal A(e)$, parameter space $\\Theta$, policy class $\\mathcal E$.' },
      { zh: '总体目标 $\\theta_0$；样本估计 $\\widehat\\theta_N$；数值估计 $\\widetilde\\theta_{N,a_N}$（$a_N$ 记录网格、容差与模拟设置）。', en: 'Population target $\\theta_0$; sample estimator $\\widehat\\theta_N$; computed estimator $\\widetilde\\theta_{N,a_N}$ ($a_N$ records grids, tolerances, simulation).' },
      { zh: '$e^0$ = 观测（基线）环境，$e^1$ = 反事实政策环境。', en: '$e^0$ = observed (baseline) environment; $e^1$ = counterfactual policy environment.' },
      { zh: '下标 $i,j,m,t$ 分别指个人、备选方案、市场与时间。', en: 'Indices $i$, $j$, $m$, $t$ denote individuals, alternatives, markets, time.' },
      { zh: '期望与概率写作 $\\E$ 与 $\\Prb$。', en: 'Expectations and probabilities are written $\\E$ and $\\Prb$.' },
      { zh: '研究者看不到的冲击用 $\\varepsilon$（或 $\\nu$ 表示异质性）。决策者选择时看得到它们。', en: 'Shocks unobserved by the researcher are $\\varepsilon$ (or $\\nu$ for heterogeneity). The decision maker sees them when choosing.' },
      { zh: '结构性对象是“相对政策类”的：在 $\\mathcal E$ 内不变才叫 primitive。', en: 'An object is structural only relative to a policy class: invariant over $\\mathcal E$.' },
      { zh: '证据标签是字面含义：Simulated data / Historical record / Observed processed teaching extract / Artificial example。', en: 'Evidence labels are literal: Simulated data / Historical record / Observed processed teaching extract / Artificial example.' },
      { zh: '代码、文件名与命令用等宽字体；技术缩写首次出现时给出全称。', en: 'Code, file names, and commands appear in monospace; acronyms expand at first use.' },
      { zh: '教学主线以个人/市场级记录为主；存在跨市场共享冲击的设计会明确说明抽样单位。', en: 'The course works mainly with individual/market-level records; designs with market-shared shocks state the sampling unit.' }
    ]
  }
};
window.SE_UI.sym = {
  def: { zh: '数学定义', en: 'Definition' },
  econ: { zh: '经济含义', en: 'Economic meaning' },
  role: { zh: '在本课中的作用', en: 'Role in this course' }
};
window.SE_UI.foot = {
  by: { zh: '由 **Jiacheng Zheng** 制作', en: 'Made by **Jiacheng Zheng**' },
  contact: { zh: '联系我', en: 'Contact me' }
};
window.SE_UI.shell.reset = { zh: '重置进度', en: 'Reset progress' };
window.SE_UI.shell.resetConfirm = { zh: '确定清空全部学习进度（阅读标记与测验记录）？', en: 'Clear all learning progress (read markers and quiz records)?' };
