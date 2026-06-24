'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/lib/data';

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={done}
    >
      <div className="relative">
        <div className="h-20 w-20 rounded-full border-2 border-muted" />
        <div className="absolute inset-0 h-20 w-20 animate-spin rounded-full border-2 border-transparent border-t-primary border-r-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-xl font-bold text-gradient">
            {profile.firstName.charAt(0)}
          </span>
        </div>
      </div>
      <p className="mt-6 font-mono text-xs tracking-[0.3em] text-muted-foreground">
        LOADING PORTFOLIO
      </p>
    </div>
  );
}
