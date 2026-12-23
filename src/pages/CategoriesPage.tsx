import { Navbar } from '../components/Navbar';
import { FreshCategoriesSection } from '../components/FreshCategoriesSection';
import { NewsletterFooter } from '../components/NewsletterFooter';
import { useSiteContent } from '../context/SiteContentContext';
import { Sprout } from 'lucide-react';

export function CategoriesPage() {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#14261c]">
      <Navbar />
      <main>
        <section className="bg-[#143628] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dfa244]/40 bg-[#0d2118]/60 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#dfa244] uppercase">
              <Sprout className="h-3.5 w-3.5" />
              Seasonal Directory
            </span>
            <h1 className="font-editorial mt-5 text-4xl font-semibold sm:text-5xl">
              Fresh Food Categories
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d8e5dc]">
              Discover farm-direct food groups, seasonal harvest notes, and nutrient-dense staples
              sourced from regenerative, soil-first farms.
            </p>
          </div>
        </section>

        <FreshCategoriesSection
          categories={content.categories}
          columns={content.layout.categoriesColumns}
        />
      </main>
      <NewsletterFooter content={content} />
    </div>
  );
}
