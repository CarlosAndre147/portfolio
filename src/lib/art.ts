import { layers, projectLayers, type Layer } from "./layers";
import { bundle, ribbonPath, type Point } from "./ribbon";
import type { SystemId } from "./systems";

/* The pictures of the site, made with the stripes. The pages and the sharing images draw the same
   shapes. */

export interface Shape {
  d: string;
  /** Without a layer, the shape is in the pale colour of what was left behind. */
  layer?: Layer;
  /** With a width it is a line, and without one it is filled. */
  width?: number;
  /** With a border in the colour of the page, to stand out from the shape under it. */
  edge?: boolean;
  /** A piece that moves by itself. */
  part?: boolean;
  /** The eyes of the skull, which follow the mouse. */
  eye?: boolean;
}

export interface Art {
  shapes: Shape[];
  clip?: string;
  /** Top and height of the picture, when it is wider than tall. The width is always 410. */
  frame?: readonly [number, number];
}

export const ART_WIDTH = 410;
export const viewBox = ({ frame: [top, height] = [0, 430] }: Art) => `0 ${top} ${ART_WIDTH} ${height}`;

/** The stripes of a project from the outside in, which starts at the server. */
const inwards = (system: SystemId) => projectLayers[system].toReversed();

const disc = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

function box(x: number, y: number, w: number, h: number, r = 0): string {
  if (!r) return `M${x} ${y}h${w}v${h}h${-w}Z`;
  const arc = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return (
    `M${x + r} ${y}h${w - 2 * r}${arc(r, r)}v${h - 2 * r}${arc(-r, r)}` +
    `h${2 * r - w}${arc(-r, -r)}v${2 * r - h}${arc(r, -r)}Z`
  );
}

/** The stripes of the project along a line. The first one is on the left of whoever walks it. */
const ribbon = (stripes: readonly Layer[], points: Point[], radius: number | number[], lane: number) =>
  bundle(points, radius, stripes, lane).map(
    ({ layer, d, "stroke-width": width }): Shape => ({ layer, d, width }),
  );

/** The stripes of the project around a rectangle, from the outside in. */
const frame = (stripes: readonly Layer[], [x, y, w, h]: number[], r: number, lane: number) =>
  stripes.map((layer, i): Shape => {
    const inset = lane * (i + 0.5);
    return {
      layer,
      d: box(x + inset, y + inset, w - 2 * inset, h - 2 * inset, Math.max(3, r - inset)),
      width: lane + (i < stripes.length - 1 ? 0.5 : 0),
    };
  });

/** A building with three windows. */
function sales(): Shape[] {
  const windows = (["api", "database", "integrations"] as const).map(
    (layer, i): Shape => ({ layer, d: box(160, 133 + i * 80, 80, 34), part: true }),
  );
  return [
    ...ribbon(inwards("sales"), [[60, 410], [60, 60], [340, 60], [340, 410]], 56, 18),
    ...windows,
  ];
}

/** A boleto, which people know by its barcode. */
function finance(): Shape[] {
  const bars = [10, 5, 16, 5, 10, 22, 5, 10, 16, 5, 10];
  let x = 90;
  return [
    ...frame(inwards("finance"), [10, 95, 390, 240], 40, 11),
    ...bars.map((width): Shape => {
      const bar = { layer: "interface", d: box(x, 176, width, 78), part: true } as const;
      x += width + 11.6;
      return bar;
    }),
  ];
}

/** Two databases that become one. */
function merge(): Shape[] {
  const stack = (x: number, y: number, w: number, h: number, layer?: Layer) =>
    [0, 1, 2].map((i): Shape => ({ layer, d: box(x, y + i * (h + 9), w, h, h / 2) }));
  return [
    { d: ribbonPath([[81, 130], [81, 200], [192, 200], [192, 270]], 40), width: 26 },
    { layer: "database", d: ribbonPath([[329, 130], [329, 200], [218, 200], [218, 270]], 40), width: 26 },
    ...stack(16, 14, 130, 34),
    ...stack(264, 14, 130, 34, "database"),
    ...stack(75, 264, 260, 46, "database").map((disk) => ({ ...disk, part: true })),
  ];
}

