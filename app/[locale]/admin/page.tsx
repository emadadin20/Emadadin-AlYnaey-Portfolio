import React from 'react';
import { CosmicAdminView } from '@/components/features/CosmicAdminView';
import type { Locale } from '@/types/portfolio';

export default async function AdminPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === 'ar' ? 'ar' : 'en';
  return <CosmicAdminView locale={locale} />;
}
