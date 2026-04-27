"use client";

import AnimatedSection from "@/components/AnimatedSection";
import TimelineItem from "../ui/TimelineItem";
import type { Dictionary } from "@/lib/dictionaries/types";

interface ExperienceProps {
  dict: Dictionary;
}

export default function Experience({ dict }: ExperienceProps) {
  const { experiences, common } = dict;

  const workExperience = experiences.filter((exp) => exp.type === "work");
  const educationExperience = experiences.filter(
    (exp) => exp.type === "education" || exp.type === "certification",
  );

  return (
    <section id="experience" className="py-16 md:py-20 border-t border-[var(--border-color)] bg-[var(--background)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-10 md:mb-12">
          <AnimatedSection
            as="h2"
            className="text-3xl md:text-4xl font-bold tracking-tighter text-[var(--text-primary)] mb-4"
          >
            {common.trajectory}
          </AnimatedSection>
          <AnimatedSection
            as="p"
            delay={0.08}
            className="text-[var(--text-secondary)] leading-relaxed max-w-2xl"
          >
            {common.trajectoryDescription}
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <AnimatedSection
            delay={0.18}
            className="border border-[var(--border-color)] rounded-2xl p-5 md:p-7 bg-[var(--surface)]/30"
          >
            <AnimatedSection delay={0.26}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 mb-8">
                {common.expProfessional}
              </h3>
            </AnimatedSection>

            <div className="space-y-0 border-l border-[var(--border-color)] ml-4">
              {workExperience.map((exp, index) => (
                <AnimatedSection
                  key={exp.id}
                  variant="fadeLeft"
                  delay={0.34 + index * 0.16}
                >
                  <TimelineItem experience={exp} />
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection
            delay={0.28}
            className="border border-[var(--border-color)] rounded-2xl p-5 md:p-7 bg-[var(--surface)]/30"
          >
            <AnimatedSection delay={0.36}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 mb-8">
                {common.expEducation}
              </h3>
            </AnimatedSection>

            <div className="space-y-0 border-l border-[var(--border-color)] ml-4">
              {educationExperience.map((exp, index) => (
                <AnimatedSection
                  key={exp.id}
                  variant="fadeLeft"
                  delay={0.44 + index * 0.16}
                >
                  <TimelineItem experience={exp} />
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
