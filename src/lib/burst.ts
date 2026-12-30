import { EASE_OUT, prefersReducedMotion } from "./motion";

/** Pieces of the five stripes bursting from a point on the screen. */
export function burst(x: number, y: number) {
  if (prefersReducedMotion()) return;

  const box = document.createElement("div");
  box.className = "burst";
  box.setAttribute("aria-hidden", "true");
  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
  document.body.append(box);

  const count = 20;
  const flights = Array.from({ length: count }, (_, i) => {
    const piece = document.createElement("i");
    piece.style.background = `var(--c${i % 5})`;
    piece.style.height = `${16 + (i % 3) * 9}px`;
    box.append(piece);

    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
    const reach = 90 + Math.random() * 90;
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach;
    // Each piece points outwards, like rays leaving the click.
    const turn = (angle * 180) / Math.PI + 90;
    const pose = (k: number, fall: number, scale: number) =>
      `translate(${dx * k}px, ${dy * k + fall}px) rotate(${turn}deg) scaleY(${scale})`;

    return piece.animate(
      [
        { transform: pose(0.15, 0, 0.2), opacity: 1 },
        { transform: pose(0.85, 0, 1.25), opacity: 1, offset: 0.4 },
        { transform: pose(1.05, 34, 0), opacity: 1 },
      ],
      { duration: 780 + Math.random() * 220, easing: EASE_OUT, fill: "both" },
    ).finished;
  });
  void Promise.allSettled(flights).then(() => box.remove());
}
