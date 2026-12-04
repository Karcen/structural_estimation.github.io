/* app.js — router, KaTeX-driven content renderer, page builders, chrome.
   Content model (data/p*.js → window.SE_P):
     SE_P[chId] = { tl?, sub?, lead:[block…], secs:[{id,t:{zh,en},bl:[block…]}],
                    outline:[[zh,en]…] (guided chapters), tail:[block…] }
   Block = array: ['p'|'ul'|'ol', {zh,en}|…, …]
                  ['co', kind, {zh,en}]
                  ['eq', tex, capZh?, capEn?]
                  ['deriv', [ [tex, whyZh, whyEn], … ]]
                  ['vis', name, {zh,en}, cfg?]
                  ['fig', src, capZh, capEn]
                  ['q', q{zh,en}, [opt{zh,en},ok,why{zh,en}], …]
                  ['worked', manuscriptExerciseId]
   Inline markup: $math$  **bold**  `code`  [[sym:id]] */
(function () {
  'use strict';
  var SE = window.SE;
  var L = function (k) { return SE.i18n.L(k); };
  var T = function (p) { return SE.i18n.T(p); };
  var $ = function (id) { return document.getElementById(id); };
  var SYMS = window.SE_SYMS || {};

  /* ================= math ================= */
  /* Mirrors the \newcommand declarations in latex/structest.sty, so a
     macro the book defines typesets on the site too instead of leaking into the
     page as raw LaTeX. tools/check-macros.js audits the two lists against each
     other — \Var and \Cov were both used in data/ before being registered here. */
  var MACROS = {
    '\\E': '\\mathbb{E}',
    '\\Prb': '\\mathbb{P}',
    '\\R': '\\mathbb{R}',
    '\\N': '\\mathbb{N}',
    '\\X': '\\mathcal X',
    '\\D': '\\mathcal D',
    '\\ThetaSpace': '\\Theta',
    '\\plim': '\\operatorname*{plim}',
    '\\ind': '\\mathbf{1}',
    '\\norm': '\\left\\lVert #1 \\right\\rVert',
    '\\argmax': '\\operatorname*{arg\\,max}',
    '\\argmin': '\\operatorname*{arg\\,min}',
    '\\eps': '\\varepsilon',
    '\\Exp': '\\mathbb{E}',
    '\\Var': '\\operatorname{Var}',
    '\\Cov': '\\operatorname{Cov}',
    '\\eqdef': '\\triangleq'
  };
  Object.assign(MACROS, (window.SE_EXERCISES || {}).macros || {});
  var answerOpen = {};
  var katexOpts = function (display) {
    return { displayMode: !!display, throwOnError: false, strict: false, macros: MACROS, trust: false };
  };
  function renderMathInto(el, src, display) {
    if (!src) return;
    var tex = decodeURIComponent(src);
    if (window.katex) {
      try { katex.render(tex, el, katexOpts(display)); return; } catch (e) { /* fallthrough */ }
    }
    el.textContent = tex;
  }
  SE.math = {
    renderWithin: function (root) {
      if (!root) return;
      var i, els;
      els = root.querySelectorAll('[data-d]');
      for (i = 0; i < els.length; i++) { var d = els[i]; renderMathInto(d, d.getAttribute('data-d'), true); d.removeAttribute('data-d'); }
      els = root.querySelectorAll('[data-m]');
      for (i = 0; i < els.length; i++) { var m = els[i]; renderMathInto(m, m.getAttribute('data-m'), false); m.removeAttribute('data-m'); }
    }
  };
  /* rich() renders inline markup ($math$, **bold**, `code`, and links) into HTML. Other
     modules need it — the symbol popover lives in interactions.js, which loads
     before this file, so it reaches it as SE.rich at hover time. */
  SE.rich = rich;

  /* ================= rich text ================= */
  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  /* A shared /g regex cannot be used across the recursion below: the inner call
     resets lastIndex and the outer loop then never terminates (the page hangs
     with only its header rendered). Each call gets its own matcher. */
  var TOKEN_SRC = '\\*\\*(.+?)\\*\\*|\\$([^$\\n]+)\\$|`([^`]+)`|\\[\\[sym:([a-zA-Z0-9_-]+)\\]\\]|\\[([^\\]\\n]+)\\]\\(((?:https?:\\/\\/|\\.\\.?\\/|#)[^\\s)]+)\\)';
  /* Search lines are clipped to a fixed length. Clipping can cut a $…$ span in
     half and leave a stray '$' that rich() then prints verbatim, so drop the
     unterminated tail. */
  function clipText(s, n) {
    var t = String(s).slice(0, n);
    if ((t.match(/\$/g) || []).length % 2 === 1) t = t.replace(/\$[^$]*$/, '');
    return t;
  }
  /* depth guards the **bold** recursion: bold content is tokenised again so that
     $math$ inside a bold run still typesets. Escaping it (as this used to) left
     the LaTeX source visible in 1031 places across the corpus. */
  function rich(pairOrText, depth) {
    var src = T(pairOrText);
    if (src == null) return '';
    if (typeof src !== 'string') return '';
    var d = depth || 0;
    var out = '', last = 0, m, enc;
    var re = new RegExp(TOKEN_SRC, 'g');
    while ((m = re.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      if (m[1] != null) out += '<strong>' + (d < 4 ? rich(m[1], d + 1) : esc(m[1])) + '</strong>';
      else if (m[2] != null) { enc = encodeURIComponent(m[2]); out += '<span data-m="' + enc + '"></span>'; }
      else if (m[3] != null) out += '<code>' + esc(m[3]) + '</code>';
      else if (m[4] != null) {
        var s = SYMS[m[4]];
        if (s) {
          var label = s.glyph || s.name.en;
          var body = s.math ? '<span data-m="' + encodeURIComponent(s.math) + '"></span>' : esc(label);
          out += '<button type="button" class="sym" data-sym="' + m[4] + '">' + body + '</button>';
        } else { out += esc('[[' + m[4] + ']]'); }
      }
      else if (m[5] != null) out += '<a href="' + esc(m[6]) + '">' + esc(m[5]) + '</a>';
      last = m.index + m[0].length;
    }
    out += esc(src.slice(last));
    return out;
  }
  /* captions used to be esc()'d, so the 80 display-equation captions that carry
     $math$ printed their LaTeX. rich() handles both languages. */
  function pairText(capZh, capEn) {
    var lang = SE.i18n.lang();
    var main = lang === 'zh' ? capZh : capEn;
    var alt = lang === 'zh' ? capEn : capZh;
    var h = main ? rich(main) : '';
    if (lang === 'zh' && alt && alt !== main) h += '<span class="zh-dup">' + rich(alt) + '</span>';
    return h;
  }

  /* ================= block renderer ================= */
  function mkBlock(b) {
    var frag = document.createDocumentFragment();
    if (!b || !b.length) return frag;
    var type = b[0];
    var wrap = function (node) { frag.appendChild(node); return frag; };
    if (type === 'p') {
      var p = document.createElement('p');
      p.innerHTML = rich(b[1]);
      return wrap(p);
    }
    if (type === 'lead') {
      var lp = document.createElement('p');
      lp.className = 'lead';
      lp.innerHTML = rich(b[1]);
      return wrap(lp);
    }
    if (type === 'ul' || type === 'ol') {
      var list = document.createElement(type);
      (b[1] || []).forEach(function (it) {
        var li = document.createElement('li');
        li.innerHTML = rich(it);
        list.appendChild(li);
      });
      return wrap(list);
    }
    if (type === 'co') {
      var kind = b[1], pair = b[2];
      var box = document.createElement('div');
      box.className = 'callout c-' + kind;
      var label = document.createElement('span');
      label.className = 'clabel';
      label.textContent = L('callouts.' + (kind === 'takeaway' ? 'takeaway' : kind));
      box.appendChild(label);
      var body = document.createElement('div');
      body.innerHTML = rich(pair);
      box.appendChild(body);
      return wrap(box);
    }
    if (type === 'eq') {
      var d1 = document.createElement('div');
      d1.className = 'math-disp';
      d1.innerHTML = '<span data-d="' + encodeURIComponent(b[1]) + '"></span>';
      frag.appendChild(d1);
      if (b[2]) {
        var cap = document.createElement('div');
        cap.className = 'eqcap';
        cap.innerHTML = pairText(b[2], b[3] || b[2]);
        frag.appendChild(cap);
      }
      return frag;
    }
    if (type === 'deriv') {
      var card = document.createElement('div');
      card.className = 'deriv';
      var head = document.createElement('div');
      head.className = 'deriv-head';
      var ht = document.createElement('span');
      ht.className = 'dh-t';
      ht.textContent = L('callouts.derivation');
      var steps = b[1] || [];
      var btn = document.createElement('button');
      btn.className = 'step-btn';
      btn.type = 'button';
      btn.setAttribute('data-next', L('common.next') + ' →');
      btn.setAttribute('data-done', L('common.reset') === '' ? '✓' : '✓ ' + L('common.reset'));
      btn.textContent = L('common.next') + ' →';
      head.appendChild(ht);
      head.appendChild(btn);
      var complete = document.createElement('button');
      complete.className = 'proof-complete pg-btn';
      complete.type = 'button';
      complete.textContent = T({en: 'Show complete proof', zh: '显示完整证明'});
      head.appendChild(complete);
      card.appendChild(head);
      var body = document.createElement('div');
      body.className = 'deriv-body';
      steps.forEach(function (row) {
        var r = document.createElement('div');
        r.className = 'deriv-row';
        r.hidden = false;
        var m = document.createElement('div');
        m.className = 'math-disp';
        m.innerHTML = '<span data-d="' + encodeURIComponent(row[0]) + '"></span>';
        r.appendChild(m);
        if (row[1] || row[2]) {
          var w = document.createElement('div');
          w.className = 'why';
          /* A derivation step's note may be authored either as positional
             strings (whyZh, whyEn — the canonical form) or as a {zh,en}
             object. Accept both so one data slip degrades to its own line
             instead of throwing and truncating the whole chapter render. */
          var whyPair = (row[1] && typeof row[1] === 'object') ? row[1] : { zh: row[1], en: row[2] };
          w.innerHTML = rich(whyPair);
          r.appendChild(w);
        }
        body.appendChild(r);
      });
      card.appendChild(body);
      return wrap(card);
    }
    if (type === 'vis') {
      var name = b[1], capP = b[2], cfg = b[3] || {};
      var pg = document.createElement('div');
      pg.className = 'pg';
      var head = document.createElement('div');
      head.className = 'pg-head';
      var ic = document.createElement('span');
      ic.className = 'pg-ic';
      ic.innerHTML = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 12h3M7 12h7M2 8h5M9 8h5M2 4h9M13 4h1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';
      var t = document.createElement('span');
      t.className = 'pg-t';
      /* rich(), not textContent: four widget captions carry $math$. */
      t.innerHTML = rich(capP);
      var live = document.createElement('span');
      live.className = 'pg-live';
      live.innerHTML = '<i></i>' + esc(L('vis.live'));
      head.appendChild(ic); head.appendChild(t); head.appendChild(live);
      pg.appendChild(head);
      var host = document.createElement('div');
      host.className = 'pg-body';
      pg.appendChild(host);
      if (cfg && cfg.note) {
        var note = document.createElement('div');
        note.className = 'pg-note';
        note.innerHTML = rich(cfg.note);
        pg.appendChild(note);
      }
      frag.appendChild(pg);
      // defer widget mount (needs DOM in document for CSS vars)
      setTimeout(function () {
        if (SE.viz && SE.viz.render) { SE.viz.render(name, host, cfg); if (SE.scenarios) SE.scenarios.bind(host); }
        else host.innerHTML = '<span class="dim">[widget ' + name + ']</span>';
      }, 0);
      return frag;
    }
    if (type === 'fig') {
      var fig = document.createElement('figure');
      fig.className = 'figure';
      var options = b[4] || {};
      if (options.id) { fig.id = 'figure-' + options.id; fig.dataset.figureId = options.id; }
      var img = document.createElement('img');
      img.className = 'figraw';
      img.src = b[1];
      img.alt = (options.alt ? T(options.alt) : SE.i18n.lang() === 'zh' ? b[2] || b[3] || '' : b[3] || b[2] || '').replace(/<[^>]*>/g, '');
      img.loading = 'lazy';
      if (options.width && options.height) { img.width = options.width; img.height = options.height; }
      fig.appendChild(img);
      if (b[2]) {
        var fc = document.createElement('figcaption');
        fc.className = 'figcap';
        fc.innerHTML = pairText(b[2], b[3] || b[2]);
        fig.appendChild(fc);
      }
      return wrap(fig);
    }
    if (type === 'q') {
      var qz = document.createElement('div');
      qz.className = 'quiz';
      var qh = document.createElement('div');
      qh.className = 'quiz-head';
      qh.textContent = L('quiz.check');
      qz.appendChild(qh);
      var qq = document.createElement('div');
      qq.className = 'quiz-q';
      qq.innerHTML = rich(b[1]);
      qz.appendChild(qq);
      var qo = document.createElement('div');
      qo.className = 'quiz-opts';
      var opts = b[2] || [];
      opts.forEach(function (o, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'qopt';
        btn.setAttribute('data-ok', o[2] ? '1' : '0');
        // setAttribute stores the generated markup directly; escaping it again
        // would make the feedback print its math placeholders as literal text.
        btn.setAttribute('data-why', rich({ zh: o[3] || o[0], en: o[4] || o[1] }));
        var key = document.createElement('span');
        key.className = 'qkey';
        key.textContent = String.fromCharCode(65 + idx);
        var tx = document.createElement('span');
        tx.className = 'qtx';
        tx.innerHTML = rich({ zh: o[0], en: o[1] });
        btn.appendChild(key);
        btn.appendChild(tx);
        qo.appendChild(btn);
      });
      qz.appendChild(qo);
      var fb = document.createElement('div');
      fb.className = 'quiz-feedback';
      qz.appendChild(fb);
      var qm = document.createElement('div');
      qm.className = 'quiz-meta';
      qm.textContent = L('quiz.single');
      var rs = document.createElement('button');
      rs.className = 'quiz-reset';
      rs.type = 'button';
      rs.textContent = L('common.reset');
      qm.appendChild(rs);
      qz.appendChild(qm);
      /* Every exercise is accompanied by its own scientific calculator
         (plot / differentiate / integrate). It is built lazily on first
         open, so a chapter with dozens of exercises pays nothing up front. */
      if (SE.Calc && SE.Calc.quizBox) qz.appendChild(SE.Calc.quizBox());
      return wrap(qz);
    }
    if (type === 'worked') {
      var exercise = (window.SE_EXERCISES || {}).items && window.SE_EXERCISES.items[b[1]];
      if (!exercise) throw new Error('Missing manuscript exercise: ' + b[1]);
      var lang = SE.i18n.lang();
      var article = document.createElement('section');
      article.className = 'worked-exercise';
      article.id = 'exercise-' + b[1].replace('.', '-');
      article.setAttribute('data-exercise', b[1]);
      var title = document.createElement('h3');
      title.textContent = T({en: 'Exercise ', zh: '习题 '}) + b[1];
      article.appendChild(title);
      var question = document.createElement('div');
      question.className = 'worked-question';
      question.lang = lang;
      question.innerHTML = exercise.question[lang];
      article.appendChild(question);
      var details = document.createElement('details');
      details.className = 'exercise-answer';
      details.open = !!answerOpen[b[1]];
      var summary = document.createElement('summary');
      summary.textContent = T({en: 'Show reference answer', zh: '显示参考答案'});
      details.appendChild(summary);
      var answer = document.createElement('div');
      answer.className = 'worked-answer';
      answer.lang = lang;
      answer.innerHTML = exercise.answer[lang];
      details.appendChild(answer);
      details.addEventListener('toggle', function () { answerOpen[b[1]] = details.open; });
      article.appendChild(details);
      var links = document.createElement('p');
      links.className = 'worked-links';
      [[exercise.textbook_url, T({en: 'Textbook question', zh: '教材原题'})],
       [exercise.answer_url, T({en: 'Reference answers, page ', zh: '参考答案，第 '}) + exercise.answer_page + T({en: '', zh: ' 页'})]].forEach(function (entry) {
        var a = document.createElement('a');
        a.href = entry[0]; a.textContent = entry[1]; links.appendChild(a);
      });
      article.appendChild(links);
      if (SE.Calc && SE.Calc.quizBox) article.appendChild(SE.Calc.quizBox());
      return wrap(article);
    }
    if (type === 'calc') {
      var calcHost = document.createElement('div');
      calcHost.className = 'calc-slot';
      frag.appendChild(calcHost);
      setTimeout(function () {
        if (SE.Calc && SE.Calc.mount) SE.Calc.mount(calcHost, b[1] || {});
        else calcHost.textContent = '[calculator unavailable]';
      }, 0);
      return frag;
    }
    if (type === 'table') {
      /* A real typeset table. Cells go through rich(), so "$...$" in a cell is
         rendered by KaTeX exactly as it is in prose — the reason tables stopped
         being ['mono'] blocks, which showed their contents as plain monospace
         text ("theta0", "K_t", "r_t (%)") instead of mathematics. */
      var spec = b[1] || {};
      var tblWrap = document.createElement('div');
      tblWrap.className = 'tbl-wrap';
      var tbl = document.createElement('table');
      tbl.className = 'tbl';
      var alignAt = function (i) { return (spec.align && spec.align[i]) || 'left'; };
      if (spec.head && spec.head.length) {
        var thead = document.createElement('thead');
        var htr = document.createElement('tr');
        spec.head.forEach(function (c, i) {
          var th = document.createElement('th');
          th.innerHTML = rich(c);
          th.style.textAlign = alignAt(i);
          htr.appendChild(th);
        });
        thead.appendChild(htr);
        tbl.appendChild(thead);
      }
      var tbody = document.createElement('tbody');
      (spec.rows || []).forEach(function (row) {
        var tr = document.createElement('tr');
        row.forEach(function (c, i) {
          var td = document.createElement('td');
          td.innerHTML = rich(c);
          td.style.textAlign = alignAt(i);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      tblWrap.appendChild(tbl);
      if (spec.capZh || spec.capEn) {
        var tcap = document.createElement('div');
        tcap.className = 'tblcap';
        tcap.innerHTML = pairText(spec.capZh || spec.capEn, spec.capEn || spec.capZh);
        wrap(tcap);
      }
      return wrap(tblWrap);
    }
    if (type === 'code') {
      var pre = document.createElement('pre');
      var code = document.createElement('code');
      code.textContent = b[1];
      pre.appendChild(code);
      return wrap(pre);
    }
    if (type === 'mono') {
      var sp = document.createElement('p');
      sp.className = 'mono';
      sp.textContent = b[1];
      return wrap(sp);
    }
    if (type === 'tag') {
      var tg = document.createElement('span');
      tg.className = 'tag ' + (b[2] || '');
      tg.textContent = T(b[1]);
      return wrap(tg);
    }
    return wrap(document.createTextNode('[unknown block]'));
  }
  function renderBlocks(blocks, into) {
    (blocks || []).forEach(function (b) {
      into.appendChild(mkBlock(b));
    });
  }

  /* ================= pages ================= */
  function pageShell(cls) {
    var page = $('page');
    page.innerHTML = '';
    var holder = document.createElement('div');
    holder.className = 'page-enter ' + (cls || '');
    page.appendChild(holder);
    return holder;
  }
  function headerFor(holder, opts) {
    var kick = document.createElement('p');
    kick.className = 'kicker';
    kick.textContent = opts.kicker;
    holder.appendChild(kick);
    var h = document.createElement('h1');
    h.className = 'article-title';
    h.textContent = T(opts.title);
    var altT = opts.titleOther;
    if (altT) {
      var sp = document.createElement('span');
      sp.className = 'en-zh';
      sp.textContent = altT;
      h.appendChild(sp);
    }
    holder.appendChild(h);
    if (opts.sub) {
      var sub = document.createElement('div');
      sub.className = 'article-sub';
      sub.innerHTML = rich(opts.sub);
      holder.appendChild(sub);
    }
  }

  /* ---- chapter page ---- */
  function chapterChips(holder, meta, ch) {
    var wrap = document.createElement('div');
    wrap.className = 'chips';
    var part = SE_META.parts.filter(function (p) { return p.id === meta.part; })[0];
    if (part) {
      var a = document.createElement('a');
      a.className = 'chip';
      a.href = '#/map';
      a.textContent = part.id + ' · ' + T({ zh: part.zh, en: part.en });
      wrap.appendChild(a);
    }
    if (meta.tier === 1 && ch.secs && ch.secs.length) {
      var b2 = document.createElement('span');
      b2.className = 'chip';
      b2.textContent = L('home.chapterBadges');
      b2.style.cssText = 'border-color:var(--accent);color:var(--accent-ink);background:var(--accent-soft)';
      wrap.appendChild(b2);
    } else {
      var b3 = document.createElement('span');
      b3.className = 'chip';
      b3.textContent = L('shell.guideBadge');
      wrap.appendChild(b3);
    }
    holder.appendChild(wrap);
  }

  function reproductionLinks(holder, id, lang) {
    var record = (window.SE_REPRO || {})[id];
    if (!record) return;
    var panel = document.createElement('details');
    panel.className = 'reproduce-panel';
    var summary = document.createElement('summary');
    summary.textContent = lang === 'zh' ? '复现本章的计算示例' : 'Reproduce chapter examples';
    panel.appendChild(summary);
    var note = document.createElement('p');
    note.textContent = lang === 'zh' ? '每个条目列出相应的程序、输入数据和数值结果，并说明复现范围。' : 'Each entry links its program, inputs, and numerical results and states what the example reproduces.';
    panel.appendChild(note);
    function link(parent, label, path) {
      if (!path) return;
      var a = document.createElement('a');
      a.textContent = label; a.href = '../' + path;
      a.className = 'chip'; parent.appendChild(a);
    }
    record.examples.forEach(function (example) {
      var block = document.createElement('div');
      block.className = 'reproduce-example';
      block.setAttribute('data-example-id', example.example_id);
      var title = document.createElement('p');
      title.textContent = example.example_id + ': ' + example.title;
      block.appendChild(title);
      var scope = document.createElement('p'); scope.className = 'reproduce-scope';
      scope.textContent = example.evidence_class + ' · ' + example.section;
      block.appendChild(scope);
      link(block, 'Python', example.python_source);
      link(block, lang === 'zh' ? 'Jupyter 笔记本' : 'Jupyter notebook', example.notebook);
      link(block, lang === 'zh' ? '数值输出' : 'Numerical outputs', example.generated_data);
      if (example.data) example.data.split(';').forEach(function (path) { link(block, lang === 'zh' ? '输入数据' : 'Input data', path); });
      link(block, lang === 'zh' ? '教材源文件' : 'Book source', example.latex_source);
      panel.appendChild(block);
    });
    if (record.figures.length) {
      var heading = document.createElement('p');
      heading.textContent = lang === 'zh' ? '教材静态参考图' : 'Static book references';
      panel.appendChild(heading);
      record.figures.forEach(function (figure) {
        var row = document.createElement('div'); row.className = 'reproduce-example';
        row.setAttribute('data-figure-id', figure.figure_id);
        if (figure.svg) {
          var preview = document.createElement('img');
          preview.src = '../' + figure.svg; preview.alt = T({en:figure.caption_short,zh:figure.caption_short_zh});
          preview.loading = 'lazy'; preview.className = 'reproduce-figure';
          row.appendChild(preview);
        }
        link(row, T({en:figure.caption_short,zh:figure.caption_short_zh}) + ' (PDF)', figure.pdf);
        if (figure.python_source) link(row, 'Python', figure.python_source);
        if (figure.tikz_source) link(row, 'TikZ / PGFPlots', figure.tikz_source);
        if (figure.data_source) figure.data_source.split(';').forEach(function (path) { link(row, 'CSV', path); });
        panel.appendChild(row);
      });
    }
    holder.appendChild(panel);
  }

  function renderChapter(id, focusSec) {
    var meta = null;
    (window.SE_META || {}).chapters.forEach(function (c) { if (c.id === id) meta = c; });
    if (!meta) { render404(); return; }
    var ch = (window.SE_P || {})[id] || {};
    var holder = pageShell();
    var lang = SE.i18n.lang();

    var part = window.SE_META.parts.filter(function (p) { return p.id === meta.part; })[0] || {};
    headerFor(holder, {
      kicker: (lang === 'zh' ? '第 ' + meta.n + ' 章 · ' : 'Chapter ' + meta.n + ' · ') + T({ zh: part.zh, en: part.en }),
      title: { zh: ch.tl ? ch.tl.zh : meta.zh, en: ch.tl ? ch.tl.en : meta.en },
      titleOther: lang === 'zh' ? (ch.tl ? ch.tl.en : meta.en) : '',
      sub: ch.sub
    });
    chapterChips(holder, meta, ch);
    reproductionLinks(holder, id, lang);

    var reading = document.createElement('article');
    reading.className = 'reading';
    reading.setAttribute('data-chapter', id);
    holder.appendChild(reading);

    // lead = story / orientation paragraphs
    renderBlocks(window.SE_NARRATIVE_LEAD ? window.SE_NARRATIVE_LEAD(ch, lang) : ch.lead, reading);

    // guided chapter note + outline
    var idxWrap = document.createElement('div');
    idxWrap.className = 'idx-chips';
    var outlineItems = [];
    if (meta.tier === 1 && ch.secs && ch.secs.length) {
      ch.secs.forEach(function (sec, i) {
        if (sec.narrativeContinuation && (lang === 'en' || sec.localizedContinuationBlocks)) return;
        var a = document.createElement('a');
        a.className = 'idx-chip';
        a.href = '#/ch/' + id + '/s/' + sec.id;
        a.innerHTML = '<b>' + String(meta.n).padStart(2, '0') + '.' + String(i + 1).padStart(2, '0') + '</b>' + rich(sec.t);
        idxWrap.appendChild(a);
        /* rich() so a section title carrying $math$ typesets in the outline too;
           navigation.js inserts this string as HTML. */
        outlineItems.push({ id: sec.id, label: rich(sec.t), href: '#/ch/' + id + '/s/' + sec.id });
      });
      holder.appendChild(idxWrap);
      var secTitle = document.createElement('div');
      secTitle.className = 'sec-hint';
      holder.appendChild(secTitle);
      // sections
      ch.secs.forEach(function (sec, i) {
        var secEl = document.createElement('section');
        secEl.className = 'blk-h2 anchor';
        secEl.id = 's-' + sec.id;
        var no = document.createElement('span');
        no.className = 'secno';
        no.textContent = String(meta.n).padStart(2, '0') + ' · ' + String(i + 1).padStart(2, '0');
        var h2 = document.createElement('h2');
        /* rich(), not textContent: one section title carries $math$. */
        h2.innerHTML = rich(sec.t);
        var zh2 = document.createElement('span');
        zh2.className = 'zh-dup';
        zh2.innerHTML = rich(lang === 'zh' ? (sec.t.en || '') : (sec.t.zh || ''));
        if (lang === 'zh') h2.appendChild(zh2);
        if (!(sec.narrativeContinuation && (lang === 'en' || sec.localizedContinuationBlocks))) {
          secEl.appendChild(no);
          secEl.appendChild(h2);
        }
        renderBlocks(sec.localizedContinuationBlocks && sec.localizedContinuationBlocks[lang] || (lang === 'en' && sec.englishContinuationBlocks ? sec.englishContinuationBlocks : sec.bl), secEl);
        /* An exercise section gets one calculator of its own, but only when its
           questions are plain lists rather than ['q'] blocks — every quiz
           already carries its own. The title test is anchored, so "Ownership
           closes the pricing problem" is not mistaken for an exercise section. */
        var isExerciseSec = /^\s*(练习|习题)/.test(sec.t.zh || '') ||
                            /^\s*(exercises?|problems?)\b/i.test(sec.t.en || '');
        var hasQuiz = (sec.bl || []).some(function (b) { return b && (b[0] === 'q' || b[0] === 'worked'); });
        if (isExerciseSec && !hasQuiz && SE.Calc && SE.Calc.quizBox) secEl.appendChild(SE.Calc.quizBox());
        // inline continue link
        if (i < ch.secs.length - 1) {
          var nx = document.createElement('a');
          nx.className = 'chip sec-next';
          nx.href = '#/ch/' + id + '/s/' + ch.secs[i + 1].id;
          nx.textContent = L('common.next') + ' →';
          secEl.appendChild(nx);
        }
        reading.appendChild(secEl);
      });
    } else {
      /* guided fallback — no per-section content file yet: orient the reader
         with part context and a transparent guide note (content files are
         drop-in later: adding data/pN.js + <script> makes tier-1 pages). */
      if (!ch.lead || !ch.lead.length) {
        var fbp = document.createElement('p');
        fbp.className = 'lead';
        fbp.textContent = T({ zh: part.zh2 || '', en: part.en2 || '' });
        reading.appendChild(fbp);
      }
      var gnote = document.createElement('div');
      gnote.className = 'callout c-prereq';
      var gl = document.createElement('span');
      gl.className = 'clabel';
      gl.textContent = L('shell.guideBadge');
      var gb = document.createElement('div');
      gb.textContent = L('shell.guideNote');
      gnote.appendChild(gl);
      gnote.appendChild(gb);
      reading.appendChild(gnote);
      if (ch.outline && ch.outline.length) {
        var olH = document.createElement('div');
        olH.className = 'olv-h';
        olH.textContent = L('shell.onThisPage') + ' · ' + L('shell.originalHeading');
        reading.appendChild(olH);
        var ol = document.createElement('ol');
        ol.className = 'olv';
        ch.outline.forEach(function (item) {
          var li = document.createElement('li');
          li.innerHTML = '<span class="zh">' + esc(item[0]) + '</span> <span class="en">' + esc(item[1]) + '</span>';
          ol.appendChild(li);
        });
        reading.appendChild(ol);
      }
    }
    renderBlocks(ch.tail, reading);

    // done control
    var dc = document.createElement('div');
    dc.className = 'done-ctl';
    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.id = 'markRead' + id;
    cb.checked = SE.progress.isRead(id);
    var lbl = document.createElement('label');
    lbl.htmlFor = cb.id;
    lbl.textContent = L('shell.progress') + ' — ' + T(meta.tl || { zh: meta.zh, en: meta.en });
    dc.appendChild(cb);
    dc.appendChild(lbl);
    cb.addEventListener('change', function () {
      if (cb.checked) SE.progress.markRead(id);
    });
    reading.appendChild(dc);

    // prev / next chapter
    var idx = SE_META.chapters.indexOf(meta);
    var pn = document.createElement('div');
    pn.className = 'pn-wrap';
    if (idx > 0) {
      var pv = SE_META.chapters[idx - 1];
      var pa = document.createElement('a');
      pa.className = 'pn';
      pa.href = '#/ch/' + pv.id;
      pa.innerHTML = '<div class="pn-l">' + L('shell.prevChapter') + '</div><div class="pn-t">' + pv.n + '. ' + esc(T({ zh: pv.zh, en: pv.en })) + '</div>';
      pn.appendChild(pa);
    } else {
      var sp = document.createElement('span');
      sp.className = 'pn';
      pn.appendChild(sp);
    }
    if (idx < SE_META.chapters.length - 1) {
      var nx2 = SE_META.chapters[idx + 1];
      var na = document.createElement('a');
      na.className = 'pn next';
      na.href = '#/ch/' + nx2.id;
      na.innerHTML = '<div class="pn-l">' + L('shell.nextChapter') + '</div><div class="pn-t">' + nx2.n + '. ' + esc(T({ zh: nx2.zh, en: nx2.en })) + '</div>';
      pn.appendChild(na);
    }
    reading.appendChild(pn);

    // meta footer
    var mf = document.createElement('div');
    mf.className = 'ch-meta';
    mf.textContent = L('shell.madeFor');
    holder.appendChild(mf);

    // chrome
    SE.math.renderWithin(holder);
    SE.interact.bind(holder, id);
    SE.nav.setOutline(outlineItems, focusSec || null);
    SE.nav.highlight(id);
    SE.progress.setCurrent(id, focusSec || null);
    if (focusSec) {
      setTimeout(function () {
        var el = document.getElementById('s-' + focusSec);
        if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
    trackRead(reading, id);
    document.title = (meta.n + ' · ' + T({ zh: meta.zh, en: meta.en })) + ' — ' + L('shell.brand');
  }

  /* auto-mark a chapter read once its end becomes visible */
  function trackRead(reading, id) {
    var end = reading.lastElementChild;
    if (!end || !('IntersectionObserver' in window)) return;
    try {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && en.intersectionRatio > 0.35) {
            SE.progress.markRead(id);
            io.disconnect();
          }
        });
      }, { rootMargin: '-20% 0px -20% 0px' });
      io.observe(end);
    } catch (e) { /* observer unsupported */ }
  }

  /* ---- home ---- */
  function renderHome() {
    var holder = pageShell('home');
    var U = window.SE_UI.home;
    var hh = document.createElement('div');
    hh.className = 'hero';
    hh.innerHTML =
      '<p class="kicker">' + esc(T(U.kicker)) + '</p>' +
      '<h1>' + esc(U.heroZh) + '<span class="zh-h1">' + esc(U.heroEn) + '</span></h1>' +
      '<p class="lede">' + esc(T(U.lede)) + '</p>' +
      '<div class="h-cta"><a class="btn" href="#/ch/01">' + esc(L('shell.nextChapter')) + ' → Ch 01</a>' +
      '<a class="btn ghost" href="#/map">' + esc(L('shell.map')) + '</a></div>';
    holder.appendChild(hh);

    /* Scale, counted from the chapter data so the numbers can never drift. */
    var SE_P = window.SE_P || {};
    var tally = { vis: 0, q: 0, eq: 0 };
    Object.keys(SE_P).forEach(function (id) {
      var walk = function (bs) {
        (bs || []).forEach(function (b) {
          if (!b || !b.length) return;
          if (b[0] === 'vis') tally.vis++;
          else if (b[0] === 'q' || b[0] === 'worked') tally.q++;
          else if (b[0] === 'eq') tally.eq++;
        });
      };
      var c = SE_P[id];
      walk(c.lead);
      (c.secs || []).forEach(function (s) { walk(s.bl); });
      walk(c.tail);
    });
    var cells = [
      [SE_META.chapters.length, { zh: '章', en: 'chapters' }],
      [SE_META.parts.length, { zh: '个部分', en: 'parts' }],
      [tally.vis, { zh: '张交互图', en: 'interactive figures' }],
      [tally.q, { zh: '道习题', en: 'exercise questions' }],
      [tally.eq, { zh: '个公式', en: 'display formulas' }]
    ];
    var statBox = document.createElement('div');
    statBox.className = 'hero-stats';
    cells.forEach(function (c) {
      var d = document.createElement('div');
      d.className = 'hstat';
      d.innerHTML = '<b>' + c[0] + '</b><span>' + esc(T(c[1])) + '</span>';
      statBox.appendChild(d);
    });
    hh.appendChild(statBox);
    var hn = document.createElement('p');
    hn.className = 'hero-note';
    hn.innerHTML = '<i class="dot"></i>' + esc(T({
      zh: '每道习题都有完整解析，并配有一个能画函数、求导、求积分的科学计算器。',
      en: 'Every exercise has a full worked solution and a scientific calculator that can plot, differentiate, and integrate.'
    }));
    hh.appendChild(hn);

    // progress
    var pct = SE.progress.pct();
    var pc = document.createElement('div');
    pc.className = 'home-sec';
    var ph = document.createElement('h2');
    ph.textContent = L('home.progressTitle');
    var note = document.createElement('p');
    note.className = 'sec-note';
    note.textContent = pct + '% · ' + SE.progress.readCount() + ' / ' + SE_META.chapters.length;
    pc.appendChild(ph);
    pc.appendChild(note);
    var R = 34, C = 2 * Math.PI * R;
    var ring = document.createElement('div');
    ring.className = 'progress-card';
    ring.innerHTML =
      '<div class="progress-ring"><svg width="84" height="84">' +
      '<circle class="ring-bg" cx="42" cy="42" r="' + R + '"></circle>' +
      '<circle class="ring-fg" cx="42" cy="42" r="' + R + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pct / 100)) + '"></circle></svg>' +
      '<div class="ring-txt" data-pct>' + pct + '%</div></div>' +
      '<div class="progress-copy"><b>' + esc(L('home.progressTitle')) + '</b>' +
      '<p>' + esc(T(U.progressSub || { zh: '', en: '' })) + '</p>' +
      '<div class="pb"><i data-pb style="width:' + pct + '%"></i></div></div>';
    pc.appendChild(ring);
    holder.appendChild(pc);

    // story spine
    var st = document.createElement('div');
    st.className = 'home-sec';
    st.innerHTML = '<h2>' + esc(T(U.story.h)) + '</h2><p class="sec-note"></p>';
    var sp2 = document.createElement('p');
    sp2.innerHTML = rich(U.story);
    st.appendChild(sp2);
    holder.appendChild(st);

    // three explainer sections
    [['whatIs', 'b-what'], ['why', 'b-why'], ['red', 'b-red']].forEach(function (pair) {
      var key = pair[0];
      var sec = document.createElement('div');
      sec.className = 'home-sec';
      var h3 = document.createElement('h2');
      h3.textContent = T(U[key].h);
      sec.appendChild(h3);
      var p2 = document.createElement('p');
      p2.innerHTML = rich({ zh: U[key].zh, en: U[key].en });
      sec.appendChild(p2);
      holder.appendChild(sec);
    });

    // learn items
    var lr = document.createElement('div');
    lr.className = 'home-sec';
    var lh = document.createElement('h2');
    lh.textContent = T(U.learn.h);
    lr.appendChild(lh);
    var ul = document.createElement('ul');
    ul.className = 'learning-goals';
    var items = U.learn.items;
    var arr = SE.i18n.lang() === 'zh' ? items.zh : items.en;
    arr.forEach(function (s) {
      var li = document.createElement('li');
      li.innerHTML = rich(s);
      ul.appendChild(li);
    });
    lr.appendChild(ul);
    holder.appendChild(lr);

    // route roadmap
    var rt = document.createElement('div');
    rt.className = 'home-sec';
    var rh = document.createElement('h2');
    rh.textContent = T(U.route);
    rt.appendChild(rh);
    var rn = document.createElement('p');
    rn.className = 'sec-note';
    rn.textContent = T(U.routeNote);
    rt.appendChild(rn);
    var road = document.createElement('div');
    road.className = 'road';
    SE_META.parts.forEach(function (part) {
      var div = document.createElement('div');
      div.className = 'road-part';
      var chs = SE_META.chapters.filter(function (c) { return c.part === part.id; });
      var allDone = chs.every(function (c) { return SE.progress.isRead(c.id); });
      var anyDone = chs.some(function (c) { return SE.progress.isRead(c.id); });
      if (allDone) div.classList.add('done');
      else if (anyDone) div.classList.add('cur');
      var k = document.createElement('div');
      k.className = 'road-k';
      k.innerHTML = '<span class="rp">' + part.id + '</span><h3>' + esc(T({ zh: part.zh, en: part.en })) + '</h3>' +
        '<span class="rt">' + chs[0].n + '–' + chs[chs.length - 1].n + '</span>';
      div.appendChild(k);
      var noteP = document.createElement('p');
      noteP.textContent = T({ zh: part.zh2, en: part.en2 });
      div.appendChild(noteP);
      var chips = document.createElement('div');
      chips.className = 'rchips';
      chs.forEach(function (c) {
        var a = document.createElement('a');
        a.className = 'rchip' + (SE.progress.isRead(c.id) ? ' state-1' : '');
        a.href = '#/ch/' + c.id;
        a.innerHTML = '<b>' + String(c.n).padStart(2, '0') + '</b>' + esc(T({ zh: c.zh, en: c.en }));
        chips.appendChild(a);
      });
      div.appendChild(chips);
      road.appendChild(div);
    });
    rt.appendChild(road);
    holder.appendChild(rt);

    // how to use
    var hu = document.createElement('div');
    hu.className = 'home-sec';
    var hh2 = document.createElement('h2');
    hh2.textContent = T(U.howto.h);
    hu.appendChild(hh2);
    var ul2 = document.createElement('ol');
    var howItems = SE.i18n.lang() === 'zh' ? U.howto.zh : U.howto.en;
    howItems.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      ul2.appendChild(li);
    });
    hu.appendChild(ul2);
    holder.appendChild(hu);

    SE.math.renderWithin(holder);
    SE.nav.setOutline([]);
    SE.nav.highlight(null);
    window.scrollTo(0, 0);
    document.title = L('shell.brand');
  }

  /* ---- course map ---- */
  function renderMap() {
    var holder = pageShell('map-wrap');
    var U = window.SE_UI.map;
    headerFor(holder, { kicker: T(U.kicker), title: U.title, sub: U.intro });
    var lang = SE.i18n.lang();
    // where each step appears (chapter ids); [] = throughout applications
    var locs = [
      ['01', '02'], ['01', '02'], ['01', '02'], ['01', '02'], ['01', '02'],
      ['03', '04'], ['03', '04'], ['05'], ['06'], [], []
    ];
    var pipe = document.createElement('div');
    pipe.className = 'pipe';
    SE_META.pipe[lang].forEach(function (label, i) {
      var step = document.createElement('div');
      step.className = 'pipe-step';
      var ids = locs[i];
      var stepDone = ids.length && ids.every(function (c) { return SE.progress.isRead(c); });
      var cur = !stepDone && ids.length;
      if (stepDone) step.classList.add('done');
      else if (cur) step.classList.add('cur');
      var card = document.createElement('div');
      card.className = 'pipe-card';
      card.innerHTML = '<h3>' + rich(label) + (lang === 'zh' ? '<span class="en2">' + rich(SE_META.pipe.en[i]) + '</span>' : '') + '</h3>' +
        '<p>' + rich(T(U.stepNotes[i])) + '</p>';
      var where = document.createElement('div');
      where.className = 'where';
      var whereBase = ids.length ? ids.map(function (c) {
        var m = SE_META.chapters.filter(function (x) { return x.id === c; })[0];
        return m ? '<a href="#/ch/' + c + '">ch' + m.n + '</a>' : '';
      }).join(' · ') : (lang === 'zh' ? '各应用章 (Ch 7–27)' : 'application chapters (Ch 7–27)');
      where.innerHTML = (ids.length ? '<b>' + esc(L('map.location')) + ': </b>' : '') + whereBase;
      card.appendChild(where);
      step.innerHTML = '<span class="pn">' + (i + 1) + '</span>';
      step.appendChild(card);
      pipe.appendChild(step);
    });
    holder.appendChild(pipe);

    var partsTitle = document.createElement('h2');
    partsTitle.className = 'home-sec';
    partsTitle.style.cssText = 'border-top:0;padding-top:6px';
    partsTitle.innerHTML = esc(T({ zh: '七个部分 · 24 章', en: 'Seven parts · 24 chapters' }));
    holder.appendChild(partsTitle);
    SE_META.parts.forEach(function (part) {
      var ph = document.createElement('div');
      ph.className = 'road-k';
      ph.style.marginTop = '18px';
      ph.innerHTML = '<span class="rp">' + part.id + '</span><h3>' + esc(T({ zh: part.zh, en: part.en })) + '</h3>';
      holder.appendChild(ph);
      var grid = document.createElement('div');
      grid.className = 'map-grid';
      SE_META.chapters.filter(function (c) { return c.part === part.id; }).forEach(function (c) {
        var read = SE.progress.isRead(c.id);
        var cur = (SE.progress.current() || {}).ch === c.id;
        var a = document.createElement('a');
        a.className = 'map-ch' + (read ? ' st-done' : '') + (cur ? ' st-cur' : '');
        a.href = '#/ch/' + c.id;
        a.innerHTML = '<span class="n">' + String(c.n).padStart(2, '0') + '</span><b>' + esc(T({ zh: c.zh, en: c.en })) + '</b>' +
          '<span class="st">' + esc(read ? L('shell.learned') : (cur ? L('shell.read') : L('shell.notRead'))) + '</span>';
        grid.appendChild(a);
      });
      holder.appendChild(grid);
    });

    /* the step notes carry mathematics, so they need the same typesetting pass
       the chapter and notation renderers run; without it rich() only leaves
       empty placeholders where the formulas should be */
    SE.math.renderWithin(holder);
    SE.nav.setOutline([]);
    SE.nav.highlight(null);
    window.scrollTo(0, 0);
    document.title = L('shell.map') + ' — ' + L('shell.brand');
  }

  /* ---- notation ---- */
  function renderWorkflowTools() {
    var holder = pageShell(), appendix = window.SE_UI.workflowTools;
    headerFor(holder, { kicker: T({en:'Appendix C',zh:'附录 C'}), title: appendix.title, sub: appendix.intro });
    var reading = document.createElement('article');
    reading.className = 'reading';
    reading.dataset.appendix = 'workflow-tools';
    renderBlocks(appendix.blocks, reading);
    holder.appendChild(reading);
    SE.math.renderWithin(holder);
    SE.nav.setOutline([]);
    SE.nav.highlight(null);
    window.scrollTo(0, 0);
    document.title = T(appendix.title) + ' — ' + L('shell.brand');
  }

  function finishResourcePage(holder, title, items, focusId) {
    SE.math.renderWithin(holder);
    SE.nav.setOutline(items || [], focusId);
    SE.nav.highlight(null);
    SE.nav.toggleSidebar(false);
    var target = focusId && document.getElementById(focusId);
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo(0, 0);
    document.title = T(title) + ' — ' + L('shell.brand');
  }

  function renderCredits(focusId) {
    var holder = pageShell(), credits = window.SE_CREDITS;
    headerFor(holder, { kicker: L('shell.resourceNav'), title: credits.title });
    var reading = document.createElement('article');
    reading.className = 'reading credits-page';
    reading.dataset.page = 'credits';
    // Authored local HTML preserves the source notes and bibliography markup.
    reading.innerHTML = T(credits.body);
    holder.appendChild(reading);
    finishResourcePage(holder, credits.title, [{
      id: 'bibliography', label: T({en: 'References', zh: '参考文献'}), href: '#/credits/bibliography'
    }], focusId);
  }

  function renderResources(focusId) {
    var holder = pageShell(), resources = window.SE_RESOURCES;
    headerFor(holder, { kicker: L('shell.resourceNav'), title: resources.title, sub: resources.intro });
    var reading = document.createElement('article');
    reading.className = 'reading';
    reading.dataset.page = 'resources';
    holder.appendChild(reading);
    function link(parent, href, label, download) {
      if (!href) return;
      var a = document.createElement('a');
      a.href = T(href); a.textContent = T(label);
      if (download) a.setAttribute('download', '');
      parent.appendChild(a);
      return a;
    }
    var quick = document.createElement('div'); quick.className = 'resource-links';
    link(quick, '../companion/index.html?lang=' + SE.i18n.lang(), L('shell.reader')).className = 'chip';
    link(quick, '../book/Structural_Estimation_in_Microeconomics.pdf', L('shell.bookPdf')).className = 'chip';
    reading.appendChild(quick);
    var outline = [];
    function section(id, title) {
      var section = document.createElement('section'); section.id = id; section.className = 'resource-section';
      var h = document.createElement('h2'); h.textContent = T(title); section.appendChild(h);
      reading.appendChild(section);
      outline.push({id: id, label: T(title), href: '#/resources/' + id});
      return section;
    }
    function paragraph(parent, text) {
      var p = document.createElement('p'); p.textContent = T(text); parent.appendChild(p);
    }
    function links(parent, entries) {
      var list = document.createElement('ul');
      entries.forEach(function (entry) {
        var item = document.createElement('li'); link(item, entry.href, entry.label); list.appendChild(item);
      });
      parent.appendChild(list);
    }
    function code(parent, commands) {
      var pre = document.createElement('pre'), code = document.createElement('code');
      code.textContent = commands; pre.appendChild(code); parent.appendChild(pre);
    }
    var chapters = section('resources-chapters', resources.chapters);
    (window.SE_META.chapters || []).forEach(function (chapter) {
      var record = (window.SE_REPRO || {})[chapter.id];
      if (!record || !record.examples.length) return;
      var group = document.createElement('section');
      group.className = 'resource-chapter'; group.id = 'resources-ch' + chapter.id;
      var h = document.createElement('h3');
      link(h, '#/ch/' + chapter.id, chapter.n + '. ' + T({en: chapter.en, zh: chapter.zh}));
      group.appendChild(h);
      var list = document.createElement('ul'); list.className = 'resource-examples';
      record.examples.forEach(function (example) {
        var item = document.createElement('li'); item.dataset.exampleId = example.example_id;
        var name = document.createElement('code'); name.textContent = example.example_id; item.appendChild(name);
        var row = document.createElement('div');
        var entries = [
          [example.python_source, 'Python'],
          [example.notebook, {en: 'Download notebook', zh: '下载笔记本'}, true],
          [example.generated_data, {en: 'Numerical outputs', zh: '数值输出'}]
        ];
        if (example.data) example.data.split(';').filter(Boolean).forEach(function (path) {
          entries.push([path, {en: 'Input data', zh: '输入数据'}]);
        });
        entries.forEach(function (entry) {
          if (entry[0]) link(row, '../' + entry[0], entry[1], entry[2]).className = 'chip';
        });
        item.appendChild(row); list.appendChild(item);
      });
      group.appendChild(list); chapters.appendChild(group);
    });
    var proofs = section('resources-proofs', resources.proofs);
    paragraph(proofs, resources.proofIntro); links(proofs, resources.proofLinks); code(proofs, resources.proofCommands);
    var reproduce = section('resources-reproduce', resources.reproduce);
    paragraph(reproduce, resources.runIntro); code(reproduce, resources.runCommands); links(reproduce, resources.projectLinks);
    finishResourcePage(holder, resources.title, outline, focusId);
  }

  function renderNotation() {
    var holder = pageShell();
    var U = window.SE_UI.notation;
    headerFor(holder, { kicker: L('shell.notation'), title: U.title, sub: U.intro });
    var tbl = document.createElement('table');
    tbl.className = 'data notation-conventions';
    (U.rows || []).forEach(function (r) {
      var tr = document.createElement('tr');
      var td = document.createElement('td');
      td.innerHTML = rich(r);
      tr.appendChild(td);
      tbl.appendChild(tr);
    });
    holder.appendChild(tbl);
    // glossary table from symbols
    var gh = document.createElement('h2');
    gh.className = 'home-sec';
    gh.style.cssText = 'border-top:0';
    gh.innerHTML = esc(T({ zh: '关键符号速查', en: 'Key symbols at a glance' }));
    holder.appendChild(gh);
    var g2 = document.createElement('table');
    g2.className = 'data';
    Object.keys(SYMS).forEach(function (k) {
      var s = SYMS[k];
      var tr = document.createElement('tr');
      var td1 = document.createElement('td');
      td1.style.cssText = 'white-space:nowrap';
      td1.innerHTML = s.math ? '<span data-d="' + encodeURIComponent(s.math) + '"></span>' : esc(s.glyph || k);
      var td2 = document.createElement('td');
      /* rich(), not esc(): 15 of the 21 symbol definitions contain $…$ and were
         being printed as literal LaTeX. */
      td2.innerHTML = '<b>' + rich(s.name) + '</b> — ' + rich(s.def);
      tr.appendChild(td1);
      tr.appendChild(td2);
      g2.appendChild(tr);
    });
    holder.appendChild(g2);
    SE.math.renderWithin(holder);
    SE.nav.setOutline([]);
    SE.nav.highlight(null);
    window.scrollTo(0, 0);
    document.title = L('shell.notation') + ' — ' + L('shell.brand');
  }

  function render404() {
    var holder = pageShell();
    holder.innerHTML = '<p class="kicker">404</p><h1 class="article-title">' + esc(L('shell.notFound')) + '</h1>';
    SE.nav.setOutline([]);
  }

  /* ================= router ================= */
  function parseHash() {
    var h = (location.hash || '').replace(/^#/, '');
    /* '' is the bare URL; '/' is what the brand logo (href="#/") and the top
       nav produce. Both are the home route — treating '/' as unknown made
       clicking the logo land on "Page not found". */
    if (h === '' || h === '/' || h === '#') return { name: 'home' };
    var m;
    if ((m = h.match(/^\/ch\/(\d{2})\/s\/([\w-]+)$/))) return { name: 'ch', id: m[1], sec: m[2] };
    if ((m = h.match(/^\/ch\/(\d{2})$/))) return { name: 'ch', id: m[1] };
    if (h === '/map') return { name: 'map' };
    if (h === '/notation') return { name: 'notation' };
    if (h === '/appendix/workflow-tools') return { name: 'workflow-tools' };
    if ((m = h.match(/^\/credits(?:\/([A-Za-z0-9_-]+))?$/))) return { name: 'credits', focus: m[1] };
    if ((m = h.match(/^\/resources(?:\/([A-Za-z0-9_-]+))?$/))) return { name: 'resources', focus: m[1] };
    return { name: '404' };
  }
  var lastRoute = null;
  function route() {
    document.querySelectorAll('.worked-exercise').forEach(function (exercise) {
      var details = exercise.querySelector('details.exercise-answer');
      if (details) answerOpen[exercise.dataset.exercise] = details.open;
    });
    var r = parseHash();
    SE.nav.renderTop(r.name === 'home' ? '' : (r.name === 'map' ? '/map' : r.name === 'notation' ? '/notation' : r.id));
    if (r.name === 'home') { renderHome(); lastRoute = r; return; }
    if (r.name === 'map') { renderMap(); lastRoute = r; return; }
    if (r.name === 'notation') { renderNotation(); lastRoute = r; return; }
    if (r.name === 'workflow-tools') { renderWorkflowTools(); lastRoute = r; return; }
    if (r.name === 'credits') { renderCredits(r.focus); lastRoute = r; return; }
    if (r.name === 'resources') { renderResources(r.focus); lastRoute = r; return; }
    if (r.name === 'ch') { renderChapter(r.id, r.sec); lastRoute = r; return; }
    render404(); lastRoute = r;
  }
  SE.app = {
    route: route,
    onProgress: function () {
      // home page live progress refresh
      var cur = parseHash();
      if (cur.name === 'home') { renderHome(); }
    }
  };

  /* ================= chrome & boot ================= */
  var ICONS = {
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.3-4.3"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.4"></circle><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>'
  };
  function iconBtn(id, icon, labelKey) {
    var b = $(id);
    if (!b) return;
    b.innerHTML = ICONS[icon];
    b.setAttribute('aria-label', L(labelKey));
    b.title = L(labelKey);
  }

  function applyTheme(t) {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.setAttribute('data-theme', 'light');
    try { localStorage.setItem('se.theme', t); } catch (e) {}
    iconBtn('btnTheme', t === 'dark' ? 'sun' : 'moon', 'shell.theme');
  }
  function themeFromStore() {
    var s = null;
    try { s = localStorage.getItem('se.theme'); } catch (e) {}
    if (s === 'light' || s === 'dark') return s;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  function refreshChrome() {
    iconBtn('btnSidebar', 'menu', 'shell.menu');
    iconBtn('btnSearch', 'search', 'shell.search');
    iconBtn('btnTheme', document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon', 'shell.theme');
    iconBtn('searchClose', 'close', 'shell.close');
    var bl = $('btnLang');
    if (bl) {
      bl.textContent = 'EN / ZH';
      bl.title = SE.i18n.lang() === 'zh' ? '切换到英文' : 'Switch to Chinese';
    }
    var bi = $('brandName');
    if (bi) bi.textContent = L('shell.brandShort');
    /* site credit lives outside #page, so it has to be refreshed here or it
       would stay Chinese while the rest of the chrome switches */
    var fby = $('sfBy'), fct = $('sfContact');
    if (fby) fby.innerHTML = rich(L('foot.by'));
    if (fct) fct.textContent = L('foot.contact');
  }

  function boot() {
    refreshChrome();
    // theme first so first paint matches preference
    applyTheme(themeFromStore());
    SE.i18n.setLang(SE.i18n.lang()); // applies <html lang> + listeners
    SE.nav.renderSidebar();
    SE.nav.renderTop('');
    SE.search.index();
    SE.ui.refreshProgress();

    // events
    window.addEventListener('hashchange', function () {
      route();
      SE.nav.highlight((parseHash().name === 'ch') ? parseHash().id : null);
    });
    $('btnSidebar').addEventListener('click', function () { SE.nav.toggleSidebar(); });
    $('backdrop').addEventListener('click', function () { SE.nav.toggleSidebar(false); });
    $('btnTheme').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(cur);
      route(); // redraw charts in the new palette
    });
    $('btnLang').addEventListener('click', function () {
      SE.i18n.setLang(SE.i18n.other());
    });
    // search
    var so = $('searchOverlay');
    var searchOrigin = null;
    function openSearch() {
      searchOrigin = document.activeElement;
      so.hidden = false;
      var inp = $('searchInput');
      inp.value = '';
      $('searchResults').innerHTML = '<div class="sr-empty">' + esc(L('shell.searchHint')) + '</div>';
      setTimeout(function () { inp.focus(); }, 30);
    }
    function closeSearch() { so.hidden = true; if (searchOrigin && searchOrigin.isConnected) searchOrigin.focus(); }
    so.addEventListener('keydown', function(ev) {
      if (ev.key !== 'Tab') return;
      var nodes = Array.prototype.slice.call(so.querySelectorAll('input,button,a[href]')).filter(function(n){return !n.disabled && n.getClientRects().length;});
      if (!nodes.length) return;
      var first=nodes[0], last=nodes[nodes.length-1];
      if (ev.shiftKey && document.activeElement===first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement===last) { ev.preventDefault(); first.focus(); }
    });
    $('searchResults').addEventListener('click',function(ev){if(ev.target.closest('a')) closeSearch();});
    $('btnSearch').addEventListener('click', openSearch);
    $('searchClose').addEventListener('click', closeSearch);
    so.addEventListener('click', function (ev) { if (ev.target === so) closeSearch(); });
    $('searchInput').addEventListener('input', function () {
      var q = this.value;
      var box = $('searchResults');
      var hits = SE.search.query(q);
      if (!q.trim()) { box.innerHTML = '<div class="sr-empty">' + esc(L('shell.searchHint')) + '</div>'; return; }
      if (!hits.length) { box.innerHTML = '<div class="sr-empty">' + esc(L('shell.searchEmpty')) + '</div>'; return; }
      var groups = {};
      hits.forEach(function (h) {
        var g = h.item.href.split('/')[2] || 'x';
        (groups[g] = groups[g] || []).push(h);
      });
      var html = '';
      Object.keys(groups).forEach(function (g) {
        var chMeta = SE_META.chapters.filter(function (c) { return c.id === g; })[0];
        var groupTitle = chMeta ? ('Ch ' + chMeta.n + ' · ' + T({ zh: chMeta.zh, en: chMeta.en })) :
          g === 'workflow-tools' ? T({en:'Appendix C',zh:'附录 C'}) : g;
        html += '<div class="sr-group"><div>' + esc(groupTitle) + '</div>';
        groups[g].forEach(function (h) {
          /* the title line can carry $math$ (a section title does); render it
             rather than escaping it, then let renderWithin typeset it below */
          html += '<a class="sr-item" href="' + h.item.href + '"><span class="sn">' + esc(h.item.sn) + '</span><span class="t">' + rich(clipText(h.item.t, 90)) + '</span>' +
            (h.item.ex && h.snipOrig ? '<span class="ex">' + rich(clipText(h.snipOrig, 120)) + '</span>' : '') + '</a>';
        });
        html += '</div>';
      });
      box.innerHTML = html;
      if (SE.math && SE.math.renderWithin) SE.math.renderWithin(box);
    });
    document.addEventListener('keydown', function (ev) {
      var tag = (ev.target.tagName || '').toLowerCase();
      if (ev.key === 'Escape') {
        if (!so.hidden) closeSearch();
        return;
      }
      if (tag === 'input' || tag === 'textarea') return;
      if (ev.key === '/' && !ev.metaKey && !ev.ctrlKey) { ev.preventDefault(); openSearch(); }
      else if (ev.key === 't') { ev.preventDefault(); $('btnTheme').click(); }
      else if (ev.key === 'l' || ev.key === 'L') { ev.preventDefault(); $('btnLang').click(); }
      else if (ev.key === 'm') { location.hash = '#/map'; }
    });
    // close drawer when a chapter is picked
    document.getElementById('sideTree').addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('a')) SE.nav.toggleSidebar(false);
    });
    // reading progress bar
    var rb = $('readbarFill');
    window.addEventListener('scroll', function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (rb) rb.style.width = (p * 100) + '%';
    }, { passive: true });

    SE.i18n.on(function () {
      var activityState = SE.scenarios ? SE.scenarios.capturePage() : [];
      refreshChrome();
      SE.nav.renderSidebar();
      SE.nav.renderTop('');
      SE.ui.refreshProgress();
      route();
      var activityRoute = location.hash;
      // Widget construction is deferred; restore only after the new controls exist.
      setTimeout(function () {
        if (SE.scenarios && location.hash === activityRoute) SE.scenarios.restorePage(activityState);
      }, 0);
    });
    SE.progress.on(function () {
      SE.ui.refreshProgress();
    });

    route();
    // keyboard hint chip
    var hint = document.createElement('kbd');
    hint.className = 'hint';
    hint.textContent = '?';
    document.body.appendChild(hint);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
