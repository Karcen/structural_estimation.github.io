/* calculator.js — offline scientific calculator for exercises.
   Exposes window.SE.Calc:
     SE.Calc.create(opts)      -> a .calc panel element
     SE.Calc.mount(host, opts) -> create + append into host
     SE.Calc.quizBox()         -> <details> wrapper lazily mounting a calculator
   Capabilities: expression evaluation (own parser, no eval), memory, ans,
   DEG/RAD trig, gamma/erf/normal CDF, and a graph pane that plots f(x),
   reports f(x0), a Ridders numerical derivative f'(x0), an adaptive-Simpson
   definite integral over [a,b] and a bracketed root in [a,b].
   No network, no dependencies: colours come from CSS custom properties so it
   follows the light/dark theme automatically. */
(function () {
  'use strict';
  var SE = window.SE = window.SE || {};

  /* ================= i18n ================= */
  var TXT = {
    zh: {
      calc: '计算', plot: '绘图 / 求导 / 积分',
      expr: '表达式', out: '结果', angle: '角度', deg: '角度', rad: '弧度',
      fx: '函数 f(x) =', xmin: 'x 最小', xmax: 'x 最大',
      x0: '求导点 x₀', a: '积分下限 a', b: '积分上限 b',
      fval: '函数值', deriv: '导数', integ: '定积分', root: '区间内零点',
      reset: '重置', open: '科学计算器', err: '错误', noRoot: '无符号变化',
      hint: 'Enter 求值 · 支持 sin cos tan ln log exp sqrt abs 及 γ、erf、正态 CDF · 也可作图求导求积分'
    },
    en: {
      calc: 'Calculate', plot: 'Graph / derivative / integral',
      expr: 'Expression', out: 'Result', angle: 'Angle', deg: 'DEG', rad: 'RAD',
      fx: 'Function f(x) =', xmin: 'x min', xmax: 'x max',
      x0: 'Derivative at x₀', a: 'Integral from a', b: 'Integral to b',
      fval: 'f(x₀)', deriv: "f'(x₀)", integ: '∫ₐᵇ f(x)dx', root: 'root in [a,b]',
      reset: 'Reset', open: 'Scientific calculator', err: 'Error', noRoot: 'no sign change',
      hint: 'Enter evaluates · sin cos tan ln log exp sqrt abs, γ, erf, normal CDF · graph, differentiate, integrate'
    }
  };
  function lang() { return (SE.i18n && SE.i18n.lang && SE.i18n.lang() === 'zh') ? 'zh' : 'en'; }
  function t(k) { return TXT[lang()][k] || k; }

  /* ================= math engine ================= */
  var GAMMA_C = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
  ];
  function gammaFn(z) {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z));
    z -= 1;
    var x = GAMMA_C[0], i;
    for (i = 1; i < 9; i++) x += GAMMA_C[i] / (z + i);
    var tt = z + 7.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(tt, z + 0.5) * Math.exp(-tt) * x;
  }
  function erfFn(x) {
    /* Abramowitz & Stegun 7.1.26, |error| < 1.5e-7 */
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function ncdf(x) { return 0.5 * (1 + erfFn(x / Math.SQRT2)); }
  function npdf(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }
  function fact(n) {
    if (n < 0 && Math.abs(n - Math.round(n)) < 1e-9) return NaN;
    if (Math.abs(n - Math.round(n)) < 1e-9 && n >= 0) {
      n = Math.round(n);
      if (n > 170) return Infinity;
      var r = 1; for (var i = 2; i <= n; i++) r *= i; return r;
    }
    return gammaFn(n + 1);
  }

  var CONSTS = { pi: Math.PI, PI: Math.PI, e: Math.E, tau: 2 * Math.PI, phi: (1 + Math.sqrt(5)) / 2, inf: Infinity, Infinity: Infinity };

  /* Every entry takes (argsArray, degFlag). Keeping one uniform signature is
     what lets min/max/hypot/comb take several arguments while the trig
     functions still honour the DEG/RAD toggle — mixing the two conventions
     silently corrupted comb(5,2), which is how this was caught. */
  function u1(fn) { return function (a, d) { return fn(a[0], d); }; }
  var RAD = Math.PI / 180;
  var FUNCS = {
    sin: u1(function (x, d) { return Math.sin(d ? x * RAD : x); }),
    cos: u1(function (x, d) { return Math.cos(d ? x * RAD : x); }),
    tan: u1(function (x, d) { return Math.tan(d ? x * RAD : x); }),
    asin: u1(function (x, d) { return d ? Math.asin(x) / RAD : Math.asin(x); }),
    acos: u1(function (x, d) { return d ? Math.acos(x) / RAD : Math.acos(x); }),
    atan: u1(function (x, d) { return d ? Math.atan(x) / RAD : Math.atan(x); }),
    sinh: u1(function (x) { return Math.sinh(x); }),
    cosh: u1(function (x) { return Math.cosh(x); }),
    tanh: u1(function (x) { return Math.tanh(x); }),
    asinh: u1(function (x) { return Math.asinh(x); }),
    acosh: u1(function (x) { return Math.acosh(x); }),
    atanh: u1(function (x) { return Math.atanh(x); }),
    ln: u1(function (x) { return Math.log(x); }),
    log: u1(function (x) { return Math.log(x) / Math.LN10; }),
    log10: u1(function (x) { return Math.log(x) / Math.LN10; }),
    log2: u1(function (x) { return Math.log(x) / Math.LN2; }),
    exp: u1(function (x) { return Math.exp(x); }),
    sqrt: u1(function (x) { return Math.sqrt(x); }),
    cbrt: u1(function (x) { return Math.cbrt(x); }),
    abs: u1(function (x) { return Math.abs(x); }),
    sign: u1(function (x) { return Math.sign(x); }),
    floor: u1(function (x) { return Math.floor(x); }),
    ceil: u1(function (x) { return Math.ceil(x); }),
    round: u1(function (x) { return Math.round(x); }),
    trunc: u1(function (x) { return Math.trunc(x); }),
    gamma: u1(function (x) { return gammaFn(x); }),
    erf: u1(function (x) { return erfFn(x); }),
    ncdf: u1(function (x) { return ncdf(x); }),
    npdf: u1(function (x) { return npdf(x); }),
    min: function (a) { return Math.min.apply(null, a); },
    max: function (a) { return Math.max.apply(null, a); },
    pow: function (a) { return Math.pow(a[0], a[1]); },
    hypot: function (a) { return Math.hypot.apply(null, a); },
    atan2: function (a) { return Math.atan2(a[0], a[1]); },
    comb: function (a) { return fact(a[0]) / (fact(a[1]) * fact(a[0] - a[1])); },
    perm: function (a) { return fact(a[0]) / fact(a[0] - a[1]); }
  };

  var ERR_ZH = { 'unexpected-end': '表达式不完整', 'unexpected-token': '多余的符号', 'bad-char': '无法识别的字符', 'bad-fn': '未知函数', 'empty': '请输入表达式' };
  function errMsg(code, detail) {
    var base = lang() === 'zh' ? (ERR_ZH[code] || '表达式错误') : code;
    return detail ? base + ': ' + detail : base;
  }

  function tokenize(src) {
    var toks = [], i = 0, c;
    while (i < src.length) {
      c = src.charAt(i);
      if (c === ' ' || c === '\t' || c === '\n' || c === '\u00a0') { i++; continue; }
      if (c === ',' || c === '(' || c === ')' || c === '+' || c === '-' || c === '*' || c === '/' || c === '^' || c === '%' || c === '!') {
        toks.push({ t: c, v: c }); i++; continue;
      }
      if (c >= '0' && c <= '9' || c === '.') {
        var j = i, seenDot = false;
        while (j < src.length && (src.charAt(j) >= '0' && src.charAt(j) <= '9' || src.charAt(j) === '.')) {
          if (src.charAt(j) === '.') { if (seenDot) break; seenDot = true; }
          j++;
        }
        var lit = src.slice(i, j);
        var ex = src.charAt(j);
        if (ex === 'e' || ex === 'E') {
          var k = j + 1, sk = src.charAt(k);
          if (sk === '+' || sk === '-') k++;
          if (src.charAt(k) >= '0' && src.charAt(k) <= '9') {
            k++; while (k < src.length && src.charAt(k) >= '0' && src.charAt(k) <= '9') k++;
            lit = src.slice(i, k); j = k;
          }
        }
        var num = parseFloat(lit);
        if (isNaN(num)) throw { code: 'bad-char', detail: lit };
        toks.push({ t: 'num', v: num, raw: lit }); i = j; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        var m = i; while (m < src.length && /[A-Za-z0-9_]/.test(src.charAt(m))) m++;
        toks.push({ t: 'id', v: src.slice(i, m) }); i = m; continue;
      }
      if (c === '×' || c === '·' || c === '⋅') { toks.push({ t: '*', v: '*' }); i++; continue; }
      if (c === '÷') { toks.push({ t: '/', v: '/' }); i++; continue; }
      if (c === '−' || c === '–') { toks.push({ t: '-', v: '-' }); i++; continue; }
      if (c === 'π') { toks.push({ t: 'id', v: 'pi' }); i++; continue; }
      if (c === '√') { toks.push({ t: 'id', v: 'sqrt' }); toks.push({ t: '(', v: '(' }); i++; continue; }
      if (c === '^') { toks.push({ t: '^', v: '^' }); i++; continue; }
      if (c === '²') { toks.push({ t: '^', v: '^' }); toks.push({ t: 'num', v: 2, raw: '2' }); i++; continue; }
      throw { code: 'bad-char', detail: c };
    }
    return toks;
  }

  function parse(toks) {
    var pos = 0;
    function peek() { return toks[pos]; }
    function eat(t) { if (peek() && peek().t === t) { pos++; return true; } return false; }
    function expect(t) { if (!eat(t)) throw { code: peek() ? 'unexpected-token' : 'unexpected-end', detail: peek() ? peek().v : '' }; }

    function parseExpr() {
      var node = parseTerm();
      for (;;) {
        if (eat('+')) node = { op: '+', a: node, b: parseTerm() };
        else if (eat('-')) node = { op: '-', a: node, b: parseTerm() };
        else return node;
      }
    }
    function startsPrimary(tk) { return tk && (tk.t === 'num' || tk.t === 'id' || tk.t === '('); }
    function parseTerm() {
      var node = parseUnary();
      for (;;) {
        if (eat('*')) node = { op: '*', a: node, b: parseUnary() };
        else if (eat('/')) node = { op: '/', a: node, b: parseUnary() };
        else if (eat('%')) node = { op: '%', a: node, b: parseUnary() };
        else if (startsPrimary(peek())) node = { op: '*', a: node, b: parseUnary(), implicit: true };
        else return node;
      }
    }
    function parseUnary() {
      if (eat('-')) return { op: 'neg', a: parseUnary() };
      if (eat('+')) return parseUnary();
      return parsePower();
    }
    function parsePower() {
      var base = parsePostfix();
      if (eat('^')) return { op: '^', a: base, b: parseUnary() };
      return base;
    }
    function parsePostfix() {
      var node = parsePrimary();
      while (eat('!')) node = { op: 'fact', a: node };
      return node;
    }
    function parsePrimary() {
      var tk = peek();
      if (!tk) throw { code: 'unexpected-end' };
      if (tk.t === 'num') { pos++; return { num: tk.v }; }
      if (tk.t === '(') { pos++; var e = parseExpr(); expect(')'); return e; }
      if (tk.t === 'id') {
        pos++;
        if (eat('(')) {
          var args = [];
          if (!eat(')')) {
            args.push(parseExpr());
            while (eat(',')) args.push(parseExpr());
            expect(')');
          }
          return { call: tk.v, args: args };
        }
        return { id: tk.v };
      }
      throw { code: 'unexpected-token', detail: tk.v };
    }
    var root = parseExpr();
    if (pos < toks.length) throw { code: 'unexpected-token', detail: toks[pos].v };
    return root;
  }

  function compile(src) {
    var ast = parse(tokenize(src));
    return function (scope) { return evalNode(ast, scope || {}); };
  }
  function evalNode(n, s) {
    if (n.num != null) return n.num;
    if (n.id != null) {
      if (n.id === 'x') return +s.x;
      if (n.id === 'ans') return +s.ans;
      if (Object.prototype.hasOwnProperty.call(CONSTS, n.id)) return CONSTS[n.id];
      throw { code: 'bad-fn', detail: n.id };
    }
    if (n.call) {
      var f = FUNCS[n.call];
      if (!f) throw { code: 'bad-fn', detail: n.call };
      var a = n.args.map(function (x) { return evalNode(x, s); });
      return f(a, s.deg ? 1 : 0);
    }
    var A = evalNode(n.a, s), B;
    switch (n.op) {
      case '+': return A + evalNode(n.b, s);
      case '-': return A - evalNode(n.b, s);
      case '*': return A * evalNode(n.b, s);
      case '/': return A / evalNode(n.b, s);
      case '%': return A % evalNode(n.b, s);
      case '^': return Math.pow(A, evalNode(n.b, s));
      case 'neg': return -A;
      case 'fact': return fact(A);
    }
    throw { code: 'unexpected-token' };
  }
  function safe(src, scope) {
    try { return { ok: true, value: compile(src)(scope) }; }
    catch (e) { return { ok: false, error: e && e.code ? errMsg(e.code, e.detail) : (e && e.message) || 'error' }; }
  }

  /* ================= numeric calculus ================= */
  function derivativeAt(f, x) {
    /* Ridders' method: polynomial extrapolation of central differences. */
    var h = Math.max(1e-2, Math.abs(x) * 0.05), con = 1.4, con2 = con * con;
    var ntab = 12, safeM = 2.0, big = 1e30;
    var a = [], i, j, err = big, ans = NaN;
    var f1 = f(x + h), f2 = f(x - h);
    a[0] = (f1 - f2) / (2 * h);
    for (i = 1; i < ntab; i++) {
      h /= con;
      a[i] = (f(x + h) - f(x - h)) / (2 * h);
      var fac = con2;
      for (j = 1; j <= i; j++) {
        var aj = a[j], aj1 = a[j - 1];
        var aij = (aj * fac - aj1) / (fac - 1);
        a[j - 1] = aij;
        var e2 = Math.max(Math.abs(aij - aj), Math.abs(aij - aj1));
        if (e2 <= err) { err = e2; ans = aij; }
        fac *= con2;
      }
      if (Math.abs(a[i] - a[i - 1]) >= safeM * err) break;
    }
    return { value: ans, err: err };
  }
  function integrate(f, a, b) {
    if (a === b) return 0;
    if (b < a) return -integrate(f, b, a);
    var m = (a + b) / 2;
    var fa = f(a), fb = f(b), fm = f(m);
    if (!isFinite(fa) || !isFinite(fb) || !isFinite(fm)) return NaN;
    function S(x0, x1, f0, f1m, f1) { return (x1 - x0) / 6 * (f0 + 4 * f1m + f1); }
    var whole = S(a, b, fa, fm, fb);
    function rec(x0, x1, f0, f1m, f1, w, eps, depth) {
      var mid = (x0 + x1) / 2, lm = (x0 + mid) / 2, rm = (mid + x1) / 2;
      var flm = f(lm), frm = f(rm);
      if (!isFinite(flm) || !isFinite(frm)) return w;
      var left = S(x0, mid, f0, flm, f1m), right = S(mid, x1, f1m, frm, f1);
      var delta = left + right - w;
      if (depth <= 0 || Math.abs(delta) <= 15 * eps) return left + right + delta / 15;
      return rec(x0, mid, f0, flm, f1m, left, eps / 2, depth - 1) +
             rec(mid, x1, f1m, frm, f1, right, eps / 2, depth - 1);
    }
    var span = Math.abs(b - a);
    return rec(a, b, fa, fm, fb, whole, Math.max(1e-10, 1e-9 * Math.max(1, span)), 50);
  }
  function rootIn(f, a, b) {
    var fa = f(a), fb = f(b);
    if (!isFinite(fa) || !isFinite(fb) || fa === 0) return isFinite(fa) ? a : NaN;
    if (fa * fb > 0) return NaN;
    for (var i = 0; i < 200; i++) {
      var m = (a + b) / 2, fm = f(m);
      if (!isFinite(fm)) return NaN;
      if (fm === 0 || Math.abs(b - a) < 1e-13 * Math.max(1, Math.abs(m))) return m;
      if (fa * fm < 0) { b = m; fb = fm; } else { a = m; fa = fm; }
    }
    return (a + b) / 2;
  }

  /* ================= DOM helpers ================= */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function cssVar(name, fb) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fb;
  }
  function num(v, d) {
    if (!isFinite(v)) return (v === Infinity ? '∞' : v === -Infinity ? '−∞' : 'NaN');
    var av = Math.abs(v);
    if (av !== 0 && (av < 1e-4 || av >= 1e7)) return v.toExponential(d == null ? 6 : d);
    return String(parseFloat(v.toFixed(d == null ? 6 : d)));
  }

  /* ================= graph drawing ================= */
  function drawGraph(cv, f, view, opts) {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = cv.clientWidth || cv.parentNode.clientWidth || 420;
    var H = opts.height || 240;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var grid = cssVar('--plot-grid', '#e6e9ec'), ink = cssVar('--plot-ink', '#545c68');
    var ac = cssVar('--plot-accent', '#245cc5'), ac2 = cssVar('--plot-accent2', '#0db553');
    var ac3 = cssVar('--plot-accent3', '#f49105');
    var padL = 42, padR = 12, padT = 12, padB = 24;
    var pw = W - padL - padR, ph = H - padT - padB;

    var xmin = view.xmin, xmax = view.xmax;
    if (!(xmax > xmin)) xmax = xmin + 1;
    var x, y, pts = [], N = Math.max(200, Math.round(pw));
    for (var i = 0; i <= N; i++) {
      x = xmin + (xmax - xmin) * i / N;
      y = f(x);
      pts.push([x, y]);
    }
    var fin = pts.filter(function (p) { return isFinite(p[1]); }).map(function (p) { return p[1]; });
    var ymin, ymax;
    if (opts.ymin != null && opts.ymax != null && opts.ymax > opts.ymin) { ymin = opts.ymin; ymax = opts.ymax; }
    else if (!fin.length) { ymin = -1; ymax = 1; }
    else {
      var srt = fin.slice().sort(function (a, b) { return a - b; });
      var lo = srt[Math.floor(0.02 * (srt.length - 1))], hi = srt[Math.ceil(0.98 * (srt.length - 1))];
      if (!(hi > lo)) { lo -= 1; hi += 1; }
      var pad = (hi - lo) * 0.12; ymin = lo - pad; ymax = hi + pad;
    }
    function X(v) { return padL + (v - xmin) / (xmax - xmin) * pw; }
    function Y(v) { return padT + (ymax - v) / (ymax - ymin) * ph; }

    /* grid */
    ctx.strokeStyle = grid; ctx.lineWidth = 1;
    ctx.fillStyle = ink; ctx.font = '10px ui-monospace,Menlo,monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    var stepX = niceStep((xmax - xmin) / 6), sx;
    for (sx = Math.ceil(xmin / stepX) * stepX; sx <= xmax; sx += stepX) {
      var px = X(sx); ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + ph); ctx.stroke();
      ctx.fillText(num(sx, 3), px, padT + ph + 4);
    }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    var stepY = niceStep((ymax - ymin) / 5), sy;
    for (sy = Math.ceil(ymin / stepY) * stepY; sy <= ymax; sy += stepY) {
      var py = Y(sy); ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(padL + pw, py); ctx.stroke();
      ctx.fillText(num(sy, 3), padL - 5, py);
    }
    /* axes */
    ctx.strokeStyle = ink; ctx.lineWidth = 1.2;
    if (ymin <= 0 && ymax >= 0) { ctx.beginPath(); ctx.moveTo(padL, Y(0)); ctx.lineTo(padL + pw, Y(0)); ctx.stroke(); }
    if (xmin <= 0 && xmax >= 0) { ctx.beginPath(); ctx.moveTo(X(0), padT); ctx.lineTo(X(0), padT + ph); ctx.stroke(); }

    /* shaded integral region */
    if (opts.shade && opts.shade.a != null && opts.shade.b != null) {
      var a = opts.shade.a, b = opts.shade.b;
      var a2 = Math.max(xmin, Math.min(a, b)), b2 = Math.min(xmax, Math.max(a, b));
      ctx.save();
      ctx.globalAlpha = 0.18; ctx.fillStyle = ac2;
      ctx.beginPath();
      ctx.moveTo(X(a2), Y(0));
      var steps2 = 200;
      for (var q = 0; q <= steps2; q++) {
        var xq = a2 + (b2 - a2) * q / steps2; var yq = f(xq);
        if (!isFinite(yq)) yq = 0;
        ctx.lineTo(X(xq), Y(yq));
      }
      ctx.lineTo(X(b2), Y(0)); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    /* the curve, broken at non-finite values */
    ctx.strokeStyle = ac; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    ctx.beginPath();
    var pen = false;
    for (i = 0; i < pts.length; i++) {
      if (!isFinite(pts[i][1])) { pen = false; continue; }
      var cx = X(pts[i][0]), cy = Y(pts[i][1]);
      if (cy < padT - 2000) cy = padT - 2000;
      if (cy > padT + ph + 2000) cy = padT + ph + 2000;
      if (!pen) { ctx.moveTo(cx, cy); pen = true; } else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    /* tangent line + point */
    if (opts.x0 != null && isFinite(opts.x0) && isFinite(opts.slope)) {
      var x0 = opts.x0, y0 = f(x0);
      if (isFinite(y0)) {
        var dx = (xmax - xmin);
        ctx.strokeStyle = ac3; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(X(xmin), Y(y0 + opts.slope * (xmin - x0)));
        ctx.lineTo(X(xmax), Y(y0 + opts.slope * (xmax - x0)));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = ac3;
        ctx.beginPath(); ctx.arc(X(x0), Y(y0), 4, 0, 2 * Math.PI); ctx.fill();
      }
    }
    /* root marker */
    if (opts.root != null && isFinite(opts.root)) {
      ctx.fillStyle = ac2;
      ctx.beginPath(); ctx.arc(X(opts.root), Y(0), 4, 0, 2 * Math.PI); ctx.fill();
    }
  }
  function niceStep(raw) {
    var s = Math.pow(10, Math.floor(Math.log10(Math.abs(raw) || 1)));
    var e = raw / s;
    if (e >= 7.5) s *= 10; else if (e >= 3.5) s *= 5; else if (e >= 1.5) s *= 2;
    return s;
  }

  /* ================= the panel ================= */
  var KEYS = [
    [['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log', 'log('], ['√', 'sqrt(']],
    [['(', '('], [')', ')'], ['xʸ', '^'], ['x!', '!'], ['%', '%'], ['π', 'pi']],
    [['7', '7'], ['8', '8'], ['9', '9'], ['÷', '/'], ['e', 'e'], ['|x|', 'abs(']],
    [['4', '4'], ['5', '5'], ['6', '6'], ['×', '*'], ['exp', 'exp('], ['x', 'x']],
    [['1', '1'], ['2', '2'], ['3', '3'], ['−', '-'], ['ans', 'ans'], ['1/x', '1/(']],
    [['0', '0'], ['.', '.'], ['±', '±'], ['+', '+'], ['=', '='], ['C', 'C']]
  ];

  function create(opts) {
    opts = opts || {};
    var wrap = el('div', 'calc');
    var state = { ans: 0, deg: false };

    /* tabs */
    var tabs = el('div', 'calc-tabs');
    var bCalc = el('button', 'calc-tab on', t('calc'));
    var bPlot = el('button', 'calc-tab', t('plot'));
    bCalc.type = 'button'; bPlot.type = 'button';
    var ang = el('button', 'calc-angle', t('rad'));
    ang.type = 'button';
    ang.title = t('angle');
    tabs.appendChild(bCalc); tabs.appendChild(bPlot); tabs.appendChild(ang);
    wrap.appendChild(tabs);

    function setAngle() { ang.textContent = state.deg ? t('deg') : t('rad'); }

    /* ---- calculator pane ---- */
    var pane1 = el('div', 'calc-pane');
    var disp = el('div', 'calc-disp');
    var input = el('input', 'calc-in');
    input.type = 'text'; input.spellcheck = false; input.setAttribute('autocomplete', 'off');
    input.setAttribute('aria-label', t('expr'));
    input.placeholder = t('expr');
    var out = el('div', 'calc-out', '0');
    disp.appendChild(input); disp.appendChild(out);
    pane1.appendChild(disp);

    var keys = el('div', 'calc-keys');
    KEYS.forEach(function (row) {
      row.forEach(function (k) {
        var b = el('button', 'calc-key' + (k[1] === '=' ? ' eq' : (k[1] === 'C' ? ' clr' : '')), k[0]);
        b.type = 'button';
        b.setAttribute('data-ins', k[1]);
        keys.appendChild(b);
      });
    });
    pane1.appendChild(keys);
    var hint = el('div', 'calc-hint', t('hint'));
    pane1.appendChild(hint);
    wrap.appendChild(pane1);

    function insert(txt) {
      var s = input.value, st = input.selectionStart == null ? s.length : input.selectionStart;
      var en = input.selectionEnd == null ? st : input.selectionEnd;
      if (txt === 'C') { input.value = ''; }
      else if (txt === '±') { input.value = /^-/.test(s) ? s.slice(1) : '-' + s; }
      else if (txt === '=') { evaluate(true); return; }
      else { input.value = s.slice(0, st) + txt + s.slice(en); st += txt.length; }
      try { input.setSelectionRange(st, st); } catch (e) { /* not focusable yet */ }
      input.focus();
      preview();
    }
    function evaluate(commit) {
      var src = input.value.trim();
      if (!src) { out.textContent = '0'; out.classList.remove('bad'); return; }
      var r = safe(src, { x: 0, ans: state.ans, deg: state.deg });
      if (r.ok) {
        out.classList.remove('bad');
        out.textContent = num(r.value);
        if (commit) state.ans = r.value;
      } else {
        out.classList.add('bad');
        out.textContent = r.error;
      }
    }
    function preview() {
      var src = input.value.trim();
      if (!src) { out.textContent = '0'; out.classList.remove('bad'); return; }
      var r = safe(src, { x: 0, ans: state.ans, deg: state.deg });
      if (r.ok) { out.classList.remove('bad'); out.textContent = num(r.value); }
      else { out.classList.remove('bad'); out.textContent = '…'; }
    }
    keys.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.calc-key') : null;
      if (!b) return;
      insert(b.getAttribute('data-ins'));
    });
    input.addEventListener('input', preview);
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); evaluate(true); }
      else if (ev.key === 'Escape') { input.value = ''; preview(); }
    });

    /* ---- graph pane ---- */
    var pane2 = el('div', 'calc-pane');
    pane2.hidden = true;
    function field(label, val, cls) {
      var f = el('label', 'calc-field');
      f.appendChild(el('span', null, label));
      var inp = el('input', 'calc-fn ' + (cls || ''));
      inp.type = 'text'; inp.value = val; inp.spellcheck = false; inp.setAttribute('autocomplete', 'off');
      f.appendChild(inp);
      return { box: f, input: inp };
    }
    var rowF = el('div', 'calc-row');
    var fFx = field(t('fx'), opts.fx || 'x^2');
    rowF.appendChild(fFx.box);
    pane2.appendChild(rowF);

    var rowR = el('div', 'calc-row');
    var fXmin = field(t('xmin'), opts.xmin != null ? String(opts.xmin) : '-3');
    var fXmax = field(t('xmax'), opts.xmax != null ? String(opts.xmax) : '3');
    rowR.appendChild(fXmin.box); rowR.appendChild(fXmax.box);
    pane2.appendChild(rowR);

    var cv = el('canvas', 'calc-canvas');
    pane2.appendChild(cv);

    var rowC = el('div', 'calc-row');
    var fX0 = field(t('x0'), opts.x0 != null ? String(opts.x0) : '1');
    var fA = field(t('a'), opts.a != null ? String(opts.a) : '0');
    var fB = field(t('b'), opts.b != null ? String(opts.b) : '2');
    rowC.appendChild(fX0.box); rowC.appendChild(fA.box); rowC.appendChild(fB.box);
    pane2.appendChild(rowC);

    var readout = el('div', 'calc-readout');
    pane2.appendChild(readout);
    wrap.appendChild(pane2);

    function compileF() {
      var src = fFx.input.value.trim() || 'x';
      var r = safe(src, { x: 0, ans: state.ans, deg: state.deg });
      if (!r.ok) return { ok: false, error: r.error };
      try {
        var fn = compile(src);
        /* compile() yields a function of a SCOPE OBJECT. The graph, the
           derivative, the integral and the root finder all call f(x) with a
           bare number, so adapt here — calling fn(x) directly made s.x
           undefined and turned every readout into NaN. */
        return {
          ok: true, src: src,
          f: function (xv) { return fn({ x: xv, ans: state.ans, deg: state.deg }); }
        };
      } catch (e) {
        return { ok: false, error: (e && e.code) ? errMsg(e.code, e.detail) : String(e) };
      }
    }
    function numOf(inp, fb) { var v = parseFloat(inp.value); return isFinite(v) ? v : fb; }

    function redraw() {
      if (pane2.hidden) return;
      var c = compileF();
      var xmin = numOf(fXmin.input, -3), xmax = numOf(fXmax.input, 3);
      readout.innerHTML = '';
      if (!c.ok) { readout.textContent = t('err') + ': ' + c.error; readout.classList.add('bad'); return; }
      readout.classList.remove('bad');
      var x0 = numOf(fX0.input, 1), a = numOf(fA.input, 0), b = numOf(fB.input, 2);
      var d = derivativeAt(c.f, x0);
      var integral = integrate(c.f, a, b);
      var rt = rootIn(c.f, Math.min(a, b), Math.max(a, b));
      var fv = c.f(x0);
      drawGraph(cv, c.f, { xmin: xmin, xmax: xmax }, { height: 240, x0: x0, slope: d.value, shade: { a: a, b: b }, root: rt });

      function line(k, v, cls) {
        var r = el('div', 'calc-res ' + (cls || ''));
        r.appendChild(el('span', 'cr-k', k));
        r.appendChild(el('span', 'cr-v', v));
        return r;
      }
      var grid = el('div', 'calc-resgrid');
      grid.appendChild(line('f(x) =', c.src));
      grid.appendChild(line(t('fval'), num(fv)));
      grid.appendChild(line(t('deriv'), num(d.value) + '  (±' + (isFinite(d.err) ? d.err.toExponential(1) : '?') + ')'));
      grid.appendChild(line(t('integ'), num(integral)));
      grid.appendChild(line(t('root'), isFinite(rt) ? num(rt) : t('noRoot')));
      readout.appendChild(grid);
    }
    var raf = null;
    function scheduleDraw() { if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(redraw); }
    [fFx, fXmin, fXmax, fX0, fA, fB].forEach(function (f) {
      f.input.addEventListener('input', scheduleDraw);
    });
    bCalc.addEventListener('click', function () {
      pane1.hidden = false; pane2.hidden = true;
      bCalc.classList.add('on'); bPlot.classList.remove('on');
      input.focus();
    });
    bPlot.addEventListener('click', function () {
      pane1.hidden = true; pane2.hidden = false;
      bPlot.classList.add('on'); bCalc.classList.remove('on');
      scheduleDraw();
    });
    ang.addEventListener('click', function () { state.deg = !state.deg; setAngle(); preview(); scheduleDraw(); });
    setAngle();
    if (opts.mount === 'plot') { bPlot.click(); }
    return wrap;
  }

  function mount(host, opts) {
    if (!host) return null;
    var c = create(opts);
    host.appendChild(c);
    return c;
  }

  /* An exercise-sized collapsible holder. The calculator is built only on the
     first open: a long chapter can hold dozens of exercises and each graph
     pane owns a canvas. */
  function quizBox(opts) {
    var d = el('details', 'calc-box');
    var s = el('summary', 'calc-sum');
    s.innerHTML = '<span class="calc-ic" aria-hidden="true">' +
      '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">' +
      '<rect x="2.5" y="1.6" width="11" height="12.8" rx="2"/><path d="M5 4.4h6M5 8h1.6M9.4 8H11M5 11.2h1.6M9.4 11.2H11"/></svg></span>' +
      '<span class="calc-sumt"></span>';
    s.querySelector('.calc-sumt').textContent = t('open');
    d.appendChild(s);
    var body = el('div', 'calc-body');
    d.appendChild(body);
    var built = false;
    d.addEventListener('toggle', function () {
      if (d.open && !built) { built = true; mount(body, opts || {}); }
    });
    return d;
  }

  SE.Calc = {
    create: create,
    mount: mount,
    quizBox: quizBox,
    evaluate: function (src, scope) { return safe(src, scope || {}); },
    derivative: derivativeAt,
    integrate: integrate,
    root: rootIn
  };
})();
