import type { Metadata } from "next";
import Link from "next/link";

import { FAQAccordion } from "@/components/landing/FAQAccordion";
import { LandingCases } from "@/components/landing/LandingCases";
import { LandingLocalSeo } from "@/components/landing/LandingLocalSeo";
import { LandingWhyStats } from "@/components/landing/LandingWhyStats";
import { LandingFeaturesSlider } from "@/components/landing/LandingFeaturesSlider";
import { LandingFinalCTA } from "@/components/landing/LandingFinalCTA";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingProcess } from "@/components/landing/LandingProcess";
import { LandingTrustStats } from "@/components/landing/LandingTrustStats";
import { LandingWhy } from "@/components/landing/LandingWhy";
import { ProjectsSection } from "@/components/projects/projects-section";
import { PricingSchema } from "@/components/pricing/PricingSchema";
import { PricingSection } from "@/components/pricing/PricingSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedMarquee } from "@/components/sections/TrustedMarquee";
import { Container } from "@/components/ui/Container";
import {
  MAINTENANCE_FAQ,
  MAINTENANCE_FEATURES,
  MAINTENANCE_FINAL_CTA,
  MAINTENANCE_HERO,
  MAINTENANCE_META,
  MAINTENANCE_PROJECT_TYPE,
  MAINTENANCE_WHY,
} from "@/constants/webshop-onderhoud";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLandingMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildLandingMetadata(MAINTENANCE_META);

const SERVICE_NAME = "Webshop Onderhoud";

const SERVICE_JSON_LD = buildServiceSchema({
  path: MAINTENANCE_META.path,
  name: SERVICE_NAME,
  description: MAINTENANCE_META.description,
  offerCatalogName: "Onderdelen van webshop onderhoud",
  offers: MAINTENANCE_WHY.pillars,
});

const BREADCRUMB_JSON_LD = buildBreadcrumbSchema(SERVICE_NAME, MAINTENANCE_META.path);
const FAQ_JSON_LD = buildFaqSchema(MAINTENANCE_FAQ);

export default function WebshopOnderhoudPage() {
  return (
    <main className="wlm" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <PricingSchema serviceSlug="ecommerce" emitFaq={false} />

      {/* 01 — Hero */}
      <LandingHero content={MAINTENANCE_HERO} projectType={MAINTENANCE_PROJECT_TYPE} />

      {/* 02 — Trust & social proof */}
      <TrustedMarquee />
      <LandingTrustStats />

      {/* 02b — Waarom kiezen voor ons */}
      <LandingWhyStats />

      {/* 03 — Waarom onderhoud */}
      <LandingWhy content={MAINTENANCE_WHY} />

      {/* 04 — Werkwijze */}
      <LandingProcess />

      {/* 05 — Features / Onze aanpak */}
      <LandingFeaturesSlider content={MAINTENANCE_FEATURES} />

      {/* 06 — Portfolio */}
      <LandingCases />
      <ProjectsSection />

      {/* 07 — Pakketten */}
      <PricingSection defaultServiceSlug="ecommerce" />

      {/* 08 — Testimonials */}
      <Testimonials />

      {/* 09 — Veelgestelde vragen */}
      <FAQAccordion items={MAINTENANCE_FAQ} />

      {/* Werkzaam in heel Nederland */}
      <LandingLocalSeo serviceLabel="Webshop onderhoud" />

      {/* 10 — Final CTA met formulier */}
      <LandingFinalCTA content={MAINTENANCE_FINAL_CTA} />

      {/* Interne links */}
      <section className="lp-related" aria-label="Meer over Webshop Bureau">
        <Container>
          <nav className="lp-related__nav" aria-label="Gerelateerde pagina's">
            <Link href="/">Home</Link>
            <Link href="/webshop-laten-maken">Webshop laten maken</Link>
            <Link href="/shopify-bureau">Shopify Bureau</Link>
            <Link href="/woocommerce-bureau">WooCommerce Bureau</Link>
            <Link href="/webshop-optimalisatie">Webshop Optimalisatie</Link>
            <Link href="/cases">Portfolio</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </Container>
      </section>
    </main>
  );
}
