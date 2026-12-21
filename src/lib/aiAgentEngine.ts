import type {
  AiProposal,
  Article,
  CodeFilePatch,
  CustomBlock,
  CustomPage,
  SiteContent,
} from '../types/cms';

const AI_AGENT_ENDPOINT = import.meta.env.VITE_AI_AGENT_ENDPOINT as string | undefined;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function toPascalCase(text: string): string {
  return text
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
}

/**
 * Generates a full website change proposal (pages, layouts, components, code patches, content)
 * from a natural-language instruction. Connects to the Firebase Cloud Function Agent pipeline
 * when VITE_AI_AGENT_ENDPOINT is configured, or runs locally for instant preview & testing.
 */
export async function generateWebsiteProposal(
  instruction: string,
  currentContent: SiteContent,
): Promise<AiProposal> {
  if (AI_AGENT_ENDPOINT) {
    try {
      const res = await fetch(AI_AGENT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instruction, currentContent }),
      });
      if (res.ok) {
        const data = (await res.json()) as Omit<
          AiProposal,
          'id' | 'createdAt' | 'status' | 'instruction'
        >;
        return {
          ...data,
          id: `prop-${Date.now()}`,
          instruction,
          proposedContent: {
            ...data.proposedContent,
            version: currentContent.version + 1,
            updatedAt: new Date().toISOString(),
          },
          createdAt: new Date().toISOString(),
          status: 'pending',
        };
      }
    } catch {
      // Fall back to local code & layout interpreter
    }
  }

  return interpretInstructionLocally(instruction, currentContent);
}

