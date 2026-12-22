// ==UserScript==
// @name         ICICI Bank: allow paste
// @version      1.0.0
// @description  Allows paste in the password field on the ICICI net banking login page
// @match        https://retailnetbanking.icici.bank.in/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {
  // The page cancels paste on this field with preventDefault(). Make that call do nothing
  // and let the event continue, so the page's other listeners still see the paste.
  addEventListener('paste', e => {
    if (e.target.closest?.('#password[name="password-l"]')) e.preventDefault = () => {};
  }, true);
})();
