import { Navbar } from '../components/Navbar';
import { AgricultureHubSection } from '../components/AgricultureHubSection';
import { NewsletterFooter } from '../components/NewsletterFooter';
import { useSiteContent } from '../context/SiteContentContext';
import { BookOpen } from 'lucide-react';

export function AgriculturePage() {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#14261c]">
      <Navbar />
      <main>
        <section className="bg-[#143628] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dfa244]/40 bg-[#0d2118]/60 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#dfa244] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              Regenerative Knowledge Portal
            </span>
            <h1 className="font-editorial mt-5 text-4xl font-semibold sm:text-5xl">
              Agriculture Information Hub
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d8e5dc]">
              Field-tested guides on living soil, water stewardship, pollinator biodiversity, and
              cold-chain freshness from harvest to table.
            </p>
          </div>
        </section>

        <AgricultureHubSection topics={content.agricultureTopics} />
      </main>
      <NewsletterFooter content={content} />
    </div>
  );
}
