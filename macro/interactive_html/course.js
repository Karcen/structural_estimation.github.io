/* Offline learning interactions; economic experiments are computed in Python. */
(() => {
  'use strict';
  const locale = window.MACRO_LOCALE;
  const isZh = locale?.lang === 'zh';
  const B = isZh ? window.MACRO_BOOK_ZH : window.MACRO_BOOK;
  const alternate = isZh ? window.MACRO_BOOK : window.MACRO_BOOK_ZH;
  const learningData = window.localizeLearningContent(window.MACRO_LEARNING,isZh?'zh':'en');
  const labs = [...(locale?.localizeExperiments(window.MACRO_EXPERIMENTS)?.labs || []),...learningData.labs];
  const legacyLabs = labs.filter(l=>!l.id.startsWith('lesson-'));
  document.documentElement.lang = isZh ? 'zh-Hans' : 'en';
  if(isZh)document.querySelector('meta[name="description"]').content='28 课中英文宏观经济学结构估计课程：操作模型、逐步推导，并通过计算反馈检验理解。';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  const page = $('#page');
  $('.skip-link').addEventListener('click',event=>{event.preventDefault();$('#reading-stage').focus({preventScroll:true});$('#reading-stage').scrollIntoView({block:'start'});});
  const key = 'structural-macro-course-v2';
  let state = {completed:[], notes:{}, quizzes:{}, exercises:{}, labChoices:{}, lessons:{},comparisons:{},last:1};
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved) state = {...state, ...saved};
    else {
      const old = JSON.parse(localStorage.getItem('structural-macro-study-v1') || 'null');
      if (old?.completed) state.completed = old.completed;
    }
  } catch (_) {}
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); return true; }
    catch (_) { $('#course-status').textContent = 'Export your study notes to keep a copy; browser storage is full.'; return false; }
  };
  const say = text => { $('#course-status').textContent = locale?.text(text) || text; };
  const rich = text => esc(text).replace(/\$([^$]+)\$/g, (_, tex) => `<span class="math inline">${tex}</span>`);
  const plain = text => String(text ?? '').replace(/\$([^$]+)\$/g, '$1');
  const macros = {'\\E':'\\mathbb{E}','\\Prb':'\\mathbb{P}','\\R':'\\mathbb{R}',
    '\\X':'\\mathcal{X}','\\D':'\\mathcal{D}','\\ThetaSpace':'\\Theta',
    '\\norm':'\\left\\lVert #1\\right\\rVert','\\argmax':'\\operatorname*{arg\\,max}',
    '\\argmin':'\\operatorname*{arg\\,min}','\\plim':'\\operatorname*{plim}',
    '\\ind':'\\mathbf{1}','\\Var':'\\operatorname{Var}','\\Cov':'\\operatorname{Cov}'};
  function math(root) {
    $$('.math:not([data-rendered])', root).forEach(node => {
      const tex = node.textContent.trim().replace(/^\\\[([\s\S]*)\\\]$/, '$1').replace(/^\\\(([\s\S]*)\\\)$/, '$1');
      try {
        katex.render(tex, node, {displayMode:node.classList.contains('display'),throwOnError:true,strict:'ignore',macros,trust:false});
        node.dataset.rendered = 'true';
      } catch (e) {
        node.classList.add('math-failed'); node.dataset.mathError = e.message;
        document.documentElement.dataset.mathErrors = String(Number(document.documentElement.dataset.mathErrors || 0) + 1);
      }
    });
  }
  if (!B) { page.innerHTML = '<p>Open the complete manuscript reader to study the chapters.</p>'; return; }
  const chapterLab = {1:'news',2:'filter',3:'growth',4:'households',5:'persistence',6:'rbc',7:'households',8:'news',9:'identification',10:'identification',11:'filter',12:'identification',13:'filter',14:'filter',15:'rbc',16:'monetary',17:'growth',18:'news',19:'growth',20:'persistence',21:'households',22:'households',23:'rbc',24:'news',25:'identification',26:'identification',27:'monetary',28:'filter'};
  B.chapters.forEach(chapter=>{const lesson=learningData.lessons.find(l=>l.chapter===chapter.number);if(lesson)chapter.title=lesson.title;});
  const parts = [...new Set(B.chapters.map(c => c.part))];
  const learning=window.createLearningCourse({isZh,B,state,save,page,esc,rich,math,experimentMarkup,initializeExperiments,notesMarkup,pageTurns,bindNotes,updateProgress});
  let outlineObserver, activeDoc, routeAnchor;

  function updateProgress() {
    state.completed = [...new Set(state.completed.filter(n => Number.isInteger(n) && n >= 1 && n <= 28))];
    $('#progress-count').textContent = `${state.completed.length} / 28`;
    $('#course-progress').value = state.completed.length;
    $$('.chapter-dot').forEach(dot => dot.classList.toggle('done', state.completed.includes(Number(dot.dataset.number))));
    $$('[data-mark-chapter]').forEach(button => {
      const done = state.completed.includes(Number(button.dataset.markChapter));
      button.textContent = done ? 'Studied ✓' : 'Mark as studied';
      button.setAttribute('aria-pressed', String(done));
    });
  }
  function sidebar() {
    $('#chapter-tree').innerHTML = parts.map((part, i) => `<details class="nav-part part-group" open><summary class="part-label"><span class="pn" aria-hidden="true">P ${i+1}</span><span class="pt">${isZh?`第 ${i+1} 篇`:`Part ${['I','II','III','IV','V','VI'][i]}`} · ${esc(part)}</span><span class="chev" aria-hidden="true">›</span></summary><ol class="ch-list">${B.chapters.filter(c => c.part === part).map(c => `<li data-chapter-item="${c.number}" data-search="${esc([c.title,...c.sections,alternate?.chapters[c.number-1]?.title,...(alternate?.chapters[c.number-1]?.sections||[])].join(' ').toLowerCase())}"><a class="chapter-link" href="#/ch/${pad(c.number)}"><span class="chapter-number num">${pad(c.number)}</span><span class="title">${esc(c.title)}</span><span class="chapter-dot dot" data-number="${c.number}" aria-hidden="true"></span></a></li>`).join('')}</ol></details>`).join('');
    updateProgress();
  }
  sidebar();
  $('#chapter-filter').addEventListener('input', e => {
    const query = e.target.value.toLowerCase().trim();
    $$('[data-chapter-item]').forEach(item => item.hidden = query && !item.dataset.search.includes(query));
    $$('.nav-part').forEach(part => { part.hidden = $$('li', part).every(item => item.hidden); if (query) part.open = true; });
  });

  function menu(open) {
    document.body.classList.toggle('nav-open', open);
    $('#menu-button').setAttribute('aria-expanded', String(innerWidth > 1020 ? !document.body.classList.contains('nav-collapsed') : open));
    $('#sidebar-backdrop').hidden = !open;
    $('#sidebar').inert = innerWidth <= 1020 && !open;
    if (open) $('#chapter-filter').focus();
  }
  $('#menu-button').addEventListener('click', () => {
    if(innerWidth>1020){document.body.classList.toggle('nav-collapsed');menu(false);setTimeout(()=>$$('.experiment').forEach(host=>host._draw?.()),0);}
    else menu(!document.body.classList.contains('nav-open'));
  });
  $('#menu-close').addEventListener('click', () => { menu(false); $('#menu-button').focus(); });
  $('#sidebar-backdrop').addEventListener('click', () => menu(false));
  $('#sidebar').addEventListener('click', e => { if (e.target.closest('a') && innerWidth <= 1020) menu(false); });
  menu(false);
  function themeIcon(dark) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>'}</svg>`;
  }
  $('#theme-button').addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('#theme-button').innerHTML = themeIcon(dark);
    $('#theme-button').setAttribute('aria-label', locale?.text(dark ? 'Switch to light theme' : 'Switch to dark theme') || (dark ? 'Switch to light theme' : 'Switch to dark theme'));
    try { localStorage.setItem('macro-course-theme', dark ? 'dark' : 'light'); } catch (_) {}
  });
  if (document.documentElement.dataset.theme === 'dark') { $('#theme-button').innerHTML = themeIcon(true); $('#theme-button').setAttribute('aria-label',locale?.text('Switch to light theme') || 'Switch to light theme'); }
  $('#top-button').addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));

  function experimentMarkup(id, compact = false) {
    const lab = labs.find(l => l.id === id);
    return lab ? `<section class="experiment pg${compact ? ' compact' : ''}" data-experiment="${id}">
      <header class="pg-head"><span class="pg-ic" aria-hidden="true"><svg viewBox="0 0 16 16" width="15" height="15"><path d="M2 12h3M7 12h7M2 8h5M9 8h5M2 4h9M13 4h1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg></span><span class="pg-t">${rich(lab.title)}</span><span class="pg-live"><i></i>${isZh?'交互实验':'Live'}</span></header>
      <div class="pg-body"><h2 class="experiment-question">${rich(lab.question)}</h2><p class="conditions">${rich(lab.conditions)}</p><div class="lab-equation"><span class="math display">${esc(lab.equation)}</span></div><div class="experiment-controls"></div><div class="plot-wrap"><div class="plot-axis-y">${rich(lab.ylabel)}</div><svg class="model-plot" role="img" tabindex="0" aria-label="${esc(plain(lab.title))}; ${isZh?'使用左右方向键查看数值':'use left and right arrows to inspect values'}" aria-describedby="plot-values-${id}"></svg><div class="plot-axis-x">${rich(lab.xlabel)}</div><div class="plot-tooltip" id="plot-values-${id}" role="status" aria-live="polite" aria-atomic="true" hidden></div></div><div class="plot-legend"></div><dl class="lab-metrics"></dl><div class="lab-comparison" hidden></div><p class="lab-conclusion"></p><div class="lab-footer"><button type="button" data-lab-pin>${isZh?'固定这组设置以便比较':'Pin this setting for comparison'}</button><button type="button" data-lab-unpin hidden>${isZh?'清除比较':'Clear comparison'}</button><button type="button" data-lab-reset>Reset parameters</button><button type="button" data-lab-download>Download data</button><a href="#/ch/${pad(lab.chapter)}/s/lesson-${pad(lab.chapter)}-derive">${isZh?'理解推导':'Study the derivation'}</a></div></div></section>` : '';
  }
  function initializeExperiments() {
    $$('.experiment').forEach(host => {
      const lab = labs.find(l => l.id === host.dataset.experiment);
      let indices = (state.labChoices[lab.id] || lab.default).slice();
      if (!lab.cases[indices.join(':')]) indices = lab.default.slice();
      const controls = $('.experiment-controls', host);
      controls.innerHTML = lab.controls.map((control, i) => `<div class="slider-control"><label for="${lab.id}-control-${i}">${rich(control.label)}<output id="${lab.id}-value-${i}"></output></label><input type="range" id="${lab.id}-control-${i}" min="0" max="${control.options.length-1}" step="1" value="${indices[i]}" data-control-index="${i}" aria-describedby="${lab.id}-value-${i}"></div>`).join('');
      let visible, pointerIndex = null;
      let pinnedIndices=state.comparisons[lab.id]?.slice();
      if(pinnedIndices&&!lab.cases[pinnedIndices.join(':')])pinnedIndices=null;
      const color = i => ['var(--plot-accent)','var(--plot-accent2)','var(--plot-accent3)','var(--plot-accent4)'][i % 4];
      const number = value => Math.abs(value) > 0 && Math.abs(value) < .001 ? value.toExponential(2) : new Intl.NumberFormat('en',{maximumFractionDigits:4}).format(value);
      function current() { return lab.cases[indices.join(':')]; }
      function draw() {
        const sample = current();
        const svg = $('.model-plot', host), wrap = $('.plot-wrap', host);
        const w = Math.max(260, wrap.clientWidth), h = Math.max(220, Math.min(310, w*.48));
        const left = 49, right = w-15, bottom = h-26, top = 12;
        const pinned=pinnedIndices?lab.cases[pinnedIndices.join(':')]:null;
        const minX = Math.min(sample.x[0],pinned?.x[0]??sample.x[0]), maxX = Math.max(sample.x.at(-1),pinned?.x.at(-1)??sample.x.at(-1));
        const extent = [Math.min(sample.extent[0],pinned?.extent[0]??sample.extent[0]),Math.max(sample.extent[1],pinned?.extent[1]??sample.extent[1])], span = extent[1]-extent[0] || 1;
        const rawStep=span/4,power=10**Math.floor(Math.log10(rawStep));
        const step=[1,2,2.5,5,10].find(value=>value*power>=rawStep)*power;
        const minY=Math.floor(Math.min(0,extent[0])/step)*step;
        const maxY=Math.max(minY+step,Math.ceil(extent[1]/step)*step);
        const X = x => left+(x-minX)/(maxX-minX || 1)*(right-left);
        const Y = y => bottom-(y-minY)/(maxY-minY)*(bottom-top);
        const path = values => values.map((v,i) => `${i ? 'L' : 'M'}${X(sample.x[i]).toFixed(2)},${Y(v).toFixed(2)}`).join(' ');
        let markup = `<defs><clipPath id="clip-${lab.id}"><rect x="${left-1}" y="${top-1}" width="${right-left+2}" height="${bottom-top+2}"/></clipPath></defs>`;
        for(let y=minY;y<=maxY+step*.01;y+=step){const py=Y(y);markup+=`<line class="plot-grid" x1="${left}" x2="${right}" y1="${py}" y2="${py}"/><text class="plot-axis-text" x="${left-7}" y="${py+4}" text-anchor="end">${esc(number(Math.abs(y)<step*1e-8?0:y))}</text>`;}
        const dated=sample.x.every(Number.isInteger);
        const ticks=[...new Set(Array.from({length:5},(_,i)=>{const value=minX+(maxX-minX)*i/4;return dated?Math.round(value):value;}))];
        for (const x of ticks) {
          markup += `<text class="plot-axis-text" x="${X(x)}" y="${bottom+18}" text-anchor="middle">${esc(number(x))}</text>`;
        }
        markup += `<g clip-path="url(#clip-${lab.id})">`;
        if (sample.band) {
          const upper=path(sample.band.upper), lower=sample.band.lower.map((v,i)=>[X(sample.x[i]),Y(v)]).reverse().map(p=>`L${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ');
          markup += `<path d="${upper} ${lower} Z" fill="var(--accent)" opacity=".12"/>`;
        }
        sample.series.forEach((line,i) => { if (visible[i]) markup += `<path class="plot-line" d="${path(line.y)}" stroke="${color(i)}"${line.dashed ? ' stroke-dasharray="6 5"' : ''}/>`; });
        if(pinned)markup+=`<path class="plot-line pinned-line" d="${pinned.series[lab.comparison_series||0].y.map((v,i)=>`${i?'L':'M'}${X(pinned.x[i]).toFixed(2)},${Y(v).toFixed(2)}`).join(' ')}" stroke="#8b6c8f" stroke-dasharray="3 5"/>`;
        if (sample.event != null && sample.event >= minX && sample.event <= maxX) markup += `<line class="plot-crosshair" x1="${X(sample.event)}" x2="${X(sample.event)}" y1="${top}" y2="${bottom}"/>`;
        markup += '</g>';
        if (pointerIndex != null) markup += `<line class="plot-crosshair" x1="${X(sample.x[pointerIndex])}" x2="${X(sample.x[pointerIndex])}" y1="${top}" y2="${bottom}"/>`;
        svg.setAttribute('viewBox',`0 0 ${w} ${h}`); svg.innerHTML=markup;
        const tooltip=$('.plot-tooltip',host);
        tooltip.hidden=pointerIndex==null;
        if (pointerIndex!=null){ tooltip.innerHTML=`<strong>${rich(lab.xlabel)} ${esc(number(sample.x[pointerIndex]))}</strong>`+sample.series.map((line,i)=>visible[i]?`<div>${rich(line.name)}: ${esc(number(line.y[pointerIndex]))} ${rich(line.unit)}</div>`:'').join(''); math(tooltip); }
        svg.onpointermove=e=>{
          const rect=svg.getBoundingClientRect(), target=minX+((e.clientX-rect.left)/rect.width*w-left)/(right-left)*(maxX-minX);
          const index=sample.x.reduce((best,x,i)=>Math.abs(x-target)<Math.abs(sample.x[best]-target)?i:best,0);
          if(index!==pointerIndex){pointerIndex=index;draw();}
        };
        svg.onpointerleave=()=>{pointerIndex=null;draw();};
        svg.onkeydown=e=>{
          if(!['ArrowLeft','ArrowRight','Escape'].includes(e.key))return;
          e.preventDefault();
          if(e.key==='Escape')pointerIndex=null;
          else pointerIndex=pointerIndex==null?0:Math.max(0,Math.min(sample.x.length-1,pointerIndex+(e.key==='ArrowRight'?1:-1)));
          draw();
        };
      }
      function update(resetVisible=false) {
        const sample=current();
        if(!visible || resetVisible)visible=sample.series.map(line=>line.visible!==false);
        lab.controls.forEach((control,i)=>{$(`#${lab.id}-value-${i}`,host).textContent=control.options[indices[i]].label;$(`#${lab.id}-control-${i}`,host).setAttribute('aria-valuetext',control.options[indices[i]].label);});
        $('.plot-legend',host).innerHTML=sample.series.map((line,i)=>`<label><input type="checkbox" data-series="${i}"${visible[i]?' checked':''}><span class="series-swatch" style="border-color:${color(i)}${line.dashed?';border-top-style:dashed':''}"></span>${rich(line.name)}</label>`).join('');
        $$('[data-series]',host).forEach(box=>box.addEventListener('change',()=>{visible[Number(box.dataset.series)]=box.checked;draw();}));
        $('.lab-metrics',host).innerHTML=sample.metrics.map(m=>`<div><dt>${rich(m.name)}</dt><dd>${esc(m.value)} <small>${rich(m.unit)}</small></dd></div>`).join('');
        const pinned=pinnedIndices?lab.cases[pinnedIndices.join(':')]:null,compare=$('.lab-comparison',host);
        compare.hidden=!pinned;$('[data-lab-unpin]',host).hidden=!pinned;
        if(pinned){compare.innerHTML=`<p>${isZh?'固定的设置':'Pinned setting'}: ${lab.controls.map((c,i)=>`${rich(c.label)} = ${esc(c.options[pinnedIndices[i]].label)}`).join('; ')}</p><p class="comparison-legend"><span></span>${isZh?'紫色虚线表示固定设置下的':'Purple dotted line at the pinned setting:'} ${rich(pinned.series[lab.comparison_series||0].name)}</p><div class="comparison-scroll"><table><thead><tr><th>${isZh?'指标':'Measure'}</th><th>${isZh?'固定设置':'Pinned'}</th><th>${isZh?'当前设置':'Current'}</th></tr></thead><tbody>${sample.metrics.map((m,i)=>`<tr><th>${rich(m.name)}</th><td>${esc(pinned.metrics[i].value)} ${rich(m.unit)}</td><td>${esc(m.value)} ${rich(m.unit)}</td></tr>`).join('')}</tbody></table></div>`;}
        $('.lab-conclusion',host).innerHTML=rich(sample.conclusion||'');
        math(host);
        pointerIndex=null;draw();
        host.dispatchEvent(new CustomEvent('experiment-change',{bubbles:true,detail:{id:lab.id,indices:indices.slice()}}));
      }
      $$('input[type=range]',controls).forEach(input=>input.addEventListener('input',()=>{
        indices[Number(input.dataset.controlIndex)]=Number(input.value);
        state.labChoices[lab.id]=indices.slice();save();update();
      }));
      $('[data-lab-reset]',host).addEventListener('click',()=>{
        indices=lab.default.slice();state.labChoices[lab.id]=indices.slice();
        $$('input[type=range]',controls).forEach((input,i)=>input.value=indices[i]);save();update(true);
      });
      $('[data-lab-pin]',host).addEventListener('click',()=>{pinnedIndices=indices.slice();state.comparisons[lab.id]=pinnedIndices.slice();save();update();});
      $('[data-lab-unpin]',host).addEventListener('click',()=>{pinnedIndices=null;delete state.comparisons[lab.id];save();update();});
      $('[data-lab-download]',host).addEventListener('click',()=>{
        const sample=current(), names=[plain(lab.xlabel),...sample.series.map(s=>`${plain(s.name)}${s.unit?' ('+plain(s.unit)+')':''}`)];
        if(sample.band)names.push('Interval lower','Interval upper');
        const rows=[names.map(v=>`"${v.replaceAll('"','""')}"`).join(',')];
        sample.x.forEach((x,i)=>{const row=[x,...sample.series.map(s=>s.y[i])];if(sample.band)row.push(sample.band.lower[i],sample.band.upper[i]);rows.push(row.join(','));});
        download(rows.join('\n'),`${lab.id}-${indices.join('-')}.csv`,'text/csv');
      });
      host._draw=draw;host._sample=current;host._indices=()=>indices.slice();
      host._parameterText=()=>lab.controls.map((c,i)=>`${c.label} = ${c.options[indices[i]].label}`).join('; ');
      host._parameterHtml=()=>lab.controls.map((c,i)=>`${rich(c.label)} = ${esc(c.options[indices[i]].label)}`).join('; ');
      update();
    });
  }

  function download(content,name,type='application/json') {
    const url=URL.createObjectURL(new Blob([content],{type}));
    const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function chapterActions(n) {
    const chapter=B.chapters[n-1],doc=B.documents[`ch/${pad(n)}`];
    return `<div class="chapter-actions"><button class="text-button" type="button" data-mark-chapter="${n}" aria-pressed="false">Mark as studied</button><a href="${esc(doc.pdf)}" target="_blank" rel="noopener">PDF${chapter.printedPage?' p. '+esc(chapter.printedPage):''}</a><a href="${esc(chapter.notebook)}" download>Python notebook</a><a href="#/ch/${pad(n)}/s/notes-${pad(n)}">Study notes</a><button class="text-button" type="button" data-symbol-guide>Symbols</button></div>`;
  }
  function notesMarkup(n) {
    return `<section class="notes-panel" id="notes-${pad(n)}"><label for="chapter-notes">Your notes for chapter ${n}</label><textarea id="chapter-notes" data-notes="${n}" placeholder="Write a derivation, a question, or a connection to another model.">${esc(state.notes[n]||'')}</textarea><p class="notes-status" aria-live="polite">Saved in this browser.</p></section>`;
  }
  function quizMarkup(n) {
    const q=B.quizzes.find(q=>q.chapter===n);
    if(!q)return '';
    return `<section class="quiz" id="quiz-${pad(n)}" data-quiz="${n}"><h2>Check your reasoning</h2><p class="quiz-question">${rich(q.question)}</p><div class="quiz-options">${q.options.map((option,i)=>`<button class="quiz-option" type="button" data-option="${i}"><span class="quiz-key">${String.fromCharCode(65+i)}</span><span>${rich(option.text)}</span></button>`).join('')}</div><div class="quiz-feedback" hidden aria-live="polite"></div><div class="quiz-footer"><a href="#/ch/${pad(n)}/s/${encodeURIComponent(q.source_label||'ch:'+pad(n))}">Return to the argument</a><button class="text-button" type="button" data-quiz-reset>Try again</button></div></section>`;
  }
  function setupQuizzes() {
    $$('[data-quiz]').forEach(host=>{
      const n=Number(host.dataset.quiz),q=B.quizzes.find(q=>q.chapter===n);
      function select(index,persist=true) {
        const option=q.options[index];if(!option)return;
        $$('.quiz-option',host).forEach((button,i)=>{button.disabled=true;button.classList.toggle('correct',q.options[i].correct);button.classList.toggle('incorrect',i===index&&!option.correct);});
        const feedback=$('.quiz-feedback',host);feedback.hidden=false;
        feedback.innerHTML=`<strong>${option.correct?'Correct':'Review the reasoning'}</strong>${rich(option.feedback)}`;math(feedback);
        if(persist){state.quizzes[n]={choice:index,correct:option.correct};save();}
      }
      $$('[data-option]',host).forEach(button=>button.addEventListener('click',()=>select(Number(button.dataset.option))));
      $('[data-quiz-reset]',host).addEventListener('click',()=>{
        delete state.quizzes[n];save();$$('.quiz-option',host).forEach(button=>{button.disabled=false;button.classList.remove('correct','incorrect');});$('.quiz-feedback',host).hidden=true;
      });
      if(state.quizzes[n])select(state.quizzes[n].choice,false);
    });
  }
  function setupProofs(root) {
    $$('.proof',root).forEach((proof,index)=>{
      if(proof.dataset.proofReady)return;
      proof.dataset.proofReady='true';
      const steps=[...proof.children].filter(node=>!node.classList.contains('block-title'));
      if(steps.length<2)return;
      steps.forEach(node=>node.classList.add('proof-step'));
      const controls=document.createElement('div');controls.className='proof-controls';
      controls.innerHTML=`<button type="button" data-proof-next>Step through proof</button><button type="button" data-proof-all>Show complete proof</button><span aria-live="polite"></span>`;
      proof.append(controls);let shown=steps.length,stepping=false;
      $('[data-proof-next]',controls).addEventListener('click',()=>{
        if(!stepping){shown=1;stepping=true;}else shown=Math.min(steps.length,shown+1);
        steps.forEach((node,i)=>node.hidden=i>=shown);
        $('[data-proof-next]',controls).textContent=shown===steps.length?'Proof complete':'Next step';
        $('[data-proof-next]',controls).disabled=shown===steps.length;
        $('span',controls).textContent=`${shown} of ${steps.length} steps`;
      });
      $('[data-proof-all]',controls).addEventListener('click',()=>{steps.forEach(node=>node.hidden=false);shown=steps.length;stepping=false;$('[data-proof-next]',controls).disabled=false;$('[data-proof-next]',controls).textContent='Step through proof';$('span',controls).textContent='Complete proof';});
    });
  }
  function setupCode() {
    $$('.manuscript pre').forEach(pre=>{
      const code=$('code',pre);if(!code||$('.copy-code',pre))return;
      const button=document.createElement('button');button.type='button';button.className='copy-code';button.textContent='Copy code';pre.append(button);
      button.addEventListener('click',async()=>{
        let copied=false;
        try{if(navigator.clipboard&&isSecureContext){await navigator.clipboard.writeText(code.textContent);copied=true;}}catch(_){}
        if(!copied){const range=document.createRange();range.selectNodeContents(code);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);try{copied=document.execCommand('copy');}catch(_){}}
        button.textContent=copied?'Copied':'Code selected';setTimeout(()=>button.textContent='Copy code',1500);
      });
    });
  }
  function setupExercises(root,n) {
    if(!n)return;
    const answerDoc=B.documents[`answers/${pad(n)}`];
    const parsed=new DOMParser().parseFromString(answerDoc?.body||'','text/html');
    $$('.exercise',root).forEach((exercise,i)=>{
      const id=$('[id^="ex:"]',exercise)?.id || `ex:${pad(n)}-${i+1}`;
      const answerId=id.replace(/^ex:/,'answer:');
      const answer=parsed.getElementById(answerId)?.closest('.referenceanswer');
      $$('.exercise-answer-link',exercise).forEach(link=>{const parent=link.parentElement;link.remove();if(!parent.textContent.trim())parent.remove();});
      const controls=document.createElement('div');controls.className='answer-controls';
      controls.innerHTML=(answer?'<button class="text-button" type="button" data-answer-toggle aria-expanded="false">Show worked answer</button>':'')+`<label><input type="checkbox" data-exercise-done="${esc(id)}"${state.exercises[id]?' checked':''}>Worked through</label>`;
      exercise.append(controls);
      if(answer){
        const container=document.createElement('div');container.className='inline-answer';container.hidden=true;container.innerHTML=answer.outerHTML;exercise.append(container);
        $('[data-answer-toggle]',controls).addEventListener('click',e=>{container.hidden=!container.hidden;e.target.textContent=container.hidden?'Show worked answer':'Hide worked answer';e.target.setAttribute('aria-expanded',String(!container.hidden));if(!container.hidden){math(container);if(!container.dataset.proofs){setupProofs(container);container.dataset.proofs='true';}}});
      }
      $('[data-exercise-done]',controls).addEventListener('change',e=>{state.exercises[id]=e.target.checked;save();});
    });
  }
  function pageTurns(n) {
    return `<nav class="page-turns" aria-label="Continue reading">${n>1?`<a href="#/ch/${pad(n-1)}"><small>Previous chapter</small>${esc(B.chapters[n-2].title)}</a>`:'<span></span>'}${n<28?`<a href="#/ch/${pad(n+1)}"><small>Next chapter</small>${esc(B.chapters[n].title)}</a>`:''}</nav>`;
  }
  function manuscriptChapter(n,exerciseMode=false) {
    const doc=B.documents[`ch/${pad(n)}`];if(!doc)return notFound();
    activeDoc={...doc,route:`reader/${pad(n)}`};state.last=n;save();
    const part=B.chapters[n-1].part;
    let body=doc.body;
    if(exerciseMode){const parsed=new DOMParser().parseFromString(body,'text/html');body=$$('.exercise',parsed).map(node=>node.outerHTML).join('');}
    page.innerHTML=`<header class="chapter-header" id="ch:${pad(n)}"><p class="chapter-kicker">Chapter ${n} · ${esc(part)}</p><h1>${esc(doc.title)}</h1>${chapterActions(n)}</header><nav class="chapter-tabs" aria-label="Chapter activities"><a href="#/reader/${pad(n)}"${!exerciseMode?' aria-current="page"':''}>Read chapter</a><a href="#/ch/${pad(n)}">${isZh?'交互课程':'Interactive lesson'}</a><a href="#/exercises/${pad(n)}"${exerciseMode?' aria-current="page"':''}>Worked exercises</a><a href="#/labs/${chapterLab[n]}">Related model</a></nav><article class="manuscript">${body}</article>${quizMarkup(n)}${notesMarkup(n)}${pageTurns(n)}`;
    math(page);setupExercises(page,n);setupProofs($('.manuscript',page));setupQuizzes();
    outline(activeDoc,exerciseMode);bindNotes();updateProgress();
  }
  function chapter(n) {
    const original=B.documents[`ch/${pad(n)}`];if(!original)return notFound();
    state.last=n;save();
    const result=learning.render(n);if(!result)return notFound();
    activeDoc={...original,...result,kind:'lesson',route:`ch/${pad(n)}`};
    outline(activeDoc);updateProgress();
  }
  function bindNotes() {
    $$('[data-notes]').forEach(input=>input.addEventListener('input',()=>{state.notes[input.dataset.notes]=input.value;const ok=save();$('.notes-status',input.closest('.notes-panel')).textContent=ok?'Saved in this browser.':'Export your notes to keep a copy.';}));
  }
  function outline(doc,exerciseMode=false) {
    const n=doc?.number;
    const studyRoute=doc?.kind==='answer'?`reader/${pad(n)}`:doc?.route;
    const items=exerciseMode?$$('.exercise [id^="ex:"]',page).map(node=>({id:node.id,title:`Exercise ${n}.${node.id.split('-').at(-1)}`})):(doc?.headings||[]);
    $('#outline').innerHTML=`<h2>On this page</h2><nav>${items.map(h=>`<a href="#/${exerciseMode?'exercises/'+pad(n):doc?.route||''}/s/${encodeURIComponent(h.id)}" data-outline="${esc(h.id)}">${esc(h.title)}</a>`).join('')}${n?`${doc?.kind!=='lesson'?`<a href="#/${studyRoute}/s/quiz-${pad(n)}">Check your reasoning</a>`:''}<a href="#/${studyRoute}/s/notes-${pad(n)}">Your study notes</a>`:''}</nav><div class="outline-tool"><a href="#/reference/notation">Symbol guide</a><a href="#/resources">Python and formal proofs</a><a href="../companion/index.html">Manuscript reader</a></div>`;
    if(outlineObserver)outlineObserver.disconnect();
    if('IntersectionObserver' in window){outlineObserver=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(!visible.length)return;
      $$('[data-outline]').forEach(link=>{if(link.dataset.outline===visible[0].target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    },{rootMargin:'-80px 0px -65% 0px'});items.forEach(h=>{const node=document.getElementById(h.id);if(node)outlineObserver.observe(node);});}
  }
  function home() {
    activeDoc=null;learning.home();
    $('#outline').innerHTML=isZh?'<h2>从这里开始</h2><nav><a href="#/map">全部 28 课</a><a href="#/ch/01">第一课：观测与干预</a><a href="#/study">学习记录</a><a href="#/resources">配套教材与代码</a></nav>':'<h2>Start here</h2><nav><a href="#/map">All 28 lessons</a><a href="#/ch/01">Lesson 1: observation and intervention</a><a href="#/study">Your learning record</a><a href="#/resources">Supporting textbook and code</a></nav>';
  }
  function courseMap() {
    activeDoc=null;learning.map(parts);
    $('#outline').innerHTML=isZh?'<h2>选择起点</h2><nav><a href="#/ch/01">从经济问题开始</a><a href="#/ch/09">从识别开始</a><a href="#/ch/21">从异质性家庭开始</a></nav>':'<h2>Choose a starting point</h2><nav><a href="#/ch/01">Start from economic questions</a><a href="#/ch/09">Start from identification</a><a href="#/ch/21">Start from household heterogeneity</a></nav>';
  }
  function labPage(id) {
    activeDoc=null;if(!labs.some(l=>l.id===id))id=labs[0]?.id;
    page.innerHTML=`<header class="chapter-header"><p class="chapter-kicker">The model laboratory</p><h1>Change a parameter.<br>Follow the mechanism.</h1><p class="lab-intro">Each experiment states its model and information before the controls. Inspect the resulting paths and values, then return to the corresponding derivation.</p></header><nav class="lab-picker" aria-label="Choose a model">${legacyLabs.map(l=>`<a href="#/labs/${l.id}"${l.id===id?' aria-current="page"':''}>${esc(l.title)}</a>`).join('')}</nav>${experimentMarkup(id)}<p class="home-note">Use the plot legend to select series. Point at the plot, or focus it and use the arrow keys, to inspect the data.</p>`;
    $('#outline').innerHTML='<h2>Experiments</h2><nav>'+legacyLabs.map(l=>`<a href="#/labs/${l.id}">${esc(l.title)}</a>`).join('')+'</nav>';math(page);initializeExperiments();
  }
  function reference(route) {
    const doc=B.documents[route];if(!doc)return notFound();activeDoc=doc;
    page.innerHTML=`<header class="chapter-header"><p class="chapter-kicker">Reference desk</p><h1>${esc(doc.title)}</h1><div class="chapter-actions"><a href="${esc(doc.pdf)}" target="_blank" rel="noopener">Read in the PDF</a></div></header><article class="manuscript">${doc.body}</article>`;
    math(page);setupProofs(page);outline(doc);
  }
  function resources() {
    activeDoc=null;
    const text=(en,zh)=>isZh?zh:en;
    const entries=[
      ['data/learning.json',text('Lesson content and computed results','课程内容与实验结果'),text('All 28 bilingual lessons and every computed parameter setting.','28 课中英文内容，以及全部参数设置下的计算结果。')],
      ['../scripts/build_learning.py',text('Python source for the chapter experiments','逐章实验的 Python 源码'),text('The equations, numerical solutions and inputs behind the lesson workbenches.','逐章实验使用的方程、数值求解方法和输入。')],
      ['../book/Structural_Estimation_in_Macroeconomics.pdf',text('The complete textbook PDF','完整教材 PDF'),text('The English textbook supplies the extended derivations, applications and reference answers.','英文教材提供完整推导、应用和习题答案。')],
      ['../companion/index.html',text('The complete manuscript reader','教材全文阅读器'),text('Use this reference alongside a lesson when you need the full chapter argument.','需要查阅完整论证时，可以从这里进入对应章节。')],
      ['#/reference/mathematical-certificates',text('Mathematical certificates','数学证明与验证'),text('Contraction, probability transport, Gaussian conditioning and exact identities.','压缩映射、概率转移、高斯条件分布及解析恒等式的证明。')],
      ['#/reference/supplementary-derivations',text('Supplementary derivations','补充推导'),text('Extended adoption, equilibrium sensitivity, model uncertainty and investment arguments.','技术采用、均衡敏感性、模型不确定性和投资选择的详细推导。')],
      ['#/reference/computational-record',text('The textbook computational record','教材计算记录'),text('Data definitions, estimates, solver checks and forecast comparisons.','数据定义、估计结果、求解检查和预测比较。')],
      ['../docs/REPRODUCE.md',text('Reproduce the calculations','复现计算'),text('Run the Python calculations and rebuild the book and learning website.','运行 Python 计算，重建教材和学习网站。')],
      ['data/experiments.json',text('Additional model-laboratory data','扩展模型实验数据'),text('Parameter grids and results for the eight longer model laboratories.','8 项扩展模型实验的参数网格与结果。')],
      ['#/reference/references',text('Research references','参考文献'),text('Published methods and applications cited in the textbook.','教材引用的方法文献与应用研究。')]
    ];
    const notebooks=[...new Set(B.chapters.map(c=>c.notebook))];
    page.innerHTML=`<header class="lesson-header"><h1>${text('Textbook, code and further practice','配套教材、代码与练习')}</h1><p class="lesson-situation">${text('Start with the lesson experiment. Use these materials to extend a derivation, inspect a calculation or work a longer problem.','先在课程中操作和计算。需要展开某一步推导、检查计算过程或完成更长的习题时，可以使用这些资料。')}</p></header><ul class="resource-list">${entries.map(([href,title,description])=>`<li><a href="${esc(href)}"><strong>${esc(title)}</strong></a><small>${esc(description)}</small></li>`).join('')}</ul><h2>${text('Textbook Python notebooks','教材配套 Python 笔记本')}</h2><ul class="resource-list">${notebooks.map(path=>{const chapters=B.chapters.filter(c=>c.notebook===path).map(c=>c.number).join(', ');return `<li><a href="${esc(path)}" download><strong>${text('Companion for chapters ','配套章节：')}${esc(chapters)}</strong></a><small>${esc(path.split('/').at(-1))}</small></li>`;}).join('')}</ul>`;
    $('#outline').innerHTML=isZh?'<h2>使用资料</h2><nav><a href="#/map">选择课程</a><a href="#/reference/notation">查阅符号</a><a href="#/reference/credits">来源与致谢</a><a href="#/study">导出学习记录</a></nav>':'<h2>Use the resources</h2><nav><a href="#/map">Choose a lesson</a><a href="#/reference/notation">Look up notation</a><a href="#/reference/credits">Sources and credits</a><a href="#/study">Export learning records</a></nav>';
  }
  function study() {
    activeDoc=null;
    const noted=B.chapters.filter(c=>(state.notes[c.number]||'').trim());
    const worked=Object.values(state.exercises).filter(Boolean).length;
    const activity=Object.entries(state.lessons).filter(([,record])=>record.prediction!=null||record.steps?.length);
    const predictions=activity.filter(([,record])=>record.prediction!=null).length;
    const calculations=activity.reduce((sum,[,record])=>sum+Object.values(record.calculations||{}).filter(a=>a.correct).length,0);
    page.innerHTML=`<header class="chapter-header"><p class="chapter-kicker">Your study record</p><h1>${isZh?'你的学习记录':'Your learning record'}</h1><p class="lab-intro">${isZh?`已完成 ${state.completed.length} 课，作出 ${predictions} 道机制判断，核对 ${calculations} 组参数下的计算，完成 ${worked} 道教材习题。`:`${state.completed.length} completed lessons, ${predictions} mechanism predictions, ${calculations} checked parameter settings and ${worked} textbook exercises.`}</p><div class="action-row"><button class="button" type="button" id="export-study">Export notes and progress</button><a class="button secondary" href="#/ch/${pad(state.last||1)}">${isZh?'继续学习':'Continue learning'}</a></div></header><h2>${isZh?'学习活动':'Learning activities'}</h2><ul class="resource-list">${activity.map(([key,record])=>{const n=Number(key),lesson=learning.unit(n),correct=record.prediction!=null&&lesson.prediction.options[record.prediction]?.correct;return `<li><a href="#/ch/${pad(n)}"><strong>${n}. ${esc(lesson.title)}</strong></a><small>${isZh?`${correct?'机制判断已通过':'机制判断待核对'}；已读推导 ${record.steps?.length||0}/${lesson.steps.length} 步；已核对 ${Object.values(record.calculations||{}).filter(a=>a.correct).length} 组参数。`:`${correct?'Mechanism prediction checked':'Mechanism prediction pending'}; ${record.steps?.length||0}/${lesson.steps.length} derivation steps read; ${Object.values(record.calculations||{}).filter(a=>a.correct).length} parameter settings checked.`}</small></li>`;}).join('')}</ul><h2>Your chapter notes</h2>${noted.length?noted.map(c=>`<section class="study-entry"><h3><a href="#/ch/${pad(c.number)}/s/notes-${pad(c.number)}">${c.number}. ${esc(c.title)}</a></h3><pre>${esc(state.notes[c.number])}</pre></section>`).join(''):'<p class="lab-intro">Open a chapter and use its study-notes field to record a derivation or question.</p>'}<h2>Studied chapters</h2><ol class="map-chapters">${B.chapters.filter(c=>state.completed.includes(c.number)).map(c=>`<li><a href="#/ch/${pad(c.number)}"><span>${pad(c.number)}</span>${esc(c.title)}</a></li>`).join('')}</ol>`;
    $('#export-study').addEventListener('click',()=>download(JSON.stringify({course:B.title,...state},null,2),'macroeconomics-study-notes.json'));
    $('#outline').innerHTML='<h2>Your work</h2><nav><a href="#/map">Choose another chapter</a><a href="#/resources">Python notebooks</a></nav>';
  }
  function notFound(){page.innerHTML='<h1>Choose a chapter to continue.</h1><p><a href="#/map">Open the complete course map.</a></p>';$('#outline').innerHTML='';}
  function route() {
    document.documentElement.dataset.mathErrors='0';menu(false);
    const tokens=location.hash.replace(/^#\/?/,'').split('/');
    routeAnchor=tokens[2]==='s'?decodeURIComponent(tokens.slice(3).join('/')):null;
    const routeName=tokens.slice(0,2).join('/');
    const currentKey=page.dataset.route;
    if(currentKey!==routeName || !routeAnchor || !document.getElementById(routeAnchor)){
      if(outlineObserver)outlineObserver.disconnect();
      if(tokens[0]==='ch'){const n=Number(tokens[1]),ownAnchor=!routeAnchor||routeAnchor===`ch:${pad(n)}`||routeAnchor.startsWith(`lesson-${pad(n)}-`)||routeAnchor===`notes-${pad(n)}`;if(ownAnchor)chapter(n);else manuscriptChapter(n);}
      else if(tokens[0]==='exercises')manuscriptChapter(Number(tokens[1]),true);
      else if(tokens[0]==='reader')manuscriptChapter(Number(tokens[1]));
      else if(tokens[0]==='answers'||tokens[0]==='reference')reference(routeName);
      else if(tokens[0]==='map')courseMap();
      else if(tokens[0]==='labs')labPage(tokens[1]);
      else if(tokens[0]==='study')study();
      else if(tokens[0]==='resources')resources();
      else home();
      page.dataset.route=routeName;
      $$('[data-mark-chapter]').forEach(button=>button.addEventListener('click',()=>{const n=Number(button.dataset.markChapter);state.completed=state.completed.includes(n)?state.completed.filter(x=>x!==n):[...state.completed,n];save();updateProgress();say(`Chapter ${n} ${state.completed.includes(n)?'marked studied':'marked for review'}.`);}));
    }
    $$('.chapter-link').forEach(link=>{if(tokens[1]===link.hash.split('/')[2]&&['ch','reader','answers','exercises'].includes(tokens[0])){link.setAttribute('aria-current','page');link.closest('details').open=true;}else link.removeAttribute('aria-current');});
    $$('.top-nav a').forEach(link=>{const target=link.hash.replace(/^#\/?/,'').split('/')[0];if((tokens[0]||'')===target)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
    document.title=(activeDoc?.title||locale?.text(({labs:'Model laboratory',map:'Course map',study:'Study notes',resources:'Resources'}[tokens[0]])||'Interactive course'))+' | '+(isZh?'宏观经济学':'Macroeconomics');
    setupCode();
    locale?.apply(document.body);
    const languageURL=new URL(location.href);languageURL.searchParams.set('lang',isZh?'en':'zh');
    $('#language-switch').href=languageURL.href;
    if(routeAnchor)requestAnimationFrame(()=>document.getElementById(routeAnchor)?.scrollIntoView({block:'start'}));
    else scrollTo(0,0);
    document.documentElement.dataset.mathErrors=String($$('.math-failed',page).length);
    updateReadbar();
  }

  const dialog=$('#search-dialog'),search=$('#global-search');
  function searchResults() {
    const query=search.value.toLowerCase().trim(),terms=query.split(/\s+/).filter(Boolean);
    if(!query){$('#search-results').innerHTML=`<p class="search-hint">${isZh?'搜索中英文课题、实验和概念，例如：Kalman、资本、识别。':'Search lesson questions, experiments and concepts in either language. Try Kalman, capital or identification.'}</p>`;return;}
    const hits=[...learning.searchDocuments(),...Object.values(B.documents).filter(doc=>doc.kind!=='chapter'&&doc.kind!=='answer')].filter(doc=>doc.kind!=='answer'&&terms.every(word=>(doc.title+' '+doc.search+' '+(alternate?.documents[doc.route]?.title||'')+' '+(alternate?.documents[doc.route]?.search||'')).toLowerCase().includes(word))).slice(0,24);
    $('#search-results').innerHTML=hits.length?hits.map(doc=>{
      const plain=doc.search.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,' '),at=plain.toLowerCase().indexOf(terms[0]),start=Math.max(0,at-70),snippet=plain.slice(start,start+210);
      return `<a class="search-result" href="#/${doc.route}"><strong>${doc.number?'Chapter '+doc.number+'. ':''}${esc(doc.title)}</strong><span>${start?'… ':''}${esc(snippet)}…</span></a>`;
    }).join(''):'<p class="search-hint">No match. Try a model name or a shorter topic.</p>';
    $$('.search-result',dialog).forEach(link=>link.addEventListener('click',()=>dialog.close()));
  }
  function openSearch(){dialog.showModal();searchResults();search.focus();}
  $('#search-button').addEventListener('click',openSearch);search.addEventListener('input',searchResults);
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  const symbols=$('#symbols-dialog');
  document.addEventListener('click',e=>{if(e.target.closest('[data-symbol-guide]')){symbols.showModal();math(symbols);}});
  $('#full-notation-link').addEventListener('click',()=>symbols.close());
  symbols.addEventListener('click',e=>{if(e.target===symbols)symbols.close();});
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open)dialog.close();else openSearch();return;}
    if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();$('#search-button').focus();return;}
    if(e.key==='Escape'&&symbols.open){e.preventDefault();symbols.close();return;}
    if(e.key==='Escape'&&document.body.classList.contains('nav-open')){menu(false);$('#menu-button').focus();}
    if(document.body.classList.contains('nav-open')&&e.key==='Tab'&&innerWidth<=1020){
      const nodes=$$('a,button,input,summary',$('#sidebar')).filter(n=>n.getClientRects().length),first=nodes[0],last=nodes.at(-1);
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  function updateReadbar(){const range=document.documentElement.scrollHeight-innerHeight;$('#read-progress-fill').style.width=(range>0?Math.min(100,Math.max(0,scrollY/range*100)):0)+'%';}
  addEventListener('scroll',updateReadbar,{passive:true});
  let resizeTimer;
  addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{$$('.experiment').forEach(host=>host._draw?.());$('#sidebar').inert=innerWidth<=1020&&!document.body.classList.contains('nav-open');$('#menu-button').setAttribute('aria-expanded',String(innerWidth>1020?!document.body.classList.contains('nav-collapsed'):document.body.classList.contains('nav-open')));updateReadbar();},120);});
  addEventListener('hashchange',route);
  const languageLink=$('#language-switch');
  languageLink.textContent='EN / ZH';
  $('.brand-name').textContent=isZh?'宏观结构估计':'Structural Estimation';
  languageLink.lang=isZh?'en':'zh-Hans';
  languageLink.hreflang=languageLink.lang;
  languageLink.setAttribute('aria-label',isZh?'切换为英文':'Switch to Chinese');
  const languageURL=new URL(location.href);languageURL.searchParams.set('lang',isZh?'en':'zh');
  languageLink.href=languageURL.href;
  languageLink.addEventListener('click',()=>{
    save();locale.remember(isZh?'en':'zh');
    const headings=$$('h2[id],h3[id],h4[id]',page).filter(node=>node.getBoundingClientRect().top<140);
    const anchor=headings.at(-1)?.id;
    try{sessionStorage.setItem('macro-language-position',JSON.stringify({route:location.hash,anchor}));}catch(_){}
    const url=new URL(location.href);url.searchParams.set('lang',isZh?'en':'zh');languageLink.href=url.href;
  });
  route();
  try{
    const position=JSON.parse(sessionStorage.getItem('macro-language-position')||'null');
    if(position?.route===location.hash){sessionStorage.removeItem('macro-language-position');document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(position.anchor)?.scrollIntoView({block:'start'})));}
  }catch(_){}
  if(isZh){
    const observer=new MutationObserver(records=>{
      const roots=new Set();
      records.forEach(record=>{
        if(record.type==='childList')record.addedNodes.forEach(node=>{if(node.nodeType===1)roots.add(node);else if(node.nodeType===3&&node.parentElement)roots.add(node.parentElement);});
        else if(record.target.parentElement)roots.add(record.target.parentElement);
      });
      roots.forEach(root=>{if(!root.closest('script,style,.math,.katex,code,textarea,.study-entry pre'))locale.apply(root);});
    });
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
})();
