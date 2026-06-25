import type {
  LandingFAQItem,
  LandingFeaturesContent,
  LandingFinalCtaContent,
  LandingHeroContent,
  LandingWhyContent,
} from "./landing-nieuwe-website";

const PROJECT_TYPE = "Webshop onderhoud";

export const MAINTENANCE_PROJECT_TYPE = PROJECT_TYPE;

export const MAINTENANCE_META = {
  path: "/webshop-onderhoud",
  title: "Webshop Onderhoud & Support | Webshop Bureau",
  description:
    "Professioneel WooCommerce & Shopify onderhoud. Dagelijkse back-ups, 24/7 checkout-monitoring, beveiligingsupdates en snelle developer support.",
  keywords: [
    "webshop onderhoud",
    "shopify onderhoud",
    "woocommerce onderhoud",
    "e-commerce support",
    "webshop updates",
    "checkout monitoring",
    "webshop beveiliging",
    "Sarte Global",
  ],
  ogAlt: "Webshop Onderhoud & Support · Webshop Bureau",
} as const;

export const MAINTENANCE_HERO = {
  eyebrow: "Webshop Onderhoud · Support",
  badge: "Webshop support · Actieve monitoring",
  titleLead: "Webshop onderhoud voor",
  titleEm: "veilig en zorgeloos verkopen.",
  sub: "Webshop Bureau houdt je Shopify of WooCommerce webshop up-to-date, snel en veilig. Wij monitoren de checkout 24/7 en grijpen direct in bij storingen.",
  primaryCta: "Onderhoudsplan Aanvragen",
  secondaryCta: { label: "Bekijk onze support", href: "#proces" },
  rating: { score: "4,9", label: "Gemiddeld 4,9 / 5 uit 100+ reviews" },
  pills: [
    { label: "24/7 checkout-check" },
    { label: "Gecontroleerde updates" },
    { label: "Snelle developer support" },
    { label: "Maandelijks opzegbaar" },
  ],
  trust: [
    "150+ webshops in beheer",
    "24/7 monitoring",
    "Gespecialiseerd in e-commerce",
    "Maandelijks opzegbaar",
  ],
  benefits: [
    "Checkout- & betaalmonitoring",
    "Gecontroleerde plugin- & thema-updates",
    "Uptime- & snelheidsbewaking",
    "Vaste e-commerce developer",
  ],
} as const satisfies LandingHeroContent;

export const MAINTENANCE_WHY = {
  eyebrow: "Waarom onderhoud",
  titleLead: "Een haperende checkout kost",
  titleEm: "direct klanten en omzet.",
  lead: "In tegenstelling tot gewone websites, draait een webshop om transacties. Als een betaling faalt, de winkelwagen hapert of een update de productfilters breekt, verlies je direct geld. Proactief onderhoud en monitoring voorkomen dat er omzet weglekt.",
  media: {
    image: "/images/company-img.png",
    alt: "E-commerce developers monitoren de checkout flow van een webshop.",
    caption: "Webshop Bureau · Support",
    tag: "Onderhoud & Support",
  },
  proof: [
    "24/7 Uptime & checkout checks",
    "Veilige updates in testomgeving",
    "Direct contact met e-commerce experts",
  ],
  pillars: [
    {
      iconName: "shield",
      title: "Checkout- & Betaalmonitoring",
      description:
        "Wij testen automatisch en doorlopend of de winkelwagen en de betalingen (iDEAL, creditcard) vlekkeloos functioneren.",
    },
    {
      iconName: "layers",
      title: "Gecontroleerde Updates",
      description:
        "WooCommerce of Shopify updates testen we eerst in een afgeschermde staging-omgeving voordat we ze live zetten op je webshop.",
    },
    {
      iconName: "gauge",
      title: "Uptime & Snelheid",
      description:
        "We monitoren de laadsnelheid van je productpagina's en grijpen direct in als de laadtijden oplopen.",
    },
    {
      iconName: "cpu",
      title: "E-commerce Integraties",
      description:
        "Support bij eventuele storingen in koppelingen met Sendcloud, Moneybird, Exact of andere externe API's.",
    },
    {
      iconName: "chart",
      title: "Directe Developer Hulp",
      description:
        "Bij spoed of snelle aanpassingen heb je direct contact met een ervaren developer die jouw webshop van binnen en buiten kent.",
    },
  ],
  paragraphs: [
    "Professioneel webshop onderhoud biedt zekerheid. Wij waken over de techniek en de uptime, zodat jouw webshop altijd klaar is om bestellingen te ontvangen.",
    "Bij Webshop Bureau nemen we het volledige beheer uit handen. We onderhouden e-commerce platformen voor groeiende webshops in heel Nederland, met flexibele plannen en korte communicatielijnen.",
  ],
} as const satisfies LandingWhyContent;

