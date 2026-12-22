// ==UserScript==
// @name         SBI YONO: allow paste and right-click
// @version      1.0.0
// @description  Allows paste in the login fields and right-click on SBI YONO net banking
// @match        https://yonoretail.sbi.bank.in/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {
  // The login fields sit inside wrappers with onpaste="return false"; stop the event before
  // it gets there. Field ids are generated, so match on the login form's structure instead.
  const FIELDS = 'form:has(app-virtual-keyboard) dff-inputfield[onpaste] input';
  addEventListener('paste', e => {
    if (e.target.closest?.(FIELDS)) e.stopImmediatePropagation();
  }, true);

  // The page cancels the right-click menu everywhere; stop the event before it gets there.
  addEventListener('contextmenu', e => e.stopImmediatePropagation(), true);
})();
