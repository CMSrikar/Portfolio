'use client';

import { Globe, Users, ExternalLink, Briefcase } from 'lucide-react';
import { experiences } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Users,
};

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 · EXPERIENCE"
          title={<>Where I&apos;ve contributed</>}
          subtitle="Real-world development work and leadership roles that shaped my engineering journey."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <TimelineItem key={exp.role} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const { ref, visible } = useReveal();
  const Icon = iconMap[exp.icon] ?? Briefcase;
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={cn(
        'reveal relative pl-12 sm:pl-0',
        visible && 'is-visible',
        isLeft ? 'sm:pr-[52%]' : 'sm:pl-[52%]'
      )}
    >
      {/* Node */}
      <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow ring-4 ring-background sm:left-1/2 sm:-translate-x-1/2">
        <Icon className="h-4 w-4" />
      </div>

      <div
        className={cn(
          'glass-strong rounded-2xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow',
          isLeft ? 'sm:text-right' : 'sm:text-left'
        )}
      >
        <div
          className={cn(
            'flex flex-wrap items-center gap-2',
            isLeft && 'sm:justify-end'
          )}
        >
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {exp.type}
          </span>
          <span className="text-xs text-muted-foreground">{exp.period}</span>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold">{exp.role}</h3>
        <p className="mt-1 text-sm font-medium text-primary">{exp.org}</p>
        <p className="text-xs text-muted-foreground">{exp.dept}</p>

        {exp.link && (
          <a
            href={exp.link}
            target="_blank"
            rel="noreferrer"
            className={cn(
              'mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline',
              isLeft && 'sm:flex-row-reverse'
            )}
          >
            Visit website <ExternalLink className="h-3 w-3" />
          </a>
        )}

        <ul
          className={cn(
            'mt-4 space-y-2',
            isLeft && 'sm:text-left'
          )}
        >
          {exp.points.map((p) => (
            <li
              key={p}
              className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
