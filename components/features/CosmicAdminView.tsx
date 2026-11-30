'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCms } from '@/lib/cms/CmsProvider';
import type { Locale } from '@/types/portfolio';

export function CosmicAdminView({ locale }: { locale: Locale }) {
  const { state, updateState, resetState } = useCms();
  const isAr = locale === 'ar';
  const [notice, setNotice] = useState('');
  const [projEn, setProjEn] = useState('');
  const [projAr, setProjAr] = useState('');

  const flash = (m: string) => { setNotice(m); setTimeout(() => setNotice(''), 2400); };

  const uploadPortrait = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateState((prev) => ({ ...prev, profile: { ...prev.profile, portraitSrc: reader.result as string } }));
        flash(isAr ? 'تم تحديث الصورة الشخصية!' : 'Portrait updated live!');
      }
    };
    reader.readAsDataURL(file);
  };

  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projEn.trim()) return;
    updateState((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          slug: `proj-${Date.now()}`,
          index: `0${prev.projects.length + 1}`,
          category: 'ai',
          title: { en: projEn.trim(), ar: projAr.trim() || projEn.trim() },
          tagline: { en: 'Added via Interstellar Admin CMS.', ar: 'مشروع مضاف من لوحة التحكم.' },
          stack: ['Next.js 15', 'TypeScript'],
          githubUrl: prev.profile.githubUrl,
          metrics: [{ label: 'Status', value: 'Live' }, { label: 'Speed', value: 'A+' }, { label: 'Scale', value: 'Global' }],
          problem: { en: 'Operational challenge.', ar: 'تحدٍ تقني.' },
          solution: { en: 'Scalable architecture.', ar: 'حل معماري متكامل.' }
        }
      ]
    }));
    setProjEn(''); setProjAr('');
    flash(isAr ? 'تمت إضافة المشروع!' : 'Project added!');
  };

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line-cosmic pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-nebula-lavender">INTERSTELLAR ADMIN CMS</span>
          <h1 className="starlight-text mt-1 font-display text-3xl font-bold">{isAr ? 'لوحة التحكم الشاملة بالموقع' : 'Full Portfolio Control Panel'}</h1>
        </div>
        <div className="flex gap-2">
          <Link href={`/${locale}`} className="cosmic-glass rounded-full px-4 py-2 text-xs font-semibold text-starlight">
            ← {isAr ? 'معاينة الموقع' : 'View Site'}
          </Link>
          <button type="button" onClick={() => { resetState(); flash(isAr ? 'تمت الاستعادة' : 'Reset complete'); }} className="rounded-full border border-red-800/70 bg-red-950/50 px-4 py-2 text-xs text-red-300">
            {isAr ? 'استعادة الافتراضي' : 'Reset'}
          </button>
        </div>
      </div>

      {notice ? <div className="mb-5 rounded-xl border border-nebula-ice bg-nebula-indigo/25 px-4 py-2.5 text-xs font-semibold text-nebula-ice">{notice}</div> : null}

      <div className="space-y-6">
        {/* Identity & Portrait Upload */}
        <div className="cosmic-glass rounded-2xl p-6 space-y-4">
          <h2 className="font-mono text-xs font-bold uppercase text-nebula-ice">{isAr ? '1. الهوية والصورة الشخصية' : '1. Identity & Portrait'}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {([
              ['firstNameEn', 'First Name (EN)'], ['lastNameEn', 'Last Name (EN)'],
              ['firstNameAr', 'الاسم الأول (AR)'], ['lastNameAr', 'اللقب (AR)'],
              ['roleEn', 'Role (EN)'], ['roleAr', 'المسمى الوظيفي (AR)'],
              ['githubUrl', 'GitHub URL'], ['email', 'Email']
            ] as const).map(([field, label]) => (
              <label key={field} className="block text-xs">
                <span className="text-starlight-muted">{label}</span>
                <input
                  value={state.profile[field]}
                  onChange={(e) => updateState((prev) => ({ ...prev, profile: { ...prev.profile, [field]: e.target.value } }))}
                  className="mt-1 w-full rounded-lg border border-line-cosmic bg-void/90 px-3 py-2 text-xs text-starlight"
                />
              </label>
            ))}
          </div>
          <div className="pt-2">
            <label className="block text-xs text-starlight-muted">{isAr ? 'رفع صورة صاحبك الشخصية (تتحدث فوراً داخل هالة الكسوف):' : 'Upload Personal Portrait (updates live inside the Eclipse Halo):'}</label>
            <input type="file" accept="image/*" onChange={uploadPortrait} className="mt-1.5 text-xs text-starlight-silver" />
          </div>
        </div>

        {/* Colors & Section Visibility */}
        <div className="cosmic-glass rounded-2xl p-6 space-y-4">
          <h2 className="font-mono text-xs font-bold uppercase text-nebula-ice">{isAr ? '2. ألوان الفضاء وإظهار الأقسام' : '2. Cosmic Colors & Section Visibility'}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(['voidBg', 'indigo', 'lavender', 'ice'] as const).map((k) => (
              <label key={k} className="rounded-xl border border-line-cosmic bg-void/80 p-3 text-xs flex flex-col gap-1.5">
                <span className="uppercase text-starlight-muted">{k}</span>
                <input type="color" value={state.tokens[k]} onChange={(e) => updateState((prev) => ({ ...prev, tokens: { ...prev.tokens, [k]: e.target.value } }))} className="h-8 w-full bg-transparent cursor-pointer" />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(state.visibility) as (keyof typeof state.visibility)[]).map((sec) => (
              <label key={sec} className="flex items-center justify-between rounded-lg border border-line-cosmic bg-void/80 px-3 py-2 text-xs">
                <span>{sec}</span>
                <input type="checkbox" checked={state.visibility[sec]} onChange={(e) => updateState((prev) => ({ ...prev, visibility: { ...prev.visibility, [sec]: e.target.checked } }))} className="accent-indigo-500" />
              </label>
            ))}
          </div>
        </div>

        {/* Projects CRUD */}
        <div className="cosmic-glass rounded-2xl p-6 space-y-4">
          <h2 className="font-mono text-xs font-bold uppercase text-nebula-ice">{isAr ? '3. إدارة المشاريع' : '3. Projects Manager'}</h2>
          <form onSubmit={addProject} className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <input required value={projEn} onChange={(e) => setProjEn(e.target.value)} placeholder="Project Name (EN)" className="rounded-lg border border-line-cosmic bg-void/90 px-3 py-2 text-xs text-starlight" />
            <input value={projAr} onChange={(e) => setProjAr(e.target.value)} placeholder="اسم المشروع (AR)" className="rounded-lg border border-line-cosmic bg-void/90 px-3 py-2 text-xs text-starlight" />
            <button type="submit" className="rounded-lg border border-nebula-ice/60 bg-nebula-indigo/40 px-4 py-2 text-xs font-bold text-starlight">+ {isAr ? 'إضافة مشروع' : 'Add Project'}</button>
          </form>
          <div className="space-y-2">
            {state.projects.map((pr, idx) => (
              <div key={pr.slug} className="flex items-center justify-between rounded-lg border border-line-cosmic bg-void/80 px-4 py-2.5 text-xs">
                <span><strong className="text-nebula-ice">{pr.index}</strong> • {pr.title[locale]}</span>
                <button type="button" onClick={() => updateState((prev) => ({ ...prev, projects: prev.projects.length > 1 ? prev.projects.filter((_, i) => i !== idx) : prev.projects }))} className="text-red-400 hover:underline">
                  {isAr ? 'حذف' : 'Delete'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
