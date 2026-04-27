"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import type { NavItem, PersonalInfo } from "@/lib/types";

interface NavbarProps {
  navItems: NavItem[];
  personalInfo: Pick<PersonalInfo, "firstName">;
  lang: string;
}

const MOBILE_ANCHOR_OFFSET_RATIO = 0.05;

export default function Navbar({ navItems, personalInfo, lang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    shouldCloseMenu = false
  ) => {
    if (!href.startsWith("#")) {
      if (shouldCloseMenu) setIsOpen(false);
      return;
    }

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);
    if (!targetElement) {
      if (shouldCloseMenu) setIsOpen(false);
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
      event.preventDefault();

      const elementRect = targetElement.getBoundingClientRect();
      const elementTop = window.scrollY + elementRect.top;
      const mobileOffset = window.innerHeight * MOBILE_ANCHOR_OFFSET_RATIO;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollTarget = Math.max(0, Math.min(elementTop - mobileOffset, maxScroll));

      window.scrollTo({
        top: scrollTarget,
        behavior: "smooth",
      });

      if (shouldCloseMenu) setIsOpen(false);
      return;
    }

    event.preventDefault();

    const elementRect = targetElement.getBoundingClientRect();
    const elementTop = window.scrollY + elementRect.top;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const centeredTarget = elementTop - (window.innerHeight - elementRect.height) / 2;
    const scrollTarget = Math.max(0, Math.min(centeredTarget, maxScroll));

    window.scrollTo({
      top: scrollTarget,
      behavior: "smooth",
    });

    if (shouldCloseMenu) setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const nextScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border-color)] py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(event) => handleAnchorClick(event, "#hero")}
            className="text-lg md:text-xl font-bold tracking-tighter text-[var(--text-primary)]"
          >
            {personalInfo.firstName}
            <span className="text-[var(--text-secondary)]">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            
            <div className="h-4 w-px bg-[var(--border-color)]" />
            
            <div className="flex items-center gap-4">
              <LanguageToggle lang={lang} />
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-2 -mr-2">
            <ThemeToggle />
            <button 
              onClick={toggleMenu}
              className="p-2 text-[var(--text-primary)] focus:outline-none z-[60]"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Outside nav to avoid transparency inheritance */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55]"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-[300px] bg-[var(--background)] border-l border-[var(--border-color)] z-[56] p-10 flex flex-col gap-8 shadow-2xl"
            >
              <div className="flex justify-end mb-4">
                <button onClick={() => setIsOpen(false)} className="text-[var(--text-primary)]">
                  <FiX size={24} />
                </button>
              </div>

              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href, true)}
                  className="text-2xl font-bold text-[var(--text-primary)] tracking-tight hover:text-[var(--text-secondary)] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              
              <div className="mt-auto pt-8 border-t border-[var(--border-color)] flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Idioma</span>
                  <LanguageToggle lang={lang} />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
