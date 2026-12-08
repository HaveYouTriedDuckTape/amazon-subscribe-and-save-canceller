# Amazon Subscribe & Save Canceller

[![Version](https://img.shields.io/badge/version-2.0.1-1f2937?style=flat-square)](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/releases)
[![License](https://img.shields.io/badge/license-MIT-1f2937?style=flat-square)](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/LICENSE)

A lightweight desktop browser userscript that sequentially cancels active Amazon Subscribe & Save subscriptions via an on-page control panel across 23 Amazon marketplaces worldwide. It runs entirely locally in your existing browser session and provides a live keyword keep-filter, auto-scrolling for long lists, optional limits, a dry-run mode, and automatic stops on login, 2FA, or CAPTCHA prompts.

---

## Installation

### 1. Install a userscript manager

Install **Tampermonkey** (or **Violentmonkey**), a free browser extension that runs small helper scripts on specific websites:

- **Chrome, Brave, Opera, Vivaldi:** [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
- **Microsoft Edge:** [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
- **Safari:** [tampermonkey.net](https://www.tampermonkey.net/)

> [!NOTE]
> **Chrome, Edge, and Brave:** Open `chrome://extensions` (or `edge://extensions`), select **Details** for Tampermonkey, and enable **Allow User Scripts** (or enable **Developer mode** in the top-right corner). Reload Amazon afterward.

### 2. Install the script

1. Open the direct installation link: **[amazon-subscribe-and-save-canceller.user.js](https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/main/amazon-subscribe-and-save-canceller.user.js)**
2. Confirm the prompt in Tampermonkey by clicking **Install**.

---

## Usage

1. Open your Amazon Subscribe & Save page in a desktop browser (e.g. [amazon.com/auto-deliveries](https://www.amazon.com/auto-deliveries), [amazon.co.uk/auto-deliveries](https://www.amazon.co.uk/auto-deliveries), or [amazon.de/auto-deliveries](https://www.amazon.de/auto-deliveries)) and select the **Subscriptions** tab.
2. The **S&S Canceller** panel appears in the bottom-right corner. Use `EN`/`DE` to switch the interface language, `⇄` to dock the panel on the left, or `–` to collapse it.
3. For long subscription lists, click **Load all** first so lazy-loaded items are loaded into the page.
4. *(Optional)* Enter comma-separated keywords under **Keep these subscriptions** (e.g. `coffee, diapers`) to exclude items, or expand **More options** to set a **Max count**, select a cancellation reason, or enable **Dry-run**.
5. Click **Cancel all**, confirm the dialog, and keep the tab open until the status banner reports completion. Click **Stop** at any time to abort immediately.

### Controls

| Control | Function |
| :--- | :--- |
| **Keep these subscriptions** | Comma-separated, case-insensitive title keywords. Matching items are outlined in blue live on the page and skipped (verified against both card and dialog titles). |
| **Load all** | Scrolls to the bottom, waits for active loading indicators, and clicks "Show more" buttons until all subscriptions are loaded. |
| **Cancel all / Stop** | Starts sequential cancellation (live by default, after confirmation) or stops execution immediately. |
| **More options** | Provides **Dry-run** (tests dialogs without cancelling), **Max count** (`0` = all; e.g. `1` to test a single item), and an optional **Cancellation reason** *(empty recommended)*. |
| **Show details / log** | Expandable activity log (opens automatically on errors) with a **Copy log** button. |

During execution, cards are outlined directly on the page by status: **orange** (in progress), **green** (completed), **blue** (kept by filter), and **red** (error).

---

## Privacy, Safety & Supported Marketplaces

- **Local execution:** No external servers are contacted. The script interacts solely with Amazon's standard page controls in your logged-in browser session.
- **Minimal permissions (`@grant none`):** No elevated extension privileges are requested. Execution is restricted to `/auto-deliveries*`, `/gp/auto-deliveries*`, and `/gp/subscribe-and-save/manager*` on the supported domains.
- **Built-in safeguards:** Passively verifies Amazon's server response for each cancellation, applies a three-stage keep-filter check before submitting, and aborts automatically on login, 2FA, CAPTCHA prompts, or repeated consecutive errors.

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

1. Verify that you are using a desktop browser on your marketplace's `/auto-deliveries` page (mobile layouts are not supported).
2. Click the **Tampermonkey** toolbar icon and confirm that both the extension and the script are enabled.
3. In Chrome, Edge, or Brave, ensure **Allow User Scripts** (or **Developer mode**) is enabled in Tampermonkey's extension details, then reload the page.

</details>

<details>
<summary>The panel displays "0 subs" despite active subscriptions</summary>

Confirm that the **Subscriptions** tab (not **Deliveries**) is active. When zero items are detected on another tab, the panel displays a button to switch directly to **Subscriptions**. Click **Load all** afterward if items load lazily.

</details>

<details>
<summary>Interrupted by a login, 2FA, or CAPTCHA prompt</summary>

The script stops automatically whenever Amazon requests authentication or verification. Complete the prompt manually, reload the Subscribe & Save page, and start a new run for any remaining items.

</details>

<details>
<summary>Restoring a cancelled subscription</summary>

Cancelled subscriptions remain listed in your Amazon Subscribe & Save cancellation history and can be reactivated there or from the respective product page.

</details>

<details>
<summary>Disabling or removing the script</summary>

Open the **Tampermonkey** toolbar menu to toggle the script off temporarily, or open the **Dashboard** and click the trash icon to remove it permanently.

</details>

---

## License & Disclaimer

- **License:** Released under the [MIT License](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/blob/main/LICENSE).
- **Disclaimer:** Independent open-source project not affiliated with or endorsed by Amazon. Provided "as is" without warranty; users are responsible for complying with Amazon's Terms of Service. If Amazon changes its page structure, report the issue via [GitHub Issues](https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/issues) and include the copied log.
- **LLM Disclosure:** The userscript (`amazon-subscribe-and-save-canceller.user.js`) and this documentation were created and iteratively audited with **Gemini 4 Neon** (Google, Gemini for Web Paid Tier / Gemini Notebook, December 2026).

---

## Support

If this project saved you time, optional support is appreciated:

[![Ko-fi](https://img.shields.io/badge/Support_on_Ko--fi-F16061?style=flat-square&logo=kofi&logoColor=ffffff)](https://ko-fi.com/haveyoutriedducktape)
