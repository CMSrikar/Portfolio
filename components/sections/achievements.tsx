'use client';

import {
  Trophy,
  Rocket,
  Award,
  ShieldCheck,
  BadgeCheck,
  GitBranch,
  GraduationCap,
  Cloud,
  Star,
  Users,
} from 'lucide-react';
import { achievements } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy,
  Rocket,
  Award,
  ShieldCheck,
  BadgeCheck,
  GitBranch,
  GraduationCap,
  Cloud,
  Users,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="absolute right-1/4 top-1/3 -z-10 h-72 w-72 rounded-full bg-amber-400/10 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 · ACHIEVEMENTS"
          title={<>Milestones & certifications</>}
          subtitle="Recognition, certifications, and academic milestones along the way."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <AchievementCard key={a.title} item={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCard({
  item,
  index,
}: {
  item: (typeof achievements)[number];
  index: number;
}) {
  const { ref, visible } = useReveal();
  const Icon = iconMap[item.icon] ?? Star;
  const isHighlight = item.title.includes('CGPA');

  return (
    <div
      ref={ref}
      className={cn(
        'reveal group relative overflow-hidden rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow',
        visible && 'is-visible',
        isHighlight && 'ring-1 ring-primary/40'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {isHighlight && (
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/20 blur-2xl" />
      )}
      <div className="flex items-start justify-between">
        <div
          className={cn(
            'flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110',
            isHighlight
              ? 'bg-gradient-to-br from-sky-500 to-emerald-400 text-white shadow-glow'
              : 'bg-primary/10 text-primary'
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          {item.year}
        </span>
      </div>
      <h3 className="mt-4 font-display text-base font-semibold leading-snug">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {item.desc}
      </p>
    </div>
  );
}
