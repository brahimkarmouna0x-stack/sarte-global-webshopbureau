import type { Metadata } from "next";

import { PageHero } from "@/components/page/PageHero";
import { ProjectsSection } from "@/components/projects/projects-section";
import { CallToAction } from "@/components/sections/CallToAction";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Testimonials } from "@/components/sections/Testimonials";

const PAGE_TITLE = "E-commerce Cases & Projecten | Webshop Bureau";
const PAGE_DESC =
  "Ontdek de high-converting Shopify & WooCommerce webshops ontwikkeld door Webshop Bureau. Bekijk geselecteerde cases van onze e-commerce projecten.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: "/cases" },
  keywords: [
    "e-commerce cases",
    "webshop voorbeelden",
    "shopify portfolio",
    "woocommerce portfolio",
    "webdesign portfolio",
    "Sarte Global cases",
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: "/cases",
    type: "website",
    images: [{ url: "/images/company-img.png", width: 1200, height: 800, alt: PAGE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
};

const HERO = {
  icon: "layers" as const,
  eyebrow: "Cases · Portfolio",
  titleLead: "E-commerce projecten",
  titleEm: "waar we trots op zijn.",
  intro:
    "Bekijk een selectie van succesvolle webshops en digitale e-commerce ervaringen die we hebben ontworpen en gebouwd.",
  align: "center" as const,
};

export default function CasesPage() {
  return (
    <main className="work-page" id="top">
      <PageHero content={HERO} id="work-h" />
      <ProjectsSection />
      <ImpactStats />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
