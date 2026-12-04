/* i18n.js — language state, lookup, date-free helpers.
   UI strings live in data/translations.js as window.SE_UI;
   content strings are authored inline as {zh, en} objects. */
(function () {
  'use strict';
  var SE = window.SE = window.SE || {};
  var KEY = 'se.lang';

  function detect() {
    // A portable course link can choose its initial language, including offline.
    var requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'zh' || requested === 'en') return requested;
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* file:// privacy */ }
    if (saved === 'zh' || saved === 'en') return saved;
    return 'en';
  }

  var state = { lang: detect() };

  SE.i18n = {
    lang: function () { return state.lang; },
    setLang: function (l) {
      state.lang = (l === 'zh') ? 'zh' : 'en';
      try { localStorage.setItem(KEY, state.lang); } catch (e) {}
      var html = document.documentElement;
      html.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
      SE.i18n.emit();
    },
    // L('key') or L('a.b.c') against window.SE_UI
    L: function (key) {
      var d = window.SE_UI || {};
      var parts = key.split('.');
      for (var i = 0; i < parts.length && d != null; i++) d = d[parts[i]];
      if (d == null) return key;
      return (typeof d === 'string') ? d : (d[state.lang] != null ? d[state.lang] : d.en || '');
    },
    // T({zh,en}) picks the active language
    T: function (pair) {
      if (pair == null) return '';
      if (typeof pair === 'string') return pair;
      var v = pair[state.lang];
      return (v != null) ? v : (pair.en != null ? pair.en : '');
    },
    // TL(pair) returns the other language (used by toggle caption hints)
    other: function () { return state.lang === 'zh' ? 'en' : 'zh'; },
    listeners: [],
    on: function (fn) { SE.i18n.listeners.push(fn); },
    emit: function () {
      for (var i = 0; i < SE.i18n.listeners.length; i++) {
        try { SE.i18n.listeners[i](state.lang); } catch (e) {}
      }
    }
  };
})();
