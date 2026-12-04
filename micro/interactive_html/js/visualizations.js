/* visualizations.js — deterministic, offline, dependency-free widgets.
   All charts draw into <canvas> (DPR-aware) or styled DOM bars and read
   colours from CSS variables so light/dark both work.

   Widget API: SE.viz.render(name, host, lang, cfg) — host is the .pg-body div.
   Registry below. Widget captions come from the content data (bilingual). */
(function () {
  'use strict';
  var SE = window.SE;
  var T = function (p) { return SE.i18n.T(p); };
  var V = {}; // registry
  var controlId = 0;

  /* ================= plotting utilities ================= */
  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  function col(name, fallback) {
    var v = css(name);
    return v || fallback;
  }
  function canvas(w, h) {
    var cv = document.createElement('canvas');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = h * dpr;
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { cv: cv, ctx: ctx, w: w, h: h };
  }
  function clear(c, bg) {
    c.ctx.clearRect(0, 0, c.w, c.h);
    if (bg) { c.ctx.fillStyle = bg; c.ctx.fillRect(0, 0, c.w, c.h); }
  }
  function fmt(x, d) { return Number(x).toFixed(d == null ? 3 : d); }
  function niceTicks(lo, hi, n) {
    if (!(hi > lo)) hi = lo + 1;
    var span = hi - lo, step = Math.pow(10, Math.floor(Math.log10(span / n)));
    var err = span / n / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var t = [];
    for (var x = Math.ceil(lo / step) * step; x <= hi + 1e-9; x += step) t.push(+x.toFixed(10));
    return t;
  }
  function seeded(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* --- axes/plots: maps math (x0..x1, y0..y1) to rect --- */
  function axes(c, opts) {
    var x0 = opts.x0, x1 = opts.x1, y0 = opts.y0, y1 = opts.y1;
    var pad = opts.pad || { l: 44, r: 12, t: 10, b: 26 };
    var W = c.w - pad.l - pad.r, H = c.h - pad.t - pad.b;
    var mapX = function (x) { return pad.l + (x - x0) / (x1 - x0) * W; };
    var mapY = function (y) { return c.h - pad.b - (y - y0) / (y1 - y0) * H; };
    var ctx = c.ctx;
    ctx.strokeStyle = col('--plot-grid', '#e3e7ec'); ctx.fillStyle = col('--plot-ink', '#333');
    ctx.lineWidth = 1; ctx.font = '10.5px ' + css('--sans') || 'sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    niceTicks(x0, x1, 6).forEach(function (x) {
      ctx.beginPath(); ctx.moveTo(mapX(x), mapY(y0)); ctx.lineTo(mapX(x), mapY(y1)); ctx.stroke();
      ctx.fillStyle = col('--plot-ink', '#333');
      ctx.fillText(fmt(x, 2), mapX(x), mapY(y0) + 4);
    });
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    niceTicks(y0, y1, 5).forEach(function (y) {
      ctx.beginPath(); ctx.moveTo(mapX(x0), mapY(y)); ctx.lineTo(mapX(x1), mapY(y)); ctx.stroke();
      ctx.fillText(fmt(y, 2), pad.l - 6, mapY(y));
    });
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = col('--plot-ink', '#333');
    if (opts.xlabel) ctx.fillText(opts.xlabel, pad.l + W / 2, c.h - 3);
    ctx.save();
    ctx.translate(12, pad.t + H / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
    if (opts.ylabel) ctx.fillText(opts.ylabel, 0, 0);
    ctx.restore();
    return { mapX: mapX, mapY: mapY, W: W, H: H, pad: pad };
  }
  function line(c, A, pts, color, width, dash) {
    if (!pts.length) return;
    var ctx = c.ctx;
    ctx.strokeStyle = color; ctx.lineWidth = width || 1.6; ctx.setLineDash(dash || []);
    ctx.beginPath();
    pts.forEach(function (p, i) {
      var X = A.mapX(p[0]), Y = A.mapY(p[1]);
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    });
    ctx.stroke(); ctx.setLineDash([]);
  }
  function mark(c, A, x, y, color, r) {
    var ctx = c.ctx;
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(A.mapX(x), A.mapY(y), r || 3.4, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1; ctx.stroke();
  }
  function vline(c, A, x, color, dash) {
    var ctx = c.ctx;
    ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.setLineDash(dash || [5, 4]);
    ctx.beginPath(); ctx.moveTo(A.mapX(x), A.mapY(A.pad ? 0 : 0) + (A.mapY(1) - A.mapY(0)));
    ctx.lineTo(A.mapX(x), A.mapY(0));
    ctx.stroke(); ctx.setLineDash([]);
  }
  function legend(c, items, x, y) {
    var ctx = c.ctx;
    ctx.font = '11px ' + css('--sans'); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    var yy = y;
    items.forEach(function (it) {
      ctx.strokeStyle = it.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 16, yy); ctx.stroke();
      ctx.fillStyle = col('--plot-ink', '#333');
      ctx.fillText(it.label, x + 22, yy);
      yy += 15;
    });
  }
  function texRich(s) {
    return String(s).replace(/\$([^$]+)\$/g, function (_, tex) { return mathHtml(tex, tex); });
  }
  function plainTex(s) {
    return String(s).replace(/<[^>]*>/g, '').replace(/\$([^$]+)\$/g, '$1');
  }
  function readout(box, labelHtml, valHtml) {
    var d = document.createElement('div');
    d.className = 'pg-readout';
    d.innerHTML = '<span>' + texRich(labelHtml) + ' <b>' + texRich(valHtml) + '</b></span>';
    box.appendChild(d);
    return d;
  }
  function field(box, labelHtml, min, max, step, val, fn, numeric) {
    var wrap = document.createElement('label');
    wrap.className = 'pg-field';
    wrap.innerHTML = '<span>' + texRich(labelHtml) + '</span><input type="range" min="' + min + '" max="' + max +
      '" step="' + step + '" value="' + val + '"><output></output>';
    var input = wrap.querySelector('input'), out = wrap.querySelector('output');
    input.id = 'model-control-' + (++controlId);
    out.setAttribute('for', input.id);
    var context = document.createElement('small');
    context.className = 'pg-field-range';
    var zh = SE.i18n.lang && SE.i18n.lang() === 'zh';
    context.textContent = (zh ? '基准 ' : 'Baseline ') + val +
      (zh ? '；范围 ' : '; range ') + min + '–' + max;
    wrap.appendChild(context);
    out.textContent = fmt(val, step < 0.05 ? 3 : 2);
    input.addEventListener('input', function () {
      var v = parseFloat(input.value);
      out.textContent = fmt(v, step < 0.05 ? 3 : 2);
      fn(v);
      syncNumeric(input);
    });
    if (numeric) {
      var number = document.createElement('input');number.type='number';number.className='pg-numeric';
      number.setAttribute('aria-label', plainTex(labelHtml));input.numericControl=number;
      var feedback=document.createElement('small');feedback.className='pg-input-feedback';feedback.setAttribute('aria-live','polite');
      input.numericFeedback=feedback;out.hidden=true;wrap.appendChild(number);wrap.appendChild(feedback);
      syncNumeric(input);
      number.addEventListener('input',function(){
        if (!number.value || !number.validity.valid) {
          number.setAttribute('aria-invalid','true');feedback.textContent=T({en:'Enter a valid value from ',zh:'请输入有效数值，范围为 '})+input.min+'–'+input.max;return;
        }
        input.value=number.value;input.dispatchEvent(new Event('input',{bubbles:true}));
      });
    }
    box.appendChild(wrap);
    return input;
  }
  function syncNumeric(input) {
    if (!input.numericControl) return;
    var number=input.numericControl;
    number.min=input.min;number.max=input.max;number.step=input.step;number.value=input.value;
    number.setAttribute('aria-invalid','false');input.numericFeedback.textContent='';
  }
  function btn(box, label, on, fn) {
    var b = document.createElement('button');
    b.className = 'pg-btn' + (on ? ' on' : '');
    b.textContent = label;
    b.addEventListener('click', fn);
    box.appendChild(b);
    return b;
  }
  function plotWidth(parent, maximum) {
    return Math.min(maximum, parent.clientWidth || maximum);
  }
  function resizePlot(c, width) {
    if (c.w === width) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    c.w = width; c.cv.width = width * dpr; c.cv.height = c.h * dpr;
    c.cv.style.width = width + 'px'; c.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function watchPlotWidth(host, redraw) {
    if (!window.ResizeObserver) return;
    var width = host.clientWidth;
    var observer = new ResizeObserver(function () {
      if (!host.isConnected) { observer.disconnect(); return; }
      if (host.clientWidth !== width) { width = host.clientWidth; redraw(); }
    });
    observer.observe(host);
  }
  function panel(parent, w, h, responsive) {
    var d = document.createElement('div');
    d.className = 'pg-canvas';
    d.tabIndex = 0; d.setAttribute('role', 'region');
    d.setAttribute('aria-label', T({en:'Model plot; scroll horizontally if needed',zh:'模型图；必要时可水平滚动'}));
    var c = canvas(responsive ? plotWidth(parent,w) : w, h);
    d.appendChild(c.cv);
    parent.appendChild(d);
    return { d: d, c: c };
  }
  function controls(parent) {
    var d = document.createElement('div');
    d.className = 'pg-controls';
    parent.appendChild(d);
    return d;
  }

  /* ============================================================
     1) curveThroughPoint — Ch1 & Ch3 observational equivalence
        binary logit s(p)=Λ(α−βp), baseline (1, 0.5) ⇒ α=β=k.
     ============================================================ */
  V.curveThroughPoint = function (host, cfg) {
    cfg = cfg || {};
    var lo = cfg.min != null ? cfg.min : 0.25;
    var hi = cfg.max != null ? cfg.max : 2.5;
    var k = 1.0;
    var showFamily = true;
    var p0 = 1, p1 = 2;

    function lam(v) { return 1 / (1 + Math.exp(-v)); }
    function sP(p, kk) { return lam(kk - kk * p); }

    var draw = function () {
      var c = canvas(640, 300);
      host.querySelectorAll('canvas').forEach(function (x) { x.remove(); });
      host.insertBefore(c.cv, host.firstChild);
      clear(c, 'transparent');
      var A = axes(c, { x0: 0.4, x1: 3.4, y0: 0, y1: 1, xlabel: cfg.xl || 'p', ylabel: cfg.yl || 's(p)' });
      if (showFamily) {
        for (var i = 0; i <= 9; i++) {
          var kk = lo + (hi - lo) * i / 9;
          var pts = [];
          for (var px = 0.4; px <= 3.4; px += 0.02) pts.push([px, sP(px, kk)]);
          line(c, A, pts, col('--plot-accent', '#245cc5'), 1, [2, 3]);
        }
        // identified band for the target s(p1)
        var sLo = sP(p1, hi), sHi = sP(p1, lo);
        var ctx = c.ctx;
        ctx.fillStyle = 'rgba(138,100,32,.16)';
        ctx.fillRect(A.mapX(p1) - 7, A.mapY(Math.max(sLo, sHi)), 14, Math.abs(A.mapY(sLo) - A.mapY(sHi)));
      }
      // current structure
      var ptsCur = [];
      for (var px2 = 0.4; px2 <= 3.4; px2 += 0.02) ptsCur.push([px2, sP(px2, k)]);
      line(c, A, ptsCur, col('--plot-accent', '#245cc5'), 2.4);
      // baseline observation
      mark(c, A, p0, 0.5, col('--ok', '#0a7d3c'), 4);
      mark(c, A, p1, sP(p1, k), col('--plot-accent3', '#b5730f'), 4);
      // vertical guides
      var ctx2 = c.ctx;
      ctx2.strokeStyle = col('--plot-grid', '#dfe3e8');
      ctx2.setLineDash([3, 4]);
      ctx2.beginPath(); ctx2.moveTo(A.mapX(p1), A.mapY(0)); ctx2.lineTo(A.mapX(p1), A.mapY(1)); ctx2.stroke();
      ctx2.setLineDash([]);
      legend(c, [
        { color: col('--accent', '#245cc5'), label: cfg.lblCur || 'Λ(α−βp),  α=β=k' },
        { color: col('--ok', '#0a7d3c'), label: 'baseline (p⁰, s=0.5)' },
        { color: col('--plot-accent3', '#b5730f'), label: 'forecast at p¹=2' }
      ], A.pad.l + 6, 14);
      var L = SE.i18n;
      c.cv.setAttribute('role', 'img');
      return A;
    };
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    field(ctl, '$k = \\alpha = \\beta$', lo, hi, 0.05, k, function (v) { k = v; refreshRead(); draw(); });
    btn(ctl, 'L: (0.5, 0.5)', false, function () { k = 0.5; refreshRead(); draw(); });
    btn(ctl, 'H: (2, 2)', false, function () { k = 2; refreshRead(); draw(); });
    btn(ctl, cfg.famOn || 'show admissible family', showFamily, function (b) { showFamily = !showFamily; b.classList.toggle('on'); draw(); });
    var ro = document.createElement('div');
    host.appendChild(ro);
    function refreshRead() {
      var s2 = sP(2, k), r2 = 2 * s2;
      var sLo = sP(2, hi), sHi = sP(2, lo);
      ro.innerHTML = texRich('<div class="pg-readout">' +
        '<span>$s(p^1=2) = $<b>' + fmt(s2, 4) + '</b></span>' +
        '<span>$R(2) = p\\cdot s = $<b>' + fmt(r2, 4) + '</b> (baseline $R(1)=0.5$)</span>' +
        '<span>admissible $s(2) \\in [$' + fmt(Math.min(sLo, sHi), 4) + ', ' + fmt(Math.max(sLo, sHi), 4) + '$]$</span>' +
        '<span style="color:var(--plot-accent3)">' + (cfg.warnMsg || 'two structures, same baseline fit, different counterfactual') + '</span></div>');
    }
    refreshRead();
    draw();
  };

  /* ============================================================
     2) logitFlow — Ch2 utility → exp → normalise → probability (+IIA)
     ============================================================ */
  V.logitFlow = function (host) {
    var v = [0.4, 0.1, -0.6];
    var removed = false;
    var box = document.createElement('div');
    box.className = 'lf';
    host.appendChild(box);
    var ctl = controls(box);
    ['$V_0$', '$V_1$', '$V_2$'].forEach(function (lab, i) {
      field(ctl, lab, -2.5, 2.5, 0.05, v[i], function (x) { v[i] = x; draw(); });
    });
    btn(ctl, 'remove alternative 2 →', removed, function (b) {
      removed = !removed;
      b.classList.toggle('on');
      draw();
    });
    var rows = document.createElement('div');
    rows.className = 'lf-rows';
    host.appendChild(rows);

    function row(title, vals, fmtv, color, exp) {
      var r = document.createElement('div');
      r.className = 'lf-row';
      var head = document.createElement('span');
      head.className = 'lf-t';
      head.innerHTML = texRich(title);
      r.appendChild(head);
      var body = document.createElement('div');
      body.className = 'lf-bars';
      var sum = vals.reduce(function (a, b) { return a + b; }, 0) || 1;
      vals.forEach(function (x) {
        var seg = document.createElement('div');
        seg.className = 'lf-bar';
        var w = Math.max(1.5, 100 * x / sum);
        if (!isFinite(w)) w = 0;
        seg.style.width = w + '%';
        seg.style.background = color;
        seg.textContent = fmtv(x);
        body.appendChild(seg);
      });
      r.appendChild(body);
      rows.appendChild(r);
    }
    function draw() {
      rows.innerHTML = '';
      var maxAbs = Math.max.apply(null, v.map(function (x) { return Math.abs(x); }));
      row('$V_j$', v, function (x) { return x.toFixed(2); }, col('--plot-accent4', '#6b4fa8'), false);
      var act = removed ? [0, 1] : [0, 1, 2];
      var exps = act.map(function (i) { return Math.exp(v[i]); });
      var sum = exps.reduce(function (a, b) { return a + b; }, 0);
      row('$\\exp(V_j)$ $\\to$ share of exp-sum', exps, function (x) { return x.toFixed(3); }, col('--plot-accent2', '#0a7d3c'));
      var P = exps.map(function (x) { return x / sum; });
      // probabilities row
      var fullP = [0, 1, 2].map(function (i) {
        return act.indexOf(i) >= 0 ? Math.exp(v[i]) / sum : 0;
      });
      row('$P_j = \\exp(V_j)/\\sum \\exp$', fullP, function (x) { return x.toFixed(4); }, col('--plot-accent', '#245cc5'));
      var ro = document.createElement('div');
      ro.className = 'pg-readout';
      if (removed) {
        var oddsBefore = Math.exp(v[0] - v[1]);
        ro.innerHTML = texRich('<span>odds $P_0/P_1$ after removal = <b>' + fmt(P[0] / P[1], 4) + '</b> $= \\exp(V_0-V_1)$ — identical to before removal</span>');
      } else {
        ro.innerHTML = texRich('<span>$P_0/P_1 = $<b>' + fmt(P[0] / P[1], 4) + '</b> $\\cdot$ $P_0/P_2 = $<b>' + fmt(P[0] / P[2], 4) + '</b> — independent of the third alternative (IIA)</span>');
      }
      rows.appendChild(ro);
    }
    draw();
  };

  /* ============================================================
     3) gumbelEV — Ch2: EV(0,1) pdf/cdf and the logit difference CDF
     ============================================================ */
  V.gumbelEV = function (host) {
    var vd = 0.6;
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    field(ctl, '$\\Delta V = V_1 - V_0$', -3, 3, 0.05, vd, function (x) { vd = x; draw(); });
    var host2 = document.createElement('div');
    box.appendChild(host2);
    function draw() {
      host2.innerHTML = '';
      var c = canvas(640, 240);
      host2.appendChild(c.cv);
      clear(c, 'transparent');
      var A = axes(c, { x0: -5, x1: 5, y0: 0, y1: 0.45, xlabel: 'ε', ylabel: 'density' });
      var pdfEV = [];
      for (var x = -5; x <= 5; x += 0.03) pdfEV.push([x, Math.exp(-x - Math.exp(-x))]);
      line(c, A, pdfEV, col('--plot-accent', '#245cc5'), 2.2);
      legend(c, [{ color: col('--plot-accent', '#245cc5'), label: 'Type I EV pdf: f(ε)=e^{−ε}e^{−e^{−ε}}' }], A.pad.l + 8, 14);

      var c2 = canvas(640, 200);
      host2.appendChild(c2.cv);
      clear(c2, 'transparent');
      var A2 = axes(c2, { x0: -5, x1: 5, y0: 0, y1: 1, xlabel: 'ΔV', ylabel: 'Pr(choose 1)' });
      var logis = [];
      for (var x2 = -5; x2 <= 5; x2 += 0.03) logis.push([x2, 1 / (1 + Math.exp(-x2))]);
      line(c2, A2, logis, col('--plot-accent2', '#0a7d3c'), 2.4);
      var evCdf = [];
      for (var x3 = -5; x3 <= 5; x3 += 0.03) evCdf.push([x3, Math.exp(-Math.exp(-x3))]);
      line(c2, A2, evCdf, col('--plot-ink', '#555'), 1.2, [3, 3]);
      mark(c2, A2, vd, 1 / (1 + Math.exp(-vd)), col('--plot-accent3', '#b5730f'), 4);
      legend(c2, [
        { color: col('--plot-accent2', '#0a7d3c'), label: 'P = 1/(1+e^{−ΔV})  (logit)' },
        { color: col('--plot-ink', '#555'), label: 'F(ΔV)=exp(−exp(−ΔV))' }
      ], A2.pad.l + 8, 14);
    }
    draw();
  };

  /* ============================================================
     4) shareInversion — Ch2: δⱼ = ln sⱼ − ln s₀
     ============================================================ */
  V.shareInversion = function (host) {
    var s0 = 0.5, s1 = 0.3, s2 = 0.2;
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    field(ctl, '$s_0$ (outside)', 0.05, 0.9, 0.01, s0, function (x) { s0 = x; s1 = Math.min(0.9, Math.max(0.01, s1)); s2 = Math.max(0.01, 1 - s0 - s1); draw(); });
    field(ctl, '$s_1$', 0.01, 0.9, 0.01, s1, function (x) { s1 = x; var rem = 1 - s0 - s1; s2 = Math.max(0.005, rem); if (rem < 0.005) s1 = 1 - s0 - 0.005; draw(); });
    field(ctl, '$s_2$', 0.01, 0.9, 0.01, s2, function (x) { s2 = x; var rem = 1 - s0 - s2; if (rem < 0.005) { s2 = 1 - s0 - 0.005; } s1 = 1 - s0 - s2; draw(); });
    var out = document.createElement('div');
    host.appendChild(out);
    function draw() {
      var tot = s0 + s1 + s2;
      var d1 = Math.log(s1 / s0), d2 = Math.log(s2 / s0);
      var back1 = Math.exp(d1) / (1 + Math.exp(d1) + Math.exp(d2));
      var back0 = 1 / (1 + Math.exp(d1) + Math.exp(d2));
      out.innerHTML = texRich(
        '<div class="bars3"><div class="bar3" style="height:' + (60 * s0) + 'px"><b>' + fmt(s0, 3) + '</b></div>' +
        '<div class="bar3" style="height:' + (60 * s1) + 'px"><b>' + fmt(s1, 3) + '</b></div>' +
        '<div class="bar3" style="height:' + (60 * s2) + 'px"><b>' + fmt(s2, 3) + '</b></div></div>' +
        '<div class="pg-readout"><span>$\\delta_1 = \\log(s_1/s_0) = $<b>' + fmt(d1, 4) + '</b></span>' +
        '<span>$\\delta_2 = \\log(s_2/s_0) = $<b>' + fmt(d2, 4) + '</b></span>' +
        '<span>round-trip $s_1$ from $\\delta$: <b>' + fmt(back1, 4) + '</b>, $s_0$: <b>' + fmt(back0, 4) + '</b></span>' +
        '<span style="color:var(--ink3)">$\\sum s = $' + fmt(tot, 4) + ' — requires $s_j > 0$</span></div>');
    }
    draw();
  };

  /* ============================================================
     5) mnlPrices — Ch2/Ch6 counterfactual price path (illustrative)
        Pⱼ(m) as the price of alternative 1 is multiplied by m.
     ============================================================ */
  V.mnlPrices = function (host) {
    // browser-side illustration using the textbook's simulated MNL design
    var beta = [0.57, -0.30, 0.91, -1.06]; // ASC1, ASC2, quality, price
    var pbase = [1.0, 1.4, 1.8];
    var q = [0.30, -0.55, 0.90];
    var m = 1.1;
    function util(mult) {
      return [0, 1, 2].map(function (j) {
        var x = [j === 1 ? 1 : 0, j === 2 ? 1 : 0, q[j], pbase[j] * (j === 1 ? mult : 1)];
        return beta[0] * x[0] + beta[1] * x[1] + beta[2] * x[2] + beta[3] * x[3];
      });
    }
    function probs(mult) {
      var v = util(mult);
      var mx = Math.max.apply(null, v);
      var e = v.map(function (x) { return Math.exp(x - mx); });
      var s = e.reduce(function (a, b) { return a + b; }, 0);
      return e.map(function (x) { return x / s; });
    }
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    field(ctl, 'price multiplier $m$ (on alt. 1)', 0.5, 3, 0.02, m, function (x) { m = x; draw(); });
    var panels = document.createElement('div');
    host.appendChild(panels);
    function draw() {
      panels.innerHTML = '';
      var c = canvas(640, 270);
      panels.appendChild(c.cv);
      clear(c, 'transparent');
      var A = axes(c, { x0: 0.5, x1: 3, y0: 0, y1: 0.9, xlabel: 'm', ylabel: 'share / receipts' });
      var series = [[0, col('--plot-accent', '#245cc5')], [1, col('--plot-accent2', '#0a7d3c')], [2, col('--plot-accent3', '#b5730f')]];
      var curves = series.map(function (sx) { return { pts: [], color: sx[1], j: sx[0] }; });
      var R = [];
      for (var mm = 0.5; mm <= 3.001; mm += 0.01) {
        var p = probs(mm);
        curves.forEach(function (cv) { cv.pts.push([mm, p[cv.j]]); });
        R.push([mm, p[1] * mm * pbase[1]]);
      }
      curves.forEach(function (cv) { line(c, A, cv.pts, cv.color, 2.2); });
      line(c, A, R, '#b0643a', 2.2, [1, 0]);
      // guide markers at m=1 and m=2
      [1, 2].forEach(function (mm2) {
        var ctx = c.ctx;
        ctx.strokeStyle = col('--plot-grid', '#ccc'); ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(A.mapX(mm2), A.mapY(0)); ctx.lineTo(A.mapX(mm2), A.mapY(0.9)); ctx.stroke();
        ctx.setLineDash([]);
      });
      legend(c, [
        { color: col('--plot-accent', '#245cc5'), label: 'P₀(m)' },
        { color: col('--plot-accent2', '#0a7d3c'), label: 'P₁(m)' },
        { color: col('--plot-accent3', '#b5730f'), label: 'P₂(m)' },
        { color: '#b0643a', label: 'expected receipts R₁(m) = P₁·m·p₁' }
      ], A.pad.l + 6, 16);
      var p = probs(m);
      var r1 = p[1] * m * pbase[1];
      var cs = (Math.log([0, 1, 2].map(function (j) { var u = util(m); return Math.exp(u[j]); }).reduce(function (a, b) { return a + b; }, 0)) -
        Math.log([0, 1, 2].map(function (j) { var u = util(1); return Math.exp(u[j]); }).reduce(function (a, b) { return a + b; }, 0))) / (1.06);
      var ro = document.createElement('div');
      ro.className = 'pg-readout';
      ro.innerHTML = texRich('<span>$P_1$ at $m=1$: <b>' + fmt(probs(1)[1], 4) + '</b></span>' +
        '<span>$P_1(' + fmt(m, 2) + ') = $<b>' + fmt(p[1], 4) + '</b></span>' +
        '<span>$R_1(' + fmt(m, 2) + ') = $<b>' + fmt(r1, 4) + '</b></span>' +
        '<span>$\\Delta$ log-sum $CS \\approx $<b>' + fmt(cs, 4) + '</b> ($\\div -\\beta_p$)</span>' +
        '<span style="color:var(--ink3)">illustrative browser run of the textbook MNL design — not a reproduction of its tables</span>');
      panels.appendChild(ro);
    }
    draw();
  };

  /* ============================================================
     6) likelihood1D — Ch4: slices of the log-likelihood (binary logit)
     ============================================================ */
  V.likelihood1D = function (host) {
    var N = 120;
    var seed = 20260831;
    var alpha0 = 0.9, beta0 = -1.25;
    var alpha = 0.9, beta = -1.25;
    var xs = [], ys = [];
    function genData() {
      var rnd = seeded(seed);
      xs = []; ys = [];
      for (var i = 0; i < 900; i++) {
        var p = 0.4 + 2.2 * rnd();
        var pr = 1 / (1 + Math.exp(-(alpha0 + beta0 * p)));
        var y = rnd() < pr ? 1 : 0;
        xs.push(p); ys.push(y);
      }
    }
    genData();
    function llk(a, b, n) {
      var s = 0;
      for (var i = 0; i < n; i++) {
        var pr = 1 / (1 + Math.exp(-(a + b * xs[i])));
        pr = Math.max(1e-12, Math.min(1 - 1e-12, pr));
        s += ys[i] ? Math.log(pr) : Math.log(1 - pr);
      }
      return s / n;
    }
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    field(ctl, 'sample size $N$', 20, 900, 10, N, function (x) { N = x; draw(); });
    btn(ctl, 'new sample (new seed)', false, function () { seed = (seed + 101) % 100000; genData(); draw(); });
    var panels = document.createElement('div');
    host.appendChild(panels);
    function draw() {
      panels.innerHTML = '';
      // data scatter
      var c1 = canvas(320, 170);
      panels.appendChild(c1.cv);
      clear(c1, 'transparent');
      var A1 = axes(c1, { x0: 0.3, x1: 2.7, y0: -0.15, y1: 1.15, xlabel: 'price p' });
      var ctx = c1.ctx;
      for (var i = 0; i < N; i++) {
        ctx.fillStyle = ys[i] ? col('--plot-accent', '#245cc5') : 'rgba(140,150,160,.85)';
        ctx.beginPath(); ctx.arc(A1.mapX(xs[i]), A1.mapY(ys[i] ? 0.93 : 0.07), 1.7, 0, 7); ctx.fill();
      }
      var truth = [];
      for (var p2 = 0.3; p2 <= 2.7; p2 += 0.02) truth.push([p2, 1 / (1 + Math.exp(-(alpha0 + beta0 * p2)))]);
      line(c1, A1, truth, col('--plot-accent2', '#0a7d3c'), 1.6, [4, 3]);
      var l2 = document.createElement('div');
      l2.style.cssText = 'font:11px var(--sans);color:var(--ink2);padding:4px 2px';
      l2.textContent = '▲ = chose alternative 1 · true curve in green';
      panels.appendChild(l2);

      // alpha slice (beta fixed at true)
      var c2 = canvas(320, 170);
      panels.appendChild(c2.cv);
      clear(c2, 'transparent');
      var A2 = axes(c2, { x0: -1.2, x1: 3, y0: -2.2, y1: 0, xlabel: 'α', ylabel: 'mean log-lik' });
      var pa = [];
      var bestA = 0, bestV = -1e9;
      for (var a = -1.2; a <= 3.001; a += 0.01) {
        var val = llk(a, beta0, N);
        pa.push([a, val]);
        if (val > bestV) { bestV = val; bestA = a; }
      }
      line(c2, A2, pa, col('--plot-accent', '#245cc5'), 2.2);
      mark(c2, A2, bestA, bestV, col('--ok', '#0a7d3c'), 3.6);
      vline2(c2, A2, alpha0);
      function vline2(c, A, x) {
        var ctx = c.ctx;
        ctx.strokeStyle = col('--plot-grid', '#bbb'); ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(A.mapX(x), A.mapY(-2.2)); ctx.lineTo(A.mapX(x), A.mapY(0)); ctx.stroke();
        ctx.setLineDash([]);
      }
      var c3 = canvas(320, 170);
      panels.appendChild(c3.cv);
      clear(c3, 'transparent');
      var A3 = axes(c3, { x0: -2.6, x1: 0.4, y0: -2.2, y1: 0, xlabel: 'β', ylabel: '' });
      var pb = [];
      var bestB = 0, bestVB = -1e9;
      for (var b = -2.6; b <= 0.4; b += 0.01) {
        var valb = llk(alpha0, b, N);
        pb.push([b, valb]);
        if (valb > bestVB) { bestVB = valb; bestB = b; }
      }
      line(c3, A3, pb, col('--plot-accent3', '#b5730f'), 2.2);
      mark(c3, A3, bestB, bestVB, col('--ok', '#0a7d3c'), 3.6);
      var ro = document.createElement('div');
      ro.className = 'pg-readout';
      ro.innerHTML = texRich('<span>$\\operatorname{argmax}$ along $\\alpha$-slice $\\approx$ <b>' + fmt(bestA, 3) + '</b> (true ' + fmt(alpha0, 2) + ')</span>' +
        '<span>$\\operatorname{argmax}$ along $\\beta$-slice $\\approx$ <b>' + fmt(bestB, 3) + '</b> (true ' + fmt(beta0, 2) + ')</span>' +
        '<span>mean log-lik at true $\\theta$: <b>' + fmt(llk(alpha0, beta0, N), 4) + '</b></span>');
      panels.appendChild(ro);
    }
    draw();
  };

  /* ============================================================
     7) extremum — Ch4: Q(θ) vs noisy Q_N(θ), uniform gap shrinks
     ============================================================ */
  V.extremum = function (host) {
    var N = 60;
    var th0 = 1.0;
    function noiseFn(x) {
      // deterministic smooth pseudo-random path on [0,2]
      var rnd = seeded(20260831);
      var s = 0;
      for (var j = 1; j <= 7; j++) {
        var a = rnd() * 2 - 1, ph = rnd() * 6.28;
        s += a * Math.cos(j * x + ph) / (j * j);
      }
      return s;
    }
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    field(ctl, 'sample size N', 4, 600, 1, N, function (x) { N = x; draw(); });
    var panels = document.createElement('div');
    host.appendChild(panels);
    function Q(th) { return (th - th0) * (th - th0); }
    function QN(th) { return Q(th) + noiseFn(th) / Math.sqrt(N); }
    function draw() {
      panels.innerHTML = '';
      var c = canvas(640, 260);
      panels.appendChild(c.cv);
      clear(c, 'transparent');
      var A = axes(c, { x0: -0.4, x1: 2.4, y0: 0, y1: 1.6, xlabel: 'θ', ylabel: 'criterion' });
      var ptsQ = [], ptsN = [];
      for (var x = -0.4; x <= 2.4; x += 0.01) { ptsQ.push([x, Q(x)]); ptsN.push([x, QN(x)]); }
      line(c, A, ptsQ, col('--plot-ink', '#666'), 1.8, [2, 2]);
      line(c, A, ptsN, col('--plot-accent', '#245cc5'), 2.2);
      // argmin of sample
      var bm = 0, bv = 1e9;
      for (var x2 = -0.4; x2 <= 2.4; x2 += 0.001) { var v = QN(x2); if (v < bv) { bv = v; bm = x2; } }
      mark(c, A, th0, 0, col('--ok', '#0a7d3c'), 3.4);
      mark(c, A, bm, QN(bm), col('--plot-accent3', '#b5730f'), 3.4);
      legend(c, [
        { color: col('--plot-ink', '#666'), label: 'Q(θ) (population)' },
        { color: col('--plot-accent', '#245cc5'), label: 'Q_N(θ) = Q(θ) + noise/√N' },
        { color: col('--ok', '#0a7d3c'), label: 'θ₀' },
        { color: col('--plot-accent3', '#b5730f'), label: 'argmin Q_N' }
      ], A.pad.l + 6, 16);
      var ro = document.createElement('div');
      ro.className = 'pg-readout';
      var sup = 0;
      for (var x3 = -0.4; x3 <= 2.4; x3 += 0.005) sup = Math.max(sup, Math.abs(QN(x3) - Q(x3)));
      ro.innerHTML = texRich('<span>$\\operatorname{argmin}\\, Q_N \\approx$ <b>' + fmt(bm, 3) + '</b> ($\\theta_0=$' + fmt(th0, 1) + ')</span>' +
        '<span>$\\sup_\\theta |Q_N - Q| = $<b>' + fmt(sup, 4) + '</b> $\\to 0$ as $N$ grows (uniform convergence)</span>');
      panels.appendChild(ro);
    }
    draw();
  };

  /* ============================================================
     8) contraction — Ch5/10: V' = a + κV  — residual & error
     ============================================================ */
  function mathHtml(tex, fallback) {
    return window.katex ? window.katex.renderToString(tex, {throwOnError: false}) : fallback;
  }
  function affineCheckpoint(kappa, iteration) {
    if (!(kappa >= 0 && kappa < 1) || !Number.isInteger(iteration) || iteration < 0)
      throw new RangeError('A contraction requires 0 <= kappa < 1 and an integer iteration >= 0.');
    var residual = Math.pow(kappa, iteration), fixed = 1 / (1 - kappa);
    return {value: fixed * (1 - residual), fixed: fixed, residual: residual,
      error: residual / (1 - kappa), bound: residual / (1 - kappa)};
  }
  function ccpCell(k, n) {
    if (!Number.isInteger(k) || !Number.isInteger(n) || n < 1 || k < 0 || k > n)
      throw new RangeError('Counts require integers 0 <= k <= n and n >= 1.');
    var probability = k / n, z = 1.96, denominator = 1 + z * z / n;
    var center = (probability + z * z / (2 * n)) / denominator;
    var half = z / denominator * Math.sqrt(probability * (1 - probability) / n + z * z / (4 * n * n));
    return {probability: probability, logOdds: k === 0 ? -Infinity : k === n ? Infinity : Math.log(k / (n - k)),
      amplification: k === 0 || k === n ? Infinity : 1 / (probability * (1 - probability)),
      wilson: [k === 0 ? 0 : Math.max(0, center - half), k === n ? 1 : Math.min(1, center + half)]};
  }
  V.contraction = function (host) {
    var kap = 0.85, iteration = 12, timer = null;
    var box = document.createElement('div'); host.appendChild(box);
    var question = document.createElement('p');
    question.innerHTML = texRich(T({en: 'Predict how a larger contraction modulus changes the iterations needed for a given value error. Here $T(V) = 1 + \\kappa V$, $V_0 = 0$; payoffs and the starting value stay fixed.',
      zh: '先预测：收缩系数增大后，达到同一价值误差需要的迭代次数如何变化？此处 $T(V) = 1 + \\kappa V$，$V_0 = 0$；收益与初始值保持不变。'}));
    box.appendChild(question);
    var ctl = controls(box);
    function pause() { if (timer !== null) { clearInterval(timer); timer = null; } }
    field(ctl, T({en:'$\\kappa$ (contraction modulus)',zh:'$\\kappa$（收缩系数）'}), 0.4, 0.97, 0.01, kap, function (x) { pause(); kap = x; draw(); }, true);
    var iterationControl = field(ctl, T({en:'iteration $n$',zh:'迭代次数 $n$'}), 0, 40, 1, iteration, function (x) { pause(); iteration = Math.round(x); draw(); }, true);
    function setIteration(n) {
      iteration = n; iterationControl.value = String(n); syncNumeric(iterationControl);
      var output = iterationControl.parentElement && iterationControl.parentElement.querySelector('output');
      if (output) output.textContent = String(n); draw();
    }
    btn(ctl, T({en:'Step',zh:'单步'}), false, function () { pause(); setIteration(Math.min(40, iteration + 1)); });
    btn(ctl, T({en:'Run',zh:'运行'}), false, function () {
      pause();
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setIteration(40); return; }
      timer = setInterval(function () {
        if (!host.isConnected || iteration >= 40) { pause(); return; }
        setIteration(iteration + 1);
      }, 200);
    });
    btn(ctl, T({en:'Pause',zh:'暂停'}), false, pause);
    btn(ctl, T({en:'Restart at n = 0',zh:'从 n = 0 重新开始'}), false, function () { pause(); setIteration(0); });
    var panels = document.createElement('div'); panels.className='pg-canvas'; host.appendChild(panels);
    function draw() {
      panels.innerHTML = '';
      var c = canvas(plotWidth(panels,640), 260); panels.appendChild(c.cv); clear(c, 'transparent');
      var A = axes(c, { x0: 0, x1: 40, y0: Math.min(-6, Math.floor(40 * Math.log10(kap))), y1: 2,
        xlabel: T({en:'iteration n',zh:'迭代次数 n'}), ylabel: T({en:'log₁₀ error and residual',zh:'误差与残差的 log₁₀ 值'}) });
      var err = [], res = [];
      for (var n = 0; n <= 40; n++) {
        var state = affineCheckpoint(kap, n);
        err.push([n, Math.log10(state.error)]); res.push([n, Math.log10(state.residual)]);
      }
      line(c, A, err, col('--plot-accent', '#245cc5'), 2.2);
      line(c, A, res, col('--plot-accent2', '#0a7d3c'), 2.2, [4, 3]);
      legend(c, [
        {color:col('--plot-accent','#245cc5'),label:T({en:'log₁₀ true error',zh:'真实误差的 log₁₀ 值'})},
        {color:col('--plot-accent2','#0a7d3c'),label:T({en:'log₁₀ Bellman residual',zh:'Bellman 残差的 log₁₀ 值'})}
      ], A.pad.l + 6, 16);
      var state = affineCheckpoint(kap, iteration), baseline = affineCheckpoint(0.85, iteration);
      mark(c, A, iteration, Math.log10(state.error), col('--plot-accent','#245cc5'));
      var ro = document.createElement('div'); ro.className = 'pg-readout'; ro.setAttribute('aria-live','polite');
      ro.innerHTML = '<span>' + mathHtml('V^*=\\frac{1}{1-\\kappa}', 'Fixed value') + ' = <b>' + fmt(state.fixed,4) + '</b></span>' +
        '<span>' + texRich(T({en:'residual at $n = $',zh:'迭代残差，$n = $'})) + iteration + ': <b>' + fmt(state.residual,6) + '</b></span>' +
        '<span>' + mathHtml('|V_n-V^*|\\leq\\frac{r_n}{1-\\kappa}', 'Value error bound') + ' = <b>' + fmt(state.bound,6) + '</b></span>';
      panels.appendChild(ro);
      var comparison = document.createElement('p'); comparison.className = 'model-checkpoint';
      comparison.dataset.iteration = String(iteration); comparison.dataset.value = String(state.value);
      comparison.dataset.residual = String(state.residual); comparison.dataset.bound = String(state.bound);
      comparison.innerHTML = texRich(T({en:'At this iteration, the value is ',zh:'本次迭代的价值为 '}) + fmt(state.value,6) +
        T({en:'. With the baseline $\\kappa = 0.85$ at the same iteration, the value error is ',zh:'。在相同迭代次数下，基准 $\\kappa = 0.85$ 的价值误差为 '}) + fmt(baseline.error,6) +
        T({en:'. The bound equals the error in this affine example. Both curves use its analytical recurrence; this identity explains the stopping rule but does not prove the general theorem.',
          zh:'。在这个仿射例子中，误差界恰好等于真实误差。两条曲线均由解析递推式计算；这个等式解释停止规则，一般定理的证明仍需收缩条件。'}));
      panels.appendChild(comparison);
    }
    draw();
    watchPlotWidth(host,draw);
  };

  /* ============================================================
     9) fdError — Ch5: truncation vs rounding in finite differences
     ============================================================ */
  V.fdError = function (host) {
    var box = document.createElement('div');
    host.appendChild(box);
    var c = canvas(640, 250);
    box.appendChild(c.cv);
    clear(c, 'transparent');
    var M = 2, eta = 1e-9;
    var A = axes(c, { x0: -8.5, x1: 0.5, y0: -16, y1: 0, xlabel: 'log₁₀ h', ylabel: 'log₁₀ error' });
    var trunc = [], round = [], tot = [];
    for (var lh = -8.5; lh <= 0.5; lh += 0.02) {
      var h = Math.pow(10, lh);
      var e1 = Math.log10((M / 6) * h * h);
      var e2 = Math.log10(eta / h);
      var et = Math.log10((M / 6) * h * h + eta / h);
      trunc.push([lh, e1]); round.push([lh, e2]); tot.push([lh, et]);
    }
    line(c, A, trunc, col('--plot-ink', '#777'), 1.5, [4, 3]);
    line(c, A, round, col('--plot-ink', '#777'), 1.5, [4, 3]);
    line(c, A, tot, col('--plot-accent', '#245cc5'), 2.4);
    var hopt = Math.pow(3 * eta / M, 1 / 3);
    var eopt = Math.log10((M / 6) * hopt * hopt + eta / hopt);
    mark(c, A, Math.log10(hopt), eopt, col('--plot-accent3', '#b5730f'), 4);
    legend(c, [
      { color: col('--plot-accent', '#245cc5'), label: 'total error (M/6)h² + η/h' },
      { color: col('--plot-ink', '#777'), label: 'truncation (M/6)h²  ·  rounding η/h' },
      { color: col('--plot-accent3', '#b5730f'), label: 'optimal h* ≈ (3η/M)^{1/3}' }
    ], A.pad.l + 8, 20);
    var ro = document.createElement('div');
    ro.className = 'pg-readout';
    ro.innerHTML = texRich('<span>$h^* = $' + fmt(hopt, 6) + '</span><span style="color:var(--plot-accent3)">a smaller step is not always a better derivative</span>');
    box.appendChild(ro);
  };

  /* ============================================================
     10) blpDiversion — Ch7: random coefficients and the missing
         substitution matrix. Reproduces the book's simulated lab:
         outside share 0.30, inside (0.25, 0.25, 0.20), x = (0, 1, 1.25),
         and a 0.6 utility-unit fall in Product 2's mean utility.
         R = 8000 deterministic midpoint normal quantiles.
     ============================================================ */
  V.blpDiversion = function (host) {
    var XC = [0, 0, 1, 1.25];     // the outside option carries no characteristic
    var TGT = [0.30, 0.25, 0.25, 0.20];
    var outsideLabel = T({ en: 'outside', zh: '外部选项' });
    var LBL = [outsideLabel, 'P1  x=0', 'P2  x=1', 'P3  x=1.25'];
    var R = 8000;
    var NU = [], i;

    function invNormCdf(p) {
      var a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239];
      var b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
      var c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
      var d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
      var pl = 0.02425, ph = 1 - pl, q, r;
      if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
      if (p > ph) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
      q = p - 0.5; r = q * q;
      return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    }
    for (i = 0; i < R; i++) NU.push(invNormCdf((i + 0.5) / R));

    function shares(delta, sigma) {
      var s = [0, 0, 0, 0], u = [0, 0, 0, 0], e = [0, 0, 0, 0];
      var t, k, v, mx, den;
      for (t = 0; t < R; t++) {
        v = NU[t]; mx = -Infinity;
        for (k = 0; k < 4; k++) { u[k] = delta[k] + sigma * XC[k] * v; if (u[k] > mx) mx = u[k]; }
        den = 0;
        for (k = 0; k < 4; k++) { e[k] = Math.exp(u[k] - mx); den += e[k]; }
        for (k = 0; k < 4; k++) s[k] += e[k] / den;
      }
      for (k = 0; k < 4; k++) s[k] /= R;
      return s;
    }
    /* Berry contraction: the mean utility vector that reproduces the targets */
    function invert(sigma) {
      var delta = [Math.log(TGT[0]), Math.log(TGT[1]), Math.log(TGT[2]), Math.log(TGT[3])];
      var it, j, s, res, next, cand;
      for (it = 0; it < 3000; it++) {
        s = shares(delta, sigma); res = 0; next = [0, 0, 0, 0];
        for (j = 0; j < 4; j++) {
          cand = delta[j] + Math.log(TGT[j]) - Math.log(s[j]);
          if (Math.abs(cand - delta[j]) > res) res = Math.abs(cand - delta[j]);
          next[j] = cand;
        }
        delta = next;
        if (res < 1e-13) break;
      }
      return delta;
    }

    var sigma = 1.5, shift = -0.6, cache = {};
    function deltas(sig) {
      var key = sig.toFixed(3);
      if (!cache[key]) cache[key] = invert(sig);
      return cache[key];
    }
    /* change in shares (percentage points) when P2's mean utility moves */
    function changes(sig, sh) {
      var d0 = deltas(sig), s0 = shares(d0, sig);
      var d1 = d0.slice(); d1[2] += sh;
      var s1 = shares(d1, sig), out = [], j;
      for (j = 0; j < 4; j++) out.push((s1[j] - s0[j]) * 100);
      return out;
    }

    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    var p = panel(box, 640, 220);
    var out = document.createElement('div');
    host.appendChild(out);

    field(ctl, T({ en: '$\\sigma$ (random-coefficient SD)', zh: '$\\sigma$（随机系数标准差）' }), 0, 2, 0.1, sigma, function (v) { sigma = v; draw(); });
    field(ctl, T({ en: '$\\Delta u_2$ (change in P2 mean utility)', zh: '$\\Delta u_2$（产品2的均值效用变化）' }), -1.2, 0, 0.05, shift, function (v) { shift = v; draw(); });

    function draw() {
      var ref = changes(0, shift), cur = changes(sigma, shift);
      var c = p.c, ctx = c.ctx;
      var W = c.w, H = c.h, padL = 44, padR = 14, padT = 14, padB = 36;
      var allv = ref.concat(cur);
      var m = Math.max(1, Math.max(Math.abs(Math.min.apply(null, allv)), Math.abs(Math.max.apply(null, allv)))) * 1.18;
      var lo = -m, hi = m;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var Y = function (v) { return padT + plotH * (hi - v) / (hi - lo); };
      clear(c, null);
      ctx.strokeStyle = col('--plot-grid', '#e3e7ec'); ctx.lineWidth = 1;
      [-10, -5, 0, 5].forEach(function (v) {
        if (v < lo || v > hi) return;
        var y = Math.round(Y(v)) + 0.5;
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      });
      var zero = Math.round(Y(0)) + 0.5;
      ctx.strokeStyle = col('--plot-ink', '#555');
      ctx.beginPath(); ctx.moveTo(padL, zero); ctx.lineTo(W - padR, zero); ctx.stroke();
      var ink = col('--plot-ink', '#333');
      ctx.fillStyle = ink; ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'right';
      [-10, -5, 0, 5].forEach(function (v) {
        if (v < lo || v > hi) return;
        ctx.fillText((v > 0 ? '+' : '') + v, padL - 6, Y(v) + 3.5);
      });
      var groupW = plotW / 4, bw = Math.min(30, groupW * 0.3);
      ctx.textAlign = 'center';
      for (var j = 0; j < 4; j++) {
        var cx = padL + groupW * (j + 0.5);
        var yRef = Y(ref[j]), yCur = Y(cur[j]);
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = col('--plot-ink', '#888');
        ctx.fillRect(cx - bw - 2, Math.min(zero, yRef), bw, Math.abs(yRef - zero));
        ctx.globalAlpha = 1;
        ctx.fillStyle = (j === 2) ? col('--plot-accent2', '#0a7d3c') : col('--plot-accent', '#245cc5');
        ctx.fillRect(cx + 2, Math.min(zero, yCur), bw, Math.abs(yCur - zero));
        ctx.fillStyle = ink;
        ctx.fillText(LBL[j], cx, H - padB + 15);
        ctx.fillText(fmt(cur[j], 2), cx, H - padB + 29);
      }
      out.innerHTML = texRich(
        '<div class="pg-readout">' +
        '<span>$\\sigma = $<b>' + fmt(sigma, 1) + '</b> · $\\Delta u_2 = $<b>' + fmt(shift, 2) + '</b></span>' +
        '<span>' + outsideLabel + ' <b>' + fmt(cur[0], 2) + '</b> · P1 <b>' + fmt(cur[1], 2) + '</b> · P2 <b>' + fmt(cur[2], 2) + '</b> · P3 <b>' + fmt(cur[3], 2) + '</b> ' + T({ en: 'percentage points', zh: '个百分点' }) + '</span>' +
        '<span style="color:var(--ink3)">' + T({ en: 'faded bars = homogeneous logit ($\\sigma = 0$): ', zh: '浅色柱：同质 Logit（$\\sigma = 0$）；' }) + outsideLabel + ' ' + fmt(ref[0], 2) + ' · P1 ' + fmt(ref[1], 2) + ' · P2 ' + fmt(ref[2], 2) + ' · P3 ' + fmt(ref[3], 2) + '</span>' +
        '<span style="color:var(--ink3)">' + T({ en: 'Both models match the baseline shares. The bars compare share changes at the current settings.', zh: '两个模型均匹配基准份额。柱形比较当前设置下的份额变化。' }) + '</span>' +
        '</div>');
    }
    draw();
  };

  /* ============================================================
     11) auctionInversion — Ch8: equilibrium bidding and the exact
         Guerre-Perrigne-Vuong inversion in the n-bidder uniform
         independent-private-values teaching model.
         b = (n-1)/n v ; G_n(b) = n/(n-1) b ; g_n(b) = n/(n-1),
         so the inversion returns v exactly at every interior bid.
     ============================================================ */
  V.auctionInversion = function (host) {
    var n = 4, v = 0.40;
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    var p = panel(box, 640, 240);
    var out = document.createElement('div');
    host.appendChild(out);

    function Gn(b) { return n / (n - 1) * b; }
    function gn() { return n / (n - 1); }

    field(ctl, 'bidders $n$', 2, 8, 1, n, function (x) { n = Math.round(x); draw(); });
    field(ctl, 'value $v$', 0.02, 1, 0.01, v, function (x) { v = x; draw(); });

    function draw() {
      var c = p.c, ctx = c.ctx;
      var W = c.w, H = c.h, padL = 46, padR = 16, padT = 16, padB = 34;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var X = function (x) { return padL + plotW * x; };
      var Y = function (y) { return padT + plotH * (1 - y); };
      clear(c, null);

      ctx.strokeStyle = col('--plot-grid', '#e3e7ec'); ctx.lineWidth = 1;
      var g;
      for (g = 0; g <= 1.0001; g += 0.25) {
        ctx.beginPath(); ctx.moveTo(padL, Y(g) + 0.5); ctx.lineTo(W - padR, Y(g) + 0.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(g) + 0.5, padT); ctx.lineTo(X(g) + 0.5, H - padB); ctx.stroke();
      }

      var ink = col('--plot-ink', '#333');
      ctx.fillStyle = ink; ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (t) { ctx.fillText(t.toFixed(1), padL - 6, Y(t) + 3.5); });
      ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (t) { ctx.fillText(t.toFixed(1), X(t), H - padB + 15); });
      ctx.fillText('private value v', padL + plotW / 2, H - 5);

      /* 45-degree value line */
      if (ctx.setLineDash) ctx.setLineDash([4, 3]);
      ctx.strokeStyle = col('--plot-ink', '#888'); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(1), Y(1)); ctx.stroke();

      /* equilibrium bid line b = (n-1)/n v */
      ctx.strokeStyle = col('--plot-accent', '#245cc5'); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(1), Y((n - 1) / n)); ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);
      ctx.lineWidth = 1;

      /* the shading gap at the current value */
      var b = (n - 1) / n * v;
      ctx.strokeStyle = col('--plot-accent2', '#0a7d3c'); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(v), Y(b)); ctx.lineTo(X(v), Y(v)); ctx.stroke();
      ctx.fillStyle = col('--plot-accent2', '#0a7d3c');
      ctx.beginPath(); ctx.arc(X(v), Y(b), 4, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 1;

      var G = Gn(b), gg = gn(), rec = b + G / ((n - 1) * gg);
      out.innerHTML = texRich('<div class="pg-readout">' +
        '<span>$n = $<b>' + n + '</b> $\\cdot$ $v = $<b>' + fmt(v, 2) + '</b></span>' +
        '<span>equilibrium bid $b = \\frac{n-1}{n} v = $<b>' + fmt(b, 4) + '</b></span>' +
        '<span>shading $v - b = $<b>' + fmt(v - b, 4) + '</b></span>' +
        '<span>$G_n(b) = $<b>' + fmt(G, 4) + '</b> $\\cdot$ $g_n(b) = $<b>' + fmt(gg, 4) + '</b></span>' +
        '<span>GPV inversion $b + \\frac{G_n}{(n-1)g_n} = $<b>' + fmt(rec, 4) + '</b></span>' +
        '<span style="color:var(--ink3)">the recovery is an algebraic identity here, not a numerical coincidence; the axes are in normalized units</span>' +
        '</div>');
    }
    draw();
  };

  /* ============================================================
     12) entryCorrespondence — Ch9: the PSNE correspondence of the two-firm
         complete-information entry game, pi_i = a_i (kappa_i - Delta a_-i
         + eps_i). Each grid cell is classified by TESTING all four profiles'
         unilateral-deviation inequalities, not by a hard-coded region formula,
         so the map stays correct if the payoff function is changed.
     ============================================================ */
  V.entryCorrespondence = function (host) {
    var k1 = 0.20, k2 = 0.20, D = 1.00;
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    var p = panel(box, 560, 380);
    var out = document.createElement('div');
    host.appendChild(out);

    field(ctl, '$\\kappa_1$', -1.0, 1.0, 0.05, k1, function (x) { k1 = x; draw(); });
    field(ctl, '$\\kappa_2$', -1.0, 1.0, 0.05, k2, function (x) { k2 = x; draw(); });
    field(ctl, '$\\Delta$', 0.20, 1.40, 0.05, D, function (x) { D = x; draw(); });

    var LO = -1.4, HI = 1.4, N = 96;

    /* Enumerate all four profiles and keep those satisfying every
       unilateral-deviation inequality. */
    function psne(e1, e2) {
      var set = [], K = [k1, k2], E = [e1, e2];
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (a) {
        var ok = true;
        for (var i = 0; i < 2; i++) {
          var other = a[1 - i];
          var enterPay = K[i] - D * other + E[i];
          var here = a[i] ? enterPay : 0;
          var dev = a[i] ? 0 : enterPay;
          if (here < dev - 1e-12) ok = false;
        }
        if (ok) set.push('' + a[0] + a[1]);
      });
      return set;
    }

    var COLORS = {
      '00': '#e8ebef',
      '10': '#9dc0dc',
      '01': '#b7d6c4',
      '11': '#cfd6dd',
      '10|01': '#d9a05b',
      '01|10': '#d9a05b'
    };

    function draw() {
      var c = p.c, ctx = c.ctx, W = c.w, H = c.h;
      var pad = 34, side = Math.min(W, H) - 2 * pad;
      var x0 = (W - side) / 2, y0 = (H - side) / 2;
      clear(c, null);
      var counts = {}, cell = side / N;
      for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
          var e1 = LO + (HI - LO) * (i + 0.5) / N;
          var e2 = HI - (HI - LO) * (j + 0.5) / N;
          var key = psne(e1, e2).join('|');
          counts[key] = (counts[key] || 0) + 1;
          ctx.fillStyle = COLORS[key] || '#c0c4c9';
          ctx.fillRect(x0 + i * cell, y0 + j * cell, cell + 0.5, cell + 0.5);
        }
      }
      ctx.strokeStyle = col('--plot-ink', '#333'); ctx.lineWidth = 1;
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, side, side);
      var ink = col('--plot-ink', '#333');
      ctx.fillStyle = ink; ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ε₁ →', x0 + side / 2, y0 + side + 20);
      ctx.save(); ctx.translate(x0 - 16, y0 + side / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('ε₂ →', 0, 0); ctx.restore();
      ctx.textAlign = 'left';
      [['(0,0)', '00'], ['(1,0)', '10'], ['(0,1)', '01'], ['(1,1)', '11'], ['(1,0)+(0,1) multiplicity', '10|01']].forEach(function (row, r) {
        var ly = y0 + 12 + r * 15;
        ctx.fillStyle = COLORS[row[1]] || '#c0c4c9';
        ctx.fillRect(x0 + 6, ly - 8, 10, 10);
        ctx.fillStyle = ink;
        ctx.fillText(row[0], x0 + 22, ly);
      });
      var tot = N * N, mult = (counts['10|01'] || 0) / tot;
      out.innerHTML = texRich('<div class="pg-readout">' +
        '<span>$\\kappa = ($' + fmt(k1, 2) + ', ' + fmt(k2, 2) + '$) \\cdot \\Delta = $<b>' + fmt(D, 2) + '</b></span>' +
        '<span>multiplicity rectangle: $' + fmt(-k1, 2) + ' \\le \\varepsilon_1 \\le ' + fmt(D - k1, 2) + '$ $\\cdot$ $' + fmt(-k2, 2) + ' \\le \\varepsilon_2 \\le ' + fmt(D - k2, 2) + '$</span>' +
        '<span>multiplicity share of plotted area: <b>' + fmt(mult, 3) + '</b></span>' +
        '<span style="color:var(--ink3)">rectangle edges are $-\\kappa_i \\le \\varepsilon_i \\le \\Delta - \\kappa_i$; every cell is classified by testing all four profiles, so no region is hard-coded</span>' +
        '</div>');
    }
    draw();
  };

  /* ============================================================
     13) busReplacement — Ch10: the 30-state Rust-style bus-engine
         replacement model solved by value iteration. It isolates the
         continuation-value mechanism: at high mileage replacement is still
         worse on current payoff, yet becomes likely because resetting to
         state zero improves the continuation value.
         Verified against the chapter's reported numbers at cost 4.0
         (x=0: -3.5992 / 0.0266 ; x=29: +1.5883 / 0.8304 ; 525 sweeps).
     ============================================================ */
  V.busReplacement = function (host) {
    var NR = 30, beta = 0.95, cost = 4.0;
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    var p = panel(box, 640, 320);
    var out = document.createElement('div');
    host.appendChild(out);

    field(ctl, 'replacement cost', 2.4, 5.6, 0.2, cost, function (x) { cost = x; draw(); });

    function solve() {
      var V = new Array(NR), i;
      for (i = 0; i < NR; i++) V[i] = 0;
      var it = 0, res = 0;
      for (; it < 20000; it++) {
        var nV = new Array(NR), mx = 0;
        for (i = 0; i < NR; i++) {
          var nx = i + 1 < NR ? i + 1 : NR - 1;
          var a = -0.08 * i + beta * V[nx];
          var b = -cost + beta * V[0];
          var m = a > b ? a : b;
          nV[i] = m + Math.log(Math.exp(a - m) + Math.exp(b - m));
          var d = Math.abs(nV[i] - V[i]); if (d > mx) mx = d;
        }
        V = nV; res = mx;
        if (res < 1e-12) { it++; break; }
      }
      var rows = [];
      for (i = 0; i < NR; i++) {
        var nx2 = i + 1 < NR ? i + 1 : NR - 1;
        var v0 = -0.08 * i + beta * V[nx2];
        var v1 = -cost + beta * V[0];
        rows.push({
          x: i,
          cur: (-cost) - (-0.08 * i),
          diff: v1 - v0,
          p1: 1 / (1 + Math.exp(v0 - v1))
        });
      }
      return { rows: rows, it: it, res: res };
    }

    function draw() {
      var s = solve(), rows = s.rows;
      var c = p.c, ctx = c.ctx, W = c.w, H = c.h;
      var padL = 46, padR = 14, padT = 14, padB = 46;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var lo = -cost - 0.6, hi = 2.0, span = hi - lo;
      var X = function (x) { return padL + plotW * x / (NR - 1); };
      var Y = function (v) { return padT + plotH * (hi - v) / span; };
      clear(c, null);

      ctx.strokeStyle = col('--plot-grid', '#e3e7ec'); ctx.lineWidth = 1;
      [-4, -3, -2, -1, 0, 1, 2].forEach(function (g) {
        if (g < lo || g > hi) return;
        ctx.beginPath(); ctx.moveTo(padL, Y(g) + 0.5); ctx.lineTo(W - padR, Y(g) + 0.5); ctx.stroke();
      });
      /* zero line = indifference */
      ctx.strokeStyle = col('--plot-ink', '#999');
      ctx.beginPath(); ctx.moveTo(padL, Y(0) + 0.5); ctx.lineTo(W - padR, Y(0) + 0.5); ctx.stroke();

      var ink = col('--plot-ink', '#333');
      ctx.fillStyle = ink; ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'right';
      [-4, -2, 0, 2].forEach(function (g) { if (g >= lo && g <= hi) ctx.fillText(g.toFixed(0), padL - 6, Y(g) + 3.5); });
      ctx.textAlign = 'center';
      [0, 10, 20, 29].forEach(function (g) { ctx.fillText(g, X(g), H - padB + 16); });
      ctx.fillText('mileage state x', padL + plotW / 2, H - 6);

      /* replacement probability as bars on the lower band */
      var band = 40;
      rows.forEach(function (r) {
        ctx.fillStyle = col('--plot-accent3', '#c9a227');
        ctx.fillRect(X(r.x) - 3, H - padB - 2, 6, -band * r.p1);
      });

      /* current payoff difference (dashed) */
      if (ctx.setLineDash) ctx.setLineDash([4, 3]);
      ctx.strokeStyle = col('--plot-ink', '#888'); ctx.lineWidth = 1.5;
      ctx.beginPath();
      rows.forEach(function (r, i) { i ? ctx.lineTo(X(r.x), Y(r.cur)) : ctx.moveTo(X(r.x), Y(r.cur)); });
      ctx.stroke();

      /* choice-specific value difference (solid) */
      if (ctx.setLineDash) ctx.setLineDash([]);
      ctx.strokeStyle = col('--plot-accent', '#245cc5'); ctx.lineWidth = 2;
      ctx.beginPath();
      rows.forEach(function (r, i) { i ? ctx.lineTo(X(r.x), Y(r.diff)) : ctx.moveTo(X(r.x), Y(r.diff)); });
      ctx.stroke();

      /* mark the crossing */
      var cross = null;
      rows.forEach(function (r) { if (!cross && r.diff >= 0) cross = r; });
      if (cross) {
        ctx.fillStyle = col('--plot-accent2', '#0a7d3c');
        ctx.beginPath(); ctx.arc(X(cross.x), Y(cross.diff), 4, 0, Math.PI * 2); ctx.fill();
      }

      var r0 = rows[0], r29 = rows[NR - 1];
      out.innerHTML = texRich('<div class="pg-readout">' +
        '<span>$\\beta = $<b>' + fmt(beta, 2) + '</b> $\\cdot$ replacement cost = <b>' + fmt(cost, 2) + '</b> $\\cdot$ value iteration: <b>' + s.it + '</b> sweeps, residual ' + (s.res).toExponential(2) + '</span>' +
        '<span>$x = 0$ : current diff <b>' + fmt(r0.cur, 4) + '</b> $\\to$ choice-specific diff <b>' + fmt(r0.diff, 4) + '</b> $\\cdot$ $p_1 = $<b>' + fmt(r0.p1, 4) + '</b></span>' +
        '<span>$x = 29$ : current diff <b>' + fmt(r29.cur, 4) + '</b> $\\to$ choice-specific diff <b>' + fmt(r29.diff, 4) + '</b> $\\cdot$ $p_1 = $<b>' + fmt(r29.p1, 4) + '</b></span>' +
        (cross ? '<span>continuation value overturns the current comparison from state <b>' + cross.x + '</b></span>' : '') +
        '<span style="color:var(--ink3)">dashed = current payoff difference $u_1 - u_0$ ; solid = choice-specific value difference $v_1 - v_0$ ; gold bars = replacement probability $p_1(x)$</span>' +
        '</div>');
    }
    draw();
  };

  /* ============================================================
     14) oddsAmplification — Ch12: the Hotz-Miller inversion applied to a
         sparse cell. Delta v = log(p/(1-p)) has local derivative 1/(p(1-p)),
         so the same probability error becomes a much larger value-difference
         error near the boundary. Default cell = the chapter's last mileage bin
         (3 replacements in 27 decisions).
         Verified against the text: p=0.1111 -> -2.0794 ;
         Wilson [0.0385, 0.2806] -> transformed [-3.2173, -0.9416].
     ============================================================ */
  V.oddsAmplification = function (host) {
    var k = 3, n = 27, Z = 1.96;
    var box = document.createElement('div');
    host.appendChild(box);
    var ctl = controls(box);
    var p = panel(box, 640, 300, true);
    var out = document.createElement('div');
    host.appendChild(out);

    var kControl = field(ctl, T({en:'replacements k',zh:'更换次数 k'}), 0, n, 1, k, function (x) { k = Math.round(x); draw(); }, true);
    field(ctl, T({en:'decisions n',zh:'决策次数 n'}), 1, 200, 1, n, function (x) { n = Math.round(x); k = Math.min(k,n); kControl.max = String(n); kControl.value = String(k); syncNumeric(kControl); draw(); }, true);

    function logit(q) { return Math.log(q / (1 - q)); }
    function wilson() { return ccpCell(k,n).wilson; }

    function draw() {
      resizePlot(p.c, plotWidth(box,640));
      var c = p.c, ctx = c.ctx, W = c.w, H = c.h;
      var padL = 50, padR = 16, padT = 14, padB = 36;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var YMAX = 7;
      var X = function (q) { return padL + plotW * q; };
      var Y = function (v) { return padT + plotH * (YMAX - v) / (2 * YMAX); };
      clear(c, null);

      var ink = col('--plot-ink', '#333');
      ctx.strokeStyle = col('--plot-grid', '#e3e7ec'); ctx.lineWidth = 1;
      [-6, -3, 0, 3, 6].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(padL, Y(v) + 0.5); ctx.lineTo(W - padR, Y(v) + 0.5); ctx.stroke();
      });
      ctx.strokeStyle = col('--plot-ink', '#999');
      ctx.beginPath(); ctx.moveTo(padL, Y(0) + 0.5); ctx.lineTo(W - padR, Y(0) + 0.5); ctx.stroke();

      /* the Wilson band, drawn behind the curve */
      var w = wilson();
      ctx.fillStyle = col('--accent-soft', '#eaf0fa');
      ctx.fillRect(X(w[0]), padT, Math.max(1, X(w[1]) - X(w[0])), plotH);

      /* Delta v(p) with clipping to the plot window */
      ctx.strokeStyle = col('--plot-accent', '#245cc5'); ctx.lineWidth = 2;
      ctx.beginPath();
      var started = false;
      for (var i = 0; i <= 400; i++) {
        var q = 0.001 + (0.998) * i / 400;
        var v = logit(q);
        if (v < -YMAX || v > YMAX) { started = false; continue; }
        if (!started) { ctx.moveTo(X(q), Y(v)); started = true; } else { ctx.lineTo(X(q), Y(v)); }
      }
      ctx.stroke();
      ctx.lineWidth = 1;

      /* markers */
      function dot(q, cls) {
        var v = logit(q);
        if (v < -YMAX) v = -YMAX;
        if (v > YMAX) v = YMAX;
        ctx.fillStyle = col(cls, '#0a7d3c');
        ctx.beginPath(); ctx.arc(X(q), Y(v), 4, 0, Math.PI * 2); ctx.fill();
      }
      dot(0.5, '--plot-ink');
      var ph = k / n;
      if (ph > 0 && ph < 1) dot(ph, '--plot-accent2');
      dot(w[0], '--plot-accent2'); dot(w[1], '--plot-accent2');

      ctx.fillStyle = ink; ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'right';
      [-6, -3, 0, 3, 6].forEach(function (v) { ctx.fillText(String(v), padL - 6, Y(v) + 3.5); });
      ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (q) { ctx.fillText(q.toFixed(1), X(q), H - padB + 15); });
      ctx.fillText(T({en:'replacement probability p',zh:'更换概率 p'}), padL + plotW / 2, H - 5);

      var state = ccpCell(k,n);
      if (kControl.parentElement) {
        kControl.parentElement.querySelector('output').textContent = String(k);
        kControl.parentElement.querySelector('small').textContent = T({en:'Baseline 3; range 0–',zh:'基准 3；范围 0–'}) + n;
      }
      function extended(x) { return x === -Infinity ? '−∞' : x === Infinity ? '+∞' : fmt(x,4); }
      out.dataset.probability = String(ph); out.dataset.logOdds = String(state.logOdds);
      out.dataset.lower = String(w[0]); out.dataset.upper = String(w[1]);
      out.innerHTML = '<div class="pg-readout" aria-live="polite">' +
        texRich('<span>$k = $<b>' + k + '</b>; $n = $<b>' + n + '</b>; ') + mathHtml('\\widehat p=\\frac{k}{n}', 'p estimate') + ' = <b>' + fmt(ph,4) + '</b></span>' +
        '<span>' + mathHtml('\\widehat{\\Delta v}=\\log\\left(\\frac{\\widehat p}{1-\\widehat p}\\right)', 'Log odds') + ' = <b>' + extended(state.logOdds) + '</b></span>' +
        '<span>' + texRich(T({en:'Approximate 95% Wilson interval for $p$: ',zh:'$p$ 的近似 95% Wilson 区间：'})) + '[' + fmt(w[0],4) + ', ' + fmt(w[1],4) + '] ' + texRich('$\\to$') + ' ' +
        T({en:'log-odds interval ',zh:'对数几率区间 '}) + '[' + extended(logit(w[0])) + ', ' + extended(logit(w[1])) + ']</span>' +
        '<span>' + mathHtml('\\frac{1}{p(1-p)}','Local sensitivity') + ' = <b>' + (isFinite(state.amplification) ? fmt(state.amplification,1) : '+∞') + '</b></span></div>';
      var explanation = document.createElement('p');
      explanation.innerHTML = texRich(ph === 0 || ph === 1 ? T({en:'The empirical probability is at a boundary. Finite log-odds inversion and a finite local derivative are unavailable; the displayed infinities are limits. Wilson endpoints are kept at zero or one without smoothing.',
        zh:'样本概率位于边界，无法作有限的对数几率反演，也不存在有限的局部导数。图中的无穷大表示极限；Wilson 端点保留零或一，没有平滑处理。'}) :
        T({en:'The same small probability error is amplified by the displayed derivative. The shaded interval uses the binomial-cell Wilson calculation with $z = 1.96$; it is a teaching approximation for the repeated bus decisions, not a bus-level dependence adjustment. Other model quantities stay fixed.',
          zh:'同样大小的概率误差会按所示导数放大。阴影区间使用 $z = 1.96$ 的二项单元 Wilson 计算；在公交车重复决策中，它是教学近似，没有调整车辆内相关性。其他模型量保持不变。'}));
      out.appendChild(explanation);

    }
    draw();
    watchPlotWidth(host,draw);
  };

  /* ============================================================
     15) dsgeIRF — Ch22 §2. The small-scale New Keynesian model in
         log-linear form:
             IS      x_t = E_t x_{t+1} − (1/γ)(i_t − E_t π_{t+1})
             NKPC    π_t = β E_t π_{t+1} + κ x_t,
                     κ = (1−θ)(1−βθ)/θ   (Calvo slope, linear production)
             Taylor  i_t = ρ_i i_{t−1} + (1−ρ_i)(φ_π π_t + φ_y x_t) + ε_t
         The perfect-foresight impulse response to a one-time monetary
         shock is the solution of a linear system with terminal x=π=0,
         solved here by Gauss–Jordan. This finite terminal-boundary solve is not an infinite-horizon
         rational-expectations determinacy test.
     ============================================================ */
  V.dsgeIRF = function (host, cfg) {
    cfg = cfg || {};
    var beta = 0.99, gamma = 1, phiPi = 1.5, phiY = 0.125, rhoI = 0.7, theta = 0.75;
    var horizon = 40, shock = 1;           /* 1 unit = 100 bp quarterly innovation */

    function kappaOf(th) { return (1 - th) * (1 - beta * th) / th; }

    function solve() {
      var k = kappaOf(theta), n = 3 * (horizon + 1), i;
      var A = [], b = new Float64Array(n);
      for (i = 0; i < n; i++) A.push(new Float64Array(n));
      function ix(t, j) { return 3 * t + j; }
      for (var t = 0; t <= horizon; t++) {
        var rI = ix(t, 0);
        A[rI][ix(t, 0)] += 1; A[rI][ix(t, 2)] += 1 / gamma;
        if (t + 1 <= horizon) { A[rI][ix(t + 1, 0)] -= 1; A[rI][ix(t + 1, 1)] -= 1 / gamma; }
        var rP = ix(t, 1);
        A[rP][ix(t, 1)] += 1; A[rP][ix(t, 0)] -= k;
        if (t + 1 <= horizon) A[rP][ix(t + 1, 1)] -= beta;
        var rT = ix(t, 2);
        A[rT][ix(t, 2)] += 1;
        A[rT][ix(t, 0)] -= (1 - rhoI) * phiY;
        A[rT][ix(t, 1)] -= (1 - rhoI) * phiPi;
        if (t - 1 >= 0) A[rT][ix(t - 1, 2)] -= rhoI;
        b[rT] = (t === 0 ? shock : 0);
      }
      for (var col = 0; col < n; col++) {
        var piv = col;
        for (var r2 = col + 1; r2 < n; r2++) if (Math.abs(A[r2][col]) > Math.abs(A[piv][col])) piv = r2;
        if (Math.abs(A[piv][col]) < 1e-13) return null;
        var tA = A[col]; A[col] = A[piv]; A[piv] = tA;
        var tb = b[col]; b[col] = b[piv]; b[piv] = tb;
        var d = A[col][col];
        for (var c1 = col; c1 < n; c1++) A[col][c1] /= d;
        b[col] /= d;
        for (var r3 = 0; r3 < n; r3++) {
          if (r3 === col) continue;
          var f = A[r3][col];
          if (!f) continue;
          for (var c2 = col; c2 < n; c2++) A[r3][c2] -= f * A[col][c2];
          b[r3] -= f * b[col];
        }
      }
      var out = { x: [], pi: [], i: [] };
      for (t = 0; t <= horizon; t++) { out.x.push(b[ix(t, 0)]); out.pi.push(b[ix(t, 1)]); out.i.push(b[ix(t, 2)]); }
      return out;
    }

    var cv = panel(host, 640, 300);
    var ctl = controls(host);
    var ro = document.createElement('div');
    host.appendChild(ro);

    function draw() {
      clear(cv.c, col('--bg2', '#f4f3f2'));
      var sol = solve();
      ro.innerHTML = '';
      if (!sol) {
        var A0 = axes(cv.c, { x0: 0, x1: horizon, y0: -1.2, y1: 1.2, xlabel: 'quarters after the shock', ylabel: 'response' });
        legend(cv.c, [{ color: col('--plot-accent3', '#b5730f'), label: 'singular terminal-boundary system at φ_π = ' + phiPi.toFixed(2) }], A0.pad.l + 8, 16);
        readout(ro, 'Terminal-boundary solve', 'The finite linear system is singular at these settings.');
        return;
      }
      var lo = 0, hi = 0, s, q;
      ['x', 'pi', 'i'].forEach(function (key) {
        sol[key].forEach(function (v) { if (v < lo) lo = v; if (v > hi) hi = v; });
      });
      var pad = (hi - lo) * 0.12 || 0.1;
      var A = axes(cv.c, { x0: 0, x1: horizon, y0: lo - pad, y1: hi + pad, xlabel: 'quarters after the shock', ylabel: 'deviation' });
      var mk = function (arr) { var p = []; arr.forEach(function (v, t) { p.push([t, v]); }); return p; };
      line(cv.c, A, mk(sol.x), col('--plot-accent', '#245cc5'), 2.2);
      line(cv.c, A, mk(sol.pi), col('--plot-accent2', '#0a7d3c'), 2.2);
      line(cv.c, A, mk(sol.i), col('--plot-accent3', '#b5730f'), 2.2, [5, 3]);
      line(cv.c, A, [[0, 0], [horizon, 0]], col('--plot-ink', '#545c68'), 1, [2, 3]);
      legend(cv.c, [
        { color: col('--plot-accent', '#245cc5'), label: 'output gap x_t' },
        { color: col('--plot-accent2', '#0a7d3c'), label: 'inflation π_t' },
        { color: col('--plot-accent3', '#b5730f'), label: 'nominal rate i_t' }
      ], A.pad.l + 10, 16);
      var peak = function (arr) { var m = 0; arr.forEach(function (v) { if (Math.abs(v) > Math.abs(m)) m = v; }); return m; };
      readout(ro, 'Calvo slope $\\kappa = (1-\\theta)(1-\\beta\\theta)/\\theta$', fmt(kappaOf(theta), 4));
      readout(ro, 'peak output-gap response', fmt(peak(sol.x), 4) + '   (per 100 bp innovation)');
      readout(ro, 'peak inflation response', fmt(peak(sol.pi), 4));
      readout(ro, 'Inflation reaction $\\phi_\\pi > 1$', phiPi > 1 ? 'yes; determinacy requires a separate eigenvalue check' : 'no; the terminal boundary still selects a finite path');
      var note = document.createElement('div');
      note.className = 'pg-readout';
      note.innerHTML = texRich('<span style="color:var(--ink3)">' + T({en: 'Calibrated perfect-foresight path with $x_{41} = \\pi_{41} = 0$ and $i_{-1} = 0$. This terminal boundary selects a path; it does not test infinite-horizon determinacy or reproduce the RBC figure.', zh: '给定校准与完全预见，终端边界为 $x_{41} = \\pi_{41} = 0$，初始利率 $i_{-1} = 0$。该边界选择一条路径，不检验无限期均衡的确定性，也不复现 RBC 图。'}) + '</span>');
      ro.appendChild(note);
    }

    field(ctl, 'Calvo $\\theta$ (price stickiness)', 0.4, 0.9, 0.05, theta, function (v) { theta = v; draw(); });
    field(ctl, 'Taylor $\\phi_\\pi$', 0.5, 3, 0.1, phiPi, function (v) { phiPi = v; draw(); });
    field(ctl, 'Taylor $\\phi_y$', 0, 1, 0.025, phiY, function (v) { phiY = v; draw(); });
    field(ctl, 'interest smoothing $\\rho_i$', 0, 0.9, 0.05, rhoI, function (v) { rhoI = v; draw(); });
    field(ctl, 'risk aversion $\\gamma$', 0.5, 5, 0.1, gamma, function (v) { gamma = v; draw(); });
    draw();
  };

  /* ============================================================
     16) aiyagariWealth — Ch24. An incomplete-markets savings model
         with an idiosyncratic two-state income process, a borrowing
         limit a_min and return R = 1+r. Solved by value-function
         iteration, then the stationary distribution is obtained by
         iterating the cross-sectional measure (Ch24 §3). The one-unit cash-transfer response is recomputed on the discrete
         savings grid, averaged equally across the two income states.
         Prices are fixed; neither a derivative MPC nor GE is computed.
     ============================================================ */
  V.aiyagariWealth = function (host, cfg) {
    var beta = 0.94, r = 0.03, sigma = 2, R = 1 + r;
    var nA = 60, amax = 24, amin = -1;
    var yV = [0.6, 1.4], P = [[0.92, 0.08], [0.08, 0.92]];
    var cmin = 1e-4;

    function solve() {
      var A = [], i, j;
      for (i = 0; i < nA; i++) A.push(amin + (amax - amin) * i / (nA - 1));
      var u = function (c) { return Math.abs(sigma - 1) < 1e-9 ? Math.log(c) : (Math.pow(c, 1 - sigma) - 1) / (1 - sigma); };
      var V = [new Float64Array(nA), new Float64Array(nA)];
      var ap = [new Int32Array(nA), new Int32Array(nA)];
      var EV = [new Float64Array(nA), new Float64Array(nA)];
      var valueResidual = Infinity;
      for (var it = 0; it < 2000; it++) {
        valueResidual = 0;
        for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) EV[j][i] = P[j][0] * V[0][i] + P[j][1] * V[1][i];
        for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) {
          var cash = R * A[i] + yV[j], best = -Infinity, bi = 0;
          for (var k = 0; k < nA; k++) {
            var c = cash - A[k];
            if (c <= cmin) break;
            var val = u(c) + beta * EV[j][k];
            if (val > best) { best = val; bi = k; }
          }
          valueResidual = Math.max(valueResidual, Math.abs(best - V[j][i]));
          V[j][i] = best; ap[j][i] = bi;
        }
        if (valueResidual < 1e-8) break;
      }
      if (valueResidual >= 1e-8) throw new Error("Household value iteration did not converge");
      for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) EV[j][i] = P[j][0] * V[0][i] + P[j][1] * V[1][i];
      var lam = [new Float64Array(nA), new Float64Array(nA)];
      var nl = [new Float64Array(nA), new Float64Array(nA)];
      lam[0][Math.round(nA * 0.25)] = 0.5; lam[1][Math.round(nA * 0.6)] = 0.5;
      var massResidual = Infinity;
      for (var t = 0; t < 10000; t++) {
        for (j = 0; j < 2; j++) nl[j].fill(0);
        for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) {
          var m = lam[j][i]; if (!m) continue;
          var k2 = ap[j][i];
          nl[0][k2] += m * P[j][0]; nl[1][k2] += m * P[j][1];
        }
        var s = 0;
        for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) s += nl[j][i];
        if (s > 0) for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) nl[j][i] /= s;
        massResidual = 0;
        for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) massResidual = Math.max(massResidual, Math.abs(nl[j][i] - lam[j][i]));
        var sw = lam; lam = nl; nl = sw;
        if (massResidual < 1e-10) break;
      }
      if (massResidual >= 1e-10) throw new Error("Household distribution iteration did not converge");
      var mpc = new Float64Array(nA);
      function polIdx(csh, j) {
        var best = -Infinity, bk = 0;
        for (var k = 0; k < nA; k++) { var c = csh - A[k]; if (c <= cmin) break; var val = u(c) + beta * EV[j][k]; if (val > best) { best = val; bk = k; } }
        return bk;
      }
      for (i = 0; i < nA; i++) {
        for (j = 0; j < 2; j++) {
          var kA = polIdx(R * A[i] + yV[j], j), kB = polIdx(R * A[i] + yV[j] + 1, j);
          var m0 = 1 - (A[kB] - A[kA]);
          // Keep discrete-grid responses visible, including non-smooth artifacts.
          mpc[i] += m0 / 2;
        }
      }
      var constrained = 0, wsum = 0;
      for (j = 0; j < 2; j++) for (i = 0; i < nA; i++) { wsum += lam[j][i]; if (ap[j][i] === 0) constrained += lam[j][i]; }
      var tot = [new Float64Array(nA)];
      for (i = 0; i < nA; i++) tot[0][i] = lam[0][i] + lam[1][i];
      var mean = 0; for (i = 0; i < nA; i++) mean += A[i] * tot[0][i];
      return { A: A, ap: ap, tot: tot[0], mpc: mpc, constrained: constrained / (wsum || 1), mean: mean, valueResidual: valueResidual, massResidual: massResidual };
    }

    var cv = panel(host, 640, 260);
    var cv2 = panel(host, 640, 220);
    var ctl = controls(host);
    var ro = document.createElement('div');
    host.appendChild(ro);

    function draw() {
      ro.innerHTML = "";
      var s = solve(), i, p;
      clear(cv.c, col('--bg2', '#f4f3f2'));
      clear(cv2.c, col('--bg2', '#f4f3f2'));
      var zMax = Math.min(s.A[nA - 1], 6);   /* zoom to the region where the constraint bites */
      var A1 = axes(cv.c, { x0: s.A[0], x1: zMax, y0: s.A[0], y1: zMax, xlabel: 'current assets a', ylabel: "next period a'" });
      var pts0 = [], pts1 = [], pts45 = [];
      for (i = 0; i < nA; i++) {
        if (s.A[i] > zMax) break;
        pts0.push([s.A[i], Math.min(s.A[s.ap[0][i]], zMax)]);
        pts1.push([s.A[i], Math.min(s.A[s.ap[1][i]], zMax)]);
        pts45.push([s.A[i], s.A[i]]);
      }
      line(cv.c, A1, pts45, col('--plot-ink', '#545c68'), 1, [3, 3]);
      line(cv.c, A1, pts0, col('--plot-accent', '#245cc5'), 2.2);
      line(cv.c, A1, pts1, col('--plot-accent2', '#0a7d3c'), 2.2);
      legend(cv.c, [
        { color: col('--plot-accent', '#245cc5'), label: "a'(a, low income)" },
        { color: col('--plot-accent2', '#0a7d3c'), label: "a'(a, high income)" },
        { color: col('--plot-ink', '#545c68'), label: '45° (no saving)' }
      ], A1.pad.l + 10, 16);
      readout(ro, 'borrowing limit $a_{\\min}$', fmt(amin, 2) + '   ($\\beta = ' + fmt(beta, 2) + '$, $r = ' + fmt(r, 3) + '$)');
      readout(ro, 'share of households at the constraint', fmt(100 * s.constrained, 2) + '%');
      readout(ro, 'mean wealth', fmt(s.mean, 3));
      readout(ro, 'One-unit consumption response near the lower grid', fmt(s.mpc[Math.max(0, Math.round(nA * 0.05))], 3));
      readout(ro, 'One-unit consumption response at the top grid', fmt(s.mpc[nA - 1], 3));
      readout(ro, 'Value / distribution update residuals', s.valueResidual.toExponential(2) + ' / ' + s.massResidual.toExponential(2));
      var A2 = axes(cv2.c, { x0: s.A[0], x1: s.A[nA - 1], y0: 0, y1: Math.max.apply(null, Array.prototype.slice.call(s.tot)) * 1.15, xlabel: 'wealth', ylabel: 'mass' });
      var bars = [];
      var bw = (s.A[nA - 1] - s.A[0]) / nA * 0.9;
      for (i = 0; i < nA; i++) {
        var ctx = cv2.c.ctx;
        ctx.fillStyle = i / nA < 0.15 ? col('--plot-accent', '#245cc5') : col('--plot-accent2', '#0a7d3c');
        var x0 = A2.mapX(s.A[i] - bw / 2), x1 = A2.mapX(s.A[i] + bw / 2);
        var y0 = A2.mapY(0), y1 = A2.mapY(s.tot[i]);
        ctx.fillRect(x0, Math.min(y0, y1), Math.max(1, x1 - x0), Math.abs(y0 - y1));
      }
      var note = document.createElement('div');
      note.className = 'pg-readout';
      note.innerHTML = '<span style="color:var(--ink3)">' + T({en: 'Fixed-price household calculation: r and wage income do not clear aggregate markets. The one-unit transfer response is an equal-income-state average on a 60-point savings grid, not a derivative or empirical MPC estimate. The upper asset cap can affect the distribution.', zh: '这是固定价格的家庭计算：利率与工资收入不通过总量市场出清。一次增加 1 单位现金后的消费变化在两个收入状态间等权平均，并依赖 60 点储蓄网格；它不是导数或经验 MPC 估计。资产上限可能影响分布。'}) + '</span>';
      ro.appendChild(note);
    }

    field(ctl, 'borrowing limit $a_{\\min}$', -3, 0, 0.25, amin, function (v) { amin = v; draw(); });
    field(ctl, 'discount factor $\\beta$', 0.90, 0.98, 0.005, beta, function (v) { beta = v; draw(); });
    field(ctl, 'return $r$', 0, 0.06, 0.005, r, function (v) { r = 1e-9 + v; R = 1 + r; draw(); });
    draw();
  };

  /* ============================================================
     17) surrogateFit — Ch26 §3–§4. A surrogate is only as good as
         its design. Fit a polynomial surrogate to a nonlinear model
         moment on N evenly spaced design points and measure the
         worst-case error on a dense test grid: the error falls only
         once the design resolves the curvature, which is the point of
         active learning (Ch26 §5) and of the validation thresholds in
         Ch26 §8.
     ============================================================ */
  V.surrogateFit = function (host, cfg) {
    var N = 12, rough = 3;
    var truth = function (t) { return Math.exp(-rough * t) * Math.sin(2 * Math.PI * t) + 0.35 * t; };
    var lo = 0, hi = 1;

    function fit(N, deg) {
      var xs = [], i, j, k;
      for (i = 0; i < N; i++) xs.push(lo + (hi - lo) * i / (N - 1));
      var m = deg + 1;
      var A = [], b = [];
      for (i = 0; i < m; i++) { A.push(new Float64Array(m)); b.push(0); }
      for (k = 0; k < N; k++) {
        var pw = 1;
        for (i = 0; i < m; i++) {
          for (j = 0; j < m; j++) A[i][j] += pw * Math.pow(xs[k], j);
          b[i] += pw * truth(xs[k]);
          pw *= xs[k];
        }
      }
      for (var c = 0; c < m; c++) {
        var piv = c;
        for (var r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
        var tA = A[c]; A[c] = A[piv]; A[piv] = tA;
        var tb = b[c]; b[c] = b[piv]; b[piv] = tb;
        var d = A[c][c];
        if (Math.abs(d) < 1e-12) return null;
        for (j = c; j < m; j++) A[c][j] /= d;
        b[c] /= d;
        for (r = 0; r < m; r++) {
          if (r === c) continue;
          var f = A[r][c]; if (!f) continue;
          for (j = c; j < m; j++) A[r][j] -= f * A[c][j];
          b[r] -= f * b[c];
        }
      }
      return function (t) { var s = 0; for (var q = m - 1; q >= 0; q--) s = s * t + b[q]; return s; };
    }

    var cv = panel(host, 640, 260);
    var ctl = controls(host);
    var ro = document.createElement('div');
    host.appendChild(ro);

    function draw() {
      ro.innerHTML = "";
      var deg = Math.max(1, Math.min(N - 1, Math.round(N / 3) + 1));
      var g = fit(N, deg);
      clear(cv.c, col('--bg2', '#f4f3f2'));
      var A = axes(cv.c, { x0: lo, x1: hi, y0: -1.3, y1: 1.5, xlabel: 'parameter θ', ylabel: 'model moment m(θ)' });
      var pt = [], ps = [], i, err = 0;
      for (i = 0; i <= 400; i++) {
        var t = lo + (hi - lo) * i / 400;
        pt.push([t, truth(t)]);
        var sv = g ? g(t) : NaN;
        ps.push([t, sv]);
        if (isFinite(sv)) err = Math.max(err, Math.abs(sv - truth(t)));
      }
      line(cv.c, A, pt, col('--plot-accent', '#245cc5'), 2.2);
      if (g) line(cv.c, A, ps, col('--plot-accent3', '#b5730f'), 2.2, [5, 3]);
      for (i = 0; i < N; i++) mark(cv.c, A, lo + (hi - lo) * i / (N - 1), truth(lo + (hi - lo) * i / (N - 1)), col('--plot-accent2', '#0a7d3c'), 3);
      legend(cv.c, [
        { color: col('--plot-accent', '#245cc5'), label: 'true moment map' },
        { color: col('--plot-accent3', '#b5730f'), label: 'surrogate (degree ' + deg + ')' },
        { color: col('--plot-accent2', '#0a7d3c'), label: 'design points (N = ' + N + ')' }
      ], A.pad.l + 10, 16);
      readout(ro, 'design points $N$', String(N));
      readout(ro, 'Maximum absolute error on 401 test points', err.toFixed(6) + ' moment units');
      readout(ro, 'Illustrative error threshold 0.001', err <= 0.001 ? 'met on this finite grid' : 'not met on this finite grid');
      var note = document.createElement('div');
      note.className = 'pg-readout';
      note.innerHTML = '<span style="color:var(--ink3)">' + T({en: 'The design is uniform; no active-learning policy is implemented. Held-out moment accuracy does not certify likelihoods, derivatives, identified parameters or posterior accuracy. A finite test grid can miss errors between its points.', zh: '设计点均匀分布，此处未实现主动学习。留出点上的矩误差不能认证似然、导数、已识别参数或后验精度；有限测试网格也可能漏掉网格点之间的误差。'}) + '</span>';
      ro.appendChild(note);
    }

    field(ctl, 'design points $N$', 4, 60, 1, N, function (v) { N = v; draw(); });
    field(ctl, 'curvature of the true map', 1, 6, 0.5, rough, function (v) { rough = v; draw(); });
    draw();
  };

  /* ============================================================
     18) tolDrift — Ch27 §5. "Documenting numerical choices". A solver
         stops when its criterion falls below a tolerance τ; on a
         surface with a flat valley the reported θ̂ therefore drifts
         with τ. This is the difference between an optimum and the
         place an optimiser stopped.
     ============================================================ */
  V.tolDrift = function (host, cfg) {
    var logTol = -6;
    var cv = panel(host, 640, 250);
    var ctl = controls(host);
    var ro = document.createElement('div');
    host.appendChild(ro);

    function Q(t) { return -(Math.pow(t - 0.4, 2) * (1 + 0.15 * Math.sin(6 * t))); }

    function draw() {
      ro.innerHTML = "";
      var tol = Math.pow(10, logTol);
      clear(cv.c, col('--bg2', '#f4f3f2'));
      var A = axes(cv.c, { x0: -0.2, x1: 1.2, y0: -0.55, y1: 0.06, xlabel: 'parameter θ', ylabel: 'objective' });
      var pts = [], i;
      for (i = 0; i <= 500; i++) { var t = -0.2 + 1.4 * i / 500; pts.push([t, Q(t)]); }
      line(cv.c, A, pts, col('--plot-accent', '#245cc5'), 2.2);
      // Gradient ascent on this deterministic objective, initial theta=1.
      // The paired canonical Python demonstration uses the same stated rule.
      function gradient(t) { var z = t - 0.4; return -(2*z*(1+0.15*Math.sin(6*t)) + 0.9*z*z*Math.cos(6*t)); }
      var stop = 1, iterations = 0;
      while (Math.abs(gradient(stop)) > tol && iterations < 10000) { stop += 0.25 * gradient(stop); iterations++; }
      if (iterations >= 10000) throw new Error("Tolerance demonstration did not converge");
      mark(cv.c, A, 0.4, Q(0.4), col('--plot-accent2', '#0a7d3c'), 4);
      mark(cv.c, A, stop, Q(stop), col('--plot-accent3', '#b5730f'), 4.5);
      legend(cv.c, [
        { color: col('--plot-accent', '#245cc5'), label: 'objective Q(θ)' },
        { color: col('--plot-accent2', '#0a7d3c'), label: 'true optimum θ* = 0.4' },
        { color: col('--plot-accent3', '#b5730f'), label: 'gradient-ascent stopping point' }
      ], A.pad.l + 10, 16);
      readout(ro, 'tolerance $\\tau$', tol.toExponential(1));
      readout(ro, 'reported $\\widehat{\\theta}$', fmt(stop, 4));
      readout(ro, 'Numerical displacement $\\widehat{\\theta} - \\theta^*$', fmt(stop - 0.4, 4));
      readout(ro, 'objective gap $Q(\\theta^*) - Q(\\widehat{\\theta})$', fmt(Q(0.4) - Q(stop), 6));
      readout(ro, 'Gradient norm / updates', Math.abs(gradient(stop)).toExponential(2) + ' / ' + iterations);
      var note = document.createElement('div');
      note.className = 'pg-readout';
      note.innerHTML = texRich('<span style="color:var(--ink3)">' + T({en: 'A deterministic numerical illustration, not statistical bias: gradient ascent starts at $\\theta = 1$ with step 0.25 and stops when $|Q\'(\\theta)| \\le \\tau$. The optimum is $\\theta = 0.4$. Record the stopping rule and final gradient alongside the result.', zh: '这是确定性的数值示例，不是统计偏差：梯度上升从 $\\theta = 1$ 开始，步长为 0.25，当 $|Q\'(\\theta)| \\le \\tau$ 时停止。最优点是 $\\theta = 0.4$；应同时记录停止规则与最终梯度。'}) + '</span>');
      ro.appendChild(note);
    }

    field(ctl, '$\\log_{10}$ tolerance', -10, -1, 0.25, logTol, function (v) { logTol = v; draw(); });
    draw();
  };

  /* ============================================================
     rendering entry point
     ============================================================ */
  SE.viz = {
    affineCheckpoint: affineCheckpoint,
    ccpCell: ccpCell,
    render: function (name, host, cfg) {
      var fn = V[name];
      if (!fn) { host.innerHTML = '<span class="dim">[missing widget ' + name + ']</span>'; return; }
      host.setAttribute('data-widget-family', name);
      fn(host, cfg || {});
      var reference = (window.SE_WIDGET_REFERENCES || {})[name];
      if (reference) {
        var details = document.createElement('details');
        details.className = 'reproduce-panel';
        details.setAttribute('data-widget-reference', name);
        var summary = document.createElement('summary');
        summary.textContent = T({en: 'Static reference and reproducible defaults', zh: '静态参考图与默认值复现'});
        details.appendChild(summary);
        var scope = document.createElement('p');
        scope.innerHTML = texRich(T({en:reference.scope,zh:reference.scope_zh}));
        details.appendChild(scope);
        [['PDF',reference.pdf],['TikZ / PGFPlots',reference.tikz_source],
         ['Python',reference.python_source],['Jupyter',reference.notebook]].forEach(function (entry) {
          var a = document.createElement('a');a.className = 'chip';
          a.textContent = entry[0];a.href = '../' + entry[1];details.appendChild(a);
        });
        reference.data_source.split(';').forEach(function (path) {
          if (!path) return;
          var a = document.createElement('a');a.className = 'chip';
          a.textContent = 'CSV';a.href = '../' + path;details.appendChild(a);
        });
        var figure = document.createElement('img');
        figure.src = '../' + reference.svg;figure.alt = T({en:reference.caption_short,zh:reference.caption_short_zh});
        figure.loading = 'lazy';figure.className = 'reproduce-figure';details.appendChild(figure);
        host.appendChild(details);
      }
    },
    has: function (name) { return !!V[name]; }
  };
})();
