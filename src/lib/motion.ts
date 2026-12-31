/* How the pictures move. The stripes are drawn when a picture comes into view, and then it makes a
   gesture of its own, which repeats when the mouse comes back. */

type Piece = SVGGraphicsElement;
type Move = [target: Element, frames: Keyframe[], options: KeyframeAnimationOptions];
type Gesture = (pieces: Piece[], svg: SVGSVGElement) => Move[];

const EASE_OUT = "cubic-bezier(0.2, 0, 0, 1)";
const EASE_IN_OUT = "cubic-bezier(0.6, 0, 0.2, 1)";
const SWING = "ease-in-out";

/** How long the stripes have been drawing when the gesture starts. */
const DRAWN = 760;

/** The blocks of the new window, on their way from the old monitor and over the arrow. */
const BLOCKS = [
  ["translate(-146px, -241px) rotate(-9deg) scale(0.73, 0.92)", "translate(94px, -196px) rotate(24deg) scale(0.4, 0.8)"],
  ["translate(-158px, -233px) rotate(7deg) scale(0.83, 0.92)", "translate(19px, -196px) rotate(24deg) scale(0.36, 0.8)"],
  ["translate(-165px, -233px) rotate(5deg) scale(0.47, 0.92)", "translate(54px, -230px) rotate(24deg) scale(0.18, 0.8)"],
];

/** The pieces come from another place and stop in their own. */
const arrivals: Partial<Record<string, Gesture>> = {
  /* The lights go on from the ground up. */
  sales: (windows) =>
    windows.map((window, i) => [
      window,
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 420, delay: (windows.length - 1 - i) * 170, easing: EASE_OUT },
    ]),
  finance: (bars) =>
    bars.map((bar, i) => [
      bar,
      [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
      { duration: 380, delay: i * 45, easing: EASE_OUT },
    ]),
  merge: (disks) =>
    disks.map((disk, i) => [
      disk,
      [
        { transform: "translateY(-46px)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 460, delay: (disks.length - 1 - i) * 150, easing: EASE_OUT },
    ]),
  estate: (blocks) =>
    blocks.map((block, i) => [
      block,
      [
        { transform: BLOCKS[i][0], easing: EASE_IN_OUT },
        { transform: BLOCKS[i][1], offset: 0.5, easing: EASE_OUT },
        { transform: "none" },
      ],
      { duration: 1250, delay: i * 190 },
    ]),
  /* The clock of the thread, which `unwind` follows. */
  therapy: ([thread]) => [[thread, [], { duration: 2000, easing: SWING }]],
  /* The hand opens around the point where the cards are held. */
  mat: (cards) =>
    cards.map((card, i) => {
      const { x, y } = card.getBBox();
      card.style.transformOrigin = `${205 - x}px ${430 - y}px`;
      return [
        card,
        [{ transform: `rotate(${(2 - i) * 12}deg)` }, { transform: "rotate(0deg)" }],
        { duration: 700, easing: EASE_OUT },
      ];
    }),
};

/** The pieces leave their place and come back to it. */
const waves: Record<string, Gesture> = {
  mcp: (_, svg) => [
    [
      svg,
      [
        { transform: "translateY(0)" },
        { transform: "translateY(9%)", offset: 0.4 },
        { transform: "translateY(-4%)", offset: 0.75 },
        { transform: "translateY(0)" },
      ],
      { duration: 900, easing: SWING },
    ],
  ],
  /* Someone is typing. */
  assistant: (dots) =>
    dots.map((dot, i) => [
      dot,
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-30px)", offset: 0.3 },
        { transform: "translateY(0)", offset: 0.6 },
        { transform: "translateY(0)" },
      ],
      { duration: 720, delay: i * 130, iterations: 2, easing: SWING },
    ]),
  router: (heads) =>
    heads.map((head, i) => [
      head,
      [
        { transform: "translate(0, 0)" },
        { transform: ["translateX(-15px)", "translateX(15px)", "translateX(-15px)", "translateX(15px)", "translateY(-15px)"][i], offset: 0.4 },
        { transform: "translate(0, 0)" },
      ],
      { duration: 620, delay: i * 110, easing: SWING },
    ]),
  access: (shackle) =>
    shackle.map((stripe) => [
      stripe,
      [
        { transform: "translateY(0)", easing: EASE_OUT },
        { transform: "translateY(-34px)", offset: 0.4 },
        { transform: "translateY(-34px)", offset: 0.65, easing: "ease-in" },
        { transform: "translateY(0)" },
      ],
      { duration: 1000 },
    ]),
  /* It blinks twice and shakes its head. */
  skulled: (eyes, svg) => [
    ...eyes.map((eye): Move => [
      eye,
      [1, 0.08, 1, 0.08, 1].map((open) => ({ transform: `scaleY(${open})` })),
      { duration: 620, easing: SWING },
    ]),
    [svg, [0, -4, 4, -3, 2, 0].map((angle) => ({ transform: `rotate(${angle}deg)` })), { duration: 620, easing: SWING }],
  ],
  question: ([dot]) => [
    [
      dot,
      [{ transform: "translateY(0)" }, { transform: "translateY(-30px)", offset: 0.35 }, { transform: "translateY(0)" }],
      { duration: 520, easing: SWING },
    ],
  ],
};

