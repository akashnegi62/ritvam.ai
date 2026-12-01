import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SIDE_EFFECTS } from '../data/siteData';

interface EntryDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function EntryDetailPage({ slug, onNavigate }: EntryDetailPageProps) {
  const idx = SIDE_EFFECTS.findIndex((e) => e.slug === slug);
  const entry = SIDE_EFFECTS[idx] || SIDE_EFFECTS[0];
  const next = SIDE_EFFECTS[(idx + 1) % SIDE_EFFECTS.length];
  const nextHref =
    next.type === 'experiment' ? `/experiments/${next.slug}` : `/notes/${next.slug}`;

  return (
    <article className="surface-paper min-h-screen px-gutter pt-[clamp(6.5rem,14vh,9rem)] pb-[clamp(5rem,14vh,9rem)]">
      <a
        href="#/side-effects"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/side-effects');
        }}
        className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-semibold tracking-label text-[#48484b] uppercase transition-colors hover:text-[#141415]"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.5} />
        <span>Side Effects</span>
      </a>

      <header className="mt-8 grid grid-cols-1 gap-y-6 border-b border-[rgba(20,20,21,0.12)] pb-12 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-9">
          <p className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-label text-[#646360] uppercase tabular-nums">
            <span>{entry.id}</span>
            <span aria-hidden="true">/</span>
            <span>{entry.type === 'experiment' ? 'Experiment' : 'Note'}</span>
            {entry.status && (
              <>
                <span aria-hidden="true">·</span>
                <span>{entry.status}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{entry.date}</span>
            <span aria-hidden="true">·</span>
            <span>{entry.readTime}</span>
          </p>

          <h1 className="mt-4 text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.045em] text-[#141415] text-balance">
            {entry.title}
          </h1>

          {entry.prompt && (
            <p className="mt-6 max-w-[48ch] text-xl leading-snug tracking-[-0.02em] text-[#2c2c2e]">
              {entry.prompt}
            </p>
          )}
        </div>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="space-y-6 md:col-span-7">
          {entry.body.map((p, i) => (
            <p key={i} className="text-[1.0625rem] leading-[1.75] text-[#2c2c2e]">
              {p}
            </p>
          ))}
        </div>

        {entry.metrics && (
          <aside className="md:col-span-4 md:col-start-9">
            <dl className="divide-y divide-[rgba(20,20,21,0.12)] border-t border-b border-[rgba(20,20,21,0.12)]">
              {entry.metrics.map((m) => (
                <div key={m.label} className="py-3.5">
                  <dt className="text-[11px] font-semibold tracking-label text-[#646360] uppercase">
                    {m.label}
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-[#141415] tabular-nums">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </div>

      <div className="mt-20 border-t border-[rgba(20,20,21,0.12)] pt-8">
        <p className="text-[11px] font-semibold tracking-label text-[#646360] uppercase">
          Next entry
        </p>
        <a
          href={`#${nextHref}`}
          data-cursor="Read"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(nextHref);
          }}
          className="group mt-3 flex items-baseline justify-between gap-4"
        >
          <span className="text-[clamp(1.6rem,4vw,3rem)] font-medium tracking-[-0.04em] text-[#141415] transition-colors group-hover:text-[#56610f]">
            <span className="mr-4 font-mono text-base text-[#646360]">{next.id}</span>
            {next.title}
          </span>
          <ArrowRight
            className="size-5 shrink-0 text-[#48484b] transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </article>
  );
}
