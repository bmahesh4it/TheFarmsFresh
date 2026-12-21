import { useState } from 'react';
import { BookOpen, Droplets, Flower2, Leaf, Timer } from 'lucide-react';
import type { AgricultureTopic } from '../types/cms';

interface AgricultureHubSectionProps {
  topics: AgricultureTopic[];
}

const PILLAR_ICONS = [Leaf, Droplets, Flower2, Timer];

export function AgricultureHubSection({ topics }: AgricultureHubSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(topics[0]?.id ?? '');
  const activeTopic = topics.find((t) => t.id === selectedId) ?? topics[0];

  if (!activeTopic) return null;

  return (
    <section
      id="agriculture"
      className="border-y border-[#143628]/10 bg-[#edf4ef]/70 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#2f7556] uppercase">
            <BookOpen className="h-4 w-4" />
            Agriculture Information Hub
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#143628] sm:text-4xl">
            Sustainable farming knowledge, built for growers and conscious eaters
          </h2>
          <p className="mt-3 text-base text-[#143628]/75">
            Select a farming pillar to inspect field-tested regenerative practices and ecological
            impact metrics.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Pillar Selector Cards */}
          <div className="space-y-3 lg:col-span-5">
            {topics.map((topic, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              const isSelected = topic.id === activeTopic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#143628] bg-[#143628] text-white shadow-lg'
                      : 'border-[#143628]/10 bg-white text-[#143628] hover:border-[#2f7556]/40 hover:bg-[#faf8f4]'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? 'bg-[#2f7556]/50 text-[#dfa244]'
                        : 'bg-[#edf4ef] text-[#143628]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`text-[11px] font-semibold tracking-wider uppercase ${
                        isSelected ? 'text-[#dfa244]' : 'text-[#2f7556]'
                      }`}
                    >
                      {topic.pillar}
                    </span>
                    <h3 className="font-editorial mt-0.5 text-lg font-semibold leading-snug">
                      {topic.title}
                    </h3>
                    <span
                      className={`mt-1 block text-xs ${
                        isSelected ? 'text-[#d8e5dc]' : 'text-[#143628]/60'
                      }`}
                    >
                      {topic.readTime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Topic Deep-Dive Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#143628]/15 bg-white p-8 shadow-sm lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#143628]/10 pb-6">
                <div>
                  <span className="inline-block rounded-full bg-[#edf4ef] px-3 py-1 text-xs font-semibold text-[#2f7556]">
                    {activeTopic.pillar}
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#143628] sm:text-3xl">
                    {activeTopic.title}
                  </h3>
                </div>

                <div className="rounded-2xl bg-[#143628] px-5 py-3 text-right text-white">
                  <div className="font-editorial text-2xl font-bold text-[#dfa244]">
                    {activeTopic.metric}
                  </div>
                  <div className="max-w-[170px] text-[11px] leading-tight text-[#d8e5dc]">
                    {activeTopic.metricLabel}
                  </div>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#143628]/80">
                {activeTopic.summary}
              </p>

              <div className="mt-8">
                <h4 className="text-xs font-bold tracking-widest text-[#2f7556] uppercase">
                  Key Field Practices
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeTopic.keyPractices.map((practice, idx) => (
                    <li
                      key={practice}
                      className="flex items-start gap-3 rounded-xl bg-[#faf8f4] px-4 py-3 text-sm text-[#143628]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#143628] text-xs font-semibold text-[#dfa244]">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#143628]/10 pt-5 text-xs text-[#143628]/65">
              <span>Verified against FarmsFresh Regenerative Standards</span>
              <span className="font-semibold text-[#2f7556]">{activeTopic.readTime}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
