'use client';

import { useState } from 'react';
import {
  Stethoscope,
  ChefHat,
  HeartPulse,
  Eye,
  ExternalLink,
  Github,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { projects } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  ChefHat,
  HeartPulse,
  Eye,
};

const categories = ['All', 'Full Stack', 'Machine Learning'];

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="absolute right-0 top-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 · PROJECTS"
          title={<>Featured work</>}
          subtitle="A selection of projects spanning full stack development, machine learning, and interactive web apps."
        />

        {/* Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all',
                filter === c
                  ? 'bg-primary text-primary-foreground shadow-glow'
                  : 'glass text-muted-foreground hover:text-foreground'
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i}
              onOpen={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <Dialog
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      >
        <DialogContent className="max-w-2xl overflow-hidden p-0">
          {selected && <ProjectModal project={selected} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: (typeof projects)[number];
  index: number;
  onOpen: () => void;
}) {
  const { ref, visible } = useReveal();
  const Icon = iconMap[project.icon] ?? Github;

  return (
    <div
      ref={ref}
      className={cn(
        'reveal group relative overflow-hidden rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow',
        visible && 'is-visible',
        project.featured && 'ring-1 ring-rose-400/60 shadow-[0_0_32px_rgba(251,113,133,0.14)]'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Gradient header strip */}
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
          project.gradient
        )}
      />

      <div className="flex items-start justify-between">
        <div
          className={cn(
            'flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-6',
            project.gradient
          )}
        >
          <Icon className="h-7 w-7" />
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {project.featured && (
            <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-500">
              Featured project
            </span>
          )}
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {project.category}
          </span>
        </div>
      </div>

      <h3 className="mt-5 font-display text-xl font-bold">{project.name}</h3>
      <p className="text-sm font-medium text-muted-foreground">
        {project.tagline}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-xs font-medium text-foreground/80"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          View details <ArrowUpRight className="h-4 w-4" />
        </button>
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Github className="h-4 w-4" /> Code
        </a>
      </div>
    </div>
  );
}

function ProjectModal({ project }: { project: (typeof projects)[number] }) {
  const Icon = iconMap[project.icon] ?? Github;
  return (
    <div>
      <div className={cn('h-2 bg-gradient-to-r', project.gradient)} />
      <DialogHeader className="p-6 pb-2">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg',
              project.gradient
            )}
          >
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <DialogTitle className="font-display text-xl font-bold">
              {project.name}
            </DialogTitle>
            <p className="text-sm text-muted-foreground">{project.tagline}</p>
            {project.featured && (
              <span className="mt-1 inline-flex text-xs font-semibold uppercase tracking-wider text-rose-500">
                Featured project
              </span>
            )}
          </div>
        </div>
      </DialogHeader>

      <div className="px-6 pb-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <h4 className="mt-5 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
          Key Features
        </h4>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-sm text-foreground/90"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              {f}
            </li>
          ))}
        </ul>

        <h4 className="mt-5 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
          Tech Stack
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border bg-background px-3 py-1 text-sm font-medium text-foreground/90"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Github className="h-4 w-4" /> View on GitHub <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
