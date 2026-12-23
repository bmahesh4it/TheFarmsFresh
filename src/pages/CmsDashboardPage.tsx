import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Cloud,
  Database,
  Layout,
  LayoutDashboard,
  Mail,
  Newspaper,
  Plus,
  RotateCcw,
  Save,
  Sprout,
  Trash2,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { AgricultureTopic, Article, FreshCategory, SiteContent } from '../types/cms';

type CmsTab = 'hero' | 'categories' | 'agriculture' | 'articles' | 'newsletter';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function CmsDashboardPage() {
  const { content, storageMode, isSyncing, saveContent, resetToDefault } = useSiteContent();
  const [draft, setDraft] = useState<SiteContent>(() => structuredClone(content));
  const [activeTab, setActiveTab] = useState<CmsTab>('hero');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(structuredClone(content));
  }, [content]);

  async function handleSave() {
    await saveContent(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  }

  async function handleReset() {
    await resetToDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  }

  function addCategory() {
    const newCat: FreshCategory = {
      id: `cat-${Date.now()}`,
      name: 'New Fresh Category',
      tagline: 'Seasonal farm-direct highlights',
      description: 'Describe this fresh food category and its sourcing standards.',
      seasonNote: 'Available year-round',
      imageUrl:
        'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
      itemCount: '12 Guides',
      highlights: ['Soil-first grown', 'Peak ripeness'],
    };
    setDraft((prev) => ({ ...prev, categories: [newCat, ...prev.categories] }));
  }

  function addAgricultureTopic() {
    const newTopic: AgricultureTopic = {
      id: `ag-${Date.now()}`,
      pillar: 'Sustainable Farming',
      title: 'New Agriculture Guide',
      summary: 'Summarize the regenerative farming practice and its ecological benefits.',
      metric: '+25%',
      metricLabel: 'Measured ecological improvement',
      readTime: '5 min guide',
      keyPractices: ['Practice one', 'Practice two'],
    };
    setDraft((prev) => ({
      ...prev,
      agricultureTopics: [newTopic, ...prev.agricultureTopics],
    }));
  }

  function addArticle() {
    const title = 'New Fresh Food Article';
    const newArt: Article = {
      id: `art-${Date.now()}`,
      slug: `${slugify(title)}-${Date.now().toString().slice(-4)}`,
      title,
      excerpt: 'Write a compelling summary for your readers.',
      category: 'Fresh Food Guide',
      author: 'Editorial Team',
      authorRole: 'The Farms Fresh',
      publishedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      readTime: '5 min read',
      featured: false,
      imageUrl:
        'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80',
      body: ['Write the first paragraph of your article here.'],
    };
    setDraft((prev) => ({ ...prev, articles: [newArt, ...prev.articles] }));
  }

  const tabs: Array<{ id: CmsTab; label: string; icon: typeof Layout; count?: number }> = [
    { id: 'hero', label: 'Hero & Layout', icon: Layout },
    { id: 'categories', label: 'Fresh Categories', icon: Sprout, count: draft.categories.length },
    {
      id: 'agriculture',
      label: 'Agriculture Hub',
      icon: BookOpen,
      count: draft.agricultureTopics.length,
    },
    { id: 'articles', label: 'Editorial Articles', icon: Newspaper, count: draft.articles.length },
    { id: 'newsletter', label: 'Brand & Newsletter', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-[#f3efe6] text-[#14261c]">
      {/* Top CMS Bar */}
      <header className="sticky top-0 z-40 border-b border-[#143628]/10 bg-[#143628] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f7556]/40 text-[#dfa244]">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-bold">
                The Farms Fresh — CMS View
              </h1>
              <p className="text-xs text-[#d8e5dc]">
                Manage homepage sections, categories, agriculture guides, and articles
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-[#d8e5dc]">
              {storageMode === 'firebase' ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-[#dfa244]" />
                  Firebase Synced
                </>
              ) : (
                <>
                  <Database className="h-3.5 w-3.5 text-[#dfa244]" />
                  Local CMS Storage
                </>
              )}
              {isSyncing && ' • Saving…'}
            </span>

            <button
              type="button"
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-2 rounded-full bg-[#dfa244] px-4 py-2 text-xs font-semibold text-[#0d2118] transition-colors hover:bg-[#e8b35d]"
            >
              {savedNotice ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
              {savedNotice ? 'Saved Live!' : 'Save Changes'}
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Website
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-3xl border border-[#143628]/10 bg-white p-4 shadow-sm">
            <p className="px-3 pb-2 text-[11px] font-bold tracking-widest text-[#2f7556] uppercase">
              Content Sections
            </p>
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#143628] text-white'
                        : 'text-[#143628]/80 hover:bg-[#edf4ef] hover:text-[#143628]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`h-4 w-4 ${active ? 'text-[#dfa244]' : 'text-[#2f7556]'}`} />
                      {tab.label}
                    </span>
                    {tab.count !== undefined && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          active ? 'bg-white/15 text-white' : 'bg-[#edf4ef] text-[#143628]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-[#143628]/10 pt-4">
              <button
                type="button"
                onClick={() => void handleReset()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#143628]/15 px-3 py-2 text-xs font-semibold text-[#143628]/75 hover:bg-[#faf8f4] hover:text-[#143628]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default Content
              </button>
            </div>
          </div>
        </aside>

        {/* Main CMS Editor Area */}
        <main className="lg:col-span-9">
          {activeTab === 'hero' && (
            <section className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
                Hero Section & Homepage Layout
              </h2>
              <p className="mt-1 text-sm text-[#143628]/65">
                Customize the main hero banner, headline, seasonal badge, and layout grid.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#143628]">Hero Layout</label>
                  <select
                    value={draft.layout.heroVariant}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        layout: {
                          ...prev.layout,
                          heroVariant: e.target.value as 'split' | 'centered',
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  >
                    <option value="split">Split Two-Column</option>
                    <option value="centered">Centered Editorial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#143628]">
                    Categories Grid Columns
                  </label>
                  <select
                    value={draft.layout.categoriesColumns}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        layout: {
                          ...prev.layout,
                          categoriesColumns: Number(e.target.value) as 2 | 4,
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  >
                    <option value={4}>4 Columns (Showcase)</option>
                    <option value={2}>2 Columns (Magazine)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#143628]">Eyebrow Text</label>
                  <input
                    type="text"
                    value={draft.hero.eyebrow}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, eyebrow: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#143628]">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={draft.hero.headline}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, headline: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#143628]">Subheadline</label>
                  <textarea
                    rows={3}
                    value={draft.hero.subheadline}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, subheadline: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#143628]">
                    Seasonal Highlight Badge
                  </label>
                  <input
                    type="text"
                    value={draft.hero.highlightBadge}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, highlightBadge: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#143628]">
                    Primary CTA Label
                  </label>
                  <input
                    type="text"
                    value={draft.hero.primaryCtaLabel}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, primaryCtaLabel: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#143628]">
                    Hero Image URL
                  </label>
                  <input
                    type="url"
                    value={draft.hero.heroImageUrl}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, heroImageUrl: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>
          )}

          {activeTab === 'categories' && (
            <section className="space-y-5">
              <div className="flex items-center justify-between rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
                    Fresh Food Categories
                  </h2>
                  <p className="text-sm text-[#143628]/65">
                    Edit category cards, seasonal notes, and photography.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addCategory}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#143628] px-4 py-2 text-xs font-semibold text-white hover:bg-[#235c44]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Category
                </button>
              </div>

              {draft.categories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-[#143628]/10 pb-3">
                    <h3 className="font-editorial text-lg font-semibold text-[#143628]">
                      {cat.name || 'Untitled Category'}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          categories: prev.categories.filter((c) => c.id !== cat.id),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">Name</label>
                      <input
                        type="text"
                        value={cat.name}
                        onChange={(e) => {
                          const next = [...draft.categories];
                          next[idx] = { ...cat, name: e.target.value };
                          setDraft((prev) => ({ ...prev, categories: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">Tagline</label>
                      <input
                        type="text"
                        value={cat.tagline}
                        onChange={(e) => {
                          const next = [...draft.categories];
                          next[idx] = { ...cat, tagline: e.target.value };
                          setDraft((prev) => ({ ...prev, categories: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#143628]">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={cat.description}
                        onChange={(e) => {
                          const next = [...draft.categories];
                          next[idx] = { ...cat, description: e.target.value };
                          setDraft((prev) => ({ ...prev, categories: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">
                        Season Note
                      </label>
                      <input
                        type="text"
                        value={cat.seasonNote}
                        onChange={(e) => {
                          const next = [...draft.categories];
                          next[idx] = { ...cat, seasonNote: e.target.value };
                          setDraft((prev) => ({ ...prev, categories: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">
                        Image URL
                      </label>
                      <input
                        type="url"
                        value={cat.imageUrl}
                        onChange={(e) => {
                          const next = [...draft.categories];
                          next[idx] = { ...cat, imageUrl: e.target.value };
                          setDraft((prev) => ({ ...prev, categories: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {activeTab === 'agriculture' && (
            <section className="space-y-5">
              <div className="flex items-center justify-between rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
                    Agriculture Information Hub
                  </h2>
                  <p className="text-sm text-[#143628]/65">
                    Manage regenerative farming pillars, metrics, and key field practices.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addAgricultureTopic}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#143628] px-4 py-2 text-xs font-semibold text-white hover:bg-[#235c44]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Pillar
                </button>
              </div>

              {draft.agricultureTopics.map((topic, idx) => (
                <div
                  key={topic.id}
                  className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-[#143628]/10 pb-3">
                    <h3 className="font-editorial text-lg font-semibold text-[#143628]">
                      {topic.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          agricultureTopics: prev.agricultureTopics.filter(
                            (t) => t.id !== topic.id,
                          ),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">Pillar</label>
                      <input
                        type="text"
                        value={topic.pillar}
                        onChange={(e) => {
                          const next = [...draft.agricultureTopics];
                          next[idx] = { ...topic, pillar: e.target.value };
                          setDraft((prev) => ({ ...prev, agricultureTopics: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">Metric</label>
                      <input
                        type="text"
                        value={topic.metric}
                        onChange={(e) => {
                          const next = [...draft.agricultureTopics];
                          next[idx] = { ...topic, metric: e.target.value };
                          setDraft((prev) => ({ ...prev, agricultureTopics: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#143628]">Title</label>
                      <input
                        type="text"
                        value={topic.title}
                        onChange={(e) => {
                          const next = [...draft.agricultureTopics];
                          next[idx] = { ...topic, title: e.target.value };
                          setDraft((prev) => ({ ...prev, agricultureTopics: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#143628]">Summary</label>
                      <textarea
                        rows={2}
                        value={topic.summary}
                        onChange={(e) => {
                          const next = [...draft.agricultureTopics];
                          next[idx] = { ...topic, summary: e.target.value };
                          setDraft((prev) => ({ ...prev, agricultureTopics: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {activeTab === 'articles' && (
            <section className="space-y-5">
              <div className="flex items-center justify-between rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
                    Editorial Articles
                  </h2>
                  <p className="text-sm text-[#143628]/65">
                    Publish, edit, or feature articles in the Fresh Food Journal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addArticle}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#143628] px-4 py-2 text-xs font-semibold text-white hover:bg-[#235c44]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Article
                </button>
              </div>

              {draft.articles.map((article, idx) => (
                <div
                  key={article.id}
                  className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#143628]/10 pb-3">
                    <h3 className="font-editorial text-lg font-semibold text-[#143628]">
                      {article.title}
                    </h3>
                    <div className="flex items-center gap-4">
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2f7556]">
                        <input
                          type="checkbox"
                          checked={article.featured}
                          onChange={(e) => {
                            const next = draft.articles.map((a, i) => ({
                              ...a,
                              featured: i === idx ? e.target.checked : false,
                            }));
                            setDraft((prev) => ({ ...prev, articles: next }));
                          }}
                        />
                        Featured Lead
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            articles: prev.articles.filter((a) => a.id !== article.id),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#143628]">Title</label>
                      <input
                        type="text"
                        value={article.title}
                        onChange={(e) => {
                          const next = [...draft.articles];
                          next[idx] = { ...article, title: e.target.value };
                          setDraft((prev) => ({ ...prev, articles: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">Category</label>
                      <input
                        type="text"
                        value={article.category}
                        onChange={(e) => {
                          const next = [...draft.articles];
                          next[idx] = { ...article, category: e.target.value };
                          setDraft((prev) => ({ ...prev, articles: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#143628]">Author</label>
                      <input
                        type="text"
                        value={article.author}
                        onChange={(e) => {
                          const next = [...draft.articles];
                          next[idx] = { ...article, author: e.target.value };
                          setDraft((prev) => ({ ...prev, articles: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#143628]">Excerpt</label>
                      <textarea
                        rows={2}
                        value={article.excerpt}
                        onChange={(e) => {
                          const next = [...draft.articles];
                          next[idx] = { ...article, excerpt: e.target.value };
                          setDraft((prev) => ({ ...prev, articles: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#143628]">
                        Article Body (one paragraph per line)
                      </label>
                      <textarea
                        rows={4}
                        value={article.body.join('\n\n')}
                        onChange={(e) => {
                          const next = [...draft.articles];
                          next[idx] = {
                            ...article,
                            body: e.target.value
                              .split(/\n+/)
                              .map((p) => p.trim())
                              .filter(Boolean),
                          };
                          setDraft((prev) => ({ ...prev, articles: next }));
                        }}
                        className="mt-1 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {activeTab === 'newsletter' && (
            <section className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
                Brand & Weekly Harvest Dispatch
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#143628]">Brand Name</label>
                  <input
                    type="text"
                    value={draft.brandName}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, brandName: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#143628]">Domain</label>
                  <input
                    type="text"
                    value={draft.domain}
                    onChange={(e) => setDraft((prev) => ({ ...prev, domain: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#143628]">
                    Newsletter Heading
                  </label>
                  <input
                    type="text"
                    value={draft.newsletterHeading}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, newsletterHeading: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#143628]">
                    Newsletter Subheading
                  </label>
                  <textarea
                    rows={3}
                    value={draft.newsletterSubheading}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, newsletterSubheading: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#143628]/20 bg-[#faf8f4] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
