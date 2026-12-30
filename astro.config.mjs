import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  // Addresses have no trailing slash. /pt is served from pt.html (Caddyfile).
  trailingSlash: "never",
  build: { format: "file" },
  server: { port: 3000 },
  // In development there is no Caddy to pick the language of whoever opens the root.
  redirects: { "/": "/en" },
  vite: { plugins: [tailwindcss()] },
});
