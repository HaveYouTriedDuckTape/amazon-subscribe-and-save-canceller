# Amazon Subscribe & Save Canceller

[![Version](https://img.shields.io/badge/version-2.0.0-1f2937?style=flat-square)](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/releases)
[![License](https://img.shields.io/badge/license-MIT-1f2937?style=flat-square)](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/LICENSE)

A lightweight desktop browser userscript that sequentially cancels active Amazon Subscribe & Save subscriptions via an on-page control panel across 23 Amazon marketplaces worldwide. It runs entirely locally in your existing browser session and includes a keyword keep-filter, auto-scrolling for long lists, optional limits, a dry-run mode, and automatic stops on login, 2FA, or CAPTCHA prompts.

---

## Installation

No coding experience is required. Setup takes about two minutes.

### 1. Install a userscript manager

A userscript manager is a free browser extension that lets your browser run small helper scripts on specific websites. Install **Tampermonkey** (or **Violentmonkey**) for your browser:

- **Chrome, Brave, Opera, Vivaldi:** [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
- **Microsoft Edge:** [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
- **Safari:** [tampermonkey.net](https://www.tampermonkey.net/)

> [!NOTE]
> **Chrome, Edge, and Brave users:** Open `chrome://extensions` (or `edge://extensions`), click **Details** on Tampermonkey, and enable **Allow User Scripts** (or toggle **Developer mode** in the top-right corner). Reload Amazon afterward.

### 2. Add the script

1. Click the installation link: **[amazon-subscribe-and-save-canceller.user.js](https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/main/amazon-subscribe-and-save-canceller.user.js)**
2. Tampermonkey opens a confirmation tab automatically — click **Install**.

---

## Usage

1. Open your Amazon Subscribe & Save page on a desktop browser (for example [amazon.com/auto-deliveries](https://www.amazon.com/auto-deliveries), [amazon.co.uk/auto-deliveries](https://www.amazon.co.uk/auto-deliveries), or [amazon.de/auto-deliveries](https://www.amazon.de/auto-deliveries)) and make sure the **Subscriptions** tab is selected.
2. The **S&S Canceller** panel appears in the bottom-right corner. Use `EN`/`DE` to switch the interface language, `⇄` to move the panel to the left side, or `–` to collapse it.
3. If you have a long list of subscriptions, click **Load all** first so every item is loaded onto the page.
4. *(Optional)* Enter comma-separated keywords under **Keep these subscriptions** (e.g. `coffee, diapers`) to exclude specific items, or expand **More options** to set a **Max count**, pick a reason, or enable **Dry-run**.
5. Click **Cancel all**, confirm the prompt, and leave the tab open until the status banner indicates completion. You can abort at any time with **Stop**.

### Controls

| Control | Function |
| :--- | :--- |
| **Keep these subscriptions** | Comma-separated title keywords (case-insensitive). Matching items are highlighted in blue and skipped. |
| **Load all** | Scrolls down and triggers "Show more" buttons to load lazy-loaded subscriptions. |
| **Cancel all / Stop** | Starts sequential cancellation after confirmation, or stops the run immediately. |
| **More options** | Contains **Dry-run** (tests dialogs without cancelling), **Max count** (`0` = all; e.g. `1` to test a single item), and an optional **Cancellation reason** *(empty recommended)*. |
| **Show details / log** | Expandable activity log (opens automatically on errors) with a **Copy log** button. |

---

## Privacy & Supported Marketplaces

- **Local only:** No external servers are contacted; the script only interacts with standard Amazon page elements in your logged-in browser session.
- **Minimal permissions (`@grant none`):** No elevated extension privileges are requested. Execution is restricted to `/auto-deliveries*`, `/gp/auto-deliveries*`, and `/gp/subscribe-and-save/manager*` paths on the supported Amazon domains.

<a id="supported-marketplaces"></a>
<details>
<summary>Supported Amazon marketplaces (23 domains)</summary>

<br>

- **Americas:** `amazon.com`, `amazon.ca`, `amazon.com.mx`, `amazon.com.br`
- **Europe:** `amazon.de`, `amazon.co.uk`, `amazon.fr`, `amazon.it`, `amazon.es`, `amazon.nl`, `amazon.pl`, `amazon.se`, `amazon.com.be`, `amazon.ie`, `amazon.com.tr`
- **Asia-Pacific:** `amazon.co.jp`, `amazon.com.au`, `amazon.in`, `amazon.sg`
- **Middle East & Africa:** `amazon.ae`, `amazon.sa`, `amazon.eg`, `amazon.co.za`

</details>

---

## Troubleshooting

<details>
<summary>The control panel does not appear</summary>

1. Confirm you are using a desktop browser on your Amazon marketplace's `/auto-deliveries` page (mobile layouts are not supported).
2. Click the **Tampermonkey** toolbar icon and verify that both the extension and the script are enabled.
3. In Chrome, Edge, or Brave, verify that **Allow User Scripts** (or **Developer mode**) is enabled under Tampermonkey's extension details, then reload the page.

</details>

<details>
<summary>The panel shows "0 subs" despite active subscriptions</summary>

Make sure the **Subscriptions** tab (not **Deliveries**) is open. When zero items are detected, the panel shows a button to switch directly to the **Subscriptions** tab. Click **Load all** afterward if items load lazily.

</details>

<details>
<summary>Interrupted by a login, 2FA, or CAPTCHA prompt</summary>

The script stops automatically whenever Amazon requests authentication or verification. Complete the prompt manually, reload the Subscribe & Save page, and run the script again for any remaining items.

</details>

<details>
<summary>Restoring a cancelled subscription</summary>

Cancelled items remain in your Amazon Subscribe & Save cancellation history and can be reactivated there or from the product page at any time.

</details>

<details>
<summary>Disabling or removing the script</summary>

Click the **Tampermonkey** icon in your browser toolbar. Use the toggle next to the script to disable it temporarily, or open the **Dashboard** and click the trash icon to remove it completely.

</details>

---

## License & Disclaimer

- **License:** Released under the [MIT License](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/LICENSE).
- **Disclaimer:** Independent open-source project not affiliated with or endorsed by Amazon. Use at your own risk; users are responsible for complying with Amazon's Terms of Service. If Amazon changes its page layout, please report the issue via [GitHub Issues](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/issues) along with the copied log.
- **AI / LLM Disclosure:** The userscript (`amazon-subscribe-and-save-canceller.user.js`) and this documentation were created and iteratively audited with **Gemini 4 Neon** (Google, Gemini for Web Paid Tier / Gemini Notebook, December 2026) based on locally provided HTML/DOM snippets not included in this repository. Project direction, browser testing, and release management were performed by the maintainer; because the LLM drafted and audited the code statically without live execution, testing with **Dry-run** or **Max count (`1`)** is recommended on first use.

---

#### Does anyone have a coffee for me 🥹? 
<Details>
  <summary><b>Support</b></summary>

  If you like this project, you can support me by buying me a coffee. Thanks! 🫶

  [![Ko-fi](https://img.shields.io/badge/support_me_on_ko--fi-F16061?style=for-the-badge&logo=kofi&logoColor=f5f5f5)](https://ko-fi.com/haveyoutriedducktape)

