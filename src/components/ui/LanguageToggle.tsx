"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function LanguageToggle() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useLanguage();

  const toggleLanguage = () => {
    const newLang = lang === "pt" ? "en" : "pt";
    const segments = pathname.split("/");
    segments[1] = newLang;
    router.push(segments.join("/"));
  };

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all uppercase tracking-tighter"
    >
      {lang === "pt" ? "EN" : "PT"}
    </button>
  );
}
