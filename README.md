# tamper-monkey

Userscripts for [Tampermonkey](https://www.tampermonkey.net/).

| Script | Site | What it does |
|---|---|---|
| [yes-bank-paste-autofill.user.js](yes-bank-paste-autofill.user.js) | `yesonline.yes.bank.in` | Allows paste and password manager autofill on the login page, and right-click |
| [hdfc-bank-allow-paste.user.js](hdfc-bank-allow-paste.user.js) | `now.hdfc.bank.in` | Allows paste on the login page, and right-click |
| [icici-bank-allow-paste.user.js](icici-bank-allow-paste.user.js) | `retailnetbanking.icici.bank.in` | Allows paste in the login password field, and right-click |
| [sbi-yono-allow-paste.user.js](sbi-yono-allow-paste.user.js) | `yonoretail.sbi.bank.in` | Allows paste in the login fields, and right-click |

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open the raw script for [Yes Bank](https://raw.githubusercontent.com/nikhilbadyal/tamper-monkey/main/yes-bank-paste-autofill.user.js), [HDFC Bank](https://raw.githubusercontent.com/nikhilbadyal/tamper-monkey/main/hdfc-bank-allow-paste.user.js), [ICICI Bank](https://raw.githubusercontent.com/nikhilbadyal/tamper-monkey/main/icici-bank-allow-paste.user.js) or [SBI YONO](https://raw.githubusercontent.com/nikhilbadyal/tamper-monkey/main/sbi-yono-allow-paste.user.js) and click **Install**. If the prompt doesn't appear, create a new script in the Tampermonkey dashboard, delete the template and paste the code in.
3. In Chrome or Brave, open the extensions page, go to Tampermonkey → **Details**, and:
   - turn on **Allow User Scripts** (some versions need **Developer mode** instead)
   - under **Site access**, allow the bank's site: `https://yesonline.yes.bank.in/*`, `https://now.hdfc.bank.in/*`, `https://retailnetbanking.icici.bank.in/*` or `https://yonoretail.sbi.bank.in/*`
4. Reload the login page. The script should be listed in the Tampermonkey menu.

## Updating

The scripts have no auto-update link, so a change here never alters what runs on your bank's page by itself. To update, open the raw script again and confirm the update in Tampermonkey.

## Right-click

All four banks cancel the browser's right-click menu across the whole page. Each script stops the `contextmenu` event before the page's code sees it, so the normal menu opens.

## Yes Bank: allow paste and autofill

### The problem

The Yes Bank net banking login page breaks password managers in three ways:

1. **Paste is blocked.** The Login ID and password fields have `onpaste="return!1"`, which cancels every paste.
2. **Autofill is corrupted.** The page swaps the password for `•` characters and rebuilds the real one in a hidden variable. On each change it adds only the last character of the field, because it expects one key press at a time. When a password manager fills everything at once, most of the password is lost, even if the field looks full.
3. **An autofilled Login ID is ignored.** The page registers the Login ID only when the field loses focus, which autofill does not trigger. The field looks filled, but login fails with "Login ID must be entered".

### How the script fixes it

- It stops the paste event before the page's handler can cancel it.
- When a password arrives all at once, it clears the field and re-enters the password one character at a time, so the page stores all of it.
- After the Login ID is autofilled, it sends the field a `blur` event so the page registers the value.

The script makes no network requests, stores nothing, and never submits the form. It runs only on `https://yesonline.yes.bank.in/*`.

### Usage

1. Fill or paste your Login ID and password.
2. Stay on the tab for about 2 seconds while the password is re-entered. Browsers slow down background tabs, so switching away makes this take much longer.
3. On first use, click the eye icon to check the password is complete.
4. Log in.

Keep the eye icon off while filling.

### Troubleshooting

| Symptom | Fix |
|---|---|
| Menu says "Tampermonkey has no access to this page" | Allow the site under **Site access** (install step 3) |
| Script is not listed in the menu | Check it is enabled and **Allow User Scripts** is on, then reload |
| Password is incomplete | Turn the eye icon off, clear the field, fill again and wait before switching tabs |
| "Login ID must be entered" although the field is filled | Update the script to 1.1.1 or later |
| It stopped working after a bank update | The script depends on the field IDs `login_username\|input` and `login_password\|input`, which may have changed |

### Testing status

Checked in Brave in December 2026 using dummy text and simulated autofill events, without submitting the form.

## HDFC Bank: allow paste

### The problem

The HDFC net banking login page cancels every paste into the User ID and password fields by calling `preventDefault()` on the paste event. Unlike Yes Bank, it does not corrupt values that are filled all at once.

### How the script fixes it

It turns that `preventDefault()` call into a no-op for paste events on those two fields. The event still reaches the page's other listeners. OTP, card and password reset fields are left alone.

The script makes no network requests, stores nothing, and never submits the form.

### Usage

Paste or autofill as usual. Pick the **Personal Banking** or **Credit Cards/Loans Only** tab first, because switching tabs clears both fields.

### Testing status

Checked in Brave in December 2026 using simulated paste and autofill events with dummy text, without submitting the form.

## ICICI Bank: allow paste

### The problem

The ICICI net banking login page cancels paste in the password field: an Angular directive (`appBlockCopyPaste`) calls `preventDefault()` on the paste event. The User ID field is not blocked, and values that are filled all at once are not corrupted.

### How the script fixes it

It turns that `preventDefault()` call into a no-op for paste events on the login password field. The event still reaches the page's other listeners. The OTP field is left alone.

The script makes no network requests, stores nothing, and never submits the form.

### Testing status

Checked in Brave in December 2026 using simulated paste and autofill events with dummy text, without submitting the form.

## SBI YONO: allow paste and right-click

### The problem

The SBI YONO login page wraps the Username and Password fields in elements with `onpaste="return false"`, which cancels every paste. Values that are filled all at once are not corrupted.

### How the script fixes it

It stops the paste event on those two fields before it reaches the wrappers. The field ids are generated by the page, so the script finds the fields by the structure of the login form. If SBI changes that structure, paste will be blocked again.

The script makes no network requests, stores nothing, and never submits the form.

### Testing status

Checked in Brave in December 2026 using simulated paste, right-click and autofill events with dummy text, without submitting the form.

## Disclaimer

This is an unofficial project, not affiliated with or endorsed by Yes Bank, HDFC Bank, ICICI Bank or SBI. Read the code before running any script on a banking site, and use it at your own risk.
