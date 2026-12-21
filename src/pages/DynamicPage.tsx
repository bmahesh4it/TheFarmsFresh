import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { CustomBlocksRenderer } from '../components/CustomBlocksRenderer';
import { NewsletterFooter } from '../components/NewsletterFooter';
import { useSiteContent } from '../context/SiteContentContext';

export function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const { activeContent } = useSiteContent();

  const page = activeContent.customPages.find((p) => p.slug === slug);

  if (!page) {
    return (
      <div className="min-h-screen bg-[#faf8f4]">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-editorial text-3xl font-semibold text-[#143628]">
            Page not found
          </h1>
          <p className="mt-3 text-sm text-[#143628]/70">
            This page has not been published yet or was removed in a previous version.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#143628] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </main>
        <NewsletterFooter content={activeContent} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#143628] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#dfa244] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Homepage
            </Link>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#d8e5dc]">
              <Layers className="h-3.5 w-3.5 text-[#dfa244]" />
              AI-Built Page • /page/{page.slug}
            </div>
            <h1 className="font-editorial mt-4 text-4xl font-semibold sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d8e5dc]">
              {page.subtitle}
            </p>
          </div>
        </section>

        <CustomBlocksRenderer blocks={page.blocks} />
      </main>
      <NewsletterFooter content={activeContent} />
    </div>
  );
}
