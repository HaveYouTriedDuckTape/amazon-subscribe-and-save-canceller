// ==UserScript==
// @name         Amazon Subscribe & Save One-Click Canceller (Worldwide)
// @name:de      Amazon Spar-Abo Ein-Klick-Kündiger (Weltweit)
// @namespace    https://github.com/HaveYouTriedDuckTape/amazon-de-sparabo-kuendiger
// @version      2.0.0
// @description  Bulk-cancel Amazon Subscribe & Save subscriptions in one click across all Amazon marketplaces worldwide – beginner-friendly with keep-filter, visual highlight, progress bar, limit & dry-run.
// @description:de Kündigt Amazon Spar-Abos weltweit auf allen Amazon-Marktplätzen per Klick – besonders benutzerfreundlich mit Behalten-Filter, Karten-Markierung, Fortschrittsbalken, Limit & Probelauf.
// @author       HaveYouTriedDuckTape
// @license      MIT
// @homepageURL  https://github.com/HaveYouTriedDuckTape/amazon-de-sparabo-kuendiger
// @supportURL   https://github.com/HaveYouTriedDuckTape/amazon-de-sparabo-kuendiger/issues
// @updateURL    https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-de-sparabo-kuendiger/main/amazon-sparabo-kuendiger.user.js
// @downloadURL  https://raw.githubusercontent.com/HaveYouTriedDuckTape/amazon-de-sparabo-kuendiger/main/amazon-sparabo-kuendiger.user.js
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

