import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface MethodPageProps {
  onNavigate: (path: string) => void;
}

const DISTANCES = [
  { label: 'Details', text: 'what shows up first' },
  { label: 'Patterns', text: 'what keeps repeating' },
  { label: 'Dependencies', text: 'what it quietly relies on' },
  { label: 'Context', text: 'what makes it a problem at all' },
];

const VERBS = ['Observe', 'Question', 'Build', 'Test', 'Rethink'] as const;

export function MethodPage({ onNavigate }: MethodPageProps) {
  const [activeDistance, setActiveDistance] = useState(0);
  const [activeVerb, setActiveVerb] = useState<(typeof VERBS)[number]>('Question');

  return (
    <div className="bg-[#121213] px-gutter pt-[clamp(7rem,16vh,10rem)] pb-[clamp(5rem,14vh,9rem)] text-[#efeee8]">
      <div className="grid grid-cols-1 gap-y-8 border-b border-[#252527] pb-14 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-8">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            Method · The way I work
          </p>
          <h1 className="mt-4 text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.05em]">
            Built with uncommon focus
            <span
              aria-hidden="true"
              className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
            />
          </h1>
        </div>
        <p className="text-base leading-relaxed text-[#cfcdc5] md:col-span-4">
          Depth turns into decisions. I stay with a problem until I can see what it depends on.
          Then I decide what to build — and, just as often, what to leave out.
        </p>
      </div>

      {/* 02 Scale */}
      <section className="mt-16 grid grid-cols-1 gap-y-10 border-b border-[#252527] pb-16 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-[#bccf3f]">02 · Scale</p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-tight font-medium tracking-[-0.035em]">
            Look closer. Then look wider.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cfcdc5]">
            The visible part of a problem is rarely where it starts. Widening the view changes what
            matters: the detail that looked like the problem often turns out to be a symptom.
          </p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            The same problem, at four distances
          </p>
          <div className="mt-4 divide-y divide-[#252527] border-t border-b border-[#252527]">
            {DISTANCES.map((d, i) => {
              const selected = activeDistance === i;
              return (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => setActiveDistance(i)}
                  className={`flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors ${
                    selected ? 'text-[#efeee8]' : 'text-[#838387] hover:text-[#cfcdc5]'
                  }`}
                >
                  <span className="flex items-center gap-3 text-lg font-medium">
                    <span
                      aria-hidden="true"
                      className={`size-[7px] ${selected ? 'bg-[#bccf3f]' : 'bg-[#38383b]'}`}
                    />
                    {d.label}
                  </span>
                  <span className="font-mono text-xs">{d.text}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-[#a9a8a3]">
            Going deeper isn&apos;t the goal. Understanding enough to make a better decision is.
          </p>
        </div>
      </section>

      {/* 03 Premise */}
      <section className="mt-16 grid grid-cols-1 gap-y-10 border-b border-[#252527] pb-16 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-[#bccf3f]">03 · Premise</p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-tight font-medium tracking-[-0.035em]">
            Question the assumptions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cfcdc5]">
            I don&apos;t question things to disagree. I question them because the brief is often the
            first draft of the problem, and a better decision sometimes needs a different question.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-6 md:col-start-7">
          <div className="border border-[#252527] bg-[#161618] p-6">
            <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
              Assumed
            </p>
            <p className="mt-3 text-lg font-medium text-[#a9a8a3]">
              We already know what needs to be done. But do we?
            </p>
          </div>
          <div className="border border-[#38383b] bg-[#1a1a1c] p-6">
            <p className="text-[11px] font-semibold tracking-label text-[#bccf3f] uppercase">
              Reframed
            </p>
            <p className="mt-3 text-lg font-medium text-[#efeee8]">
              Let&apos;s find out what we&apos;re actually solving.
            </p>
          </div>
        </div>
      </section>

      {/* 04 Making + AI.002 Case */}
      <section className="mt-16 grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-[#bccf3f]">04 · Making</p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-tight font-medium tracking-[-0.035em]">
            Sometimes building is how I figure things out.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cfcdc5]">
            A prototype, a benchmark or a rough first version can show what no amount of analysis
            would have. What matters is knowing when to keep looking, when to test — and when to
            change direction.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {VERBS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setActiveVerb(v)}
                className={`min-h-[36px] border px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeVerb === v
                    ? 'border-[#bccf3f] bg-[#bccf3f] text-[#0a0a0b]'
                    : 'border-[#38383b] text-[#cfcdc5] hover:border-[#efeee8]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[#252527] bg-[#161618] p-6 md:col-span-6 md:col-start-7 md:p-8">
          <p className="font-mono text-xs text-[#bccf3f]">AI.002 · One decision, from the lab</p>
          <p className="mt-3 text-base leading-relaxed text-[#efeee8]">
            Pixel, the voice on my desk, had to understand Spanish commands running locally on a
            Radeon RX 590.
          </p>

          <dl className="mt-6 space-y-5 border-t border-[#252527] pt-5 text-sm">
            <div>
              <dt className="font-mono text-xs text-[#838387] uppercase">Assumed</dt>
              <dd className="mt-1 text-[#cfcdc5]">
                The obvious fix for the misheard commands was a larger Whisper model.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#838387] uppercase">What changed</dt>
              <dd className="mt-1 text-[#cfcdc5]">
                Medium was nearly three times slower — 2,172 ms against 810 — and got the same 7
                of 10. Both missed the same words: Meteolab, web caída, Docker. The errors were
                about vocabulary, not size.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#bccf3f] uppercase">Decision</dt>
              <dd className="mt-1 text-[#efeee8]">
                Keep the small model and give it the lab&apos;s own vocabulary: 9 of 10, at 638 ms.
              </dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-[#252527] pt-4">
            <a
              href="#/experiments/can-domain-context-improve-local-speech-recognition"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/experiments/can-domain-context-improve-local-speech-recognition');
              }}
              className="group inline-flex items-center gap-2 text-xs font-semibold tracking-label text-[#efeee8] uppercase"
            >
              <span className="editorial-underline">Read AI.002 benchmark</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#bccf3f]"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
