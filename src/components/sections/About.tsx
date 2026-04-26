"use client";

import Image from "next/image";
import FadeIn from "../motion/FadeIn";
import AnimatedCounter from "../ui/AnimatedCounter";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function About() {
  const { dict } = useLanguage();
  const { personalInfo, common } = dict;

  return (
    <section id="about" className="py-20 md:py-32 bg-[var(--background)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <FadeIn>
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface)] group">
              <Image
                src={personalInfo.avatarPath}
                alt={personalInfo.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </FadeIn>

          <div className="flex flex-col gap-8">
            <FadeIn delay={0.2}>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {common.about}
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                {personalInfo.aboutText}
              </p>
            </FadeIn>

            <div className="grid grid-cols-2 gap-6 md:gap-8 pt-4">
              <FadeIn delay={0.4}>
                <div>
                  <div className="text-4xl font-bold text-[var(--text-primary)] mb-1">
                    <AnimatedCounter value={personalInfo.projectsDelivered} />+
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">
                    {common.projectsDelivered}
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div>
                  <div className="text-4xl font-bold text-[var(--text-primary)] mb-1">
                    100%
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">
                    {common.clientSatisfaction}
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
