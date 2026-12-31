import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import type { APIRoute, InferGetStaticPropsType } from "astro";
import { arts, type Art, type Shape } from "@/lib/art";
import { casesIn, type Case } from "@/lib/cases";
import { dictionaries, person } from "@/lib/dictionaries";
import type { Layer } from "@/lib/layers";
import { bundle, type Point } from "@/lib/ribbon";
import { langs, type Lang } from "@/lib/systems";

/* The image that appears when someone shares a page. The home page has the initials, and each
   project has its picture. Made at build time, from the same content. */

export const getStaticPaths = () =>
  langs.flatMap((lang) =>
    [undefined, ...casesIn(lang)].map((item) => ({
      params: { name: `${lang}${item ? `-${item.slug}` : ""}` },
      props: { lang, item },
    })),
  );
type Props = InferGetStaticPropsType<typeof getStaticPaths>;

const file = (path: string) => readFile(join(process.cwd(), path));
await initWasm(file("node_modules/@resvg/resvg-wasm/index_bg.wasm"));
const fontBuffers = await Promise.all(
  ["title", "regular"].map((name) => file(`src/fonts/google-sans-flex-${name}.ttf`)),
);

const MARGIN = 72;
const PICTURE = 410;
const INK = "#0b2a22";
const GROUND = "#eef2ea";
const FADED = "#b9c5bb";
const COLORS: Record<Layer, string> = {
  interface: "#143a62",
  api: "#1798a6",
  database: "#ffc72c",
  integrations: "#5cad50",
  server: "#0c6b4a",
};

function wrap(title: string, letters: number): string[] {
  const lines = [""];
  for (const word of title.split(" ")) {
    const last = lines.length - 1;
    if (`${lines[last]} ${word}`.trim().length > letters) lines.push(word);
    else lines[last] = `${lines[last]} ${word}`.trim();
  }
  return lines;
}

const text = (lines: string[], y: number, size: number, weight: number) =>
  `<g fill="${INK}" font-family="Google Sans Flex" font-size="${size}" font-weight="${weight}">${lines
    .map((line, i) => `<text x="${MARGIN}" y="${y + i * size * 1.1}">${line}</text>`)
    .join("")}</g>`;

/** The initials on the way in, and the last leg leaves through the bottom. */
function initials(): string {
  const points: Point[] = [
    [724, 142],
    [570, 142],
    [570, 420],
    [850, 420],
    [850, 142],
    [1058, 142],
    [1058, 640],
  ];
  return bundle(points, 100)
    .map(
      ({ layer, d, "stroke-width": width }) =>
        `<path d="${d}" fill="none" stroke="${COLORS[layer]}" stroke-width="${width}"/>`,
    )
    .join("");
}

function shape({ d, layer, width, edge }: Shape): string {
  const color = layer ? COLORS[layer] : FADED;
  if (width) return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  return `<path d="${d}" fill="${color}"${edge ? ` stroke="${GROUND}" stroke-width="6"` : ""}/>`;
}

/** The picture of the project, on the right and half way down. */
function drawing({ shapes, clip, frame: [top, height] = [0, 430] }: Art): string {
  const body = shapes.map(shape).join("");
  return (
    `<g transform="translate(${1200 - MARGIN - PICTURE} ${315 - height / 2 - top})">` +
    (clip ? `<clipPath id="clip"><path d="${clip}"/></clipPath><g clip-path="url(#clip)">${body}</g>` : body) +
    "</g>"
  );
}

function picture(lang: Lang, item?: Case): string {
  const room = 1200 - 2 * MARGIN - PICTURE - 40;
  const body = item
    ? drawing(arts[item.system]) +
      text(wrap(item.data.title, Math.floor(room / 45)), 142, 72, 700) +
      text([person.name], 630 - MARGIN, 32, 400)
    : initials() +
      text(wrap(person.name, 9), 142, 72, 700) +
      text([dictionaries[lang].jobTitle], 630 - MARGIN, 32, 400);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${GROUND}"/>${body}</svg>`;
}

export const GET: APIRoute<Props> = ({ props: { lang, item } }) => {
  const image = new Resvg(picture(lang, item), {
    font: { fontBuffers, defaultFontFamily: "Google Sans Flex", loadSystemFonts: false },
  });
  return new Response(new Uint8Array(image.render().asPng()), {
    headers: { "Content-Type": "image/png" },
  });
};
