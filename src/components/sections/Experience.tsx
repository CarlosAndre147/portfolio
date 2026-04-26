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
    <section id="experience" className="py-20 md:py-32 border-t border-[var(--border-color)] bg-[var(--background)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

          {/* Header */}
          <div className="lg:col-span-4">
            <FadeIn>
              <h2 className="text-4xl font-bold tracking-tighter text-[var(--text-primary)] mb-6">
                {common.trajectory}
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed max-w-sm">
                {common.trajectoryDescription}
              </p>
            </FadeIn>
          </div>

          {/* Content */}
          <div className="lg:col-span-8 space-y-20 md:space-y-24">

            {/* Professional Experience */}
            <div className="space-y-12">
              <FadeIn delay={0.1}>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 mb-10">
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
            <div className="space-y-12">
              <FadeIn delay={0.3}>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 mb-10">
                  {common.expEducation}
                </h3>
              </FadeIn>

              <div className="space-y-0 border-l border-[var(--border-color)] ml-4">
                {educationExperience.map((exp, idx) => (
                  <FadeIn key={exp.id} delay={0.4 + idx * 0.1}>
                    <TimelineItem experience={exp} />
                  </FadeIn>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
