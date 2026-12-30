import { getDictionary } from "@/lib/dictionaries";

export function GET() {
  const { person, meta, htmlLang } = getDictionary("pt");
  const manifest = {
    id: "/",
    name: person.name,
    short_name: person.nameLines[0],
    description: meta.description,
    lang: htmlLang,
    start_url: "/",
    display: "standalone",
    background_color: "#eef2ea",
    theme_color: "#0c6b4a",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: { "Content-Type": "application/manifest+json" },
  });
}
