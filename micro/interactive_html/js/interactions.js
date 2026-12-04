/* interactions.js — behaviours attached to rendered content:
   progressive derivation steps, quizzes, symbol chips. */
(function () {
  'use strict';
  var SE = window.SE;
  var SYMS = window.SE_SYMS || {};

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---- progressive derivation: reveal rows one at a time ---- */
  function setupDeriv(root) {
    var cards = root.querySelectorAll('.deriv');
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var rows = Array.prototype.slice.call(card.querySelectorAll('.deriv-row'));
        var btn = card.querySelector('.step-btn');
        if (!rows.length || !btn) return;
        rows.forEach(function (r) { r.hidden = false; });
        var k = rows.length, stepping = false;
        var labelNext = btn.getAttribute('data-next') || '▸';
        var labelDone = btn.getAttribute('data-done') || '✓';
        var startLabel = SE.i18n.T({en:'Step through proof',zh:'逐步查看证明'});
        btn.textContent = startLabel;
        var complete = card.querySelector('.proof-complete');
        if (complete) complete.addEventListener('click', function () {
          rows.forEach(function (r) { r.hidden = false; });
          k = rows.length; stepping = false; btn.disabled = false; btn.textContent = startLabel;
        });
        btn.addEventListener('click', function () {
          if (!stepping) {
            rows.forEach(function (r,index) { r.hidden = index > 0; });
            k = 1; stepping = true;
            btn.textContent = labelNext + ' (' + k + SE.i18n.T({en:' of ',zh:'，共 '}) + rows.length + ')';
            return;
          }
          if (k < rows.length) {
            rows[k].hidden = false;
            var m = SE.i18n && SE.i18n.lang ? SE.i18n.lang() : 'en';
            k++;
          }
          if (k >= rows.length) {
            btn.disabled = true;
            btn.textContent = labelDone;
          } else {
            btn.textContent = labelNext + ' (' + k + SE.i18n.T({en:' of ',zh:'，共 '}) + rows.length + ')';
          }
        });
      })(cards[i]);
    }
  }

  /* ---- quizzes ---- */
  function setupQuizzes(root, chapterId) {
    var quizzes = root.querySelectorAll('.quiz');
    var L = SE.i18n ? function (k) { return SE.i18n.L(k); } : function () { return ''; };
    var T = SE.i18n ? function (p) { return SE.i18n.T(p); } : function (p) { return p && p.en; };
    for (var i = 0; i < quizzes.length; i++) {
      (function (qz) {
        var qid = qz.getAttribute('data-qid') || (chapterId + '-q' + i);
        qz.setAttribute('data-qid', qid);
        var opts = qz.querySelectorAll('.qopt');
        var fb = qz.querySelector('.quiz-feedback');
        var reset = qz.querySelector('.quiz-reset');
        for (var j = 0; j < opts.length; j++) {
          (function (opt) {
            opt.addEventListener('click', function () {
              if (qz.classList.contains('done')) return;
              qz.classList.add('done');
              var ok = opt.getAttribute('data-ok') === '1';
              for (var m = 0; m < opts.length; m++) {
                opts[m].disabled = true;
                if (opts[m].getAttribute('data-ok') === '1') opts[m].classList.add('right');
              }
              if (!ok) opt.classList.add('wrong');
              else opt.classList.add('chosen');
              if (fb) {
                var head = el('div', 'fb-h', (ok ? L('quiz.correct') : L('quiz.incorrect')) + ' ' + opt.querySelector('.qkey').textContent);
                var msg = el('div', 'fb-msg');
                msg.innerHTML = opt.getAttribute('data-why') || '';
                SE.math && SE.math.renderWithin && SE.math.renderWithin(msg);
                fb.innerHTML = '';
                fb.appendChild(head);
                fb.appendChild(msg);
                fb.classList.add('show', ok ? 'good' : 'bad');
                fb.setAttribute('aria-live', 'polite');
              }
              SE.progress && SE.progress.quizSet(qid, ok);
              SE.ui && SE.ui.refreshProgress && SE.ui.refreshProgress();
            });
          })(opts[j]);
        }
        if (reset) reset.addEventListener('click', function () {
          qz.classList.remove('done');
          for (var m = 0; m < opts.length; m++) { opts[m].disabled = false; opts[m].classList.remove('right', 'wrong', 'chosen'); }
          if (fb) { fb.innerHTML = ''; fb.classList.remove('show', 'good', 'bad'); }
        });
      })(quizzes[i]);
    }
  }

  /* ---- symbol chips / term popover ---- */
  var pop = document.getElementById('termPop');
  var popTimer = null, hideTimer = null;

  function showPop(chip) {
    var id = chip.getAttribute('data-sym');
    var s = SYMS[id];
    if (!s || !pop) return;
    var L = SE.i18n.L, T = SE.i18n.T;
    pop.innerHTML = '';
    if (s.math) {
      var m = document.createElement('div');
      m.className = 'sym-math';
      m.innerHTML = '<span data-m="' + encodeURIComponent(s.math) + '"></span>';
      pop.appendChild(m);
    }
    pop.appendChild(el('h4', null, T(s.name)));
    /* Use the shared rich() so $…$ in a definition typesets. Setting textContent
       (as el() does) printed the LaTeX source verbatim. */
    var rich = SE.rich || function (p) { return T(p); };
    function para(txt) {
      var p = el('p');
      p.innerHTML = rich(txt);
      return p;
    }
    if (s.def) { pop.appendChild(el('div', 'tp-k', L('sym.def'))); pop.appendChild(para(s.def)); }
    if (s.econ) { pop.appendChild(el('div', 'tp-k', L('sym.econ'))); pop.appendChild(para(s.econ)); }
    if (s.role) { pop.appendChild(el('div', 'tp-k', L('sym.role'))); pop.appendChild(para(s.role)); }
    SE.math.renderWithin(pop);
    pop.hidden = false;
    pop.setAttribute('role','note');
    var r = chip.getBoundingClientRect();
    var width = Math.min(308, window.innerWidth - 16);
    pop.style.width = width + 'px';
    var left = Math.max(8, Math.min(r.left, window.innerWidth - width - 8));
    var height = pop.getBoundingClientRect().height;
    var top = r.bottom + 8;
    if (top + height > window.innerHeight - 8) top = Math.max(8, r.top - height - 8);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }
  function hidePopSoon() { if (pop) pop.hidden = true; }
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape') hidePopSoon();});
  window.addEventListener('scroll',hidePopSoon,{passive:true});

  function setupSymbols(root) {
    if (!pop) return;
    var chips = root.querySelectorAll('.sym[data-sym]');
    for (var i = 0; i < chips.length; i++) {
      (function (c) {
        c.addEventListener('mouseenter', function () {
          clearTimeout(hideTimer); clearTimeout(popTimer);
          popTimer = setTimeout(function () { showPop(c); }, 220);
        });
        c.addEventListener('mouseleave', function () {
          clearTimeout(popTimer);
          hideTimer = setTimeout(hidePopSoon, 160);
        });
        c.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          clearTimeout(hideTimer);
          if (!pop.hidden && pop._for === c) { pop.hidden = true; pop._for = null; return; }
          showPop(c); pop._for = c;
        });
        c.addEventListener('keydown', function (ev) {
          if (ev.key === 'Escape') hidePopSoon();
        });
        c.setAttribute('tabindex', '0');
        c.setAttribute('role', 'button');
      })(chips[i]);
    }
  }
  if (pop) document.addEventListener('click', function (ev) {
    if (!ev.target || !ev.target.closest || !ev.target.closest('.sym')) { pop.hidden = true; pop._for = null; }
  });

  /* ---- master bind ---- */
  SE.interact = {
    bind: function (root, chapterId) {
      if (!root) return;
      setupDeriv(root);
      setupQuizzes(root, chapterId || '');
      setupSymbols(root);
    }
  };
})();
