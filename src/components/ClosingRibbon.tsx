"use client";

import { useEffect, useRef, useState } from "react";
import { laneOffset, ribbonPath } from "@/lib/ribbon";

/** As cinco faixas juntas de novo, de um lado ao outro do rodapé. */
export default function ClosingRibbon() {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const resize = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        view.disconnect();
      },
      { threshold: 0.3 },
    );
    resize.observe(el);
    view.observe(el);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  const small = width < 700;
  const band = small ? 11 : 30;
  const height = small ? 190 : 430;

  return (
    <div ref={box} className="closing" aria-hidden="true">
      {width > 0 && (
        <svg className="art" viewBox={`0 0 ${width} ${height}`} data-seen={seen}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              data-draw=""
              pathLength={1}
              d={ribbonPath(
                [
                  [-20, band * 3],
                  [width * 0.62, band * 3],
                  [width * 0.62, height - band * 3],
                  [width + 20, height - band * 3],
                ],
                band * 3.4,
                laneOffset(i, 5, band),
              )}
              stroke={`var(--c${i})`}
              strokeWidth={band + 0.5}
              style={{ transitionDelay: `${i * 70}ms` }}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
