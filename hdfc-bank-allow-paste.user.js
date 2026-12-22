// ==UserScript==
// @name         HDFC Bank: allow paste
// @version      1.1.0
// @description  Allows paste in the login fields and right-click on HDFC net banking
// @match        https://now.hdfc.bank.in/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {
  // The page cancels paste on these fields with preventDefault(). Make that call do nothing
  // and let the event continue, so the page's other listeners still see the paste.
  addEventListener('paste', e => {
    if (e.target.closest?.('#kc-form-login #username, #kc-form-login #password')) e.preventDefault = () => {};
  }, true);

  // The page cancels the right-click menu everywhere; stop the event before it gets there.
  addEventListener('contextmenu', e => e.stopImmediatePropagation(), true);
})();
