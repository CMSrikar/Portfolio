'use client';

import {
  Github,
  Linkedin,
  Code2,
  Braces,
  ExternalLink,
  GraduationCap,
  MapPin,
  Award,
} from 'lucide-react';
import { codingProfiles, education, profile } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github,
  Linkedin,
  Code2,
  Braces,
};

export function ProfilesEducation() {
  return (
    <section id="profiles" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 · PROFILES & EDUCATION"
          title={<>Connect &amp; credentials</>}
          subtitle="Find me across coding platforms and my complete academic background."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Coding profiles */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {codingProfiles.map((p, i) => (
              <ProfileCard key={p.name} item={p} index={i} />
            ))}
          </div>

          {/* Education timeline */}
          <EducationCard />
        </div>
      </div>
    </section>
  );
}

function ProfileCard({
  item,
  index,
}: {
  item: (typeof codingProfiles)[number];
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLAnchorElement>();
  const Icon = iconMap[item.icon] ?? Code2;

  return (
    <a
      ref={ref}
      href={item.link}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'reveal group relative overflow-hidden rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow',
        visible && 'is-visible'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className={cn(
          'absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-opacity group-hover:opacity-40',
          item.color
        )}
      />
      <div className="flex items-center justify-between">
        <div
          className={cn(
            'flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform group-hover:scale-110',
            item.color
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">{item.name}</h3>
      <p className="text-sm text-muted-foreground">{item.handle}</p>
    </a>
  );
}

function EducationCard() {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        'reveal glass-strong relative overflow-hidden rounded-3xl p-8 shadow-card',
        visible && 'is-visible'
      )}
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/15 blur-3xl" />

      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white shadow-glow">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">Education</h3>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" /> {profile.location}
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {education.map((edu, i) => (
          <div key={i} className="relative pl-5">
            {/* vertical line */}
            {i < education.length - 1 && (
              <span className="absolute left-[7px] top-5 h-full w-px bg-border" />
            )}
            <span className="absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-background" />
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-sm font-semibold leading-snug text-foreground">
                {edu.degree}
              </p>
              <span className="shrink-0 rounded bg-primary/10 px-2 py-0.5 font-mono text-xs font-medium text-primary">
                {edu.score}
              </span>
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {edu.institution}
            </p>
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Award className="h-3 w-3 text-primary" />
              {edu.year}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
