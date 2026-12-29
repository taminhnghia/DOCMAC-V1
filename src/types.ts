export type Language = 'vi' | 'en';

export type ProjectCategory = 'branding' | 'packaging' | 'interior' | 'illustration';

export type ArtPlateVariant =
  | 'wine-moon'
  | 'fashion-loom'
  | 'farm-grain'
  | 'maison-arch'
  | 'industrial-grid'
  | 'minimal-horizon'
  | 'autumn-lantern';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface Project {
  id: string;
  slug: string;
  index: string;
  title: LocalizedText;
  client: string;
  year: string;
  location: LocalizedText;
  category: ProjectCategory;
  disciplines: LocalizedText[];
  summary: LocalizedText;
  challenge: LocalizedText;
  approach: LocalizedText;
  outcome: LocalizedText;
  imageUrl: string;
  plateVariant?: ArtPlateVariant;
  platePalette?: {
    bg: string;
    fg: string;
    accent: string;
  };
  featured: boolean;
  aspect: 'landscape' | 'portrait' | 'wide';
}

export interface Article {
  id: string;
  slug: string;
  date: string;
  displayDate: LocalizedText;
  category: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: {
    vi: string[];
    en: string[];
  };
  imageUrl?: string;
  plateVariant?: ArtPlateVariant;
  published: boolean;
}

export interface ClientBrand {
  id: string;
  name: string;
  sector: LocalizedText;
  style: 'serif' | 'sans' | 'caps' | 'italic';
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  createdAt: string;
  status: 'new' | 'reviewed' | 'replied';
}

export interface StudioData {
  version: number;
  projects: Project[];
  articles: Article[];
  clients: ClientBrand[];
  inquiries: Inquiry[];
}

export type RouteView =
  | { page: 'home' }
  | { page: 'work' }
  | { page: 'project'; slug: string }
  | { page: 'about' }
  | { page: 'journal' }
  | { page: 'article'; slug: string }
  | { page: 'contact' }
  | { page: 'cms' };