(function () {
    'use strict';

    // Do not run inside embedded iframes
    if (window.top !== window.self) return;

    // 20% faster timings than v1.7.0 while keeping generous safety timeouts
    const CONFIG = {
        defaultDryRun: false,         // Dry-run disabled by default (direct cancellation active)
        waitTimeoutMs: 15000,         // Max wait for AJAX/dialogs
        pollIntervalMs: 200,          // Polling interval
        stepDelayMs: 520,             // Delay between dialog clicks
        scrollPauseMs: 160,           // Short pause after scrolling to card
        reasonPauseMs: 400,           // Delay after selecting reason
        preConfirmPauseMs: 100,       // Short pause before final confirm click
        postCancelVerifyMs: 640,      // Post-submit check delay
        delayMinMs: 1760,             // Min pause between subscriptions
        delayMaxMs: 2880,             // Max pause between subscriptions (jitter)
        staleGraceMs: 1760,           // Grace period for stale modal subId check
        domConfirmGraceMs: 1760,      // Min wait for DOM fallback after submit
        loadScrollStepMs: 1040,       // Delay between auto-scroll steps
        loadScrollEndMs: 240,         // Pause after scrolling back to top
        maxConsecutiveErrors: 4,      // Emergency stop after X errors in a row
        hardLoopCap: 250,             // Hard cap against infinite loops
        defaultReason: '',            // Empty = fastest & most reliable flow
        storageKeySide: 'sns_ac_docked_right',
        storageKeyCollapsed: 'sns_ac_collapsed',
        storageKeyLang: 'sns_ac_lang'
    };

    const EXCLUDED_AREAS_SELECTOR = [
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
    ].join(', ');

    const CARD_STOP_BOUNDARY_SELECTOR = [
        '#a-page',
        'main',
        '[role="main"]',
        'ul',
        'ol',
        '.celwidget',
        '[data-cel-widget]',
        '.hub-subscriptions-amabot-slot'
    ].join(', ');

    const CANCEL_REASON_KEYS = [
        { value: '', key: 'rNone' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_no_more_needed', key: 'rNoMore' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_stopped_using', key: 'rStopped' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_different_flavor_brand_scent', key: 'rVariant' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_need_sooner', key: 'rSooner' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_regularly_out_of_stock', key: 'rOutOfStock' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_product_too_expensive', key: 'rExpensive' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_accident', key: 'rAccident' },
        { value: 'SnS_MYD_SnsCancelReason_sns_cancel_reason_other', key: 'rOther' }
    ];

    const I18N = {
        en: {
            title: 'S&S Canceller v2.0',
            badge: (n) => (n === 1 ? '1 sub' : `${n} subs`),
            badgeDone: (n) => `${n} done`,
            sideTip: 'Move panel left / right',
            toggleTip: 'Collapse or expand panel',
            langTip: 'Switch language (EN / DE)',
            ready: 'Ready. Click the red button below to start.',
            readyMore: 'More subscriptions found below – click "Load all" first so none are missed.',
            readyDry: 'Dry-run enabled: dialogs are only tested, nothing will be cancelled.',
            tabMsg: 'No active subscriptions visible. You may still be on the <strong>"Deliveries"</strong> tab.',
            tabBtn: 'Switch to "Subscriptions" tab',
            tabGo: 'Switching to "Subscriptions" tab…',
            keepLbl: 'Keep these subscriptions (optional):',
            keepPh: 'e.g. coffee, diapers (comma-separated)',
            keepEmpty: 'Leave empty to cancel all detected subscriptions.',
            keepHit: (k, e) => `🛡️ Keeping ${k} · ${e} to cancel`,
            keepMiss: (r) => `No visible title matches "${r}" (also checked inside dialog).`,
            loadBtn: 'Load all',
            loadTip: 'Scrolls down to load all subscriptions on long lists',
            cancelAll: 'Cancel all',
            cancel1: 'Cancel 1 sub',
            cancelAllN: (n) => `Cancel all ${n}`,
            cancelLimN: (n) => `Cancel ${n} ${n === 1 ? 'sub' : 'subs'}`,
            dryBtn: 'Start dry-run',
            dryNBtn: (n) => `Dry-run (${n})`,
            stopBtn: 'Stop',
            optsSum: '⚙ More options (dry-run, limit, reason)',
            dryChk: 'Dry-run (test only, do NOT actually cancel)',
            reasonLbl: 'Cancellation reason:',
            limLbl: 'Max count:',
            limTip: '0 = all subscriptions',
            limPh: '0 = all',
            limHint: 'Tip: Enter <strong>1</strong> to test on a single subscription first (0 = all).',
            logSum: 'Show details / log',
            logInit: 'Ready. For long lists, click "Load all" first.',
            local: '100% local in your browser',
            copyBtn: 'Copy log',
            copied: 'Copied!',
            copyFail: 'Failed',
            copyNo: 'Unsupported',
            rNone: 'No reason (recommended & fastest)',
            rNoMore: 'I have more than I need',
            rStopped: 'I no longer use this product',
            rVariant: 'Different flavor / brand / scent',
            rSooner: 'I need it sooner',
            rOutOfStock: 'Regularly out of stock',
            rExpensive: 'This product is too expensive',
            rAccident: 'Created by accident / withdraw',
            rOther: 'Other',
            itemDef: 'Subscription',
            prog: (d, tot, p) => `${d} of ${tot} (${p}%)`,
            eta: (d) => `~${d} left`,
            sec: (s) => `${s}s`,
            minSec: (m, s) => (s > 0 ? `${m}m ${s}s` : `${m}m`),
            lStart: 'Loading all subscriptions on this page…',
            lSearch: (n) => `Loading more subscriptions… (${n} found)`,
            lAlready: (n) => `All ${n} visible subscriptions are already loaded.`,
            lProg: (n) => `Loading… (${n} detected so far)`,
            lStopSt: (n) => `Loading stopped (${n} visible).`,
            lStopLog: (n) => `⏹️ Loading stopped (${n} visible).`,
            lDoneSt: (n) => `Loaded: ${n} ${n === 1 ? 'subscription' : 'subscriptions'} ready.`,
            lDoneLog: (n) => `✅ Loaded: ${n} active subscriptions visible.`,
            stopSt: 'Stopping immediately…',
            stopLog: '⏹️ Stop requested…',
            noSubSt: 'No subscriptions found. Please switch to the "Subscriptions" tab.',
            noSubLog: '⚠️ No active manage buttons found.',
            allKeptSt: 'All detected subscriptions are protected by your keep-filter.',
            allKeptLog: '🛡️ All detected subscriptions match your keep-filter.',
            tLim: (x, e) => `up to ${x} of ${e} subscriptions`,
            tOne: '1 subscription',
            tAll: (e) => `ALL ${e} subscriptions`,
            cKeep: (r, k) => `\nProtected (will be kept): "${r}" (${k} matched on page)`,
            cBox: (tgt, host, kLine) =>
                `Permanently cancel ${tgt} on ${host}?${kLine}\n\nYou can click "Stop" at any time to abort.`,
            sDry: 'Starting dry-run…',
            sLive: 'Starting cancellation…',
            lDry: (x) => `▶️ Starting DRY-RUN (${x})…`,
            lLive: (x) => `▶️ Starting CANCELLATION (${x})…`,
            limDone: (l) => `✅ Limit of ${l} reached – stopping.`,
            kCard: (w, t) => `🛡️ Kept ("${w}"): ${t}`,
            kMod: (w, t) => `🛡️ Kept (dialog filter "${w}"): ${t}`,
            kFin: (w, t) => `🛡️ Kept (safety filter "${w}"): ${t}`,
            skipDup: '⏭️ Already processed/protected, skipping.',
            st1: (t) => `Step 1/3: Opening "${t}"…`,
            l1: (n, t) => `(${n}) Opening: ${t}`,
            st2: 'Step 2/3: Clicking "Cancel subscription"…',
            st3: 'Step 3/3: Confirming cancellation with Amazon…',
            okDry: (t) => `✅ [DRY-RUN] Ready to cancel: ${t}`,
            okLive: (t) => `✅ Cancelled: ${t}`,
            pause: 'Short pause before next subscription…',
            errItem: (t, m) => `⚠️ Error on "${t}": ${m}`,
            timeout: (d) => `Timed out waiting for: ${d}`,
            dDlg: 'subscription dialog',
            dClose: 'closing dialog',
            dSub: 'closing submenu',
            dCancel: '"Cancel subscription" option',
            dConfirm: '"Confirm cancellation" button',
            dServer: 'Amazon confirmation',
            eProc: 'Amazon reported a processing error in the dialog.',
            eBody: 'Amazon returned an error response',
            eHttp: (s) => `Server error (HTTP ${s})`,
            eRej: (r) => `Cancellation rejected (${r})`,
            eUi: 'Amazon rejected the cancellation in the dialog.',
            eConsec: (n) => `Automatic safety stop after ${n} consecutive errors.`,
            fStop: (o, k, f) => `Stopped. Done: ${o}, Kept: ${k}, Errors: ${f}.`,
            fWarn: (o, k, f) => `Finished with issues: ${o} done, ${k} kept, ${f} errors.`,
            fDry: (o, k) => `Dry-run complete! ${o} tested, ${k} kept.`,
            fLive: (o, k) => `Done! ${o} ${o === 1 ? 'subscription' : 'subscriptions'} cancelled${k > 0 ? `, ${k} kept` : ''}.`,
            uStopSt: (o) => `Stopped by user (${o} done).`,
            uStopLog: '⏹️ Process stopped by user.',
            aStopSt: 'Safety stop: Amazon asked for login, 2FA or CAPTCHA. Please resolve & restart.',
            aStopLog: '🛑 STOPPED: Login, 2FA or CAPTCHA detected.',
            abSt: (m) => `Aborted: ${m}`,
            abLog: (m) => `🛑 Aborted: ${m}`,
            endLog: (o, k, f) => `🏁 Finished – Done: ${o}, Kept: ${k}, Errors: ${f}.`
        },
        de: {
            title: 'Spar-Abo Kündiger v2.0',
            badge: (n) => (n === 1 ? '1 Abo' : `${n} Abos`),
            badgeDone: (n) => `${n} erledigt`,
            sideTip: 'Fenster nach links / rechts verschieben',
            toggleTip: 'Fenster ein- oder ausklappen',
            langTip: 'Sprache wechseln (DE / EN)',
            ready: 'Bereit. Klicke unten auf den roten Button zum Starten.',
            readyMore: 'Unten gibt es weitere Abos – klicke erst auf „Alle laden“, damit keins übersehen wird.',
            readyDry: 'Probelauf aktiv: Dialoge werden nur getestet, nichts wird gekündigt.',
            tabMsg: 'Keine aktiven Spar-Abos sichtbar. Oft ist oben noch der Tab <strong>„Lieferungen“</strong> offen.',
            tabBtn: 'Zum Tab „Abonnements“ wechseln',
            tabGo: 'Wechsle zum Tab „Abonnements“…',
            keepLbl: 'Diese Abos behalten (optional):',
            keepPh: 'z. B. Kaffee, Windeln (mit Komma trennen)',
            keepEmpty: 'Leer lassen, um alle gefundenen Abos zu kündigen.',
            keepHit: (k, e) => `🛡️ ${k} ${k === 1 ? 'Abo wird' : 'Abos werden'} behalten · ${e} zum Kündigen`,
            keepMiss: (r) => `Kein sichtbarer Titel passt zu „${r}“ (wird zusätzlich im Dialog geprüft).`,
            loadBtn: 'Alle laden',
            loadTip: 'Scrollt nach unten, damit bei langen Listen alle Abos geladen werden',
            cancelAll: 'Alle kündigen',
            cancel1: '1 Abo kündigen',
            cancelAllN: (n) => `Alle ${n} kündigen`,
            cancelLimN: (n) => `${n} ${n === 1 ? 'Abo' : 'Abos'} kündigen`,
            dryBtn: 'Probelauf starten',
            dryNBtn: (n) => `Probelauf (${n})`,
            stopBtn: 'Stopp',
            optsSum: '⚙ Weitere Optionen (Probelauf, Limit, Grund)',
            dryChk: 'Probelauf (nur testen, NICHT wirklich kündigen)',
            reasonLbl: 'Stornierungsgrund:',
            limLbl: 'Max. Anzahl:',
            limTip: '0 = alle Abos',
            limPh: '0 = alle',
            limHint: 'Tipp: Trag <strong>1</strong> ein, um erst ein einzelnes Abo zu testen (0 = alle).',
            logSum: 'Details / Protokoll anzeigen',
            logInit: 'Bereit. Bei vielen Abos vorher kurz „Alle laden“ klicken.',
            local: '100 % lokal im Browser',
            copyBtn: 'Protokoll kopieren',
            copied: 'Kopiert!',
            copyFail: 'Fehlgeschlagen',
            copyNo: 'Nicht unterstützt',
            rNone: 'Keinen Grund (empfohlen & am schnellsten)',
            rNoMore: 'Ich habe bereits mehr als ich brauche',
            rStopped: 'Ich brauche dieses Produkt nicht mehr',
            rVariant: 'Andere/r Geschmack / Marke / Duft',
            rSooner: 'Ich benötige es früher',
            rOutOfStock: 'Regelmäßig ausverkauft',
            rExpensive: 'Dieses Produkt ist zu teuer',
            rAccident: 'Versehentlich erstellt / widerrufen',
            rOther: 'Andere',
            itemDef: 'Spar-Abo',
            prog: (d, tot, p) => `${d} von ${tot} (${p} %)`,
            eta: (d) => `Noch ca. ${d}`,
            sec: (s) => `${s} Sek.`,
            minSec: (m, s) => (s > 0 ? `${m} Min. ${s} Sek.` : `${m} Min.`),
            lStart: 'Lade alle Spar-Abos auf dieser Seite…',
            lSearch: (n) => `Suche weitere Abos… (${n} gefunden)`,
            lAlready: (n) => `Alle ${n} sichtbaren Abos sind bereits vollständig geladen.`,
            lProg: (n) => `Lade Abos… (${n} bisher erkannt)`,
            lStopSt: (n) => `Nachladen gestoppt (${n} Abos sichtbar).`,
            lStopLog: (n) => `⏹️ Laden abgebrochen (${n} Abos sichtbar).`,
            lDoneSt: (n) => `Fertig geladen: ${n} ${n === 1 ? 'Spar-Abo' : 'Spar-Abos'} bereit.`,
            lDoneLog: (n) => `✅ Fertig geladen: ${n} aktive Spar-Abos sichtbar.`,
            stopSt: 'Stoppe sofort…',
            stopLog: '⏹️ Abbruch angefordert…',
            noSubSt: 'Keine Spar-Abos gefunden. Bitte in den Tab „Abonnements“ wechseln.',
            noSubLog: '⚠️ Keine aktiven „Abo verwalten“-Buttons gefunden.',
            allKeptSt: 'Alle gefundenen Abos sind durch deinen Behalten-Filter geschützt.',
            allKeptLog: '🛡️ Alle gefundenen Abos passen zum Behalten-Filter.',
            tLim: (x, e) => `maximal ${x} von ${e} Spar-Abos`,
            tOne: '1 Spar-Abo',
            tAll: (e) => `ALLE ${e} Spar-Abos`,
            cKeep: (r, k) => `\nGeschützt (werden behalten): „${r}“ (${k} direkt erkannt)`,
            cBox: (tgt, host, kLine) =>
                `Möchtest du jetzt ${tgt} auf ${host} endgültig kündigen?${kLine}\n\nDu kannst den Vorgang jederzeit über „Stopp“ anhalten.`,
            sDry: 'Starte Probelauf…',
            sLive: 'Starte Kündigung…',
            lDry: (x) => `▶️ Starte PROBELAUF (${x})…`,
            lLive: (x) => `▶️ Starte KÜNDIGUNG (${x})…`,
            limDone: (l) => `✅ Limit von ${l} erreicht – stoppe planmäßig.`,
            kCard: (w, t) => `🛡️ Behalten („${w}“): ${t}`,
            kMod: (w, t) => `🛡️ Behalten (Dialog-Filter „${w}“): ${t}`,
            kFin: (w, t) => `🛡️ Behalten (Sicherheits-Filter „${w}“): ${t}`,
            skipDup: '⏭️ Bereits bearbeitet/geschützt, überspringe.',
            st1: (t) => `Schritt 1/3: Öffne „${t}“…`,
            l1: (n, t) => `(${n}) Öffne: ${t}`,
            st2: 'Schritt 2/3: Wähle „Spar-Abo stornieren“…',
            st3: 'Schritt 3/3: Bestätige Kündigung bei Amazon…',
            okDry: (t) => `✅ [PROBELAUF] Bereit zur Kündigung: ${t}`,
            okLive: (t) => `✅ Gekündigt: ${t}`,
            pause: 'Kurze Pause vor dem nächsten Abo…',
            errItem: (t, m) => `⚠️ Fehler bei „${t}“: ${m}`,
            timeout: (d) => `Zeitüberschreitung beim Warten auf: ${d}`,
            dDlg: 'Abo-Dialog',
            dClose: 'Schließen des Dialogs',
            dSub: 'Schließen des Untermenüs',
            dCancel: '„Spar-Abo stornieren“',
            dConfirm: '„Kündigung bestätigen“',
            dServer: 'Bestätigung von Amazon',
            eProc: 'Amazon meldet einen Verarbeitungsfehler im Dialog.',
            eBody: 'Amazon meldet einen Fehler',
            eHttp: (s) => `Serverfehler (HTTP ${s})`,
            eRej: (r) => `Kündigung abgelehnt (${r})`,
            eUi: 'Amazon hat die Kündigung im Dialog abgelehnt.',
            eConsec: (n) => `Automatischer Not-Aus nach ${n} Fehlern in Folge.`,
            fStop: (o, k, f) => `Gestoppt. Erledigt: ${o}, Behalten: ${k}, Fehler: ${f}.`,
            fWarn: (o, k, f) => `Fertig mit Hinweisen: ${o} erledigt, ${k} behalten, ${f} Fehler.`,
            fDry: (o, k) => `Probelauf fertig! ${o} getestet, ${k} behalten.`,
            fLive: (o, k) => `Fertig! ${o} ${o === 1 ? 'Abo' : 'Abos'} gekündigt${k > 0 ? `, ${k} behalten` : ''}.`,
            uStopSt: (o) => `Vom Benutzer gestoppt (${o} erledigt).`,
            uStopLog: '⏹️ Vorgang vom Benutzer gestoppt.',
            aStopSt: 'Sicherheitsstopp: Amazon fragt nach Login, 2FA oder Captcha. Bitte lösen & neu starten.',
            aStopLog: '🛑 GESTOPPT: Login, 2FA oder Captcha erkannt.',
            abSt: (m) => `Abgebrochen: ${m}`,
            abLog: (m) => `🛑 Abbruch: ${m}`,
            endLog: (o, k, f) => `🏁 Ende – Erledigt: ${o}, Behalten: ${k}, Fehler: ${f}.`
        }
    };

    function detectInitialLang() {
        try {
            const saved = window.localStorage.getItem(CONFIG.storageKeyLang);
            if (saved === 'de' || saved === 'en') return saved;
        } catch (_) {}
        const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
        if (browserLang.startsWith('de')) return 'de';
        return 'en';
    }

    let currentLang = detectInitialLang();
    const t = (key, ...args) => {
        const dict = I18N[currentLang] || I18N.en;
        const entry = dict[key] !== undefined ? dict[key] : I18N.en[key];
        return typeof entry === 'function' ? entry(...args) : entry;
    };

    let isRunning = false;
    let shouldStop = false;
    let processedCards = new WeakSet();
    const processedSubIds = new Set();
    const protectedSubIds = new Set();

    // Passive network watcher for cancelSubscriptionAction
    let cancelRequestSeq = 0;
    let lastCancelResponse = null;
    const cancelResponsesBySubId = new Map();

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    async function sleepInterruptible(ms, throwOnStop = true) {
        const end = Date.now() + ms;
        while (Date.now() < end) {
            if (shouldStop) {
                if (throwOnStop) throw new Error('ABGEBROCHEN');
                return;
            }
            await sleep(Math.min(120, Math.max(10, end - Date.now())));
        }
    }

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

    function analyzeCancelBody(bodyText) {
        if (!bodyText || typeof bodyText !== 'string') return { hasError: false, authRedirect: false };
        const authRedirect = /\/ap\/(?:signin|cvf|mfa)|validateCaptcha|captchacharacters|ap_password/i.test(bodyText);
        const hasError =
            /"success"\s*:\s*false\b/i.test(bodyText) ||
            /"(?:isError|hasError|error)"\s*:\s*true\b/i.test(bodyText) ||
            /"status"\s*:\s*"(?:ERROR|FAILURE|FAILED)"/i.test(bodyText) ||
            /class="[^"]*\b(errorProcessing|processingError)\b[^"]*"[^>]*style="[^"]*display\s*:\s*block/i.test(bodyText);
        return { hasError, authRedirect };
    }

    function installNetworkWatcher() {
        if (window.__snsCancelWatcherInstalled) return;
        window.__snsCancelWatcherInstalled = true;

        const recordCancelResponse = (reqUrl, finalUrl, status, bodyText, fallbackSubId = null) => {
            try {
                if (typeof reqUrl === 'string' && reqUrl.includes('cancelSubscriptionAction')) {
                    const urlStr = typeof finalUrl === 'string' ? finalUrl : '';
                    const urlAuthRedirect = /\/ap\/(?:signin|cvf|mfa)|validateCaptcha/i.test(urlStr);
                    const bodyCheck = analyzeCancelBody(bodyText);
                    const subId = extractSubIdFromUrl(reqUrl) || extractSubIdFromUrl(urlStr) || fallbackSubId;

                    cancelRequestSeq++;
                    const entry = {
                        seq: cancelRequestSeq,
                        subId,
                        status: Number(status) || 0,
                        ok: status >= 200 && status < 300 && !urlAuthRedirect && !bodyCheck.authRedirect && !bodyCheck.hasError,
                        authRedirect: urlAuthRedirect || bodyCheck.authRedirect,
                        bodyError: bodyCheck.hasError,
                        time: Date.now()
                    };

                    lastCancelResponse = entry;
                    if (subId) cancelResponsesBySubId.set(subId, entry);
                }
            } catch (_) {}
        };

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
                            if (!this.responseType || this.responseType === 'text') {
                                text = this.responseText || '';
                            }
                        } catch (_) {}
                        recordCancelResponse(this.__snsReqUrl, this.responseURL || this.__snsReqUrl, this.status, text, bodySubId);
                    });
                }
            } catch (_) {}
            return origSend.apply(this, arguments);
        };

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

    function isExcludedArea(el) {
        return !!(el && el.closest(EXCLUDED_AREAS_SELECTOR));
    }

    function isVisible(el) {
        if (!el || !el.isConnected) return false;
        if (el.closest('.aok-hidden, .slideOut, [inert], .a-offscreen')) return false;

        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;

        const ownStyle = window.getComputedStyle(el);
        if (ownStyle.display === 'none' || ownStyle.visibility === 'hidden' || parseFloat(ownStyle.opacity) === 0) {
            return false;
        }

        let current = el.parentElement;
        while (current && current.nodeType === 1 && current !== document.documentElement) {
            const style = window.getComputedStyle(current);
            if (style.display === 'none' || parseFloat(style.opacity) === 0) return false;
            current = current.parentElement;
        }
        return true;
    }

    function isAuthOrCaptchaVisible() {
        if (/\/ap\/(?:signin|cvf|mfa)|\/errors\/validateCaptcha/i.test(window.location.pathname)) return true;
        const blocker = document.querySelector(
            '#ap_password, form[action*="/ap/signin"], form[action*="/ap/cvf"], form[action*="validateCaptcha"], #captchacharacters, #auth-mfa-otpcode'
        );
        return !!(blocker && isVisible(blocker));
    }

    function triggerClick(el, coordEl = el) {
        if (!el || !el.isConnected) return;
        const boxEl = coordEl && coordEl.isConnected ? coordEl : el;
        const rect = boxEl.getBoundingClientRect();
        const clientX = rect.left + rect.width / 2;
        const clientY = rect.top + rect.height / 2;
        const opts = { bubbles: true, cancelable: true, view: window, clientX, clientY };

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

    async function waitFor(fn, timeoutMs = CONFIG.waitTimeoutMs, description = 'element') {
        const start = Date.now();
        while (Date.now() - start < timeoutMs) {
            if (shouldStop) throw new Error('ABGEBROCHEN');
            if (isAuthOrCaptchaVisible()) throw new Error('AUTH_ODER_CAPTCHA');
            const result = fn();
            if (result) return result;
            await sleep(CONFIG.pollIntervalMs);
        }
        throw new Error(t('timeout', description));
    }

    // Returns the currently visible (topmost) subscription edit modal
    function getActiveEditModal() {
        const modals = Array.from(document.querySelectorAll('.editSubscriptionContent'));
        for (let i = modals.length - 1; i >= 0; i--) {
            if (isVisible(modals[i])) return modals[i];
        }
        // Fallback if a marketplace renders #cancelForm outside .editSubscriptionContent
        const forms = Array.from(document.querySelectorAll('#cancelForm, form[action*="cancelSubscriptionAction"]'));
        for (let i = forms.length - 1; i >= 0; i--) {
            if (isVisible(forms[i])) {
                return forms[i].closest('.a-popover-modal, [role="dialog"], .a-popover') || forms[i].parentElement;
            }
        }
        return null;
    }

    function isEditModalOpen() {
        return !!getActiveEditModal();
    }

    function isPopoverLoading(activeModal = getActiveEditModal()) {
        if (!activeModal) return false;
        const subContainer = activeModal.querySelector('.subActionContainer');
        if (subContainer && subContainer.classList.contains('loading')) return true;

        const root = activeModal.closest('.a-popover-modal, [role="dialog"], .a-popover') || activeModal;
        const spinners = root.querySelectorAll('.a-popover-loading, .subActionContainer.loading, .a-spinner');
        for (const sp of spinners) {
            if (isVisible(sp)) return true;
        }
        return false;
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
            for (const err of modalErrors) {
                if (isVisible(err)) return true;
            }
        }
        const staticErrors = document.querySelectorAll('#staticPopover.errorProcessing .errorContent, #staticPopover .a-alert-error');
        for (const err of staticErrors) {
            if (isVisible(err)) return true;
        }
        return false;
    }

    function findSingleCardContainer(btn) {
        const semanticCard = btn.closest(
            'li, [class*="subscriptionCard"], [class*="SubscriptionCard"], [class*="cardContainer"], .a-box-group, .a-box'
        );
        if (
            semanticCard &&
            !semanticCard.matches(CARD_STOP_BOUNDARY_SELECTOR) &&
            !isExcludedArea(semanticCard) &&
            semanticCard.querySelectorAll('[data-edit-link="true"]').length === 1
        ) {
            return semanticCard;
        }

        let current = btn.parentElement;
        let best = btn;
        let depth = 0;
        while (current && current !== document.body && depth < 6) {
            if (current.matches(CARD_STOP_BOUNDARY_SELECTOR) || isExcludedArea(current)) break;
            if (current.querySelectorAll('[data-edit-link="true"]').length === 1) {
                best = current;
                current = current.parentElement;
                depth++;
            } else {
                break;
            }
        }
        return best;
    }

    function highlightCard(card, state) {
        if (!card || !card.isConnected) return;
        card.classList.remove('sns-ac-card-active', 'sns-ac-card-done', 'sns-ac-card-kept', 'sns-ac-card-err');
        if (state) card.classList.add(`sns-ac-card-${state}`);
    }

    function extractFormSubId(form) {
        if (!form) return null;
        return extractSubIdFromUrl(form.getAttribute('action') || form.action || '');
    }

    function extractModalSubId(editEl) {
        if (!editEl) return null;

        const formId = extractFormSubId(editEl.querySelector('#cancelForm, form[action*="cancelSubscriptionAction"]'));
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

    function extractTextByPriority(container, selectors) {
        if (!container) return '';
        for (const selector of selectors) {
            const elements = container.querySelectorAll(selector);
            for (const el of elements) {
                const raw = el.tagName === 'IMG'
                    ? (el.getAttribute('alt') || '')
                    : (el.textContent || el.getAttribute('title') || el.getAttribute('aria-label') || '');
                const cleaned = raw.trim().replace(/\s+/g, ' ');
                if (cleaned) return cleaned;
            }
        }
        return '';
    }

    function extractFullCardTitle(manageBtn) {
        const card = findSingleCardContainer(manageBtn);
        if (!card || card === manageBtn) return '';
        return extractTextByPriority(card, [
            'a[href*="/dp/"]',
            'a[href*="/gp/product/"]',
            'h2',
            'h3',
            '[class*="title"]',
            'img[alt]:not([alt=""])'
        ]);
    }

    function extractModalTitle(editEl) {
        if (!editEl) return '';
        return extractTextByPriority(editEl, [
            'a[href*="/dp/"] h2',
            'a[href*="/gp/product/"] h2',
            'a[href*="/dp/"]',
            'h2',
            '[class*="productTitle"]',
            'img[alt]:not([alt=""])'
        ]);
    }

    function formatTitleForLog(fullTitle) {
        if (!fullTitle) return t('itemDef');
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

    // Worldwide check for active subscription manage buttons (excludes address/payment/skip/reactivate)
    function isSubscriptionManageButton(el) {
        const meta = [
            el.getAttribute('href'),
            el.getAttribute('id'),
            el.getAttribute('aria-label'),
            el.getAttribute('data-csa-c-content-id')
        ].filter(Boolean).join(' ').toLowerCase();

        if (meta && /address|payment|\/cpe\/|delivery-?day|reactivate|skip/i.test(meta)) return false;
        if (el.closest('[class*="address" i], [class*="payment" i], [class*="delivery-day" i]')) return false;

        const text = (el.textContent || '').trim();
        if (/Reaktivieren|Reactivate|R[eé]activer|Reactivar|Riattiva|Reativar|Opnieuw activeren|Reaktywuj|[ÅA]teraktivera|Yeniden etkinle[sş]tir|再開|إعادة تفعيل|Überspringen|Skip|Ignorer|Omitir|Salta|Pular|Overslaan|Pomi[nń]|Hoppa [öo]ver|Atla|スキップ|تخطي/i.test(text)) {
            return false;
        }

        const cls = typeof el.className === 'string' ? el.className : '';
        if (/editButton|subscriptions-card/i.test(cls)) return true;

        if (el.closest('[data-cel-widget*="subscriptions"], .hub-subscriptions-amabot-slot, [class*="subscriptions-card"]')) {
            return true;
        }

        return /Abo verwalten|Verwalten|Manage|Edit|Beheer|Zarz[aą]dzaj|G[eé]rer|Modifier|Gestionar|Editar|Gestisci|Modifica|Gerenciar|Hantera|Redigera|Y[öo]net|D[üu]zenle|管理|編集|إدارة|تعديل/i.test(text);
    }

    // Finds the "Subscriptions" tab link across all Amazon languages
    function findSubscriptionsTabLink() {
        const directHref = Array.from(
            document.querySelectorAll('a[href*="subscriptionList"], a[href*="tab=subscriptions"], a[href*="auto-deliveries/subscriptionList"]')
        ).find((el) => !isExcludedArea(el) && isVisible(el));
        if (directHref) return directHref;

        const tabRegex = /^(Abonnements|Subscriptions|Suscripciones|Iscrizioni|Assinaturas|Abonnementen|Subskrypcje|Prenumerationer|Abonelikler|定期おトク便の商品|定期おトク便|الاشتراكات)(\s*\(\d+\))?$/i;
        for (const sel of ['[role="tab"]', 'a[role="tab"]', '.a-tab-heading a', 'main a', '#a-page a']) {
            for (const el of document.querySelectorAll(sel)) {
                if (isExcludedArea(el) || !isVisible(el)) continue;
                if (tabRegex.test((el.textContent || '').trim())) return el;
            }
        }
        return null;
    }

    function getManageButtons(onlyUnprocessed = false) {
        const candidates = Array.from(document.querySelectorAll('[data-edit-link="true"]'));
        return candidates.filter((el) => {
            if (el.parentElement && el.parentElement.closest('[data-edit-link="true"]')) return false;
            if (isExcludedArea(el) || !isVisible(el)) return false;
            if (!isSubscriptionManageButton(el)) return false;
            if (onlyUnprocessed) {
                if (el.dataset.snsAutoCancelProcessed === '1') return false;
                const card = findSingleCardContainer(el);
                if (card && card !== el && processedCards.has(card)) return false;
            }
            return true;
        });
    }

    function findCancelOption(activeModal = getActiveEditModal()) {
        if (!activeModal || isPopoverLoading(activeModal) || isSlideOverOpen(activeModal)) return null;

        const structuralSelectors = [
            'a.t-action-type-CANCEL_SUBSCRIPTION',
            'a.actionLink[href*="cancelSubscription" i]',
            '[data-show-slide-over*="cancelSubscription" i] a.actionLink',
            '[data-show-slide-over*="CANCEL_SUBSCRIPTION" i] a.actionLink',
            '[data-a-modal*="cancelSubscription" i] a',
            '[data-edit-sub-replace-modal-content*="cancelSubscription" i] a',
            'a[href*="cancelSubscription" i]'
        ];
        for (const sel of structuralSelectors) {
            const link = activeModal.querySelector(sel);
            if (link && isVisible(link)) return link;
        }

        const cancelTextRegex = /Spar-Abo stornieren|Abo k[üu]ndigen|Cancel subscription|Annuler l['’]abonnement|Cancelar suscripci[oó]n|Annulla iscrizione|Cancella iscrizione|Abonnement (annuleren|opzeggen)|Anuluj subskrypcj[eę]|Cancelar assinatura|Avbryt prenumeration|Avsluta prenumeration|Aboneli[gğ]i iptal et|登録をキャンセル|定期おトク便をキャンセル|إلغاء الاشتراك/i;
        for (const node of activeModal.querySelectorAll('.actionTitle, a.actionLink')) {
            if (cancelTextRegex.test(node.textContent || '') && isVisible(node)) {
                return node.closest('a.actionLink') || node;
            }
        }
        return null;
    }

    function findConfirmCancelElements(expectedSubId = null, activeModal = getActiveEditModal()) {
        if (!activeModal) return null;

        const form = activeModal.querySelector('#cancelForm, form[action*="cancelSubscriptionAction"]');
        if (!form || !isVisible(form)) return null;

        const container = form.closest('.subActionContainer');
        if (container && (container.classList.contains('loading') || container.classList.contains('slideOut'))) {
            return null;
        }

        const subscriptionId = extractFormSubId(form);
        if (expectedSubId && subscriptionId && subscriptionId !== expectedSubId) return null;

        const confirmInput =
            form.querySelector('input[data-csa-c-content-id="confirm-cancel"]') ||
            form.querySelector('button[data-csa-c-content-id="confirm-cancel"]') ||
            form.querySelector('a[data-csa-c-content-id="confirm-cancel"]') ||
            form.querySelector('#confirmCancelLink input[type="submit"]') ||
            form.querySelector('#confirmCancelLink button') ||
            form.querySelector('#confirmCancelLink a') ||
            form.querySelector('input[type="submit"]') ||
            form.querySelector('button[type="submit"]');

        if (!confirmInput || confirmInput.disabled) return null;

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
            await waitFor(() => !isEditModalOpen(), 5500, t('dClose'));
        } catch (err) {
            if (err.message === 'ABGEBROCHEN' || err.message === 'AUTH_ODER_CAPTCHA') throw err;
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

        const moreRegex = /Mehr anzeigen|Show more|Load more|Weitere|Afficher plus|Voir plus|Mostrar m[aá]s|Mostra altro|Meer weergeven|Poka[zż] wi[eę]cej|Visa fler|Daha fazla|もっと見る|عرض المزيد/i;
        return Array.from(
            document.querySelectorAll('.hub-subscriptions-amabot-slot button, .hub-subscriptions-amabot-slot a, [data-cel-widget*="subscriptions"] button')
        ).find((el) => !isExcludedArea(el) && isVisible(el) && moreRegex.test(el.textContent || ''));
    }

    async function loadAllCardsByScrolling(logFn, setStatusFn) {
        const isScrollable = document.documentElement.scrollHeight > window.innerHeight + 80;
        if (!isScrollable && !findShowMoreButton()) {
            logFn(t('lAlready', getManageButtons(false).length));
            return;
        }

        let previousCount = -1;
        let previousHeight = -1;
        let stableRounds = 0;

        while (stableRounds < 3 && !shouldStop) {
            const currentCount = getManageButtons(false).length;
            const currentHeight = document.documentElement.scrollHeight;

            if (currentCount === previousCount && currentHeight === previousHeight) {
                stableRounds++;
            } else {
                stableRounds = 0;
                previousCount = currentCount;
                previousHeight = currentHeight;
                setStatusFn(t('lSearch', currentCount), 'info');
                logFn(t('lProg', currentCount));
            }

            const showMoreBtn = findShowMoreButton();
            if (showMoreBtn) triggerClick(showMoreBtn);

            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' });
            await sleepInterruptible(CONFIG.loadScrollStepMs, false);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleepInterruptible(CONFIG.loadScrollEndMs, false);
    }

    function beforeUnloadGuard(e) {
        if (!isRunning) return;
        e.preventDefault();
        e.returnValue = '';
    }

    function readStorageBool(key, fallback) {
        try {
            const val = window.localStorage.getItem(key);
            if (val === '0') return false;
            if (val === '1') return true;
        } catch (_) {}
        return fallback;
    }

    function saveStorageValue(key, val) {
        try {
            window.localStorage.setItem(key, val);
        } catch (_) {}
    }

    function formatDuration(ms) {
        const totalSec = Math.max(1, Math.round(ms / 1000));
        if (totalSec < 60) return t('sec', totalSec);
        return t('minSec', Math.floor(totalSec / 60), totalSec % 60);
    }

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
                background: #fff !important; border: 2px solid #232f3e !important; border-radius: 10px !important;
                box-shadow: 0 10px 28px rgba(0,0,0,0.28) !important; color: #111 !important;
                overflow: hidden !important; font-size: 13px !important; line-height: 1.35 !important;
                text-align: left !important; direction: ltr !important;
            }
            #sns-auto-cancel-panel .sns-header {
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
            #sns-auto-cancel-panel .sns-body { padding: 12px !important; display: flex !important; flex-direction: column !important; gap: 10px !important; }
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

        let dockedRight = readStorageBool(CONFIG.storageKeySide, true);
        let isCollapsed = readStorageBool(CONFIG.storageKeyCollapsed, false);

        const panel = document.createElement('div');
        panel.id = 'sns-auto-cancel-panel';
        panel.setAttribute('dir', 'ltr');
        panel.style.right = dockedRight ? '20px' : 'auto';
        panel.style.left = dockedRight ? 'auto' : '20px';

        panel.innerHTML = `
            <div class="sns-header">
                <span id="sns-ac-title" class="sns-title"></span>
                <div style="display:flex; align-items:center; gap:4px;">
                    <span id="sns-ac-count" class="sns-badge">0</span>
                    <button id="sns-ac-lang" class="sns-icon-btn"></button>
                    <button id="sns-ac-side" class="sns-icon-btn">⇄</button>
                    <button id="sns-ac-toggle" class="sns-icon-btn">${isCollapsed ? '+' : '–'}</button>
                </div>
            </div>
            <div id="sns-ac-body" class="sns-body" style="display:${isCollapsed ? 'none' : 'flex'} !important;">
                <div id="sns-ac-status" class="sns-status"></div>

                <div id="sns-ac-tab-helper" class="sns-tab-helper">
                    <span id="sns-ac-tab-text"></span>
                    <button id="sns-ac-goto-tab" class="sns-btn sns-btn-tab"></button>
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
                    <button id="sns-ac-loadall" class="sns-btn sns-btn-secondary"></button>
                    <button id="sns-ac-start" class="sns-btn sns-btn-primary"></button>
                    <button id="sns-ac-stop" class="sns-btn sns-btn-stop" disabled></button>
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
                    <button id="sns-ac-copylog" class="sns-link-btn"></button>
                </div>
            </div>
        `;

        document.body.appendChild(panel);

        const titleSpan = panel.querySelector('#sns-ac-title');
        const bodyBox = panel.querySelector('#sns-ac-body');
        const langBtn = panel.querySelector('#sns-ac-lang');
        const toggleBtn = panel.querySelector('#sns-ac-toggle');
        const sideBtn = panel.querySelector('#sns-ac-side');
        const statusBox = panel.querySelector('#sns-ac-status');
        const tabHelperBox = panel.querySelector('#sns-ac-tab-helper');
        const tabHelperText = panel.querySelector('#sns-ac-tab-text');
        const gotoTabBtn = panel.querySelector('#sns-ac-goto-tab');
        const progressWrap = panel.querySelector('#sns-ac-progress-wrap');
        const progressBar = panel.querySelector('#sns-ac-progress-bar');
        const progressText = panel.querySelector('#sns-ac-progress-text');
        const etaText = panel.querySelector('#sns-ac-eta');
        const logDetails = panel.querySelector('#sns-ac-log-details');
        const logSummary = panel.querySelector('#sns-ac-log-summary');
        const logBox = panel.querySelector('#sns-ac-log');
        const copyLogBtn = panel.querySelector('#sns-ac-copylog');
        const footerLocal = panel.querySelector('#sns-ac-footer-local');
        const countBadge = panel.querySelector('#sns-ac-count');
        const moreSummary = panel.querySelector('#sns-ac-more-summary');
        const dryRunCheckbox = panel.querySelector('#sns-ac-dryrun');
        const dryRunLabel = panel.querySelector('#sns-ac-dryrun-label');
        const reasonLabel = panel.querySelector('#sns-ac-reason-label');
        const reasonSelectUI = panel.querySelector('#sns-ac-reason');
        const limitLabel = panel.querySelector('#sns-ac-limit-label');
        const limitInput = panel.querySelector('#sns-ac-limit');
        const limitHint = panel.querySelector('#sns-ac-limit-hint');
        const skipLabel = panel.querySelector('#sns-ac-skip-label');
        const skipInput = panel.querySelector('#sns-ac-skip');
        const filterPreview = panel.querySelector('#sns-ac-filter-preview');
        const loadAllBtn = panel.querySelector('#sns-ac-loadall');
        const startBtn = panel.querySelector('#sns-ac-start');
        const stopBtn = panel.querySelector('#sns-ac-stop');

        let hasLogEntries = false;
        let hasCustomStatus = false;

        const log = (msg) => {
            hasLogEntries = true;
            const time = new Date().toLocaleTimeString(currentLang === 'de' ? 'de-DE' : undefined);
            logBox.textContent += `\n[${time}] ${msg}`;
            logBox.scrollTop = logBox.scrollHeight;
            console.log(`[Amazon-SnS-Canceller] ${msg}`);
        };

        const setStatus = (text, tone = '', isCustom = true) => {
            hasCustomStatus = isCustom;
            statusBox.textContent = text;
            statusBox.className = tone ? `sns-status ${tone}` : 'sns-status';
        };

        const populateReasons = () => {
            const previousVal = reasonSelectUI.value || CONFIG.defaultReason;
            reasonSelectUI.innerHTML = CANCEL_REASON_KEYS.map(
                (r) => `<option value="${r.value}" ${r.value === previousVal ? 'selected' : ''}>${t(r.key)}</option>`
            ).join('');
        };

        const updateProgress = (visible, done = 0, total = 0, etaStr = '') => {
            progressWrap.classList.toggle('visible', visible);
            if (!visible) return;
            const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
            progressBar.style.width = `${pct}%`;
            progressText.textContent = t('prog', done, total, pct);
            etaText.textContent = etaStr;
        };

        const getPlanStats = () => {
            const buttons = getManageButtons(false);
            const keywords = parseSkipKeywords(skipInput.value);
            let keptByCard = 0;
            if (keywords.length > 0) {
                for (const btn of buttons) {
                    if (findMatchingSkipKeyword(extractFullCardTitle(btn), keywords)) keptByCard++;
                }
            }
            const eligible = Math.max(0, buttons.length - keptByCard);
            const limit = Math.max(0, parseInt(limitInput.value, 10) || 0);
            const targetCount = limit > 0 ? Math.min(limit, eligible) : eligible;
            return { total: buttons.length, keptByCard, eligible, limit, targetCount, keywords };
        };

        const refreshUiSummary = () => {
            if (isRunning) return;
            const { total, keptByCard, eligible, limit, targetCount, keywords } = getPlanStats();
            const dryRun = dryRunCheckbox.checked;

            countBadge.textContent = t('badge', total);
            tabHelperBox.classList.toggle('visible', total === 0);

            if (!hasCustomStatus) {
                if (dryRun) {
                    setStatus(t('readyDry'), 'info', false);
                } else if (total > 0 && findShowMoreButton()) {
                    setStatus(t('readyMore'), 'warn', false);
                } else {
                    setStatus(t('ready'), '', false);
                }
            }

            if (keywords.length > 0) {
                filterPreview.className = 'sns-hint protected';
                filterPreview.textContent = keptByCard > 0
                    ? t('keepHit', keptByCard, eligible)
                    : t('keepMiss', skipInput.value.trim());
            } else {
                filterPreview.className = 'sns-hint';
                filterPreview.textContent = t('keepEmpty');
            }

            startBtn.classList.toggle('dryrun', dryRun);
            if (dryRun) {
                startBtn.textContent = targetCount > 0 ? t('dryNBtn', targetCount) : t('dryBtn');
            } else if (total === 0) {
                startBtn.textContent = t('cancelAll');
            } else if (limit > 0) {
                startBtn.textContent = t('cancelLimN', targetCount);
            } else {
                startBtn.textContent = targetCount === 1 ? t('cancel1') : t('cancelAllN', targetCount);
            }
        };

        const applyStaticTranslations = () => {
            titleSpan.textContent = t('title');
            langBtn.textContent = currentLang.toUpperCase();
            langBtn.title = t('langTip');
            sideBtn.title = t('sideTip');
            toggleBtn.title = t('toggleTip');
            tabHelperText.innerHTML = t('tabMsg');
            gotoTabBtn.textContent = t('tabBtn');
            skipLabel.textContent = t('keepLbl');
            skipInput.placeholder = t('keepPh');
            loadAllBtn.textContent = t('loadBtn');
            loadAllBtn.title = t('loadTip');
            stopBtn.textContent = t('stopBtn');
            moreSummary.textContent = t('optsSum');
            dryRunLabel.textContent = t('dryChk');
            reasonLabel.textContent = t('reasonLbl');
            limitLabel.textContent = t('limLbl');
            limitLabel.title = t('limTip');
            limitInput.placeholder = t('limPh');
            limitHint.innerHTML = t('limHint');
            logSummary.textContent = t('logSum');
            footerLocal.textContent = t('local');
            copyLogBtn.textContent = t('copyBtn');
            populateReasons();

            if (!hasLogEntries) logBox.textContent = t('logInit');
            if (!isRunning) {
                hasCustomStatus = false;
                refreshUiSummary();
            }
        };

        const setRunningState = (running) => {
            isRunning = running;
            startBtn.disabled = running;
            loadAllBtn.disabled = running;
            dryRunCheckbox.disabled = running;
            reasonSelectUI.disabled = running;
            limitInput.disabled = running;
            skipInput.disabled = running;
            gotoTabBtn.disabled = running;
            langBtn.disabled = running;
            stopBtn.disabled = !running;

            if (running) {
                window.addEventListener('beforeunload', beforeUnloadGuard);
            } else {
                window.removeEventListener('beforeunload', beforeUnloadGuard);
            }
        };

        langBtn.addEventListener('click', () => {
            if (isRunning) return;
            currentLang = currentLang === 'de' ? 'en' : 'de';
            saveStorageValue(CONFIG.storageKeyLang, currentLang);
            applyStaticTranslations();
        });

        dryRunCheckbox.addEventListener('change', () => {
            hasCustomStatus = false;
            refreshUiSummary();
        });
        limitInput.addEventListener('input', refreshUiSummary);
        limitInput.addEventListener('blur', () => {
            const val = parseInt(limitInput.value, 10);
            if (isNaN(val) || val < 0) limitInput.value = '0';
            refreshUiSummary();
        });
        skipInput.addEventListener('input', refreshUiSummary);

        gotoTabBtn.addEventListener('click', () => {
            const tabEl = findSubscriptionsTabLink();
            if (tabEl) {
                setStatus(t('tabGo'), 'info');
                triggerClick(tabEl);
                setTimeout(() => {
                    hasCustomStatus = false;
                    refreshUiSummary();
                }, 1000);
            } else {
                window.location.href = `${window.location.origin}/auto-deliveries/subscriptionList`;
            }
        });

        sideBtn.addEventListener('click', () => {
            dockedRight = !dockedRight;
            panel.style.right = dockedRight ? '20px' : 'auto';
            panel.style.left = dockedRight ? 'auto' : '20px';
            saveStorageValue(CONFIG.storageKeySide, dockedRight ? '1' : '0');
        });

        toggleBtn.addEventListener('click', () => {
            isCollapsed = !isCollapsed;
            bodyBox.style.setProperty('display', isCollapsed ? 'none' : 'flex', 'important');
            toggleBtn.textContent = isCollapsed ? '+' : '–';
            saveStorageValue(CONFIG.storageKeyCollapsed, isCollapsed ? '1' : '0');
        });

        copyLogBtn.addEventListener('click', () => {
            const showStatus = (text) => {
                copyLogBtn.textContent = text;
                setTimeout(() => (copyLogBtn.textContent = t('copyBtn')), 1500);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(logBox.textContent)
                    .then(() => showStatus(t('copied')))
                    .catch(() => showStatus(t('copyFail')));
            } else {
                showStatus(t('copyNo'));
            }
        });

        applyStaticTranslations();

        let countTimer = null;
        const scheduleRefresh = (delay = 350) => {
            if (isRunning || countTimer) return;
            countTimer = setTimeout(() => {
                countTimer = null;
                refreshUiSummary();
            }, delay);
        };

        const observer = new MutationObserver(() => scheduleRefresh(350));
        observer.observe(document.body, { childList: true, subtree: true });

        window.addEventListener('popstate', () => scheduleRefresh(250));
        window.addEventListener('hashchange', () => scheduleRefresh(250));
        document.addEventListener('click', (e) => {
            if (!isRunning && e.target && !panel.contains(e.target)) scheduleRefresh(500);
        }, true);

        loadAllBtn.addEventListener('click', async () => {
            if (isRunning) return;
            shouldStop = false;
            setRunningState(true);
            setStatus(t('lStart'), 'info');
            try {
                await loadAllCardsByScrolling(log, (msg, tone) => setStatus(msg, tone));
                const total = getManageButtons(false).length;
                if (shouldStop) {
                    setStatus(t('lStopSt', total), 'warn');
                    log(t('lStopLog', total));
                } else {
                    setStatus(t('lDoneSt', total), 'success');
                    log(t('lDoneLog', total));
                }
            } finally {
                setRunningState(false);
                refreshUiSummary();
            }
        });

        stopBtn.addEventListener('click', () => {
            if (!isRunning) return;
            shouldStop = true;
            setStatus(t('stopSt'), 'warn');
            log(t('stopLog'));
        });

        startBtn.addEventListener('click', async () => {
            if (isRunning) return;

            const dryRun = dryRunCheckbox.checked;
            const selectedReason = reasonSelectUI.value;
            const { total, keptByCard, eligible, limit, targetCount, keywords } = getPlanStats();

            if (total === 0) {
                setStatus(t('noSubSt'), 'warn');
                log(t('noSubLog'));
                return;
            }

            if (eligible === 0) {
                setStatus(t('allKeptSt'), 'info');
                log(t('allKeptLog'));
                return;
            }

            const targetText = limit > 0
                ? t('tLim', targetCount, eligible)
                : (eligible === 1 ? t('tOne') : t('tAll', eligible));

            if (!dryRun) {
                const keepLine = keywords.length ? t('cKeep', skipInput.value.trim(), keptByCard) : '';
                const host = window.location.hostname.replace(/^www\./, '');
                if (!window.confirm(t('cBox', targetText, host, keepLine))) return;
            }

            // Reset per-run state & previous card highlights
            processedCards = new WeakSet();
            processedSubIds.clear();
            protectedSubIds.clear();
            cancelResponsesBySubId.clear();
            lastCancelResponse = null;
            document.querySelectorAll('[data-sns-auto-cancel-processed]').forEach((el) => {
                delete el.dataset.snsAutoCancelProcessed;
            });
            document.querySelectorAll('.sns-ac-card-active, .sns-ac-card-done, .sns-ac-card-kept, .sns-ac-card-err')
                .forEach((el) => highlightCard(el, null));

            shouldStop = false;
            setRunningState(true);
            const runStartTime = Date.now();
            const estimatedTotal = targetCount > 0 ? targetCount : total;
            updateProgress(true, 0, estimatedTotal, '');
            setStatus(dryRun ? t('sDry') : t('sLive'), 'info');

            hasLogEntries = true;
            logBox.textContent = dryRun ? t('lDry', targetText) : t('lLive', targetText);

            let processed = 0;
            let succeeded = 0;
            let skipped = 0;
            let failed = 0;
            let consecutiveErrors = 0;
            let lastSeenModalSubId = null;
            let attemptedLiveOrDry = 0;

            const refreshProgressBar = (remainingCount) => {
                const done = succeeded + failed;
                const totalPlanned = limit > 0 ? limit : Math.max(done + remainingCount, estimatedTotal);
                let eta = '';
                if (attemptedLiveOrDry >= 1 && totalPlanned > done) {
                    const avgMs = (Date.now() - runStartTime) / attemptedLiveOrDry;
                    eta = t('eta', formatDuration(avgMs * (totalPlanned - done)));
                }
                countBadge.textContent = t('badgeDone', succeeded);
                updateProgress(true, done, totalPlanned, eta);
            };

            try {
                while (!shouldStop && processed < CONFIG.hardLoopCap) {
                    if (limit > 0 && succeeded >= limit) {
                        log(t('limDone', limit));
                        break;
                    }

                    const remaining = getManageButtons(true);
                    if (remaining.length === 0) break;

                    const btn = remaining[0];
                    btn.dataset.snsAutoCancelProcessed = '1';
                    const card = findSingleCardContainer(btn);
                    if (card && card !== btn) processedCards.add(card);
                    processed++;

                    const fullCardTitle = extractFullCardTitle(btn);
                    const displayTitle = formatTitleForLog(fullCardTitle);
                    refreshProgressBar(remaining.length);

                    // 1. Keep-filter on full card title
                    const matchedCardWord = findMatchingSkipKeyword(fullCardTitle, keywords);
                    if (matchedCardWord) {
                        highlightCard(card, 'kept');
                        skipped++;
                        log(t('kCard', matchedCardWord, displayTitle));
                        continue;
                    }

                    attemptedLiveOrDry++;
                    highlightCard(card, 'active');
                    setStatus(t('st1', displayTitle), 'info');
                    log(t('l1', processed, displayTitle));

                    try {
                        await closeModalIfOpen();

                        btn.scrollIntoView({ behavior: 'auto', block: 'center' });
                        await sleepInterruptible(CONFIG.scrollPauseMs);

                        triggerClick(btn.querySelector('.a-button-text') || btn, btn);

                        const openStartTime = Date.now();
                        const { editEl, modalSubId } = await waitFor(() => {
                            const currentEdit = getActiveEditModal();
                            if (!currentEdit || isPopoverLoading(currentEdit)) return null;

                            const currentSubId = extractModalSubId(currentEdit);
                            if (lastSeenModalSubId && currentSubId && currentSubId === lastSeenModalSubId) {
                                if (Date.now() - openStartTime < CONFIG.staleGraceMs) return null;
                            }
                            return { editEl: currentEdit, modalSubId: currentSubId };
                        }, CONFIG.waitTimeoutMs, t('dDlg'));

                        if (modalSubId) lastSeenModalSubId = modalSubId;

                        // 2. Keep-filter on full modal title
                        const fullModalTitle = extractModalTitle(editEl);
                        const matchedModalWord = findMatchingSkipKeyword(fullModalTitle, keywords);
                        if (matchedModalWord) {
                            if (modalSubId) protectedSubIds.add(modalSubId);
                            highlightCard(card, 'kept');
                            skipped++;
                            log(t('kMod', matchedModalWord, formatTitleForLog(fullModalTitle)));
                            await closeModalIfOpen();
                            continue;
                        }

                        if (modalSubId && (processedSubIds.has(modalSubId) || protectedSubIds.has(modalSubId))) {
                            highlightCard(card, null);
                            skipped++;
                            log(t('skipDup'));
                            await closeModalIfOpen();
                            continue;
                        }

                        // Leave unrelated slide-over if open
                        if (isSlideOverOpen(editEl) && !findConfirmCancelElements(modalSubId, editEl)) {
                            const backLink = editEl.querySelector('.subActionHeader a');
                            if (backLink && isVisible(backLink)) {
                                triggerClick(backLink);
                                await waitFor(() => !isSlideOverOpen(getActiveEditModal()), 4500, t('dSub')).catch((err) => {
                                    if (err.message === 'ABGEBROCHEN' || err.message === 'AUTH_ODER_CAPTCHA') throw err;
                                });
                            }
                        }

                        // Open cancellation form if not already visible
                        if (!findConfirmCancelElements(modalSubId, getActiveEditModal())) {
                            setStatus(t('st2'), 'info');
                            const cancelOption = await waitFor(
                                () => findCancelOption(getActiveEditModal()),
                                CONFIG.waitTimeoutMs,
                                t('dCancel')
                            );
                            await sleepInterruptible(CONFIG.stepDelayMs);
                            triggerClick(cancelOption);
                        }

                        let confirmData = await waitFor(
                            () => findConfirmCancelElements(modalSubId, getActiveEditModal()),
                            CONFIG.waitTimeoutMs,
                            t('dConfirm')
                        );

                        const activeSubId = confirmData.subscriptionId || modalSubId;
                        if (activeSubId) lastSeenModalSubId = activeSubId;

                        // 3. Final safety check against keep-filter & duplicates
                        const finalModalTitle = extractModalTitle(getActiveEditModal());
                        const finalMatchedWord = findMatchingSkipKeyword(finalModalTitle, keywords);
                        if (finalMatchedWord) {
                            if (activeSubId) protectedSubIds.add(activeSubId);
                            highlightCard(card, 'kept');
                            skipped++;
                            log(t('kFin', finalMatchedWord, formatTitleForLog(finalModalTitle)));
                            await closeModalIfOpen();
                            continue;
                        }

                        if (activeSubId && (processedSubIds.has(activeSubId) || protectedSubIds.has(activeSubId))) {
                            highlightCard(card, null);
                            skipped++;
                            log(t('skipDup'));
                            await closeModalIfOpen();
                            continue;
                        }
                        if (activeSubId) processedSubIds.add(activeSubId);

                        await sleepInterruptible(CONFIG.stepDelayMs);

                        // Optional cancellation reason
                        if (confirmData.reasonSelect && selectedReason) {
                            const opts = Array.from(confirmData.reasonSelect.options);
                            const targetOption =
                                opts.find((o) => o.value === selectedReason) ||
                                (selectedReason.endsWith('_other') ? opts.find((o) => /_other$/i.test(o.value)) : null);
                            if (targetOption) {
                                confirmData.reasonSelect.value = targetOption.value;
                                confirmData.reasonSelect.dispatchEvent(new Event('input', { bubbles: true }));
                                confirmData.reasonSelect.dispatchEvent(new Event('change', { bubbles: true }));
                                const promptSpan = confirmData.reasonSelect.parentElement && confirmData.reasonSelect.parentElement.querySelector('.a-dropdown-prompt');
                                if (promptSpan) promptSpan.textContent = targetOption.textContent.trim();
                                await sleepInterruptible(CONFIG.reasonPauseMs);
                            }
                        }

                        if (!confirmData.confirmInput.isConnected) {
                            confirmData = await waitFor(
                                () => findConfirmCancelElements(activeSubId, getActiveEditModal()),
                                5000,
                                t('dConfirm')
                            );
                        }

                        if (dryRun) {
                            highlightCard(card, 'done');
                            log(t('okDry', displayTitle));
                            succeeded++;
                            consecutiveErrors = 0;
                            await closeModalIfOpen();
                        } else {
                            const seqBefore = cancelRequestSeq;
                            const submitStartTime = Date.now();
                            setStatus(t('st3'), 'info');

                            confirmData.visualButton.scrollIntoView({ behavior: 'auto', block: 'center' });
                            await sleepInterruptible(CONFIG.preConfirmPauseMs);
                            triggerClick(confirmData.confirmInput, confirmData.visualButton);

                            const getMatchingCancelResponse = () => {
                                if (activeSubId) {
                                    const byId = cancelResponsesBySubId.get(activeSubId);
                                    if (byId && byId.seq > seqBefore) return byId;
                                }
                                if (lastCancelResponse && lastCancelResponse.seq > seqBefore) {
                                    if (!activeSubId || !lastCancelResponse.subId || lastCancelResponse.subId === activeSubId) {
                                        return lastCancelResponse;
                                    }
                                }
                                return null;
                            };

                            const validateCancelResponse = (resp) => {
                                if (!resp) return;
                                if (resp.authRedirect) throw new Error('AUTH_ODER_CAPTCHA');
                                if (!resp.ok) {
                                    const reason = resp.bodyError ? t('eBody') : t('eHttp', resp.status);
                                    throw new Error(t('eRej', reason));
                                }
                            };

                            await waitFor(() => {
                                if (getMatchingCancelResponse()) return true;
                                const activeModal = getActiveEditModal();
                                if (hasVisibleUiError(activeModal)) throw new Error(t('eProc'));
                                if (!activeModal) return true;

                                if (Date.now() - submitStartTime >= CONFIG.domConfirmGraceMs && !isPopoverLoading(activeModal)) {
                                    const currentForm = activeModal.querySelector('#cancelForm, form[action*="cancelSubscriptionAction"]');
                                    if (!currentForm || !isVisible(currentForm)) return true;
                                }
                                return false;
                            }, CONFIG.waitTimeoutMs, t('dServer'));

                            validateCancelResponse(getMatchingCancelResponse());

                            await sleepInterruptible(CONFIG.postCancelVerifyMs);
                            validateCancelResponse(getMatchingCancelResponse());
                            if (hasVisibleUiError()) throw new Error(t('eUi'));

                            highlightCard(card, 'done');
                            succeeded++;
                            consecutiveErrors = 0;
                            log(t('okLive', displayTitle));
                            await closeModalIfOpen();
                        }
                    } catch (itemErr) {
                        if (itemErr.message === 'ABGEBROCHEN' || itemErr.message === 'AUTH_ODER_CAPTCHA') {
                            highlightCard(card, null);
                            throw itemErr;
                        }
                        highlightCard(card, 'err');
                        failed++;
                        consecutiveErrors++;
                        logDetails.open = true; // Auto-open log on errors for easy troubleshooting
                        log(t('errItem', displayTitle, itemErr.message));
                        await closeModalIfOpen().catch(() => {});

                        if (consecutiveErrors >= CONFIG.maxConsecutiveErrors) {
                            throw new Error(t('eConsec', consecutiveErrors));
                        }
                    }

                    const stillOpen = getManageButtons(true).length;
                    refreshProgressBar(stillOpen);

                    if (!shouldStop && stillOpen > 0 && (limit === 0 || succeeded < limit)) {
                        setStatus(t('pause'), 'info');
                        await sleepInterruptible(randomBetween(CONFIG.delayMinMs, CONFIG.delayMaxMs));
                    }
                }

                if (shouldStop) {
                    setStatus(t('fStop', succeeded, skipped, failed), 'warn');
                } else if (failed > 0) {
                    setStatus(t('fWarn', succeeded, skipped, failed), 'warn');
                } else {
                    setStatus(dryRun ? t('fDry', succeeded, skipped) : t('fLive', succeeded, skipped), 'success');
                }
            } catch (err) {
                if (err.message === 'ABGEBROCHEN') {
                    setStatus(t('uStopSt', succeeded), 'warn');
                    log(t('uStopLog'));
                } else if (err.message === 'AUTH_ODER_CAPTCHA') {
                    logDetails.open = true;
                    setStatus(t('aStopSt'), 'error');
                    log(t('aStopLog'));
                } else {
                    logDetails.open = true;
                    setStatus(t('abSt', err.message), 'error');
                    log(t('abLog', err.message));
                }
            } finally {
                setRunningState(false);
                updateProgress(false);
                refreshUiSummary();
                log(t('endLog', succeeded, skipped, failed));
            }
        });
    }

    installNetworkWatcher();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createUI, { once: true });
    } else {
        createUI();
    }
    window.addEventListener('load', createUI, { once: true });
})();
