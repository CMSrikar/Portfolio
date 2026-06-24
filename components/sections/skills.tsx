'use client';

import {
  Terminal,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from 'lucide-react';
import { skills } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Terminal,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · SKILLS"
          title={<>My technical toolkit</>}
          subtitle="Technologies I use to design, build, and ship intelligent applications."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  group,
  index,
}: {
  group: (typeof skills)[number];
  index: number;
}) {
  const { ref, visible } = useReveal();
  const Icon = iconMap[group.icon] ?? Terminal;

  return (
    <div
      ref={ref}
      className={cn(
        'reveal group relative overflow-hidden rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow',
        visible && 'is-visible'
      )}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />

      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-emerald-400/20 text-primary transition-transform group-hover:scale-110 group-hover:rotate-6">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-display text-lg font-semibold">{group.category}</h3>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {group.items.map((item, j) => (
          <span
            key={item}
            className="rounded-lg border border-border bg-background/50 px-3 py-1.5 text-sm font-medium text-foreground/90 transition-all duration-200 hover:border-primary hover:bg-primary/10 hover:text-primary"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(8px)',
              transition: `all 0.4s ease ${j * 60 + 200}ms`,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
