/* Course controls select retained Python solutions. No model is solved here. */
(() => {
  'use strict';
  const labs = window.MACRO_LABS || [];
  const catalog = window.MACRO_CATALOG || [];
  const storageKey = 'structural-macro-study-v1';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  let storageAvailable = true;
  let state = { completed: [], choices: {}, activeLab: labs[0]?.id };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && typeof saved === 'object') {
      const valid = new Set(catalog.map(chapter => chapter.number));
      state.completed = Array.isArray(saved.completed) ? [...new Set(saved.completed.filter(n => valid.has(n)))] : [];
      state.choices = saved.choices && typeof saved.choices === 'object' ? saved.choices : {};
      if (labs.some(lab => lab.id === saved.activeLab)) state.activeLab = saved.activeLab;
    }
  } catch (_) { storageAvailable = false; }
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch (_) { storageAvailable = false; }
    if (!storageAvailable) $('[data-save-status]').textContent = 'Progress is available for this visit. Browser storage is unavailable.';
  };
  function updateChoice(lab, announce = false) {
    const select = $(`[data-lab-choice="${lab.id}"]`);
    const stored = Number(state.choices[lab.id]);
    const index = Number.isInteger(stored) && stored >= 0 && stored < lab.choices.length ? stored : 0;
    const choice = lab.choices[index];
    select.value = String(index);
    const image = $(`[data-lab-image="${lab.id}"]`);
    image.src = choice.image;
    image.alt = `${lab.title}: ${choice.label}`;
    $(`[data-lab-interpretation="${lab.id}"]`).textContent = choice.interpretation;
    $(`[data-lab-caption="${lab.id}"]`).textContent = `${choice.label}. Calibrated illustration computed in Python.`;
    const data = $(`[data-lab-download="${lab.id}"]`);
    data.href = choice.data;
    data.setAttribute('aria-label', `Download plotted data: ${choice.label}`);
    if (announce) $('[data-lab-status]').textContent = `${lab.title}. ${choice.label}. Figure, interpretation, and data link updated.`;
  }
  function activateLab(id, focus = false, record = true) {
    const lab = labs.find(item => item.id === id) || labs[0];
    if (!lab) return;
    state.activeLab = lab.id;
    $$('[data-lab-tab]').forEach(tab => {
      const active = tab.dataset.labTab === lab.id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (focus && active) { tab.focus(); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    });
    $$('[data-lab-panel]').forEach(panel => { panel.hidden = panel.dataset.labPanel !== lab.id; });
    updateChoice(lab);
    if (record) save();
  }
  labs.forEach(lab => {
    updateChoice(lab);
    $(`[data-lab-choice="${lab.id}"]`).addEventListener('change', event => {
      state.choices[lab.id] = Number(event.target.value);
      updateChoice(lab, true); save();
    });
  });
  const tabs = $$('[data-lab-tab]');
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateLab(tab.dataset.labTab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); activateLab(tabs[next].dataset.labTab, true); }
    });
  });
  const initialHash = location.hash.replace(/^#(?:lab-)?/, '');
  if (labs.some(lab => lab.id === initialHash)) state.activeLab = initialHash;
  activateLab(state.activeLab, false, false);

  function updateProgress(announce = false) {
    const completed = new Set(state.completed);
    $$('[data-study-chapter]').forEach(input => { input.checked = completed.has(Number(input.dataset.studyChapter)); });
    const progress = $('#study-progress');
    progress.max = catalog.length;
    progress.value = completed.size;
    progress.textContent = `${completed.size} of ${catalog.length} chapters`;
    $('[data-progress-text]').textContent = `${completed.size} of ${catalog.length} chapters studied`;
    $('#reset-progress').disabled = completed.size === 0;
    if (announce && storageAvailable) $('[data-save-status]').textContent = `${completed.size} of ${catalog.length} chapters studied. Progress saved in this browser.`;
  }
  $$('[data-study-chapter]').forEach(input => input.addEventListener('change', () => {
    const n = Number(input.dataset.studyChapter);
    state.completed = input.checked ? [...new Set([...state.completed, n])] : state.completed.filter(value => value !== n);
    save(); updateProgress(true);
  }));
  $('#reset-progress').addEventListener('click', () => {
    state.completed = [];
    save(); updateProgress();
    $('[data-save-status]').textContent = storageAvailable ? 'Study progress reset. Your laboratory choices are unchanged.' : 'Study progress reset for this visit.';
  });
  updateProgress();
  window.addEventListener('storage', event => {
    if (event.key !== storageKey || !event.newValue) return;
    try {
      const incoming = JSON.parse(event.newValue);
      if (Array.isArray(incoming.completed)) {
        const valid = new Set(catalog.map(chapter => chapter.number));
        state.completed = [...new Set(incoming.completed.filter(n => valid.has(n)))];
        updateProgress();
      }
    } catch (_) { /* Keep the last valid local study state. */ }
  });
})();
