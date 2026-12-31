import type { SystemId } from "./systems";

/* The floor plan of the home page. Each room is a system, and there is a door between two
   rooms only when the two systems really talk to each other.

   Wall colours follow the convention of Brazilian renovation drawings, where black stays,
   red is being built and yellow is coming down. Coordinates are the centre line of the wall. */

export type WallKind = "stays" | "new" | "gone";
type Axis = "h" | "v";

export interface Room {
  id: SystemId;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Wall {
  kind?: WallKind;
  d: string;
}

/** An opening that starts at x, y and runs along the wall. */
export interface Opening {
  x: number;
  y: number;
  axis: Axis;
  length: number;
}

export interface Door extends Opening {
  /** Which end holds the hinge, and the side the leaf opens to. */
  hinge: "start" | "end";
  opens: 1 | -1;
}

export interface Plan {
  width: number;
  height: number;
  wall: number;
  rooms: Room[];
  walls: Wall[];
  doors: Door[];
  windows: Opening[];
  /** Walls that were taken down, drawn as a dashed line. */
  removed: string[];
}

export const widePlan: Plan = {
  width: 1160,
  height: 590,
  wall: 10,
  rooms: [
    { id: "sales", x: 265, y: 5, w: 360, h: 320 },
    { id: "finance", x: 5, y: 215, w: 260, h: 320 },
    { id: "merge", x: 265, y: 325, w: 195, h: 210 },
    { id: "mcp", x: 5, y: 45, w: 260, h: 170 },
    { id: "assistant", x: 625, y: 45, w: 190, h: 160 },
    { id: "router", x: 625, y: 205, w: 190, h: 160 },
    { id: "estate", x: 905, y: 5, w: 250, h: 180 },
    { id: "access", x: 460, y: 325, w: 165, h: 165 },
    { id: "therapy", x: 905, y: 240, w: 180, h: 130 },
    { id: "skulled", x: 735, y: 430, w: 205, h: 155 },
    { id: "mat", x: 990, y: 430, w: 165, h: 155 },
  ],
  walls: [
    { kind: "new", d: "M625 45H815V205" },
    { d: "M265 45H5V535H460V490H625V5H265V535" },
    { d: "M5 215H265" },
    { d: "M460 325V490" },
    { d: "M460 325H625" },
    { d: "M625 205H815V365H625" },
    { d: "M905 5H1155V185H905Z" },
    { kind: "gone", d: "M905 240H1085V370H905Z" },
    { d: "M735 430H940V585H735Z" },
    { d: "M990 430H1155V585H990Z" },
  ],
  doors: [
    { x: 265, y: 120, axis: "v", length: 42, hinge: "start", opens: -1 },
    { x: 265, y: 252, axis: "v", length: 42, hinge: "end", opens: 1 },
    { x: 186, y: 215, axis: "h", length: 42, hinge: "end", opens: 1 },
    { x: 625, y: 128, axis: "v", length: 42, hinge: "end", opens: -1 },
    { x: 625, y: 262, axis: "v", length: 42, hinge: "start", opens: -1 },
    { x: 490, y: 325, axis: "h", length: 42, hinge: "start", opens: -1 },
    { x: 500, y: 5, axis: "h", length: 42, hinge: "start", opens: 1 },
    { x: 542, y: 5, axis: "h", length: 42, hinge: "end", opens: 1 },
    { x: 1088, y: 185, axis: "h", length: 42, hinge: "end", opens: -1 },
    { x: 875, y: 430, axis: "h", length: 42, hinge: "end", opens: 1 },
    { x: 1092, y: 585, axis: "h", length: 42, hinge: "end", opens: -1 },
  ],
  windows: [
    { x: 310, y: 5, axis: "h", length: 110 },
    { x: 60, y: 45, axis: "h", length: 90 },
    { x: 5, y: 320, axis: "v", length: 110 },
    { x: 70, y: 535, axis: "h", length: 110 },
    { x: 315, y: 535, axis: "h", length: 90 },
    { x: 505, y: 490, axis: "h", length: 76 },
    { x: 815, y: 92, axis: "v", length: 66 },
    { x: 815, y: 252, axis: "v", length: 66 },
    { x: 965, y: 5, axis: "h", length: 120 },
    { x: 1155, y: 60, axis: "v", length: 70 },
    { x: 735, y: 480, axis: "v", length: 60 },
    { x: 790, y: 585, axis: "h", length: 90 },
    { x: 1035, y: 430, axis: "h", length: 76 },
  ],
  removed: ["M270 325H455"],
};

/** The same rooms and the same doors, arranged for a phone held upright. */
export const narrowPlan: Plan = {
  width: 343,
  height: 824,
  wall: 8,
  rooms: [
    { id: "sales", x: 4, y: 4, w: 178, h: 276 },
    { id: "finance", x: 182, y: 120, w: 157, h: 116 },
    { id: "merge", x: 4, y: 280, w: 178, h: 118 },
    { id: "mcp", x: 182, y: 4, w: 157, h: 116 },
    { id: "assistant", x: 182, y: 236, w: 157, h: 116 },
    { id: "router", x: 182, y: 352, w: 157, h: 116 },
    { id: "estate", x: 4, y: 556, w: 204, h: 116 },
    { id: "access", x: 4, y: 398, w: 148, h: 122 },
    { id: "therapy", x: 230, y: 556, w: 109, h: 116 },
    { id: "skulled", x: 4, y: 704, w: 168, h: 116 },
    { id: "mat", x: 194, y: 704, w: 145, h: 116 },
  ],
  walls: [
    { kind: "new", d: "M182 236H339V352" },
    { d: "M182 4H4V520H152V398" },
    { d: "M4 398H182" },
    { d: "M182 4H339V236" },
    { d: "M182 4V468H339V352H182" },
    { d: "M182 120H339" },
    { d: "M4 556H208V672H4Z" },
    { kind: "gone", d: "M230 556H339V672H230Z" },
    { d: "M4 704H172V820H4Z" },
    { d: "M194 704H339V820H194Z" },
  ],
  doors: [
    { x: 182, y: 85, axis: "v", length: 30, hinge: "end", opens: -1 },
    { x: 182, y: 192, axis: "v", length: 30, hinge: "end", opens: -1 },
    { x: 294, y: 120, axis: "h", length: 30, hinge: "end", opens: 1 },
    { x: 182, y: 243, axis: "v", length: 30, hinge: "end", opens: -1 },
    { x: 182, y: 360, axis: "v", length: 30, hinge: "start", opens: -1 },
    { x: 108, y: 398, axis: "h", length: 30, hinge: "end", opens: 1 },
    { x: 4, y: 176, axis: "v", length: 30, hinge: "start", opens: 1 },
    { x: 4, y: 206, axis: "v", length: 30, hinge: "end", opens: 1 },
    { x: 162, y: 556, axis: "h", length: 30, hinge: "end", opens: 1 },
    { x: 126, y: 704, axis: "h", length: 30, hinge: "end", opens: 1 },
    { x: 300, y: 704, axis: "h", length: 30, hinge: "end", opens: 1 },
  ],
  windows: [
    { x: 52, y: 4, axis: "h", length: 80 },
    { x: 4, y: 310, axis: "v", length: 56 },
    { x: 40, y: 520, axis: "h", length: 64 },
    { x: 228, y: 4, axis: "h", length: 66 },
    { x: 339, y: 152, axis: "v", length: 52 },
    { x: 339, y: 268, axis: "v", length: 52 },
    { x: 339, y: 384, axis: "v", length: 52 },
    { x: 50, y: 672, axis: "h", length: 90 },
    { x: 44, y: 820, axis: "h", length: 80 },
    { x: 232, y: 820, axis: "h", length: 66 },
  ],
  removed: ["M8 280H178"],
};

/** The hole a door or a window leaves in the wall. */
export function holeOf({ x, y, axis, length }: Opening, wall: number) {
  // A little wider than the wall, so no line of it is left at the edges.
  const thickness = wall + 2;
  return axis === "h"
    ? { x, y: y - thickness / 2, width: length, height: thickness }
    : { x: x - thickness / 2, y, width: thickness, height: length };
}

/** The leaf of the door and the arc it draws on the floor. */
export function leafOf({ x, y, axis, length, hinge, opens }: Door): string {
  const near = hinge === "start" ? 0 : length;
  const far = length - near;
  const sweep = (axis === "h") === (hinge === "start") === (opens === 1) ? 0 : 1;
  const [hx, hy, ox, oy, cx, cy] =
    axis === "h"
      ? [x + near, y, x + near, y + length * opens, x + far, y]
      : [x, y + near, x + length * opens, y + near, x, y + far];
  return `M${hx} ${hy}L${ox} ${oy}A${length} ${length} 0 0 ${sweep} ${cx} ${cy}`;
}

/** The two sheets of glass, drawn as thin lines along the opening. */
export function panesOf({ x, y, axis, length }: Opening, wall: number): string {
  const offsets = [-wall / 2, 0, wall / 2];
  return offsets
    .map((offset) =>
      axis === "h" ? `M${x} ${y + offset}h${length}` : `M${x + offset} ${y}v${length}`,
    )
    .join("");
}
