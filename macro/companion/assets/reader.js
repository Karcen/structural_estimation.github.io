/* Offline reading controls. All economic calculations remain in Python. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const locale=window.MACRO_LOCALE;
  if(locale && !locale.reader())return;
  const t=value=>locale?.text(value)||value;
  const macros = {
    '\\E': '\\mathbb{E}', '\\Prb': '\\mathbb{P}', '\\R': '\\mathbb{R}',
    '\\X': '\\mathcal{X}', '\\D': '\\mathcal{D}', '\\ThetaSpace': '\\Theta',
    '\\norm': '\\left\\lVert #1\\right\\rVert',
    '\\argmax': '\\operatorname*{arg\\,max}', '\\argmin': '\\operatorname*{arg\\,min}',
    '\\plim': '\\operatorname*{plim}', '\\ind': '\\mathbf{1}',
    '\\Var': '\\operatorname{Var}', '\\Cov': '\\operatorname{Cov}'
  };
  let mathErrors = 0;
  $$('.math').forEach(element => {
    let source = element.textContent.trim();
    const displayMode = element.classList.contains('display');
    source = source.replace(/^\\\[([\s\S]*)\\\]$/, '$1').replace(/^\\\(([\s\S]*)\\\)$/, '$1');
    if (!window.katex) return;
    try {
      window.katex.render(source, element, { displayMode, throwOnError: true,
        output: 'htmlAndMathml', strict: 'ignore', macros, trust: false });
      element.dataset.mathRendered = 'true';
      if (displayMode && element.scrollWidth > element.clientWidth + 2) {
        element.tabIndex = 0;
        element.setAttribute('aria-label', t('Equation; scroll horizontally to read the full expression'));
      }
    } catch (error) {
      mathErrors += 1;
      element.classList.add('math-failed');
      element.title = 'The original mathematical source is shown.';
      element.dataset.mathError = error.message;
    }
  });
  document.documentElement.dataset.mathErrors = String(mathErrors);

  const normal = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filters = $('[data-chapter-filter]');
  if (filters) {
    const search = $('#chapter-search', filters);
    const part = $('#part-filter', filters);
    const rows = $$('[data-chapter-row]');
    const count = $('[data-filter-count]');
    const empty = $('[data-filter-empty]');
    const update = () => {
      const words = normal(search.value).trim().split(/\s+/).filter(Boolean);
      let visible = 0;
      rows.forEach(row => {
        const matches = (!part.value || row.dataset.part === part.value) &&
          words.every(word => normal(row.dataset.search).includes(word));
        row.hidden = !matches;
        visible += Number(matches);
      });
      $$('[data-shelf-part]').forEach(group => {
        group.hidden = !$$('[data-chapter-row]', group).some(row => !row.hidden);
      });
      count.textContent = t(visible === rows.length ? `${visible} chapters` : `${visible} of ${rows.length} chapters`);
      empty.hidden = visible !== 0;
    };
    filters.addEventListener('submit', event => event.preventDefault());
    search.addEventListener('input', update);
    part.addEventListener('change', update);
    filters.addEventListener('reset', () => setTimeout(update, 0));
    search.addEventListener('keydown', event => {
      if (event.key === 'Escape') { search.value = ''; update(); }
    });
    update();
  }

  const navSearch = $('[data-nav-search]');
  if (navSearch) {
    const groups = $$('.nav-part');
    const initialOpen = groups.map(group => group.open);
    navSearch.addEventListener('input', () => {
      const query = normal(navSearch.value.trim());
      let count = 0;
      groups.forEach((group, index) => {
        const rows = $$('[data-nav-item]', group);
        rows.forEach(row => {
          row.hidden = !!query && !normal(row.dataset.search).includes(query);
          if (!row.hidden) count += 1;
        });
        group.hidden = rows.every(row => row.hidden);
        group.open = query ? !group.hidden : initialOpen[index];
      });
      $('[data-nav-status]').textContent = query ? t(`${count} matching chapters`) : '';
    });
  }

  const sidebar = $('#reading-sidebar');
  const opener = $('[data-open-nav]');
  if (sidebar && opener) {
    const mobile = window.matchMedia('(max-width: 1000px)');
    let previousFocus = null;
    const setOpen = (open, returnFocus = true) => {
      if (open) previousFocus = document.activeElement;
      document.body.classList.toggle('nav-open', open);
      opener.setAttribute('aria-expanded', String(open));
      sidebar.inert = mobile.matches && !open;
      if (mobile.matches && !open) sidebar.setAttribute('aria-hidden', 'true');
      else sidebar.removeAttribute('aria-hidden');
      if (open) ($('[data-close-nav]', sidebar) || navSearch).focus();
      else if (returnFocus && previousFocus) previousFocus.focus();
    };
    opener.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
    $$('[data-close-nav]').forEach(button => button.addEventListener('click', () => setOpen(false)));
    sidebar.addEventListener('click', event => { if (mobile.matches && event.target.closest('a')) setOpen(false, false); });
    document.addEventListener('keydown', event => {
      if (!document.body.classList.contains('nav-open')) return;
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
      if (event.key === 'Tab') {
        const focusable = $$('a[href],button,input,select,summary,[tabindex="0"]', sidebar)
          .filter(element => element.getClientRects().length && !element.disabled);
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    const changed = () => setOpen(false, false);
    if (mobile.addEventListener) mobile.addEventListener('change', changed);
    else mobile.addListener(changed);
    setOpen(false, false);
  }

  const tocLinks = $$('.on-this-page a[href^="#"]');
  if ('IntersectionObserver' in window && tocLinks.length) {
    const map = new Map(tocLinks.map(link => [decodeURIComponent(link.hash.slice(1)), link]));
    const observer = new IntersectionObserver(entries => {
      const seen = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!seen.length) return;
      tocLinks.forEach(link => link.removeAttribute('aria-current'));
      const link = map.get(seen[0].target.id);
      if (link) link.setAttribute('aria-current', 'location');
    }, { rootMargin: '-5% 0px -65% 0px', threshold: 0 });
    map.forEach((_, id) => { const target = document.getElementById(id); if (target) observer.observe(target); });
  }

  $$('.manuscript pre').forEach(pre => {
    const code = $('code', pre);
    if (!code) return;
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'code-copy'; button.textContent = t('Copy code');
    button.addEventListener('click', async () => {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(code.textContent); copied = true;
        }
      } catch (_) { /* File URLs and browser permissions can require selection. */ }
      if (!copied) {
        const selection = window.getSelection();
        const range = document.createRange(); range.selectNodeContents(code);
        selection.removeAllRanges(); selection.addRange(range);
        try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
        if (copied) selection.removeAllRanges();
      }
      button.textContent = t(copied ? 'Copied' : 'Code selected');
      const status = $('#reader-status');
      if (status) status.textContent = t(copied ? 'Python code copied.' : 'Code selected. Use your browser’s copy command.');
      setTimeout(() => { button.textContent = t('Copy code'); }, 1800);
    });
    pre.append(button);
  });
  // Native fragment navigation can precede local fonts and mathematical layout.
  const alignFragment = () => {
    if (!location.hash) return;
    try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch (_) { /* Non-ID hash. */ }
  };
  if (document.fonts && location.hash) document.fonts.ready.then(alignFragment);
})();
