'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/types/portfolio';

export function CosmicNavbar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() || `/${locale}`;
  const other: Locale = locale === 'en' ? 'ar' : 'en';
  const switchHref = pathname.replace(/^\/(en|ar)/, `/${other}`);

  return (
    <header className="sticky top-0 z-50 border-b border-line-cosmic bg-void/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-nebula-lavender/40 bg-nebula-surface font-mono text-xs font-bold text-nebula-ice">
            ✦
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-starlight-muted">
          <a href={`/${locale}#projects`} className="hover:text-starlight transition-colors">{dict.nav.work}</a>
          <a href={`/${locale}#capabilities`} className="hover:text-starlight transition-colors">{dict.nav.capabilities}</a>
          <a href={`/${locale}#architecture`} className="hover:text-starlight transition-colors">{dict.nav.architecture}</a>
          <a href={`/${locale}#credentials`} className="hover:text-starlight transition-colors">{dict.nav.credentials}</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/${locale}/admin`}
            className="inline-flex items-center gap-1.5 rounded-full border border-nebula-lavender/40 bg-nebula-surface px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-nebula-lavender hover:bg-nebula-indigo/25 transition-colors"
          >
            <Settings className="h-3.5 w-3.5" />
            <span>{dict.nav.admin}</span>
          </Link>
          <Link
            href={switchHref}
            className="rounded-full border border-line-cosmic bg-nebula-surface px-3 py-1.5 font-mono text-[11px] font-semibold text-starlight-silver hover:border-nebula-ice"
          >
            {locale === 'en' ? 'AR' : 'EN'}
          </Link>
          <a
            href={`/${locale}#horizon-cta`}
            className="hidden sm:inline-flex rounded-full border border-nebula-ice/50 bg-nebula-indigo/25 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-starlight hover:bg-nebula-indigo/45 transition-colors"
          >
            {dict.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
