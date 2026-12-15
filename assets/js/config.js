/* ============================================================
   SAMOWAR – zentrale Einstellungen
   Alles, was sich ändert (Pop-up, Neuigkeiten, Öffnungszeiten),
   kommt später automatisch aus der Google-Tabelle.
   Die Werte hier sind die Grundeinstellung / der Fallback.
   ============================================================ */
window.SAMOWAR_CONFIG = {
  // --- Technik (wird bei der Einrichtung eingetragen) ---
  googleAnalyticsId: "G-4XXJKTRCPF", // Google Analytics 4 · Property „Samowar · samowar-koeln.de“
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbwDXT_bYi3TB1d0n1EFv1W_NztT4MAuhWWhanrmtttctbSKh3B1m2PSXt0muDpLvbaWaA/exec", // Google-Apps-Skript (Reservierung + Tabelle)

  // --- Kontakt ---
  phone: "0221 425374",
  phoneIntl: "+49221425374",
  email: "info@samowar-koeln.de",
  instagram: "https://www.instagram.com/samowar.koeln/",
  instagramHandle: "@samowar.koeln",
  lieferando: "https://www.lieferando.de/speisekarte/cafe-samowar",
  googleReviews: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Samowar+Palanterstra%C3%9Fe+46+K%C3%B6ln",
  address: { street: "Palanterstraße 46", city: "50937 Köln", hint: "Ecke Sülzburgstraße" },

  // --- Öffnungszeiten (0 = Sonntag … 6 = Samstag), "24:00" = Mitternacht ---
  hours: {
    0: ["10:00", "24:00"], 1: ["10:00", "24:00"], 2: ["10:00", "24:00"],
    3: ["10:00", "24:00"], 4: ["10:00", "24:00"], 5: ["10:00", "24:00"],
    6: ["10:00", "24:00"]
  },
  hoursText: { de: "Täglich 10:00–00:00 Uhr", en: "Daily 10 am – midnight" },

  // Sondertage: null = geschlossen
  specialDays: {
    "2026-12-31": null,
    "2027-01-01": ["11:00", "24:00"]
  },
  specialNotice: {
    title: { de: "Öffnungszeiten zum Jahreswechsel", en: "Opening hours over New Year" },
    lines: {
      de: ["31.12.2026: geschlossen · keine Reservierungen", "01.01.2027: ab 11:00 Uhr geöffnet"],
      en: ["31 Dec 2026: closed · no reservations", "1 Jan 2027: open from 11 am"]
    },
    showUntil: "2027-01-02"
  },

  // --- Reservierung ---
  maxGuestsOnline: 10,       // darüber: Hinweis "nur nach Absprache"
  lastBookingBeforeClose: 60, // letzte Reservierung X Minuten vor Schluss (60 → bis 23:00 Uhr)
  reserveStep: 15,              // Uhrzeiten im Viertelstunden-Takt
  reserveAfterOpen: 15,         // erste Reservierung 15 Min. nach Öffnung (10:15)
  reserveLatest: "21:00",       // späteste Reservierung

  // --- Pop-up ---
  // Text: Zeilen mit "- " werden zur Zeitenliste ("- 24.12. Heiligabend | 10 – 24 Uhr")
  // until: letzter Tag, an dem es angezeigt wird (danach verschwindet es automatisch)
  popup: {
    active: true,
    id: "feiertage-2026",  // neue ID = Pop-up erscheint bei allen wieder
    until: "2027-01-01",
    kicker: { de: "Weihnachten & Neujahr", en: "Christmas & New Year" },
    title: { de: "Unsere Öffnungszeiten|über die Feiertage", en: "Our opening hours|over the holidays" },
    text: {
      de: "- 24.12. Heiligabend | 10 – 24 Uhr\n- 25.12. 1. Weihnachtstag | 10 – 24 Uhr\n- 26.12. 2. Weihnachtstag | 10 – 24 Uhr\n- 31.12. Silvester | geschlossen\n- 01.01. Neujahr | 11 – 24 Uhr\nWir wünschen allen Gästen frohe Weihnachten und ein glückliches neues Jahr!",
      en: "- 24/12 Christmas Eve | 10 am – midnight\n- 25/12 Christmas Day | 10 am – midnight\n- 26/12 Boxing Day | 10 am – midnight\n- 31/12 New Year's Eve | closed\n- 01/01 New Year's Day | 11 am – midnight\nWe wish all our guests a merry Christmas and a happy New Year!"
    },
    signature: { de: "Euer Samowar-Team", en: "Your Samowar team" },
    button: { de: "Tisch reservieren", en: "Book a table" },
    link: "#reservieren"
  },

  // --- Neuigkeiten (neueste zuerst) ---
  news: [
    {
      date: "2026-12-15",
      until: "2027-01-01",
      kicker: { de: "Weihnachten & Neujahr", en: "Christmas & New Year" },
      title: { de: "Unsere Öffnungszeiten|über die Feiertage", en: "Our opening hours|over the holidays" },
      text: {
        de: "Liebe Gäste, auch über die Feiertage sind wir für euch da:\n- 24.12. Heiligabend | 10 – 24 Uhr\n- 25.12. 1. Weihnachtstag | 10 – 24 Uhr\n- 26.12. 2. Weihnachtstag | 10 – 24 Uhr\n- 31.12. Silvester | geschlossen\n- 01.01. Neujahr | 11 – 24 Uhr\nWir wünschen allen Gästen frohe Weihnachten und ein glückliches neues Jahr!",
        en: "Dear guests, we are here for you over the holidays too:\n- 24/12 Christmas Eve | 10 am – midnight\n- 25/12 Christmas Day | 10 am – midnight\n- 26/12 Boxing Day | 10 am – midnight\n- 31/12 New Year's Eve | closed\n- 01/01 New Year's Day | 11 am – midnight\nWe wish all our guests a merry Christmas and a happy New Year!"
      },
      button: { de: "Tisch reservieren", en: "Book a table" },
      link: "index.html#reservieren"
    }
  ]
};
