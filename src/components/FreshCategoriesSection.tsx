import { CheckCircle2, Sprout } from 'lucide-react';
import type { FreshCategory, LayoutConfig } from '../types/cms';

interface FreshCategoriesSectionProps {
  categories: FreshCategory[];
  columns?: LayoutConfig['categoriesColumns'];
}

export function FreshCategoriesSection({
  categories,
  columns = 4,
}: FreshCategoriesSectionProps) {
  const gridClass =
    columns === 2
      ? 'mt-12 grid gap-8 md:grid-cols-2'
      : 'mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4';

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#2f7556] uppercase">
            <Sprout className="h-4 w-4" />
            Fresh Food Categories
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#143628] sm:text-4xl">
            Whole foods rooted in seasonal abundance
          </h2>
          <p className="mt-3 text-base text-[#143628]/75">
            Explore farm-direct food groups, harvest calendars, and storage tips curated for peak
            flavor and nutrition.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-[#143628]/15 bg-[#edf4ef] px-4 py-1.5 text-xs font-semibold text-[#143628]">
          {categories.length} Core Harvest Pillars
        </span>
      </div>

      <div className={gridClass}>
        {categories.map((cat) => (
          <article
            key={cat.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#143628]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#143628]/10"
          >
            <div className="relative h-52 overflow-hidden bg-[#edf4ef]">
              <img
                src={cat.imageUrl}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 rounded-full bg-[#143628]/90 px-3 py-1 text-[11px] font-semibold text-[#faf8f4] backdrop-blur">
                {cat.itemCount}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#143628]">{cat.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#2f7556]">{cat.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#143628]/75">{cat.description}</p>

              <ul className="mt-4 space-y-1.5 border-t border-[#143628]/10 pt-4">
                {cat.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#143628]/85">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2f7556]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-4 text-[11px] font-medium text-[#c88a2e]">
                {cat.seasonNote}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
