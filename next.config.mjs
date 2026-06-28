/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  experimental: {
    // Inline the (small) Tailwind CSS into the document <head> instead of
    // shipping it as render-blocking external stylesheet requests. Removes the
    // critical-path CSS round-trip that delays FCP/LCP on mobile.
    inlineCss: true,
    // Rewrite barrel imports (react-icons/{lu,si}, framer-motion) to per-symbol
    // deep imports so only the icons/animations actually used are bundled.
    optimizePackageImports: ["react-icons", "framer-motion"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Explicitly list all quality values used across components so Next.js
    // doesn't emit unconfigured-qualities warnings for component-level overrides.
    qualities: [60, 70, 75, 78],
    // Extended to 1 year to maximize Vercel Edge caching and minimize image re-optimization costs.
    // Dynamic/frequently updated images should use query parameter cache busting (e.g., ?v=1).
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    // Allow local images served with a cache-busting query string (e.g. the
    // logo's ?v= param). Next 16 blocks query strings on local images unless
    // they are explicitly permitted here. Omitting `search` allows any query.
    localPatterns: [{ pathname: "/**" }],
    remotePatterns: [
      { protocol: "https", hostname: "image.thum.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "loremflickr.com" },
      { protocol: "https", hostname: "api.microlink.io" },
      // Placeholder testimonial avatars (constants/testimonials.ts). Replace
      // with real customer photos before launch and drop this host.
      { protocol: "https", hostname: "randomuser.me" },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/over-ons", permanent: true },
      { source: "/work", destination: "/cases", permanent: true },
      { source: "/journal", destination: "/blog", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/wordpress-website-laten-maken", destination: "/woocommerce-bureau", permanent: true },
      { source: "/nextjs-website-laten-maken", destination: "/shopify-bureau", permanent: true },
      { source: "/landing-page-laten-maken", destination: "/webshop-design", permanent: true },
      { source: "/webapp-laten-maken", destination: "/ecommerce-bureau", permanent: true },
      { source: "/seo-optimalisatie", destination: "/webshop-optimalisatie", permanent: true },
      { source: "/website-onderhoud", destination: "/webshop-onderhoud", permanent: true },
      { source: "/shopify-webshop-laten-maken", destination: "/shopify-bureau", permanent: true },
      { source: "/woocommerce-webshop-laten-maken", destination: "/woocommerce-bureau", permanent: true },
      { source: "/services", destination: "/webshop-bureau", permanent: true },
      { source: "/services/web-development", destination: "/website-laten-maken", permanent: true },
      { source: "/services/ecommerce", destination: "/webshop-laten-maken", permanent: true },
      { source: "/services/landing-page-optimization", destination: "/webshop-design", permanent: true },
      { source: "/services/seo", destination: "/webshop-optimalisatie", permanent: true },
      { source: "/services/ui-ux-design", destination: "/webshop-design", permanent: true },
      { source: "/services/mobile-development", destination: "/ecommerce-bureau", permanent: true },
      { source: "/services/ai-automation", destination: "/ecommerce-bureau", permanent: true },
      { source: "/services/brand-strategy", destination: "/ecommerce-bureau", permanent: true },
      { source: "/services/paid-media", destination: "/webshop-optimalisatie", permanent: true },
      { source: "/services/:slug", destination: "/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Apply aggressive caching to versioned / fingerprinted assets.
        // NOTE: the site logo (logo-site.png) is deliberately excluded from
        // the 1-year cache because it is served via the Next.js Image
        // component with a ?v= query parameter for manual cache busting.
        source: "/:all*(svg|jpg|jpeg|webp|avif|gif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Short cache for the site logo so it picks up ?v= bumps quickly.
        source: "/images/logo-site.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