/** Each stripe grows along its line, and the filled shapes appear when it is half way. The heads of
    the arrows wait for the end of theirs. */
const draw = (svg: SVGSVGElement): Move[] => [
  ...[...svg.querySelectorAll('[class^="line-"]')].map((line, i): Move => [
    line,
    [
      { strokeDasharray: "1 1", strokeDashoffset: 1 },
      { strokeDasharray: "1 1", strokeDashoffset: 0 },
    ],
    { duration: 1200, delay: i * 55, easing: EASE_IN_OUT },
  ]),
  ...[...svg.querySelectorAll('[class^="fill-"]')].map((shape): Move => [
    shape,
    [{ opacity: 0 }, { opacity: 1 }],
    { duration: 300, delay: svg.dataset.art === "router" ? 850 : 550 },
  ]),
];

const STEPS = 180;
const TAIL = 20;

/** `order` goes from 0, fully tangled, to 1, a spiral that leaves through the neck. */
function threadPath(order: number): string {
  const points: string[] = [];
  const add = (x: number, y: number) => points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const [angle, reach, loop] = [t * Math.PI * 4, 7 + t * 65, t * Math.PI * 15];
    const spiral = [200 + Math.cos(angle) * reach, 178 + Math.sin(angle) * reach];
    const mess = [
      200 + (34 + 9 * Math.sin(t * 17)) * Math.cos(loop) + 32 * Math.sin(t * 10 + 1),
      176 + (31 + 9 * Math.cos(t * 13)) * Math.sin(loop) + 34 * Math.cos(t * 7.5),
    ];
    // The end of the thread settles last and already touches the tail.
    const k = Math.max(Math.min(1, Math.max(0, order * 1.6 - (1 - t) * 0.6)), t ** 14);
    add(mess[0] + (spiral[0] - mess[0]) * k, mess[1] + (spiral[1] - mess[1]) * k);
  }
  for (let i = 1; i <= TAIL; i++) {
    const t = i / TAIL;
    const u = 1 - t;
    add(
      272 * (u ** 3 + 3 * u * u * t) + 193 * (3 * u * t * t + t ** 3),
      178 * u ** 3 + 284 * 3 * u * u * t + 262 * 3 * u * t * t + 432 * t ** 3,
    );
  }
  return `M${points.join("L")}`;
}

/** The thread changes shape, and not every browser can animate a path by itself. */
function unwind(thread: Element, rest: string, clock: Animation) {
  const progress = clock.effect?.getComputedTiming().progress;
  thread.setAttribute("d", progress == null ? rest : threadPath(progress));
  if (progress != null) requestAnimationFrame(() => unwind(thread, rest, clock));
}

/** `drawn` is for a picture that was already on the screen, on the page before this one. */
export function bringToLife(svg: SVGSVGElement, drawn: boolean) {
  const name = svg.dataset.art!;
  const pieces = [...svg.querySelectorAll<Piece>("[data-part]")];
  const thread = name === "therapy" ? pieces[0] : undefined;
  const rest = thread?.getAttribute("d") ?? "";
  let running: Animation[] = [];

  /** The first time it draws the picture. A repeat takes the pieces away and brings them back. */
  const prepare = (first: boolean) => {
    const arrival = arrivals[name];
    const moves = (arrival ?? waves[name])(pieces, svg).map(([target, frames, options]): Move => [
      target,
      frames,
      {
        ...options,
        ...(first && { delay: DRAWN + Number(options.delay ?? 0) }),
        ...(!first && arrival && { iterations: 2, direction: "alternate-reverse" }),
      },
    ]);
    running = [...(first ? draw(svg) : []), ...moves].map(([target, frames, options]) => {
      const animation = target.animate(frames, { fill: "backwards", ...options });
      animation.pause();
      return animation;
    });
    if (first) thread?.setAttribute("d", threadPath(0));
  };

  const start = () => {
    for (const animation of running) animation.play();
    if (thread) unwind(thread, rest, running.at(-1)!);
  };

  const repeat = () => {
    if (running.some(({ playState }) => playState !== "finished")) return;
    prepare(false);
    start();
  };

  if (!drawn) prepare(true);
  new IntersectionObserver(
    ([{ isIntersecting }], observer) => {
      if (!isIntersecting) return;
      observer.disconnect();
      // The page change takes 0.3 s.
      if (drawn) setTimeout(repeat, 450);
      else start();
    },
    { threshold: 0.35 },
  ).observe(svg);

  // Inside a link, a tap opens the page.
  const link = svg.closest("a");
  (link ?? svg).addEventListener("pointerenter", (event) => {
    if (!link || (event as PointerEvent).pointerType === "mouse") repeat();
  });

  window.addEventListener("beforeprint", () => {
    for (const animation of running) animation.finish();
    thread?.setAttribute("d", rest);
  });
}
