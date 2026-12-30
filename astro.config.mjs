import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  // Os endereços não têm barra no fim: /pt sai do arquivo pt.html (Caddyfile).
  trailingSlash: "never",
  build: { format: "file" },
  server: { port: 3000 },
  // No desenvolvimento não há Caddy para escolher o idioma de quem entra na raiz.
  redirects: { "/": "/en" },
  vite: { plugins: [tailwindcss()] },
});
