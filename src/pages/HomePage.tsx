import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { FreshCategoriesSection } from '../components/FreshCategoriesSection';
import { AgricultureHubSection } from '../components/AgricultureHubSection';
import { ArticlesSection } from '../components/ArticlesSection';
import { NewsletterFooter } from '../components/NewsletterFooter';
import { useSiteContent } from '../context/SiteContentContext';

export function HomePage() {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#14261c]">
      <Navbar />
      <main>
        <HeroSection hero={content.hero} variant={content.layout.heroVariant} />
        <FreshCategoriesSection
          categories={content.categories}
          columns={content.layout.categoriesColumns}
        />
        <AgricultureHubSection topics={content.agricultureTopics} />
        <ArticlesSection articles={content.articles} />
      </main>
      <NewsletterFooter content={content} />
    </div>
  );
}
