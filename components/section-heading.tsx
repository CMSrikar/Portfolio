'use client';

import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        'reveal mb-12 max-w-2xl',
        visible && 'is-visible',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
