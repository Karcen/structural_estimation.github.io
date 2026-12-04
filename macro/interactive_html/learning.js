/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Original active-learning pages; all model outputs arrive from Python. */
window.localizeLearningContent = (value, language) => {
  if(value && typeof value==='object' && 'en' in value && 'zh' in value) return value[language];
  if(Array.isArray(value)) return value.map(item=>window.localizeLearningContent(item,language));
  if(value && typeof value==='object') return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,window.localizeLearningContent(v,language)]));
  return value;
};
window.createLearningCourse = env => {
  'use strict';
  const {isZh, B, state, save, page, esc, rich, math, experimentMarkup,
    initializeExperiments, notesMarkup, pageTurns, bindNotes, updateProgress} = env;
  const language = isZh ? 'zh' : 'en';
  const t = (en, zh) => isZh ? zh : en;
  const choose = value => value && typeof value === 'object' && 'en' in value && 'zh' in value ? value[language] : value;
  const lessons = window.MACRO_LEARNING.lessons;
  const pad = n => String(n).padStart(2, '0');
  const $ = (s, root=page) => root.querySelector(s);
  const $$ = (s, root=page) => [...root.querySelectorAll(s)];
  state.lessons ||= {};
  state.comparisons ||= {};

  function localize(value) {
    const selected = choose(value);
    if (selected !== value) return selected;
    if (Array.isArray(value)) return value.map(localize);
    if (value && typeof value==='object') return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,localize(v)]));
    return value;
  }
  function unit(n) { return localize(lessons.find(l=>l.chapter===n)); }
  function work(n) { return state.lessons[n] ||= {prediction:null, steps:[], calculations:{}}; }
  function heading(n, name) { return `lesson-${pad(n)}-${name}`; }
  function section(n, name, title, body, classes='') {
    return `<section class="lesson-section ${classes}" aria-labelledby="${heading(n,name)}"><h2 id="${heading(n,name)}">${esc(title)}</h2>${body}</section>`;
  }
  function searchDocuments() {
    return lessons.map(lesson=>{
      const current=localize(lesson);
      const strings=[];
      function walk(value){if(typeof value==='string')strings.push(value);else if(value&&typeof value==='object')Object.values(value).forEach(walk);}
      walk(lesson);
      return {route:`ch/${pad(lesson.chapter)}`,number:lesson.chapter,title:current.title,search:strings.join(' '),kind:'lesson'};
    });
  }
  function resources(n) {
    const chapter=B.chapters[n-1],doc=B.documents[`ch/${pad(n)}`];
    return `<details class="lesson-resources"><summary>${t('Go deeper: textbook, Python and exercises','深入学习：教材、Python 与习题')}</summary><div><a href="#/reader/${pad(n)}">${t('Read the complete chapter','阅读完整教材章节')}</a><a href="#/exercises/${pad(n)}">${t('Work the textbook exercises','完成教材习题')}</a><a href="${esc(doc.pdf)}" target="_blank" rel="noopener">${t('Open the textbook PDF','打开教材 PDF')}</a><a href="${esc(chapter.notebook)}" download>${t('Download the Python notebook','下载 Python 笔记本')}</a></div></details>`;
  }
  function render(n) {
    const lesson=unit(n); if(!lesson) return null;
    const record=work(n);
    const prerequisites=lesson.prerequisites.length ? `<p class="lesson-prerequisites">${t('Useful preparation:','预备知识：')} ${lesson.prerequisites.map(k=>`<a href="#/ch/${pad(k)}">${t('Lesson','第')} ${k}${isZh?' 课':''}</a>`).join('、')}</p>` : '';
    const prediction=`<p>${rich(lesson.prediction.prompt)}</p><div class="prediction-options">${lesson.prediction.options.map((option,i)=>`<button class="prediction-option" type="button" data-prediction="${i}" aria-pressed="false"><span class="quiz-key">${String.fromCharCode(65+i)}</span><span>${rich(option.text)}</span></button>`).join('')}</div><div class="prediction-feedback" role="status" hidden></div><button class="text-button" type="button" data-prediction-reset>${t('Clear this prediction','重新判断')}</button>`;
    const instructions=`<ol class="experiment-tasks">${lesson.instructions.map(s=>`<li>${rich(s)}</li>`).join('')}</ol>`;
    const steps=`<p class="step-counter" aria-live="polite"></p><div class="derivation-pages">${lesson.steps.map((s,i)=>`<div class="derivation-step" data-step="${i}"${i?' hidden':''}><h3>${rich(s.title)}</h3><p>${rich(s.body)}</p>${s.equation?`<div class="math display">${esc(s.equation)}</div>`:''}</div>`).join('')}</div><div class="derivation-controls"><button type="button" data-step-previous>${t('Previous step','上一步')}</button><button type="button" data-step-next>${t('Next step','下一步')}</button><button type="button" data-step-all>${t('Show the full derivation','展开完整推导')}</button></div>`;
    const challenge=`<p>${rich(lesson.challenge.prompt)}</p><form class="calculation-form"><label for="lesson-answer-${n}">${t('Your result for the current setting','当前参数下，你的计算结果')}</label><div class="calculation-input"><input id="lesson-answer-${n}" name="answer" type="text" inputmode="decimal" autocomplete="off" aria-describedby="calculation-feedback-${n}" required><button type="submit">${t('Check my calculation','核对计算')}</button></div></form><details class="calculation-hint"><summary>${t('Show a hint','查看提示')}</summary><p>${rich(lesson.challenge.hint)}</p></details><div class="calculation-feedback" id="calculation-feedback-${n}" role="status"></div>`;
    page.innerHTML=`<div class="learning-page" data-lesson="${n}"><header class="lesson-header" id="ch:${pad(n)}"><p class="chapter-kicker">${t('Lesson','第')} ${n}${isZh?' 课':''} · ${esc(B.chapters[n-1].part)}</p><h1>${esc(lesson.title)}</h1><p class="lesson-question">${rich(lesson.question)}</p><p class="lesson-situation">${rich(lesson.why)}</p>${prerequisites}<div class="lesson-track" aria-label="${t('Lesson activities','学习活动')}"><a href="#/ch/${pad(n)}/s/${heading(n,'predict')}">${t('Predict','作出判断')}</a><a href="#/ch/${pad(n)}/s/${heading(n,'experiment')}">${t('Experiment','操作模型')}</a><a href="#/ch/${pad(n)}/s/${heading(n,'derive')}">${t('Derive','理解推导')}</a><a href="#/ch/${pad(n)}/s/${heading(n,'calculate')}">${t('Calculate','完成计算')}</a></div></header>
      ${section(n,'goal',t('What you will learn','学完这一课，你能做什么'),`<ul class="lesson-goals">${lesson.goals.map(g=>`<li>${rich(g)}</li>`).join('')}</ul>`)}
      ${section(n,'conditions',t('Set up the economic experiment','先明确实验条件'),`<p>${rich(lesson.setup)}</p>`)}
      ${section(n,'predict',t('Make a prediction','操作前，先作判断'),prediction,'prediction-section')}
      ${section(n,'experiment',t('Test the mechanism','改变参数，检验机制'),instructions+experimentMarkup(`lesson-${pad(n)}`)+`<p class="lesson-observation">${rich(lesson.observe)}</p>`)}
      ${section(n,'derive',t('Build the argument step by step','按步骤理解推导'),steps,'derivation-section')}
      ${section(n,'calculate',t('Use the current numbers','用当前参数完成计算'),challenge,'calculation-section')}
      ${section(n,'conclude',t('What the experiment establishes','实验支持什么结论'),`<p>${rich(lesson.takeaway)}</p><details class="transfer-question"><summary>${rich(lesson.transfer.prompt)}</summary><div><p>${rich(lesson.transfer.answer)}</p></div></details>`)}
      <section class="lesson-completion"><h2>${t('Your work in this lesson','这一课的完成情况')}</h2><ul class="activity-status"></ul><button class="button" type="button" data-lesson-complete>${t('Complete this lesson','完成本课')}</button><p class="completion-message" role="status"></p></section>
      ${resources(n)}${notesMarkup(n)}${pageTurns(n)}</div>`;
    initializeExperiments();
    bindPrediction(lesson,record);
    bindDerivation(lesson,record);
    bindCalculation(lesson,record);
    $('[data-lesson-complete]').addEventListener('click',()=>{
      if(!state.completed.includes(n)) state.completed.push(n);
      save();updateProgress();
      $('.completion-message').textContent=t('Lesson completed. Your results and notes remain available here.','本课已完成，操作记录和笔记已保存在当前浏览器中。');
    });
    math(page);bindNotes();updateStatus(lesson,record);updateProgress();
    return {title:lesson.title,headings:[['conditions',t('Experiment conditions','实验条件')],['predict',t('Prediction','操作前判断')],['experiment',t('Model experiment','模型实验')],['derive',t('Derivation','逐步推导')],['calculate',t('Calculation','计算练习')],['conclude',t('Conclusion and transfer','结论与迁移')]].map(([key,title])=>({id:heading(n,key),title}))};
  }
  function bindPrediction(lesson,record) {
    function choosePrediction(index,persist=true){
      const option=lesson.prediction.options[index];if(!option)return;
      $$('[data-prediction]').forEach((button,i)=>{
        button.classList.toggle('selected',i===index);button.classList.toggle('correct',i===index&&option.correct);button.classList.toggle('incorrect',i===index&&!option.correct);
        button.setAttribute('aria-pressed',String(i===index));
      });
      const feedback=$('.prediction-feedback');feedback.hidden=false;
      feedback.innerHTML=`<strong>${option.correct?t('The mechanism is correct','机制判断正确'):t('Reconsider this mechanism','根据机制重新判断')}</strong><p>${rich(option.feedback)}</p>`;
      record.prediction=index;if(persist)save();math(feedback);updateStatus(lesson,record);
    }
    $$('[data-prediction]').forEach(button=>button.addEventListener('click',()=>choosePrediction(Number(button.dataset.prediction))));
    $('[data-prediction-reset]').addEventListener('click',()=>{record.prediction=null;save();$$('[data-prediction]').forEach(b=>{b.classList.remove('selected','correct','incorrect');b.setAttribute('aria-pressed','false');});$('.prediction-feedback').hidden=true;updateStatus(lesson,record);});
    if(record.prediction!=null)choosePrediction(record.prediction,false);
  }
  function bindDerivation(lesson,record) {
    let index=Math.max(0,Math.min(lesson.steps.length-1,record.stepIndex||0)),all=!!record.allSteps;
    function update(){
      const visited=all?lesson.steps.map((_,i)=>i):[index];record.steps=[...new Set([...record.steps,...visited])];
      record.stepIndex=index;record.allSteps=all;
      $$('.derivation-step').forEach((node,i)=>node.hidden=!all&&i!==index);
      $('.step-counter').textContent=all?t('Complete derivation', '完整推导'):t(`Step ${index+1} of ${lesson.steps.length}`,`第 ${index+1} 步，共 ${lesson.steps.length} 步`);
      $('[data-step-previous]').disabled=all||index===0;
      $('[data-step-next]').disabled=all||index===lesson.steps.length-1;
      $('[data-step-all]').textContent=all?t('Return to one step at a time','返回逐步阅读'):t('Show the full derivation','展开完整推导');
      save();updateStatus(lesson,record);
    }
    $('[data-step-next]').addEventListener('click',()=>{index=Math.min(lesson.steps.length-1,index+1);update();});
    $('[data-step-previous]').addEventListener('click',()=>{index=Math.max(0,index-1);update();});
    $('[data-step-all]').addEventListener('click',()=>{all=!all;update();});update();
  }
  function currentCalculation(lesson,record){
    const host=$('.experiment');const indices=host?._indices?.().join(':')||'';
    return {host,indices,sample:host?._sample?.(),answer:record.calculations[indices]};
  }
  function bindCalculation(lesson,record) {
    const input=$('.calculation-form input'),feedback=$('.calculation-feedback');
    function restore(){
      const current=currentCalculation(lesson,record);input.value=current.answer?.input||'';
      feedback.classList.toggle('correct',!!current.answer?.correct);
      feedback.textContent=current.answer?.correct?t('Your calculation agrees with the model at this setting.','你的计算与当前设置下的模型结果一致。'):t('Compute the quantity using the selected parameters. Decimal answers within 0.5% are accepted.','请根据所选参数计算。小数答案允许 0.5% 的舍入误差。');
      updateStatus(lesson,record);
    }
    $('.experiment').addEventListener('experiment-change',restore);
    input.addEventListener('input',()=>{const current=currentCalculation(lesson,record);record.calculations[current.indices]={input:input.value,correct:false};save();feedback.textContent='';feedback.classList.remove('correct');updateStatus(lesson,record);});
    $('.calculation-form').addEventListener('submit',event=>{
      event.preventDefault();const current=currentCalculation(lesson,record);
      const metric=current.sample.metrics.find(m=>m.key===lesson.challenge.metric);
      const value=Number(input.value.trim().replaceAll('−','-').replaceAll(',','').replace(/%$/,''));
      const tolerance=Math.max(1e-6,Math.abs(metric.number)*.005);
      const correct=Number.isFinite(value)&&Math.abs(value-metric.number)<=tolerance;
      record.calculations[current.indices]={input:input.value,correct};save();
      feedback.classList.toggle('correct',correct);
      feedback.innerHTML=correct?t(`Correct. ${rich(metric.name)} = ${esc(metric.value)} ${rich(metric.unit)}.`,`计算正确。${rich(metric.name)} = ${esc(metric.value)} ${rich(metric.unit)}。`):t(`Check the units and the hint, then try again. The selected setting is ${current.host._parameterHtml()}.`,`请核对单位并参考提示，再算一次。当前设置为：${current.host._parameterHtml()}。`);
      math(feedback);
      updateStatus(lesson,record);
    });restore();
  }
  function updateStatus(lesson,record){
    const status=$('.activity-status');if(!status)return;
    const prediction=record.prediction!=null&&lesson.prediction.options[record.prediction]?.correct;
    const derivation=record.steps.length>=lesson.steps.length;
    const calculation=!!currentCalculation(lesson,record).answer?.correct;
    const checks=[[prediction,t('Explain the mechanism','解释经济机制')],[derivation,t('Read the derivation','完成推导阅读')],[calculation,t('Check a numerical result','核对当前参数下的计算')]];
    status.innerHTML=checks.map(([done,label])=>`<li class="${done?'done':''}"><span aria-label="${done?t('complete','已完成'):t('pending','待完成')}">${done?'✓':'○'}</span>${esc(label)}</li>`).join('');
    const button=$('[data-lesson-complete]');if(button)button.disabled=!checks.every(([done])=>done);
  }
  function home(){
    const count=lessons.length;
    const featured=[3,11,18,24].map(unit);
    page.innerHTML=`<section class="learning-welcome hero"><p class="kicker">${t("A learning companion for the book","教材配套交互课程")}</p><h1>${t("Structural Estimation in Macroeconomics","宏观经济学中的结构估计")}<span class="zh-h1" lang="${isZh?'en':'zh-Hans'}" translate="no">${t("宏观经济学中的结构估计","Structural Estimation in Macroeconomics")}</span></h1><p class="lead lede">${t('Ask an economic question, predict a response, and test it in a solved model. Each lesson connects the experiment to a derivation and a calculation you can check.','从一个经济问题出发，先判断结果，再操作模型检验判断。每一课都把实验、推导和计算连在一起，让你知道一个结论从哪里来。')}</p><div class="action-row h-cta"><a class="button btn" href="#/ch/${pad(state.last||1)}">${state.last>1?t(`Continue lesson ${state.last}`,`继续第 ${state.last} 课`):t('Start the first lesson','开始第一课')}</a><a class="button secondary btn ghost" href="#/map">${t('Explore all lessons','查看全部课程')}</a></div><div class="hero-stats">${[
        [count,t('lessons','课')],
        [new Set(B.chapters.map(c=>c.part)).size,t('parts','个部分')],
        [window.MACRO_LEARNING.labs.length,t('model experiments','项模型实验')],
        [Object.values(B.documents).filter(d=>d.kind==='chapter').reduce((sum,d)=>sum+(d.body.match(/class="exercise"/g)||[]).length,0),t('worked exercises','道配套习题')]
      ].map(([value,label])=>`<div class="hstat"><b>${value}</b><span>${label}</span></div>`).join('')}</div><p class="hero-note"><i class="dot"></i><span>${t('Predict, experiment, derive, and check your calculation in either language.','作出判断、操作模型、逐步推导，再核对计算；全程支持中英文。')}</span></p></section>
      <section class="home-sec"><h2>${t('Your progress','学习进度')}</h2><p class="sec-note">${Math.round(state.completed.length/count*100)}% · ${state.completed.length} / ${count}</p><div class="progress-card"><div class="progress-ring"><svg viewBox="0 0 84 84" width="84" height="84" aria-hidden="true"><circle class="ring-bg" cx="42" cy="42" r="34"/><circle class="ring-fg" cx="42" cy="42" r="34" stroke-dasharray="${2*Math.PI*34}" stroke-dashoffset="${2*Math.PI*34*(1-state.completed.length/count)}"/></svg><span class="ring-txt">${Math.round(state.completed.length/count*100)}%</span></div><div class="progress-copy"><strong>${t('Your study progress','学习进度')}</strong><div class="pb"><i style="width:${state.completed.length/count*100}%"></i></div><p><a href="#/study">${t('Open your notes and completed activities','查看笔记与已完成的学习活动')}</a></p></div></div></section><section class="first-experiment home-sec"><h2>${t('Start with an identification problem','从一个识别问题开始')}</h2><p>${t('Raise the demand loading while leaving the causal effect fixed. Compare the observational regression with the intervention response.','固定财政干预效应，提高需求因素的载荷，比较观测回归斜率与外生干预效应。')}</p>${experimentMarkup('lesson-01',true)}<a href="#/ch/01">${t('Explain this experiment in lesson 1','到第一课解释这项实验')}</a></section><section class="home-section home-sec"><h2>${t('Choose a question to work on','选择一个想弄清楚的问题')}</h2><div class="question-list">${featured.map(l=>`<a href="#/ch/${pad(l.chapter)}"><span>${t('Lesson','第')} ${l.chapter}${isZh?' 课':''}</span><h3>${rich(l.question)}</h3></a>`).join('')}</div></section><section class="home-section home-sec course-promise"><h2>${t('A learning path with feedback','沿着问题学习，及时核对理解')}</h2><p>${t('Your prediction receives an economic explanation. Controls change the computed model results. Derivations unfold one step at a time, and calculation checks use the parameters you selected. Notes and completed activities stay with you when you change language.','判断题反馈会解释经济机制；参数控件会改变模型计算结果；推导可以逐步展开；计算练习会按你当前选择的参数核对答案。切换语言后，操作记录、完成状态和笔记继续保留。')}</p><a href="#/resources">${t('Open the supporting textbook and code','查看配套教材与代码')}</a></section>`;
    initializeExperiments();math(page);
  }
  function map(parts){
    page.innerHTML=`<header class="lesson-header"><h1>${t('Choose the next economic question.','接下来，解决哪个经济问题？')}</h1><p class="lesson-situation">${t('Follow the chapters in order or use the preparation links inside each lesson. Every row opens a prediction, a model experiment and a calculation with feedback.','可以按章节顺序学习，也可以根据每课的预备知识链接选择起点。每一课都包含判断、模型操作和带反馈的计算。')}</p></header><div class="learning-map">${parts.map((part,i)=>`<section><h2>${t('Part','第')} ${i+1}${isZh?' 篇':''} · ${esc(part)}</h2><ol>${B.chapters.filter(c=>c.part===part).map(c=>{const l=unit(c.number);return `<li><a href="#/ch/${pad(c.number)}"><span class="map-number">${pad(c.number)}</span><div><h3>${rich(l.title)}</h3><p>${rich(l.question)}</p></div><span class="map-state">${state.completed.includes(c.number)?t('Completed','已完成'):t('Open lesson','进入课程')}</span></a></li>`;}).join('')}</ol></section>`).join('')}</div>`;
    math(page);
  }
  return {render,home,map,localize,unit,searchDocuments};
};
