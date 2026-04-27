"use client";

import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import type { Dictionary } from "@/lib/dictionaries/types";

interface AboutProps {
  dict: Dictionary;
}

export default function About({ dict }: AboutProps) {
  const { personalInfo, common } = dict;

  return (
    <section id="about" className="py-14 md:py-22 bg-[var(--background)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <AnimatedSection className="md:order-2">
            <div className="relative aspect-square w-full max-w-[280px] md:max-w-[340px] mx-auto rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface)] group">
              <div className="absolute inset-0">
                <Image
                  src={personalInfo.avatarPath}
                  alt={personalInfo.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover scale-[1.08] transition-transform duration-500 group-hover:scale-[1.12]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </AnimatedSection>

          <div className="flex flex-col gap-6 md:order-1">
            <AnimatedSection
              as="h2"
              delay={0.05}
              className="text-3xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {common.about}
            </AnimatedSection>

            <AnimatedSection
              as="p"
              delay={0.12}
              className="text-lg text-[var(--text-secondary)] leading-relaxed"
            >
              {personalInfo.aboutText}
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
