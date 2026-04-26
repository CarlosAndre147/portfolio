"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

interface LanguageToggleProps {
  lang: string;
}

type TransitionCapableDocument = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => void;
};

export default function LanguageToggle({ lang }: LanguageToggleProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    document.body.style.transition = "opacity 220ms ease";
    document.body.style.opacity = "1";

    const resetTimer = window.setTimeout(() => {
      document.body.style.transition = "";
      setIsSwitching(false);
    }, 220);

    return () => window.clearTimeout(resetTimer);
  }, [pathname]);

  const toggleLanguage = () => {
    if (isSwitching) return;
    setIsSwitching(true);

    const newLang = lang === "pt" ? "en" : "pt";
    const segments = pathname.split("/");
    segments[1] = newLang;
    const nextPath = segments.join("/");

    const doc = document as TransitionCapableDocument;
    document.body.style.transition = "opacity 220ms ease";
    document.body.style.opacity = "0.55";

    if (typeof doc.startViewTransition === "function") {
      window.setTimeout(() => {
        doc.startViewTransition(() => {
          router.push(nextPath);
        });
      }, 120);
      return;
    }

    window.setTimeout(() => {
      router.push(nextPath);
    }, 120);
  };

  return (
    <button
      onClick={toggleLanguage}
      disabled={isSwitching}
      aria-busy={isSwitching}
      className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all uppercase tracking-tighter"
    >
      {lang === "pt" ? "EN" : "PT"}
    </button>
  );
}
