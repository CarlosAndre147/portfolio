"use client";

import Image from "next/image";
import FadeIn from "../motion/FadeIn";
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
          <FadeIn>
            <div className="relative aspect-square w-full max-w-[280px] md:max-w-[340px] mx-auto rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface)] group">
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

          <div className="flex flex-col gap-6">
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
          </div>
        </div>
      </div>
    </section>
  );
}
