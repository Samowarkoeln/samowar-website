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

  // --- Pop-up ---
  popup: {
    active: true,
    id: "fruehstueck-2026-11",  // neue ID = Pop-up erscheint bei allen wieder
    kicker: { de: "Neu im Samowar", en: "New at Samowar" },
    title: { de: "Liebe Gäste,|Zeit für Frühstück.", en: "Dear guests,|time for breakfast." },
    text: {
      de: "Unser kleines Spezialfrühstück bieten wir euch **Montag bis Freitag** von **10 bis 12 Uhr** an. Wir freuen uns auf euren Besuch!",
      en: "Our little special breakfast is served **Monday to Friday** from **10 am to 12 noon**. We look forward to your visit!"
    },
    signature: { de: "Euer Samowar-Team", en: "Your Samowar team" },
    button: { de: "Zum Spezialfrühstück", en: "See our special breakfast" },
    link: "karte.html#fruehstuecksliebe"
  },

  // --- Neuigkeiten (neueste zuerst) ---
  news: [
    {
      date: "2026-11-01",
      kicker: { de: "Frühstücksliebe", en: "Breakfast love" },
      title: { de: "Zeit für einen|gemütlichen Morgen.", en: "Time for a|slow morning." },
      text: {
        de: "Liebe Gäste, unser kleines Spezialfrühstück wartet auf euch: **Montag bis Freitag von 10 bis 12 Uhr.** Nehmt euch Zeit für einen guten Start in den Tag – mit einem leckeren Frühstück und einer Pause im Samowar.",
        en: "Dear guests, our little special breakfast is waiting for you: **Monday to Friday, 10 am to 12 noon.** Take your time for a good start to the day – with a tasty breakfast and a break at Samowar."
      },
      button: { de: "Spezialfrühstück ansehen", en: "See our special breakfast" },
      link: "karte.html#fruehstuecksliebe"
    }
  ]
};
