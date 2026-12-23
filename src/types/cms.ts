export interface HeroSection {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  heroImageUrl: string;
  heroImageAlt: string;
  highlightBadge: string;
  stats: Array<{
    value: string;
    label: string;
  }>;
}

export interface FreshCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  seasonNote: string;
  imageUrl: string;
  itemCount: string;
  highlights: string[];
}

export interface AgricultureTopic {
  id: string;
  pillar: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  readTime: string;
  keyPractices: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  featured: boolean;
  imageUrl: string;
  body: string[];
}

export interface LayoutConfig {
  heroVariant: 'split' | 'centered';
  categoriesColumns: 2 | 4;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  domain: string;
  layout: LayoutConfig;
  hero: HeroSection;
  categories: FreshCategory[];
  agricultureTopics: AgricultureTopic[];
  articles: Article[];
  newsletterHeading: string;
  newsletterSubheading: string;
  updatedAt: string;
}
