import React from 'react';
import { CmsProvider } from '@/lib/cms/CmsProvider';
import { StarfieldCanvas } from '@/components/cosmic/StarfieldCanvas';
import { CosmicNavbar } from '@/components/layout/CosmicNavbar';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/types/portfolio';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const dict = getDictionary(locale);

  return (
    <CmsProvider>
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="relative min-h-screen bg-void text-starlight">
        <StarfieldCanvas />
        <CosmicNavbar locale={locale} dict={dict} />
        <main>{children}</main>
      </div>
    </CmsProvider>
  );
}
