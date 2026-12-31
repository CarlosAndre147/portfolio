import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import type { APIRoute, InferGetStaticPropsType } from "astro";
import { casesIn, type Case } from "@/lib/cases";
import { dictionaries, person } from "@/lib/dictionaries";
import { holeOf, leafOf, panesOf, widePlan } from "@/lib/plan";
import { langs, type Lang } from "@/lib/systems";

/* The image that appears when someone shares a page. It has the title and the floor plan, with
   the room of the page filled in. Made at build time, so it never falls behind the content. */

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
  ["archivo-title.ttf", "archivo-regular.ttf"].map((name) => file(`src/fonts/${name}`)),
);

const MARGIN = 64;
const TITLE = 64;
/** Letters of the title that fit in the width of the image. */
const LINE = 27;
const WALLS = { stays: "#000", new: "#cc2a1a", gone: "#f4c500" };

function wrap(title: string): string[] {
  const lines = [""];
  for (const word of title.split(" ")) {
    const last = lines.length - 1;
    if (`${lines[last]} ${word}`.trim().length > LINE) lines.push(word);
    else lines[last] = `${lines[last]} ${word}`.trim();
  }
  return lines;
}

function plan(current?: Case): string {
  const { rooms, walls, doors, windows, removed, wall } = widePlan;
  const line = (d: string, more = "") =>
    `<path d="${d}" fill="none" stroke="#000" stroke-width="2" ${more}/>`;
  return [
    ...rooms.map(
      ({ id, x, y, w, h }) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${id === current?.system ? "#1a58b5" : "#fff"}"/>`,
    ),
    ...walls.map(
      ({ d, kind = "stays" }) =>
        `<path d="${d}" fill="none" stroke="${WALLS[kind]}" stroke-width="${wall + 2}" stroke-linecap="square"/>`,
    ),
    ...[...doors, ...windows].map((opening) => {
      const { x, y, width, height } = holeOf(opening, wall + 2);
      return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#fff"/>`;
    }),
    ...doors.map((door) => line(leafOf(door))),
    ...windows.map((opening) => line(panesOf(opening, wall))),
    ...removed.map((d) => line(d, 'stroke-dasharray="9 7"')),
  ].join("");
}

function picture(lang: Lang, item?: Case): string {
  const title = wrap(item ? item.data.title : person.name);
  const name = item ? person.nameLines : [dictionaries[lang].jobTitle];
  const scale = 0.62;
  const x = 1200 - MARGIN - widePlan.width * scale;
  const y = 630 - MARGIN + 10 - widePlan.height * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#e6ebee"/>
    <g font-family="Archivo" font-size="${TITLE}" font-weight="700" font-stretch="semi-expanded" letter-spacing="-1.3">${title
      .map((line, i) => `<text x="${MARGIN - 3}" y="${108 + i * TITLE * 1.08}">${line}</text>`)
      .join("")}</g>
    <g font-family="Archivo" font-size="30" font-weight="400">${name
      .map((line, i) => `<text x="${MARGIN}" y="${566 - (name.length - 1 - i) * 38}">${line}</text>`)
      .join("")}</g>
    <g transform="translate(${x} ${y}) scale(${scale})">${plan(item)}</g>
  </svg>`;
}

export const GET: APIRoute<Props> = ({ props: { lang, item } }) => {
  const image = new Resvg(picture(lang, item), {
    font: { fontBuffers, defaultFontFamily: "Archivo", loadSystemFonts: false },
  });
  return new Response(new Uint8Array(image.render().asPng()), {
    headers: { "Content-Type": "image/png" },
  });
};
