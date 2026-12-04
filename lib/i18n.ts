export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken.netlify.app").replace(/\/$/, "");

const nl = {
  meta: {
    title: "Huurbaken – Wij kopen uw verhuurde woning of pand direct",
    description:
      "Verhuurd vastgoed verkopen zonder makelaar, zonder gedoe en met de huurders erin? Huurbaken doet binnen 48 uur een vrijblijvend bod.",
    siteName: "Huurbaken",
  },
  nav: {
    how: "Hoe het werkt",
    why: "Waarom Huurbaken",
    about: "Over ons",
    faq: "Veelgestelde vragen",
    cta: "Vraag een bod aan",
    menu: "Menu",
    close: "Sluiten",
    language: "Taal",
    skip: "Direct naar de inhoud",
    mainNav: "Hoofdmenu",
    mobileNav: "Mobiel menu",
    home: "Huurbaken – naar de homepage",
  },
  hero: {
    eyebrow: "Wij kopen verhuurd vastgoed",
    title: "Uw verhuurde pand verkopen? Wij kopen het direct.",
    lead:
      "Geen makelaar, geen bezichtigingen en geen leegstand. Huurbaken koopt woningen en panden mét de huurders erin, rechtstreeks van de eigenaar. Wij kopen in heel Nederland.",
    bullets: [
      "Vrijblijvend bod binnen 48 uur",
      "Geen makelaarskosten of verborgen kosten",
      "Huurders blijven gewoon wonen",
    ],
    formTitle: "Ontvang uw vrijblijvende bod",
    formSub: "Laat uw gegevens achter. Wij bellen of mailen u binnen één werkdag.",
    note: "Testwebsite – gebruik uitsluitend testgegevens.",
    skylineAlt: "Illustratie van verhuurde grachtenpanden met een baken van licht",
    statsLabel: "Kerncijfers",
  },
  stats: [
    { value: "48 uur", label: "tot uw eerste bod" },
    { value: "0%", label: "makelaarskosten" },
    { value: "100%", label: "huurders blijven zitten" },
    { value: "30 dagen", label: "mogelijk tot de notaris" },
  ],
  why: {
    eyebrow: "Waarom Huurbaken",
    title: "Verhuurd vastgoed verkopen hoeft niet ingewikkeld te zijn",
    lead: "Particuliere verhuurders kennen de zorgen: stijgende regels, onderhoud, leegstand bij verkoop. Wij nemen die weg.",
    items: [
      {
        title: "Verkopen met huurders erin",
        text: "U hoeft niemand te laten vertrekken. Wij nemen de huurovereenkomsten over zoals ze zijn.",
      },
      {
        title: "Eén aanspreekpunt",
        text: "Eén vast contactpersoon begeleidt u van eerste gesprek tot sleuteloverdracht.",
      },
      {
        title: "Een eerlijk, helder bod",
        text: "Wij baseren ons bod op huuropbrengst, onderhoudsstaat en locatie, en leggen uit hoe wij rekenen.",
      },
      {
        title: "Zekerheid en snelheid",
        text: "Geen financieringsvoorbehoud-gedoe en geen maandenlange verkooptrajecten. U bepaalt de datum.",
      },
    ],
  },
  how: {
    eyebrow: "Hoe het werkt",
    title: "In vier stappen van aanvraag naar notaris",
    steps: [
      {
        title: "Laat uw gegevens achter",
        text: "Vul het korte formulier in. Het kost twee minuten en verplicht u tot niets.",
      },
      {
        title: "Wij bekijken uw pand",
        text: "Binnen één werkdag nemen wij contact op en beoordelen het pand, de huurcontracten en de locatie.",
      },
      {
        title: "U ontvangt een bod",
        text: "Binnen 48 uur ontvangt u een persoonlijk, schriftelijk en vrijblijvend bod.",
      },
      {
        title: "Naar de notaris",
        text: "Akkoord? Dan regelen wij de overdracht. U kiest de datum, wij betalen de notariskosten.",
      },
    ],
  },
  types: {
    eyebrow: "Wat wij kopen",
    title: "Van één appartement tot een volledig woonblok",
    items: [
      { title: "Verhuurde woningen", text: "Appartementen, rijtjeshuizen en vrijstaande woningen met een lopende huurovereenkomst." },
      { title: "Woongebouwen", text: "Complete panden met meerdere huurders, van een bovenwoning tot een blok met 40 eenheden." },
      { title: "Gemengd vastgoed", text: "Panden met woningen en een bedrijfsruimte of winkel op de begane grond." },
      { title: "Portefeuilles", text: "Meerdere verhuurde objecten ineens verkopen? Wij kopen ook complete portefeuilles." },
    ],
  },
  faq: {
    eyebrow: "Veelgestelde vragen",
    title: "Antwoord op wat verhuurders ons vragen",
    items: [
      {
        q: "Moet mijn pand leeg zijn om te verkopen?",
        a: "Nee. Wij kopen uw pand mét de huurders erin. De huurovereenkomsten gaan over naar Huurbaken en de huurders merken weinig van de verkoop.",
      },
      {
        q: "Waar kopen jullie vastgoed?",
        a: "In heel Nederland, van Groningen tot Maastricht. Huurbaken is een Duits bedrijf met een eigen kantoor in Amsterdam en een vast aanspreekpunt per regio.",
      },
      {
        q: "Wat kost het mij om een bod aan te vragen?",
        a: "Niets. Het bod is gratis en vrijblijvend. Bij verkoop rekent Huurbaken geen makelaarscourtage en geen verborgen kosten.",
      },
      {
        q: "Hoe bepaalt Huurbaken de prijs?",
        a: "Wij kijken naar de huuropbrengst, de onderhoudsstaat, de ligging en de looptijd van de huurcontracten. U ontvangt een schriftelijke toelichting bij ons bod.",
      },
      {
        q: "Hoe snel kan de verkoop rond zijn?",
        a: "Als u dat wilt binnen 30 dagen. Wilt u meer tijd, dan plannen wij de overdracht op de datum die u uitkomt.",
      },
      {
        q: "Wat als er nog een hypotheek op het pand zit?",
        a: "Dat is gebruikelijk. De hypotheek wordt bij de overdracht afgelost uit de koopsom. Wij stemmen dit af met uw bank en de notaris.",
      },
      {
        q: "Wat gebeurt er met mijn gegevens?",
        a: "Wij gebruiken uw gegevens uitsluitend om contact met u op te nemen over uw pand. Lees meer in ons privacybeleid.",
      },
    ],
  },
  cta: {
    title: "Benieuwd wat uw verhuurde pand waard is?",
    text: "Laat uw gegevens achter en ontvang binnen 48 uur een vrijblijvend bod.",
    button: "Vraag een bod aan",
  },
  form: {
    title: "Vraag uw vrijblijvende bod aan",
    sub: "Hoe meer wij weten, hoe scherper ons bod. Velden met * zijn verplicht.",
    name: "Naam *",
    namePh: "Uw volledige naam",
    email: "E-mailadres *",
    emailPh: "naam@voorbeeld.nl",
    phone: "Telefoonnummer *",
    phonePh: "06 12 34 56 78",
    city: "Plaats van het pand *",
    cityPh: "Bijv. Utrecht",
    address: "Adres van het pand",
    addressPh: "Straat en huisnummer",
    propertyType: "Soort pand",
    propertyTypes: {
      "": "Maak een keuze",
      apartment: "Appartement",
      house: "Woonhuis",
      building: "Woongebouw",
      mixed: "Gemengd (wonen en bedrijf)",
      portfolio: "Portefeuille (meerdere objecten)",
    },
    units: "Aantal verhuurde eenheden",
    unitsPh: "Bijv. 1",
    message: "Opmerkingen",
    messagePh: "Bijvoorbeeld de huidige huur, onderhoud of wanneer u wilt verkopen",
    consent:
      "Ik ga ermee akkoord dat Huurbaken mijn gegevens gebruikt om contact met mij op te nemen. Zie het privacybeleid.",
    submit: "Verstuur mijn aanvraag",
    sending: "Bezig met versturen...",
    successTitle: "Bedankt, wij hebben uw aanvraag ontvangen!",
    successText: "Een medewerker neemt binnen één werkdag telefonisch of per e-mail contact met u op.",
    another: "Nog een pand aanmelden",
    serverError: "Er ging iets mis bij het versturen. Probeer het later opnieuw.",
    errors: {
      required: "Dit veld is verplicht.",
      email: "Vul een geldig e-mailadres in.",
      phone: "Vul een geldig telefoonnummer in.",
      consent: "Geef toestemming om uw aanvraag te kunnen versturen.",
      units: "Vul een getal in.",
    },
    privacyLink: "privacybeleid",
    testNote: "Dit is een testwebsite. Gebruik uitsluitend testgegevens.",
  },
  about: {
    title: "Over Huurbaken",
    description: "Huurbaken koopt verhuurde woningen en panden direct van eigenaren in heel Nederland. Lees hoe wij werken en wat wij beloven.",
    lead: "Huurbaken is een Duitse vastgoedkoper die vanuit een eigen kantoor in Amsterdam verhuurde woningen en gebouwen rechtstreeks van eigenaren koopt, in heel Nederland. Dit is een fictief bedrijf voor een bouwopdracht.",
    sections: [
      {
        title: "Waarom 'Huurbaken'?",
        text: "Een baken is een lichtpunt dat u de weg wijst. Dat willen wij zijn voor verhuurders die willen stoppen of hun vermogen anders willen inzetten: een vast punt in een ingewikkelde markt. Het huis met het licht in ons logo staat daarvoor.",
      },
      {
        title: "Hoe wij werken",
        text: "Wij kopen voor onze eigen portefeuille. Daarom beslissen wij snel, zonder tussenpartijen, en kunnen wij u een vaste datum voor de overdracht toezeggen. Wij blijven verhuurder: huurders houden hun contract, hun huurprijs en hun vaste aanspreekpunt.",
      },
      {
        title: "Onze beloftes",
        text: "Wij zijn helder over onze berekening, doen geen druk en laten u altijd rustig rekenen. Een bod is vrijblijvend, ook als wij al aan de telefoon waren.",
      },
    ],
    values: [
      { title: "Helder", text: "Geen kleine lettertjes. Wij leggen uit hoe ons bod tot stand komt." },
      { title: "Snel", text: "Binnen 48 uur een bod en op uw tempo naar de notaris." },
      { title: "Zorgvuldig", text: "Voor eigenaren én voor huurders. Niemand hoeft zich zorgen te maken." },
    ],
  },
  privacy: {
    title: "Privacybeleid",
    description: "Welke gegevens Huurbaken vraagt, waarvoor wij ze gebruiken, hoe lang wij ze bewaren en welke rechten u heeft.",
    updated: "Laatst bijgewerkt: december 2026",
    intro: "Dit is een testwebsite van een fictief bedrijf. Er worden geen echte aanvragen verwerkt. Hieronder staat hoe een echte versie met uw gegevens om zou gaan.",
    sections: [
      { title: "Welke gegevens wij vragen", text: "Naam, e-mailadres, telefoonnummer, de plaats en eventueel het adres en soort van uw pand, en uw opmerkingen." },
      { title: "Waarvoor wij ze gebruiken", text: "Uitsluitend om contact met u op te nemen over uw pand en om u een bod te doen. Wij verkopen uw gegevens niet." },
      { title: "Hoe lang wij ze bewaren", text: "Niet langer dan nodig: maximaal 12 maanden na uw laatste contact, tenzij de wet langer bewaren vereist." },
      { title: "Uw rechten", text: "U kunt uw gegevens inzien, laten corrigeren of laten verwijderen. Stuur daarvoor een e-mail naar privacy@huurbaken.example." },
    ],
  },
  contactPage: {
    title: "Vraag uw bod aan",
    description: "Vul het formulier in en ontvang binnen 48 uur een vrijblijvend bod op uw verhuurde woning of pand. Zonder makelaar, huurders blijven zitten.",
    lead: "Vul het formulier in en ontvang binnen 48 uur een vrijblijvend bod van Huurbaken.",
    sideTitle: "Liever eerst even bellen?",
    sideText: "Dit is een testwebsite, dus onderstaande gegevens zijn fictief.",
    hours: "Ma t/m vr, 09:00 – 17:30",
  },
  footer: {
    tagline: "Wij kopen verhuurd vastgoed, direct van de eigenaar.",
    company: "Bedrijf",
    legal: "Juridisch",
    privacy: "Privacybeleid",
    companyInfo: "Bedrijfsgegevens (Impressum)",
    rights: "Alle rechten voorbehouden.",
    fictional: "Fictief bedrijf, gemaakt voor een bouwopdracht.",
    address: "Kantoor Nederland: Voorbeeldstraat 12, 1012 AB Amsterdam. Huurbaken GmbH, gevestigd in Berlijn, Duitsland.",
  },
  companyInfo: {
    title: "Bedrijfsgegevens (Impressum)",
    description: "Bedrijfsgegevens van Huurbaken GmbH (fictief): Duitse vennootschap in Berlijn met een kantoor in Amsterdam. Handelsregister, KvK-vestiging en btw-nummer.",
    intro: "Huurbaken is een fictief bedrijf voor een bouwopdracht. Alle gegevens hieronder zijn voorbeeldgegevens; zo zouden het verplichte Duitse impressum en de Nederlandse vestigingsgegevens van een echte versie eruitzien.",
    rows: [
      { label: "Bedrijf", value: "Huurbaken GmbH" },
      { label: "Statutaire zetel", value: "Musterstraße 12, 10117 Berlin, Duitsland" },
      { label: "Kantoor Nederland", value: "Voorbeeldstraat 12, 1012 AB Amsterdam" },
      { label: "Directeur", value: "Max Mustermann" },
      { label: "Handelsregister", value: "Amtsgericht Charlottenburg, HRB 000000 (voorbeeld)" },
      { label: "KvK-nummer vestiging Nederland", value: "00000000 (voorbeeld)" },
      { label: "Btw-identificatienummer", value: "DE000000000 (voorbeeld)" },
      { label: "Telefoon", value: "+31 20 123 4567" },
      { label: "E-mail", value: "hallo@huurbaken.example" },
    ],
  },
  notFound: {
    title: "Pagina niet gevonden",
    text: "Deze pagina bestaat niet (meer).",
    back: "Terug naar de homepage",
  },
};

