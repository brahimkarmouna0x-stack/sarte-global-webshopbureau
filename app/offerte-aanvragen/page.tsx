import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactFormWrapper } from "./ContactFormWrapper";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedMarquee } from "@/components/sections/TrustedMarquee";
import { SITE } from "@/constants";

const PAGE_TITLE = "Offerte Aanvragen | Webshop Bureau";
const PAGE_DESC =
  "Vraag binnen 2 minuten een vrijblijvende offerte aan voor je nieuwe webshop. Snelle reactie, conversiegericht ontwerp en duidelijke pricing.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  alternates: { canonical: "/offerte-aanvragen" },
  keywords: [
    "offerte webshop",
    "webshop laten maken offerte",
    "shopify offerte",
    "woocommerce offerte",
    "webshop bouwen kosten",
    "Webshop Bureau offerte",
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: "/offerte-aanvragen",
    type: "website",
    images: [{ url: "/images/company-img.png", width: 1200, height: 800, alt: PAGE_TITLE }],
  },
};

const SITE_URL = SITE.url;

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Offerte Aanvragen",
      item: `${SITE_URL}/offerte-aanvragen`,
    },
  ],
};

export default function OfferteAanvragenPage() {
  return (
    <main className="offerte-page pt-28 pb-16" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />

      <section className="offerte-hero bg-gradient-to-b from-(--color-surface) to-(--color-surface-2) py-10">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Linkerkant: Overtuigingscopy */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-(--color-accent)">
                  Start jouw project
                </span>
                <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,48px)] font-bold leading-[1.05] tracking-[-0.03em] text-(--color-text) mt-2">
                  Vraag een vrijblijvend{" "}
                  <em className="font-normal italic text-(--color-accent)">voorstel</em> aan
                </h1>
              </Reveal>

              <Reveal index={1}>
                <p className="text-base leading-relaxed text-(--color-text-secondary)">
                  Bespreek je e-commerce ambities met onze experts. Binnen één werkdag ontvang je een concreet voorstel op maat voor jouw nieuwe webshop, migratie of optimalisatietraject.
                </p>
              </Reveal>

              {/* Trust punten */}
              <Reveal index={2} className="flex flex-col gap-4 border-t border-(--color-border) pt-6 mt-2">
                <div className="flex items-start gap-3">
                  <span className="text-(--color-accent) text-xl mt-0.5">✓</span>
                  <div>
                    <h3 className="text-sm font-semibold text-(--color-text)">Snelle reactie binnen 1 werkdag</h3>
                    <p className="text-xs text-(--color-text-secondary) mt-0.5">Geen lange wachttijden, direct contact met e-commerce experts.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-(--color-accent) text-xl mt-0.5">✓</span>
                  <div>
                    <h3 className="text-sm font-semibold text-(--color-text)">100% Conversiegericht design</h3>
                    <p className="text-xs text-(--color-text-secondary) mt-0.5">Elk ontwerp is gericht op maximale verkoop en een soepele checkout.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-(--color-accent) text-xl mt-0.5">✓</span>
                  <div>
                    <h3 className="text-sm font-semibold text-(--color-text)">Transparante, vaste tarieven</h3>
                    <p className="text-xs text-(--color-text-secondary) mt-0.5">Vooraf duidelijke prijsafspraken en planning, geen verrassingen achteraf.</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Rechterkant: Formulier */}
            <div className="lg:col-span-7 bg-(--color-surface-2)/50 border border-(--color-border) rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
              <ContactFormWrapper />
            </div>
          </div>
        </Container>
      </section>

      {/* Social proof & testimonials */}
      <TrustedMarquee />
      <div className="mt-8">
        <Testimonials />
      </div>
    </main>
  );
}
