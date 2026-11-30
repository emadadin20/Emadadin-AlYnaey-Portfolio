'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCms } from '@/lib/cms/CmsProvider';
import { DEFAULT_TOOLKIT } from '@/lib/data/defaultPortfolio';
import type { Dictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/types/portfolio';

export function InterstellarHomeView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { state, updateState } = useCms();
  const isAr = locale === 'ar';
  const p = state.profile;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submitBriefing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    updateState((prev) => ({
      ...prev,
      messages: [
        { id: `msg-${Date.now()}`, name: name.trim(), email: email.trim(), message: message.trim(), createdAt: new Date().toISOString().slice(0, 10) },
        ...prev.messages
      ]
    }));
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
    } catch {
      // Safe fallback
    }
    setName(''); setEmail(''); setMessage(''); setSent(true);
  };

  return (
    <div className="relative z-10">
      {/* 1. CINEMATIC ECLIPSE HERO */}
      {state.visibility.hero ? (
        <section className="relative overflow-hidden border-b border-line-cosmic pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="relative mx-auto flex flex-col items-center justify-center py-6">
              <h1 className="starlight-text font-display text-4xl font-bold uppercase tracking-[0.12em] sm:text-7xl lg:text-[88px] leading-[0.95] select-none">
                <span className="block">{isAr ? p.firstNameAr : p.firstNameEn}</span>
                <span className="mt-2 block">{isAr ? p.lastNameAr : p.lastNameEn}</span>
              </h1>

              {/* Luminous Solar Eclipse Halo Portrait */}
              <div className="relative -mt-10 sm:-mt-16 flex h-52 w-52 sm:h-64 sm:w-64 items-center justify-center rounded-full border border-nebula-ice/70 bg-void eclipse-halo overflow-hidden">
                <img src={p.portraitSrc} alt={isAr ? p.firstNameAr : p.firstNameEn} className="h-full w-full object-cover" />
              </div>

              <p className="mt-6 max-w-2xl font-mono text-[11px] uppercase tracking-[0.22em] text-nebula-lavender">
                {isAr ? p.roleAr : p.roleEn}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="cosmic-glass rounded-full px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-starlight">
                  ASAAS PLATFORM ↗
                </a>
                <a href={p.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-nebula-ice/40 bg-nebula-indigo/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-nebula-ice hover:bg-nebula-indigo/45">
                  WHATSAPP
                </a>
                <Link href={`/${locale}/admin`} className="rounded-full border border-nebula-lavender/40 bg-nebula-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-nebula-lavender hover:border-nebula-ice">
                  ⚙ {dict.nav.admin}
                </Link>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-line-cosmic pt-6 text-start font-mono text-[11px] sm:grid-cols-4">
              <div><span className="text-starlight-muted block">SOLUTIONS</span><span className="text-nebula-ice font-bold">35+ DELIVERED</span></div>
              <div><span className="text-starlight-muted block">MENTORSHIP</span><span className="text-starlight font-bold">50+ ENGINEERS</span></div>
              <div><span className="text-starlight-muted block">ERP MODULES</span><span className="text-nebula-lavender font-bold">12+ BUILT</span></div>
              <div className="text-end"><span className="text-starlight-muted block">COMPLIANCE</span><span className="text-starlight font-bold">100% ACID</span></div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 2. SMOKED-OBSIDIAN ARCHITECTURAL MANIFESTO */}
      {state.visibility.manifesto ? (
        <section className="border-b border-line-cosmic bg-nebula-surface/75 py-16 sm:py-20 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-nebula-lavender">{dict.manifesto.eyebrow}</div>
              <h2 className="starlight-text mt-3 font-display text-2xl font-bold uppercase leading-tight sm:text-4xl">
                {isAr ? p.manifestoAr : p.manifestoEn}
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-starlight-silver leading-relaxed">
                {isAr
                  ? 'أنظمة ERP مؤسسية ذكية، وكلاء ذكاء اصطناعي مستقلون (Agentic Systems)، وخوادم سحابية عالية التزامن متعددة المستأجرين.'
                  : 'Intelligent enterprise ERPs, autonomous multi-agents & automation — turning complex enterprise data into quiet, decisive action.'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-6">
              {[
                { n: '01', t: isAr ? 'منصة أساس' : 'ASAAS ERP', d: isAr ? '12+ وحدة مؤسسية متعددة المستأجرين.' : '12+ enterprise multi-tenant modules.' },
                { n: '02', t: isAr ? 'الوكلاء الأذكياء' : 'AGENTIC AI', d: isAr ? 'دقة استرجاع 94% وتسريع 4x.' : '94% RAG accuracy & 4x throughput.' },
                { n: '03', t: isAr ? 'السحابة المتزامنة' : 'CLOUD SCALE', d: isAr ? '10 آلاف طلب متزامن بأقل من 15ms.' : '10k+ concurrent events at <15ms p99.' }
              ].map((item) => (
                <div key={item.n} className="cosmic-glass rounded-2xl p-5">
                  <div className="font-mono text-lg font-bold text-nebula-ice">{item.n} /</div>
                  <div className="mt-2 text-xs font-bold uppercase tracking-widest text-starlight">{item.t}</div>
                  <p className="mt-2 text-xs leading-relaxed text-starlight-silver">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. SPATIAL 3D CAPABILITIES & 6-CATEGORY TOOLKIT */}
      {state.visibility.capabilities ? (
        <section id="capabilities" className="border-b border-line-cosmic py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-nebula-lavender">{dict.capabilities.eyebrow}</div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DEFAULT_TOOLKIT.map((group) => (
                <div key={group.index} className="cosmic-glass rounded-2xl p-5">
                  <div className="font-mono text-xs font-bold text-nebula-ice">{group.index} — {group.title[locale]}</div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-md border border-line-cosmic bg-void/80 px-2.5 py-1 font-mono text-[10px] text-starlight-silver">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 4. SELECTED WORK & ECOSYSTEM */}
      {state.visibility.projects ? (
        <section id="projects" className="border-b border-line-cosmic py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-nebula-lavender">{dict.projects.eyebrow}</div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {state.projects.map((proj) => (
                <article key={proj.slug} className="cosmic-glass group rounded-2xl p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="mb-4 flex items-center justify-between font-mono text-xs">
                      <span className="text-nebula-ice font-bold">{proj.index} / {proj.title[locale]}</span>
                      <span className="rounded-full border border-line-cosmic px-2.5 py-0.5 text-[10px] uppercase text-nebula-lavender">{proj.category}</span>
                    </div>
                    {proj.imageUrl ? (
                      <div className="mb-4 overflow-hidden rounded-xl border border-line-cosmic bg-void/90 p-2 aspect-[16/10] flex items-center justify-center">
                        <img src={proj.imageUrl} alt={proj.title[locale]} className="max-h-full w-auto object-contain" loading="lazy" />
                      </div>
                    ) : null}
                    <p className="text-xs leading-relaxed text-starlight-silver">{proj.tagline[locale]}</p>
                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line-cosmic pt-3 text-center font-mono">
                      {proj.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="text-sm font-bold text-nebula-ice">{m.value}</div>
                          <div className="text-[10px] text-starlight-muted">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-cosmic pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.slice(0, 4).map((t) => (
                        <span key={t} className="rounded-md border border-line-cosmic bg-void/70 px-2 py-0.5 font-mono text-[10px] text-starlight-silver">{t}</span>
                      ))}
                    </div>
                    <a href={proj.liveUrl || proj.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs font-semibold text-nebula-ice hover:underline">
                      {proj.liveUrl ? 'ai-asaas.com ↗' : 'GitHub ↗'}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. FLAGSHIP ARCHITECTURE BLUEPRINT */}
      {state.visibility.architecture ? (
        <section id="architecture" className="border-b border-line-cosmic py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-nebula-lavender">{dict.architecture.eyebrow}</div>
            <div className="cosmic-glass rounded-2xl p-6 sm:p-8">
              <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-nebula-ice">ASAAS ECOSYSTEM • AGENTIC CORE • DISTRIBUTED BACKENDS</h3>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
                {['01 ASAAS PLATFORM', '02 ASAAS ESTATES & CARS', '03 AGENTIC AI CORE (RAG)', '04 ACID CLOUD ENGINE'].map((node) => (
                  <div key={node} className="rounded-xl border border-nebula-indigo/50 bg-void/80 p-5 text-center shadow-[0_0_24px_rgba(99,102,241,0.16)]">
                    <div className="mx-auto mb-3 h-3 w-3 rounded-full bg-nebula-ice shadow-[0_0_12px_#BAE6FD]" />
                    <div className="font-mono text-xs font-bold text-starlight">{node}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 6. RECOGNITION, MILESTONES & GITHUB MATRIX */}
      {state.visibility.credentials ? (
        <section id="credentials" className="border-b border-line-cosmic py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-nebula-lavender">{dict.credentials.eyebrow}</div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="cosmic-glass rounded-2xl p-5 lg:col-span-5">
                <div className="mb-3 font-mono text-xs font-bold text-nebula-ice">GITHUB • @emadadin20</div>
                <div className="grid grid-cols-12 gap-1.5">
                  {Array.from({ length: 60 }, (_, i) => (
                    <div key={i} className={`h-3 rounded-sm ${i % 7 === 0 ? 'bg-nebula-lavender' : i % 3 === 0 ? 'bg-nebula-indigo/75' : 'bg-nebula-surface'}`} />
                  ))}
                </div>
                <p className="mt-4 font-mono text-[11px] text-starlight-muted">30 commits logged • Agentic AI & Distributed Systems</p>
              </div>
              <div className="cosmic-glass rounded-2xl p-5 lg:col-span-7">
                <div className="mb-3 font-mono text-xs font-bold text-nebula-ice">{dict.credentials.awards}</div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {state.credentials.map((c) => (
                    <div key={c.id} className="rounded-xl border border-line-cosmic bg-void/80 p-4">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-nebula-lavender font-bold">{c.badge}</span>
                        <span className="text-starlight-muted">{c.year}</span>
                      </div>
                      <div className="mt-1.5 text-xs font-bold text-starlight">{c.title[locale]}</div>
                      <div className="mt-0.5 text-[11px] text-starlight-muted">{c.issuer}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. MONUMENTAL DEEP SPACE PLANETARY HORIZON CTA & FOOTER */}
      {state.visibility.horizonCta ? (
        <section id="horizon-cta" className="relative overflow-hidden pt-20 pb-14 planetary-horizon">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-nebula-ice">{dict.cta.eyebrow}</div>
            <h2 className="starlight-text mt-4 font-display text-4xl font-bold uppercase tracking-tight sm:text-6xl">
              {isAr ? p.ctaHeadlineAr : p.ctaHeadlineEn}
            </h2>

            <form onSubmit={submitBriefing} className="cosmic-glass mx-auto mt-10 max-w-xl rounded-2xl p-6 text-start space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={isAr ? 'الاسم' : 'Your Name'} className="rounded-xl border border-line-cosmic bg-void/85 px-3.5 py-2.5 text-xs text-starlight" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={isAr ? 'البريد الإلكتروني' : 'Email'} className="rounded-xl border border-line-cosmic bg-void/85 px-3.5 py-2.5 text-xs text-starlight" />
              </div>
              <textarea required rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={isAr ? 'تفاصيل المشروع...' : 'Tell me about your mission...'} className="w-full rounded-xl border border-line-cosmic bg-void/85 px-3.5 py-2.5 text-xs text-starlight" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-nebula-ice">{sent ? (isAr ? 'تم إرسال الرسالة وحفظها في لوحة التحكم!' : 'Briefing received in Admin Inbox!') : ''}</span>
                <button type="submit" className="rounded-full border border-nebula-ice/60 bg-nebula-indigo/40 px-6 py-2 text-xs font-bold uppercase tracking-wider text-starlight hover:bg-nebula-indigo/70 transition-colors">
                  {dict.cta.send} →
                </button>
              </div>
            </form>

            <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line-cosmic pt-6 text-xs text-starlight-muted sm:flex-row">
              <span>© {new Date().getFullYear()} Eng. Emad&apos;adin Al-Ynaey • ASAAS</span>
              <div className="flex flex-wrap items-center gap-5">
                <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-starlight">ai-asaas.com</a>
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-starlight">GitHub</a>
                <a href={p.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-starlight">WhatsApp</a>
                <a href={`mailto:${p.email}`} className="hover:text-starlight">{p.email}</a>
                <a href="#top" className="font-mono text-[10px] uppercase text-nebula-ice">{dict.cta.backTop} ↑</a>
              </div>
            </footer>
          </div>
        </section>
      ) : null}
    </div>
  );
}
