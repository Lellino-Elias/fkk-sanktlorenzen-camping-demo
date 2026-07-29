import type { CampsiteConfig } from "../types";

const IMG = "/campsites/fkk-sanktlorenzen";

const fkkSanktlorenzen: CampsiteConfig = {
  name: "Camping FKK Glückliche Freizeit",
  shortName: "Glückliche Freizeit",
  slug: "fkk-sanktlorenzen",
  ort: "St. Lorenzen im Mürztal",
  region: "Steiermark",
  brandKind: "FKK-Verein",
  regionLong: "Mürztal · Steiermark · Österreich",

  heroVariant: "center",

  claim: "Natürlich frei seit über 45 Jahren",
  claimEmphasis: "Natürlich frei",
  emailDetail: "euer sichtgeschütztes Gelände mit dem angrenzenden Badesee",
  intro:
    "Hier legst du mit den Kleidern auch den Alltag ab: ein sichtgeschütztes Gelände in der grünen Steiermark, ein angrenzender Badesee und eine familiäre Gemeinschaft, die seit über 45 Jahren Naturverbundenheit lebt.",

  statement: {
    text: "Bei uns streifst du Stress und Sorgen einfach mit den Kleidern ab.",
    emphasis: "mit den Kleidern ab",
  },

  pillars: [
    {
      title: "Natur & Freiluft",
      text: "Auf rund einem Hektar Grünfläche kannst du am Pool abkühlen, eine Boccia-Runde drehen oder einfach auf der Liegewiese in der Sonne entspannen — alles in der grünen Steiermark, weit weg vom Alltagslärm.",
      image: { src: `${IMG}/gallery-6d1bbd5c6a.webp`, alt: "Vereinsmitglieder entspannen bei Sommerwetter an Picknicktischen unter alten Bäumen auf dem Vereinsgelände" },
    },
    {
      title: "Gelebte Gemeinschaft",
      text: "Im Vereinshaus trifft sich eine bunte Runde zu Spieleabenden und Festen — Pokale und Kinderbilder erzählen von über vier Jahrzehnten Vereinsleben.",
      image: { src: `${IMG}/gallery-73cfca5378.webp`, alt: "Geburtstagsfeier im Vereinshaus mit Sektflasche und Mitgliedern um den gedeckten Tisch" },
    },
    {
      title: "Vereinshaus mit neuer Küche",
      text: "Das Herz des Vereins ist das Vereinshaus mit frisch erneuerter Küche: Kochgelegenheit, Geschirrspüler und gekühlte Getränke zu günstigen Preisen.",
      image: { src: `${IMG}/gallery-a14f1b8557.webp`, alt: "Frisch erneuerte Vereinsküche mit Backofen und Geschirrspüler" },
    },
  ],

  usps: [
    "Sichtgeschütztes Gelände",
    "Angrenzender Badesee",
    "Pool & Liegewiese",
    "Kinder gratis",
    "Tischtennis & Boccia",
    "Seit über 45 Jahren",
  ],

  trust: {
    heading: "Warum Mitglieder seit Jahrzehnten wiederkommen",
    headingEmphasis: "seit Jahrzehnten",
    intro:
      "Ein sichtgeschütztes Gelände, ein angrenzender Badesee und eine familiäre Gemeinschaft, die Naturverbundenheit lebt — hier zählt nicht Status, sondern das gemeinsame Gefühl von Freiheit und Entschleunigung.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-69d3317484.webp`, alt: "Vereinsgelände der Glücklichen Freizeit mit Liegewiese und Bergpanorama im Mürztal" },
  },

  camping: {
    heading: "Auf unserem Vereinsgelände",
    intro:
      "Ein Handtuch, ein Zelt oder der Wohnwagen — mehr brauchst du nicht. Auf rund einem Hektar findest du Pool, Spielplatz, Tischtennis, Boccia und eine gepflegte Vereinsküche.",
    features: [
      {
        title: "Tischtennis & Boccia",
        text: "Fordere jemanden an der Tischtennisplatte heraus, mess dich auf der Boccia-Anlage oder entspann einfach auf der Liegewiese — das Gelände lädt zum aktiven Durchatmen ein.",
        image: { src: `${IMG}/gallery-48c25e1e1e.webp`, alt: "Tischtennisschläger auf dem Netz der Tischtennisplatte mit entspannten Mitgliedern im Vereinsgarten dahinter" },
      },
      {
        title: "Gemeinschaftsgriller",
        text: "Am Gemeinschaftsgriller treffen sich Mitglieder und Gäste zu Grillfesten, Sonnwendfeiern und gemütlichen Abenden im Freien.",
        image: { src: `${IMG}/gallery-ddee624bce.webp`, alt: "Würstel und Rippchen auf dem Gemeinschaftsgriller" },
      },
      {
        title: "Feste & Feiern",
        text: "Ob Steckerlfisch, Osterfeuer oder Sommerfest — bei der Glücklichen Freizeit wird das Vereinsjahr gemeinsam und ungezwungen gefeiert.",
        image: { src: `${IMG}/gallery-8dd444c614.webp`, alt: "Steckerlfisch am offenen Feuer bei einem Vereinsfest" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Mürztal",
    modes: [
      { title: "Mit dem Auto", text: "Über die S6 Mürztal Schnellstraße bis Kapfenberg / St. Lorenzen, danach sind es nur wenige Minuten bis Gassing 7." },
      { title: "Mit der Bahn", text: "Bahnhof Kapfenberg in der Nähe — die letzte Strecke ins Vereinsgelände legst du am besten mit dem Auto zurück." },
      { title: "Einkauf in Reichweite", text: "In rund 200 m erreichst du ein Einkaufscenter mit Supermärkten, Drogerie und Baumarkt." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Gelände",
    headingEmphasis: "Eindrücke",
    intro:
      "Vom Regenbogen über dem Mürztal bis zu geselligen Grillfesten — ein paar Momente aus dem Vereinsleben der Glücklichen Freizeit.",
    tag: "April bis Oktober",
    images: [
      { src: `${IMG}/gallery-27d9950a60.webp`, alt: "Doppelter Regenbogen über dem Vereinsgelände im Mürztal" },
      { src: `${IMG}/gallery-d16485eb3e.webp`, alt: "Neu eingerichtete Vereinsküche mit modernen Schränken und Kühlschränken" },
      { src: `${IMG}/gallery-fc5a243350.webp`, alt: "Gegrillte Rippchen auf dem Gemeinschaftsgriller, Sonnenschirme und Picknicktische im Grünen des Vereinsgeländes" },
    ],
  },

  booking: {
    heading: "Tagesgast oder Mitglied werden?",
    headingEmphasis: "Tagesgast",
    intro:
      "Gäste sind herzlich willkommen — bitte melde dich vorab an, vor allem die Stellplätze sind gefragt. Erreichst du uns nicht direkt, rufen wir gern zurück.",
    pricesArePlaceholder: false,
    priceNote:
      "Tagesgäste € 10 pro Person und Tag (Kinder gratis) · € 10 pro Stellplatz und Tag inkl. Strom · bitte in jedem Fall vorab anmelden.",
    highlight: { title: "Kinder gratis", text: "Kinder sind bei uns kostenlos dabei — ideal für Familien, die Naturverbundenheit früh erleben möchten." },
    categories: [
      { id: "person", label: "Tagesgast pro Person", perNight: 10 },
      { id: "stellplatz", label: "Stellplatz / Tag (inkl. Strom)", perNight: 10 },
    ],
  },

  kontakt: {
    tel: "+43 699 10360228",
    telHref: "tel:+4369910360228",
    mail: "office@fkk-sanktlorenzen.at",
    adresse: "Gassing 7 · 8642 St. Lorenzen im Mürztal · Steiermark",
    coords: { lat: 47.4679767, lng: 15.3491538, approx: true },
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Gelände", href: "#camping" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default fkkSanktlorenzen;
