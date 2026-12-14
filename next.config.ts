import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
// Preview deployments load Vercel's review toolbar from vercel.live.
const isPreview = process.env.VERCEL_ENV === "preview";
const vercelLive = isPreview ? " https://vercel.live" : "";

// Everything the site needs is served from this origin. Next.js inlines its
// hydration data as <script> tags on static pages, which is why script-src
// still needs 'unsafe-inline' (nonces would force every page to render
// dynamically). What this policy does block: third-party scripts, framing,
// and requests to any other host.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${vercelLive}`,
  `style-src 'self' 'unsafe-inline'${vercelLive}`,
  `img-src 'self' data: blob:${vercelLive}`,
  `font-src 'self'${vercelLive}`,
  `connect-src 'self'${vercelLive}`,
  `frame-src 'self'${vercelLive}`,
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The previous site was plain HTML files. These keep every old link working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/work/:slug.html", destination: "/work/:slug", permanent: true },
      { source: "/thanks.html", destination: "/#contact", permanent: true },
      { source: "/404.html", destination: "/", permanent: true },
      { source: "/resume.pdf", destination: "/assets/Vishal-Kumar-Resume.pdf", permanent: false },
      // The old self-hosted inbox is gone; messages now arrive by email.
      { source: "/inbox", destination: "/", permanent: true },
      { source: "/inbox/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