export type Dict = typeof nl;

const en: Dict = {
  meta: {
    title: "Huurbaken – We buy your rented home or building directly",
    description:
      "Selling rental property without an agent, without the hassle and with the tenants in place? Huurbaken makes a no-obligation offer within 48 hours.",
    siteName: "Huurbaken",
  },
  nav: {
    how: "How it works",
    why: "Why Huurbaken",
    about: "About us",
    faq: "FAQ",
    cta: "Get an offer",
    menu: "Menu",
    close: "Close",
    language: "Language",
    skip: "Skip to content",
    mainNav: "Main menu",
    mobileNav: "Mobile menu",
    home: "Huurbaken – go to the homepage",
  },
  hero: {
    eyebrow: "We buy rented property",
    title: "Selling your rented property? We buy it directly.",
    lead:
      "No agent, no viewings and no vacancy. Huurbaken buys homes and buildings with the tenants in place, straight from the owner. We buy throughout the Netherlands.",
    bullets: [
      "No-obligation offer within 48 hours",
      "No agent fees or hidden costs",
      "Tenants simply stay in their home",
    ],
    formTitle: "Get your no-obligation offer",
    formSub: "Leave your details. We will call or email you within one working day.",
    note: "Test website – please use test data only.",
    skylineAlt: "Illustration of gabled rental houses with a beacon light",
    statsLabel: "Key facts",
  },
  stats: [
    { value: "48 hours", label: "to your first offer" },
    { value: "0%", label: "agent fees" },
    { value: "100%", label: "tenants stay in place" },
    { value: "30 days", label: "to the notary, if you wish" },
  ],
  why: {
    eyebrow: "Why Huurbaken",
    title: "Selling rented property does not have to be complicated",
    lead: "Private landlords know the worries: tightening rules, maintenance, vacancy when selling. We take those away.",
    items: [
      {
        title: "Sell with tenants in place",
        text: "Nobody has to move out. We take over the lease agreements exactly as they are.",
      },
      {
        title: "One point of contact",
        text: "One dedicated contact guides you from the first conversation to the handover of the keys.",
      },
      {
        title: "A fair, clear offer",
        text: "Our offer is based on rental income, condition and location, and we explain how we calculate it.",
      },
      {
        title: "Certainty and speed",
        text: "No financing conditions and no months-long sales process. You choose the date.",
      },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "From enquiry to notary in four steps",
    steps: [
      {
        title: "Leave your details",
        text: "Fill in the short form. It takes two minutes and commits you to nothing.",
      },
      {
        title: "We review your property",
        text: "Within one working day we get in touch and review the property, the leases and the location.",
      },
      {
        title: "You receive an offer",
        text: "Within 48 hours you get a personal, written, no-obligation offer.",
      },
      {
        title: "On to the notary",
        text: "Happy with it? We arrange the transfer. You pick the date, we pay the notary fees.",
      },
    ],
  },
  types: {
    eyebrow: "What we buy",
    title: "From a single flat to a complete apartment block",
    items: [
      { title: "Rented homes", text: "Flats, terraced houses and detached homes with a running lease." },
      { title: "Residential buildings", text: "Whole buildings with several tenants, from an upstairs flat to a block of 40 units." },
      { title: "Mixed-use property", text: "Buildings with homes and a business unit or shop on the ground floor." },
      { title: "Portfolios", text: "Selling several rented properties at once? We also buy complete portfolios." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Answers to what landlords ask us",
    items: [
      {
        q: "Does my property have to be empty to sell?",
        a: "No. We buy your property with the tenants in place. The leases transfer to Huurbaken and tenants hardly notice the sale.",
      },
      {
        q: "Where do you buy property?",
        a: "Throughout the Netherlands, from Groningen to Maastricht. Huurbaken is a German company with its own office in Amsterdam and a dedicated contact for each region, and you can speak Dutch or English with us.",
      },
      {
        q: "What does it cost me to request an offer?",
        a: "Nothing. The offer is free and non-binding. When you sell, Huurbaken charges no agent commission and no hidden costs.",
      },
      {
        q: "How does Huurbaken set the price?",
        a: "We look at rental income, condition, location and the remaining term of the leases. You receive a written explanation with our offer.",
      },
      {
        q: "How quickly can the sale be completed?",
        a: "Within 30 days if you want. If you need more time, we schedule the transfer on a date that suits you.",
      },
      {
        q: "What if there is still a mortgage on the property?",
        a: "That is common. The mortgage is repaid from the purchase price at transfer. We coordinate this with your bank and the notary.",
      },
      {
        q: "What happens to my data?",
        a: "We only use your data to contact you about your property. Read more in our privacy policy.",
      },
    ],
  },
  cta: {
    title: "Curious what your rented property is worth?",
    text: "Leave your details and receive a no-obligation offer within 48 hours.",
    button: "Get an offer",
  },
  form: {
    title: "Request your no-obligation offer",
    sub: "The more we know, the sharper our offer. Fields marked * are required.",
    name: "Name *",
    namePh: "Your full name",
    email: "Email address *",
    emailPh: "name@example.com",
    phone: "Phone number *",
    phonePh: "+31 6 12 34 56 78",
    city: "City of the property *",
    cityPh: "e.g. Utrecht",
    address: "Property address",
    addressPh: "Street and house number",
    propertyType: "Type of property",
    propertyTypes: {
      "": "Please choose",
      apartment: "Apartment",
      house: "House",
      building: "Residential building",
      mixed: "Mixed use (residential and commercial)",
      portfolio: "Portfolio (several properties)",
    },
    units: "Number of rented units",
    unitsPh: "e.g. 1",
    message: "Comments",
    messagePh: "For example current rent, maintenance or when you would like to sell",
    consent:
      "I agree that Huurbaken may use my details to contact me. See the privacy policy.",
    submit: "Send my request",
    sending: "Sending...",
    successTitle: "Thank you, we have received your request!",
    successText: "A team member will contact you by phone or email within one working day.",
    another: "Submit another property",
    serverError: "Something went wrong while sending. Please try again later.",
    errors: {
      required: "This field is required.",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid phone number.",
      consent: "Please give consent so we can send your request.",
      units: "Please enter a number.",
    },
    privacyLink: "privacy policy",
    testNote: "This is a test website. Please use test data only.",
  },
  about: {
    title: "About Huurbaken",
    description: "Huurbaken buys rented homes and buildings directly from owners throughout the Netherlands. Read how we work and what we promise.",
    lead: "Huurbaken is a German property buyer that, from its own office in Amsterdam, purchases rented homes and buildings directly from owners throughout the Netherlands. This is a fictional company created for a build challenge.",
    sections: [
      {
        title: "Why 'Huurbaken'?",
        text: "A baken is a beacon: a point of light that shows the way. That is what we want to be for landlords who want to stop or put their capital to work elsewhere: a fixed point in a complicated market. The house with the light in our logo stands for that.",
      },
      {
        title: "How we work",
        text: "We buy for our own portfolio. That is why we decide quickly, without middlemen, and can commit to a fixed transfer date. We stay landlords: tenants keep their lease, their rent and a dedicated contact.",
      },
      {
        title: "Our promises",
        text: "We are transparent about our calculation, we do not pressure you and we always let you take your time. An offer is non-binding, even if we have already spoken on the phone.",
      },
    ],
    values: [
      { title: "Clear", text: "No small print. We explain how our offer comes about." },
      { title: "Fast", text: "An offer within 48 hours and to the notary at your pace." },
      { title: "Careful", text: "For owners and tenants alike. Nobody needs to worry." },
    ],
  },
  privacy: {
    title: "Privacy policy",
    description: "What data Huurbaken asks for, what we use it for, how long we keep it and what your rights are.",
    updated: "Last updated: December 2026",
    intro: "This is a test website of a fictional company. No real enquiries are processed. Below is how a real version would handle your data.",
    sections: [
      { title: "What we ask for", text: "Name, email address, phone number, the city and optionally the address and type of your property, and your comments." },
      { title: "What we use it for", text: "Only to contact you about your property and to make you an offer. We do not sell your data." },
      { title: "How long we keep it", text: "No longer than necessary: at most 12 months after your last contact, unless the law requires longer." },
      { title: "Your rights", text: "You can access, correct or delete your data. Email privacy@huurbaken.example to do so." },
    ],
  },
  contactPage: {
    title: "Request your offer",
    description: "Fill in the form and receive a no-obligation offer for your rented home or building within 48 hours. No agent, tenants stay in place.",
    lead: "Fill in the form and receive a no-obligation offer from Huurbaken within 48 hours.",
    sideTitle: "Prefer to call first?",
    sideText: "This is a test website, so the details below are fictional.",
    hours: "Mon–Fri, 09:00 – 17:30",
  },
  footer: {
    tagline: "We buy rented property, directly from the owner.",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy policy",
    companyInfo: "Company details (Impressum)",
    rights: "All rights reserved.",
    fictional: "Fictional company, created for a build challenge.",
    address: "Netherlands office: Voorbeeldstraat 12, 1012 AB Amsterdam. Huurbaken GmbH, registered in Berlin, Germany.",
  },
  companyInfo: {
    title: "Company details (Impressum)",
    description: "Company details of Huurbaken GmbH (fictional): a German company registered in Berlin with an office in Amsterdam. Commercial register, Dutch KvK branch and VAT ID.",
    intro: "Huurbaken is a fictional company created for a build challenge. All details below are placeholders; this is how the mandatory German legal notice and Dutch branch details of a real version would look.",
    rows: [
      { label: "Company", value: "Huurbaken GmbH" },
      { label: "Registered office", value: "Musterstraße 12, 10117 Berlin, Germany" },
      { label: "Netherlands office", value: "Voorbeeldstraat 12, 1012 AB Amsterdam" },
      { label: "Managing director", value: "Max Mustermann" },
      { label: "Commercial register", value: "Amtsgericht Charlottenburg, HRB 000000 (placeholder)" },
      { label: "Dutch branch (KvK)", value: "00000000 (placeholder)" },
      { label: "VAT ID", value: "DE000000000 (placeholder)" },
      { label: "Phone", value: "+31 20 123 4567" },
      { label: "Email", value: "hallo@huurbaken.example" },
    ],
  },
  notFound: {
    title: "Page not found",
    text: "This page does not exist (anymore).",
    back: "Back to the homepage",
  },
};

export const dictionaries: Record<Locale, Dict> = { nl, en };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

/** Canonical URL plus nl/en/x-default alternates for a page path such as "/contact" ("" = home). */
export function pageAlternates(locale: Locale, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: { nl: `/nl${path}`, en: `/en${path}`, "x-default": `/nl${path}` },
  };
}
