import React from 'react';
import { InterstellarHomeView } from '@/components/features/InterstellarHomeView';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/types/portfolio';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  const dict = getDictionary(locale);
  return <InterstellarHomeView locale={locale} dict={dict} />;
}
