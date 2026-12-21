import type { SiteContent } from '../types/cms';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: 'The Farms Fresh',
  tagline: 'From Farm to Fresh Living.',
  domain: 'TheFarmsFresh.com',
  updatedAt: '2026-12-21T15:00:00.000Z',
  version: 1,
  layout: {
    heroVariant: 'split',
    categoriesColumns: 4,
    sectionOrder: ['categories', 'agriculture', 'customBlocks', 'articles'],
  },
  hero: {
    eyebrow: 'From Farm to Fresh Living',
    headline: 'Fresh food. Sustainable farming. Better living.',
    subheadline:
      'Your trusted editorial portal for regenerative agriculture, seasonal harvest guides, and nutrient-rich fresh foods straight from living soils to your kitchen table.',
    primaryCtaLabel: 'Explore Fresh Categories',
    primaryCtaHref: '#categories',
    secondaryCtaLabel: 'Read Field Articles',
    secondaryCtaHref: '#articles',
    heroImageUrl:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=85',
    heroImageAlt: 'Sunlit sustainable green farmland with lush rows of fresh crops',
    highlightBadge: 'Winter–Spring Harvest Edition',
    stats: [
      { value: '120+', label: 'Regenerative Guides' },
      { value: '48', label: 'Seasonal Crop Profiles' },
      { value: '100%', label: 'Soil-First Standards' },
    ],
  },
  categories: [
    {
      id: 'organic-produce',
      name: 'Organic Produce',
      tagline: 'Crisp greens, root vegetables & orchard fruits',
      description:
        'Peak-ripeness vegetables and heritage fruits grown in compost-enriched living soils without synthetic pesticides.',
      seasonNote: 'In peak harvest: Kale, Heirloom Carrots, Citrus & Winter Squash',
      imageUrl:
        'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
      itemCount: '32 Guides',
      highlights: ['Living-soil leafy greens', 'Heirloom root crops', 'Orchard-ripened fruit'],
    },
    {
      id: 'pasture-dairy',
      name: 'Pasture-Raised & Dairy',
      tagline: 'Grass-fed milk, artisanal cheese & farm eggs',
      description:
        'Nutrient-dense dairy and pasture-raised eggs from rotational grazing farms that restore native grasslands.',
      seasonNote: 'Rich in omega-3s, beta-carotene & natural fat-soluble vitamins',
      imageUrl:
        'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=80',
      itemCount: '18 Guides',
      highlights: ['Rotational grazing', 'Raw & cultured dairy', 'Deep-amber pasture eggs'],
    },
    {
      id: 'heirloom-grains',
      name: 'Heirloom Grains & Legumes',
      tagline: 'Ancient wheat, stone-milled oats & heritage beans',
      description:
        'Biodiverse grains and nitrogen-fixing legumes that nourish soil microbiomes while delivering full-flavored nutrition.',
      seasonNote: 'Featured: Einkorn, Emmer, French Green Lentils & Black Chickpeas',
      imageUrl:
        'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80',
      itemCount: '24 Guides',
      highlights: ['Stone-milled flours', 'Nitrogen-fixing pulses', 'Single-origin harvests'],
    },
    {
      id: 'artisanal-pantry',
      name: 'Cold-Pressed & Artisanal',
      tagline: 'Raw honey, cold-pressed oils & botanical herbs',
      description:
        'Small-batch pantry staples harvested with care—from pollinator-friendly raw honey to estate cold-pressed olive oil.',
      seasonNote: 'Single-estate pressed within 6 hours of harvest',
      imageUrl:
        'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80',
      itemCount: '21 Guides',
      highlights: ['Pollinator-safe raw honey', 'First-press olive oils', 'Culinary & medicinal herbs'],
    },
  ],
  agricultureTopics: [
    {
      id: 'soil-health',
      pillar: 'Regenerative Core',
      title: 'Living Soil & Carbon-Rich Composting',
      summary:
        'Healthy soil is a living ecosystem. No-till beds, cover cropping, and fungal-rich compost increase water retention and unlock trace minerals for denser, better-tasting produce.',
      metric: '+38%',
      metricLabel: 'Higher soil organic matter over 4 seasons',
      readTime: '6 min guide',
      keyPractices: [
        'Multi-species cover crops (clover, rye, daikon)',
        'Zero-till bed preparation to protect mycorrhizal networks',
        'On-farm thermophilic composting and biochar integration',
      ],
    },
    {
      id: 'smart-irrigation',
      pillar: 'Water Stewardship',
      title: 'Precision Drip Irrigation & Rainwater Capture',
      summary:
        'Modern sustainable farms combine deep mulching, swales, and soil-moisture sensors to cut water usage nearly in half while keeping crops resilient through dry spells.',
      metric: '45%',
      metricLabel: 'Reduction in freshwater irrigation demand',
      readTime: '5 min guide',
      keyPractices: [
        'Sub-surface drip lines paired with straw & woodchip mulch',
        'Contour swales and farm-pond rainwater harvesting',
        'Root-zone moisture telemetry for dawn watering cycles',
      ],
    },
    {
      id: 'pollinator-biodiversity',
      pillar: 'Farm Ecology',
      title: 'Pollinator Hedgerows & Natural Pest Balance',
      summary:
        'Replacing chemical sprays with native flowering borders invites bees, lacewings, and ladybugs—boosting fruit set and maintaining natural ecological balance.',
      metric: '3.2×',
      metricLabel: 'Increase in beneficial insect biodiversity',
      readTime: '7 min guide',
      keyPractices: [
        'Year-round native nectar corridors along field margins',
        'Companion planting with marigolds, borage, and dill',
        'Habitat nesting boxes for solitary bees and owls',
      ],
    },
    {
      id: 'harvest-to-table',
      pillar: 'Freshness Science',
      title: 'Cold-Chain Harvest & Peak Nutrient Timing',
      summary:
        'Vegetables begin losing vitamin C and natural sugars within hours of picking. Dawn harvesting and rapid hydro-cooling preserve peak flavor and nutrition.',
      metric: '< 24h',
      metricLabel: 'Target window from field harvest to kitchen',
      readTime: '4 min guide',
      keyPractices: [
        'Early-morning harvest when plant turgor and sugars peak',
        'Shade-house field packing and gentle hydro-cooling',
        'Seasonal eating calendars aligned to regional microclimates',
      ],
    },
  ],
  articles: [
    {
      id: 'art-1',
      slug: 'why-living-soil-makes-food-taste-better',
      title: 'Why Living Soil Produces Sweeter, More Nutrient-Dense Vegetables',
      excerpt:
        'A closer look at how mycorrhizal fungi, compost teas, and minimal tillage translate directly into higher Brix levels and deeper flavor on your plate.',
      category: 'Regenerative Farming',
      author: 'Dr. Clara Mensah',
      authorRole: 'Soil Ecologist & Lead Editor',
      publishedAt: 'December 18, 2026',
      readTime: '6 min read',
      featured: true,
      imageUrl:
        'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85',
      body: [
        'Walk into a market and bite into a carrot pulled from compost-fed, biologically active soil and you notice the difference immediately: crisp snap, aromatic sweetness, and none of the hollow wateriness common in rushed industrial produce.',
        'Beneath the surface, billions of bacteria and miles of microscopic mycorrhizal fungal threads trade water and trace minerals—like zinc, magnesium, and boron—with plant roots in exchange for photosynthetic sugars. When fields are heavily tilled or drenched in synthetic inputs, that subterranean marketplace collapses.',
        'Regenerative growers reverse this trend by keeping living roots in the ground year-round, layering organic mulch, and rotating diverse crop families. Across field trials, farms transitioning to soil-first practices consistently record higher refractometer (Brix) readings and elevated polyphenol concentrations.',
        'For home cooks and shoppers, supporting soil-first farms is one of the simplest ways to upgrade everyday meals—delivering vibrant flavor while sequestering atmospheric carbon beneath our feet.',
      ],
    },
    {
      id: 'art-2',
      slug: 'seasonal-eating-winter-greens-guide',
      title: 'The Winter Greens Handbook: Frost-Sweetened Kale, Chard & Spinach',
      excerpt:
        'Why cold nights trigger plants to convert starches into natural sugars—and how to store and prepare peak-season greens for maximum crunch.',
      category: 'Fresh Food Guide',
      author: 'Mateo Alvarez',
      authorRole: 'Culinary Agronomist',
      publishedAt: 'December 14, 2026',
      readTime: '5 min read',
      featured: false,
      imageUrl:
        'https://images.unsplash.com/photo-1540420773420-3366772f4979?auto=format&fit=crop&w=900&q=80',
      body: [
        'Many people assume peak produce ends with summer tomatoes, yet some of the sweetest greens of the entire year arrive after the first light frost.',
        'As temperatures dip near freezing, hardy brassicas like Lacinato kale, savoy spinach, and purple sprouting broccoli protect their cells by converting stored starches into soluble sugars. The result is tender leaves with remarkably mild, sweet flavor.',
        'To keep winter greens crisp for up to ten days at home, wash them in cold water, spin thoroughly dry, and wrap loosely in a breathable linen towel inside your crisper drawer.',
      ],
    },
    {
      id: 'art-3',
      slug: 'heirloom-grains-making-a-comeback',
      title: 'Ancient Roots: Why Farmers Are Returning to Heirloom Grains',
      excerpt:
        'Deep-rooted einkorn, emmer, and heritage rye thrive with less water, outcompete weeds naturally, and bring nutty complexity back to daily bread.',
      category: 'Sustainable Crops',
      author: 'Hannah Osei',
      authorRole: 'Grain & Seed Researcher',
      publishedAt: 'December 9, 2026',
      readTime: '7 min read',
      featured: false,
      imageUrl:
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
      body: [
        'For a century, commercial grain breeding prioritized uniform height and high synthetic-fertilizer response. In the process, hundreds of regionally adapted heritage grains nearly disappeared.',
        'Today, independent farmers and stone millers are reviving einkorn, emmer, spelt, and Khorasan wheat. Their taller stalks shade out weeds naturally and their deep root systems mine subsoil moisture during dry summers.',
        'Freshly stone-milled whole grains retain their aromatic germ oils and micronutrients—transforming simple sourdough loaves, porridges, and pastas into deeply nourishing centerpieces.',
      ],
    },
    {
      id: 'art-4',
      slug: 'pollinator-strips-small-farm-yields',
      title: 'How Native Pollinator Strips Boost Small-Farm Harvests Naturally',
      excerpt:
        'Dedicating just 5% of field margins to native wildflowers can increase orchard and squash yields while cutting pest pressure.',
      category: 'Farm Ecology',
      author: 'Samuel Lindholm',
      authorRole: 'Agroecology Correspondent',
      publishedAt: 'December 2, 2026',
      readTime: '4 min read',
      featured: false,
      imageUrl:
        'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=900&q=80',
      body: [
        'A thriving farm hums with life. When growers replace bare fence lines with strips of native yarrow, clover, phacelia, and goldenrod, they create year-round refuge for native bees and predatory insects.',
        'Even a narrow border can pay for itself within a single season through improved pollination of cucumbers, berries, apples, and pumpkins—proving that ecological stewardship and strong yields go hand in hand.',
      ],
    },
  ],
  customBlocks: [],
  customPages: [],
  newsletterHeading: 'Receive the Weekly Harvest Dispatch',
  newsletterSubheading:
    'Seasonal crop calendars, regenerative field notes, and farm-fresh recipes delivered every Sunday morning.',
};
