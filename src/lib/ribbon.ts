export type Point = readonly [number, number];

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Caminho paralelo a uma linha de cantos retos, deslocado `offset` para o lado.
 * Os cantos são arcos concêntricos, então várias faixas com deslocamentos
 * vizinhos encostam umas nas outras também nas curvas.
 */
export function ribbonPath(
  points: readonly Point[],
  radius: number | readonly number[],
  offset: number,
): string {
  const last = points.length - 1;
  const dirs = points.slice(0, last).map(([x, y], i) => {
    const dx = points[i + 1][0] - x;
    const dy = points[i + 1][1] - y;
    const len = Math.hypot(dx, dy);
    return [dx / len, dy / len] as const;
  });

  const moved = points.map(([x, y], i) => {
    const a = dirs[Math.max(0, i - 1)];
    const b = dirs[Math.min(last - 1, i)];
    const k = 1 + a[0] * b[0] + a[1] * b[1];
    return [x - ((a[1] + b[1]) * offset) / k, y + ((a[0] + b[0]) * offset) / k] as const;
  });

  let d = `M${round(moved[0][0])} ${round(moved[0][1])}`;
  for (let i = 1; i < last; i++) {
    const a = dirs[i - 1];
    const b = dirs[i];
    const turn = a[0] * b[1] - a[1] * b[0];
    const base = typeof radius === "number" ? radius : radius[i];
    const r = Math.max(1, base - offset * Math.sign(turn));
    const angle = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1])));
    const cut = r * Math.tan(angle / 2);
    const [x, y] = moved[i];
    d += `L${round(x - a[0] * cut)} ${round(y - a[1] * cut)}`;
    d += `A${round(r)} ${round(r)} 0 0 ${turn > 0 ? 1 : 0} ${round(x + b[0] * cut)} ${round(y + b[1] * cut)}`;
  }
  return `${d}L${round(moved[last][0])} ${round(moved[last][1])}`;
}

/** Deslocamento da faixa `i` num feixe de `count` faixas centrado na linha. */
export const laneOffset = (i: number, count: number, width: number) =>
  (i - (count - 1) / 2) * width;
