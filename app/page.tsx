import type { Metadata } from "next";

import { AboutCompany } from "@/components/sections/AboutCompany";
import { CallToAction } from "@/components/sections/CallToAction";
import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Journal } from "@/components/sections/Journal";
import { LocalBusinesses } from "@/components/sections/LocalBusinesses";
import { NewWebsiteSeo } from "@/components/sections/NewWebsiteSeo";
import { PricingSchema } from "@/components/pricing/PricingSchema";
import { PricingSection } from "@/components/pricing/PricingSection";
import { ProjectsSection } from "@/components/projects/projects-section";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedMarquee } from "@/components/sections/TrustedMarquee";
import { WebshopBenefits } from "@/components/sections/WebshopBenefits";
import { WebshopGrowth } from "@/components/sections/WebshopGrowth";
import { WebshopPlatforms } from "@/components/sections/WebshopPlatforms";
import { HashScrollOnLoad } from "@/components/ui/HashScrollOnLoad";
import { SITE } from "@/constants";
import { areaServedNL } from "@/lib/seo";

// Title + description are intentionally inherited from the root layout's
// `title.default` (SITE.title) and `description` — setting a plain `title` here
// would re-apply the "%s · Sarte Global" template and duplicate the brand.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SITE_URL = SITE.url;

const HOMEPAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "Webshop Bureau Nederland | E-commerce Specialisten",
  url: SITE_URL,
  description:
    "Webshop Bureau ontwerpt, bouwt en optimaliseert professionele Shopify & WooCommerce webshops. Wij combineren sterke SEO met conversiegericht design voor maximale verkoop.",
  areaServed: areaServedNL(),
  serviceType: [
    "Webshop laten maken",
    "Shopify Bureau",
    "WooCommerce Bureau",
    "Webshop Design",
    "Webshop Optimalisatie",
    "Webshop Onderhoud",
    "E-commerce Bureau",
  ],
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
};

export default function HomePage() {
  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOMEPAGE_JSON_LD) }}
      />
      <HashScrollOnLoad />
      <PricingSchema serviceSlug="ecommerce" />
      <Hero />
      <Testimonials />
      <TrustedMarquee />
      <AboutCompany />
      <NewWebsiteSeo />
      <WebshopBenefits />
      <Services />
      <PricingSection />
      <LocalBusinesses />
      <TechStack />
      <ProjectsSection />
      <Process />
      <WebshopPlatforms />
      <WebshopGrowth />
      <ImpactStats />
      <TeamShowcase />
      <Journal limit={3} />
      <CallToAction />
    </main>
  );
}
