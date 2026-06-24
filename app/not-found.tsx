'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <p className="font-display text-[120px] font-bold leading-none text-gradient sm:text-[180px]">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-center text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg" className="shadow-glow">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" /> Back home
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="glass">
          <Link href="/#projects">
            <ArrowLeft className="mr-2 h-4 w-4" /> View projects
          </Link>
        </Button>
      </div>
    </div>
  );
}
