import type {
  FooterColumn,
  HeroContent,
  NavItem,
  NavLink,
  NavMenuSection,
  SiteMeta,
} from "@/types";

import { SERVICES } from "./services";

export const SITE = {
  title: "Webshop Bureau Nederland | E-commerce & Webshop Specialisten",
  description:
    "Webshop laten maken door de experts van Webshop Bureau. Premium Shopify & WooCommerce webshops ontworpen voor maximale conversie en Google SEO resultaat.",
  themeColor: "#0D0D0D",
  brandName: "WEBSHOP BUREAU",
  brandAccent: ".",
  url: "https://webshopbureau.nl",
  name: "Webshop Bureau",
  email: "info@sarteglobal.com",
  // Online-only / nationaal: geen telefoonnummer getoond. Contact loopt via
  // e-mail en WhatsApp. Vul hier pas een nummer in als er een geldig
  // Nederlands telefoonnummer is — leeg laten betekent: geen telefoon in UI/schema.
  phone: "",
} as const satisfies SiteMeta;

export const TRUST_LINE =
  "Webshop Bureau is een dienst van Sarte Global." as const;

/**
 * The e-commerce service pages — single source for the "Services" nav dropdown, the
 * mobile drawer group and the footer "Diensten" column. Keyword-rich labels +
 * canonical routes (all pages exist), so every Diensten link is SEO-relevant.
 */
export const SERVICE_LINKS: readonly NavLink[] = [
  { label: "Website laten maken", href: "/website-laten-maken" },
  { label: "Webshop laten maken", href: "/webshop-laten-maken" },
  { label: "Shopify Bureau", href: "/shopify-bureau" },
  { label: "WooCommerce Bureau", href: "/woocommerce-bureau" },
  { label: "Webshop Design", href: "/webshop-design" },
  { label: "Webshop Optimalisatie", href: "/webshop-optimalisatie" },
  { label: "Webshop Onderhoud", href: "/webshop-onderhoud" },
  { label: "E-commerce Bureau", href: "/ecommerce-bureau" },
  { label: "Webshop Bureau", href: "/webshop-bureau" },
];

/**
 * Service offerings that already have a dedicated keyword landing page. Their
 * /services/[slug] twin would target the exact same primary keyword, so it is
 * 301-redirected (next.config.mjs) and canonicalised to the landing page — one
 * indexable URL per keyword, no cannibalisation. Single source of truth for the
 * redirect targets, the sitemap exclusion, the canonical override on the dynamic
 * service route and the nav de-duplication below.
 */
export const SERVICE_LANDING_PAGE_BY_SLUG = {
  "website-laten-maken": "/website-laten-maken",
  "webshop-laten-maken": "/webshop-laten-maken",
  "shopify-bureau": "/shopify-bureau",
  "woocommerce-bureau": "/woocommerce-bureau",
  "webshop-design": "/webshop-design",
  "webshop-optimalisatie": "/webshop-optimalisatie",
  "webshop-onderhoud": "/webshop-onderhoud",
  "ecommerce-bureau": "/ecommerce-bureau",
  "webshop-bureau": "/webshop-bureau",
} as const;

/**
 * Slugs from SERVICE_LANDING_PAGE_BY_SLUG as a Set. Used to exclude the four
 * keyword-page duplicates from the mega-menu's "Onze diensten" column (so the
 * two columns never list the same service twice) and from the sitemap.
 */
export const SERVICE_SLUGS_WITH_LANDING_PAGE: ReadonlySet<string> = new Set(
  Object.keys(SERVICE_LANDING_PAGE_BY_SLUG),
);

export const SERVICES_NAV: readonly NavLink[] = SERVICES.filter(
  (service) => !SERVICE_SLUGS_WITH_LANDING_PAGE.has(service.slug),
).map((service) => ({
  label: service.name,
  href: service.href,
}));

/**
 * The two titled columns inside the single "Diensten" mega-menu: the keyword
 * landing pages (SERVICE_LINKS) and the broader service catalogue (SERVICES_NAV).
 */
export const NAV_SERVICE_SECTIONS: readonly NavMenuSection[] = [
  { title: "E-commerce & webshops", items: SERVICE_LINKS },
  { title: "Meer diensten", items: SERVICES_NAV },
];

/**
 * Primary nav (explicit, user-defined order). One "Diensten" dropdown that
 * opens a wide mega-menu combining both service lists (see NAV_SERVICE_SECTIONS).
 */
export const NAV_ITEMS: readonly NavItem[] = [
  {
    kind: "link",
    label: "Webshop Bureau",
    href: "/",
    shortLabel: "Webshop Bureau",
  },
  { kind: "link", label: "Prijzen", href: "#pakketten" },
  {
    kind: "dropdown",
    label: "Diensten",
    menuId: "nav-diensten-menu",
    sections: NAV_SERVICE_SECTIONS,
  },
  {
    kind: "link",
    label: "Website Laten Maken",
    href: "/website-laten-maken",
    shortLabel: "Website Laten Maken",
  },
  {
    kind: "link",
    label: "Webshop Laten Maken",
    href: "/webshop-laten-maken",
    shortLabel: "Webshop Laten Maken",
  },
  {
    kind: "link",
    label: "Shopify Bureau",
    href: "/shopify-bureau",
    shortLabel: "Shopify Bureau",
  },
  {
    kind: "link",
    label: "Webshop Onderhoud",
    href: "/webshop-onderhoud",
    shortLabel: "Webshop Onderhoud",
  },
  { kind: "link", label: "Contact", href: "/contact" },
];

