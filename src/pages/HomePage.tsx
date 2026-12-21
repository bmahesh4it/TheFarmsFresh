import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { FreshCategoriesSection } from '../components/FreshCategoriesSection';
import { AgricultureHubSection } from '../components/AgricultureHubSection';
import { ArticlesSection } from '../components/ArticlesSection';
import { CustomBlocksRenderer } from '../components/CustomBlocksRenderer';
import { NewsletterFooter } from '../components/NewsletterFooter';
import { useSiteContent } from '../context/SiteContentContext';
import type { HomepageSectionKey } from '../types/cms';

export function HomePage() {
  const { activeContent } = useSiteContent();

  function renderSection(key: HomepageSectionKey) {
    switch (key) {
      case 'categories':
        return (
          <FreshCategoriesSection
            key={key}
            categories={activeContent.categories}
            columns={activeContent.layout.categoriesColumns}
          />
        );
      case 'agriculture':
        return (
          <AgricultureHubSection
            key={key}
            topics={activeContent.agricultureTopics}
          />
        );
      case 'customBlocks':
        return (
          <CustomBlocksRenderer
            key={key}
            blocks={activeContent.customBlocks}
          />
        );
      case 'articles':
        return <ArticlesSection key={key} articles={activeContent.articles} />;
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#14261c]">
      <Navbar />
      <main>
        <HeroSection
          hero={activeContent.hero}
          variant={activeContent.layout.heroVariant}
        />
        {activeContent.layout.sectionOrder.map((sectionKey) =>
          renderSection(sectionKey),
        )}
      </main>
      <NewsletterFooter content={activeContent} />
    </div>
  );
}
