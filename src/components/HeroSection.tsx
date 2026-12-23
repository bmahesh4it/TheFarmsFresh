import { ArrowRight, Leaf, ShieldCheck, Sun } from 'lucide-react';
import type { HeroSection as HeroData, LayoutConfig } from '../types/cms';

interface HeroSectionProps {
  hero: HeroData;
  variant?: LayoutConfig['heroVariant'];
}

export function HeroSection({ hero, variant = 'split' }: HeroSectionProps) {
  const isCentered = variant === 'centered';

  return (
    <section className="relative overflow-hidden bg-[#143628] text-[#faf8f4]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#2f7556]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#c88a2e]/15 blur-3xl"
      />

      <div
        className={`relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 ${
          isCentered
            ? 'flex flex-col items-center text-center'
            : 'grid items-center gap-12 lg:grid-cols-12'
        }`}
      >
        <div className={isCentered ? 'max-w-3xl' : 'lg:col-span-6'}>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfa244]/40 bg-[#0d2118]/60 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#dfa244] uppercase">
            <Leaf className="h-3.5 w-3.5" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="font-editorial mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>

          <p
            className={`mt-6 text-base leading-relaxed text-[#d8e5dc] sm:text-lg ${
              isCentered ? 'mx-auto max-w-2xl' : 'max-w-xl'
            }`}
          >
            {hero.subheadline}
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-4 ${
              isCentered ? 'justify-center' : ''
            }`}
          >
            <a
              href={hero.primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#dfa244] px-6 py-3.5 text-sm font-semibold text-[#0d2118] shadow-lg shadow-black/20 transition-all hover:bg-[#e8b35d]"
            >
              {hero.primaryCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={hero.secondaryCtaHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10"
            >
              {hero.secondaryCtaLabel}
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium text-[#d8e5dc]/80">{stat.label}</dt>
                <dd className="font-editorial mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={isCentered ? 'mt-12 w-full max-w-4xl' : 'relative lg:col-span-6'}>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0d2118] shadow-2xl">
            <img
              src={hero.heroImageUrl}
              alt={hero.heroImageAlt}
              className={`w-full object-cover ${
                isCentered ? 'h-[320px] sm:h-[400px]' : 'h-[380px] sm:h-[480px]'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d2118]/80 via-transparent to-transparent" />

            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#faf8f4]/95 px-3.5 py-1.5 text-xs font-semibold text-[#143628] shadow-md backdrop-blur">
              <Sun className="h-3.5 w-3.5 text-[#c88a2e]" />
              {hero.highlightBadge}
            </div>

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#0d2118]/85 p-4 text-left backdrop-blur-md sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2f7556]/40 text-[#dfa244]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#dfa244] uppercase">
                    Soil-First Editorial Standard
                  </p>
                  <p className="mt-1 text-sm leading-snug text-[#d8e5dc]">
                    Every guide and food profile on TheFarmsFresh.com is grounded in regenerative
                    agronomy, seasonal ecology, and whole-food nutrition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
