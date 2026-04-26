import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Carlos Andre Portfolio",
    short_name: "CarlosAndre",
    description:
      "Portfolio de Carlos André, Fullstack Developer especializado em NestJS, Next.js e TypeScript.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
