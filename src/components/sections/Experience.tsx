"use client";

import FadeIn from "../motion/FadeIn";
import TimelineItem from "../ui/TimelineItem";
import type { Dictionary } from "@/lib/dictionaries/types";

interface ExperienceProps {
  dict: Dictionary;
}

export default function Experience({ dict }: ExperienceProps) {
  const { experiences, common } = dict;

  const workExperience = experiences.filter(exp => exp.type === "work");
  const educationExperience = experiences.filter(exp => exp.type === "education" || exp.type === "certification");

  return (
    <section id="experience" className="py-16 md:py-20 border-t border-[var(--border-color)] bg-[var(--background)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-[var(--text-primary)] mb-4">
              {common.trajectory}
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {common.trajectoryDescription}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Professional Experience */}
          <div className="border border-[var(--border-color)] rounded-2xl p-5 md:p-7 bg-[var(--surface)]/30">
            <FadeIn delay={0.1}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 mb-8">
                {common.expProfessional}
              </h3>
            </FadeIn>

            <div className="space-y-0 border-l border-[var(--border-color)] ml-4">
              {workExperience.map((exp, idx) => (
                <FadeIn key={exp.id} delay={0.2 + idx * 0.1}>
                  <TimelineItem experience={exp} />
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="border border-[var(--border-color)] rounded-2xl p-5 md:p-7 bg-[var(--surface)]/30">
            <FadeIn delay={0.2}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 mb-8">
                {common.expEducation}
              </h3>
            </FadeIn>

            <div className="space-y-0 border-l border-[var(--border-color)] ml-4">
              {educationExperience.map((exp, idx) => (
                <FadeIn key={exp.id} delay={0.3 + idx * 0.1}>
                  <TimelineItem experience={exp} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
