"use client";

import { useEffect, useRef } from "react";
import { laneOffset, ribbonPath, type Point } from "@/lib/ribbon";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";

/** A faixa de fora na descida é a última camada. */
const LAYERS = [4, 3, 2, 1, 0];

interface Lane {
  ribbon: SVGPathElement;
  ribbonLength: number;
  /** Traço que vai descobrindo o fio conforme a página rola. */
  reveal: SVGPathElement;
  revealLength: number;
  /** Rolagem em que o fio termina de chegar ao item. */
  end: number;
}

/**
 * Contorno de uma faixa que afina ao longo do caminho, da largura `from` até a
 * `to`, que ela atinge em `until`. Um traço comum só tem uma largura.
 */
function taper(points: DOMPoint[], from: number, to: number, until: number) {
  const left: string[] = [];
  const right: string[] = [];
  points.forEach(({ x, y }, i) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const t = Math.min(1, i / until);
    const half = (from + (to - from) * t * t * (3 - 2 * t)) / 2;
    const nx = (-(b.y - a.y) / len) * half;
    const ny = ((b.x - a.x) / len) * half;
    left.push(`${(x + nx).toFixed(2)} ${(y + ny).toFixed(2)}`);
    right.push(`${(x - nx).toFixed(2)} ${(y - ny).toFixed(2)}`);
  });
  return `M${left.concat(right.reverse()).join("L")}Z`;
}

/**
 * As cinco faixas da abertura. Elas desenham as iniciais e, com a rolagem,
 * afinam e se separam até cada fio terminar no item da sua cor.
 */
