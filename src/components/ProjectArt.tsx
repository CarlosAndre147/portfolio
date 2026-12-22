"use client";

import { useEffect, useId, useRef } from "react";
import { laneOffset, ribbonPath, type Point } from "@/lib/ribbon";
import { EASE_IN_OUT, EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import type { ProjectId } from "@/lib/dictionaries/types";

interface ProjectArtProps {
  id: ProjectId;
  layers: number[];
}

const color = (i: number) => `var(--c${i})`;

function Ribbon({
  points,
  radius,
  layers,
  width,
}: {
  points: readonly Point[];
  radius: number | readonly number[];
  layers: number[];
  width: number;
}) {
  return layers.map((layer, i) => (
    <path
      key={layer}
      data-draw=""
      pathLength={1}
      d={ribbonPath(points, radius, laneOffset(i, layers.length, width))}
      stroke={color(layer)}
      strokeWidth={width + 0.4}
      style={{ transitionDelay: `${i * 70}ms` }}
    />
  ));
}

/**
 * Contorno arredondado como linha aberta. O fim passa um pouco do começo para
 * não sobrar um risco na emenda depois que o traço termina de se desenhar.
 */
function outline(x: number, y: number, w: number, h: number, r: number) {
  const arc = `a${r} ${r} 0 0 1 `;
  return (
    `M${x + w / 2} ${y}H${x + w - r}${arc}${r} ${r}v${h - 2 * r}${arc}${-r} ${r}` +
    `H${x + r}${arc}${-r} ${-r}v${2 * r - h}${arc}${r} ${-r}H${x + w / 2 + 2}`
  );
}

/* ---------- Plataforma de vendas: um prédio ---------- */

function Building({ layers }: { layers: number[] }) {
  return (
    <>
      <Ribbon
        points={[
          [60, 410],
          [60, 60],
          [340, 60],
          [340, 410],
        ]}
        radius={56}
        layers={layers}
        width={18}
      />
      {[150, 230, 310].map((y, i) => (
        <rect key={y} data-part="" x={160} y={y - 17} width={80} height={34} fill={color(i + 1)} />
      ))}
    </>
  );
}

/* ---------- WhatsApp com IA: um balão digitando ---------- */

function Balloon({ layers }: { layers: number[] }) {
  return (
    <>
      <Ribbon
        points={[
          [130, 412],
          [130, 312],
          [52, 312],
          [52, 60],
          [360, 60],
          [360, 312],
          [205, 312],
        ]}
        radius={[0, 38, 38, 74, 74, 74, 0]}
        layers={layers}
        width={23}
      />
      {[130, 206, 282].map((x, i) => (
        <circle key={x} data-part="" cx={x} cy={186} r={20} fill={color(i)} />
      ))}
    </>
  );
}

/* ---------- Migração: do monitor velho para a janela nova ---------- */

const MOVED = [
  { x: 194, y: 298, w: 60, from: "translate(-146px,-241px) rotate(-9deg) scale(.73,.92)", via: "translate(94px,-196px) rotate(24deg) scale(.4,.8)" },
  { x: 264, y: 298, w: 70, from: "translate(-158px,-233px) rotate(7deg) scale(.83,.92)", via: "translate(19px,-196px) rotate(24deg) scale(.36,.8)" },
  { x: 194, y: 332, w: 140, from: "translate(-165px,-233px) rotate(5deg) scale(.47,.92)", via: "translate(54px,-230px) rotate(24deg) scale(.18,.8)" },
];

function Migration({ layers }: { layers: number[] }) {
  const band = 22;
  return (
    <>
      <g fill="none" stroke="var(--faded)" strokeWidth={band}>
        <path data-draw="" pathLength={1} d={outline(29, 29, 172, 132, 20)} />
      </g>
      <g fill="var(--faded)">
        <path d="M92 171h46v21h30a4 4 0 0 1 4 4v14H58v-14a4 4 0 0 1 4-4h30Z" />
        <rect x={56} y={58} width={44} height={22} rx={3} transform="rotate(-9 78 69)" />
        <rect x={112} y={66} width={58} height={22} rx={3} transform="rotate(7 141 77)" />
        <rect x={66} y={100} width={66} height={22} rx={3} transform="rotate(5 99 111)" />
      </g>
      <g data-arrow="">
        <Ribbon
          points={[
            [226, 95],
            [318, 95],
            [318, 178],
          ]}
          radius={44}
          layers={layers}
          width={band}
        />
        <path d="M270 174H366L318 220Z" fill={color(0)} />
      </g>
      {layers.map((layer, i) => (
        <path
          key={layer}
          data-draw=""
          pathLength={1}
          d={outline(
            132 + band * (i + 0.5),
            236 + band * (i + 0.5),
            262 - band * (2 * i + 1),
            180 - band * (2 * i + 1),
            42 - band * (i + 0.5),
          )}
          stroke={color(layer)}
          strokeWidth={band + 0.4}
          style={{ transitionDelay: `${200 + i * 70}ms` }}
        />
      ))}
      {MOVED.map(({ x, y, w }, i) => (
        <rect key={i} data-part="" x={x} y={y} width={w} height={24} rx={3} fill={color(i + 2)} />
      ))}
    </>
  );
}

/* ---------- Psicologia: o fio embolado que se desenrola ---------- */

const HEAD =
  "M112 424C112 380 108 350 84 314C54 270 40 232 40 186C40 92 114 26 206 26C298 26 354 82 358 158C359 174 357 186 362 198L388 248C393 259 388 267 376 269L364 271C364 281 369 287 367 297C366 304 359 306 359 311C364 318 365 325 361 333C358 342 361 352 356 364C349 380 330 384 306 380C286 377 274 386 274 404V424";

const THREAD_STEPS = 220;
const TAIL_STEPS = 24;

/** `order` vai de 0, todo embolado, a 1, uma espiral que sai pelo pescoço. */
function threadPath(order: number): string {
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
    // O fim do fio se arruma por último e já encosta na cauda.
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

function Mind({ layers }: { layers: number[] }) {
  const clip = useId();
  const band = 22;
  return (
    <>
      <clipPath id={clip}>
        <path d={`${HEAD}Z`} />
      </clipPath>
      {/* Traços cada vez mais finos sobre o mesmo contorno viram faixas que seguem o perfil. */}
      <g clipPath={`url(#${clip})`} fill="none" strokeLinejoin="round">
        {layers.toReversed().map((layer, i) => (
          <path
            key={layer}
            data-draw=""
            pathLength={1}
            d={HEAD}
            stroke={color(layer)}
            strokeWidth={band * 2 * (layers.length - i)}
            style={{ transitionDelay: `${i * 90}ms` }}
          />
        ))}
        <path
          data-part=""
          data-thread=""
          d={threadPath(1)}
          stroke={color(2)}
          strokeWidth={14}
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

/* ---------- Skulled: um crânio que olha para o mouse ---------- */

function Skull({ layers }: { layers: number[] }) {
  return (
    <g data-skull="">
      <Ribbon
        points={[
          [142, 412],
          [142, 302],
          [52, 302],
          [52, 45],
          [358, 45],
          [358, 302],
          [268, 302],
          [268, 412],
        ]}
        radius={[0, 38, 44, 106, 106, 44, 38, 0]}
        layers={layers}
        width={18}
      />
      <g data-eyes="">
        <circle data-part="" cx={160} cy={190} r={30} fill={color(4)} />
        <circle data-part="" cx={250} cy={190} r={30} fill={color(4)} />
      </g>
    </g>
  );
}

const ART = {
  vendas: Building,
  whats: Balloon,
  legado: Migration,
  psico: Mind,
  skulled: Skull,
};

/** Movimento próprio de cada arte. Roda quando ela aparece e a cada clique. */
function play(id: ProjectId, svg: SVGSVGElement, delay: number): () => void {
  const parts = Array.from(svg.querySelectorAll<SVGElement>("[data-part]"));
  const running: Animation[] = [];
  const run = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) =>
    running.push(el.animate(frames, { fill: "backwards", ...options }));
  let frame = 0;

  if (id === "vendas") {
    parts.forEach((part, i) =>
      run(part, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
        duration: 420,
        delay: delay + (parts.length - 1 - i) * 170,
        easing: EASE_OUT,
      }),
    );
  }

  if (id === "whats") {
    parts.forEach((part, i) => {
      run(
        part,
        [
          { transform: "translateY(0)" },
          { transform: "translateY(-30px)", offset: 0.3 },
          { transform: "translateY(0)", offset: 0.6 },
          { transform: "translateY(0)" },
        ],
        { duration: 720, delay: delay + i * 130, iterations: 2, easing: "ease-in-out" },
      );
    });
  }

  if (id === "legado") {
    parts.forEach((part, i) => {
      const { from, via } = MOVED[i];
      run(
        part,
        [
          { transform: from, easing: EASE_IN_OUT },
          { transform: via, offset: 0.5, easing: EASE_OUT },
          { transform: "none" },
        ],
        { duration: 1250, delay: delay + i * 190 },
      );
    });
    const arrow = svg.querySelector("[data-arrow]");
    if (arrow) {
      run(
        arrow,
        [
          { transform: "none" },
          { transform: "translate(9px, 9px)", offset: 0.4 },
          { transform: "none" },
        ],
        { duration: 620, delay: delay + 380, iterations: 2, easing: "ease-in-out" },
      );
    }
  }

  if (id === "psico") {
    const thread = svg.querySelector("[data-thread]");
    if (thread) {
      const start = performance.now() + delay;
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 2000));
        thread.setAttribute("d", threadPath(t * t * (3 - 2 * t)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      thread.setAttribute("d", threadPath(0));
      frame = requestAnimationFrame(step);
    }
  }

  if (id === "skulled") {
    parts.forEach((part) =>
      run(
        part,
        [
          { transform: "scaleY(1)" },
          { transform: "scaleY(.08)", offset: 0.25 },
          { transform: "scaleY(1)", offset: 0.5 },
          { transform: "scaleY(.08)", offset: 0.75 },
          { transform: "scaleY(1)" },
        ],
        { duration: 620, delay, easing: "ease-in-out" },
      ),
    );
    const skull = svg.querySelector("[data-skull]");
    if (skull) {
      run(
        skull,
        [0, -4, 4, -3, 2, 0].map((deg) => ({ transform: `rotate(${deg}deg)` })),
        { duration: 620, delay, easing: "ease-in-out" },
      );
    }
  }

  return () => {
    cancelAnimationFrame(frame);
    running.forEach((animation) => animation.cancel());
    svg.querySelector("[data-thread]")?.setAttribute("d", threadPath(1));
  };
}

export default function ProjectArt({ id, layers }: ProjectArtProps) {
  const svg = useRef<SVGSVGElement>(null);
  const stop = useRef<() => void>(() => {});
  const Art = ART[id];

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const still = prefersReducedMotion();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.dataset.seen = "true";
        if (!still) stop.current = play(id, el, 950);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);

    const eyes = el.querySelector<SVGGElement>("[data-eyes]");
    const look = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height * 0.44);
      const reach = 13 * Math.min(1, Math.hypot(dx, dy) / 300);
      const angle = Math.atan2(dy, dx);
      eyes!.style.transform = `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px)`;
    };
    if (eyes && !still) window.addEventListener("pointermove", look, { passive: true });

    return () => {
      observer.disconnect();
      stop.current();
      window.removeEventListener("pointermove", look);
    };
  }, [id]);

  const replay = () => {
    if (!svg.current || prefersReducedMotion()) return;
    stop.current();
    stop.current = play(id, svg.current, 0);
  };

  return (
    <svg
      ref={svg}
      className="art"
      viewBox="0 0 410 430"
      data-seen="false"
      aria-hidden="true"
      onClick={replay}
    >
      <Art layers={layers} />
    </svg>
  );
}
