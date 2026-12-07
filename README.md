# Amazon Subscribe & Save Canceller

[![Version](https://img.shields.io/badge/version-2.0.0-232f3e?style=flat-square)](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/releases)
[![License](https://img.shields.io/badge/license-MIT-4c1?style=flat-square)](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/LICENSE)
[![Marketplaces](https://img.shields.io/badge/marketplaces-23_worldwide-ff9900?style=flat-square)](#supported-marketplaces)
[![Execution](https://img.shields.io/badge/execution-100%25_local-007185?style=flat-square)](#privacy--permissions)

An open-source desktop browser userscript that sequentially cancels active Amazon Subscribe & Save subscriptions via a compact on-page control panel across all Amazon marketplaces worldwide.

**[Install Script (v2.0.0)](https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/main/amazon-subscribe-and-save-canceller.user.js)** · **[View Source](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/amazon-subscribe-and-save-canceller.user.js)** · **[Report an Issue](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/issues)**

---

## Features

- **Worldwide Marketplace Support:** Works across 23 Amazon domains using language-independent DOM selectors, with an interface in English and German (`EN` / `DE` toggle in the header).
- **Sequential Cancellation:** Cancels visible subscriptions one by one with randomized delays (~1.8–2.9 s), progress bar, estimated remaining time, and live card highlighting on the page.
- **Keep-Filter (Whitelist):** Protects specific items using comma-separated title keywords (e.g. `coffee, diapers`) with a live match preview and multi-stage checks against full product titles.
- **Auto-Scroll (`Load all`):** Automatically scrolls down and clicks "Show more" buttons so lazy-loaded subscriptions on long lists are not missed.
- **Optional Controls:** Set a maximum count (`Max count`, e.g. `1` to test a single item), enable **Dry-run** to test dialogs without cancelling, or choose an optional cancellation reason.
- **Built-in Safeguards:** Instant **Stop** button, passive verification of Amazon's server response (`cancelSubscriptionAction`), and automatic pause on login, 2FA, CAPTCHA, or repeated errors.

<details>
<summary><strong>Supported Marketplaces (23 Amazon Domains)</strong></summary>

<br>

- **Americas:** `amazon.com` (US), `amazon.ca` (CA), `amazon.com.mx` (MX), `amazon.com.br` (BR)
- **Europe:** `amazon.de` (DE), `amazon.co.uk` (UK), `amazon.fr` (FR), `amazon.it` (IT), `amazon.es` (ES), `amazon.nl` (NL), `amazon.pl` (PL), `amazon.se` (SE), `amazon.com.be` (BE), `amazon.ie` (IE), `amazon.com.tr` (TR)
- **Asia-Pacific:** `amazon.co.jp` (JP), `amazon.com.au` (AU), `amazon.in` (IN), `amazon.sg` (SG)
- **Middle East & Africa:** `amazon.ae` (AE), `amazon.sa` (SA), `amazon.eg` (EG), `amazon.co.za` (ZA)

</details>

---

## Installation

This script requires a userscript manager such as **Tampermonkey** (or **Violentmonkey**). No technical or coding experience is required.

### 1. Install a Userscript Manager

- **Chrome / Brave / Opera / Vivaldi:** [Tampermonkey on Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox:** [Tampermonkey on Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
- **Microsoft Edge:** [Tampermonkey on Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
- **Safari:** [tampermonkey.net](https://www.tampermonkey.net/)

> [!NOTE]
> **Required step in Chrome, Edge, and Brave:**  
> Open `chrome://extensions` (or `edge://extensions`), click **Details** on **Tampermonkey**, and enable **Allow User Scripts** (or toggle **Developer mode** in the top-right corner). Reload the Amazon page afterward.

### 2. Install the Script

1. Open the direct installation link: [amazon-subscribe-and-save-canceller.user.js (v2.0.0)](https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/main/amazon-subscribe-and-save-canceller.user.js).
2. Tampermonkey will open an installation preview automatically — click **Install**.

---

## Usage

1. Open your local Amazon Subscribe & Save page (e.g. `https://www.amazon.com/auto-deliveries` or `https://www.amazon.de/auto-deliveries`) in a desktop browser and select the **Subscriptions** tab.
2. The **S&S Canceller** panel appears in the bottom-right corner (`EN`/`DE` switches language, `⇄` moves it to the left side, `–` collapses it).
3. For long lists, click **Load all** first to load every subscription onto the page.
4. *(Optional)* Enter keywords under **Keep these subscriptions** to protect specific items, or expand **More options** to set a **Max count**, select a reason, or enable **Dry-run**.
5. Click **Cancel all**, confirm the dialog, and keep the tab open until the status banner shows completion.

### Controls Overview

| Control | Description |
| :--- | :--- |
| **Keep these subscriptions** | Comma-separated keywords (case-insensitive). Matching subscriptions are highlighted in blue and skipped. |
| **Load all** | Automatically scrolls to the bottom and triggers "Show more" buttons to load all cards. |
| **Cancel all / Stop** | Starts sequential cancellation (after confirmation) or aborts the running process immediately. |
| **More options** | Collapsible section for **Dry-run** (test without cancelling), **Max count** (`0` = all), and **Cancellation reason** *(empty recommended)*. |
| **Details / log & Copy log** | Expandable activity log (auto-opens on errors) with a one-click copy button for troubleshooting. |

---

## Privacy & Permissions

- **100% Local Execution:** The script never contacts external servers. It only interacts with the standard UI controls on Amazon's Subscribe & Save pages.
- **No Credential Access:** Uses your existing, already logged-in Amazon browser session.
- **Minimal Permissions (`@grant none`):** No elevated userscript privileges are requested. The script only runs on `/auto-deliveries*`, `/gp/auto-deliveries*`, and `/gp/subscribe-and-save/manager*` paths of the 23 supported Amazon domains.

---

## Troubleshooting & Removal

<details>
<summary>The control panel does not appear</summary>

1. Make sure you are on the desktop version of your Amazon marketplace's `/auto-deliveries` page (mobile layouts are not supported).
2. Click the **Tampermonkey** toolbar icon and verify that both the extension and the script are enabled.
3. In Chrome, Edge, or Brave, ensure **Allow User Scripts** (or **Developer mode**) is enabled under Tampermonkey's extension details, then reload the page.

</details>

<details>
<summary>The panel shows "0 subs" even though I have active subscriptions</summary>

Check that the **Subscriptions** tab (not **Deliveries**) is active. Whenever 0 items are detected, the panel automatically displays a button to switch to the **Subscriptions** tab. Click **Load all** afterward if needed.

</details>

<details>
<summary>Interrupted by a login, 2FA, or CAPTCHA prompt</summary>

The script detects authentication, 2FA, and CAPTCHA screens automatically and stops immediately. Complete the verification manually, reload the Subscribe & Save page, and restart for the remaining items.

</details>

<details>
<summary>Restoring a cancelled subscription</summary>

Cancelled Subscribe & Save items remain visible in your Amazon cancellation history and can be reactivated there or directly from the product page at any time.

</details>

<details>
<summary>Disabling or removing the script</summary>

Click the **Tampermonkey** icon in your browser toolbar. Toggle the switch next to the script to disable it temporarily, or open the **Dashboard** and click the trash icon to remove it permanently.

</details>

---

## License & Disclaimer

Released under the [MIT License](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/LICENSE).

This is an independent open-source project and is not affiliated with or endorsed by Amazon. Use at your own risk; users are responsible for complying with Amazon's Terms of Service. Because Amazon may update its frontend at any time, please report issues via [GitHub Issues](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/issues) (ideally with the copied log).

---

## AI / LLM Disclosure

This repository — including the userscript code (`amazon-subscribe-and-save-canceller.user.js`) and `README.md` — was created with the assistance of a Large Language Model (LLM).

- **Model:** Gemini 4 Neon (Google) — multimodal, Transformer-based Large Language Model.
- **Environment:** Gemini for Web (Paid Tier) within the source-grounded Gemini Notebook workspace (December 2026).
- **Development:** Architecture, iterative code audits (v1.0.0–v2.0.0), and documentation were developed interactively based on locally provided HTML/DOM snippets (not included in this repository). Direction, browser testing, and publication were carried out by the repository maintainer.
- **Limitation:** The code was drafted and audited statically by the LLM rather than executed live by it. Use at your own responsibility — for a first run, testing with **Dry-run** or **Max count (`1`)** is recommended.
