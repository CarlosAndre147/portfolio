"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import CopyEmail from "./CopyEmail";
import ThemeToggle from "./ThemeToggle";
import { StripeLink } from "./StripeTransition";
import type { headerProps } from "@/lib/client-copy";

interface HeaderProps extends ReturnType<typeof headerProps> {
  /** Nas páginas de projeto, para onde o Voltar leva. */
  backHref?: string;
}

export default function Header({ lang, nav, email, cv, ui, backHref }: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const otherLang = lang === "pt" ? "en" : "pt";

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));
      if (Math.abs(y - previous) < 6 && y > 40) return;
      const el = header.current;
      if (el) {
        el.dataset.place = y < 40 ? "top" : y > previous ? "away" : "over";
      }
      previous = y;
    };
    // Quem chega no meio da página precisa do fundo atrás do menu.
    if (previous >= 40 && header.current) header.current.dataset.place = "over";
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div ref={progress} className="progress" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ background: `var(--c${i})` }} />
        ))}
      </div>
      <header ref={header} className="header" data-place="top">
        <nav aria-label={ui.mainNav}>
          {backHref ? (
            <StripeLink href={backHref}>{ui.back}</StripeLink>
          ) : (
            <>
              <a href="#what">{nav.what}</a>
              <a href="#projects">{nav.projects}</a>
              <a href="#about">{nav.about}</a>
              <a href="#contact">{nav.contact}</a>
            </>
          )}
        </nav>
        <a href={cv} target="_blank" rel="noopener noreferrer">
          {ui.resume}
        </a>
        <CopyEmail
          email={email}
          label={ui.copyEmail}
          copiedLabel={ui.emailCopied}
          className="btn-small"
        />
        <StripeLink
          href={pathname.replace(/^\/[^/]+/, `/${otherLang}`)}
          keepPlace
          hrefLang={otherLang}
          lang={otherLang}
          aria-label={`${ui.switchLang}, ${ui.switchLangLabel}`}
        >
          {ui.switchLang}
        </StripeLink>
        <ThemeToggle label={ui.toggleTheme} />
      </header>
    </>
  );
}
