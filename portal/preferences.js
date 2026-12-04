/* Apply the portal's saved appearance before first paint. */
(() => {
  'use strict';
  const parameters = new URLSearchParams(location.search);
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const validLanguage = value => ['en', 'zh'].includes(value);
  const validTheme = value => ['light', 'dark'].includes(value);
  const requestedLanguage = parameters.get('lang'), requestedTheme = parameters.get('theme');
  const savedLanguage = read('structural-estimation-portal-language');
  const savedTheme = read('structural-estimation-portal-theme');
  const lang = validLanguage(requestedLanguage) ? requestedLanguage : validLanguage(savedLanguage) ? savedLanguage : 'zh';
  const theme = validTheme(requestedTheme) ? requestedTheme : validTheme(savedTheme) ? savedTheme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  document.documentElement.dataset.theme = theme;
  window.PORTAL_PREFERENCES = {lang, theme};
})();
