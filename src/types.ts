export type TierType = 'start' | 'pro' | 'elite' | 'wedding' | 'birthday';

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  demoUrl: string;
  image: string;
  features: string[];
  themeColor: string;
  badge: string;
}

export interface Founder {
  id: 'rasool' | 'chakravarthi';
  name: string;
  role: string;
  title: string;
  tagline: string;
  phone: string;
  whatsappUrl: string;
  college: string;
  academicTrack: string;
  school: string;
  languages: string[];
  bio: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    period: string;
    description: string;
  }[];
  avatarSkin: string;
  avatarHair: string;
  hasGlasses?: boolean;
}

export interface PricingPlan {
  id: TierType;
  name: string;
  category: string;
  badge?: string;
  turnaround: string;
  level: string;
  description: string;
  accentColor: string;
  features: string[];
  recommendedFor: string;
}

export interface ChatScenario {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  clientAvatar: string;
  clientName: string;
  messages: {
    sender: 'client' | 'marzoft';
    text: string;
    time: string;
    isPunchline?: boolean;
  }[];
  takeaway: string;
}

export interface ReferenceSite {
  name: string;
  url: string;
  whyItWorks: string;
  keyFeatures: string[];
  psychologicalHook: string;
  marzoftTakeaway: string;
}

export interface HtmlAuditPoint {
  category: 'Critical Issue' | 'Architectural Shift' | 'UX & Mobile Polish' | 'Conversion Improvement';
  originalState: string;
  improvedState: string;
  whyItMatters: string;
}
