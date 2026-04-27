"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FadeIn from "../motion/FadeIn";
import TypewriterText from "../ui/TypewriterText";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import type { Dictionary } from "@/lib/dictionaries/types";

const socialIcons = {
  FiGithub,
  FiLinkedin,
} as const;

interface HeroProps {
  dict: Dictionary;
}

const MOBILE_ANCHOR_OFFSET_RATIO = 0.05;

export default function Hero({ dict }: HeroProps) {
  const { personalInfo, common } = dict;
  const reduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  const handleProjectsClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const targetElement = document.getElementById("projects");
    if (!targetElement) return;

    event.preventDefault();

    const elementRect = targetElement.getBoundingClientRect();
    const elementTop = window.scrollY + elementRect.top;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const scrollTarget = isMobile
      ? Math.max(
          0,
          Math.min(
            elementTop - window.innerHeight * MOBILE_ANCHOR_OFFSET_RATIO,
            maxScroll
          )
        )
      : Math.max(
          0,
          Math.min(
            elementTop - (window.innerHeight - elementRect.height) / 2,
            maxScroll
          )
        );

    window.scrollTo({
      top: scrollTarget,
      behavior: "smooth",
    });
  };

  return (
    <section id="hero" className="relative min-h-[85vh] md:min-h-screen flex items-start md:items-center pt-32 md:pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-3xl">
          <FadeIn delay={0.2} initiallyVisible>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.1] mb-6">
              {personalInfo.firstName} <br />
              {personalInfo.lastName}.
            </h1>
          </FadeIn>

          <FadeIn delay={0.3} initiallyVisible>
            <div className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 max-w-2xl leading-relaxed">
              <div className="flex flex-col md:flex-row md:items-center">
                <span>{personalInfo.title} {common.heroFocus}</span>
                <span className="md:ml-2 h-[1.5em] flex items-center">
                  <TypewriterText words={personalInfo.typewriterWords} />
                </span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4} initiallyVisible>
            <p className="text-base md:text-lg text-[var(--text-secondary)] mb-12 max-w-xl leading-relaxed">
              {personalInfo.bio}
            </p>
          </FadeIn>

          <FadeIn delay={0.5} initiallyVisible>
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <a
                href="#projects"
                onClick={handleProjectsClick}
                className="px-4 md:px-6 py-2.5 md:py-3 text-base md:text-lg bg-[var(--text-primary)] text-[var(--background)] font-semibold rounded-lg hover:opacity-90 transition-opacity flex-none text-center"
              >
                {common.viewProjects}
              </a>
              <a
                href={personalInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 md:px-6 py-2.5 md:py-3 text-base md:text-lg bg-[var(--surface)] border border-[var(--border-color)] text-[var(--text-primary)] font-semibold rounded-lg hover:border-[var(--border-hover)] transition-all flex-none text-center"
              >
                {common.downloadCV}
              </a>
              <div className="flex items-center gap-4 ml-2">
                {personalInfo.socialLinks.map((link) => {
                  const IconComponent =
                    socialIcons[link.icon as keyof typeof socialIcons];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      aria-label={link.ariaLabel}
                    >
                      {IconComponent && <IconComponent size={24} />}
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <FadeIn delay={1} className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div 
            style={{ opacity: reduceMotion ? 1 : opacity }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-secondary)]">
              {common.scrollDown}
            </span>
            <div className="w-[24px] h-[40px] border-2 border-[var(--border-color)] rounded-full flex justify-center p-1.5">
              <motion.div
                animate={{
                  y: reduceMotion ? 0 : [0, 12, 0],
                  opacity: reduceMotion ? 1 : [1, 0.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut"
                }}
                className="w-1.5 h-1.5 bg-[var(--text-primary)] rounded-full"
              />
            </div>
          </motion.div>
        </FadeIn>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--border-color)]" />
    </section>
  );
}
