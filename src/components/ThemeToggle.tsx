"use client";

import { useLayoutEffect, useSyncExternalStore, type MouseEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Theme = "light" | "dark";

function savedTheme(): Theme {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    // Navegação privada pode bloquear o armazenamento.
  }
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export default function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);

  // Trocar de idioma recria o <html> e leva junto o atributo do tema.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.theme) {
      document.documentElement.dataset.theme = savedTheme();
    }
  });

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Sem armazenamento, o tema vale só para esta visita.
      }
    };
    if (!document.startViewTransition || prefersReducedMotion()) return apply();

    const box = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--y", `${box.top + box.height / 2}px`);
    const transition = document.startViewTransition(apply);
    // Dois cliques seguidos cancelam a primeira transição, e isso não é erro.
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
  };

  return (
    <button type="button" className="theme" aria-label={label} title={label} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18Z" />
      </svg>
    </button>
  );
}
