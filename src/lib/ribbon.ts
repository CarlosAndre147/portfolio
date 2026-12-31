import { layers, type Layer } from "./layers";

export type Point = readonly [number, number];

/** Width of one stripe in the drawings. */
export const LANE = 28;
/** How much each stripe goes under the next one, otherwise a hairline shows between them. */
export const UNDER = 0.4;

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Path parallel to a line with square corners, shifted sideways by `offset`. The corners are
 * concentric arcs, so neighbouring stripes stay in contact through the curves too. The radius
 * can be one for each point.
 */
export function ribbonPath(points: readonly Point[], radius: number | readonly number[], offset = 0): string {
  const last = points.length - 1;
  const dirs = points.slice(0, last).map(([x, y], i) => {
    const [dx, dy] = [points[i + 1][0] - x, points[i + 1][1] - y];
    return [Math.sign(dx), Math.sign(dy)] as const;
  });
  const moved = points.map(([x, y], i) => {
    const a = dirs[Math.max(0, i - 1)];
    const b = dirs[Math.min(last - 1, i)];
    const k = 1 + a[0] * b[0] + a[1] * b[1];
    return [x - ((a[1] + b[1]) * offset) / k, y + ((a[0] + b[0]) * offset) / k] as const;
  });

  let d = `M${round(moved[0][0])} ${round(moved[0][1])}`;
  for (let i = 1; i < last; i++) {
    const [a, b] = [dirs[i - 1], dirs[i]];
    const turn = a[0] * b[1] - a[1] * b[0];
    const r = (typeof radius === "number" ? radius : radius[i]) - offset * turn;
    const [x, y] = moved[i];
    d += `L${round(x - a[0] * r)} ${round(y - a[1] * r)}`;
    d += `A${round(r)} ${round(r)} 0 0 ${turn > 0 ? 1 : 0} ${round(x + b[0] * r)} ${round(y + b[1] * r)}`;
  }
  return `${d}L${round(moved[last][0])} ${round(moved[last][1])}`;
}

/** The stripes side by side along the same line. The first one is on the left of whoever walks it. */
export const bundle = (
  points: readonly Point[],
  radius: number | readonly number[],
  stripes: readonly Layer[] = layers,
  lane = LANE,
) =>
  stripes.map((layer, i) => {
    const under = i < stripes.length - 1 ? UNDER : 0;
    const offset = (i - (stripes.length - 1) / 2) * lane + under / 2;
    return { layer, d: ribbonPath(points, radius, offset), "stroke-width": lane + under };
  });
