import type { Metadata } from "next";

import { PageHero } from "@/components/page/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { Journal } from "@/components/sections/Journal";
import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";
import { NEWSLETTER } from "@/constants";

const PAGE_TITLE = "Blog — E-commerce, Shopify, WooCommerce & Groei Tips";
const PAGE_DESC =
  "Praktische e-commerce inzichten van Webshop Bureau: tips over Shopify, WooCommerce, SEO en online groei voor e-commerce merken.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: "/blog" },
  keywords: [
    "webshop tips",
    "e-commerce blog",
    "shopify tips",
    "woocommerce tips",
    "e-commerce seo",
    "webshop bouwen tips",
    "Webshop Bureau blog",
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: "/blog",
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
  icon: "spark" as const,
  eyebrow: "Blog · Inzichten",
  titleLead: "E-commerce inzichten &",
  titleEm: "verkoop tips.",
  intro:
    "Praktische artikelen over webshops, Shopify, WooCommerce en e-commerce groei. Lang genoeg om nuttig te zijn, kort genoeg om bij de koffie te lezen.",
  align: "center" as const,
};

export default function BlogPage() {
  return (
    <main className="journal-page" id="top">
      <PageHero content={HERO} id="journal-h" />
      {/* Component imports all articles internally, we will adjust the journal component if needed to link to /blog */}
      <Journal />

      <section className="journal-news" aria-labelledby="journal-news-h">
        <Container>
          <Reveal className="journal-news__card">
            <div className="journal-news__body">
              <span className="eyebrow">{NEWSLETTER.title}</span>
              <h2 id="journal-news-h" className="journal-news__title">
                Ontvang e-commerce tips in <em>jouw inbox.</em>
              </h2>
              <p className="journal-news__sub">{NEWSLETTER.description}</p>
            </div>
            <div className="journal-news__form">
              <NewsletterForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <CallToAction />
    </main>
  );
}
