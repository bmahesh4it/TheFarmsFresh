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

export type HomepageSectionKey =
  | 'categories'
  | 'agriculture'
  | 'articles'
  | 'customBlocks';

export interface LayoutConfig {
  heroVariant: 'split' | 'centered';
  categoriesColumns: 2 | 4;
  sectionOrder: HomepageSectionKey[];
}

export interface CustomBlock {
  id: string;
  componentName: string;
  type: 'banner' | 'faq' | 'feature-grid' | 'callout';
  eyebrow: string;
  title: string;
  subtitle: string;
  items: Array<{
    heading: string;
    detail: string;
  }>;
}

export interface CustomPage {
  id: string;
  slug: string;
  navLabel: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  showInNav: boolean;
  blocks: CustomBlock[];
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
  customBlocks: CustomBlock[];
  customPages: CustomPage[];
  newsletterHeading: string;
  newsletterSubheading: string;
  updatedAt: string;
  version: number;
}

export interface SiteVersionRecord {
  id: string;
  version: number;
  summary: string;
  instruction: string;
  createdAt: string;
  author: string;
  snapshot: SiteContent;
}

export interface CodeFilePatch {
  path: string;
  action: 'create' | 'modify';
  summary: string;
  codeSnippet: string;
}

export interface AiProposal {
  id: string;
  instruction: string;
  capability: 'page' | 'layout' | 'component' | 'content' | 'code';
  summary: string;
  changes: string[];
  filePatches: CodeFilePatch[];
  previewRoute: string;
  proposedContent: SiteContent;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface DeploymentRecord {
  id: string;
  version: number;
  environment: 'preview' | 'production';
  status: 'live' | 'superseded';
  url: string;
  summary: string;
  deployedAt: string;
}
