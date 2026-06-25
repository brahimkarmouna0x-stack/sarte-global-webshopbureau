import type {
  LandingFAQItem,
  LandingFeaturesContent,
  LandingFinalCtaContent,
  LandingHeroContent,
  LandingWhyContent,
} from "./landing-nieuwe-website";

const PROJECT_TYPE = "Webshop design";

export const DESIGN_PROJECT_TYPE = PROJECT_TYPE;

export const DESIGN_META = {
  path: "/webshop-design",
  title: "Webshop Design & UX/UI E-commerce Ontwerp | Webshop Bureau",
  description:
    "Uniek en conversiegericht webshop design door Webshop Bureau. Wij ontwerpen pixel-perfecte Shopify & WooCommerce storefronts met een focus op mobile UX en checkout optimalisatie.",
  keywords: [
    "webshop design",
    "webshop ontwerpen",
    "e-commerce design",
    "shopify design",
    "woocommerce design",
    "ux ui design webshop",
    "conversiegericht webshop ontwerp",
    "Sarte Global",
  ],
  ogAlt: "Webshop Design & UX/UI E-commerce Ontwerp · Webshop Bureau",
} as const;

export const DESIGN_HERO = {
  eyebrow: "Webshop Design · UX/UI E-commerce",
  badge: "Conversiegericht design · Nu 3 plekken beschikbaar",
  titleLead: "Webshop design dat bezoekers",
  titleEm: "verleidt tot kopen.",
  sub: "Een succesvolle webshop begint bij een doordacht design. Webshop Bureau ontwerpt unieke, gebruiksvriendelijke en pixel-perfecte storefronts in Figma die naadloos aansluiten op jouw merk en de conversie maximaliseren.",
  primaryCta: "Webshop Design Aanvragen",
  secondaryCta: { label: "Bekijk ons proces", href: "#proces" },
  rating: { score: "4,9", label: "Gemiddeld 4,9 / 5 uit 100+ reviews" },
  pills: [
    { label: "Mobile-first design" },
    { label: "Figma-prototypes" },
    { label: "Conversiegerichte checkout" },
    { label: "Unieke branding" },
  ],
  trust: [
    "150+ designs & shops opgeleverd",
    "E-commerce UX/UI specialisten",
    "Conversiegericht ontworpen",
    "Naadloze developer overdracht",
  ],
  benefits: [
    "Ontworpen voor maximale conversie",
    "Mobile-first en duimvriendelijk",
    "Unieke merkbeleving",
    "Figma interactief prototype",
  ],
} as const satisfies LandingHeroContent;

export const DESIGN_WHY = {
  eyebrow: "Waarom professioneel design",
  titleLead: "Eerste indruk bepaalt direct",
  titleEm: "de verkoopcijfers.",
  lead: "Binnen 0,05 seconden vormt een bezoeker een oordeel over jouw webshop. Is het design onduidelijk of de navigatie rommelig, dan klikt de klant direct weg naar de concurrent. Een professioneel, doordacht e-commerce design straalt betrouwbaarheid uit en leidt de klant soepel naar de kassa.",
  media: {
    image: "/images/company-img.png",
    alt: "E-commerce designers werken aan een Figma webshop prototype.",
    caption: "Webshop Bureau · Design studio",
    tag: "UX/UI Designers",
  },
  proof: [
    "Conversiegericht UX-ontwerp",
    "Figma-prototyping en feedback",
    "Custom styling & interactieve elementen",
  ],
  pillars: [
    {
      iconName: "mobile",
      title: "Mobile-First Focus",
      description:
        "Meer dan 80% van de consumenten shopt via mobiel. Wij ontwerpen speciaal voor de duim-navigatie en compacte schermen.",
    },
    {
      iconName: "cursor",
      title: "Conversie-Architectuur",
      description:
        "Strategische plaatsing van USP's, duidelijke call-to-action knoppen en een gestroomlijnde product- en filterstructuur.",
    },
    {
      iconName: "spark",
      title: "Figma Prototyping",
      description:
        "Klik zelf door het interactieve webshop-ontwerp heen om de winkelervaring te testen voordat we starten met coderen.",
    },
    {
      iconName: "layers",
      title: "Uniek & Merk-eigen",
      description:
        "Geen dertien-in-een-dozijn templates. Wij vertalen jouw merkidentiteit naar een onderscheidende storefront.",
    },
    {
      iconName: "shield",
      title: "Checkout Optimalisatie",
      description:
        "Minimale stappen en duidelijke betaalopties in het afrekenproces om de kans op winkelwagenverlaters te minimaliseren.",
    },
  ],
  paragraphs: [
    "Webshop design draait om meer dan mooie plaatjes. Het is een psychologische reis: hoe leid je een bezoeker die via Google of social media binnenkomt, soepel naar een succesvolle transactie? Elk detail, van de kleur van de bestelknop tot de hiërarchie op de productpagina, telt.",
    "Bij Webshop Bureau combineren we esthetiek met conversie-data. We ontwerpen een pixel-perfecte ervaring in Figma rond jouw specifieke doelgroep en assortiment. We ontwerpen voor groeiende merken in heel Nederland.",
  ],
} as const satisfies LandingWhyContent;

