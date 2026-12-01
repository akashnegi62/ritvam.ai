import { useState } from 'react';
import { SIDE_EFFECTS } from '../data/siteData';

interface SideEffectsPageProps {
  onNavigate: (path: string) => void;
}

export function SideEffectsPage({ onNavigate }: SideEffectsPageProps) {
  const [filter, setFilter] = useState<'all' | 'experiment' | 'note'>('all');

  const items = SIDE_EFFECTS.filter((entry) =>
    filter === 'all' ? true : entry.type === filter
  );

  return (
    <div className="surface-paper min-h-screen px-gutter pt-[clamp(7rem,16vh,10rem)] pb-[clamp(5rem,14vh,9rem)]">
      <div className="grid grid-cols-1 gap-y-8 border-b border-[rgba(20,20,21,0.12)] pb-12 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-8">
          <p className="text-[11px] font-semibold tracking-label text-[#646360] uppercase">
            Archive · {SIDE_EFFECTS.length} entries
          </p>
          <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.92] font-medium tracking-[-0.05em] text-[#141415]">
            Side Effects
          </h1>
        </div>
        <p className="text-base leading-relaxed text-[#2c2c2e] md:col-span-4">
          A place for things that happened along the way: experiments, notes and unexpected
          findings. Nothing here has to justify itself.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: 'All entries' },
            { id: 'experiment', label: 'Experiments' },
            { id: 'note', label: 'Notes' },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] border px-4 py-2 text-xs font-semibold tracking-label uppercase transition-colors ${
                active
                  ? 'border-[#141415] bg-[#141415] text-[#ebe9e3]'
                  : 'border-[rgba(20,20,21,0.2)] text-[#48484b] hover:border-[#141415] hover:text-[#141415]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <ol className="mt-8 border-b border-[rgba(20,20,21,0.12)]">
        {items.map((entry) => {
          const href =
            entry.type === 'experiment'
              ? `/experiments/${entry.slug}`
              : `/notes/${entry.slug}`;

          return (
            <li key={entry.id} className="border-t border-[rgba(20,20,21,0.12)]">
              <a
                href={`#${href}`}
                data-cursor="Read"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="group grid grid-cols-1 items-baseline gap-y-2 py-6 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]"
              >
                <span className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.04em] text-[#48484b] tabular-nums md:col-span-2">
                  <span>{entry.id}</span>
                  {entry.status === 'In progress' && (
                    <span
                      aria-label="In progress"
                      className="inline-block size-2 border border-current"
                      style={{ background: 'linear-gradient(90deg, currentColor 50%, transparent 50%)' }}
                    />
                  )}
                </span>

                <div className="md:col-span-7">
                  <h2 className="text-[1.15rem] leading-snug font-medium tracking-[-0.02em] text-[#141415] md:text-[1.35rem]">
                    <span className="se-feature-link">{entry.title}</span>
                  </h2>
                  <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-[#48484b]">
                    {entry.summary}
                  </p>
                </div>

                <span className="text-[13px] text-[#646360] md:col-span-3 md:text-right">
                  {entry.date} · {entry.readTime}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