function interpretInstructionLocally(
  instruction: string,
  currentContent: SiteContent,
): AiProposal {
  const lower = instruction.toLowerCase();
  const next: SiteContent = structuredClone(currentContent);
  const changes: string[] = [];
  const filePatches: CodeFilePatch[] = [];
  let capability: AiProposal['capability'] = 'content';
  let previewRoute = '/';

  const quotedMatch = instruction.match(/["“]([^"”]+)["”]/);
  const quotedText = quotedMatch?.[1]?.trim();

  // 1. BUILD A NEW PAGE
  if (lower.includes('page') && (lower.includes('build') || lower.includes('create') || lower.includes('add') || lower.includes('new'))) {
    capability = 'page';
    const pageTitle = quotedText || 'Seasonal Harvest Calendar';
    const slug = slugify(pageTitle) || 'seasonal-harvest-calendar';
    const componentName = `${toPascalCase(pageTitle)}Page`;

    const newPage: CustomPage = {
      id: `page-${Date.now()}`,
      slug,
      navLabel: pageTitle.length > 22 ? `${pageTitle.slice(0, 20)}…` : pageTitle,
      title: pageTitle,
      subtitle: `Built by the FarmsFresh AI Website Agent from your brief: "${instruction}"`,
      heroImageUrl:
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=85',
      showInNav: true,
      blocks: [
        {
          id: `blk-${Date.now()}-1`,
          componentName: `${toPascalCase(pageTitle)}Highlights`,
          type: 'feature-grid',
          eyebrow: 'AI-Generated Page Section',
          title: `${pageTitle} — Key Highlights`,
          subtitle: 'Structured sustainable agriculture & fresh-food insights tailored to this page.',
          items: [
            {
              heading: 'Peak-Season Selection',
              detail: 'Curated monthly crop profiles highlighting flavor, nutrition, and harvest timing.',
            },
            {
              heading: 'Regenerative Soil Practices',
              detail: 'Cover cropping, organic compost cycling, and pollinator-safe cultivation.',
            },
            {
              heading: 'Farm-to-Kitchen Freshness',
              detail: 'Cold-chain storage guidelines to preserve natural sugars and crispness.',
            },
          ],
        },
        {
          id: `blk-${Date.now()}-2`,
          componentName: `${toPascalCase(pageTitle)}Callout`,
          type: 'banner',
          eyebrow: 'From Farm to Fresh Living',
          title: 'Want to customize this page further?',
          subtitle:
            'Use the Admin AI Studio to add FAQ blocks, swap imagery, or refine the layout before deploying.',
          items: [],
        },
      ],
    };

    next.customPages = [newPage, ...next.customPages.filter((p) => p.slug !== slug)];
    previewRoute = `/page/${slug}`;
    changes.push(`Built new page "${pageTitle}" at route /page/${slug}`);
    changes.push(`Added "${newPage.navLabel}" to the responsive top navigation bar`);
    filePatches.push({
      path: `src/pages/${componentName}.tsx`,
      action: 'create',
      summary: `Create ${componentName} component with hero and structured sections`,
      codeSnippet: `export function ${componentName}() {\n  return (\n    <main className="min-h-screen bg-[#faf8f4]">\n      <PageHero title="${pageTitle}" />\n      <FeatureGridSection />\n    </main>\n  );\n}`,
    });
    filePatches.push({
      path: 'src/App.tsx',
      action: 'modify',
      summary: `Register route /page/${slug} in React Router`,
      codeSnippet: `<Route path="/page/${slug}" element={<${componentName} />} />`,
    });
  }

  // 2. CHANGE LAYOUT
  else if (
    lower.includes('layout') ||
    lower.includes('reorder') ||
    lower.includes('centered') ||
    lower.includes('column') ||
    lower.includes('move articles')
  ) {
    capability = 'layout';

    if (lower.includes('centered') || lower.includes('center')) {
      next.layout.heroVariant = 'centered';
      changes.push('Switched HeroSection layout to Centered Editorial variant');
    } else if (lower.includes('split')) {
      next.layout.heroVariant = 'split';
      changes.push('Switched HeroSection layout to Split 2-Column variant');
    }

    if (lower.includes('2-column') || lower.includes('2 column') || lower.includes('two column')) {
      next.layout.categoriesColumns = 2;
      changes.push('Changed Fresh Food Categories grid from 4 columns to 2-column magazine layout');
    } else if (lower.includes('4-column') || lower.includes('4 column')) {
      next.layout.categoriesColumns = 4;
      changes.push('Changed Fresh Food Categories grid to 4-column showcase layout');
    }

    if (lower.includes('reorder') || lower.includes('move articles') || lower.includes('articles first')) {
      next.layout.sectionOrder = ['articles', 'categories', 'agriculture', 'customBlocks'];
      changes.push('Reordered homepage sections: Articles → Categories → Agriculture Hub');
    }

    if (changes.length === 0) {
      next.layout.heroVariant =
        currentContent.layout.heroVariant === 'split' ? 'centered' : 'split';
      next.layout.categoriesColumns =
        currentContent.layout.categoriesColumns === 4 ? 2 : 4;
      changes.push(
        `Switched Hero layout to "${next.layout.heroVariant}" and Categories grid to ${next.layout.categoriesColumns} columns`,
      );
    }

    filePatches.push({
      path: 'src/pages/HomePage.tsx',
      action: 'modify',
      summary: 'Update homepage layout configuration and section order',
      codeSnippet: `const layout = {\n  heroVariant: '${next.layout.heroVariant}',\n  categoriesColumns: ${next.layout.categoriesColumns},\n  sectionOrder: ${JSON.stringify(next.layout.sectionOrder)},\n};`,
    });
  }

  // 3. CREATE A COMPONENT
  else if (
    lower.includes('component') ||
    lower.includes('banner') ||
    lower.includes('faq') ||
    lower.includes('section') ||
    lower.includes('widget')
  ) {
    capability = 'component';
    const isFaq = lower.includes('faq') || lower.includes('question');
    const isBanner = lower.includes('banner') || lower.includes('cta');
    const blockTitle =
      quotedText ||
      (isFaq
        ? 'Frequently Asked Questions About Regenerative Farming'
        : isBanner
          ? 'Certified Soil-First Partner Farms Across Every Region'
          : 'Farm-to-Table Quality Standards');
    const componentName = `${toPascalCase(blockTitle.split(' ').slice(0, 3).join(' '))}Section`;

    const newBlock: CustomBlock = {
      id: `blk-${Date.now()}`,
      componentName,
      type: isFaq ? 'faq' : isBanner ? 'banner' : 'feature-grid',
      eyebrow: isFaq ? 'Grower & Reader FAQ' : 'AI-Created Component',
      title: blockTitle,
      subtitle: isBanner
        ? 'Every partner farm featured on TheFarmsFresh.com practices zero-synthetic pest management, living-soil composting, and transparent harvest timing.'
        : 'Generated by the FarmsFresh AI Website Agent and styled in the brand green design system.',
      items: isFaq
        ? [
            {
              heading: 'What makes regenerative farming different from standard organic?',
              detail:
                'Regenerative farming goes beyond avoiding synthetic sprays by actively rebuilding topsoil carbon, biodiversity, and water retention.',
            },
            {
              heading: 'How soon after harvest should fresh produce be eaten?',
              detail:
                'Leafy greens and berries retain peak vitamin C and natural sugars when cooled within 2 hours and enjoyed within 48 hours of harvest.',
            },
            {
              heading: 'Can small backyard gardens use these practices?',
              detail:
                'Yes—no-dig compost beds, mulching, and native pollinator flowers work at any scale.',
            },
          ]
        : isBanner
          ? []
          : [
              {
                heading: 'Soil Microbiome Verified',
                detail: 'Prioritizing compost-rich, no-till beds that naturally nourish crops.',
              },
              {
                heading: 'Dawn-Harvested Peak Ripeness',
                detail: 'Picked at optimal Brix sugar levels rather than ripened in transit.',
              },
              {
                heading: 'Zero Synthetic Residues',
                detail: 'Beneficial insect habitats replace chemical pesticides.',
              },
            ],
    };

    next.customBlocks = [newBlock, ...next.customBlocks];
    changes.push(`Created new React component <${componentName} /> (${newBlock.type})`);
    changes.push('Mounted the new component onto the TheFarmsFresh.com homepage');
    filePatches.push({
      path: `src/components/${componentName}.tsx`,
      action: 'create',
      summary: `Scaffold reusable ${componentName} component with Tailwind green theme`,
      codeSnippet: `export function ${componentName}() {\n  return (\n    <section className="mx-auto max-w-7xl px-4 py-16">\n      <h2 className="font-editorial text-3xl text-[#143628]">${blockTitle}</h2>\n    </section>\n  );\n}`,
    });
  }

  // 4. CONTENT / ARTICLE / CODE EDITS
  else {
    if (lower.includes('headline') || lower.includes('hero title')) {
      const newHeadline = quotedText || 'Grown in Living Soil. Harvested for Vibrant Living.';
      next.hero.headline = newHeadline;
      changes.push(`Updated HeroSection headline to "${newHeadline}"`);
      filePatches.push({
        path: 'src/components/HeroSection.tsx',
        action: 'modify',
        summary: 'Update hero headline copy',
        codeSnippet: `<h1 className="font-editorial ...">${newHeadline}</h1>`,
      });
    }

    if (lower.includes('badge') || lower.includes('season')) {
      const newBadge = quotedText || 'Spring Organic Harvest Edition';
      next.hero.highlightBadge = newBadge;
      changes.push(`Updated seasonal hero badge to "${newBadge}"`);
    }

    if (lower.includes('article') || lower.includes('post') || lower.includes('blog')) {
      const title =
        quotedText || 'Compost Tea & Micro-Farms: A Practical Guide to Backyard Soil Vitality';
      const newArticle: Article = {
        id: `art-${Date.now()}`,
        slug: slugify(title),
        title,
        excerpt:
          'Step-by-step regenerative practices that help small growers and home gardeners cultivate rich, living soil and sweeter harvests.',
        category: 'Regenerative Farming',
        author: 'FarmsFresh Editorial AI',
        authorRole: 'Reviewed by Editorial Team',
        publishedAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        readTime: '5 min read',
        featured: false,
        imageUrl:
          'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80',
        body: [
          `Requested via Admin AI Studio: "${instruction}".`,
          'Healthy harvests begin with biologically active soil. By layering finished compost, keeping roots in the ground, and avoiding synthetic sprays, small-scale farms produce crisp, mineral-rich food.',
        ],
      };
      next.articles = [newArticle, ...next.articles];
      previewRoute = `/article/${newArticle.slug}`;
      changes.push(`Published new article "${title}" at /article/${newArticle.slug}`);
      filePatches.push({
        path: `src/data/articles/${newArticle.slug}.json`,
        action: 'create',
        summary: `Add editorial article "${title}"`,
        codeSnippet: JSON.stringify({ title, slug: newArticle.slug, category: newArticle.category }, null, 2),
      });
    }

    if (changes.length === 0) {
      capability = 'code';
      const refined = quotedText || `${currentContent.hero.subheadline}`;
      next.hero.subheadline = refined;
      changes.push(`Applied custom modification for: "${instruction.trim()}"`);
      filePatches.push({
        path: 'src/data/siteContent.json',
        action: 'modify',
        summary: 'Update site configuration based on admin instruction',
        codeSnippet: `// Instruction: ${instruction.trim()}\n"updatedAt": "${new Date().toISOString()}"`,
      });
    }
  }

  next.version = currentContent.version + 1;
  next.updatedAt = new Date().toISOString();

  return {
    id: `prop-${Date.now()}`,
    instruction,
    capability,
    summary: changes[0],
    changes,
    filePatches,
    previewRoute,
    proposedContent: next,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
}
