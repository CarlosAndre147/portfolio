"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import * as Icons from "react-icons/fi";

export default function Footer() {
  const { dict } = useLanguage();
  const { personalInfo, common } = dict;

  return (
    <footer className="py-12 border-t border-[var(--border-color)] bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-[var(--text-secondary)] text-sm">
          © {new Date().getFullYear()} {personalInfo.name}. {common.allRightsReserved}
        </div>

        <div className="flex items-center gap-6">
          {personalInfo.socialLinks.map((link) => {
            const IconComponent = Icons[link.icon as keyof typeof Icons];
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                aria-label={link.ariaLabel}
              >
                {IconComponent && <IconComponent size={20} />}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
