import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "@/components/landing/FAQAccordion";
import { LandingLocalSeo } from "@/components/landing/LandingLocalSeo";
import { PricingSchema } from "@/components/pricing/PricingSchema";
import { PricingSection } from "@/components/pricing/PricingSection";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceFeatures } from "@/components/services/ServiceFeatures";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceRelatedProjects } from "@/components/services/ServiceRelatedProjects";
import { ServiceResults } from "@/components/services/ServiceResults";
import { ServiceTech } from "@/components/services/ServiceTech";
import { ServiceWhyUs } from "@/components/services/ServiceWhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { SERVICE_FAQ, SERVICES, SITE } from "@/constants";

const SITE_URL = SITE.url;
const SLUG = "ecommerce-bureau";

export const metadata: Metadata = {
  title: "E-commerce Bureau Nederland | Sarte Global",
  description:
    "Enterprise e-commerce oplossingen door E-commerce Bureau Sarte Global. Shopify Plus & WooCommerce experts voor grootschalige webshop migraties, koppelingen en strategie.",
  alternates: { canonical: "/ecommerce-bureau" },
  keywords: [
    "e-commerce bureau",
    "ecommerce agency",
    "shopify plus experts",
    "webshop migratie",
    "erp koppeling webshop",
    "ecommerce specialist",
    "Sarte Global",
  ],
  openGraph: {
    title: "E-commerce Bureau Nederland | Enterprise Solutions",
    description:
      "Shopify Plus & WooCommerce experts voor grootschalige webshop migraties, koppelingen en e-commerce strategie.",
    url: "/ecommerce-bureau",
    type: "website",
    images: [{ url: "/images/company-img.png", width: 1200, height: 800, alt: "E-commerce Bureau" }],
  },
};

export default function EcommerceBureauPage() {
  const service = SERVICES.find((s) => s.slug === SLUG);
  if (!service) {
    notFound();
    return null;
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.tagline,
    url: `${SITE_URL}/${SLUG}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Netherlands" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} - aanbod`,
      itemListElement: service.features.map((feature) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: feature.title,
          description: feature.description,
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: service.name,
        item: `${SITE_URL}/${SLUG}`,
      },
    ],
  };

  return (
    <main className="service-page" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PricingSchema serviceSlug="ecommerce" />

      {/* 01 — Premium Hero */}
      <ServicePageHero service={service} />

      {/* 02 — Features / Wat je krijgt */}
      <ServiceFeatures features={service.features} />

      {/* 03 — Waarom kiezen bedrijven voor ons */}
      <ServiceWhyUs />

      {/* 04 — Ons Proces (timeline) */}
      <ServiceProcess steps={service.process} />

      {/* 05 — Technologieën */}
      <ServiceTech techIds={service.techIds} />

      {/* 06 — Resultaten voor klanten */}
      <ServiceResults />

      {/* 07 — Portfolio / Recente projecten */}
      <ServiceRelatedProjects
        categories={service.relatedCategories}
        serviceName={service.name}
      />

      {/* 08 — Pakketten & Prijzen */}
      <PricingSection defaultServiceSlug="ecommerce" />

      {/* 09 — Testimonials */}
      <Testimonials />

      {/* 10 — Veelgestelde vragen */}
      <FAQAccordion items={SERVICE_FAQ} />

      {/* 11 — Werkzaam in heel Nederland */}
      <LandingLocalSeo serviceLabel={service.name} />

      {/* 12 — Final CTA */}
      <ServiceCTA copy={service.cta} />

      {/* Interne links */}
      <section className="lp-related" aria-label="Meer over Webshop Bureau">
        <Container>
          <nav className="lp-related__nav" aria-label="Gerelateerde pagina's">
            <Link href="/">Home</Link>
            <Link href="/webshop-laten-maken">Webshop laten maken</Link>
            <Link href="/shopify-bureau">Shopify Bureau</Link>
            <Link href="/woocommerce-bureau">WooCommerce Bureau</Link>
            <Link href="/webshop-design">Webshop Design</Link>
            <Link href="/webshop-optimalisatie">Webshop Optimalisatie</Link>
            <Link href="/webshop-onderhoud">Webshop Onderhoud</Link>
            <Link href="/cases">Portfolio</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </Container>
      </section>
    </main>
  );
}
