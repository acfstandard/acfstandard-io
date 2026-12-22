const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// En-têtes de sécurité de base. HSTS est déjà posé par Vercel. La CSP ne bride pas les scripts (il faudrait des nonces pour ceux de Next) :
// elle ferme le reste, sans risque pour un site de documentation sans compte ni formulaire envoyé ailleurs.
const ENTETES = [
  { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; upgrade-insecure-requests" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  async headers() {
    return [{ source: "/:path*", headers: ENTETES }];
  },
  // La page « Contribuer » renvoyait vers un dépôt privé : ses adresses mènent à la FAQ.
  async redirects() {
    return [
      { source: "/docs", destination: "/docs/introduction", permanent: true },
      { source: "/fr/docs", destination: "/fr/docs/introduction", permanent: true },
      { source: "/contributing", destination: "/docs/faq", permanent: true },
      { source: "/fr/contributing", destination: "/fr/docs/faq", permanent: true },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
