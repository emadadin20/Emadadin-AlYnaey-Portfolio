export type Locale = 'en' | 'ar';

export interface Bilingual {
  en: string;
  ar: string;
}

export interface PortfolioProject {
  slug: string;
  index: string;
  category: 'erp' | 'ai' | 'cloud';
  title: Bilingual;
  tagline: Bilingual;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  metrics: { label: string; value: string }[];
  problem: Bilingual;
  solution: Bilingual;
}

export interface CredentialItem {
  id: string;
  title: Bilingual;
  issuer: string;
  year: string;
  badge: string;
}

export interface ToolkitGroup {
  index: string;
  title: Bilingual;
  items: string[];
}

export interface ProfileConfig {
  firstNameEn: string;
  lastNameEn: string;
  firstNameAr: string;
  lastNameAr: string;
  roleEn: string;
  roleAr: string;
  manifestoEn: string;
  manifestoAr: string;
  ctaHeadlineEn: string;
  ctaHeadlineAr: string;
  portraitSrc: string;
  websiteUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  whatsappUrl: string;
  email: string;
}

export interface CosmicTokens {
  voidBg: string;
  indigo: string;
  lavender: string;
  ice: string;
}

export interface SectionVisibility {
  hero: boolean;
  manifesto: boolean;
  capabilities: boolean;
  projects: boolean;
  architecture: boolean;
  credentials: boolean;
  horizonCta: boolean;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}
