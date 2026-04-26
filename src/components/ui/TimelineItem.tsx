import type { Experience } from "@/lib/types";

interface TimelineItemProps {
  experience: Experience;
}

export default function TimelineItem({ experience }: TimelineItemProps) {
  return (
    <div className="group relative pl-8 pb-12 last:pb-0">
      {/* Monochromatic Dot */}
      <div className="absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full bg-[var(--border-color)] group-hover:bg-[var(--text-primary)] transition-colors" />
      
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-mono font-bold text-[var(--text-secondary)] uppercase tracking-[0.2em] mb-2">
          {experience.period}
        </span>
        
        <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight">
          {experience.title}
        </h3>
        
        <div className="text-sm font-medium text-[var(--text-secondary)] mb-4 flex items-center gap-2">
          <span>{experience.company || experience.institution}</span>
          {experience.location && (
            <>
              <span className="opacity-30">•</span>
              <span className="opacity-70">{experience.location}</span>
            </>
          )}
        </div>

        {experience.responsibilities && experience.responsibilities.length > 0 && (
          <ul className="space-y-3">
            {experience.responsibilities.map((resp, idx) => (
              <li key={idx} className="text-sm text-[var(--text-secondary)] leading-relaxed flex gap-3">
                <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-[var(--text-secondary)] opacity-40" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        )}

        {experience.description && (
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {experience.description}
          </p>
        )}
      </div>
    </div>
  );
}
