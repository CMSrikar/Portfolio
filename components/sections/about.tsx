'use client';

import {
  Brain,
  Code2,
  Layers,
  Binary,
  Sparkles,
  GraduationCap,
  MapPin,
  Award,
} from 'lucide-react';
import { profile, aboutPoints } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  Code2,
  Layers,
  Binary,
  Sparkles,
};

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-dots opacity-30" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 · ABOUT"
          title={<>Get to know me</>}
          subtitle="A passionate developer who blends engineering rigor with curiosity for AI."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Bio card */}
          <div className="lg:col-span-2">
            <BioCard />
          </div>

          {/* Points grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {aboutPoints.map((p, i) => (
              <PointCard key={p.title} point={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BioCard() {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        'reveal glass-strong h-full rounded-3xl p-8 shadow-card',
        visible && 'is-visible'
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-2xl font-bold text-white shadow-glow">
          CS
        </div>
        <div>
          <h3 className="font-display text-xl font-bold">{profile.name}</h3>
          <p className="text-sm text-muted-foreground">B.Tech AIML Student</p>
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        {profile.intro}
      </p>

      <div className="mt-6 space-y-3 border-t border-border pt-6">
        <InfoRow icon={GraduationCap} label="Education" value={profile.college} />
        <InfoRow icon={Award} label="CGPA" value={`${profile.cgpa} · ${profile.graduationYear}`} />
        <InfoRow icon={MapPin} label="Location" value={profile.location} />
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function PointCard({
  point,
  index,
}: {
  point: (typeof aboutPoints)[number];
  index: number;
}) {
  const { ref, visible } = useReveal();
  const Icon = iconMap[point.icon] ?? Sparkles;
  return (
    <div
      ref={ref}
      className={cn(
        'reveal group glass rounded-2xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow',
        visible && 'is-visible'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-base font-semibold">{point.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {point.desc}
      </p>
    </div>
  );
}
