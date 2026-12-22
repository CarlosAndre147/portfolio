"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { EASE_IN_OUT, prefersReducedMotion } from "@/lib/motion";
import { readPlace, restorePlace } from "@/lib/place";

const BANDS = [0, 1, 2, 3, 4];

// Fora do componente porque trocar de idioma remonta o layout inteiro, e a
// tela nova precisa saber que chegou coberta pelas faixas.
let covered = false;
let place: ReturnType<typeof readPlace> = null;

const TransitionContext = createContext<(href: string, keepPlace?: boolean) => void>(() => {});

export default function StripeTransition({ children }: { children: ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const move = useCallback((from: string, to: string, origin: string) => {
    const bands = Array.from(curtain.current?.children ?? []) as HTMLElement[];
    return bands.map((band, i) => {
      band.style.transformOrigin = origin;
      return band.animate([{ transform: from }, { transform: to }], {
        duration: 380,
        delay: i * 40,
        easing: EASE_IN_OUT,
        fill: "both",
      });
    });
  }, []);

  const uncover = useCallback(() => {
    if (!covered) return;
    covered = false;
    move("scaleX(1)", "scaleX(0)", "100% 50%");
  }, [move]);

  useLayoutEffect(() => {
    if (place) restorePlace(place);
    place = null;
    uncover();
  }, [pathname, uncover]);

  const go = useCallback(
    (href: string, keepPlace = false) => {
      const push = () => {
        place = keepPlace ? readPlace() : null;
        router.push(href, { scroll: !place });
      };
      if (prefersReducedMotion()) return push();
      if (covered) return;
      covered = true;
      const last = move("scaleX(0)", "scaleX(1)", "0% 50%").at(-1);
      const navigate = () => {
        push();
        // Se a página não chegar, a tela não pode ficar presa atrás das faixas.
        window.setTimeout(uncover, 5000);
      };
      if (last) last.finished.then(navigate, navigate);
      else navigate();
    },
    [move, router, uncover],
  );

  return (
    <TransitionContext value={go}>
      {children}
      <div ref={curtain} className="curtain" aria-hidden="true">
        {BANDS.map((i) => (
          <i key={i} style={{ background: `var(--c${i})` }} />
        ))}
      </div>
    </TransitionContext>
  );
}

/** Link comum, com as faixas cobrindo a tela entre uma página e outra. */
export function StripeLink({
  href,
  keepPlace,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** Abre a outra página no mesmo ponto da leitura, e não no topo. */
  keepPlace?: boolean;
}) {
  const go = useContext(TransitionContext);
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || event.button !== 0 || newTab) return;
    event.preventDefault();
    go(href, keepPlace);
  };
  return <Link href={href} onClick={handleClick} {...props} />;
}
