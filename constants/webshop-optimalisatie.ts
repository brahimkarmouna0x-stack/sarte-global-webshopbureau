import type {
  LandingFAQItem,
  LandingFeaturesContent,
  LandingFinalCtaContent,
  LandingHeroContent,
  LandingWhyContent,
} from "./landing-nieuwe-website";

const PROJECT_TYPE = "Webshop optimalisatie";

export const OPTIMIZATION_PROJECT_TYPE = PROJECT_TYPE;

export const OPTIMIZATION_META = {
  path: "/webshop-optimalisatie",
  title: "Webshop Optimalisatie & E-commerce SEO | Webshop Bureau",
  description:
    "Verhoog de omzet van jouw webshop. Technische e-commerce SEO, conversieoptimalisatie (CRO), Google Merchant Center optimalisatie en razendsnelle checkouts. Vraag een gratis audit aan.",
  keywords: [
    "webshop optimalisatie",
    "e-commerce seo",
    "webshop conversie optimalisatie",
    "cro specialist",
    "google merchant center optimalisatie",
    "shopify seo",
    "woocommerce seo",
    "Sarte Global",
  ],
  ogAlt: "Webshop Optimalisatie & E-commerce SEO · Webshop Bureau",
} as const;

export const OPTIMIZATION_HERO = {
  eyebrow: "Webshop Optimalisatie · E-commerce SEO",
  badge: "E-commerce SEO · Nu 3 plekken beschikbaar",
  titleLead: "Webshop optimalisatie die",
  titleEm: "direct voor meer omzet zorgt.",
  sub: "Webshop Bureau verbetert je vindbaarheid in Google en optimaliseert de checkout flow. Technische e-commerce SEO, Google Shopping feeds en gerichte conversie optimalisatie (CRO) voor maximale marge.",
  primaryCta: "Gratis Webshop Audit",
  secondaryCta: { label: "Bekijk onze aanpak", href: "#proces" },
  rating: { score: "4,9", label: "Gemiddeld 4,9 / 5 uit 100+ reviews" },
  pills: [
    { label: "Hogere conversieratio" },
    { label: "Google Shopping feeds" },
    { label: "Core Web Vitals snelheid" },
    { label: "Product Schema markup" },
  ],
  trust: [
    "150+ webshops geoptimaliseerd",
    "E-commerce specialisten",
    "Data-driven & resultaatgericht",
    "Maandelijkse rapportage",
  ],
  benefits: [
    "Producten beter vindbaar in Google",
    "Minder afgebroken winkelwagens",
    "Snellere laadtijden op mobiel",
    "Geoptimaliseerde productfeeds",
  ],
} as const satisfies LandingHeroContent;

export const OPTIMIZATION_WHY = {
  eyebrow: "Waarom optimalisatie",
  titleLead: "Bezoekers aantrekken is één,",
  titleEm: "ze laten kopen is de kunst.",
  lead: "Adverteren en SEO brengen verkeer naar je webshop, maar als je checkout traag is of je productpagina's onduidelijk zijn, lekt je marketingbudget direct weg. Webshop optimalisatie (SEO + CRO) dicht deze gaten en verhoogt je conversiepercentage structureel.",
  media: {
    image: "/images/company-img.png",
    alt: "E-commerce specialisten analyseren conversie data en Google Shopping feeds.",
    caption: "Webshop Bureau · CRO & SEO",
    tag: "E-commerce specialisten",
  },
  proof: [
    "E-commerce SEO & Product feeds",
    "Conversieoptimalisatie (CRO)",
    "Transparante rapportages en dashboards",
  ],
  pillars: [
    {
      iconName: "gauge",
      title: "Core Web Vitals Snelheid",
      description:
        "Een vertraging van 1 seconde kan je conversie met 7% verlagen. Wij maken jouw Shopify of WooCommerce shop razendsnel.",
    },
    {
      iconName: "spark",
      title: "Product Schema & Rich Snippets",
      description:
        "Voeg prijs, voorraad en review-sterren direct toe in de Google zoekresultaten om je CTR met 30% te verhogen.",
    },
    {
      iconName: "search",
      title: "Google Shopping Optimalisatie",
      description:
        "Optimaliseren van producttitels, categorieën en afbeeldingen in Google Merchant Center voor rendabelere advertenties.",
    },
    {
      iconName: "layers",
      title: "Conversiegerichte Checkout",
      description:
        "We analyseren waar bezoekers afhaken in de winkelwagen en vereenvoudigen de stappen om direct meer omzet te genereren.",
    },
    {
      iconName: "chart",
      title: "E-commerce Dashboards",
      description:
        "Maandelijks inzicht in omzet, conversiepercentage, gemiddelde bestelwaarde (AOV) en organische Google posities.",
    },
  ],
  paragraphs: [
    "Webshop optimalisatie combineert e-commerce SEO met conversieoptimalisatie. We zorgen dat je producten beter vindbaar zijn in Google en dat een groter percentage van je bezoekers daadwerkelijk een bestelling plaatst.",
    "Bij Webshop Bureau werken we data-gedreven. We analyseren het gedrag van je bezoekers, passen gerichte verbeteringen toe en meten het effect direct in je omzetcijfers. We helpen webshops in heel Nederland om hun rendement te maximaliseren.",
  ],
} as const satisfies LandingWhyContent;

