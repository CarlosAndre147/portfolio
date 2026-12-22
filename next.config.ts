import type { NextConfig } from "next";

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

// O desenvolvimento usa eval, e a barra de comentários da Vercel, que só existe
// nas prévias, vem de outro domínio. Por isso a política vale só em produção.
if (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview") {
  headers.push({
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // As páginas são estáticas, então não há como gerar um nonce por visita.
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "connect-src 'self' https://api.emailjs.com",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  });
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers }],
  // Cada página também existe em Markdown, no mesmo endereço com .md no fim.
  rewrites: async () => [
    { source: "/:lang(pt|en).md", destination: "/md/:lang" },
    { source: "/:lang(pt|en)/:project.md", destination: "/md/:lang/:project" },
  ],
};

export default nextConfig;
