/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Carry valid portal preferences into either independently usable course. */
(() => {
  'use strict';
  const macro = document.currentScript.dataset.course === 'macro';
  const parameters = new URLSearchParams(location.search);
  const theme = parameters.get('theme'), language = parameters.get('lang');
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(macro ? 'macro-course-theme' : 'se.theme',theme); } catch (_) {}
  }
  if (language === 'en' || language === 'zh') {
    try { localStorage.setItem(macro ? 'macro-course-language' : 'se.lang',language); } catch (_) {}
  }
  document.addEventListener('click',event => {
    const control = event.composedPath().some(node => node instanceof Element && node.matches('#btnTheme,#btnLang,#theme-button'));
    if (!control) return;
    try {
      const url = new URL(location.href);
      url.searchParams.set('theme',document.documentElement.dataset.theme);
      url.searchParams.set('lang',document.documentElement.lang.startsWith('zh') ? 'zh' : 'en');
      history.replaceState(null,'',url.href);
    } catch (_) {}
  });
})();