export const NAV_CTA = {
  label: "Offerte aanvragen",
  href: "/offerte-aanvragen",
} as const;

export const HERO = {
  eyebrow: "Sarte Global",
  title: [
    {
      words: [
        { text: "Professioneel Webshop Bureau Nederland", italicAccent: true },
      ],
    },
  ],
  subtitle:
    "Ontwerp, ontwikkeling en optimalisatie van high-converting Shopify & WooCommerce webshops voor Nederlandse bedrijven. iDEAL-koppelingen, Google SEO-focus en snelle laadtijden.",
  primaryCta: { label: "Offerte aanvragen", href: "/offerte-aanvragen" },
  secondaryCta: { label: "Bekijk cases", href: "/cases" },
  pricingCta: { label: "Bekijk pakketten", href: "#pakketten" },
  stats: [
    { label: "Conversiegericht design" },
    { label: "Shopify & WooCommerce experts" },
    { label: "Google SEO optimalisatie" },
  ],
  scrollLabel: "Scroll",
  badgeText: "WEBSHOP BUREAU · SARTE GLOBAL · WEBSHOP BUREAU · SARTE GLOBAL · ",
} as const satisfies HeroContent;

export const TRUSTED_LABEL =
  "Vertrouwd door Nederlandse e-commerce merken" as const;

export const TRUSTED_BRANDS = [
  "Meridian",
  "Volta",
  "Claros",
  "Orbis",
  "Fenix",
  "Stratum",
  "Kova",
  "Helion",
] as const satisfies readonly string[];

export const CTA_SECTION = {
  titleLead: "Laat jouw webshop",
  titleEm: "vandaag starten.",
  sub: "Plan een gratis kennismaking van 30 minuten — geen verplichtingen, gewoon een strategisch gesprek met e-commerce experts over jouw webshop en groei.",
  ctaLabel: "Offerte aanvragen",
  ctaHref: "/offerte-aanvragen",
} as const;

export const FOOTER_MISSION =
  "Professionele, moderne webshops voor ondernemers en bedrijven in Nederland. Een dienst van Sarte Global — gebouwd voor maximale e-commerce groei en conversie." as const;

export const FOOTER_COLUMNS = [
  {
    title: "Diensten",
    links: SERVICE_LINKS,
  },
  {
    title: "Bedrijf",
    links: [
      { label: "Over ons", href: "/over-ons" },
      { label: "Cases", href: "/cases" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const satisfies readonly FooterColumn[];

export const NEWSLETTER = {
  title: "De E-commerce Nieuwsbrief",
  description:
    "Eén beknopte e-mail per maand. Praktische tips over Shopify, WooCommerce, SEO en online verkoopgroei.",
  placeholder: "jij@bedrijf.nl",
  buttonLabel: "Inschrijven",
  defaultNote: "Geen spam. Op elk moment uitschrijven.",
  errorNote: "Voer een geldig e-mailadres in.",
  successNote: "Bedankt! Je ontvangt binnenkort onze eerste e-mail.",
} as const;

export const FOOTER_LEGAL = {
  copyright: `© ${new Date().getFullYear()} Webshop Bureau`,
  links: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Voorwaarden", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
} as const;

export const PAYMENT_METHODS_LABEL = "Wij accepteren" as const;

export const PAYMENT_METHODS = [
  { id: "ideal", label: "iDEAL", color: "#CC0066" },
  { id: "visa", label: "Visa", color: "#1A1F71" },
  { id: "mastercard", label: "Mastercard", color: "#EB001B" },
  { id: "paypal", label: "PayPal", color: "#00457C" },
  { id: "stripe", label: "Stripe", color: "#635BFF" },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];

export const COOKIE_COPY = {
  message:
    "We gebruiken een klein aantal cookies om verkeer te begrijpen en deze website te verbeteren.",
  policyLabel: "Lees onze cookieverklaring",
  policyHref: "/cookies",
  declineLabel: "Weigeren",
  acceptLabel: "Accepteren",
  storageKey: "sarte_cookies",
  delayMs: 1200,
} as const;

export * from "./about";
export * from "./new-website";
export * from "./landing-nieuwe-website";
export * from "./wordpress";
export * from "./webshop";
export * from "./woocommerce";
export * from "./shopify";
export * from "./landing-page";
export * from "./webapp";
export * from "./seo-optimalisatie";
export * from "./website-onderhoud";
export * from "./webshop-optimalisatie";
export * from "./webshop-onderhoud";
export * from "./webshop-design";
export * from "./nextjs";
export * from "./pricing";
export * from "./journal";
export * from "./services";
export * from "./team";
export * from "./testimonials";
export * from "./work";
export * from "./process";
export * from "./impact";
export * from "./technologies";
export * from "./hero-projects";
export * from "./hero-stage";
export * from "./local-businesses";
export * from "./webshop-benefits";
export * from "./webshop-platforms";
export * from "./webshop-growth";
