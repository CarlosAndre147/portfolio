"use client";

import { FiGithub, FiLinkedin } from "react-icons/fi";
import type { Dictionary } from "@/lib/dictionaries/types";

const socialIcons = {
  FiGithub,
  FiLinkedin,
} as const;

interface FooterProps {
  dict: Dictionary;
}

export default function Footer({ dict }: FooterProps) {
  const { personalInfo, common } = dict;

  return (
    <footer className="py-12 border-t border-[var(--border-color)] bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-[var(--text-secondary)] text-xs md:text-sm text-center md:text-left leading-relaxed">
          © {new Date().getFullYear()} {personalInfo.name}. {common.allRightsReserved}
        </div>

        <div className="flex items-center gap-6">
          {personalInfo.socialLinks.map((link) => {
            const IconComponent =
              socialIcons[link.icon as keyof typeof socialIcons];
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
