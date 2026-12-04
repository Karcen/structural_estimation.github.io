/* progress.js — localStorage learning record.
   State: { v:1, read:{chId:ts}, cur:chId, quiz:{qid:bool}, last:{ch,sec}, lang } */
(function () {
  'use strict';
  var SE = window.SE;
  var KEY = 'se.progress.v1';
  var store = null;

  function load() {
    if (store) return store;
    try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
    if (!store.read) store.read = {};
    if (!store.quiz) store.quiz = {};
    if (!store.last) store.last = {};
    return store;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
  }
  function listeners() { SE.progress._ls = SE.progress._ls || []; return SE.progress._ls; }

  SE.progress = {
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} store = null; this.emit(); },
    isRead: function (ch) { return !!load().read[ch]; },
    markRead: function (ch) {
      if (!ch) return;
      var s = load();
      if (!s.read[ch]) { s.read[ch] = Date.now(); save(); this.emit(); }
    },
    setCurrent: function (ch, sec) {
      var s = load();
      var changed = s.last.ch !== ch || s.last.sec !== sec;
      s.last = { ch: ch || null, sec: sec || null };
      if (changed) { save(); this.emit(); }
    },
    current: function () { return load().last; },
    quizSet: function (qid, ok) {
      var s = load();
      var had = s.quiz[qid];
      s.quiz[qid] = ok ? '1' : '0';
      if (had !== s.quiz[qid]) { save(); this.emit(); }
    },
    quizState: function (qid) { return load().quiz[qid]; },
    /* overall completion = fraction of chapters marked read (quiz light optional) */
    pct: function () {
      var meta = window.SE_META;
      if (!meta) return 0;
      var s = load();
      var done = meta.chapters.filter(function (c) { return s.read[c.id]; }).length;
      return Math.round(100 * done / meta.chapters.length);
    },
    readCount: function () {
      var meta = window.SE_META; if (!meta) return 0;
      var s = load();
      return meta.chapters.filter(function (c) { return s.read[c.id]; }).length;
    },
    on: function (fn) { listeners().push(fn); },
    emit: function () { listeners().forEach(function (f) { try { f(); } catch (e) {} }); }
  };
})();
