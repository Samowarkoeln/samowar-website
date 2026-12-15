/* SAMOWAR – Website-Logik
   Sprache · Menü · Öffnungsstatus · Pop-up · Cookie-Einwilligung · Google Analytics
   Reservierung · Speisekarte · Neuigkeiten */
(function () {
  "use strict";
  const C = window.SAMOWAR_CONFIG;
  // In der Claude-Vorschau sind externe Verbindungen gesperrt → Vorschau-Modus
  const IN_CLAUDE = /claude|anthropic/i.test(location.hostname);
  if (IN_CLAUDE) C.appsScriptUrl = "";
  const EN = window.SAMOWAR_EN || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  // Mehrzeiliger Text: Zeilen mit "- " werden zur Zeitenliste ("- 24.12. Heiligabend | 10 – 24 Uhr"), Rest = Absätze
  const block = (s) => {
    const out = []; let list = [];
    const flush = () => { if (list.length) { out.push(`<ul class="hl">${list.join("")}</ul>`); list = []; } };
    String(s || "").split(/\r?\n/).forEach((ln) => {
      const t = ln.trim();
      if (/^[-–•]\s+/.test(t)) {
        const [l, r = ""] = t.replace(/^[-–•]\s+/, "").split("|").map((x) => x.trim());
        const m = l.match(/^(\S+)\s*(.*)$/) || [, l, ""];
        const zu = /geschlossen|closed/i.test(r);
        list.push(`<li${zu ? ' class="zu"' : ""}><span><span class="d">${esc(m[1])}</span>${m[2] ? ` <small>${esc(m[2])}</small>` : ""}</span><b>${rich(r)}</b></li>`);
      } else { flush(); if (t) out.push(`<p>${rich(t)}</p>`); }
    });
    flush(); return out.join("");
  };
  const expired = (until) => !!until && berlinNow().date > String(until);
  const twoLine = (s) => { const [a, b] = String(s || "").split("|"); return b ? `${esc(a)}<em>${esc(b)}</em>` : esc(a); };

  /* ================= Sprache ================= */
  let lang = "de";
  const deCache = new Map();
  const T = (de, en) => (lang === "en" ? en : de);
  const pick = (obj) => (obj && typeof obj === "object" ? (obj[lang] ?? obj.de) : obj);

  function applyLang(next) {
    lang = next === "en" ? "en" : "de";
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (!deCache.has(el)) deCache.set(el, el.innerHTML);
      el.innerHTML = lang === "en" && EN[k] ? EN[k] : deCache.get(el);
    });
    $$("[data-i18n-ph]").forEach((el) => {
      if (!el.dataset.phDe) el.dataset.phDe = el.placeholder;
      el.placeholder = lang === "en" && EN[el.dataset.i18nPh] ? EN[el.dataset.i18nPh] : el.dataset.phDe;
    });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    store.set("samowar_lang", lang);
    renderDynamic();
  }

  /* ================= Menü (Off-Canvas) ================= */
  function initNav() {
    const panel = $("#nav-panel"), openBtn = $("[data-open-nav]");
    if (!panel) return;
    const open = () => { panel.classList.add("is-open"); openBtn.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; $("[data-close-nav]").focus(); };
    const close = () => { panel.classList.remove("is-open"); openBtn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
    openBtn.addEventListener("click", open);
    $("[data-close-nav]").addEventListener("click", close);
    $$("a", panel).forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("is-open")) { close(); openBtn.focus(); } });
    // Logo = immer zurück zur Startseite; auf der Startseite selbst sanft nach ganz oben
    $$(".brand").forEach((a) => a.addEventListener("click", (e) => {
      close();
      if (document.body.dataset.page === "home") {
        e.preventDefault();
        if (location.hash) history.replaceState(null, "", location.pathname + location.search);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }));
  }

  /* ================= Öffnungszeiten ================= */
  function berlinNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23"
    }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday];
    return { date: `${p.year}-${p.month}-${p.day}`, wd, min: (+p.hour) * 60 + (+p.minute) };
  }
  const toMin = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
  const fmt = (hm) => (hm === "24:00" ? "00:00" : hm);
  function hoursFor(dateStr, wd) {
    if (C.specialDays && Object.prototype.hasOwnProperty.call(C.specialDays, dateStr)) return C.specialDays[dateStr];
    return C.hours[wd] || null;
  }
  function addDays(dateStr, n) {
    const d = new Date(dateStr + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n);
    return { date: d.toISOString().slice(0, 10), wd: d.getUTCDay() };
  }
  function renderOpenStatus() {
    const now = berlinNow();
    const today = hoursFor(now.date, now.wd);
    let state = "closed", txt;
    if (today && now.min >= toMin(today[0]) && now.min < toMin(today[1])) {
      state = "open";
      txt = T(`Jetzt geöffnet · bis ${fmt(today[1])} Uhr`, `Open now · until ${fmt(today[1])}`);
    } else if (today && now.min < toMin(today[0])) {
      state = "soon";
      txt = T(`Geschlossen · öffnet heute um ${today[0]} Uhr`, `Closed · opens today at ${today[0]}`);
    } else {
      let next = null;
      for (let i = 1; i <= 7 && !next; i++) { const d = addDays(now.date, i); const h = hoursFor(d.date, d.wd); if (h) next = { h, i }; }
      txt = next ? (next.i === 1 ? T(`Geschlossen · öffnet morgen um ${next.h[0]} Uhr`, `Closed · opens tomorrow at ${next.h[0]}`)
                                 : T(`Geschlossen · öffnet bald wieder`, `Closed · opening again soon`))
                 : T("Derzeit geschlossen", "Currently closed");
      if (!today && C.specialDays && now.date in C.specialDays) txt = T("Heute geschlossen", "Closed today") + (next ? T(` · morgen ab ${next.h[0]} Uhr`, ` · tomorrow from ${next.h[0]}`) : "");
    }
    $$("[data-open-status]").forEach((el) => { el.dataset.state = state; $(".txt", el).textContent = txt; });
    $$("[data-hours-text]").forEach((el) => { el.textContent = pick(C.hoursText); });
  }
  function renderSpecialNotice() {
    const box = $("[data-special-notice]"), n = C.specialNotice;
    if (!box || !n) return;
    const show = !n.showUntil || berlinNow().date < n.showUntil;
    box.hidden = !show;
    if (!show) return;
    $("strong", box).textContent = pick(n.title);
    $("p", box).innerHTML = (pick(n.lines) || []).map(esc).join("<br>");
  }

  /* ================= Pop-up ================= */
  let popupTimer;
  function renderPopup() {
    const m = $("#popup"), p = C.popup;
    if (!m || !p) return;
    $('[data-popup="kicker"]', m).textContent = pick(p.kicker);
    $('[data-popup="title"]', m).innerHTML = twoLine(pick(p.title));
    $('[data-popup="text"]', m).innerHTML = block(pick(p.text));
    $('[data-popup="signature"]', m).textContent = pick(p.signature) || "";
    const b = $('[data-popup="button"]', m);
    b.innerHTML = esc(pick(p.button)) + ' <span class="arr" aria-hidden="true">↗</span>';
    b.href = p.link || "#";
    b.hidden = !p.button;
  }
  function initPopup() {
    const m = $("#popup"), p = C.popup;
    if (!m || !p || !p.active || expired(p.until) || document.body.dataset.page !== "home") return;
    const key = "samowar_popup_seen";
    if (store.get(key) === p.id) return;
    let last;
    const close = () => { m.classList.remove("show"); m.hidden = true; store.set(key, p.id); if (last) last.focus(); };
    popupTimer = setTimeout(() => {
      if (document.getElementById("consent").classList.contains("show")) { onConsentClosed = () => setTimeout(openIt, 600); return; }
      openIt();
    }, 1400);
    function openIt() {
      last = document.activeElement; renderPopup(); m.hidden = false; m.classList.add("show");
      $(".modal-close", m).focus(); track("popup_angezeigt", { popup_id: p.id });
    }
    $("[data-close-popup]", m).addEventListener("click", close);
    $('[data-popup="button"]', m).addEventListener("click", (e) => {
      const href = e.currentTarget.getAttribute("href") || "";
      if (href.startsWith("#")) { e.preventDefault(); close(); const t = document.getElementById(href.slice(1)); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); }
      else store.set(key, p.id);
    });
    m.addEventListener("click", (e) => { if (e.target === m) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && m.classList.contains("show")) close(); });
  }

  /* ================= Einwilligung & Google Analytics ================= */
  const CONSENT_KEY = "samowar_consent", CONSENT_V = 1;
  let consent = store.get(CONSENT_KEY);
  if (!consent || consent.v !== CONSENT_V) consent = null;
  let onConsentClosed = null, gaLoaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500 });

  function loadGA() {
    if (gaLoaded || !C.googleAnalyticsId) return;
    gaLoaded = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.googleAnalyticsId);
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", C.googleAnalyticsId, { anonymize_ip: true, page_title: document.title });
  }
  function applyConsent() {
    if (!consent) return;
    if (consent.stats) loadGA(); else gtag("consent", "update", { analytics_storage: "denied" });
    if (consent.maps) loadMap();
  }
  function saveConsent(stats, maps) {
    consent = { v: CONSENT_V, stats: !!stats, maps: !!maps, ts: new Date().toISOString() };
    store.set(CONSENT_KEY, consent);
    hideConsent(); applyConsent();
  }
  function showConsent(expanded) {
    const b = $("#consent"); if (!b) return;
    $("#c-stats").checked = !!(consent && consent.stats);
    $("#c-maps").checked = !!(consent && consent.maps);
    b.classList.toggle("expanded", !!expanded);
    $('[data-consent="save"]', b).style.display = expanded ? "" : "none";
    b.classList.add("show");
  }
  function hideConsent() { $("#consent").classList.remove("show"); if (onConsentClosed) { const f = onConsentClosed; onConsentClosed = null; f(); } }
  function initConsent() {
    const b = $("#consent"); if (!b) return;
    b.addEventListener("click", (e) => {
      const a = e.target.closest("[data-consent]"); if (!a) return;
      const act = a.dataset.consent;
      if (act === "all") saveConsent(true, true);
      else if (act === "necessary") saveConsent(false, false);
      else if (act === "save") saveConsent($("#c-stats").checked, $("#c-maps").checked);
      else if (act === "toggle") showConsent(!b.classList.contains("expanded"));
    });
    $$("[data-open-consent]").forEach((x) => x.addEventListener("click", () => showConsent(true)));
    if (!consent) showConsent(false); else applyConsent();
  }

  function track(name, params) {
    if (!gaLoaded) { if (C.debugTracking) console.log("[track]", name, params || {}); return; }
    gtag("event", name, Object.assign({ sprache: lang }, params || {}));
  }
  function initTracking() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-track]"); if (!a) return;
      track(a.dataset.track, { label: a.dataset.trackLabel || "", ziel: a.getAttribute("href") || "", seite: document.body.dataset.page });
    });
  }

  /* ================= Route: Auswahl Google Maps / Apple Karten ================= */
  function initRoute() {
    const m = $("#route-modal"); if (!m) return;
    let last;
    const close = () => { m.classList.remove("show"); m.hidden = true; if (last) last.focus(); };
    $$("[data-open-route]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault(); last = a; m.hidden = false; m.classList.add("show");
      $("[data-route-choice]", m).focus(); track("route_auswahl_geoeffnet", { seite: document.body.dataset.page });
    }));
    $("[data-close-route]", m).addEventListener("click", close);
    $$("[data-route-choice]", m).forEach((a) => a.addEventListener("click", () => setTimeout(close, 50)));
    m.addEventListener("click", (e) => { if (e.target === m) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && m.classList.contains("show")) close(); });
  }

  /* ================= Google Maps (2-Klick) ================= */
  function loadMap() {
    const m = $("#map"); if (!m || $("iframe", m)) return;
    if (IN_CLAUDE) { // Die Claude-Vorschau erlaubt keine eingebetteten fremden Seiten
      const c = $(".map-consent", m);
      if (c) c.innerHTML = `<strong style="font:400 22px var(--serif)">${T("Hier erscheint die Google-Karte", "The Google map appears here")}</strong><p>${T("In dieser Vorschau kann die Karte technisch nicht angezeigt werden. Auf der echten Website erscheint sie hier nach dem Klick auf „Google Maps laden“.", "This preview can't show the map. On the live website it appears here after clicking “Load Google Maps”.")}</p>`;
      return;
    }
    const f = document.createElement("iframe");
    f.src = m.dataset.src; f.loading = "lazy"; f.title = "Google Maps – Samowar, Palanterstraße 46, Köln";
    f.referrerPolicy = "no-referrer-when-downgrade";
    m.appendChild(f); const c = $(".map-consent", m); if (c) c.remove();
  }
  function initMap() {
    const btn = $("[data-load-map]"); if (!btn) return;
    btn.addEventListener("click", () => {
      consent = Object.assign({ v: CONSENT_V, stats: false }, consent || {}, { maps: true, ts: new Date().toISOString() });
      store.set(CONSENT_KEY, consent); hideConsent(); loadMap(); track("karte_geladen");
    });
  }

  /* ================= Reservierung ================= */
  function initReservation() {
    const form = $("#reserve-form"); if (!form) return;
    const date = $("#r-date"), time = $("#r-time"), guests = $("#r-guests"), hint = $("#group-hint"), msg = $("#form-msg");
    const now = berlinNow();
    date.min = now.date; date.max = addDays(now.date, 120).date;

    function fillGuests() {
      const v = guests.value;
      guests.innerHTML = `<option value="">${esc(T("Bitte auswählen", "Please choose"))}</option>` +
        Array.from({ length: C.maxGuestsOnline }, (_, i) => `<option value="${i + 1}">${i + 1} ${T(i ? "Personen" : "Person", i ? "guests" : "guest")}</option>`).join("") +
        `<option value="mehr">${T(`Mehr als ${C.maxGuestsOnline} Personen`, `More than ${C.maxGuestsOnline} guests`)}</option>`;
      guests.value = v;
    }
    // Uhrzeit als Auswahl im Viertelstunden-Takt (auf dem Handy als Drehrad), nur in den Reservierungszeiten
    const hm = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
    const STEP = C.reserveStep || 15;
    function timeRange(d) {
      if (!d) return null;
      const h = hoursFor(d, new Date(d + "T12:00:00Z").getUTCDay());
      if (!h) return null;
      let from = toMin(h[0]) + (C.reserveAfterOpen ?? 15);
      let to = Math.min(toMin(h[1]) - C.lastBookingBeforeClose, toMin(C.reserveLatest || "21:00"));
      if (d === berlinNow().date) from = Math.max(from, berlinNow().min + 60);
      from = Math.ceil(from / STEP) * STEP; to = Math.floor(to / STEP) * STEP;
      return from <= to ? { from, to } : null;
    }
    function fillTimes() {
      const r = timeRange(date.value), v = time.value;
      let html = `<option value="">${esc(date.value ? (r ? T("Bitte auswählen", "Please choose") : T("Keine Zeit verfügbar", "No time available")) : T("Erst Datum wählen", "Choose a date first"))}</option>`;
      if (r) for (let t = r.from; t <= r.to; t += STEP) html += `<option value="${hm(t)}">${hm(t)} ${T("Uhr", "")}</option>`;
      time.innerHTML = html;
      if (v && $(`option[value="${v}"]`, time)) time.value = v;
      const hint = $("[data-time-hint]");
      if (hint) hint.textContent = r ? T(`Möglich: ${hm(r.from)}–${hm(r.to)} Uhr`, `Possible: ${hm(r.from)}–${hm(r.to)}`) : "";
    }
    function validateTime() {
      const r = timeRange(date.value), v = time.value;
      if (!v) { setErr(time, true, T("Bitte wähle eine Uhrzeit.", "Please choose a time.")); return false; }
      if (r) { const m = toMin(v); if (m < r.from || m > r.to || m % STEP) { setErr(time, true, T(`Bitte eine Uhrzeit zwischen ${hm(r.from)} und ${hm(r.to)} Uhr wählen.`, `Please choose a time between ${hm(r.from)} and ${hm(r.to)}.`)); return false; } }
      setErr(time, false); return true;
    }
    form._refresh = () => { fillGuests(); fillTimes(); };
    fillGuests(); fillTimes();
    date.addEventListener("change", () => { fillTimes(); validateDate(); if (time.value) validateTime(); });
    time.addEventListener("change", () => { if (time.value) validateTime(); });
    guests.addEventListener("change", () => {
      const big = guests.value === "mehr";
      hint.classList.toggle("show", big);
      if (big) track("gruppenanfrage_hinweis");
    });

    function setErr(el, bad, text) {
      const f = el.closest(".field"); if (!f) return;
      f.classList.toggle("invalid", bad);
      if (text !== undefined) { const e = $(".err", f); if (e) e.textContent = text; }
    }
    function validateDate() {
      const d = date.value;
      if (!d) { setErr(date, true, T("Bitte wähle ein Datum.", "Please choose a date.")); return false; }
      if (d < date.min || d > date.max) { setErr(date, true, T("Bitte wähle ein Datum in den nächsten 4 Monaten.", "Please choose a date within the next 4 months.")); return false; }
      const wd = new Date(d + "T12:00:00Z").getUTCDay();
      if (!hoursFor(d, wd)) { setErr(date, true, T("An diesem Tag sind wir geschlossen – keine Reservierungen möglich.", "We're closed on this day – no bookings possible.")); return false; }
      setErr(date, false); return true;
    }
    function validate() {
      let ok = true;
      const name = $("#r-name"), email = $("#r-email");
      if (name.value.trim().length < 2) { setErr(name, true); ok = false; } else setErr(name, false);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { setErr(email, true); ok = false; } else setErr(email, false);
      if (!validateDate()) ok = false;
      if (!validateTime()) ok = false;
      if (!guests.value) { setErr(guests, true); ok = false; } else setErr(guests, false);
      const priv = $("#r-privacy");
      priv.closest(".check").style.color = priv.checked ? "" : "var(--warn)";
      if (!priv.checked) ok = false;
      if (!ok) { const first = $(".field.invalid input, .field.invalid select", form) || (!priv.checked && priv); if (first) first.focus(); }
      return ok;
    }
    function show(kind, html) { msg.className = "form-msg show " + kind; msg.innerHTML = html; }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.className = "form-msg";
      if (!validate()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      if (data.website) return; // Spam-Schutz
      delete data.website; delete data.privacy;
      data.lang = lang; data.page = location.pathname; data.ref = document.referrer || "";
      const p = new URLSearchParams(location.search);
      ["utm_source", "utm_medium", "utm_campaign"].forEach((k) => { if (p.get(k)) data[k] = p.get(k); });
      const btn = $('button[type="submit"]', form);
      const dDate = new Date(data.date + "T12:00:00Z").toLocaleDateString(lang === "en" ? "en-GB" : "de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      const gTxt = data.guests === "mehr" ? T(`mehr als ${C.maxGuestsOnline} Personen`, `more than ${C.maxGuestsOnline} guests`) : `${data.guests} ${T(data.guests === "1" ? "Person" : "Personen", data.guests === "1" ? "guest" : "guests")}`;
      const summary = `${esc(dDate)}, ${esc(data.time)} ${T("Uhr", "")} · ${esc(gTxt)}`;

      if (!C.appsScriptUrl) {
        show("ok", T(`<b>Vorschau-Modus:</b> Das Formular funktioniert – nach der Einrichtung geht diese Anfrage an ${esc(C.email)}, und der Gast bekommt automatisch eine Eingangsbestätigung.<br><span class="small">${summary}</span>`,
                     `<b>Preview mode:</b> the form works – after setup this request will be sent to ${esc(C.email)} and the guest receives an automatic confirmation.<br><span class="small">${summary}</span>`));
        track("reservierung_gesendet", { personen: data.guests, vorschau: true });
        return;
      }
      btn.disabled = true; const label = btn.innerHTML; btn.textContent = T("Wird gesendet …", "Sending …");
      try {
        const r = await fetch(C.appsScriptUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.ok === false) throw new Error(j.error || "fail");
        form.reset(); fillTimes(); hint.classList.remove("show");
        show("ok", T(`<b>Danke, deine Anfrage ist bei uns angekommen!</b><br>${summary}<br>Du bekommst gleich eine Eingangsbestätigung per E-Mail. Die Reservierung gilt erst, wenn wir sie bestätigt haben. Bitte beachte: Bei uns ist nur Barzahlung möglich.`,
                     `<b>Thank you, we've received your request!</b><br>${summary}<br>You'll receive a confirmation of receipt by email shortly. Your booking is only confirmed once we reply. Please note: we accept cash only.`));
        track("reservierung_gesendet", { personen: data.guests });
      } catch (err) {
        show("bad", T(`Das hat leider nicht geklappt. Bitte ruf uns an unter <a class="link" href="tel:${C.phoneIntl}">${C.phone}</a> oder schreib an <a class="link" href="mailto:${C.email}">${C.email}</a>.`,
                      `Sorry, that didn't work. Please call us on <a class="link" href="tel:${C.phoneIntl}">${C.phone}</a> or email <a class="link" href="mailto:${C.email}">${C.email}</a>.`));
        track("reservierung_fehler");
      } finally { btn.disabled = false; btn.innerHTML = label; }
    });
  }

  /* ================= Speisekarte ================= */
  function renderMenu() {
    const tabs = $("#menu-tabs"), panels = $("#menu-panels");
    if (!tabs || !window.SAMOWAR_MENU) return;
    const M = window.SAMOWAR_MENU;
    const current = (location.hash || "").slice(1);
    const active = M.some((c) => c.id === current) ? current : (tabs.dataset.active || M[0].id);
    tabs.innerHTML = M.map((c) => `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${c.id === active}" data-tab="${c.id}">${esc(pick(c.title))}</button>`).join("");
    panels.innerHTML = M.map((c) => {
      const secs = c.sections.map((s, i) => `
        <section class="menu-sec" id="${c.id}-${i}">
          <h2>${esc(s.title)}</h2>
          ${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}
          ${s.items.map((it) => `<div class="dish">
              <div class="name">${it.nr ? `<span class="nr">${it.nr}</span>` : ""}${esc(it.name)}${it.z ? `<sup>${esc(it.z)}</sup>` : ""}${it.veg ? '<span class="v" title="vegetarisch">V</span>' : ""}</div>
              ${it.desc ? `<div class="desc">${esc(it.desc)}</div>` : ""}
              <div class="price">${esc(it.price)}</div></div>`).join("")}
        </section>`).join("");
      return `<div class="menu-panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${c.id === active ? "" : "hidden"}>
        <div class="menu-tools">
          <div class="jump">${c.sections.map((s, i) => `<a href="#${c.id}-${i}" data-jump>${esc(s.title)}</a>`).join("")}</div>
          ${c.pdf ? `<a class="btn btn--ghost" href="${c.pdf}" target="_blank" data-track="pdf_download" data-track-label="${c.id}">${T("Als PDF", "PDF (German)")} ↓</a>` : ""}
        </div>
        ${c.intro ? `<p class="menu-intro">${esc(pick(c.intro))}</p>` : ""}
        <div class="menu-sections">${secs}</div>
        <p class="legend">${c.legend ? `<b>${T("Kennzeichnung", "Additives & allergens")}:</b> ${esc(c.legend)} · ` : ""}<b>V</b> = ${T("vegetarisch", "vegetarian")}</p>
      </div>`;
    }).join("");
    tabs.dataset.active = active;
    tabs.onclick = (e) => {
      const b = e.target.closest("[data-tab]"); if (!b) return;
      tabs.dataset.active = b.dataset.tab; history.replaceState(null, "", "#" + b.dataset.tab);
      renderMenu(); track("karte_tab", { karte: b.dataset.tab });
      window.scrollTo({ top: $(".tabs").offsetTop - 10, behavior: "smooth" });
    };
    tabs.onkeydown = (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const ids = M.map((c) => c.id), i = ids.indexOf(tabs.dataset.active);
      const n = ids[(i + (e.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
      tabs.dataset.active = n; history.replaceState(null, "", "#" + n); renderMenu(); $("#tab-" + n).focus();
    };
    $$("[data-jump]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault(); const t = document.getElementById(a.getAttribute("href").slice(1));
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) + 70), behavior: "smooth" });
    }));
  }

  /* ================= Neuigkeiten ================= */
  function renderNews() {
    const list = $("#news-list"); if (!list) return;
    const items = (C.news || []).filter((n) => !expired(n.until)).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    if (!items.length) { list.innerHTML = `<p class="lead">${T("Gerade gibt es keine Neuigkeiten – schau bald wieder vorbei!", "No news right now – check back soon!")}</p>`; return; }
    list.innerHTML = items.map((n) => {
      const d = n.date ? new Date(n.date + "T12:00:00Z").toLocaleDateString(lang === "en" ? "en-GB" : "de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
      return `<article>
        <p class="kicker" style="margin:0">${esc(pick(n.kicker))}${d ? ` · <span class="date">${esc(d)}</span>` : ""}</p>
        <h2>${twoLine(pick(n.title))}</h2>
        <div class="txt">${block(pick(n.text))}</div>
        <p class="sig">${esc(T("Euer Samowar-Team", "Your Samowar team"))}</p>
        ${n.link ? `<a class="btn" href="${esc(n.link)}" data-track="neuigkeit_klick">${esc(pick(n.button) || T("Mehr erfahren", "Learn more"))} <span class="arr">↗</span></a>` : ""}
      </article>`;
    }).join("");
  }

  /* ================= Galerie-Lightbox ================= */
  function initLightbox() {
    const lb = $("#lightbox"); if (!lb) return;
    const items = $$("[data-lightbox]"), img = $("img", lb);
    let i = 0, last;
    const src = (el) => { const im = $("img", el); return (im.getAttribute("src") || "").replace("-600.webp", "-1100.webp"); };
    const show = (n) => { i = (n + items.length) % items.length; img.src = src(items[i]); img.alt = $("img", items[i]).alt; };
    const open = (n) => { last = document.activeElement; show(n); lb.hidden = false; lb.classList.add("show"); document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); track("galerie_bild", { nr: n + 1 }); };
    const close = () => { lb.classList.remove("show"); lb.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); };
    items.forEach((el, n) => el.addEventListener("click", () => open(n)));
    lb.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lb]");
      if (b) { if (b.dataset.lb === "close") close(); else show(i + (b.dataset.lb === "next" ? 1 : -1)); return; }
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("show")) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowRight") show(i + 1); else if (e.key === "ArrowLeft") show(i - 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ================= Inhalte aus der Google-Tabelle ================= */
  async function loadRemoteConfig() {
    if (!C.appsScriptUrl) return;
    const KEY = "samowar_remote_cfg";
    try {
      const cached = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (cached && Date.now() - cached.t < 5 * 60 * 1000) { Object.assign(C, cached.d); return; }
    } catch (e) {}
    try {
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 3500);
      const r = await fetch(C.appsScriptUrl + "?action=config", { signal: ctl.signal }); clearTimeout(to);
      const d = await r.json();
      const allowed = ["popup", "news", "hours", "hoursText", "specialDays", "specialNotice"];
      const clean = {}; allowed.forEach((k) => { if (d && d[k] !== undefined) clean[k] = d[k]; });
      // Ablaufdatum aus config.js übernehmen, falls die Tabelle keins liefert (gleiche Pop-up-Version / gleiches Datum)
      if (clean.popup && !clean.popup.until && C.popup && C.popup.until && clean.popup.id === C.popup.id) clean.popup.until = C.popup.until;
      if (Array.isArray(clean.news)) clean.news.forEach((n) => { if (!n.until) { const f = (C.news || []).find((x) => x.date === n.date && x.until); if (f) n.until = f.until; } });
      Object.assign(C, clean);
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: clean })); } catch (e) {}
    } catch (e) { /* Fallback: Werte aus config.js */ }
  }

  function renderDynamic() {
    renderOpenStatus(); renderSpecialNotice(); renderPopup(); renderMenu(); renderNews();
    const f = $("#reserve-form"); if (f && f._refresh) f._refresh();
  }

  /* ================= Start ================= */
  async function start() {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    initNav(); initTracking(); initConsent(); initMap(); initRoute(); initLightbox(); initReservation();
    const urlLang = new URLSearchParams(location.search).get("lang");
    const saved = urlLang || store.get("samowar_lang") || "de";
    applyLang(saved);
    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => { applyLang(b.dataset.lang); track("sprache_gewechselt", { neu: b.dataset.lang }); }));
    await loadRemoteConfig();
    renderDynamic();
    initPopup();
    setInterval(renderOpenStatus, 60 * 1000);
    window.addEventListener("hashchange", renderMenu);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