export const MAINTENANCE_FEATURES = {
  eyebrow: "Wat we doen",
  titleLead: "Alles om jouw e-commerce",
  titleEm: "zorgeloos online te houden.",
  sub: "Onze onderhoudsabonnementen zijn speciaal ontworpen voor de strenge eisen van online winkels.",
  features: [
    {
      key: "secure",
      iconName: "shield",
      title: "Beveiliging & Back-ups",
      description:
        "Firewalls, malware-scans en dagelijkse offsite back-ups van database en orders voor snel herstel.",
      stat: { value: "24/7", label: "beveiligd" },
    },
    {
      key: "manage",
      iconName: "layers",
      title: "Veilige Staging-Updates",
      description:
        "Updates van WooCommerce plugins of Shopify apps worden eerst getest op een kopie van je webshop.",
      stat: { value: "0", label: "risico" },
    },
    {
      key: "speed",
      iconName: "lightning",
      title: "Checkout Monitoring",
      description:
        "Geautomatiseerde checks van de winkelwagenflow en iDEAL-betalingen om uitval direct op te sporen.",
      stat: { value: "100%", label: "actief" },
    },
    {
      key: "convert",
      iconName: "cursor",
      title: "Developer Support",
      description:
        "Snel doorvoeren van aanpassingen, installeren van nieuwe pixels, of het configureren van nieuwe apps.",
      stat: { value: "binnen 1", label: "werkdag" },
    },
    {
      key: "seo",
      iconName: "gauge",
      title: "Snelheid & Uptime",
      description:
        "Uptime checks elke minuut en doorlopende monitoring van Core Web Vitals prestaties.",
      stat: { value: "99,99%", label: "uptime" },
    },
    {
      key: "mobile",
      iconName: "chart",
      title: "Maandelijkse Rapportage",
      description:
        "Overzicht van de prestaties, uitgevoerde updates, beveiligingsstatus en e-commerce aanbevelingen.",
      stat: { value: "maandelijks", label: "rapport" },
    },
  ],
} as const satisfies LandingFeaturesContent;

export const MAINTENANCE_FAQ = [
  {
    question: "Wat kost webshop onderhoud?",
    answer:
      "Onze plannen starten met een vast maandtarief dat is afgestemd op de grootte van jouw webshop en het aantal benodigde supporturen. We werken met maandelijks opzegbare abonnementen.",
  },
  {
    question: "Onderhouden jullie ook webshops die jullie niet zelf gebouwd hebben?",
    answer:
      "Ja. We voeren eerst een eenmalige nulmeting en security audit uit om eventuele achterstallige updates of beveiligingsrisico's op te lossen. Vervolgens nemen we de shop in actief beheer.",
  },
  {
    question: "Wat is checkout-monitoring?",
    answer:
      "Checkout-monitoring controleert via geautomatiseerde scripts of het toevoegen van producten aan de winkelwagen en de stappen in de checkout technisch correct verlopen. Mocht er een fout optreden, dan krijgen onze developers direct een melding.",
  },
  {
    question: "Welke e-commerce platformen ondersteunen jullie?",
    answer:
      "Wij ondersteunen Shopify webshops en WooCommerce webshops op WordPress. Onze ontwikkelaars hebben diepgaande kennis van beide platformen.",
  },
  {
    question: "Hoe snel lossen jullie problemen op bij storingen?",
    answer:
      "Bij kritieke problemen, zoals een niet-werkende checkout, hanteren we de hoogste prioriteit. Onze systemen waarschuwen ons direct, waarna we meteen aan de slag gaan om de storing op te lossen.",
  },
  {
    question: "Worden er back-ups gemaakt van mijn bestellingen?",
    answer:
      "Ja. We maken dagelijks (en bij drukke webshops vaker) back-ups van de database. Hierin zijn alle klantgegevens, bestellingen en voorraden veilig opgeslagen op externe cloudservers.",
  },
] as const satisfies readonly LandingFAQItem[];

export const MAINTENANCE_FINAL_CTA = {
  eyebrow: "Zorgeloos online",
  titleLead: "Zekerheid voor jouw webshop",
  titleEm: "begint hier.",
  sub: "Vertel ons over jouw Shopify of WooCommerce webshop. Ontvang binnen 24 uur een voorstel op maat voor onderhoud, updates en support.",
  urgency: "Uptime en checkout-zekerheid vanaf dag één",
  points: [
    "Offerte binnen 1 werkdag",
    "Gespecialiseerd in e-commerce",
    "Maandelijks opzegbaar contract",
  ],
  projectType: PROJECT_TYPE,
} as const satisfies LandingFinalCtaContent;
