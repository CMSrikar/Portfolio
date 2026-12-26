'use client';

import { useEffect, useState } from 'react';
import {
  Github,
  Star,
  GitFork,
  BookMarked,
  Users,
  ExternalLink,
  Code2,
  Loader2,
} from 'lucide-react';
import { profile } from '@/lib/data';

const repositoryDescriptions: Record<string, string> = {
  'Diabetic-Retinopathy-Detection':
    'ResNet50-based deep learning model for classifying retinal fundus images into five stages of diabetic retinopathy.',
  MediSense:
    'MERN healthcare platform with authentication, doctor appointments, laboratory scheduling, and home remedy recommendations.',
  'Recipe-Recommendation':
    'Content-based recipe recommendation system using TF-IDF, cosine similarity, Flask, and comparative model evaluation.',
};
import { SectionHeading } from '@/components/section-heading';
import { useReveal } from '@/hooks/use-reveal';
import { useCountUp } from '@/hooks/use-count-up';
import { cn } from '@/lib/utils';

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
};

type UserData = {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string | null;
};

export function GitHubStats() {
  const [user, setUser] = useState<UserData | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUser}`),
          fetch(
            `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`
          ),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error('fetch failed');
        const u = await uRes.json();
        const r = (await rRes.json()) as Repo[];
        setUser(u);
        setRepos(r.filter((repo) => !repo.fork).slice(0, 6));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <section id="github" className="relative py-24 sm:py-28">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 · GITHUB"
          title={<>Open source activity</>}
          subtitle="Live data from my GitHub profile — repositories, languages, and contributions."
        />

        {loading ? (
          <div className="flex items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Fetching GitHub data…
          </div>
        ) : error ? (
          <GitHubFallback />
        ) : (
          <div className="space-y-8">
            <StatsGrid user={user} repos={repos} />
            <RepoList repos={repos} />
          </div>
        )}
      </div>
    </section>
  );
}

function StatsGrid({ user, repos }: { user: UserData | null; repos: Repo[] }) {
  const { ref, visible } = useReveal();
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);

  const stats = [
    { label: 'Repositories', value: user?.public_repos ?? 0, icon: BookMarked },
    { label: 'Followers', value: user?.followers ?? 0, icon: Users },
    { label: 'Total Stars', value: totalStars, icon: Star },
    { label: 'Total Forks', value: totalForks, icon: GitFork },
  ];

  return (
    <div
      ref={ref}
      className={cn(
        'reveal grid grid-cols-2 gap-4 lg:grid-cols-4',
        visible && 'is-visible'
      )}
    >
      {stats.map((s, i) => (
        <StatCard key={s.label} stat={s} start={visible} delay={i * 120} />
      ))}
    </div>
  );
}

function StatCard({
  stat,
  start,
  delay,
}: {
  stat: { label: string; value: number; icon: React.ComponentType<{ className?: string }> };
  start: boolean;
  delay: number;
}) {
  const value = useCountUp(stat.value, 1500, start);
  const Icon = stat.icon;
  return (
    <div
      className="glass-strong rounded-2xl p-6 text-center shadow-card transition-transform hover:-translate-y-1"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-gradient">{value}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {stat.label}
      </p>
    </div>
  );
}

function RepoList({ repos }: { repos: Repo[] }) {
  const { ref, visible } = useReveal();
  if (repos.length === 0) return null;

  return (
    <div ref={ref} className={cn('reveal', visible && 'is-visible')}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Recent repositories</h3>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo, i) => (
          <RepoCard key={repo.name} repo={repo} index={i} visible={visible} />
        ))}
      </div>
    </div>
  );
}

function RepoCard({
  repo,
  index,
  visible,
}: {
  repo: Repo;
  index: number;
  visible: boolean;
}) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="group glass rounded-2xl p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `all 0.5s ease ${index * 80}ms`,
      }}
    >
      <div className="flex items-center gap-2">
        <Code2 className="h-4 w-4 text-primary" />
        <h4 className="truncate font-mono text-sm font-semibold text-foreground group-hover:text-primary">
          {repo.name}
        </h4>
      </div>
      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground min-h-[2.5rem]">
        {repo.description || repositoryDescriptions[repo.name] || 'No description provided.'}
      </p>
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          {repo.language || 'N/A'}
        </span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-1">
            <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
          </span>
        </span>
      </div>
    </a>
  );
}

function GitHubFallback() {
  return (
    <div className="glass-strong mx-auto max-w-md rounded-3xl p-10 text-center shadow-card">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Github className="h-8 w-8" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">GitHub data unavailable</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        The GitHub API rate limit may have been reached. Visit my profile directly.
      </p>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
      >
        <Github className="h-4 w-4" /> Visit GitHub
      </a>
    </div>
  );
}
