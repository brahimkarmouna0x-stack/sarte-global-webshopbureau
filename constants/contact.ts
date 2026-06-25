// WhatsApp-nummer (zonder + en zonder spaties). Vervang door uw eigen nummer.
export const WHATSAPP_NUMBER = "+3197010278527" as const;

export const PROJECT_TYPES = [
  "Webshop laten maken",
  "Shopify Bureau",
  "WooCommerce Bureau",
  "Webshop Design",
  "Webshop Optimalisatie",
  "Webshop Onderhoud",
  "E-commerce Bureau",
  "Anders",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

/**
 * Fiverr-style opening sentences per service (Dutch — the active site language).
 * Centralized here so they are easy to translate if i18n is added later.
 * Each is a first-person lead-in ending mid-thought (+trailing space) so the
 * user can keep writing right where the cursor lands.
 */
export const MESSAGE_STARTERS: Record<string, string> = {
  "Webshop laten maken":
    "Ik wil een webshop laten maken om mijn producten online te verkopen. Ik verkoop vooral ",
  "Shopify Bureau":
    "Ik wil een Shopify webshop laten bouwen of optimaliseren door een Shopify specialist. Het gaat om ",
  "WooCommerce Bureau":
    "Ik wil een WooCommerce webshop laten maken of migreren op WordPress. Het gaat om ",
  "Webshop Design":
    "Ik wil een conversiegericht UX/UI design laten ontwerpen voor mijn webshop. Mijn productassortiment is ",
  "Webshop Optimalisatie":
    "Ik wil de vindbaarheid (SEO) of conversie (CRO) van mijn webshop optimaliseren. De webshop draait momenteel op ",
  "Webshop Onderhoud":
    "Ik zoek proactief technisch onderhoud en checkout monitoring voor mijn webshop. De webshop draait op ",
  "E-commerce Bureau":
    "Ik zoek een strategische e-commerce partner voor migratie, ERP-koppelingen of groei. Mijn doelen zijn ",
  "Anders":
    "Ik heb een e-commerce gerelateerde vraag of project en wil graag sparren. Waar het om gaat is ",
};

/** Used when a project type has no specific match (defensive fallback). */
export const GENERIC_MESSAGE_STARTER =
  "Ik wil graag een project bespreken. Wat ik nodig heb is ";

/**
 * Returns the starter sentence for a project type. Empty string when nothing is
 * selected (the field then shows the generic guiding placeholder instead).
 */
export function getMessageStarter(projectType?: string): string {
  if (!projectType) return "";
  return MESSAGE_STARTERS[projectType] ?? GENERIC_MESSAGE_STARTER;
}

export const DIALOG_COPY = {
  eyebrow: "Laten we praten",
  title: "Vraag jouw",
  titleEm: "gratis offerte aan.",
  subtitle:
    "Vul een paar gegevens in en we gaan verder via WhatsApp. We reageren meestal binnen enkele minuten.",
  nameLabel: "Je naam",
  namePlaceholder: "Jan Jansen",
  emailLabel: "E-mailadres",
  emailPlaceholder: "jij@bedrijf.nl",
  projectTypeLabel: "Soort project",
  projectTypePlaceholderOption: "Kies een soort project",
  messageLabel: "Vertel kort over jouw project",
  messagePlaceholder:
    "Een nieuwe webshop voor mijn bedrijf, een website voor mijn diensten, een landingspagina voor een campagne…",
  submitLabel: "Verder via WhatsApp",
  submittingLabel: "WhatsApp wordt geopend…",
  closeLabel: "Sluiten",
  fabLabel: "Chat met ons via WhatsApp",
} as const;
