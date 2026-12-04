/* navigation.js — sidebar part/chapter tree, top nav, right outline, prev/next.
   Markup contract matches css/main.css (.part-group/.part-label/.ch-list …). */
(function () {
  'use strict';
  var SE = window.SE;
  var L = function (k) { return SE.i18n.L(k); };
  var T = function (p) { return SE.i18n.T(p); };
  var $ = function (id) { return document.getElementById(id); };
  var ui = {};

  /* ---------------- sidebar ---------------- */
  function renderSidebar() {
    var tree = $('sideTree');
    if (!tree) return;
    var meta = window.SE_META;
    if (!meta) return;
    var html = '';
    meta.parts.forEach(function (part) {
      var chs = meta.chapters.filter(function (c) { return c.part === part.id; });
      var key = 'se.nav.' + part.id;
      var open = true;
      try { open = localStorage.getItem(key) !== '0'; } catch (e) {}
      var cur = (SE.progress.current() || {}).ch;
      html += '<div class="part-group' + (open ? ' open' : '') + '" data-part="' + part.id + '">' +
        '<button class="part-label" aria-expanded="' + open + '">' +
        '<b class="pn">' + part.id.replace('P', 'P ') + '</b>' +
        '<span class="pt">' + T({ zh: part.zh, en: part.en }) + '</span><span class="chev">›</span></button>' +
        '<ul class="ch-list">';
      chs.forEach(function (c) {
        var read = SE.progress.isRead(c.id);
        var isCur = cur === c.id;
        html += '<li><a href="#/ch/' + c.id + '" data-ch="' + c.id + '"' + (isCur ? ' class="on"' : '') + '>' +
          '<span class="num">' + String(c.n).padStart(2, '0') + '</span>' +
          '<span class="title">' + T({ zh: c.zh, en: c.en }) + '</span>' +
          '<span class="dot' + (read ? ' done' : '') + (isCur ? ' cur' : '') + '"></span></a></li>';
      });
      html += '</ul></div>';
    });
    tree.innerHTML = html;

    tree.querySelectorAll('.part-label').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var g = btn.parentElement;
        var nowOpen = !g.classList.contains('open');
        g.classList.toggle('open', nowOpen);
        btn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        try { localStorage.setItem('se.nav.' + g.getAttribute('data-part'), nowOpen ? '1' : '0'); } catch (e) {}
      });
    });

    /* sidebar footer: learning progress */
    var foot = $('sideFoot');
    if (foot) {
      var pct = SE.progress.pct();
      var total = meta.chapters.length;
      var readN = SE.progress.readCount();
      foot.innerHTML = '<div class="sf">' +
        '<div class="sf-top"><span>' + L('shell.progress') + '</span>' +
        '<b data-pct>' + pct + '%</b></div>' +
        '<div class="sf-sub">' + readN + ' / ' + total + ' ' + L('shell.read') + '</div>' +
        '<div class="pb"><i data-pb style="width:' + pct + '%"></i></div>' +
        '<button class="reset-link" data-reset>' + L('shell.reset') + '</button></div>' +
        '<nav class="sidebar-resources" aria-label="' + L('shell.resourceNav') + '">' +
        '<a href="#/resources">' + L('shell.resources') + '</a>' +
        '<a href="../companion/index.html?lang=' + SE.i18n.lang() + '">' + L('shell.reader') + '</a>' +
        '<a href="../book/Structural_Estimation_in_Microeconomics.pdf">' + L('shell.bookPdf') + '</a>' +
        '<a href="#/credits">' + L('shell.credits') + '</a>' +
        '<button type="button" data-back-top>' + L('shell.backToTop') + '</button></nav>';
      var r = foot.querySelector('[data-reset]');
      if (r) r.addEventListener('click', function () {
        if (window.confirm(L('shell.resetConfirm'))) { SE.progress.reset(); SE.nav.renderSidebar(); SE.ui.refreshProgress(); }
      });
      foot.querySelector('[data-back-top]').addEventListener('click', function () {
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
        SE.nav.toggleSidebar(false);
        var stage = $('stage');
        if (stage) stage.focus({ preventScroll: true });
      });
    }
  }

  function highlight(chId) {
    var links = document.querySelectorAll('#sideTree .ch-list a');
    for (var i = 0; i < links.length; i++) {
      var on = links[i].getAttribute('data-ch') === chId;
      links[i].classList.toggle('on', on);
      var dot = links[i].querySelector('.dot');
      if (dot) { dot.classList.toggle('cur', on); dot.classList.toggle('done', on && SE.progress.isRead(chId)); }
      if (on) {
        var pb = links[i].closest('.part-group');
        if (pb && !pb.classList.contains('open')) { pb.classList.add('open'); }
      }
    }
  }

  /* ---------------- top bar ---------------- */
  function renderTop(route) {
    var nav = $('topNav');
    if (!nav) return;
    var items = [['#/', 'shell.home'], ['#/map', 'shell.map'], ['#/notation', 'shell.notation']];
    nav.innerHTML = '';
    items.forEach(function (it) {
      var a = document.createElement('a');
      a.href = it[0]; a.textContent = L(it[1]);
      var on = it[0] === '#/' ? (route === '' || route === '/') : (route === it[0].slice(1));
      if (on) a.classList.add('on');
      nav.appendChild(a);
    });
    var sh = $('sideHead');
    if (sh) sh.textContent = L('shell.nav');
  }

  /* ---------------- right outline ---------------- */
  function setOutline(items, curId) {
    var box = $('outlineBox');
    if (!box) return;
    if (!items || !items.length) { box.innerHTML = ''; return; }
    var h = '<div class="ol-title">' + L('shell.onThisPage') + '</div>';
    items.forEach(function (it, i) {
      h += '<a class="ol-a' + (it.id === curId ? ' on' : '') + '" href="' + it.href + '"><span class="ol-n">' + String(i + 1).padStart(2, '0') + '</span>' + it.label + '</a>';
    });
    box.innerHTML = h;
  }

  /* ---------------- shared refresh ---------------- */
  ui.refreshProgress = function () {
    var pct = SE.progress.pct();
    var bars = document.querySelectorAll('[data-pb]');
    for (var i = 0; i < bars.length; i++) bars[i].style.width = pct + '%';
    var nums = document.querySelectorAll('[data-pct]');
    for (var j = 0; j < nums.length; j++) nums[j].textContent = pct + '%';
    var dots = document.querySelectorAll('#sideTree .ch-list .dot');
    for (var k = 0; k < dots.length; k++) {
      var a = dots[k].closest('a');
      if (!a) continue;
      dots[k].classList.toggle('done', SE.progress.isRead(a.getAttribute('data-ch')));
    }
    SE.app && SE.app.onProgress && SE.app.onProgress();
  };

  SE.ui = ui;
  SE.nav = {
    renderSidebar: renderSidebar,
    renderTop: renderTop,
    highlight: highlight,
    setOutline: setOutline,
    toggleSidebar: function (force) {
      var body = document.body;
      var open = force !== undefined ? !!force : !body.classList.contains('nav-open');
      body.classList.toggle('nav-open', open);
      var mobile = window.matchMedia('(max-width:1020px)').matches;
      var side = document.getElementById('sidebar'), stage = document.getElementById('stage');
      side.inert = mobile && !open;
      stage.inert = mobile && open;
      document.getElementById('btnSidebar').setAttribute('aria-expanded', String(open));
      if (mobile && open) {
        var first=side.querySelector('a,button'); if(first) first.focus();
      } else if (mobile && side.contains(document.activeElement)) document.getElementById('btnSidebar').focus();
      return open;
    }
  };
  window.addEventListener('resize',function(){SE.nav.toggleSidebar(document.body.classList.contains('nav-open'));});
  document.addEventListener('keydown',function(ev){
    if(!document.body.classList.contains('nav-open') || !window.matchMedia('(max-width:1020px)').matches) return;
    if(ev.key==='Escape') {SE.nav.toggleSidebar(false);document.getElementById('btnSidebar').focus();}
    if(ev.key==='Tab') {
      var nodes=Array.prototype.slice.call(document.getElementById('sidebar').querySelectorAll('a,button')).filter(function(n){return n.getClientRects().length;});
      if(!nodes.length) return;
      if(ev.shiftKey && document.activeElement===nodes[0]) {ev.preventDefault();nodes[nodes.length-1].focus();}
      else if(!ev.shiftKey && document.activeElement===nodes[nodes.length-1]) {ev.preventDefault();nodes[0].focus();}
    }
  });
  SE.nav.toggleSidebar(false);
})();
