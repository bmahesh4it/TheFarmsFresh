import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Newspaper } from 'lucide-react';
import type { Article } from '../types/cms';

interface ArticlesSectionProps {
  articles: Article[];
}

export function ArticlesSection({ articles }: ArticlesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const featuredArticle =
    filtered.find((a) => a.featured) ?? filtered[0] ?? null;
  const secondaryArticles = filtered.filter((a) => a.id !== featuredArticle?.id);

  return (
    <section id="articles" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#2f7556] uppercase">
            <Newspaper className="h-4 w-4" />
            Fresh Food Journal
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#143628] sm:text-4xl">
            Editorial articles from the field & kitchen
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#143628] text-white'
                  : 'border border-[#143628]/15 bg-white text-[#143628] hover:border-[#143628]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Lead Story */}
      {featuredArticle && (
        <article className="mt-10 grid overflow-hidden rounded-3xl border border-[#143628]/10 bg-white shadow-sm lg:grid-cols-12">
          <div className="relative min-h-[280px] lg:col-span-7">
            <img
              src={featuredArticle.imageUrl}
              alt={featuredArticle.title}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-[#dfa244] px-3.5 py-1 text-xs font-bold text-[#0d2118]">
              Featured Story
            </span>
          </div>

          <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold text-[#2f7556]">
                <span>{featuredArticle.category}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-[#143628]/60">
                  <Clock className="h-3.5 w-3.5" />
                  {featuredArticle.readTime}
                </span>
              </div>

              <h3 className="font-editorial mt-4 text-2xl leading-snug font-semibold text-[#143628] sm:text-3xl">
                <Link
                  to={`/article/${featuredArticle.slug}`}
                  className="hover:text-[#2f7556] transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#143628]/75 sm:text-base">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#143628]/10 pt-5">
              <div>
                <p className="text-sm font-semibold text-[#143628]">{featuredArticle.author}</p>
                <p className="text-xs text-[#143628]/60">{featuredArticle.publishedAt}</p>
              </div>
              <Link
                to={`/article/${featuredArticle.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#143628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#235c44]"
              >
                Read Article
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Secondary Articles Grid */}
      {secondaryArticles.length > 0 && (
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {secondaryArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#143628]/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden bg-[#edf4ef]">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[#2f7556]">
                  <span>{article.category}</span>
                  <span className="text-[#143628]/55">{article.readTime}</span>
                </div>

                <h3 className="font-editorial mt-3 text-xl leading-snug font-semibold text-[#143628]">
                  <Link
                    to={`/article/${article.slug}`}
                    className="transition-colors hover:text-[#2f7556]"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#143628]/75">
                  {article.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#143628]/10 pt-4 mt-6">
                  <div>
                    <p className="text-xs font-semibold text-[#143628]">{article.author}</p>
                    <p className="text-[11px] text-[#143628]/55">{article.publishedAt}</p>
                  </div>
                  <Link
                    to={`/article/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f7556] hover:text-[#143628]"
                  >
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
