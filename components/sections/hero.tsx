'use client';

import { Github, Linkedin, Mail, ArrowDown, Download, FolderGit2 } from 'lucide-react';
import { profile } from '@/lib/data';
import { useTypingEffect } from '@/hooks/use-typing-effect';
import { ParticleField } from '@/components/particle-field';
import { Button } from '@/components/ui/button';

const roles = [
  'AI & Machine Learning Student',
  'Full Stack Developer',
  'Java Developer',
  'Problem Solver',
];

export function Hero() {
  const typed = useTypingEffect(roles);

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
      <ParticleField className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute left-1/2 top-1/3 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute right-10 top-20 -z-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-sky-400/10 blur-[100px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: text */}
        <div className="flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for internships & full-time opportunities
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl animate-fade-up">
            Hi, I&apos;m{' '}
            <span className="text-gradient">Chandra Mouli Srikar</span>
          </h1>

          <div className="flex items-center gap-1 font-mono text-lg text-muted-foreground sm:text-xl animate-fade-up [animation-delay:100ms]">
            <span className="text-primary">&gt;</span>
            <span>{typed}</span>
            <span className="ml-0.5 inline-block h-6 w-0.5 animate-blink bg-primary" />
          </div>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground animate-fade-up [animation-delay:200ms] sm:text-lg">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:300ms]">
            <Button asChild size="lg" className="shadow-glow">
              <a href={profile.resume} download>
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => go('#projects')}
              className="glass"
            >
              <FolderGit2 className="mr-2 h-4 w-4" /> View Projects
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => go('#contact')}
            >
              <Mail className="mr-2 h-4 w-4" /> Contact Me
            </Button>
          </div>

          <div className="flex items-center gap-3 animate-fade-up [animation-delay:400ms]">
            {[
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl glass text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary hover:shadow-glow"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Right: profile visual */}
        <div className="relative mx-auto hidden max-w-sm lg:block">
          <div className="relative aspect-square">
            {/* Orbiting rings */}
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-primary/20" />
            <div
              className="absolute inset-8 animate-spin-slow rounded-full border border-dashed border-emerald-400/20"
              style={{ animationDirection: 'reverse', animationDuration: '28s' }}
            />

            {/* Profile card */}
            <div className="absolute inset-16 flex items-center justify-center rounded-full glass-strong shadow-glow animate-float">
              <div className="text-center">
                <span className="font-display text-6xl font-bold text-gradient">CS</span>
                <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                  AI · ML · FULL STACK
                </p>
              </div>
            </div>

            {/* Floating tech badges */}
            {[
              { label: 'React', className: 'left-0 top-10', delay: '0s' },
              { label: 'Python', className: 'right-0 top-24', delay: '1s' },
              { label: 'ML', className: 'left-8 top-1/2', delay: '1.5s' },
              { label: 'DL', className: 'right-8 top-1/2', delay: '2.5s' },
              { label: 'Node.js', className: 'left-4 bottom-16', delay: '2s' },
              { label: 'TensorFlow', className: 'right-4 bottom-8', delay: '0.5s' },
            ].map((b) => (
              <div
                key={b.label}
                className={`absolute ${b.className} animate-float rounded-lg glass px-3 py-1.5 text-xs font-medium text-foreground shadow-card`}
                style={{ animationDelay: b.delay }}
              >
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => go('#about')}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </button>
    </section>
  );
}
