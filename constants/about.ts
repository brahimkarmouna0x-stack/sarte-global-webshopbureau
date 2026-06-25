import type { AboutCompanyContent } from "@/types";

export const ABOUT_COMPANY = {
  eyebrow: "Over Webshop Bureau",
  brand: "Webshop Bureau",
  titleLead: "is dé specialist voor",
  titleEm: "webshops",
  titleTail: "die maximaal converteren.",
  mediaImage: "/images/company-img.webp",
  mediaAlt:
    "Binnen bij Webshop Bureau — onze werkplek waar professionele, moderne webshops worden gebouwd voor ondernemers en bedrijven in Nederland.",
  mediaCaption: "Webshop Bureau · Nederland",
  lead:
    "Webshop Bureau is de gespecialiseerde e-commerce divisie van Sarte Global. Wij bouwen professionele, moderne en responsive webshops voor ondernemers en bedrijven in Nederland, met een focus op conversie, high-end design en sterke SEO.",
  paragraphs: [
    "Webshop Bureau is opgericht met één duidelijk doel: e-commerce successen bouwen voor Nederlandse MKB-bedrijven. Onze ervaren Shopify & WooCommerce designers en developers werken vanaf dag één nauw samen met onze SEO-strategen — geen overdrachten, geen verborgen kosten, alleen webshops die direct verkopen.",
    "Naast webshop development verzorgt ons bureau webshop design, e-commerce optimalisatie en structureel onderhoud. Eé partner voor jouw online winkel die met je meegroeit en jouw marges beschermt.",
  ],
  pillars: [
    {
      title: "Senior E-commerce Specialisten",
      description:
        "Elk project wordt geleid door ervaren Shopify & WooCommerce experts en conversion strategen — geen junioren die op jouw kosten moeten leren.",
    },
    {
      title: "Alles-in-één Team",
      description:
        "Bij ons zitten strategie, design en development in hetzelfde team. Dit betekent sneller schakelen en een naadloze afstemming.",
    },
    {
      title: "Marge- en ROI-gericht",
      description:
        "We ontwerpen met het oog op conversie en transacties. We optimaliseren de afrekenflow om jouw verkoopcijfers te maximaliseren.",
    },
    {
      title: "Razendsnel & SEO-geoptimaliseerd",
      description:
        "Elke shop krijgt een perfecte Core Web Vitals score en wordt direct technisch SEO-klaar opgeleverd voor Google.",
    },
  ],
  metrics: [
    { value: "150+", label: "Webshops live" },
    { value: "98%", label: "Klanttevredenheid" },
    { value: "3 wk", label: "Gemiddelde oplevering" },
    { value: "NL", label: "Actief in heel Nederland" },
  ],
  badge: "WEBSHOP BUREAU · E-COMMERCE EXPERTS · NEDERLAND",
  ctaLabel: "Vraag offerte aan",
  ctaHref: "/offerte-aanvragen",
  secondaryLabel: "Lees ons verhaal",
  secondaryHref: "/over-ons",
} as const satisfies AboutCompanyContent;