export const OPTIMIZATION_FEATURES = {
  eyebrow: "Onze aanpak",
  titleLead: "Alles voor een optimaal",
  titleEm: "renderende webshop.",
  sub: "Onze e-commerce specialisten pakken de technische prestaties en de gebruikerservaring van je webshop aan.",
  features: [
    {
      key: "speed",
      iconName: "lightning",
      title: "Core Web Vitals Snelheid",
      description:
        "Razendsnelle product- en collectiepagina's die mobiele shoppers vasthouden en je SEO versterken.",
      stat: { value: "0,8s", label: "laadtijd" },
    },
    {
      key: "seo",
      iconName: "gauge",
      title: "E-commerce SEO Audit",
      description:
        "Grondige audit van indexering, dubbele content, canonical tags en de structuur van product- en categoriepagina's.",
      stat: { value: "100/100", label: "techniek" },
    },
    {
      key: "convert",
      iconName: "spark",
      title: "Conversie-optimalisatie (CRO)",
      description:
        "A/B-testen en UX-verbeteringen om je afrekenproces te stroomlijnen en drempels voor kopers weg te nemen.",
      stat: { value: "+18%", label: "gemiddelde conversie" },
    },
    {
      key: "manage",
      iconName: "search",
      title: "Merchant Center Optimalisatie",
      description:
        "Correcte inrichting en optimalisatie van je XML productfeed voor maximale organische en betaalde vindbaarheid in Google Shopping.",
      stat: { value: "100%", label: "feed kwaliteit" },
    },
    {
      key: "secure",
      iconName: "shield",
      title: "Rich Product Snippets",
      description:
        "Structured data en JSON-LD schema markup die prijs, reviews en voorraad tonen in Google zoekresultaten.",
      stat: { value: "Rich Results", label: "geactiveerd" },
    },
    {
      key: "mobile",
      iconName: "chart",
      title: "Maandelijkse E-commerce KPI's",
      description:
        "Helder dashboard met prestaties, omzetgroei, SEO rankings en bruikbare e-commerce adviezen.",
      stat: { value: "KPI's", label: "realtime" },
    },
  ],
} as const satisfies LandingFeaturesContent;

export const OPTIMIZATION_FAQ = [
  {
    question: "Wat kost het optimaliseren van een webshop?",
    answer:
      "De investering hangt af van de grootte van de shop, het aantal producten en het huidige conversiepercentage. We bieden eenmalige optimalisatiepakketten en maandelijks e-commerce support. Je ontvangt altijd een transparant voorstel met een duidelijke scope.",
  },
  {
    question: "Wat levert conversieoptimalisatie (CRO) mij op?",
    answer:
      "Met CRO stijgt het percentage bezoekers dat koopt. Als je conversiepercentage stijgt van 1,5% naar 2%, betekent dit 33% meer bestellingen uit exact hetzelfde aantal bezoekers — wat je marketingkosten per sale aanzienlijk verlaagt.",
  },
  {
    question: "Doen jullie ook de inrichting van Google Shopping?",
    answer:
      "Ja. Wij optimaliseren de product feed in het Google Merchant Center. We verbeteren producttitels, afbeeldingen en kenmerken, zodat je advertenties en gratis Shopping-vermeldingen beter presteren.",
  },
  {
    question: "Welke e-commerce platformen optimaliseren jullie?",
    answer:
      "Wij zijn gespecialiseerd in Shopify en WooCommerce (WordPress). We kennen de technische SEO-instellingen, database optimalisaties en code-optimalisaties van deze platformen door en door.",
  },
  {
    question: "Hoe snel zie ik resultaat van webshop SEO?",
    answer:
      "Technische verbeteringen en feed optimalisaties in Merchant Center kunnen al binnen enkele weken tot betere resultaten leiden. Grotere stijgingen in organische Google rankings duren meestal 3 tot 6 maanden, waarna het effect cumulatief toeneemt.",
  },
  {
    question: "Hoe meten jullie het resultaat?",
    answer:
      "We configureren Google Analytics 4 (GA4) e-commerce tracking en koppelen dit aan een overzichtelijk dashboard. Hierin volg je live je omzet, conversiepercentage, gemiddelde bestelwaarde en de bronnen waar je kopers vandaan komen.",
  },
] as const satisfies readonly LandingFAQItem[];

export const OPTIMIZATION_FINAL_CTA = {
  eyebrow: "Klaar voor meer omzet",
  titleLead: "Optimaliseer jouw webshop",
  titleEm: "vandaag nog.",
  sub: "Stuur ons je webshop URL. Binnen één werkdag ontvang je een gratis en vrijblijvende e-commerce optimalisatiescan met directe verbeterpunten.",
  urgency: "Nog 4 gratis scans beschikbaar deze week",
  points: [
    "Ontvang gratis audit binnen 24 uur",
    "Concrete verbeterpunten voor SEO & CRO",
    "Geleid door e-commerce experts",
  ],
  projectType: PROJECT_TYPE,
} as const satisfies LandingFinalCtaContent;