/** A plug, because the protocol connects any assistant. */
function mcp(): Shape[] {
  const stripes = inwards("mcp");
  return [
    ...stripes.map((layer, i): Shape => ({ layer, d: box(185 + i * 10, 320, 10.3, 100) })),
    ...ribbon(stripes, [[325, 100], [325, 300], [85, 300], [85, 100]], 110, 17),
    { layer: stripes[0], d: box(51, 88, 308, 34) },
    { layer: stripes[0], d: box(118, 12, 34, 80) },
    { layer: stripes[0], d: box(258, 12, 34, 80) },
  ];
}

/** A chat bubble with someone typing. */
function assistant(): Shape[] {
  const stripes = inwards("assistant");
  return [
    ...ribbon(
      stripes,
      [[130, 412], [130, 312], [52, 312], [52, 60], [360, 60], [360, 312], [205, 312]],
      [0, 38, 38, 74, 74, 74, 0],
      23,
    ),
    ...stripes.map((layer, i): Shape => ({ layer, d: disc(130 + i * 76, 186, 20), part: true })),
  ];
}

/** One way in and five ways out. Each head covers the end of its stripe, so it can move away a little. */
function router(): Shape[] {
  const [first, second, middle, fourth, last] = projectLayers.router;
  const lane = 22;
  const side = (layer: Layer, x: number, y: number, to: 1 | -1): Shape[] => {
    const end = 205 + to * 150;
    return [
      { layer, d: ribbonPath([[x, 425], [x, y], [end, y]], 34), width: lane + 0.4 },
      {
        layer,
        d: `M${end} ${y - 32}L${end + to * 46} ${y}L${end} ${y + 32}V${y + 11}H${end - to * 24}V${y - 11}H${end}Z`,
        part: true,
      },
    ];
  };
  return [
    ...side(first, 205 - 2 * lane, 318, -1),
    ...side(last, 205 + 2 * lane, 318, 1),
    ...side(second, 205 - lane, 186, -1),
    ...side(fourth, 205 + lane, 186, 1),
    { layer: middle, d: "M205 425V56", width: lane + 0.4 },
    { layer: middle, d: "M173 58L205 12L237 58H216V82H194V58Z", part: true },
  ];
}

/** From the old monitor to the new window. */
function estate(): Shape[] {
  const stripes = inwards("estate");
  const [first, ...blocks] = stripes;
  const places = [[194, 298, 60], [264, 298, 70], [194, 332, 140]];
  return [
    { d: box(29, 29, 172, 132, 20), width: 22 },
    { d: "M92 171h46v21h30a4 4 0 0 1 4 4v14H58v-14a4 4 0 0 1 4-4h30Z" },
    { d: "M54.9 62.6l43.5-6.9 3.4 21.7-43.5 6.9Z" },
    { d: "M113.6 62.6l57.6 7.1-2.7 21.8-57.6-7.1Z" },
    { d: "M67.1 97.2l65.7 5.7-1.9 21.9-65.7-5.7Z" },
    ...ribbon(stripes, [[226, 95], [318, 95], [318, 180]], 50, 14),
    { layer: first, d: "M264 178H372L318 226Z" },
    ...frame(stripes, [132, 236, 262, 180], 42, 11),
    ...places.map(([x, y, w], i): Shape => ({ layer: blocks[i], d: box(x, y, w, 24, 3), part: true })),
  ];
}

/** A padlock. The shackle goes a little way into the body, so it can open. */
function access(): Shape[] {
  const stripes = inwards("access");
  return [
    ...ribbon(stripes, [[110, 240], [110, 62], [300, 62], [300, 240]], 95, 26).map((stripe) => ({
      ...stripe,
      part: true,
    })),
    ...frame(stripes, [40, 194, 330, 220], 46, 26),
    { layer: "api", d: disc(205, 288, 21) },
    { layer: "api", d: box(195, 294, 20, 48) },
  ];
}

