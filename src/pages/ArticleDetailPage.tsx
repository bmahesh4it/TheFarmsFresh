import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { NewsletterFooter } from '../components/NewsletterFooter';
import { useSiteContent } from '../context/SiteContentContext';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { activeContent } = useSiteContent();

  const article = activeContent.articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#faf8f4]">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-editorial text-3xl font-semibold text-[#143628]">
            Article not found
          </h1>
          <p className="mt-3 text-sm text-[#143628]/70">
            The article you requested may have been moved or removed in a recent site update.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#143628] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
        </main>
        <NewsletterFooter content={activeContent} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#2f7556] hover:text-[#143628]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to TheFarmsFresh.com
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded-full bg-[#edf4ef] px-3 py-1 text-xs font-semibold text-[#2f7556]">
            {article.category}
          </span>
          <h1 className="font-editorial mt-4 text-3xl leading-tight font-semibold text-[#143628] sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#143628]/75">{article.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[#143628]/10 py-4 text-xs text-[#143628]/70">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#143628]">
              <User className="h-3.5 w-3.5 text-[#2f7556]" />
              {article.author} — {article.authorRole}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#2f7556]" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#2f7556]" />
              {article.readTime}
            </span>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-[#143628]/10">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="max-h-[440px] w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-8 text-[#143628]/85 sm:text-lg">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </main>
      <NewsletterFooter content={activeContent} />
    </div>
  );
}
