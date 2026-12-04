(() => {
  'use strict';
  const words = {
    zh: {
      documentTitle:'结构估计 · 微观与宏观学习门户',
      description:'微观与宏观结构估计的统一学习门户：中英文交互课程、模型实验与逐步推导。',
      skip:'跳至课程选择',brand:'结构估计',homeLabel:'结构估计学习门户',navigation:'主导航',courses:'选择课程',routes:'学习起点',
      title:'结构估计',alternate:'Structural Estimation',
      intro:'从个体选择到宏观政策，用模型理解数据。选择一门课程，把经济问题、识别、模型求解和证据连起来。',
      coursesTitle:'选择你的经济问题',coursesNote:'两门课程共享学习方式，各自围绕一组经济问题展开。',
      microTitle:'微观结构估计',microSubtitle:'选择、市场与策略互动',
      microDescription:'从消费者、企业和市场的决策记录出发，学习需求估计、动态选择与博弈，解释行为机制并评估政策。',
      microTopic1:'需求与供给',microTopic2:'动态选择',microTopic3:'博弈与均衡',microOpen:'进入微观课程',
      macroTitle:'宏观结构估计',macroSubtitle:'经济波动、分配与政策',
      macroDescription:'从总量数据和政策问题出发，学习动态均衡、滤波与推断，再研究家庭异质性如何改变经济响应。',
      macroTopic1:'经济波动',macroTopic2:'货币与财政政策',macroTopic3:'异质性家庭',macroOpen:'进入宏观课程',
      map:'课程地图',pdf:'阅读英文教材 PDF',routesTitle:'从一个共同问题开始',routesNote:'也可以选择同一主题，对照微观与宏观的处理方式。',
      identification:'数据能识别什么？',identificationText:'判断哪些参数能由观测数据确定，哪些结论需要额外的假设。',identificationLinks:'识别课程',
      computation:'动态模型怎样求解？',computationText:'从跨期决策和均衡条件出发，追踪一个解如何得到、如何检验。',computationLinks:'模型求解课程',
      policy:'政策预测依靠什么？',policyText:'把政策改变放进模型，说明预测所依赖的行为机制和证据。',policyLinks:'政策分析课程',
      microRoute:'微观课程',macroRoute:'宏观课程',creditBefore:'由',creditAfter:'制作',contact:'联系我',
      dark:'切换为暗色模式',light:'切换为浅色模式',language:'Switch to English',changed:'已切换为中文。'
    },
    en: {
      documentTitle:'Structural Estimation · Microeconomics and Macroeconomics',
      description:'One starting point for the microeconomics and macroeconomics courses in structural estimation, with bilingual interactive lessons and model experiments.',
      skip:'Skip to the courses',brand:'Structural Estimation',homeLabel:'Structural Estimation learning portal',navigation:'Main navigation',courses:'Courses',routes:'Starting points',
      title:'Structural Estimation',alternate:'结构估计',
      intro:'Use models to understand data, from individual choices to aggregate policy. Choose a course and connect economic questions, identification, model solutions, and evidence.',
      coursesTitle:'Choose your economic question',coursesNote:'Two courses share a way of learning and investigate different economic questions.',
      microTitle:'Microeconomics',microSubtitle:'Choices, markets, and strategic interaction',
      microDescription:'Start from the decisions of consumers, firms, and markets. Study demand estimation, dynamic choices, and games to explain behavior and assess policy.',
      microTopic1:'Demand and supply',microTopic2:'Dynamic choices',microTopic3:'Games and equilibrium',microOpen:'Open the micro course',
      macroTitle:'Macroeconomics',macroSubtitle:'Fluctuations, distribution, and policy',
      macroDescription:'Start from aggregate data and policy questions. Study dynamic equilibrium, filtering, and inference, then examine how household heterogeneity changes economic responses.',
      macroTopic1:'Economic fluctuations',macroTopic2:'Monetary and fiscal policy',macroTopic3:'Household heterogeneity',macroOpen:'Open the macro course',
      map:'Course map',pdf:'Read the English textbook PDF',routesTitle:'Start from a shared question',routesNote:'Choose a topic and compare its treatment in microeconomics and macroeconomics.',
      identification:'What can the data identify?',identificationText:'Determine which parameters the observations pin down and which conclusions require additional assumptions.',identificationLinks:'Identification lessons',
      computation:'How is a dynamic model solved?',computationText:'Start from decisions over time and equilibrium conditions. Follow how a solution is computed and checked.',computationLinks:'Model solution lessons',
      policy:'What supports a policy prediction?',policyText:'Put a policy change into a model and explain the behavioral mechanisms and evidence supporting the prediction.',policyLinks:'Policy analysis lessons',
      microRoute:'Micro course',macroRoute:'Macro course',creditBefore:'Created by',creditAfter:'',contact:'Contact me',
      dark:'Switch to dark mode',light:'Switch to light mode',language:'切换为中文',changed:'Switched to English.'
    }
  };
  const state = window.PORTAL_PREFERENCES;
  const themeButton = document.getElementById('portal-theme');
  const languageButton = document.getElementById('portal-language');
  const icons = {
    dark:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/></svg>',
    light:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>'
  };
  function persist() {
    try {
      localStorage.setItem('structural-estimation-portal-language',state.lang);
      localStorage.setItem('structural-estimation-portal-theme',state.theme);
    } catch (_) {}
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang',state.lang);url.searchParams.set('theme',state.theme);
      history.replaceState(null,'',url.href);
    } catch (_) {}
  }
  function refresh() {
    const text = words[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-Hans' : 'en';
    document.documentElement.dataset.theme = state.theme;
    document.title = text.documentTitle;
    document.querySelector('meta[name="description"]').content = text.description;
    document.querySelectorAll('[data-i18n]').forEach(node => node.textContent = text[node.dataset.i18n]);
    document.querySelectorAll('[data-i18n-label]').forEach(node => node.setAttribute('aria-label',text[node.dataset.i18nLabel]));
    const alternate = document.getElementById('alternate-title');
    alternate.textContent = text.alternate;alternate.lang = state.lang === 'zh' ? 'en' : 'zh-Hans';
    themeButton.innerHTML = icons[state.theme];
    themeButton.setAttribute('aria-label',state.theme === 'dark' ? text.light : text.dark);
    themeButton.setAttribute('aria-pressed',String(state.theme === 'dark'));
    languageButton.setAttribute('aria-label',text.language);
    languageButton.lang = state.lang === 'zh' ? 'en' : 'zh-Hans';
    document.querySelectorAll('a[data-course]').forEach(link => {
      const url = new URL(window.STRUCTURAL_COURSES[link.dataset.course].course,document.baseURI);
      url.searchParams.set('lang',state.lang);url.searchParams.set('theme',state.theme);
      url.hash = '#/' + link.dataset.route;link.href = url.href;
    });
    document.querySelectorAll('a[data-book]').forEach(link => link.href = new URL(window.STRUCTURAL_COURSES[link.dataset.book].book,document.baseURI).href);
    persist();
  }
  themeButton.addEventListener('click',() => { state.theme = state.theme === 'dark' ? 'light' : 'dark';refresh(); });
  languageButton.addEventListener('click',() => { state.lang = state.lang === 'zh' ? 'en' : 'zh';refresh();document.getElementById('portal-status').textContent = words[state.lang].changed; });
  refresh();
  document.documentElement.dataset.portalReady = 'true';
})();