const HEAD =
  "M112 424C112 380 108 350 84 314C54 270 40 232 40 186C40 92 114 26 206 26C298 26 354 82 358 158C359 174 357 186 362 198L388 248C393 259 388 267 376 269L364 271C364 281 369 287 367 297C366 304 359 306 359 311C364 318 365 325 361 333C358 342 361 352 356 364C349 380 330 384 306 380C286 377 274 386 274 404V424";

/** A thread that unwinds inside a head. */
function therapy(): Art {
  const stripes = inwards("therapy");
  const lane = 15;
  const spiral = Array.from({ length: 121 }, (_, i) => {
    const t = i / 120;
    const [angle, reach] = [t * Math.PI * 4, 7 + t * 65];
    return `${(200 + Math.cos(angle) * reach).toFixed(1)} ${(178 + Math.sin(angle) * reach).toFixed(1)}`;
  });
  return {
    // Thinner and thinner lines on the same outline become stripes that follow the profile.
    shapes: [
      ...stripes.toReversed().map(
        (layer, i): Shape => ({ layer, d: HEAD, width: lane * 2 * (stripes.length - i) }),
      ),
      { layer: "database", d: `M${spiral.join("L")}C272 284 193 262 193 432`, width: 14, part: true },
    ],
    clip: `${HEAD}Z`,
  };
}

/** A skull that looks at the mouse. */
const skulled = (): Shape[] => [
  ...ribbon(
    inwards("skulled"),
    [[142, 412], [142, 302], [52, 302], [52, 45], [358, 45], [358, 302], [268, 302], [268, 412]],
    [0, 38, 44, 106, 106, 44, 38, 0],
    18,
  ),
  ...[160, 250].map((x): Shape => ({ layer: "interface", d: disc(x, 190, 30), eye: true, part: true })),
];

/** A hand of cards. */
function mat(): Shape[] {
  const [w, h, r, pivot, reach] = [128, 192, 13, 430, 330];
  return projectLayers.mat.map((layer, i) => {
    const angle = ((i - 2) * 12 * Math.PI) / 180;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    /** From the middle of the top side of the card to the canvas. */
    const at = (x: number, y: number) => {
      const up = reach - y;
      return `${(205 + x * cos + up * sin).toFixed(1)} ${(pivot + x * sin - up * cos).toFixed(1)}`;
    };
    const s = w / 2;
    const corner = (x: number, y: number) => `A${r} ${r} 0 0 1 ${at(x, y)}`;
    const d =
      `M${at(r - s, 0)}L${at(s - r, 0)}${corner(s, r)}L${at(s, h - r)}${corner(s - r, h)}` +
      `L${at(r - s, h)}${corner(-s, h - r)}L${at(-s, r)}${corner(r - s, 0)}Z`;
    return { layer, d, edge: true, part: true };
  });
}

export const arts: Record<SystemId, Art> = {
  sales: { shapes: sales() },
  finance: { shapes: finance(), frame: [90, 250] },
  merge: { shapes: merge() },
  mcp: { shapes: mcp() },
  estate: { shapes: estate() },
  assistant: { shapes: assistant() },
  router: { shapes: router() },
  access: { shapes: access() },
  therapy: therapy(),
  skulled: { shapes: skulled() },
  mat: { shapes: mat(), frame: [95, 240] },
};

/** A question mark, for the page that does not exist. */
export const question: Art = {
  shapes: [
    ...ribbon(
      layers.toReversed(),
      [[95, 165], [95, 53], [315, 53], [315, 215], [205, 215], [205, 325]],
      [0, 80, 80, 55, 55, 0],
      18,
    ),
    { layer: "server", d: disc(205, 385, 34), part: true },
  ],
};
