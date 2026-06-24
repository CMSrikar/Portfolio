'use client';

import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react';
import { profile, navLinks } from '@/lib/data';

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative border-t border-border bg-background/50">
      <div className="absolute inset-0 -z-10 bg-dots opacity-20" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <button
              onClick={() => go('#home')}
              className="flex items-center gap-2 font-display text-lg font-bold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-emerald-400 text-sm font-bold text-white shadow-glow">
                CS
              </span>
              <span className="text-gradient">Chandra Mouli</span>
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
          </div>

          {/* Nav */}
          <div className="md:justify-self-center">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigate
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:justify-self-end">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <div className="mt-4 flex gap-3">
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
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary hover:shadow-glow"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. Built with
            <Heart className="h-3.5 w-3.5 fill-primary text-primary" /> using
            Next.js & Tailwind.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
