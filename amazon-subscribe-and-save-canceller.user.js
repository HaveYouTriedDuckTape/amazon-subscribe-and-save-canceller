// ==UserScript==
// @name         Amazon Subscribe & Save One-Click Canceller (Worldwide)
// @name:de      Amazon Spar-Abo Ein-Klick-Kündiger (Weltweit)
// @namespace    https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller
// @version      2.0.1
// @description  Bulk-cancel Amazon Subscribe & Save subscriptions in one click across all Amazon marketplaces worldwide – beginner-friendly with keep-filter, visual highlight, progress bar, limit & dry-run.
// @description:de Kündigt Amazon Spar-Abos weltweit auf allen Amazon-Marktplätzen per Klick – besonders benutzerfreundlich mit Behalten-Filter, Karten-Markierung, Fortschrittsbalken, Limit & Probelauf.
// @author       HaveYouTriedDuckTape
// @license      MIT
// @homepageURL  https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller
// @supportURL   https://github.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/issues
// @updateURL    https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/main/amazon-subscribe-and-save-canceller.user.js
// @downloadURL  https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-subscribe-and-save-canceller/main/amazon-subscribe-and-save-canceller.user.js
// @match        https://*.amazon.com/auto-deliveries*
// @match        https://*.amazon.com/gp/auto-deliveries*
// @match        https://*.amazon.com/gp/subscribe-and-save/manager*
// @match        https://*.amazon.ca/auto-deliveries*
// @match        https://*.amazon.ca/gp/auto-deliveries*
// @match        https://*.amazon.ca/gp/subscribe-and-save/manager*
// @match        https://*.amazon.com.mx/auto-deliveries*
// @match        https://*.amazon.com.mx/gp/auto-deliveries*
// @match        https://*.amazon.com.mx/gp/subscribe-and-save/manager*
// @match        https://*.amazon.com.br/auto-deliveries*
// @match        https://*.amazon.com.br/gp/auto-deliveries*
// @match        https://*.amazon.com.br/gp/subscribe-and-save/manager*
// @match        https://*.amazon.de/auto-deliveries*
// @match        https://*.amazon.de/gp/auto-deliveries*
// @match        https://*.amazon.de/gp/subscribe-and-save/manager*
// @match        https://*.amazon.co.uk/auto-deliveries*
// @match        https://*.amazon.co.uk/gp/auto-deliveries*
// @match        https://*.amazon.co.uk/gp/subscribe-and-save/manager*
// @match        https://*.amazon.fr/auto-deliveries*
// @match        https://*.amazon.fr/gp/auto-deliveries*
// @match        https://*.amazon.fr/gp/subscribe-and-save/manager*
// @match        https://*.amazon.it/auto-deliveries*
// @match        https://*.amazon.it/gp/auto-deliveries*
// @match        https://*.amazon.it/gp/subscribe-and-save/manager*
// @match        https://*.amazon.es/auto-deliveries*
// @match        https://*.amazon.es/gp/auto-deliveries*
// @match        https://*.amazon.es/gp/subscribe-and-save/manager*
// @match        https://*.amazon.nl/auto-deliveries*
// @match        https://*.amazon.nl/gp/auto-deliveries*
// @match        https://*.amazon.nl/gp/subscribe-and-save/manager*
// @match        https://*.amazon.pl/auto-deliveries*
// @match        https://*.amazon.pl/gp/auto-deliveries*
// @match        https://*.amazon.pl/gp/subscribe-and-save/manager*
// @match        https://*.amazon.se/auto-deliveries*
// @match        https://*.amazon.se/gp/auto-deliveries*
// @match        https://*.amazon.se/gp/subscribe-and-save/manager*
// @match        https://*.amazon.com.be/auto-deliveries*
// @match        https://*.amazon.com.be/gp/auto-deliveries*
// @match        https://*.amazon.com.be/gp/subscribe-and-save/manager*
// @match        https://*.amazon.ie/auto-deliveries*
// @match        https://*.amazon.ie/gp/auto-deliveries*
// @match        https://*.amazon.ie/gp/subscribe-and-save/manager*
// @match        https://*.amazon.com.tr/auto-deliveries*
// @match        https://*.amazon.com.tr/gp/auto-deliveries*
// @match        https://*.amazon.com.tr/gp/subscribe-and-save/manager*
// @match        https://*.amazon.co.jp/auto-deliveries*
// @match        https://*.amazon.co.jp/gp/auto-deliveries*
// @match        https://*.amazon.co.jp/gp/subscribe-and-save/manager*
// @match        https://*.amazon.com.au/auto-deliveries*
// @match        https://*.amazon.com.au/gp/auto-deliveries*
// @match        https://*.amazon.com.au/gp/subscribe-and-save/manager*
// @match        https://*.amazon.in/auto-deliveries*
// @match        https://*.amazon.in/gp/auto-deliveries*
// @match        https://*.amazon.in/gp/subscribe-and-save/manager*
// @match        https://*.amazon.sg/auto-deliveries*
// @match        https://*.amazon.sg/gp/auto-deliveries*
// @match        https://*.amazon.sg/gp/subscribe-and-save/manager*
// @match        https://*.amazon.ae/auto-deliveries*
// @match        https://*.amazon.ae/gp/auto-deliveries*
// @match        https://*.amazon.ae/gp/subscribe-and-save/manager*
// @match        https://*.amazon.sa/auto-deliveries*
// @match        https://*.amazon.sa/gp/auto-deliveries*
// @match        https://*.amazon.sa/gp/subscribe-and-save/manager*
// @match        https://*.amazon.eg/auto-deliveries*
// @match        https://*.amazon.eg/gp/auto-deliveries*
// @match        https://*.amazon.eg/gp/subscribe-and-save/manager*
// @match        https://*.amazon.co.za/auto-deliveries*
// @match        https://*.amazon.co.za/gp/auto-deliveries*
// @match        https://*.amazon.co.za/gp/subscribe-and-save/manager*
// @grant        none
// @run-at       document-start
// ==/UserScript==

/**
 * ============================================================================
 *  Amazon Subscribe & Save One-Click Canceller — Architecture Overview
 * ============================================================================
 *
 *  How it works:
 *   1. Runs 100% locally in the user's logged-in browser session (@grant none).
 *      No external servers are contacted; it only clicks Amazon's own UI controls.
 *   2. Installs a passive observer on XHR & fetch at `document-start` so we can
 *      verify Amazon's real server response to `cancelSubscriptionAction` instead
 *      of guessing from DOM loading states.
 *   3. Injects a compact floating control panel (EN / DE, forced LTR for Arabic
 *      marketplaces) with live keep-filter highlighting, auto-scrolling, limits,
 *      dry-run mode, and an immediate Stop button.
 *   4. Processes subscriptions sequentially with jittered delays:
 *        Step 1 -> Click "Manage" on a subscription card & wait for its modal.
 *        Step 2 -> Click "Cancel subscription" inside the modal.
 *        Step 3 -> Optionally pick a reason, click "Confirm cancellation", and
 *                  verify the server response (or DOM fallback).
 *   5. Safety guards: 3-stage keep-filter check (card title, modal title, final
 *      pre-submit check), duplicate subscriptionId tracking, emergency stop after
 *      consecutive errors, and instant abort on login, 2FA, or CAPTCHA prompts.
 *
 *  Sections:
 *   1. Configuration, Selectors & Multilingual Patterns
 *   2. Internationalization (EN / DE)
 *   3. Shared State, Storage & Generic Utilities
 *   4. Passive Network Watcher (cancelSubscriptionAction)
 *   5. DOM, Visibility & Amazon Modal Helpers
 *   6. Cancellation Engine & Auto-Scroll Loader
 *   7. Control Panel UI & Bootstrap
 * ============================================================================
 */

