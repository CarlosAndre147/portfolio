/* What the drawing and the animation of the artworks have in common. */

/** The blocks that leave the old monitor and settle into the new window. */
export const MOVED = [
  { x: 194, y: 298, w: 60, from: "translate(-146px,-241px) rotate(-9deg) scale(.73,.92)", via: "translate(94px,-196px) rotate(24deg) scale(.4,.8)" },
  { x: 264, y: 298, w: 70, from: "translate(-158px,-233px) rotate(7deg) scale(.83,.92)", via: "translate(19px,-196px) rotate(24deg) scale(.36,.8)" },
  { x: 194, y: 332, w: 140, from: "translate(-165px,-233px) rotate(5deg) scale(.47,.92)", via: "translate(54px,-230px) rotate(24deg) scale(.18,.8)" },
];

const THREAD_STEPS = 220;
const TAIL_STEPS = 24;

/** `order` goes from 0, fully tangled, to 1, a spiral that leaves through the neck. */
export function threadPath(order: number): string {
  const points: string[] = [];
  const turns = Math.PI * 4;
  for (let i = 0; i <= THREAD_STEPS; i++) {
    const t = i / THREAD_STEPS;
    const angle = t * turns;
    const reach = 7 + t * 65;
    const spiralX = 200 + Math.cos(angle) * reach;
    const spiralY = 178 + Math.sin(angle) * reach;
    const loop = t * Math.PI * 15;
    const messX = 200 + (34 + 9 * Math.sin(t * 17)) * Math.cos(loop) + 32 * Math.sin(t * 10 + 1);
    const messY = 176 + (31 + 9 * Math.cos(t * 13)) * Math.sin(loop) + 34 * Math.cos(t * 7.5);
    // The end of the thread settles last and already touches the tail.
    const local = Math.min(1, Math.max(0, order * 1.6 - (1 - t) * 0.6));
    const hold = t ** 14;
    const k = Math.max(local, hold);
    points.push(
      `${(messX + (spiralX - messX) * k).toFixed(1)} ${(messY + (spiralY - messY) * k).toFixed(1)}`,
    );
  }
  for (let i = 1; i <= TAIL_STEPS; i++) {
    const t = i / TAIL_STEPS;
    const u = 1 - t;
    const x = u ** 3 * 272 + 3 * u * u * t * 272 + 3 * u * t * t * 193 + t ** 3 * 193;
    const y = u ** 3 * 178 + 3 * u * u * t * 284 + 3 * u * t * t * 262 + t ** 3 * 432;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}
