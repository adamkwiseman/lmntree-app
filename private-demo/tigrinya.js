(() => {
  'use strict';
  const gate = document.getElementById('gate');
  const formArea = document.getElementById('form');
  const form = document.getElementById('translateForm');
  const input = document.getElementById('english');
  const go = document.getElementById('go');
  const status = document.getElementById('status');
  const result = document.getElementById('result');
  const access = window.LMNRohingyaTeacherBridge;
  if (!access || !form) return;
  let active = null;
  const reset = () => {
    const old = active;
    active = null;
    old?.abort();
    go.disabled = false;
    status.textContent = '';
    result.textContent = '';
  };
  const reveal = async () => {
    if (!await access.canTranslate()) return;
    gate.hidden = true;
    formArea.hidden = false;
    input.focus();
  };
  const conceal = () => {
    reset();
    input.value = '';
    formArea.hidden = true;
    gate.hidden = false;
  };
  window.addEventListener('lmn:teacher-ready', reveal);
  window.addEventListener('lmn:teacher-signout', conceal);
  window.addEventListener('pagehide', conceal);
  input.addEventListener('input', reset);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text || text.length > 280 || active || formArea.hidden) return;
    const request = new AbortController();
    active = request;
    go.disabled = true;
    status.textContent = 'Translating…';
    result.textContent = '';
    let timedOut = false;
    const timeout = setTimeout(() => { timedOut = true; request.abort(); }, 12000);
    try {
      if (!await access.canTranslate()) { conceal(); return; }
      if (active !== request || request.signal.aborted) return;
      const response = await fetch('https://us-central1-eco-groove-475802-i4.cloudfunctions.net/lmn-translate', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'omit',
        cache: 'no-store', referrerPolicy: 'no-referrer', redirect: 'error',
        body: JSON.stringify({action: 'translate', lang: 'ti', text}), signal: request.signal
      });
      if (response.status === 429) {
        if (active === request) status.textContent = 'Translation is busy. Please try again shortly.';
        return;
      }
      if (!response.ok) throw new Error();
      const data = await response.json();
      const translation = typeof data.translation === 'string' ? data.translation.trim() : '';
      if (!translation || translation.length > 1500 || !/[\u1200-\u137f]/u.test(translation)) throw new Error();
      if (active !== request) return;
      result.textContent = translation;
      status.textContent = 'Translation ready.';
    } catch {
      if (active === request) status.textContent = timedOut
        ? 'Translation took too long. Try again.' : 'Could not translate this sentence. Try again.';
    } finally {
      clearTimeout(timeout);
      if (active === request) { active = null; go.disabled = false; }
    }
  });
  void reveal();
})();
