import type { NextConfig } from "next";
import { siteUrl } from "./src/lib/seo";

const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

// O desenvolvimento usa eval, por isso a política vale só em produção.
if (process.env.NODE_ENV === "production") {
  headers.push({
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // As páginas são estáticas, então não há como gerar um nonce por visita.
      // O endereço do Cloudflare é do contador de visitas, que ele mesmo acrescenta na página.
      "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "connect-src 'self' https://api.emailjs.com https://cloudflareinsights.com",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  });
}

const nextConfig: NextConfig = {
  // A imagem da VPS leva só o que o servidor usa (Dockerfile).
  output: "standalone",
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers }],
  // O site mora no www, e o endereço sem ele só encaminha.
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: new URL(siteUrl).hostname.replace(/^www\./, "") }],
      destination: `${siteUrl}/:path*`,
      permanent: true,
    },
  ],
  // Cada página também existe em Markdown, no mesmo endereço com .md no fim.
  rewrites: async () => [
    { source: "/:lang(pt|en).md", destination: "/md/:lang" },
    { source: "/:lang(pt|en)/:project.md", destination: "/md/:lang/:project" },
  ],
};

export default nextConfig;
