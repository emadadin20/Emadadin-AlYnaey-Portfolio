'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_CREDENTIALS, DEFAULT_PROFILE, DEFAULT_PROJECTS } from '@/lib/data/defaultPortfolio';
import type { CosmicTokens, CredentialItem, InboxMessage, PortfolioProject, ProfileConfig, SectionVisibility } from '@/types/portfolio';

export interface CmsState {
  profile: ProfileConfig;
  projects: PortfolioProject[];
  credentials: CredentialItem[];
  tokens: CosmicTokens;
  visibility: SectionVisibility;
  messages: InboxMessage[];
}

const STORAGE_KEY = 'interstellar_portfolio_cms_v1';

const INITIAL_STATE: CmsState = {
  profile: DEFAULT_PROFILE,
  projects: DEFAULT_PROJECTS,
  credentials: DEFAULT_CREDENTIALS,
  tokens: { voidBg: '#03050C', indigo: '#6366F1', lavender: '#C4B5FD', ice: '#BAE6FD' },
  visibility: { hero: true, manifesto: true, capabilities: true, projects: true, architecture: true, credentials: true, horizonCta: true },
  messages: []
};

interface CmsCtx {
  state: CmsState;
  updateState: (fn: (prev: CmsState) => CmsState) => void;
  resetState: () => void;
}

const CmsContext = createContext<CmsCtx>({ state: INITIAL_STATE, updateState: () => {}, resetState: () => {} });

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CmsState>(INITIAL_STATE);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState((prev) => ({ ...prev, ...(JSON.parse(raw) as Partial<CmsState>) }));
    } catch {
      // Safe fallback
    }
  }, []);

  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--space-void', state.tokens.voidBg);
    r.style.setProperty('--cosmic-indigo', state.tokens.indigo);
    r.style.setProperty('--cosmic-lavender', state.tokens.lavender);
    r.style.setProperty('--cosmic-ice', state.tokens.ice);
  }, [state.tokens]);

  const updateState = (fn: (prev: CmsState) => CmsState) => {
    setState((prev) => {
      const next = fn(prev);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const resetState = () => {
    setState(INITIAL_STATE);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  return <CmsContext.Provider value={{ state, updateState, resetState }}>{children}</CmsContext.Provider>;
}

export const useCms = () => useContext(CmsContext);
