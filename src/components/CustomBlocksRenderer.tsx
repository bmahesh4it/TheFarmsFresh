import { HelpCircle, Sparkles, Sprout } from 'lucide-react';
import type { CustomBlock } from '../types/cms';

interface CustomBlocksRendererProps {
  blocks: CustomBlock[];
}

export function CustomBlocksRenderer({ blocks }: CustomBlocksRendererProps) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="space-y-12 py-8">
      {blocks.map((block) => {
        if (block.type === 'banner') {
          return (
            <section
              key={block.id}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#143628] px-8 py-12 text-white shadow-lg sm:px-14">
                <div className="max-w-3xl">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#dfa244] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    {block.eyebrow}
                  </span>
                  <h2 className="font-editorial mt-3 text-3xl font-semibold sm:text-4xl">
                    {block.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#d8e5dc]">
                    {block.subtitle}
                  </p>
                </div>
              </div>
            </section>
          );
        }

        if (block.type === 'faq') {
          return (
            <section
              key={block.id}
              className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8"
            >
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#2f7556] uppercase">
                  <HelpCircle className="h-4 w-4" />
                  {block.eyebrow}
                </span>
                <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#143628]">
                  {block.title}
                </h2>
                <p className="mt-2 text-sm text-[#143628]/70">{block.subtitle}</p>
              </div>

              <div className="mt-8 space-y-4">
                {block.items.map((item) => (
                  <div
                    key={item.heading}
                    className="rounded-2xl border border-[#143628]/10 bg-white p-6 shadow-sm"
                  >
                    <h3 className="font-editorial text-lg font-semibold text-[#143628]">
                      {item.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#143628]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        return (
          <section
            key={block.id}
            className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#2f7556] uppercase">
                <Sprout className="h-4 w-4" />
                {block.eyebrow}
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#143628]">
                {block.title}
              </h2>
              <p className="mt-2 text-sm text-[#143628]/75">{block.subtitle}</p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {block.items.map((item) => (
                <div
                  key={item.heading}
                  className="rounded-2xl border border-[#143628]/10 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-editorial text-lg font-semibold text-[#143628]">
                    {item.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#143628]/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