(function () {
    'use strict';

    // Never execute inside embedded iframes (ads, payment widgets, etc.)
    if (window.top !== window.self) return;

    // =========================================================================
    // 1. CONFIGURATION, SELECTORS & MULTILINGUAL PATTERNS
    // =========================================================================

    const SCRIPT_VERSION = '2.0.1';

    /** Internal control-flow error codes used to unwind async loops cleanly. */
    const ERR_ABORTED = 'USER_ABORTED';
    const ERR_AUTH = 'AUTH_OR_CAPTCHA';

    /**
     * Timing, safety limits, and localStorage keys.
     * Delays balance speed with Amazon's AUI animation & rate-limit behavior.
     */
    const CONFIG = {
        defaultDryRun: false,         // False = live cancellation active by default
        defaultReason: '',            // Empty avoids Amazon retention sub-panels & layout shifts
        waitTimeoutMs: 15000,         // Max wait for AJAX responses / modals
        pollIntervalMs: 200,          // Polling interval for waitFor()
        stepDelayMs: 520,             // Short human-like delay between dialog clicks
        scrollPauseMs: 160,           // Pause after scrolling a card into view
        reasonPauseMs: 400,           // Pause after changing the reason dropdown
        preConfirmPauseMs: 100,       // Pause right before clicking final confirm
        postCancelVerifyMs: 640,      // Grace window to catch delayed UI/network errors
        delayMinMs: 1760,             // Min pause between subscriptions (jitter lower bound)
        delayMaxMs: 2880,             // Max pause between subscriptions (jitter upper bound)
        staleGraceMs: 1760,           // Wait window if AUI reuses the previous modal's DOM
        domConfirmGraceMs: 1760,      // Min wait before trusting DOM-only confirmation fallback
        loadScrollStepMs: 1040,       // Pause between auto-scroll steps ("Load all")
        loadScrollEndMs: 240,         // Pause after scrolling back to top
        loadMaxRounds: 45,            // Safety cap on auto-scroll iterations
        tabHelperGraceMs: 1200,       // Avoid flashing the "Wrong tab?" box during initial load
        maxConsecutiveErrors: 4,      // Emergency stop after N errors in a row
        hardLoopCap: 500,             // Absolute safety cap against infinite loops
        storageKeySide: 'sns_ac_docked_right',
        storageKeyCollapsed: 'sns_ac_collapsed',
        storageKeyLang: 'sns_ac_lang'
    };

    /**
     * Centralized Amazon DOM selectors.
     * Keeping them in one place makes maintenance simple if Amazon updates its markup.
     */
    const SELECTORS = {
        /** Regions to ignore when scanning for subscription cards or buttons. */
        excludedAreas: [
            '#sns-auto-cancel-panel',
            '#navbar',
            '#nav-flyout-anchor',
            '#nav-flyout-iss-anchor',
            '#nav-flyout-ewc',
            '#nav-flyout-rufus',
            '#ewc-content',
            '.rufus-panel-container',
            '#rufus-panel-container',
            '.hub-percolate-recs-slot'
        ].join(', '),

        /** Ancestors that must never be treated as a single subscription card. */
        cardStopBoundaries: [
            '#a-page',
            'main',
            '[role="main"]',
            'ul',
            'ol',
            '.celwidget',
            '[data-cel-widget]',
            '.hub-subscriptions-amabot-slot'
        ].join(', '),

        /** Semantic wrapper elements commonly representing one subscription card. */
        semanticCard: 'li, [class*="subscriptionCard"], [class*="SubscriptionCard"], [class*="cardContainer"], .a-box-group, .a-box',

        /** Ancestor classes/attributes Amazon uses to visually hide elements. */
        hiddenAncestors: '.aok-hidden, .slideOut, [inert], .a-offscreen',

        /** Active login, 2FA, or CAPTCHA form elements. */
        authBlockers: '#ap_password, form[action*="/ap/signin"], form[action*="/ap/cvf"], form[action*="validateCaptcha"], #captchacharacters, #auth-mfa-otpcode',

        /** Cancellation form inside the subscription edit modal. */
        cancelForm: '#cancelForm, form[action*="cancelSubscriptionAction"]',

        /** Language-independent structural selectors for the "Cancel subscription" menu item. */
        cancelOptionStructural: [
            'a.t-action-type-CANCEL_SUBSCRIPTION',
            'a.actionLink[href*="cancelSubscription" i]',
            '[data-show-slide-over*="cancelSubscription" i] a.actionLink',
            '[data-show-slide-over*="CANCEL_SUBSCRIPTION" i] a.actionLink',
            '[data-a-modal*="cancelSubscription" i] a',
            '[data-edit-sub-replace-modal-content*="cancelSubscription" i] a',
            'a[href*="cancelSubscription" i]'
        ],

        /** Priority-ordered selectors for extracting product titles from a card or modal. */
        cardTitles: ['a[href*="/dp/"]', 'a[href*="/gp/product/"]', 'h2', 'h3', '[class*="title"]', 'img[alt]:not([alt=""])'],
        modalTitles: ['a[href*="/dp/"] h2', 'a[href*="/gp/product/"] h2', 'a[href*="/dp/"]', 'h2', '[class*="productTitle"]', 'img[alt]:not([alt=""])'],

        /** Priority-ordered selectors for the final "Confirm cancellation" submit control. */
        confirmControls: [
            'input[data-csa-c-content-id="confirm-cancel"]',
            'button[data-csa-c-content-id="confirm-cancel"]',
            'a[data-csa-c-content-id="confirm-cancel"]',
            '#confirmCancelLink input[type="submit"]',
            '#confirmCancelLink button',
            '#confirmCancelLink a',
            'input[type="submit"]',
            'button[type="submit"]'
        ]
    };

    /**
     * Pre-compiled regex patterns used across all 23 supported Amazon marketplaces.
     * Pre-compiling avoids rebuilding large multilingual expressions on every poll.
     */
    const PATTERNS = {
        authUrl: /\/ap\/(?:signin|cvf|mfa)|validateCaptcha/i,
        authBody: /\/ap\/(?:signin|cvf|mfa)|validateCaptcha|captchacharacters|ap_password/i,
        authPathname: /\/ap\/(?:signin|cvf|mfa)|\/errors\/validateCaptcha/i,
        subListUrl: /\/subscriptionList\b|[?&]tab=subscriptions\b/i,

        // Non-subscription edit buttons (address, payment, delivery day, skip, reactivate)
        nonSubTechMeta: /address|payment|\/cpe\/|delivery-?day|reactivate|skip/i,
        nonSubAriaLabel: /^(?:change|edit|update|manage)\s+(?:shipping\s+)?(?:address|payment|delivery[\s-]?day)|^(?:adresse|zahlungsart|liefertag)\s+(?:ändern|bearbeiten)|^(?:skip|reactivate|überspringen|reaktivieren)\b/i,
        nonSubButtonText: /Reaktivieren|Reactivate|R[eé]activer|Reactivar|Riattiva|Reativar|Opnieuw activeren|Reaktywuj|[ÅA]teraktivera|Yeniden etkinle[sş]tir|再開|إعادة تفعيل|Überspringen|\bSkip\b|Ignorer|Omitir|Salta|Pular|Overslaan|Pomi[nń]|Hoppa [öo]ver|Atla|スキップ|تخطي/i,
        manageButtonText: /Abo verwalten|Verwalten|Manage|Edit|Beheer|Zarz[aą]dzaj|G[eé]rer|Modifier|Gestionar|Editar|Gestisci|Modifica|Gerenciar|Hantera|Redigera|Y[öo]net|D[üu]zenle|管理|編集|إدارة|تعديل/i,

        // Multilingual fallbacks for tabs, cancel option, and "Show more" buttons
        subscriptionsTab: /^(Abonnements|Subscriptions|Suscripciones|Iscrizioni|Assinaturas|Abonnementen|Subskrypcje|Prenumerationer|Abonelikler|定期おトク便の商品|定期おトク便|الاشتراكات)(\s*\(\d+\))?$/i,
        cancelOptionText: /Spar-Abo stornieren|Abo k[üu]ndigen|Cancel subscription|Annuler l['’]abonnement|Cancelar suscripci[oó]n|Annulla iscrizione|Cancella iscrizione|Abonnement (annuleren|opzeggen)|Anuluj subskrypcj[eę]|Cancelar assinatura|Avbryt prenumeration|Avsluta prenumeration|Aboneli[gğ]i iptal et|登録をキャンセル|定期おトク便をキャンセル|إلغاء الاشتراك/i,
        showMoreText: /Mehr anzeigen|Show more|Load more|Weitere|Afficher plus|Voir plus|Mostrar m[aá]s|Mostra altro|Meer weergeven|Poka[zż] wi[eę]cej|Visa fler|Daha fazla|もっと見る|عرض المزيد/i
    };

    /** Amazon's standard cancellation reason option values mapped to I18N keys. */
    const CANCEL_REASONS = [
        { value: '', key: 'reasonNone' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_no_more_needed', key: 'reasonNoMore' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_stopped_using', key: 'reasonStopped' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_different_flavor_brand_scent', key: 'reasonVariant' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_need_sooner', key: 'reasonSooner' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_regularly_out_of_stock', key: 'reasonOutOfStock' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_product_too_expensive', key: 'reasonExpensive' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_accident', key: 'reasonAccident' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_other', key: 'reasonOther' }
    ];

    // =========================================================================
    // 2. INTERNATIONALIZATION (EN / DE)
    // =========================================================================

    const I18N = {
        en: {
            title: `S&S Canceller v${SCRIPT_VERSION}`,
            badgeCount: (n) => (n === 1 ? '1 sub' : `${n} subs`),
            badgeDone: (n) => `${n} done`,
            sideTip: 'Move panel left / right',
            toggleTip: 'Collapse or expand panel',
            langTip: 'Switch language (EN / DE)',
            statusReady: 'Ready. Click the red button below to start.',
            statusReadyMore: 'More subscriptions found below – click "Load all" first so none are missed.',
            statusReadyDry: 'Dry-run enabled: dialogs are only tested, nothing will be cancelled.',
            tabHelperMsg: 'No active subscriptions visible. You may still be on the <strong>"Deliveries"</strong> tab.',
            tabHelperBtn: 'Switch to "Subscriptions" tab',
            tabSwitching: 'Switching to "Subscriptions" tab…',
            keepLabel: 'Keep these subscriptions (optional):',
            keepPlaceholder: 'e.g. coffee, diapers (comma-separated)',
            keepHintEmpty: 'Leave empty to cancel all detected subscriptions.',
            keepHintMatch: (kept, eligible) => `🛡️ Keeping ${kept} · ${eligible} to cancel`,
            keepHintMiss: (raw) => `⚠️ No visible title matches "${raw}" (also checked inside dialog).`,
            loadBtn: 'Load all',
            loadTip: 'Scrolls down to load all subscriptions on long lists',
            cancelAll: 'Cancel all',
            cancelOne: 'Cancel 1 sub',
            cancelAllN: (n) => `Cancel all ${n}`,
            cancelLimitN: (n) => `Cancel ${n} ${n === 1 ? 'sub' : 'subs'}`,
            dryBtn: 'Start dry-run',
            dryNBtn: (n) => `Dry-run (${n})`,
            stopBtn: 'Stop',
            optionsSummary: '⚙ More options (dry-run, limit, reason)',
            dryCheckbox: 'Dry-run (test only, do NOT actually cancel)',
            reasonLabel: 'Cancellation reason:',
            limitLabel: 'Max count:',
            limitTip: '0 = all subscriptions',
            limitPlaceholder: '0 = all',
            limitHint: 'Tip: Enter <strong>1</strong> to test on a single subscription first (0 = all).',
            logSummary: 'Show details / log',
            logInitial: 'Ready. For long lists, click "Load all" first.',
            footerLocal: '100% local in your browser',
            copyBtn: 'Copy log',
            copied: 'Copied!',
            copyFail: 'Failed',
            copyUnsupported: 'Unsupported',
            reasonNone: 'No reason (recommended & fastest)',
            reasonNoMore: 'I have more than I need',
            reasonStopped: 'I no longer use this product',
            reasonVariant: 'Different flavor / brand / scent',
            reasonSooner: 'I need it sooner',
            reasonOutOfStock: 'Regularly out of stock',
            reasonExpensive: 'This product is too expensive',
            reasonAccident: 'Created by accident / withdraw',
            reasonOther: 'Other',
            defaultItemName: 'Subscription',
            progressText: (done, total, pct) => `${done} of ${total} (${pct}%)`,
            etaLeft: (dur) => `~${dur} left`,
            durSec: (s) => `${s}s`,
            durMinSec: (m, s) => (s > 0 ? `${m}m ${s}s` : `${m}m`),
            loadStart: 'Loading all subscriptions on this page…',
            loadSearching: (n) => `Loading more subscriptions… (${n} found)`,
            loadAlreadyAll: (n) => `All ${n} visible subscriptions are already loaded.`,
            loadProgress: (n) => `Loading… (${n} detected so far)`,
            loadStoppedStatus: (n) => `Loading stopped (${n} visible).`,
            loadStoppedLog: (n) => `⏹️ Loading stopped (${n} visible).`,
            loadDoneStatus: (n) => `Loaded: ${n} ${n === 1 ? 'subscription' : 'subscriptions'} ready.`,
            loadDoneLog: (n) => `✅ Loaded: ${n} active subscriptions visible.`,
            stopStatus: 'Stopping immediately…',
            stopLog: '⏹️ Stop requested…',
            noSubsStatus: 'No subscriptions found. Please switch to the "Subscriptions" tab.',
            noSubsLog: '⚠️ No active manage buttons found.',
            allKeptStatus: 'All detected subscriptions are protected by your keep-filter.',
            allKeptLog: '🛡️ All detected subscriptions match your keep-filter.',
            targetLimit: (n, eligible) => `up to ${n} of ${eligible} subscriptions`,
            targetOne: '1 subscription',
            targetAll: (eligible) => `ALL ${eligible} subscriptions`,
            confirmKeepLine: (raw, kept) => `\nProtected (will be kept): "${raw}" (${kept} matched on page)`,
            confirmPrompt: (target, host, keepLine) =>
                `Permanently cancel ${target} on ${host}?${keepLine}\n\nYou can click "Stop" at any time to abort.`,
            startDryStatus: 'Starting dry-run…',
            startLiveStatus: 'Starting cancellation…',
            startDryLog: (target) => `▶️ Starting DRY-RUN (${target})…`,
            startLiveLog: (target) => `▶️ Starting CANCELLATION (${target})…`,
            limitReachedLog: (limit) => `✅ Limit of ${limit} reached – stopping.`,
            keptCardLog: (kw, title) => `🛡️ Kept ("${kw}"): ${title}`,
            keptModalLog: (kw, title) => `🛡️ Kept (dialog filter "${kw}"): ${title}`,
            keptFinalLog: (kw, title) => `🛡️ Kept (safety filter "${kw}"): ${title}`,
            skipDuplicateLog: '⏭️ Already processed/protected, skipping.',
            stepOpenStatus: (title) => `Step 1/3: Opening "${title}"…`,
            stepOpenLog: (n, title) => `(${n}) Opening: ${title}`,
            stepCancelStatus: 'Step 2/3: Clicking "Cancel subscription"…',
            stepConfirmStatus: 'Step 3/3: Confirming cancellation with Amazon…',
            okDryLog: (title) => `✅ [DRY-RUN] Ready to cancel: ${title}`,
            okLiveLog: (title) => `✅ Cancelled: ${title}`,
            pauseStatus: 'Short pause before next subscription…',
            itemErrorLog: (title, msg) => `⚠️ Error on "${title}": ${msg}`,
            timeoutError: (desc) => `Timed out waiting for: ${desc}`,
            waitDialog: 'subscription dialog',
            waitCloseDialog: 'closing dialog',
            waitCloseSubmenu: 'closing submenu',
            waitCancelOption: '"Cancel subscription" option',
            waitConfirmBtn: '"Confirm cancellation" button',
            waitServerConfirm: 'Amazon confirmation',
            errProcessing: 'Amazon reported a processing error in the dialog.',
            errBody: 'Amazon returned an error response',
            errNetwork: 'Network error / connection interrupted',
            errHttp: (status) => `Server error (HTTP ${status})`,
            errRejected: (reason) => `Cancellation rejected (${reason})`,
            errUiRejected: 'Amazon rejected the cancellation in the dialog.',
            errConsecutive: (n) => `Automatic safety stop after ${n} consecutive errors.`,
            finishStopped: (ok, kept, fail) => `Stopped. Done: ${ok}, Kept: ${kept}, Errors: ${fail}.`,
            finishWithErrors: (ok, kept, fail) => `Finished with issues: ${ok} done, ${kept} kept, ${fail} errors.`,
            finishDry: (ok, kept) => `Dry-run complete! ${ok} tested, ${kept} kept.`,
            finishLive: (ok, kept) => `Done! ${ok} ${ok === 1 ? 'subscription' : 'subscriptions'} cancelled${kept > 0 ? `, ${kept} kept` : ''}.`,
            userStoppedStatus: (ok) => `Stopped by user (${ok} done).`,
            userStoppedLog: '⏹️ Process stopped by user.',
            authStopStatus: 'Safety stop: Amazon asked for login, 2FA or CAPTCHA. Please resolve & restart.',
            authStopLog: '🛑 STOPPED: Login, 2FA or CAPTCHA detected.',
            abortedStatus: (msg) => `Aborted: ${msg}`,
            abortedLog: (msg) => `🛑 Aborted: ${msg}`,
            endSummaryLog: (ok, kept, fail) => `🏁 Finished – Done: ${ok}, Kept: ${kept}, Errors: ${fail}.`
        },
        de: {
            title: `Spar-Abo Kündiger v${SCRIPT_VERSION}`,
            badgeCount: (n) => (n === 1 ? '1 Abo' : `${n} Abos`),
            badgeDone: (n) => `${n} erledigt`,
            sideTip: 'Fenster nach links / rechts verschieben',
            toggleTip: 'Fenster ein- oder ausklappen',
            langTip: 'Sprache wechseln (DE / EN)',
            statusReady: 'Bereit. Klicke unten auf den roten Button zum Starten.',
            statusReadyMore: 'Unten gibt es weitere Abos – klicke erst auf „Alle laden“, damit keins übersehen wird.',
            statusReadyDry: 'Probelauf aktiv: Dialoge werden nur getestet, nichts wird gekündigt.',
            tabHelperMsg: 'Keine aktiven Spar-Abos sichtbar. Oft ist oben noch der Tab <strong>„Lieferungen“</strong> offen.',
            tabHelperBtn: 'Zum Tab „Abonnements“ wechseln',
            tabSwitching: 'Wechsle zum Tab „Abonnements“…',
            keepLabel: 'Diese Abos behalten (optional):',
            keepPlaceholder: 'z. B. Kaffee, Windeln (mit Komma trennen)',
            keepHintEmpty: 'Leer lassen, um alle gefundenen Abos zu kündigen.',
            keepHintMatch: (kept, eligible) => `🛡️ ${kept} ${kept === 1 ? 'Abo wird' : 'Abos werden'} behalten · ${eligible} zum Kündigen`,
            keepHintMiss: (raw) => `⚠️ Kein sichtbarer Titel passt zu „${raw}“ (wird zusätzlich im Dialog geprüft).`,
            loadBtn: 'Alle laden',
            loadTip: 'Scrollt nach unten, damit bei langen Listen alle Abos geladen werden',
            cancelAll: 'Alle kündigen',
            cancelOne: '1 Abo kündigen',
            cancelAllN: (n) => `Alle ${n} kündigen`,
            cancelLimitN: (n) => `${n} ${n === 1 ? 'Abo' : 'Abos'} kündigen`,
            dryBtn: 'Probelauf starten',
            dryNBtn: (n) => `Probelauf (${n})`,
            stopBtn: 'Stopp',
            optionsSummary: '⚙ Weitere Optionen (Probelauf, Limit, Grund)',
            dryCheckbox: 'Probelauf (nur testen, NICHT wirklich kündigen)',
            reasonLabel: 'Stornierungsgrund:',
            limitLabel: 'Max. Anzahl:',
            limitTip: '0 = alle Abos',
            limitPlaceholder: '0 = alle',
            limitHint: 'Tipp: Trag <strong>1</strong> ein, um erst ein einzelnes Abo zu testen (0 = alle).',
            logSummary: 'Details / Protokoll anzeigen',
            logInitial: 'Bereit. Bei vielen Abos vorher kurz „Alle laden“ klicken.',
            footerLocal: '100 % lokal im Browser',
            copyBtn: 'Protokoll kopieren',
            copied: 'Kopiert!',
            copyFail: 'Fehlgeschlagen',
            copyUnsupported: 'Nicht unterstützt',
            reasonNone: 'Keinen Grund (empfohlen & am schnellsten)',
            reasonNoMore: 'Ich habe bereits mehr als ich brauche',
            reasonStopped: 'Ich brauche dieses Produkt nicht mehr',
            reasonVariant: 'Andere/r Geschmack / Marke / Duft',
            reasonSooner: 'Ich benötige es früher',
            reasonOutOfStock: 'Regelmäßig ausverkauft',
            reasonExpensive: 'Dieses Produkt ist zu teuer',
            reasonAccident: 'Versehentlich erstellt / widerrufen',
            reasonOther: 'Andere',
            defaultItemName: 'Spar-Abo',
            progressText: (done, total, pct) => `${done} von ${total} (${pct} %)`,
            etaLeft: (dur) => `Noch ca. ${dur}`,
            durSec: (s) => `${s} Sek.`,
            durMinSec: (m, s) => (s > 0 ? `${m} Min. ${s} Sek.` : `${m} Min.`),
            loadStart: 'Lade alle Spar-Abos auf dieser Seite…',
            loadSearching: (n) => `Suche weitere Abos… (${n} gefunden)`,
            loadAlreadyAll: (n) => `Alle ${n} sichtbaren Abos sind bereits vollständig geladen.`,
            loadProgress: (n) => `Lade Abos… (${n} bisher erkannt)`,
            loadStoppedStatus: (n) => `Nachladen gestoppt (${n} Abos sichtbar).`,
            loadStoppedLog: (n) => `⏹️ Laden abgebrochen (${n} Abos sichtbar).`,
            loadDoneStatus: (n) => `Fertig geladen: ${n} ${n === 1 ? 'Spar-Abo' : 'Spar-Abos'} bereit.`,
            loadDoneLog: (n) => `✅ Fertig geladen: ${n} aktive Spar-Abos sichtbar.`,
            stopStatus: 'Stoppe sofort…',
            stopLog: '⏹️ Abbruch angefordert…',
            noSubsStatus: 'Keine Spar-Abos gefunden. Bitte in den Tab „Abonnements“ wechseln.',
            noSubsLog: '⚠️ Keine aktiven „Abo verwalten“-Buttons gefunden.',
            allKeptStatus: 'Alle gefundenen Abos sind durch deinen Behalten-Filter geschützt.',
            allKeptLog: '🛡️ Alle gefundenen Abos passen zum Behalten-Filter.',
            targetLimit: (n, eligible) => `maximal ${n} von ${eligible} Spar-Abos`,
            targetOne: '1 Spar-Abo',
            targetAll: (eligible) => `ALLE ${eligible} Spar-Abos`,
            confirmKeepLine: (raw, kept) => `\nGeschützt (werden behalten): „${raw}“ (${kept} direkt erkannt)`,
            confirmPrompt: (target, host, keepLine) =>
                `Möchtest du jetzt ${target} auf ${host} endgültig kündigen?${keepLine}\n\nDu kannst den Vorgang jederzeit über „Stopp“ anhalten.`,
            startDryStatus: 'Starte Probelauf…',
            startLiveStatus: 'Starte Kündigung…',
            startDryLog: (target) => `▶️ Starte PROBELAUF (${target})…`,
            startLiveLog: (target) => `▶️ Starte KÜNDIGUNG (${target})…`,
            limitReachedLog: (limit) => `✅ Limit von ${limit} erreicht – stoppe planmäßig.`,
            keptCardLog: (kw, title) => `🛡️ Behalten („${kw}“): ${title}`,
            keptModalLog: (kw, title) => `🛡️ Behalten (Dialog-Filter „${kw}“): ${title}`,
            keptFinalLog: (kw, title) => `🛡️ Behalten (Sicherheits-Filter „${kw}“): ${title}`,
            skipDuplicateLog: '⏭️ Bereits bearbeitet/geschützt, überspringe.',
            stepOpenStatus: (title) => `Schritt 1/3: Öffne „${title}“…`,
            stepOpenLog: (n, title) => `(${n}) Öffne: ${title}`,
            stepCancelStatus: 'Schritt 2/3: Wähle „Spar-Abo stornieren“…',
            stepConfirmStatus: 'Schritt 3/3: Bestätige Kündigung bei Amazon…',
            okDryLog: (title) => `✅ [PROBELAUF] Bereit zur Kündigung: ${title}`,
            okLiveLog: (title) => `✅ Gekündigt: ${title}`,
            pauseStatus: 'Kurze Pause vor dem nächsten Abo…',
            itemErrorLog: (title, msg) => `⚠️ Fehler bei „${title}“: ${msg}`,
            timeoutError: (desc) => `Zeitüberschreitung beim Warten auf: ${desc}`,
            waitDialog: 'Abo-Dialog',
            waitCloseDialog: 'Schließen des Dialogs',
            waitCloseSubmenu: 'Schließen des Untermenüs',
            waitCancelOption: '„Spar-Abo stornieren“',
            waitConfirmBtn: '„Kündigung bestätigen“',
            waitServerConfirm: 'Bestätigung von Amazon',
            errProcessing: 'Amazon meldet einen Verarbeitungsfehler im Dialog.',
            errBody: 'Amazon meldet einen Fehler',
            errNetwork: 'Netzwerkfehler / Verbindung unterbrochen',
            errHttp: (status) => `Serverfehler (HTTP ${status})`,
            errRejected: (reason) => `Kündigung abgelehnt (${reason})`,
            errUiRejected: 'Amazon hat die Kündigung im Dialog abgelehnt.',
            errConsecutive: (n) => `Automatischer Not-Aus nach ${n} Fehlern in Folge.`,
            finishStopped: (ok, kept, fail) => `Gestoppt. Erledigt: ${ok}, Behalten: ${kept}, Fehler: ${fail}.`,
            finishWithErrors: (ok, kept, fail) => `Fertig mit Hinweisen: ${ok} erledigt, ${kept} behalten, ${fail} Fehler.`,
            finishDry: (ok, kept) => `Probelauf fertig! ${ok} getestet, ${kept} behalten.`,
            finishLive: (ok, kept) => `Fertig! ${ok} ${ok === 1 ? 'Abo' : 'Abos'} gekündigt${kept > 0 ? `, ${kept} behalten` : ''}.`,
            userStoppedStatus: (ok) => `Vom Benutzer gestoppt (${ok} erledigt).`,
            userStoppedLog: '⏹️ Vorgang vom Benutzer gestoppt.',
            authStopStatus: 'Sicherheitsstopp: Amazon fragt nach Login, 2FA oder Captcha. Bitte lösen & neu starten.',
            authStopLog: '🛑 GESTOPPT: Login, 2FA oder Captcha erkannt.',
            abortedStatus: (msg) => `Abgebrochen: ${msg}`,
            abortedLog: (msg) => `🛑 Abbruch: ${msg}`,
            endSummaryLog: (ok, kept, fail) => `🏁 Ende – Erledigt: ${ok}, Behalten: ${kept}, Fehler: ${fail}.`
        }
    };

    // =========================================================================
    // 3. SHARED STATE, STORAGE & GENERIC UTILITIES
    // =========================================================================

    /** Safe wrapper around localStorage (gracefully ignores privacy-mode blocks). */
    const storage = {
        get(key, fallback = null) {
            try {
                const val = window.localStorage.getItem(key);
                return val !== null ? val : fallback;
            } catch (_) {
                return fallback;
            }
        },
        set(key, val) {
            try {
                window.localStorage.setItem(key, String(val));
            } catch (_) {}
        },
        getBool(key, fallback) {
            const val = this.get(key);
            if (val === '0') return false;
            if (val === '1') return true;
            return fallback;
        },
        setBool(key, val) {
            this.set(key, val ? '1' : '0');
        }
    };

    /** Detects UI language: saved preference > browser locale (DE) > English fallback. */
    function detectInitialLang() {
        const saved = storage.get(CONFIG.storageKeyLang);
        if (saved === 'de' || saved === 'en') return saved;
        const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
        return browserLang.startsWith('de') ? 'de' : 'en';
    }

    let currentLang = detectInitialLang();

    /** Looks up a translated string or formatter function for the active UI language. */
    const t = (key, ...args) => {
        const dict = I18N[currentLang] || I18N.en;
        const entry = dict[key] !== undefined ? dict[key] : I18N.en[key];
        return typeof entry === 'function' ? entry(...args) : entry;
    };

    /** Mutable per-run cancellation state. */
    const runState = {
        isRunning: false,
        shouldStop: false,
        processedCards: new WeakSet(),
        processedSubIds: new Set(),
        protectedSubIds: new Set(),
        lastSeenModalSubId: null,
        reset() {
            this.processedCards = new WeakSet();
            this.processedSubIds.clear();
            this.protectedSubIds.clear();
            this.lastSeenModalSubId = null;
        }
    };

    /** Passive network response tracker for Amazon's `cancelSubscriptionAction` endpoint. */
    const networkState = {
        seq: 0,
        lastResponse: null,
        bySubId: new Map(),
        resetRun() {
            this.lastResponse = null;
            this.bySubId.clear();
        }
    };

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    /** Avoids redundant DOM mutations when updating panel text/classes. */
    const setTextIfChanged = (el, text) => {
        if (el && el.textContent !== text) el.textContent = text;
    };
    const setClassIfChanged = (el, className) => {
        if (el && el.className !== className) el.className = className;
    };

    /**
     * Sleeps for `ms` in short slices so clicking "Stop" interrupts immediately
     * instead of waiting for a full pause timer to expire.
     */
    async function sleepInterruptible(ms, throwOnStop = true) {
        const end = Date.now() + ms;
        while (Date.now() < end) {
            if (runState.shouldStop) {
                if (throwOnStop) throw new Error(ERR_ABORTED);
                return;
            }
            await sleep(Math.min(120, Math.max(10, end - Date.now())));
        }
    }

    /** Safely URL-decodes a subscriptionId up to twice (handles double-encoded query params). */
    function safeDecode(val) {
        if (!val || typeof val !== 'string') return val;
        let current = val;
        for (let i = 0; i < 2; i++) {
            try {
                const decoded = decodeURIComponent(current);
                if (decoded === current) break;
                current = decoded;
            } catch (_) {
                break;
            }
        }
        return current;
    }

    function formatDuration(ms) {
        const totalSec = Math.max(1, Math.round(ms / 1000));
        if (totalSec < 60) return t('durSec', totalSec);
        return t('durMinSec', Math.floor(totalSec / 60), totalSec % 60);
    }

    function formatTitleForLog(fullTitle) {
        if (!fullTitle) return t('defaultItemName');
        return fullTitle.length > 52 ? `${fullTitle.slice(0, 52)}…` : fullTitle;
    }

    function parseSkipKeywords(raw) {
        return (raw || '')
            .split(',')
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean);
    }

    function findMatchingSkipKeyword(text, keywords) {
        if (!text || !keywords || keywords.length === 0) return null;
        const lower = text.toLowerCase();
        return keywords.find((kw) => lower.includes(kw)) || null;
    }

    /** Warns the user if they try to close or reload the tab mid-run. */
    function beforeUnloadGuard(e) {
        if (!runState.isRunning) return;
        e.preventDefault();
        e.returnValue = '';
    }

    // =========================================================================
    // 4. PASSIVE NETWORK WATCHER (cancelSubscriptionAction)
    // =========================================================================

    function extractSubIdFromUrl(urlStr) {
        if (!urlStr || typeof urlStr !== 'string') return null;
        try {
            const parsed = new URL(urlStr, window.location.origin);
            const id = parsed.searchParams.get('subscriptionId');
            if (id) return safeDecode(id);
        } catch (_) {}
        const match = urlStr.match(/[?&]subscriptionId=([^&#]+)/i);
        return match ? safeDecode(match[1]) : null;
    }

    function extractSubIdFromBody(body) {
        if (!body) return null;
        try {
            if (typeof body === 'string') {
                const match = body.match(/(?:^|&)subscriptionId=([^&]+)/i);
                return match ? safeDecode(match[1]) : null;
            }
            if (typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams) {
                const val = body.get('subscriptionId');
                return val ? safeDecode(val) : null;
            }
            if (typeof FormData !== 'undefined' && body instanceof FormData) {
                const val = body.get('subscriptionId');
                return typeof val === 'string' && val ? safeDecode(val) : null;
            }
        } catch (_) {}
        return null;
    }

    /** Inspects Amazon's response text for soft JSON errors or hidden auth redirects. */
    function analyzeCancelBody(bodyText) {
        if (!bodyText || typeof bodyText !== 'string') return { hasError: false, authRedirect: false };
        const authRedirect = PATTERNS.authBody.test(bodyText);
        const hasError =
            /"success"\s*:\s*false\b/i.test(bodyText) ||
            /"(?:isError|hasError|error)"\s*:\s*true\b/i.test(bodyText) ||
            /"status"\s*:\s*"(?:ERROR|FAILURE|FAILED)"/i.test(bodyText) ||
            /class="[^"]*\b(errorProcessing|processingError)\b[^"]*"[^>]*style="[^"]*display\s*:\s*block/i.test(bodyText);
        return { hasError, authRedirect };
    }

    /**
     * Wraps XMLHttpRequest and window.fetch at `document-start` to passively record
     * Amazon's server response for `cancelSubscriptionAction`.
     *
     * Why: When you click "Confirm cancellation", Amazon's CSS immediately hides
     * `#cancelForm` via `.subActionContainer.loading` BEFORE the HTTP request ends.
     * Observing the real response prevents false positives and catches HTTP/auth errors.
     */
    function installNetworkWatcher() {
        if (window.__snsCancelWatcherInstalled) return;
        window.__snsCancelWatcherInstalled = true;

        const recordCancelResponse = (reqUrl, finalUrl, status, bodyText, fallbackSubId = null) => {
            try {
                if (typeof reqUrl !== 'string' || !reqUrl.includes('cancelSubscriptionAction')) return;

                const urlStr = typeof finalUrl === 'string' ? finalUrl : '';
                const urlAuthRedirect = PATTERNS.authUrl.test(urlStr);
                const bodyCheck = analyzeCancelBody(bodyText);
                const subId = extractSubIdFromUrl(reqUrl) || extractSubIdFromUrl(urlStr) || fallbackSubId;

                networkState.seq++;
                const entry = {
                    seq: networkState.seq,
                    subId,
                    status: Number(status) || 0,
                    ok: status >= 200 && status < 300 && !urlAuthRedirect && !bodyCheck.authRedirect && !bodyCheck.hasError,
                    authRedirect: urlAuthRedirect || bodyCheck.authRedirect,
                    bodyError: bodyCheck.hasError,
                    time: Date.now()
                };

                networkState.lastResponse = entry;
                if (subId) networkState.bySubId.set(subId, entry);
            } catch (_) {}
        };

        // Hook XMLHttpRequest (used by Amazon's jQuery/AUI AJAX layer)
        const origOpen = XMLHttpRequest.prototype.open;
        const origSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function (method, url) {
            try {
                this.__snsReqUrl = typeof url === 'string' ? url : (url && url.href) || String(url || '');
            } catch (_) {
                this.__snsReqUrl = '';
            }
            return origOpen.apply(this, arguments);
        };
        XMLHttpRequest.prototype.send = function (body) {
            try {
                if (this.__snsReqUrl && this.__snsReqUrl.includes('cancelSubscriptionAction')) {
                    const bodySubId = extractSubIdFromBody(body);
                    this.addEventListener('loadend', () => {
                        let text = '';
                        try {
                            if (!this.responseType || this.responseType === 'text') text = this.responseText || '';
                        } catch (_) {}
                        recordCancelResponse(this.__snsReqUrl, this.responseURL || this.__snsReqUrl, this.status, text, bodySubId);
                    });
                }
            } catch (_) {}
            return origSend.apply(this, arguments);
        };

        // Hook window.fetch (used by newer Amazon widgets)
        if (typeof window.fetch === 'function') {
            const origFetch = window.fetch;
            window.fetch = function (input, init) {
                let url = '';
                try {
                    if (typeof input === 'string') url = input;
                    else if (typeof URL !== 'undefined' && input instanceof URL) url = input.href;
                    else if (input && typeof input.url === 'string') url = input.url;
                } catch (_) {}

                const bodySubId = init && init.body ? extractSubIdFromBody(init.body) : null;
                const promise = origFetch.apply(this, arguments);
                if (url.includes('cancelSubscriptionAction')) {
                    promise
                        .then((res) => {
                            const status = res ? res.status : 0;
                            const finalUrl = (res && res.url) || url;
                            try {
                                if (res && typeof res.clone === 'function') {
                                    res.clone().text()
                                        .then((txt) => recordCancelResponse(url, finalUrl, status, txt, bodySubId))
                                        .catch(() => recordCancelResponse(url, finalUrl, status, '', bodySubId));
                                    return;
                                }
                            } catch (_) {}
                            recordCancelResponse(url, finalUrl, status, '', bodySubId);
                        })
                        .catch(() => recordCancelResponse(url, url, 0, '', bodySubId));
                }
                return promise;
            };
        }
    }

    /** Finds a recorded cancel response that occurred after `seqBefore` for this subscription. */
    function getMatchingCancelResponse(activeSubId, seqBefore) {
        if (activeSubId) {
            const byId = networkState.bySubId.get(activeSubId);
            if (byId && byId.seq > seqBefore) return byId;
        }
        const last = networkState.lastResponse;
        if (last && last.seq > seqBefore && (!activeSubId || !last.subId || last.subId === activeSubId)) {
            return last;
        }
        return null;
    }

    /** Throws an appropriate error if Amazon rejected the cancellation or requested auth. */
    function validateCancelResponse(resp) {
        if (!resp) return;
        if (resp.authRedirect) throw new Error(ERR_AUTH);
        if (!resp.ok) {
            const reason = resp.bodyError
                ? t('errBody')
                : (resp.status === 0 ? t('errNetwork') : t('errHttp', resp.status));
            throw new Error(t('errRejected', reason));
        }
    }

    // =========================================================================
    // 5. DOM, VISIBILITY & AMAZON MODAL HELPERS
    // =========================================================================

    function isExcludedArea(el) {
        return !!(el && el.closest(SELECTORS.excludedAreas));
    }

    /**
     * Checks whether an element is genuinely visible on screen.
     * Uses native `Element.checkVisibility()` when available (fast C++ path) and
     * falls back to walking computed styles on older browser engines.
     */
    function isVisible(el) {
        if (!el || !el.isConnected) return false;
        if (el.closest(SELECTORS.hiddenAncestors)) return false;

        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;

        if (typeof el.checkVisibility === 'function') {
            return el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
        }

        let current = el;
        while (current && current.nodeType === 1 && current !== document.documentElement) {
            const style = window.getComputedStyle(current);
            if (
                style.display === 'none' ||
                parseFloat(style.opacity) === 0 ||
                (current === el && style.visibility === 'hidden')
            ) {
                return false;
            }
            current = current.parentElement;
        }
        return true;
    }

    function isAuthOrCaptchaVisible() {
        if (PATTERNS.authPathname.test(window.location.pathname)) return true;
        const blocker = document.querySelector(SELECTORS.authBlockers);
        return !!(blocker && isVisible(blocker));
    }

    /**
     * Dispatches a full pointer click sequence (`mousedown`, `mouseup`, `click`)
     * with viewport coordinates, because Amazon's AUI declarative handlers often
     * listen to mouse sequences rather than bare `.click()` calls.
     */
    function triggerClick(el, coordEl = el) {
        if (!el || !el.isConnected) return;
        const boxEl = coordEl && coordEl.isConnected ? coordEl : el;
        const rect = boxEl.getBoundingClientRect();
        const opts = {
            bubbles: true,
            cancelable: true,
            view: window,
            clientX: rect.left + rect.width / 2,
            clientY: rect.top + rect.height / 2
        };

        el.dispatchEvent(new MouseEvent('mousedown', opts));
        el.dispatchEvent(new MouseEvent('mouseup', opts));
        el.click();
    }

    function dispatchEscapeKey() {
        document.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'Escape',
            code: 'Escape',
            keyCode: 27,
            which: 27,
            bubbles: true,
            cancelable: true
        }));
    }

    /** Polls `fn()` until it returns a truthy value, aborting on Stop or Auth/CAPTCHA. */
    async function waitFor(fn, timeoutMs = CONFIG.waitTimeoutMs, description = 'element') {
        const start = Date.now();
        while (Date.now() - start < timeoutMs) {
            if (runState.shouldStop) throw new Error(ERR_ABORTED);
            if (isAuthOrCaptchaVisible()) throw new Error(ERR_AUTH);
            const result = fn();
            if (result) return result;
            await sleep(CONFIG.pollIntervalMs);
        }
        throw new Error(t('timeoutError', description));
    }

    /**
     * Returns the topmost currently visible subscription edit modal.
     * Iterating backwards avoids getting stuck on stale, hidden AUI popovers left
     * earlier in the DOM.
     */
    function getActiveEditModal() {
        const modals = Array.from(document.querySelectorAll('.editSubscriptionContent'));
        for (let i = modals.length - 1; i >= 0; i--) {
            if (isVisible(modals[i])) return modals[i];
        }
        // Fallback if a marketplace renders #cancelForm outside .editSubscriptionContent
        const forms = Array.from(document.querySelectorAll(SELECTORS.cancelForm));
        for (let i = forms.length - 1; i >= 0; i--) {
            if (isVisible(forms[i])) {
                return forms[i].closest('.a-popover-modal, [role="dialog"], .a-popover') || forms[i].parentElement;
            }
        }
        return null;
    }

    const isEditModalOpen = () => !!getActiveEditModal();

    function isPopoverLoading(activeModal = getActiveEditModal()) {
        if (!activeModal) return false;
        const subContainer = activeModal.querySelector('.subActionContainer');
        if (subContainer && subContainer.classList.contains('loading')) return true;

        const root = activeModal.closest('.a-popover-modal, [role="dialog"], .a-popover') || activeModal;
        return Array.from(root.querySelectorAll('.a-popover-loading, .subActionContainer.loading, .a-spinner'))
            .some(isVisible);
    }

    function isSlideOverOpen(activeModal = getActiveEditModal()) {
        if (!activeModal) return false;
        const slideOver = activeModal.querySelector('.subActionContainer');
        return !!(slideOver && isVisible(slideOver));
    }

    function hasVisibleUiError(activeModal = getActiveEditModal()) {
        if (activeModal) {
            const modalErrors = activeModal.querySelectorAll(
                '.errorContent .a-alert-error, .subActionContainer.error .errorContent, .subActionContainer.errorProcessing .errorContent'
            );
            if (Array.from(modalErrors).some(isVisible)) return true;
        }
        const staticErrors = document.querySelectorAll('#staticPopover.errorProcessing .errorContent, #staticPopover .a-alert-error');
        return Array.from(staticErrors).some(isVisible);
    }

    /**
     * Locates the exact DOM container belonging to a single subscription card
     * (never an outer list container holding multiple subscriptions).
     */
    function findSingleCardContainer(btn) {
        const semanticCard = btn.closest(SELECTORS.semanticCard);
        if (
            semanticCard &&
            !semanticCard.matches(SELECTORS.cardStopBoundaries) &&
            !isExcludedArea(semanticCard) &&
            semanticCard.querySelectorAll('[data-edit-link="true"]').length === 1
        ) {
            return semanticCard;
        }

        let current = btn.parentElement;
        let best = btn;
        for (let depth = 0; current && current !== document.body && depth < 6; depth++) {
            if (current.matches(SELECTORS.cardStopBoundaries) || isExcludedArea(current)) break;
            if (current.querySelectorAll('[data-edit-link="true"]').length !== 1) break;
            best = current;
            current = current.parentElement;
        }
        return best;
    }

    function highlightCard(card, state) {
        if (!card || !card.isConnected) return;
        card.classList.remove('sns-ac-card-active', 'sns-ac-card-done', 'sns-ac-card-kept', 'sns-ac-card-err');
        if (state) card.classList.add(`sns-ac-card-${state}`);
    }

    function resetCardHighlights() {
        document.querySelectorAll('[data-sns-auto-cancel-processed]').forEach((el) => {
            delete el.dataset.snsAutoCancelProcessed;
        });
        document.querySelectorAll('.sns-ac-card-active, .sns-ac-card-done, .sns-ac-card-kept, .sns-ac-card-err')
            .forEach((el) => highlightCard(el, null));
    }

    function extractFormSubId(form) {
        return form ? extractSubIdFromUrl(form.getAttribute('action') || form.action || '') : null;
    }

    /** Reads the unique `subscriptionId` from whichever attribute Amazon populated in the modal. */
    function extractModalSubId(editEl) {
        if (!editEl) return null;

        const formId = extractFormSubId(editEl.querySelector(SELECTORS.cancelForm));
        if (formId) return formId;

        const link = editEl.querySelector('a[href*="subscriptionId="]');
        if (link) {
            const id = extractSubIdFromUrl(link.getAttribute('href'));
            if (id) return id;
        }

        const hiddenInput = editEl.querySelector('input[name*="subscriptionId" i][value]');
        if (hiddenInput && hiddenInput.value) return safeDecode(hiddenInput.value.trim());

        const dataSubEl = editEl.querySelector('[data-subscription-id]');
        if (dataSubEl) {
            const val = dataSubEl.getAttribute('data-subscription-id');
            if (val) return safeDecode(val.trim());
        }

        const declarative = editEl.querySelector(
            '[data-show-slide-over*="subscriptionId="], [data-a-modal*="subscriptionId="], [data-edit-sub-replace-modal-content*="subscriptionId="]'
        );
        if (declarative) {
            const attrVal =
                declarative.getAttribute('data-show-slide-over') ||
                declarative.getAttribute('data-a-modal') ||
                declarative.getAttribute('data-edit-sub-replace-modal-content') ||
                '';
            const match = attrVal.match(/subscriptionId=([^&"'\s\\]+)/i);
            if (match) return safeDecode(match[1]);
        }
        return null;
    }

    /** Extracts the first non-empty product title across priority-ordered selectors. */
    function extractTextByPriority(container, selectors) {
        if (!container) return '';
        for (const selector of selectors) {
            for (const el of container.querySelectorAll(selector)) {
                const raw = el.tagName === 'IMG'
                    ? (el.getAttribute('alt') || '')
                    : ((el.textContent || '').trim() ||
                       (el.getAttribute('title') || '').trim() ||
                       (el.getAttribute('aria-label') || '').trim());
                const cleaned = raw.trim().replace(/\s+/g, ' ');
                if (cleaned) return cleaned;
            }
        }
        return '';
    }

    function extractFullCardTitle(manageBtn, card = findSingleCardContainer(manageBtn)) {
        if (!card || card === manageBtn) return '';
        return extractTextByPriority(card, SELECTORS.cardTitles);
    }

    function extractModalTitle(editEl) {
        return extractTextByPriority(editEl, SELECTORS.modalTitles);
    }

    /**
     * Distinguishes active subscription "Manage" buttons from unrelated edit links
     * (shipping address, payment method, delivery day, skip, or reactivate).
     */
    function isSubscriptionManageButton(el) {
        const techMeta = [
            el.getAttribute('href'),
            el.getAttribute('id'),
            el.getAttribute('data-csa-c-content-id')
        ].filter(Boolean).join(' ').toLowerCase();

        if (techMeta && PATTERNS.nonSubTechMeta.test(techMeta)) return false;

        // Check aria-label separately so product names like "Skippy" are never false-excluded
        const ariaLabel = (el.getAttribute('aria-label') || '').trim();
        if (ariaLabel && PATTERNS.nonSubAriaLabel.test(ariaLabel)) return false;

        if (el.closest('[class*="address" i], [class*="payment" i], [class*="delivery-day" i]')) return false;

        const text = (el.textContent || '').trim();
        if (PATTERNS.nonSubButtonText.test(text)) return false;

        const cls = typeof el.className === 'string' ? el.className : '';
        if (/editButton|subscriptions-card/i.test(cls)) return true;

        if (el.closest('[data-cel-widget*="subscriptions"], .hub-subscriptions-amabot-slot, [class*="subscriptions-card"]')) {
            return true;
        }
        return PATTERNS.manageButtonText.test(text);
    }

    function findSubscriptionsTabLink() {
        const directHref = Array.from(
            document.querySelectorAll('a[href*="subscriptionList"], a[href*="tab=subscriptions"], a[href*="auto-deliveries/subscriptionList"]')
        ).find((el) => !isExcludedArea(el) && isVisible(el));
        if (directHref) return directHref;

        for (const sel of ['[role="tab"]', 'a[role="tab"]', '.a-tab-heading a', 'main a', '#a-page a']) {
            for (const el of document.querySelectorAll(sel)) {
                if (!isExcludedArea(el) && isVisible(el) && PATTERNS.subscriptionsTab.test((el.textContent || '').trim())) {
                    return el;
                }
            }
        }
        return null;
    }

    /** Detects whether the user is already viewing the "Subscriptions" tab. */
    function isAlreadyOnSubscriptionsTab() {
        const tabEl = findSubscriptionsTabLink();
        if (tabEl) {
            const ariaSelected = tabEl.getAttribute('aria-selected');
            if (ariaSelected === 'true' || tabEl.closest('.a-active, .active, [aria-selected="true"]')) {
                return true;
            }
            if (ariaSelected === 'false') return false;
        }
        return PATTERNS.subListUrl.test(window.location.href);
    }

    function getManageButtons(onlyUnprocessed = false) {
        return Array.from(document.querySelectorAll('[data-edit-link="true"]')).filter((el) => {
            if (el.parentElement && el.parentElement.closest('[data-edit-link="true"]')) return false;
            if (isExcludedArea(el) || !isVisible(el) || !isSubscriptionManageButton(el)) return false;
            if (onlyUnprocessed) {
                if (el.dataset.snsAutoCancelProcessed === '1') return false;
                const card = findSingleCardContainer(el);
                if (card && card !== el && runState.processedCards.has(card)) return false;
            }
            return true;
        });
    }

    /** Finds the "Cancel subscription" menu option inside the active modal. */
    function findCancelOption(activeModal = getActiveEditModal()) {
        if (!activeModal || isPopoverLoading(activeModal) || isSlideOverOpen(activeModal)) return null;

        for (const sel of SELECTORS.cancelOptionStructural) {
            const link = activeModal.querySelector(sel);
            if (link && isVisible(link)) return link;
        }
        for (const node of activeModal.querySelectorAll('.actionTitle, a.actionLink')) {
            if (PATTERNS.cancelOptionText.test(node.textContent || '') && isVisible(node)) {
                return node.closest('a.actionLink') || node;
            }
        }
        return null;
    }

    /**
     * Locates the cancellation form, optional reason dropdown, and confirm control.
     * Note: Amazon overlays `<input class="a-button-input" type="submit">` transparently
     * inside `.a-button`, so we check visibility on the outer `.a-button` wrapper.
     */
    function findConfirmCancelElements(expectedSubId = null, activeModal = getActiveEditModal()) {
        if (!activeModal) return null;

        const form = activeModal.querySelector(SELECTORS.cancelForm);
        if (!form || !isVisible(form)) return null;

        const container = form.closest('.subActionContainer');
        if (container && (container.classList.contains('loading') || container.classList.contains('slideOut'))) {
            return null;
        }

        const subscriptionId = extractFormSubId(form);
        if (expectedSubId && subscriptionId && subscriptionId !== expectedSubId) return null;

        let confirmInput = null;
        for (const sel of SELECTORS.confirmControls) {
            confirmInput = form.querySelector(sel);
            if (confirmInput) break;
        }
        if (!confirmInput || confirmInput.disabled || confirmInput.getAttribute('aria-disabled') === 'true') {
            return null;
        }

        const visualButton = confirmInput.closest('.a-button, .a-button-inner') || confirmInput;
        if (!isVisible(visualButton) || visualButton.classList.contains('a-button-disabled')) {
            return null;
        }

        const reasonSelect = form.querySelector('#sns-cancellation-dropdown, select[name="sns-cancellation-dropdown"]');
        return { form, confirmInput, visualButton, reasonSelect, subscriptionId };
    }

    async function closeModalIfOpen() {
        const activeModal = getActiveEditModal();
        if (!activeModal) return;

        const modalRoot = activeModal.closest('.a-popover-modal, [role="dialog"], .a-popover') || document;
        const closeBtn = Array.from(
            modalRoot.querySelectorAll('button[data-action="a-popover-close"], .a-button-close')
        ).find(isVisible);

        if (closeBtn) {
            triggerClick(closeBtn);
        } else if (isEditModalOpen()) {
            dispatchEscapeKey();
        }

        try {
            await waitFor(() => !isEditModalOpen(), 5500, t('waitCloseDialog'));
        } catch (err) {
            if (err.message === ERR_ABORTED || err.message === ERR_AUTH) throw err;
            if (isEditModalOpen()) {
                dispatchEscapeKey();
                await sleep(550);
            }
        }
    }

    function findShowMoreButton() {
        const structural = document.querySelector(
            '.hub-subscriptions-amabot-slot [data-action*="show-more" i], .hub-subscriptions-amabot-slot [class*="showMore" i], .hub-subscriptions-amabot-slot [class*="loadMore" i]'
        );
        if (structural && !isExcludedArea(structural) && isVisible(structural)) return structural;

        return Array.from(
            document.querySelectorAll(
                '.hub-subscriptions-amabot-slot button, .hub-subscriptions-amabot-slot a, [data-cel-widget*="subscriptions"] button, [data-cel-widget*="subscriptions"] a'
            )
        ).find((el) => !isExcludedArea(el) && isVisible(el) && PATTERNS.showMoreText.test(el.textContent || ''));
    }

    function isSubscriptionListLoading() {
        return Array.from(
            document.querySelectorAll(
                '.hub-subscriptions-amabot-slot .a-spinner, [data-cel-widget*="subscriptions"] .a-spinner, .hub-subscriptions-amabot-slot [class*="loading" i]'
            )
        ).some((sp) => !isExcludedArea(sp) && isVisible(sp));
    }

    // =========================================================================
    // 6. CANCELLATION ENGINE & AUTO-SCROLL LOADER
    // =========================================================================

    /** Scrolls down repeatedly and clicks "Show more" until all lazy-loaded cards appear. */
    async function loadAllCardsByScrolling(logFn, setStatusFn) {
        const isScrollable = document.documentElement.scrollHeight > window.innerHeight + 80;
        if (!isScrollable && !findShowMoreButton()) {
            logFn(t('loadAlreadyAll', getManageButtons(false).length));
            return;
        }

        let previousCount = -1;
        let previousHeight = -1;
        let stableRounds = 0;

        for (let round = 0; round < CONFIG.loadMaxRounds && stableRounds < 3 && !runState.shouldStop; round++) {
            const currentCount = getManageButtons(false).length;
            const currentHeight = document.documentElement.scrollHeight;

            if (currentCount === previousCount && currentHeight === previousHeight) {
                if (!isSubscriptionListLoading()) stableRounds++;
            } else {
                stableRounds = 0;
                previousCount = currentCount;
                previousHeight = currentHeight;
                setStatusFn(t('loadSearching', currentCount), 'info');
                logFn(t('loadProgress', currentCount));
            }

            const showMoreBtn = findShowMoreButton();
            if (showMoreBtn) triggerClick(showMoreBtn);

            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' });
            await sleepInterruptible(CONFIG.loadScrollStepMs, false);
        }

        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleepInterruptible(CONFIG.loadScrollEndMs, false);
    }

    /**
     * Selects the chosen cancellation reason on Amazon's native `<select>` and
     * syncs the visible AUI `.a-dropdown-prompt` text. Includes a suffix fallback
     * in case a marketplace uses a different option-value prefix.
     */
    async function selectCancelReason(reasonSelect, selectedReason) {
        if (!reasonSelect || !selectedReason) return;

        const opts = Array.from(reasonSelect.options);
        const suffixMatch = selectedReason.match(/(sns_cancel_reason_[a-z_]+)$/i);
        const targetOption =
            opts.find((o) => o.value === selectedReason) ||
            (suffixMatch
                ? opts.find((o) => o.value.toLowerCase().endsWith(suffixMatch[1].toLowerCase()))
                : null);

        if (!targetOption) return;

        reasonSelect.value = targetOption.value;
        reasonSelect.dispatchEvent(new Event('input', { bubbles: true }));
        reasonSelect.dispatchEvent(new Event('change', { bubbles: true }));

        const promptSpan = reasonSelect.parentElement && reasonSelect.parentElement.querySelector('.a-dropdown-prompt');
        if (promptSpan) promptSpan.textContent = targetOption.textContent.trim();

        await sleepInterruptible(CONFIG.reasonPauseMs);
    }

    /**
     * Clicks the final "Confirm cancellation" button and verifies completion via
     * the passive network watcher (with a guarded DOM fallback if the hook misses).
     */
    async function submitAndVerifyCancellation(confirmData, activeSubId, setStatus) {
        const seqBefore = networkState.seq;
        const submitStartTime = Date.now();

        setStatus(t('stepConfirmStatus'), 'info');
        confirmData.visualButton.scrollIntoView({ behavior: 'auto', block: 'center' });
        await sleepInterruptible(CONFIG.preConfirmPauseMs);
        triggerClick(confirmData.confirmInput, confirmData.visualButton);

        await waitFor(() => {
            if (getMatchingCancelResponse(activeSubId, seqBefore)) return true;

            const activeModal = getActiveEditModal();
            if (hasVisibleUiError(activeModal)) throw new Error(t('errProcessing'));
            if (!activeModal) return true;

            // DOM fallback: form disappeared after loading finished
            if (Date.now() - submitStartTime >= CONFIG.domConfirmGraceMs && !isPopoverLoading(activeModal)) {
                const currentForm = activeModal.querySelector(SELECTORS.cancelForm);
                if (!currentForm || !isVisible(currentForm)) return true;
            }
            return false;
        }, CONFIG.waitTimeoutMs, t('waitServerConfirm'));

        validateCancelResponse(getMatchingCancelResponse(activeSubId, seqBefore));

        // Brief post-submit check to catch delayed error banners or late HTTP responses
        await sleepInterruptible(CONFIG.postCancelVerifyMs);
        validateCancelResponse(getMatchingCancelResponse(activeSubId, seqBefore));
        if (hasVisibleUiError()) throw new Error(t('errUiRejected'));
    }

    /**
     * Executes the 3-step modal cancellation flow for a single subscription button.
     *
     * @returns {Promise<'done'|'kept'|'duplicate'>} Outcome for progress/stats accounting.
     */
    async function cancelSubscriptionViaModal(btn, card, displayTitle, ctx) {
        const { keywords, selectedReason, dryRun, setStatus, log } = ctx;

        await closeModalIfOpen();
        btn.scrollIntoView({ behavior: 'auto', block: 'center' });
        await sleepInterruptible(CONFIG.scrollPauseMs);

        // Step 1: Open the subscription edit dialog
        triggerClick(btn.querySelector('.a-button-text') || btn, btn);

        const openStartTime = Date.now();
        const { editEl, modalSubId } = await waitFor(() => {
            const currentEdit = getActiveEditModal();
            if (!currentEdit || isPopoverLoading(currentEdit)) return null;

            const currentSubId = extractModalSubId(currentEdit);
            if (runState.lastSeenModalSubId && currentSubId && currentSubId === runState.lastSeenModalSubId) {
                if (Date.now() - openStartTime < CONFIG.staleGraceMs) return null;
            }
            return { editEl: currentEdit, modalSubId: currentSubId };
        }, CONFIG.waitTimeoutMs, t('waitDialog'));

        if (modalSubId) runState.lastSeenModalSubId = modalSubId;

        // Keep-filter stage 2: check full product title inside the opened dialog
        const fullModalTitle = extractModalTitle(editEl);
        const matchedModalWord = findMatchingSkipKeyword(fullModalTitle, keywords);
        if (matchedModalWord) {
            if (modalSubId) runState.protectedSubIds.add(modalSubId);
            highlightCard(card, 'kept');
            log(t('keptModalLog', matchedModalWord, formatTitleForLog(fullModalTitle)));
            await closeModalIfOpen();
            return 'kept';
        }

        if (modalSubId && (runState.processedSubIds.has(modalSubId) || runState.protectedSubIds.has(modalSubId))) {
            highlightCard(card, null);
            log(t('skipDuplicateLog'));
            await closeModalIfOpen();
            return 'duplicate';
        }

        // If an unrelated slide-over submenu is open, navigate back first
        if (isSlideOverOpen(editEl) && !findConfirmCancelElements(modalSubId, editEl)) {
            const backLink = editEl.querySelector('.subActionHeader a');
            if (backLink && isVisible(backLink)) {
                triggerClick(backLink);
                await waitFor(() => !isSlideOverOpen(getActiveEditModal()), 4500, t('waitCloseSubmenu')).catch((err) => {
                    if (err.message === ERR_ABORTED || err.message === ERR_AUTH) throw err;
                });
            }
        }

        // Step 2: Click "Cancel subscription" unless the confirm form is already visible
        if (!findConfirmCancelElements(modalSubId, getActiveEditModal())) {
            setStatus(t('stepCancelStatus'), 'info');
            const cancelOption = await waitFor(
                () => findCancelOption(getActiveEditModal()),
                CONFIG.waitTimeoutMs,
                t('waitCancelOption')
            );
            await sleepInterruptible(CONFIG.stepDelayMs);
            triggerClick(cancelOption);
        }

        let confirmData = await waitFor(
            () => findConfirmCancelElements(modalSubId, getActiveEditModal()),
            CONFIG.waitTimeoutMs,
            t('waitConfirmBtn')
        );

        const activeSubId = confirmData.subscriptionId || modalSubId;
        if (activeSubId) runState.lastSeenModalSubId = activeSubId;

        // Keep-filter stage 3: final safety check immediately before submitting
        const finalModalTitle = extractModalTitle(getActiveEditModal());
        const finalMatchedWord = findMatchingSkipKeyword(finalModalTitle, keywords);
        if (finalMatchedWord) {
            if (activeSubId) runState.protectedSubIds.add(activeSubId);
            highlightCard(card, 'kept');
            log(t('keptFinalLog', finalMatchedWord, formatTitleForLog(finalModalTitle)));
            await closeModalIfOpen();
            return 'kept';
        }

        if (activeSubId && (runState.processedSubIds.has(activeSubId) || runState.protectedSubIds.has(activeSubId))) {
            highlightCard(card, null);
            log(t('skipDuplicateLog'));
            await closeModalIfOpen();
            return 'duplicate';
        }
        if (activeSubId) runState.processedSubIds.add(activeSubId);

        await sleepInterruptible(CONFIG.stepDelayMs);
        await selectCancelReason(confirmData.reasonSelect, selectedReason);

        // Re-acquire confirm controls if selecting a reason caused Amazon to re-render the form
        if (!confirmData.confirmInput.isConnected) {
            confirmData = await waitFor(
                () => findConfirmCancelElements(activeSubId, getActiveEditModal()),
                5000,
                t('waitConfirmBtn')
            );
        }

        // Step 3: Dry-run verification or live submission
        if (dryRun) {
            highlightCard(card, 'done');
            log(t('okDryLog', displayTitle));
            await closeModalIfOpen();
            return 'done';
        }

        await submitAndVerifyCancellation(confirmData, activeSubId, setStatus);
        highlightCard(card, 'done');
        log(t('okLiveLog', displayTitle));
        await closeModalIfOpen();
        return 'done';
    }

    // =========================================================================
    // 7. CONTROL PANEL UI & BOOTSTRAP
    // =========================================================================

    function injectPanelStyles() {
        if (document.getElementById('sns-ac-styles')) return;
        const style = document.createElement('style');
        style.id = 'sns-ac-styles';
        style.textContent = `
            .sns-ac-card-active { outline: 3px solid #ff9900 !important; outline-offset: 2px !important; border-radius: 6px !important; }
            .sns-ac-card-done   { outline: 2px solid #2e7d32 !important; outline-offset: 1px !important; border-radius: 6px !important; opacity: 0.65 !important; }
            .sns-ac-card-kept   { outline: 2px solid #007185 !important; outline-offset: 1px !important; border-radius: 6px !important; }
            .sns-ac-card-err    { outline: 2px solid #cc0c39 !important; outline-offset: 1px !important; border-radius: 6px !important; }
            #sns-auto-cancel-panel, #sns-auto-cancel-panel * {
                box-sizing: border-box !important;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
            }
            #sns-auto-cancel-panel {
                position: fixed !important; bottom: 20px !important; z-index: 2147483647 !important;
                width: 364px !important; max-width: calc(100vw - 24px) !important;
                max-height: calc(100vh - 40px) !important; display: flex !important; flex-direction: column !important;
                background: #fff !important; border: 2px solid #232f3e !important; border-radius: 10px !important;
                box-shadow: 0 10px 28px rgba(0,0,0,0.28) !important; color: #111 !important;
                overflow: hidden !important; font-size: 13px !important; line-height: 1.35 !important;
                text-align: left !important; direction: ltr !important;
            }
            #sns-auto-cancel-panel .sns-header {
                flex-shrink: 0 !important;
                background: #232f3e !important; color: #fff !important; padding: 10px 12px !important;
                display: flex !important; justify-content: space-between !important; align-items: center !important;
                gap: 6px !important; user-select: none !important;
            }
            #sns-auto-cancel-panel .sns-title { font-weight: 700 !important; font-size: 13.5px !important; white-space: nowrap !important; }
            #sns-auto-cancel-panel .sns-badge {
                background: #ff9900 !important; color: #111 !important; border-radius: 999px !important;
                padding: 2px 8px !important; font-size: 11.5px !important; font-weight: 700 !important; white-space: nowrap !important;
            }
            #sns-auto-cancel-panel .sns-icon-btn {
                background: rgba(255,255,255,0.12) !important; border: 1px solid rgba(255,255,255,0.35) !important;
                color: #fff !important; border-radius: 5px !important; padding: 2px 6px !important;
                cursor: pointer !important; font-size: 11.5px !important; font-weight: 600 !important;
                line-height: 1.3 !important; margin: 0 !important; height: auto !important;
            }
            #sns-auto-cancel-panel .sns-icon-btn:hover:not(:disabled) { background: rgba(255,255,255,0.24) !important; }
            #sns-auto-cancel-panel .sns-icon-btn:disabled { opacity: 0.5 !important; cursor: not-allowed !important; }
            #sns-auto-cancel-panel .sns-body {
                padding: 12px !important; display: flex !important; flex-direction: column !important; gap: 10px !important;
                overflow-y: auto !important; flex: 1 1 auto !important; min-height: 0 !important;
            }
            #sns-auto-cancel-panel .sns-status {
                padding: 8px 10px !important; border-radius: 6px !important; font-size: 12.5px !important;
                border: 1px solid #d5d9d9 !important; background: #f7fafa !important; color: #0f1111 !important;
            }
            #sns-auto-cancel-panel .sns-status.info { background: #eef6ff !important; border-color: #b6d4fe !important; color: #084298 !important; }
            #sns-auto-cancel-panel .sns-status.success { background: #edf7ed !important; border-color: #a3cfbb !important; color: #0f5132 !important; }
            #sns-auto-cancel-panel .sns-status.warn { background: #fff8e6 !important; border-color: #ffda6a !important; color: #664d03 !important; }
            #sns-auto-cancel-panel .sns-status.error { background: #fdf2f2 !important; border-color: #f1aeb5 !important; color: #842029 !important; }
            #sns-auto-cancel-panel .sns-progress-wrap { display: none !important; flex-direction: column !important; gap: 4px !important; }
            #sns-auto-cancel-panel .sns-progress-wrap.visible { display: flex !important; }
            #sns-auto-cancel-panel .sns-progress-track { width: 100% !important; height: 8px !important; background: #e5e7eb !important; border-radius: 999px !important; overflow: hidden !important; }
            #sns-auto-cancel-panel .sns-progress-bar { height: 100% !important; width: 0% !important; background: #ff9900 !important; transition: width 0.25s ease !important; }
            #sns-auto-cancel-panel .sns-progress-meta { display: flex !important; justify-content: space-between !important; font-size: 11px !important; color: #565959 !important; }
            #sns-auto-cancel-panel .sns-tab-helper {
                display: none !important; flex-direction: column !important; gap: 6px !important;
                padding: 9px 10px !important; border-radius: 6px !important; background: #fff8e6 !important;
                border: 1px solid #f0c14b !important; font-size: 12px !important; color: #332701 !important;
            }
            #sns-auto-cancel-panel .sns-tab-helper.visible { display: flex !important; }
            #sns-auto-cancel-panel .sns-field label { display: block !important; font-size: 12px !important; font-weight: 600 !important; color: #232f3e !important; margin: 0 0 4px 0 !important; }
            #sns-auto-cancel-panel input[type="text"], #sns-auto-cancel-panel input[type="number"], #sns-auto-cancel-panel select {
                width: 100% !important; height: 32px !important; padding: 4px 8px !important;
                border: 1px solid #aeb4b8 !important; border-radius: 6px !important; font-size: 12.5px !important;
                background: #fff !important; color: #111 !important; margin: 0 !important; box-shadow: none !important;
            }
            #sns-auto-cancel-panel input:focus, #sns-auto-cancel-panel select:focus { outline: 2px solid #007185 !important; border-color: #007185 !important; }
            #sns-auto-cancel-panel .sns-hint { font-size: 11.5px !important; color: #565959 !important; margin-top: 3px !important; }
            #sns-auto-cancel-panel .sns-hint.protected { color: #0f5132 !important; font-weight: 600 !important; }
            #sns-auto-cancel-panel .sns-hint.warn { color: #9a5b00 !important; font-weight: 600 !important; }
            #sns-auto-cancel-panel .sns-btn-row { display: flex !important; gap: 6px !important; align-items: stretch !important; }
            #sns-auto-cancel-panel .sns-btn {
                border-radius: 6px !important; padding: 9px 10px !important; font-size: 13px !important; font-weight: 700 !important;
                cursor: pointer !important; border: none !important; margin: 0 !important; height: auto !important;
                line-height: 1.2 !important; transition: filter 0.15s ease, opacity 0.15s ease !important;
            }
            #sns-auto-cancel-panel .sns-btn:hover:not(:disabled) { filter: brightness(0.94) !important; }
            #sns-auto-cancel-panel .sns-btn:disabled { opacity: 0.52 !important; cursor: not-allowed !important; }
            #sns-auto-cancel-panel .sns-btn-primary { flex: 1 !important; background: #cc0c39 !important; color: #fff !important; }
            #sns-auto-cancel-panel .sns-btn-primary.dryrun { background: #007185 !important; }
            #sns-auto-cancel-panel .sns-btn-secondary { background: #f0f2f2 !important; color: #0f1111 !important; border: 1px solid #c5c9c9 !important; font-weight: 600 !important; font-size: 12px !important; }
            #sns-auto-cancel-panel .sns-btn-stop { background: #232f3e !important; color: #fff !important; padding: 9px 12px !important; }
            #sns-auto-cancel-panel .sns-btn-tab { background: #ffd814 !important; color: #0f1111 !important; border: 1px solid #fcd200 !important; font-size: 12px !important; padding: 6px 10px !important; }
            #sns-auto-cancel-panel details.sns-details { border: 1px solid #e3e6e6 !important; border-radius: 6px !important; padding: 6px 8px !important; background: #fafafa !important; }
            #sns-auto-cancel-panel details.sns-details summary { cursor: pointer !important; font-size: 12px !important; font-weight: 600 !important; color: #007185 !important; user-select: none !important; list-style: none !important; }
            #sns-auto-cancel-panel details.sns-details summary::-webkit-details-marker { display: none !important; }
            #sns-auto-cancel-panel .sns-details-content { margin-top: 8px !important; display: flex !important; flex-direction: column !important; gap: 8px !important; }
            #sns-auto-cancel-panel .sns-checkbox-label { display: flex !important; align-items: center !important; gap: 7px !important; cursor: pointer !important; font-size: 12px !important; font-weight: 600 !important; color: #007185 !important; margin: 0 !important; }
            #sns-auto-cancel-panel .sns-checkbox-label input { width: 15px !important; height: 15px !important; margin: 0 !important; cursor: pointer !important; }
            #sns-auto-cancel-panel .sns-log {
                background: #f6f7f8 !important; border: 1px solid #dfe2e5 !important; border-radius: 6px !important;
                padding: 7px 8px !important; height: 108px !important; overflow-y: auto !important;
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
                font-size: 11px !important; line-height: 1.4 !important; white-space: pre-wrap !important; color: #222 !important;
            }
            #sns-auto-cancel-panel .sns-footer-row { display: flex !important; justify-content: space-between !important; align-items: center !important; font-size: 11px !important; color: #565959 !important; }
            #sns-auto-cancel-panel .sns-link-btn {
                background: transparent !important; border: none !important; color: #007185 !important;
                font-size: 11.5px !important; cursor: pointer !important; padding: 0 !important; margin: 0 !important;
                height: auto !important; text-decoration: underline !important;
            }
        `;
        (document.head || document.documentElement).appendChild(style);
    }

    function createUI() {
        if (!document.body || document.getElementById('sns-auto-cancel-panel')) return;

        injectPanelStyles();

        const panelCreatedAt = Date.now();
        let dockedRight = storage.getBool(CONFIG.storageKeySide, true);
        let isCollapsed = storage.getBool(CONFIG.storageKeyCollapsed, false);

        const panel = document.createElement('div');
        panel.id = 'sns-auto-cancel-panel';
        // Force LTR so the panel stays readable on RTL Amazon domains (.sa, .ae, .eg)
        panel.setAttribute('dir', 'ltr');
        panel.style.right = dockedRight ? '20px' : 'auto';
        panel.style.left = dockedRight ? 'auto' : '20px';

        panel.innerHTML = `
            <div class="sns-header">
                <span id="sns-ac-title" class="sns-title"></span>
                <div style="display:flex; align-items:center; gap:4px;">
                    <span id="sns-ac-count" class="sns-badge">0</span>
                    <button type="button" id="sns-ac-lang" class="sns-icon-btn"></button>
                    <button type="button" id="sns-ac-side" class="sns-icon-btn">⇄</button>
                    <button type="button" id="sns-ac-toggle" class="sns-icon-btn">${isCollapsed ? '+' : '–'}</button>
                </div>
            </div>
            <div id="sns-ac-body" class="sns-body" style="display:${isCollapsed ? 'none' : 'flex'} !important;">
                <div id="sns-ac-status" class="sns-status"></div>

                <div id="sns-ac-tab-helper" class="sns-tab-helper">
                    <span id="sns-ac-tab-text"></span>
                    <button type="button" id="sns-ac-goto-tab" class="sns-btn sns-btn-tab"></button>
                </div>

                <div id="sns-ac-progress-wrap" class="sns-progress-wrap">
                    <div class="sns-progress-track">
                        <div id="sns-ac-progress-bar" class="sns-progress-bar"></div>
                    </div>
                    <div class="sns-progress-meta">
                        <span id="sns-ac-progress-text">0 / 0</span>
                        <span id="sns-ac-eta"></span>
                    </div>
                </div>

                <div class="sns-field">
                    <label id="sns-ac-skip-label" for="sns-ac-skip"></label>
                    <input type="text" id="sns-ac-skip">
                    <div id="sns-ac-filter-preview" class="sns-hint"></div>
                </div>

                <div class="sns-btn-row">
                    <button type="button" id="sns-ac-loadall" class="sns-btn sns-btn-secondary"></button>
                    <button type="button" id="sns-ac-start" class="sns-btn sns-btn-primary"></button>
                    <button type="button" id="sns-ac-stop" class="sns-btn sns-btn-stop" disabled></button>
                </div>

                <details class="sns-details">
                    <summary id="sns-ac-more-summary"></summary>
                    <div class="sns-details-content">
                        <label class="sns-checkbox-label">
                            <input type="checkbox" id="sns-ac-dryrun" ${CONFIG.defaultDryRun ? 'checked' : ''}>
                            <span id="sns-ac-dryrun-label"></span>
                        </label>
                        <div style="display:flex; gap:8px;">
                            <div class="sns-field" style="flex:1;">
                                <label id="sns-ac-reason-label" for="sns-ac-reason"></label>
                                <select id="sns-ac-reason"></select>
                            </div>
                            <div class="sns-field" style="width:92px;">
                                <label id="sns-ac-limit-label" for="sns-ac-limit"></label>
                                <input type="number" id="sns-ac-limit" min="0" value="0">
                            </div>
                        </div>
                        <div id="sns-ac-limit-hint" class="sns-hint" style="margin-top:-2px !important;"></div>
                    </div>
                </details>

                <details id="sns-ac-log-details" class="sns-details">
                    <summary id="sns-ac-log-summary"></summary>
                    <div class="sns-details-content">
                        <div id="sns-ac-log" class="sns-log"></div>
                    </div>
                </details>

                <div class="sns-footer-row">
                    <span id="sns-ac-footer-local"></span>
                    <button type="button" id="sns-ac-copylog" class="sns-link-btn"></button>
                </div>
            </div>
        `;

        document.body.appendChild(panel);

        const $ = (id) => panel.querySelector(`#sns-ac-${id}`);
        const ui = {
            title: $('title'),
            body: $('body'),
            langBtn: $('lang'),
            sideBtn: $('side'),
            toggleBtn: $('toggle'),
            countBadge: $('count'),
            statusBox: $('status'),
            tabHelperBox: $('tab-helper'),
            tabHelperText: $('tab-text'),
            gotoTabBtn: $('goto-tab'),
            progressWrap: $('progress-wrap'),
            progressBar: $('progress-bar'),
            progressText: $('progress-text'),
            etaText: $('eta'),
            skipLabel: $('skip-label'),
            skipInput: $('skip'),
            filterPreview: $('filter-preview'),
            loadAllBtn: $('loadall'),
            startBtn: $('start'),
            stopBtn: $('stop'),
            moreSummary: $('more-summary'),
            dryRunCheckbox: $('dryrun'),
            dryRunLabel: $('dryrun-label'),
            reasonLabel: $('reason-label'),
            reasonSelect: $('reason'),
            limitLabel: $('limit-label'),
            limitInput: $('limit'),
            limitHint: $('limit-hint'),
            logDetails: $('log-details'),
            logSummary: $('log-summary'),
            logBox: $('log'),
            footerLocal: $('footer-local'),
            copyLogBtn: $('copylog')
        };

        let hasLogEntries = false;
        let hasCustomStatus = false;

        const log = (msg) => {
            hasLogEntries = true;
            const time = new Date().toLocaleTimeString(currentLang === 'de' ? 'de-DE' : undefined);
            ui.logBox.textContent += `\n[${time}] ${msg}`;
            ui.logBox.scrollTop = ui.logBox.scrollHeight;
            console.log(`[Amazon-SnS-Canceller] ${msg}`);
        };

        const setStatus = (text, tone = '', isCustom = true) => {
            hasCustomStatus = isCustom;
            setTextIfChanged(ui.statusBox, text);
            setClassIfChanged(ui.statusBox, tone ? `sns-status ${tone}` : 'sns-status');
        };

        const populateReasons = () => {
            const previousVal = ui.reasonSelect.value || CONFIG.defaultReason;
            ui.reasonSelect.innerHTML = CANCEL_REASONS.map(
                (r) => `<option value="${r.value}" ${r.value === previousVal ? 'selected' : ''}>${t(r.key)}</option>`
            ).join('');
        };

        const updateProgress = (visible, done = 0, total = 0, etaStr = '') => {
            ui.progressWrap.classList.toggle('visible', visible);
            if (!visible) return;
            const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
            ui.progressBar.style.width = `${pct}%`;
            setTextIfChanged(ui.progressText, t('progressText', done, total, pct));
            setTextIfChanged(ui.etaText, etaStr);
        };

        /** Computes current counts and optionally highlights protected cards live on the page. */
        const getPlanStats = (updatePreviewHighlights = false) => {
            const buttons = getManageButtons(false);
            const keywords = parseSkipKeywords(ui.skipInput.value);
            let keptByCard = 0;

            for (const btn of buttons) {
                const card = findSingleCardContainer(btn);
                const isKept = keywords.length > 0 && !!findMatchingSkipKeyword(extractFullCardTitle(btn, card), keywords);
                if (isKept) keptByCard++;

                if (
                    updatePreviewHighlights &&
                    card &&
                    card !== btn &&
                    !card.classList.contains('sns-ac-card-done') &&
                    !card.classList.contains('sns-ac-card-err')
                ) {
                    card.classList.toggle('sns-ac-card-kept', isKept);
                }
            }

            const eligible = Math.max(0, buttons.length - keptByCard);
            const limit = Math.max(0, parseInt(ui.limitInput.value, 10) || 0);
            const targetCount = limit > 0 ? Math.min(limit, eligible) : eligible;
            return { total: buttons.length, keptByCard, eligible, limit, targetCount, keywords };
        };

        const refreshUiSummary = () => {
            if (runState.isRunning) return;
            const { total, keptByCard, eligible, limit, targetCount, keywords } = getPlanStats(true);
            const dryRun = ui.dryRunCheckbox.checked;

            setTextIfChanged(ui.countBadge, t('badgeCount', total));

            const pastGrace = Date.now() - panelCreatedAt >= CONFIG.tabHelperGraceMs;
            ui.tabHelperBox.classList.toggle('visible', total === 0 && pastGrace && !isAlreadyOnSubscriptionsTab());

            if (!hasCustomStatus) {
                if (dryRun) setStatus(t('statusReadyDry'), 'info', false);
                else if (total > 0 && findShowMoreButton()) setStatus(t('statusReadyMore'), 'warn', false);
                else setStatus(t('statusReady'), '', false);
            }

            if (keywords.length > 0) {
                setClassIfChanged(ui.filterPreview, keptByCard > 0 ? 'sns-hint protected' : 'sns-hint warn');
                setTextIfChanged(
                    ui.filterPreview,
                    keptByCard > 0 ? t('keepHintMatch', keptByCard, eligible) : t('keepHintMiss', ui.skipInput.value.trim())
                );
            } else {
                setClassIfChanged(ui.filterPreview, 'sns-hint');
                setTextIfChanged(ui.filterPreview, t('keepHintEmpty'));
            }

            ui.startBtn.classList.toggle('dryrun', dryRun);
            let btnLabel = t('cancelAll');
            if (dryRun) btnLabel = targetCount > 0 ? t('dryNBtn', targetCount) : t('dryBtn');
            else if (total > 0 && limit > 0) btnLabel = t('cancelLimitN', targetCount);
            else if (total > 0) btnLabel = targetCount === 1 ? t('cancelOne') : t('cancelAllN', targetCount);
            setTextIfChanged(ui.startBtn, btnLabel);
        };

        const applyStaticTranslations = () => {
            setTextIfChanged(ui.title, t('title'));
            setTextIfChanged(ui.langBtn, currentLang.toUpperCase());
            ui.langBtn.title = t('langTip');
            ui.sideBtn.title = t('sideTip');
            ui.toggleBtn.title = t('toggleTip');
            ui.tabHelperText.innerHTML = t('tabHelperMsg');
            setTextIfChanged(ui.gotoTabBtn, t('tabHelperBtn'));
            setTextIfChanged(ui.skipLabel, t('keepLabel'));
            ui.skipInput.placeholder = t('keepPlaceholder');
            setTextIfChanged(ui.loadAllBtn, t('loadBtn'));
            ui.loadAllBtn.title = t('loadTip');
            setTextIfChanged(ui.stopBtn, t('stopBtn'));
            setTextIfChanged(ui.moreSummary, t('optionsSummary'));
            setTextIfChanged(ui.dryRunLabel, t('dryCheckbox'));
            setTextIfChanged(ui.reasonLabel, t('reasonLabel'));
            setTextIfChanged(ui.limitLabel, t('limitLabel'));
            ui.limitLabel.title = t('limitTip');
            ui.limitInput.placeholder = t('limitPlaceholder');
            ui.limitHint.innerHTML = t('limitHint');
            setTextIfChanged(ui.logSummary, t('logSummary'));
            setTextIfChanged(ui.footerLocal, t('footerLocal'));
            setTextIfChanged(ui.copyLogBtn, t('copyBtn'));
            populateReasons();

            if (!hasLogEntries) setTextIfChanged(ui.logBox, t('logInitial'));
            if (!runState.isRunning) {
                hasCustomStatus = false;
                refreshUiSummary();
            }
        };

        const setRunningState = (running) => {
            runState.isRunning = running;
            [
                ui.startBtn, ui.loadAllBtn, ui.dryRunCheckbox, ui.reasonSelect,
                ui.limitInput, ui.skipInput, ui.gotoTabBtn, ui.langBtn
            ].forEach((el) => {
                el.disabled = running;
            });
            ui.stopBtn.disabled = !running;

            if (running) window.addEventListener('beforeunload', beforeUnloadGuard);
            else window.removeEventListener('beforeunload', beforeUnloadGuard);
        };

        // --- UI Controls ---

        ui.langBtn.addEventListener('click', () => {
            if (runState.isRunning) return;
            currentLang = currentLang === 'de' ? 'en' : 'de';
            storage.set(CONFIG.storageKeyLang, currentLang);
            applyStaticTranslations();
        });

        ui.dryRunCheckbox.addEventListener('change', () => {
            hasCustomStatus = false;
            refreshUiSummary();
        });

        ui.limitInput.addEventListener('input', refreshUiSummary);
        ui.limitInput.addEventListener('blur', () => {
            const val = parseInt(ui.limitInput.value, 10);
            if (isNaN(val) || val < 0) ui.limitInput.value = '0';
            refreshUiSummary();
        });
        ui.skipInput.addEventListener('input', refreshUiSummary);

        ui.gotoTabBtn.addEventListener('click', () => {
            const tabEl = findSubscriptionsTabLink();
            if (tabEl) {
                setStatus(t('tabSwitching'), 'info');
                triggerClick(tabEl);
                setTimeout(() => {
                    hasCustomStatus = false;
                    refreshUiSummary();
                }, 1000);
            } else {
                window.location.href = `${window.location.origin}/auto-deliveries/subscriptionList`;
            }
        });

        ui.sideBtn.addEventListener('click', () => {
            dockedRight = !dockedRight;
            panel.style.right = dockedRight ? '20px' : 'auto';
            panel.style.left = dockedRight ? 'auto' : '20px';
            storage.setBool(CONFIG.storageKeySide, dockedRight);
        });

        ui.toggleBtn.addEventListener('click', () => {
            isCollapsed = !isCollapsed;
            ui.body.style.setProperty('display', isCollapsed ? 'none' : 'flex', 'important');
            setTextIfChanged(ui.toggleBtn, isCollapsed ? '+' : '–');
            storage.setBool(CONFIG.storageKeyCollapsed, isCollapsed);
        });

        ui.copyLogBtn.addEventListener('click', () => {
            const flashLabel = (label) => {
                setTextIfChanged(ui.copyLogBtn, label);
                setTimeout(() => setTextIfChanged(ui.copyLogBtn, t('copyBtn')), 1500);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(ui.logBox.textContent)
                    .then(() => flashLabel(t('copied')))
                    .catch(() => flashLabel(t('copyFail')));
            } else {
                flashLabel(t('copyUnsupported'));
            }
        });

        // --- Dynamic Page Refresh Watcher ---

        applyStaticTranslations();
        setTimeout(() => refreshUiSummary(), CONFIG.tabHelperGraceMs + 50);

        let refreshTimer = null;
        const scheduleRefresh = (delay = 350) => {
            if (runState.isRunning || refreshTimer) return;
            refreshTimer = setTimeout(() => {
                refreshTimer = null;
                refreshUiSummary();
            }, delay);
        };

        // Ignore mutations inside our own panel to prevent idle self-trigger loops
        const observer = new MutationObserver((mutations) => {
            if (runState.isRunning) return;
            if (mutations.some((m) => !panel.contains(m.target))) scheduleRefresh(350);
        });
        observer.observe(document.body, { childList: true, subtree: true });

        window.addEventListener('popstate', () => scheduleRefresh(250));
        window.addEventListener('hashchange', () => scheduleRefresh(250));
        document.addEventListener('click', (e) => {
            if (!runState.isRunning && e.target && !panel.contains(e.target)) scheduleRefresh(500);
        }, true);

        // --- Action Buttons: Load All / Stop / Start ---

        ui.loadAllBtn.addEventListener('click', async () => {
            if (runState.isRunning) return;
            runState.shouldStop = false;
            setRunningState(true);
            setStatus(t('loadStart'), 'info');
            try {
                await loadAllCardsByScrolling(log, (msg, tone) => setStatus(msg, tone));
                const total = getManageButtons(false).length;
                if (runState.shouldStop) {
                    setStatus(t('loadStoppedStatus', total), 'warn');
                    log(t('loadStoppedLog', total));
                } else {
                    setStatus(t('loadDoneStatus', total), 'success');
                    log(t('loadDoneLog', total));
                }
            } finally {
                setRunningState(false);
                refreshUiSummary();
            }
        });

        ui.stopBtn.addEventListener('click', () => {
            if (!runState.isRunning) return;
            runState.shouldStop = true;
            setStatus(t('stopStatus'), 'warn');
            log(t('stopLog'));
        });

        ui.startBtn.addEventListener('click', async () => {
            if (runState.isRunning) return;

            const dryRun = ui.dryRunCheckbox.checked;
            const selectedReason = ui.reasonSelect.value;
            const { total, keptByCard, eligible, limit, targetCount, keywords } = getPlanStats(false);

            if (total === 0) {
                setStatus(t('noSubsStatus'), 'warn');
                log(t('noSubsLog'));
                return;
            }
            if (eligible === 0) {
                setStatus(t('allKeptStatus'), 'info');
                log(t('allKeptLog'));
                return;
            }

            const targetText = limit > 0
                ? t('targetLimit', targetCount, eligible)
                : (eligible === 1 ? t('targetOne') : t('targetAll', eligible));

            if (!dryRun) {
                const keepLine = keywords.length ? t('confirmKeepLine', ui.skipInput.value.trim(), keptByCard) : '';
                const host = window.location.hostname.replace(/^www\./, '');
                if (!window.confirm(t('confirmPrompt', targetText, host, keepLine))) return;
            }

            // Reset state & card highlights for a clean run
            runState.reset();
            networkState.resetRun();
            resetCardHighlights();
            runState.shouldStop = false;
            setRunningState(true);

            const runStartTime = Date.now();
            updateProgress(true, 0, targetCount > 0 ? targetCount : eligible, '');
            setStatus(dryRun ? t('startDryStatus') : t('startLiveStatus'), 'info');

            hasLogEntries = true;
            ui.logBox.textContent = dryRun ? t('startDryLog', targetText) : t('startLiveLog', targetText);

            let processed = 0;
            let succeeded = 0;
            let skipped = 0;
            let failed = 0;
            let consecutiveErrors = 0;
            let attemptedLiveOrDry = 0;

            const countRemainingEligible = (btns) => {
                if (keywords.length === 0) return btns.length;
                let count = 0;
                for (const b of btns) {
                    if (!findMatchingSkipKeyword(extractFullCardTitle(b), keywords)) count++;
                }
                return count;
            };

            /**
             * Updates the progress bar and ETA.
             * When a limit is active, `done` tracks `succeeded` (since the loop only
             * stops once `succeeded >= limit`), preventing "4 of 3" overflow on errors.
             */
            const refreshProgressBar = (remainingEligible) => {
                const done = limit > 0 ? succeeded : (succeeded + failed);
                const totalPlanned = limit > 0
                    ? Math.max(done, Math.min(limit, succeeded + remainingEligible))
                    : Math.max(done + remainingEligible, 1);

                const remainingWork = Math.max(0, totalPlanned - done);
                let eta = '';
                if (attemptedLiveOrDry >= 1 && remainingWork > 0) {
                    const avgMs = (Date.now() - runStartTime) / attemptedLiveOrDry;
                    eta = t('etaLeft', formatDuration(avgMs * remainingWork));
                }

                setTextIfChanged(ui.countBadge, t('badgeDone', succeeded));
                updateProgress(true, done, totalPlanned, eta);
            };

            const itemCtx = { keywords, selectedReason, dryRun, setStatus, log };

            try {
                while (!runState.shouldStop && processed < CONFIG.hardLoopCap) {
                    if (limit > 0 && succeeded >= limit) {
                        log(t('limitReachedLog', limit));
                        break;
                    }

                    const remaining = getManageButtons(true);
                    if (remaining.length === 0) break;

                    const remainingEligibleBefore = countRemainingEligible(remaining);
                    const btn = remaining[0];
                    btn.dataset.snsAutoCancelProcessed = '1';
                    const card = findSingleCardContainer(btn);
                    if (card && card !== btn) runState.processedCards.add(card);
                    processed++;

                    const fullCardTitle = extractFullCardTitle(btn, card);
                    const displayTitle = formatTitleForLog(fullCardTitle);

                    // Keep-filter stage 1: fast check on full card title before opening any dialog
                    const matchedCardWord = findMatchingSkipKeyword(fullCardTitle, keywords);
                    if (matchedCardWord) {
                        highlightCard(card, 'kept');
                        skipped++;
                        log(t('keptCardLog', matchedCardWord, displayTitle));
                        continue;
                    }

                    refreshProgressBar(remainingEligibleBefore);
                    attemptedLiveOrDry++;
                    highlightCard(card, 'active');
                    setStatus(t('stepOpenStatus', displayTitle), 'info');
                    log(t('stepOpenLog', processed, displayTitle));

                    try {
                        const outcome = await cancelSubscriptionViaModal(btn, card, displayTitle, itemCtx);
                        if (outcome === 'done') {
                            succeeded++;
                            consecutiveErrors = 0;
                        } else {
                            skipped++;
                        }
                    } catch (itemErr) {
                        if (itemErr.message === ERR_ABORTED || itemErr.message === ERR_AUTH) {
                            highlightCard(card, null);
                            throw itemErr;
                        }
                        highlightCard(card, 'err');
                        failed++;
                        consecutiveErrors++;
                        ui.logDetails.open = true; // Auto-open log on errors for easy troubleshooting
                        log(t('itemErrorLog', displayTitle, itemErr.message));
                        await closeModalIfOpen().catch(() => {});

                        if (consecutiveErrors >= CONFIG.maxConsecutiveErrors) {
                            throw new Error(t('errConsecutive', consecutiveErrors));
                        }
                    }

                    const stillOpenEligible = countRemainingEligible(getManageButtons(true));
                    refreshProgressBar(stillOpenEligible);

                    if (!runState.shouldStop && stillOpenEligible > 0 && (limit === 0 || succeeded < limit)) {
                        setStatus(t('pauseStatus'), 'info');
                        await sleepInterruptible(randomBetween(CONFIG.delayMinMs, CONFIG.delayMaxMs));
                    }
                }

                if (runState.shouldStop) setStatus(t('finishStopped', succeeded, skipped, failed), 'warn');
                else if (failed > 0) setStatus(t('finishWithErrors', succeeded, skipped, failed), 'warn');
                else setStatus(dryRun ? t('finishDry', succeeded, skipped) : t('finishLive', succeeded, skipped), 'success');
            } catch (err) {
                if (err.message === ERR_ABORTED) {
                    setStatus(t('userStoppedStatus', succeeded), 'warn');
                    log(t('userStoppedLog'));
                } else if (err.message === ERR_AUTH) {
                    ui.logDetails.open = true;
                    setStatus(t('authStopStatus'), 'error');
                    log(t('authStopLog'));
                } else {
                    ui.logDetails.open = true;
                    setStatus(t('abortedStatus', err.message), 'error');
                    log(t('abortedLog', err.message));
                }
            } finally {
                setRunningState(false);
                updateProgress(false);
                refreshUiSummary();
                log(t('endSummaryLog', succeeded, skipped, failed));
            }
        });
    }

    // Install network watcher immediately at document-start, then mount UI when DOM is ready
    installNetworkWatcher();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createUI, { once: true });
    } else {
        createUI();
    }
    window.addEventListener('load', createUI, { once: true });
})();
