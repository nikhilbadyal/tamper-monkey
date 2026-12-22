// ==UserScript==
// @name         Yes Bank: allow paste and autofill
// @version      1.1.1
// @description  Allows paste, password manager autofill and right-click on Yes Bank net banking
// @match        https://yesonline.yes.bank.in/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {
  const U = 'login_username|input', P = 'login_password|input';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let busy = false;

  // The page cancels paste with an inline onpaste="return!1"; stop the event before it gets there.
  addEventListener('paste', e => {
    if ([U, P].includes(e.target.id)) e.stopImmediatePropagation();
  }, true);

  // The page registers the Login ID only when the field loses focus, which autofill does
  // not trigger. Send that event once the fill has finished.
  let commit;
  addEventListener('input', e => {
    if (e.target.id !== U || e.isTrusted) return;
    clearTimeout(commit);
    commit = setTimeout(() => e.target.dispatchEvent(new FocusEvent('blur')), 100);
  }, true);

  // The page keeps only the last character of each password change, so a value that
  // arrives all at once is lost. Replay it one character at a time instead.
  addEventListener('input', async e => {
    const el = e.target;
    if (el.id !== P || busy) return;
    const text = el.value.replace(/•/g, '');
    const bulk = !e.isTrusted || e.inputType === 'insertFromPaste' || (e.data || '').length > 1;
    if (!bulk || text.length < 2) return;
    e.stopImmediatePropagation();
    busy = true;
    const send = v => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    await wait(300);
    el.focus();
    send('');
    await wait(60);
    for (const c of text) { send(el.value + c); await wait(60); }
    busy = false;
  }, true);

  addEventListener('change', e => {
    if (busy && e.target.id === P) e.stopImmediatePropagation();
  }, true);

  // The page cancels the right-click menu everywhere; stop the event before it gets there.
  addEventListener('contextmenu', e => e.stopImmediatePropagation(), true);
})();