export default function HeroRibbon() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    const home = el?.parentElement;
    const hero = home?.querySelector<HTMLElement>("[data-hero]");
    const title = hero?.querySelector("h1");
    const list = home?.querySelector<HTMLElement>("[data-abilities]");
    if (!el || !home || !hero || !title || !list) return;

    const still = prefersReducedMotion();
    const all = (name: string) =>
      Array.from(el.querySelectorAll<SVGPathElement>(`[data-${name}]`));
    const ribbons = all("lane");
    const threads = all("thread");
    const reveals = all("reveal");
    let lanes: Lane[] = [];
    let intro = still ? 1 : 0;
    let width = 0;
    let height = 0;
    let frame = 0;

    const paint = () => {
      for (const { ribbon, ribbonLength, reveal, revealLength, end } of lanes) {
        const scrolled = still ? 1 : Math.min(1, Math.max(0, window.scrollY / end));
        ribbon.style.strokeDashoffset = String(ribbonLength * (1 - intro));
        reveal.style.strokeDashoffset = String(revealLength * (1 - intro * scrolled));
      }
    };

    const layout = () => {
      const base = home.getBoundingClientRect();
      const w = base.width;
      // Ao sair da página o observador ainda avisa, já sem nada para medir.
      if (!w) return;
      const h = hero.offsetHeight;
      const small = w < 700;
      const band = small ? w * 0.028 : Math.min(w * 0.0225, h * 0.036);

      // As iniciais ficam entre os botões do topo e o nome, em qualquer altura.
      const top = Math.max(h * 0.2, 84 + band * 2.5);
      const titleTop = title.getBoundingClientRect().top - base.top;
      const bottom = Math.min(h * (small ? 0.52 : 0.61), titleTop - band * 3.2);
      // Com pouca altura as curvas fecham mais, senão uma passaria por cima da outra.
      const radius = Math.min(band * 3.4, Math.max(band * 2.6, (bottom - top) / 2));
      const cLeft = small ? w * 0.13 : w * 0.37;
      const cWidth = small ? w * 0.24 : w * 0.17;
      const aLeft = cLeft + cWidth + band * (small ? 7 : 7.6);
      const aRight = aLeft + (small ? w * 0.27 : w * 0.2);
      // A fita larga acaba logo abaixo da abertura e ali começam os fios.
      const joint = h + 6;
      const under = h * 1.02 + band * 6.5;
      const down = small ? w * 0.12 : w * 0.2;

      const names = Array.from(list.querySelectorAll("h2"), (name) => {
        const box = name.getBoundingClientRect();
        return { left: box.left - base.left, y: box.top - base.top + box.height / 2 };
      });
      const stop = names[0].left - (small ? 14 : 30);

      lanes = LAYERS.map((layer, i) => {
        const ribbon = ribbons[i];
        const reveal = reveals[i];
        const offset = -laneOffset(i, 5, band);

        const initials: Point[] = [
          [cLeft + cWidth + band * 0.9, top],
          [cLeft, top],
          [cLeft, bottom],
          [aLeft, bottom],
          [aLeft, top],
          [aRight, top],
          [aRight, joint + 1],
        ];
        ribbon.setAttribute("d", ribbonPath(initials, radius, offset));
        ribbon.setAttribute("stroke-width", String(band * 1.02));

        const descent: Point[] = [
          [aRight, joint],
          [aRight, under],
          [down, under],
          [down, under + radius * 2],
        ];
        const beam = ribbonPath(descent, radius, offset);
        const x = down - offset;
        const { y } = names[layer];
        const r = Math.min(band * (small ? 1.7 : 1.5), (stop - x) * 0.8);
        reveal.setAttribute(
          "d",
          `${beam.slice(0, beam.lastIndexOf("L"))}L${x} ${y - r}` +
            `A${r} ${r} 0 0 0 ${x + r} ${y}L${stop} ${y}`,
        );
        reveal.setAttribute("stroke-width", String(band * 1.5));

        const ribbonLength = ribbon.getTotalLength();
        const revealLength = reveal.getTotalLength();
        ribbon.style.strokeDasharray = String(ribbonLength);
        reveal.style.strokeDasharray = String(revealLength);

        const steps = Math.ceil(revealLength / 3);
        const points = Array.from({ length: steps + 1 }, (_, n) =>
          reveal.getPointAtLength((revealLength * n) / steps),
        );
        // Todas terminam de afinar juntas, onde começa a curva que desce.
        const until = points.findIndex((point) => point.x <= down + radius);
        const thin = band * (small ? 0.5 : 0.4);
        threads[i].setAttribute("d", taper(points, band * 1.02, thin, until));

        const mask = reveal.parentElement;
        mask?.setAttribute("x", "0");
        mask?.setAttribute("y", String(joint));
        mask?.setAttribute("width", String(w));
        mask?.setAttribute("height", String(names[4].y + band - joint));

        // O fio chega logo depois de o item aparecer embaixo na tela.
        const end = Math.max(1, y - window.innerHeight * 0.78);
        return { ribbon, ribbonLength, reveal, revealLength, end };
      });

      el.setAttribute("height", String(names[4].y + band));
      width = w;
      height = h;
      paint();
    };

    // As faixas se afastam e voltam a encostar quando alguém clica nelas.
    const onClick = (event: MouseEvent) => {
      if (still) return;
      const box = el.getBoundingClientRect();
      const point = new DOMPoint(event.clientX - box.left, event.clientY - box.top);
      if (!ribbons.some((path) => path.isPointInStroke(point))) return;
      ribbons.forEach((path, i) => {
        const full = Number(path.getAttribute("stroke-width"));
        path.animate(
          [
            { strokeWidth: `${full}px` },
            { strokeWidth: `${full * 0.25}px`, offset: 0.35 },
            { strokeWidth: `${full}px` },
          ],
          { duration: 700, delay: i * 55, easing: EASE_OUT },
        );
      });
    };

    let alive = true;
    const observer = new ResizeObserver(() => {
      const box = home.getBoundingClientRect();
      if (box.width !== width || hero.offsetHeight !== height) layout();
    });

    void document.fonts.ready.then(() => {
      if (!alive) return;
      layout();
      observer.observe(home);
      observer.observe(hero);
      if (still) return;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1700);
        intro = 1 - (1 - t) ** 4;
        paint();
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });

    window.addEventListener("scroll", paint, { passive: true });
    hero.addEventListener("click", onClick);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", paint);
      hero.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <svg ref={svg} className="hero-ribbon" aria-hidden="true">
      {LAYERS.map((layer) => (
        <mask key={layer} id={`thread-${layer}`} maskUnits="userSpaceOnUse">
          <path data-reveal="" fill="none" stroke="#fff" />
        </mask>
      ))}
      {LAYERS.map((layer) => (
        <path
          key={layer}
          data-thread=""
          fill={`var(--c${layer})`}
          mask={`url(#thread-${layer})`}
        />
      ))}
      {LAYERS.map((layer) => (
        <path key={layer} data-lane="" fill="none" stroke={`var(--c${layer})`} />
      ))}
    </svg>
  );
}
