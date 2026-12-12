/* Speisekarten des Samowar – Quelle: PDF-Karten (Stand Nov. 2026).
   Änderungen an Preisen/Gerichten einfach hier vornehmen.
   z = Kennzeichnung (hochgestellte Ziffern laut Legende der jeweiligen Karte) */
window.SAMOWAR_MENU = [
  {
    id: "fruehstueck",
    title: { de: "Frühstück", en: "Breakfast" },
    pdf: "assets/pdf/samowar-getraenke-fruehstueck.pdf",
    sections: [
      {
        title: "Frühstück",
        items: [
          { name: "Kleines Frühstück", desc: "Brötchen¹, Butter², Ei, Marmelade", price: "5,50 €" },
          { name: "Mittleres Frühstück", desc: "zwei Brötchen¹, Butter², Ei, Marmelade, Quark, Käse², Schinken oder Salami", price: "7,50 €" },
          { name: "Großes Frühstück", desc: "zwei Brötchen¹, Butter², Ei, Marmelade, Quark, Honig, Käse², Schinken oder Salami", price: "8,50 €" },
          { name: "Müsli", desc: "mit Joghurt, Äpfeln und Honig (E901–E904, E912, E914)", price: "7,20 €", veg: true },
          { name: "Strammer Max", desc: "drei Spiegeleier auf gekochtem Schinken und Brot¹", price: "7,50 €" },
          { name: "Rührei mit frischen Champignons", desc: "dazu zwei Brötchen¹ und Butter²", price: "8,50 €", veg: true },
          { name: "Rührei mit Speck", desc: "dazu zwei Brötchen¹ und Butter²", price: "8,50 €" },
          { name: "Italienisches Rührei", desc: "Rührei mit frischen Tomaten, Basilikum, zwei Brötchen¹ und Butter²", price: "8,50 €", veg: true },
          { name: "Orientalisches Frühstück", desc: "zwei Spiegeleier auf würziger Tomatensauce (E620–E635) mit Kräutern, geriebenem Schafskäse und zwei Brötchen¹", price: "8,50 €", veg: true },
          { name: "Indisches Omelett", desc: "mit frischen Tomaten, Koriander, Chilischoten, zwei Brötchen¹ und Butter²", price: "8,50 €", veg: true }
        ]
      }
    ],
    legend: "¹ Gluten · ² Milch / Milcherzeugnisse / Laktose · E901–E904, E912, E914 = gewachst · E620–E635 = mit Geschmacksverstärker"
  },
  {
    id: "fruehstuecksliebe",
    title: { de: "Frühstücksliebe", en: "Breakfast love" },
    intro: { de: "Unser Spezialfrühstück – frisch, kreativ, mit Liebe zubereitet. Montag bis Freitag von 10 bis 12 Uhr.",
             en: "Our special breakfast – fresh, creative, made with love. Monday to Friday, 10 am to 12 noon." },
    sections: [
      {
        title: "Unsere Stullen",
        note: "wahlweise mit Dinkel- oder Vollkornbrot",
        items: [
          { name: "Avocado-Stulle", desc: "Cremiger Avocado-Aufstrich mit Kirschtomaten und Rucola", price: "7,50 €", veg: true },
          { name: "Avocado & Ei", desc: "Geröstetes Brot mit Avocado, Ei und frischer Kresse", price: "8,90 €", veg: true },
          { name: "Ziegenkäse & Honig", desc: "Cremiger Ziegenkäse, Rucola, Honig und Walnüsse auf knusprigem Brot", price: "10,00 €", veg: true },
          { name: "Mozzarella Caprese", desc: "Mozzarella, Tomaten, Basilikum und Balsamico-Creme", price: "9,60 €", veg: true },
          { name: "Green Garden", desc: "Avocado, Mozzarella, Kirschtomaten, Rucola", price: "10,90 €", veg: true }
        ]
      }
    ]
  },
  {
    id: "speisen",
    title: { de: "Speisen", en: "Food" },
    pdf: "assets/pdf/samowar-speisekarte.pdf",
    sections: [
      { title: "Vorspeisen", items: [
        { nr: 2, name: "Tomatensuppe mit Basilikum-Croutons", z: "1", price: "5,90 €" },
        { nr: 3, name: "Bruschetta", desc: "mit frischen Tomaten, Zwiebeln, Knoblauch und Basilikum", z: "1", price: "6,90 €", veg: true },
        { nr: 4, name: "Gefüllte Champignons", desc: "mit Spinat und Feta", z: "1", price: "8,90 €", veg: true },
        { nr: 5, name: "Gefüllte Tomaten", desc: "mit Spinat und Feta", z: "1", price: "8,90 €", veg: true },
        { nr: 6, name: "Nachos mit Käse überbacken", desc: "dazu Salsa Sauce und Guacamole", z: "2,3,4", price: "8,90 €", veg: true }
      ]},
      { title: "Kartoffeln", items: [
        { nr: 7, name: "Kartoffelpuffer mit Räucherlachs", desc: "und Apfelmus", z: "1,5,6", price: "14,90 €" },
        { nr: 8, name: "Bratkartoffeln", desc: "mit Speck, Zwiebeln und Salat", z: "1", price: "13,90 €" }
      ]},
      { title: "Salat", note: "Gemischter Salat mit Tomaten, Gurke, Paprika, Möhren und hausgemachter Honig-Senfsauce", items: [
        { nr: 10, name: "… mit Bratkartoffeln und Hähnchenbrust", price: "15,90 €" },
        { nr: 11, name: "… mit Bratkartoffeln und Champignons", price: "13,90 €", veg: true },
        { nr: 12, name: "… mit Ziegenkäse und Honig überbacken", price: "15,90 €", veg: true },
        { nr: 13, name: "… mit Rinderfiletstreifen", price: "15,90 €" }
      ]},
      { title: "Flamm- & Pfannkuchen", items: [
        { nr: 15, name: "Flammkuchen", desc: "mit Speck, Zwiebeln und Champignons", z: "8,1", price: "10,90 €" },
        { nr: 16, name: "Flammkuchen", desc: "mit Spinat, Feta und Knoblauch", z: "8,1", price: "11,90 €", veg: true },
        { nr: 17, name: "Flammkuchen", desc: "mit Ziegenkäse, Rucola, Zitrone und Honig", z: "8,1,4", price: "12,90 €", veg: true },
        { nr: 18, name: "Pfannkuchen", desc: "mit Speck, Zwiebeln und kleinem Beilagensalat", price: "13,90 €" },
        { nr: 19, name: "Pfannkuchen", desc: "mit Spinat, Feta und kleinem Beilagensalat", price: "13,90 €", veg: true },
        { nr: 20, name: "Apfelpfannkuchen", desc: "mit Zimt und Zucker", price: "7,90 €", veg: true }
      ]},
      { title: "Nudeln", items: [
        { nr: 21, name: "Spaghetti Bolognese", price: "12,90 €" },
        { nr: 22, name: "Spaghetti Carbonara", z: "1", price: "12,90 €" },
        { nr: 23, name: "Spaghetti mit Garnelen", desc: "Knoblauch, frischen Tomaten, frischen Kräutern und Olivenöl", z: "1,5", price: "15,90 €" },
        { nr: 24, name: "Spaghetti Aglio e Olio", desc: "mit Knoblauch, Olivenöl und Parmesan", price: "12,90 €", veg: true },
        { nr: 25, name: "Penne mit Tomatensauce", desc: "und Basilikum", price: "10,90 €", veg: true },
        { nr: 26, name: "Penne mit Gemüse", desc: "Feta, Kräutern und Olivenöl", z: "1", price: "13,90 €", veg: true },
        { nr: 27, name: "Penne Arrabiata", desc: "mit Tomaten, Zwiebeln, Knoblauch, scharfen Peperoni und Tomatensauce", z: "1,4", price: "13,50 €", veg: true },
        { nr: 28, name: "Tagliatelle", desc: "mit Speck, Steinpilz und Tomaten-Sahnesauce", z: "1", price: "14,90 €" },
        { nr: 29, name: "Tagliatelle Rustica", desc: "mit frischen Tomaten und Rinderstreifen", price: "15,90 €" },
        { nr: 30, name: "Lasagne Bolognese", price: "12,50 €" },
        { nr: 31, name: "Tortellini Spinaci", desc: "mit Gorgonzolasauce und Parmesan", z: "1,3", price: "13,50 €", veg: true },
        { nr: 32, name: "Käsespätzle", desc: "mit Speck und Zwiebeln", z: "1,7", price: "12,50 €" }
      ]},
      { title: "Gemüse", items: [
        { nr: 33, name: "Gemüsepfanne", desc: "mit Currysauce und Reis", price: "13,50 €", veg: true },
        { nr: 34, name: "Gemüseauflauf", price: "13,90 €", veg: true },
        { nr: 35, name: "Rosenkohl-Kartoffelauflauf", price: "12,50 €" }
      ]},
      { title: "Fleisch & Fisch", items: [
        { nr: 36, name: "Jägerschnitzel", desc: "mit Steinpilzrahm, Pommes, dazu Salat", z: "1,5", price: "15,50 €" },
        { nr: 37, name: "Curryhähnchen", desc: "mit Mango und Kokosmilch, dazu Reis und Salat", price: "15,50 €" },
        { nr: 39, name: "Schweinesteak", desc: "mit grüner Pfeffersauce und Bratkartoffeln, dazu Salat", z: "1,3,2", price: "16,50 €" },
        { nr: 38, name: "Lachsfilet", desc: "mit Dill-Senfsauce, Babyspinat und Bratkartoffeln", price: "16,90 €" }
      ]},
      { title: "Baguette", note: "Alle Baguettes werden mit Remoulade, Blattsalat, Tomaten und Gurken belegt", items: [
        { nr: 40, name: "Käse", z: "1", price: "6,90 €", veg: true },
        { nr: 41, name: "Schinken", z: "1,5", price: "6,90 €" },
        { nr: 42, name: "Schinken & Käse", z: "1,5", price: "7,90 €" },
        { nr: 43, name: "Salami", z: "1,2", price: "6,90 €" }
      ]},
      { title: "Für Kinder", items: [
        { nr: 50, name: "6 Chicken Nuggets mit Pommes", price: "7,90 €" }
      ]},
      { title: "Dessert", items: [
        { name: "Hausgemachtes Tiramisu", price: "5,50 €", veg: true },
        { name: "Hausgemachter Kuchen", price: "4,50 €", veg: true }
      ]}
    ],
    legend: "1 Konservierungsstoff · 2 Geschmacksverstärker · 3 Farbstoff · 4 Säuerungsmittel · 5 Antioxidationsmittel · 6 Säuerungsmittel · 7 Verdickungsmittel · 8 Backtriebmittel"
  },
  {
    id: "getraenke",
    title: { de: "Getränke", en: "Drinks" },
    pdf: "assets/pdf/samowar-getraenke-fruehstueck.pdf",
    sections: [
      { title: "Kaltgetränke", note: "0,2 l / 0,3 l / 0,4 l", items: [
        { name: "Mineralwasser", price: "2,40 / 3,40 / 4,20 €" },
        { name: "Stilles Wasser", price: "2,40 / 3,40 / 4,20 €" },
        { name: "Coca-Cola", z: "1,9", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Coca-Cola Light", z: "1,9,11,12", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Coca-Cola Zero", z: "1,9", price: "0,33 l 4,00 €" },
        { name: "Fanta", z: "1,3", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Diesel", z: "1,3,9", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Sprite", z: "1,3", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Orangensaft", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Kirschsaft", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Rhabarberschorle", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Apfelsaftschorle", price: "2,80 / 3,80 / 4,40 €" },
        { name: "Fritz-Kola", price: "0,33 l 4,00 €" },
        { name: "Bionade", price: "0,33 l 3,80 €" },
        { name: "Fassbrause Zitrone", price: "0,33 l 3,80 €" },
        { name: "Tonic Water", price: "0,2 l 3,80 €" },
        { name: "Bitter Lemon", z: "10", price: "0,2 l 3,80 €" },
        { name: "Ginger Ale", z: "1", price: "0,2 l 3,80 €" }
      ]},
      { title: "Heißgetränke", note: "Alle Kaffeevariationen auch ohne Koffein. Alle Milchvariationen auch mit Hafermilch (+0,80 €).", items: [
        { name: "Kaffee", price: "2,30 €" },
        { name: "Espresso / Macchiato", price: "2,30 / 2,50 €" },
        { name: "Cappuccino / mit Sahne", price: "3,50 / 3,90 €" },
        { name: "Milchkaffee", price: "3,50 €" },
        { name: "Latte Macchiato", price: "3,80 €" },
        { name: "Kakao / mit Sahne", price: "3,50 / 3,90 €" },
        { name: "Heiße Milch / mit Honig", price: "2,50 / 3,80 €" },
        { name: "Zitrone natur (heiß / kalt)", price: "3,80 €" },
        { name: "… mit Honig", price: "4,80 €" },
        { name: "Chai Latte", price: "3,90 €" },
        { name: "Aroma-Shot", desc: "Vanille, Karamell, Kokos oder Haselnuss", price: "1,00 €" }
      ]},
      { title: "Tee im Kännchen", note: "Alle Sorten 4,90 €", items: [
        { name: "Samowar Spezial", price: "4,90 €" },
        { name: "Klassisch", desc: "Darjeeling, Mönchs Tee, Englische Mischung, Earl Grey, Jasmin", price: "4,90 €" },
        { name: "Aromatisiert & Kräuter", desc: "Wildkirsche, Vanille, Kamille, Früchtetee, Grüner Tee", price: "4,90 €" },
        { name: "Rooibos", desc: "Karamell, Vanille oder Orange-Chili", price: "4,90 €" },
        { name: "Frischer Pfefferminztee", price: "4,90 €" },
        { name: "Frischer Ingwertee", price: "4,90 €" }
      ]},
      { title: "Eis-Getränke", items: [
        { name: "Eisschokolade", desc: "Vanilleeis, Schokoladeneis, Kakao, Sahne", price: "5,50 €" },
        { name: "Eiskaffee", desc: "Vanilleeis, Kaffee, Sahne", price: "5,50 €" }
      ]},
      { title: "Cocktails", items: [
        { name: "Bacardi Cocktail", desc: "Weißer Rum, Grenadine, Zitronensaft", price: "6,90 €" },
        { name: "Aperol Spritz", desc: "Aperol, Prosecco, Soda", price: "6,90 €" },
        { name: "Hugo", desc: "Holunder, Prosecco, Soda", price: "6,90 €" },
        { name: "Ramazzotti Rosato", desc: "Ramazzotti Rosato, Prosecco, Tonic Water", price: "6,90 €" },
        { name: "Granatapfel Spritz", desc: "Grenadine, Prosecco, Soda", price: "6,90 €" },
        { name: "Lillet Berry", desc: "Lillet Rosé, Prosecco, Wild Berry", price: "6,90 €" }
      ]},
      { title: "Cocktails ohne Alkohol", items: [
        { name: "Samowar Cocktail", desc: "Orangensaft, Kirschsaft, Zitronensaft, Soda", price: "6,50 €" },
        { name: "Mojito (alkoholfrei)", desc: "Minze, brauner Zucker, Limettensaft, Ginger Ale", price: "6,50 €" },
        { name: "Granatapfel Virgin", desc: "Granatapfel, Sprite, Soda", price: "6,50 €" }
      ]},
      { title: "Biere", note: "0,2 l / 0,3 l", items: [
        { name: "Reissdorf Kölsch vom Fass", price: "2,10 / 3,10 €" },
        { name: "Schuss", price: "2,50 / 3,30 €" },
        { name: "Alster", price: "2,50 / 3,30 €" },
        { name: "Radler", price: "2,50 / 3,30 €" },
        { name: "Kölsch-Cola", z: "1,9", price: "2,50 / 3,30 €" },
        { name: "Altenmünster", price: "0,5 l 4,50 €" },
        { name: "Weizenbier hell / dunkel", price: "0,5 l 4,80 €" },
        { name: "Beck's", price: "0,33 l 3,80 €" },
        { name: "Malzbier", price: "0,33 l 3,80 €" },
        { name: "Beck's alkoholfrei", price: "0,33 l 3,80 €" },
        { name: "Weizen alkoholfrei", price: "0,5 l 4,80 €" }
      ]},
      { title: "Wein", note: "0,2 l", items: [
        { name: "Chardonnay", desc: "Italien, trocken", price: "5,10 €" },
        { name: "Pinot Grigio", desc: "Italien, trocken", price: "5,10 €" },
        { name: "Riesling", desc: "Deutschland, trocken", price: "5,80 €" },
        { name: "Weißweinschorle", price: "4,60 €" },
        { name: "Rosé Chiaretto", desc: "Italien, leicht", price: "5,50 €" },
        { name: "Piccolo", price: "5,80 €" },
        { name: "Merlot", desc: "Italien, trocken", price: "5,10 €" },
        { name: "Montepulciano", desc: "Italien, trocken", price: "5,10 €" },
        { name: "Primitivo", desc: "Italien, halbtrocken", price: "5,90 €" }
      ]},
      { title: "Longdrinks", items: [
        { name: "Cuba Libre", price: "5,20 €" },
        { name: "Whisky Cola", z: "1,9", price: "5,20 €" },
        { name: "Whisky Orangensaft", price: "5,20 €" },
        { name: "Wodka Lemon / Orangensaft / Tonic", price: "5,20 €" },
        { name: "Gin Tonic / Gin Lemon", price: "5,20 €" },
        { name: "Campari Soda / Orangensaft", price: "5,20 €" }
      ]},
      { title: "Aperitifs, Digestifs & Spirituosen", note: "2 cl", items: [
        { name: "Amaretto, Campari, Baileys, Ramazzotti", price: "4,20 €" },
        { name: "Jägermeister", price: "3,80 €" },
        { name: "Martini", price: "5 cl 4,80 €" },
        { name: "Metaxa, Johnnie Walker, Ballantine's", price: "5,20 €" },
        { name: "Wodka Moskovskaya, Gin, Rum, Grappa, Sambuca", price: "3,90 €" }
      ]},
      { title: "Heißgetränke mit Alkohol", items: [
        { name: "Irish Coffee", desc: "mit Whisky", price: "5,50 €" },
        { name: "Kaffee Florio", desc: "mit Amaretto", price: "5,50 €" },
        { name: "Russische Schokolade", desc: "mit Rum", price: "5,50 €" },
        { name: "Rum Grog", price: "4,80 €" }
      ]}
    ],
    legend: "1 mit Farbstoff · 3 mit Antioxidationsmittel · 9 koffeinhaltig · 10 chininhaltig · 11 Süßungsmittel · 12 Phenylalaninquelle"
  }
];