export const DESIGN_FEATURES = {
  eyebrow: "Wat we ontwerpen",
  titleLead: "Elk detail geoptimaliseerd",
  titleEm: "voor de transactie.",
  sub: "Onze e-commerce designers ontwerpen elk aspect van de winkelervaring om verkoopdrempels weg te nemen.",
  features: [
    {
      key: "convert",
      iconName: "cart",
      title: "Productpagina layout",
      description:
        "Duidelijke productfoto's, heldere prijsweergave, prominente winkelwagenknoppen en overtuigende USP's.",
      stat: { value: "+28%", label: "gemiddelde conversie" },
    },
    {
      key: "mobile",
      iconName: "mobile",
      title: "Mobile checkout",
      description:
        "Een superieure mobiele betaalervaring met grote knoppen, express checkout opties (Apple Pay) en minimale invoervelden.",
      stat: { value: "100%", label: "mobile-first" },
    },
    {
      key: "speed",
      iconName: "lightning",
      title: "Navigatie & filters",
      description:
        "Intuïtieve productcategorieën, slimme zoekbalken en filteropties waarmee klanten binnen drie klikken hun product vinden.",
      stat: { value: "< 3 clicks", label: "naar product" },
    },
    {
      key: "secure",
      iconName: "shield",
      title: "Trust building",
      description:
        "Strategische integratie van review-sterren, keurmerken en veilige betaalicoontjes om het vertrouwen te winnen.",
      stat: { value: "98%", label: "consumentvertrouwen" },
    },
    {
      key: "manage",
      iconName: "layers",
      title: "Figma design system",
      description:
        "Een compleet design-systeem met kleurenpaletten, typografie en knoppen voor consistentie en makkelijke doorontwikkeling.",
      stat: { value: "UI Kit", label: "inbegrepen" },
    },
    {
      key: "seo",
      iconName: "search",
      title: "UX voor zoekmachines",
      description:
        "We ontwerpen met een schone sitemap-hiërarchie en logische heading-structuur voor optimale Google-indexering.",
      stat: { value: "Google-friendly", label: "UX" },
    },
  ],
} as const satisfies LandingFeaturesContent;

export const DESIGN_FAQ = [
  {
    question: "Wat kost het ontwerpen van een webshop?",
    answer:
      "De investering hangt af van het aantal unieke pagina-templates (bijv. homepage, categoriepagina, productpagina, checkout) en de complexiteit van de gewenste branding. We leveren zowel designs voor startende merken als complete custom design systemen voor enterprise webshops. Vraag gerust een offerte aan.",
  },
  {
    question: "Ontwerpen jullie in Figma?",
    answer:
      "Ja. Figma is de industrie-standaard voor UX/UI design. Hierin maken we de wireframes en de definitieve visuele ontwerpen. Je kunt live meekijken, feedback achterlaten en het interactieve prototype testen op je mobiel of desktop.",
  },
  {
    question: "Kunnen jullie het design ook technisch bouwen?",
    answer:
      "Zeker. Webshop Bureau is een full-service e-commerce bureau. Nadat je 100% tevreden bent met het Figma-ontwerp, kunnen onze ontwikkelaars het pixel-perfect coderen in Shopify (Liquid) of WooCommerce (WordPress).",
    },
  {
    question: "Waarom is mobile-first design zo belangrijk voor webshops?",
    answer:
      "Omdat gemiddeld 70% tot 85% van alle e-commerce bezoekers je webshop op hun mobiel bekijkt. Als de knoppen te klein zijn, de tekst onleesbaar is of de navigatie niet werkt met één hand, verlies je direct omzet. Daarom ontwerpen we mobile-first.",
  },
  {
    question: "Houden jullie ook rekening met mijn bestaande merkidentiteit?",
    answer:
      "Ja, absoluut. We kunnen een bestaande huisstijl (logo, kleuren, lettertypen) vertalen naar een modern e-commerce jasje, of we ontwerpen een compleet nieuwe merkidentiteit en design-systeem vanaf nul.",
  },
  {
    question: "Wat is het verschil tussen een wireframe en een UI-design?",
    answer:
      "Een wireframe is een zwart-wit schets van de indeling en structuur van de pagina (waar komt de knop, waar de foto?). Zodra we de structuur hebben goedgekeurd, maken we het UI-design (User Interface). Hierin voegen we kleuren, afbeeldingen, typografie en de exacte styling toe.",
  },
] as const satisfies readonly LandingFAQItem[];

export const DESIGN_FINAL_CTA = {
  eyebrow: "Klaar voor een uniek design",
  titleLead: "Start jouw webshop design",
  titleEm: "vandaag nog.",
  sub: "Vertel ons over jouw merk en assortiment. Binnen één werkdag ontvang je een helder voorstel voor een conversiegericht webshop-ontwerp op maat.",
  urgency: "Nog 3 projectplekken beschikbaar deze maand",
  points: [
    "Offerte binnen 1 werkdag",
    "Interactief Figma prototype",
    "Ontworpen door senior e-commerce designers",
  ],
  projectType: PROJECT_TYPE,
} as const satisfies LandingFinalCtaContent;
