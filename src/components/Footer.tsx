import { useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { FOOTER_COLUMNS, INFO_MODAL_DETAILS } from '../data/ritvamData';

interface FooterProps {
  onScrollTo: (id: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Footer({ onScrollTo, theme, onToggleTheme }: FooterProps) {
  const [tearScale, setTearScale] = useState(0);
  const [activeInfoKey, setActiveInfoKey] = useState<string | null>(null);

  const modalInfo = activeInfoKey ? INFO_MODAL_DETAILS[activeInfoKey] : null;

  return (
    <footer
      id="site-footer"
      aria-label="Site footer"
      className="border-t border-(--c-rule) bg-(--c-bg) text-(--c-muted) text-[13px] leading-[1.5] transition-colors duration-300"
    >
      {/* Signature Invitation Strip */}
      <div className="px-gutter">
        <div className="grid grid-cols-1 items-center gap-y-4 pt-6 pb-5 sm:grid-cols-12 sm:gap-x-6">
          <p className="text-[15px] tracking-[-0.015em] text-(--c-fg) sm:col-span-5">
            THQ.Digital — The enterprise AI control plane for regulated industries.
          </p>

          <span
            aria-hidden="true"
            className="relative hidden h-px bg-(--c-rule-strong) sm:col-span-4 sm:block"
          >
            <span className="absolute -top-[2px] -left-[2px] block size-[5px] bg-(--c-muted)" />
            <span className="absolute -top-[2px] -right-[2px] block size-[5px] bg-[#bccf3f]" />
          </span>

          <div className="sm:col-span-3 sm:flex sm:justify-end">
            <a
              href="#access"
              data-cursor="Start"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('access');
              }}
              className="group inline-flex min-h-[40px] items-center gap-2 text-[15px] font-medium text-(--c-fg) transition-colors hover:text-(--c-signal-ink)"
            >
              <span>Start Now</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.25}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Monumental Signature Wordmark with interactive SVG slit-tear */}
      <div className="overflow-hidden border-t border-(--c-rule) px-gutter py-[clamp(2rem,5vw,4.5rem)]">
        <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
          <filter id="footer-tear" x="-4%" y="0%" width="108%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0008 0.028" numOctaves="1" seed="2" />
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0.5 0.5 0.12 0.5 0.86 0.3 0.5 0.72 0.5 0.5" />
            </feComponentTransfer>
            <feColorMatrix values="1 0 0 0 0  0 0 0 0 0.5  0 0 1 0 0  0 0 0 0 1" result="n" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale={tearScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>

        <a
          href="#hero"
          aria-label="ritvam/ai — back to top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('hero');
          }}
          onPointerEnter={() => setTearScale(14)}
          onPointerLeave={() => setTearScale(0)}
          style={{ filter: tearScale > 0 ? 'url(#footer-tear)' : undefined }}
          className="block w-full select-none text-center text-[clamp(3.2rem,14vw,13.5rem)] leading-[0.88] font-medium tracking-[-0.06em] text-(--c-fg) transition-colors duration-300"
        >
          ritvam<span className="text-(--c-subtle)">/</span>ai
        </a>
      </div>

      {/* Structured Enterprise Directory & Attribution */}
      <div className="border-t border-(--c-rule) px-gutter py-12">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
          {/* Left Identity + NVIDIA Inception */}
          <div className="space-y-6 md:col-span-4">
            <div>
              <p className="text-base font-medium tracking-tight text-(--c-fg)">THQ.Digital</p>
              <p className="mt-1 text-sm text-(--c-muted)">
                A venture of <span className="text-(--c-fg)">Clarity2Cloud Technology Pvt. Ltd.</span>
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                Proud member of
              </p>
              <div className="mt-2.5 inline-flex items-center gap-3.5 border border-(--c-rule-strong) px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <svg
                    width="22"
                    height="16"
                    viewBox="0 0 24 18"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M1.5 9C4.8 4.2 9.5 2.5 14 4.2C17.8 5.6 20 9 20 9C20 9 17.4 13.8 12.2 14.3C7.2 14.8 4 11.4 4 9C4 6.6 6.8 5 9.8 5.5C12.3 5.9 14.1 8 14.1 8"
                      stroke="#76b900"
                      strokeWidth="2"
                      strokeLinecap="square"
                    />
                  </svg>
                  <span className="font-mono text-xs font-semibold tracking-wider text-(--c-fg) uppercase">
                    NVIDIA
                  </span>
                </div>
                <span aria-hidden="true" className="h-4 w-px bg-(--c-rule-strong)" />
                <span className="text-xs font-medium tracking-tight text-(--c-muted)">
                  Inception Program
                </span>
              </div>
            </div>
          </div>

          {/* 4 Footer Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
            <div>
              <h3 className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                About
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.about.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActiveInfoKey(item)}
                      className="text-left text-sm text-(--c-muted) transition-colors hover:text-(--c-fg)"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                AI Infrastructure
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.infrastructure.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActiveInfoKey(item)}
                      className="text-left text-sm text-(--c-muted) transition-colors hover:text-(--c-fg)"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.resources.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActiveInfoKey(item)}
                      className="text-left text-sm text-(--c-muted) transition-colors hover:text-(--c-fg)"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.legal.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActiveInfoKey(item)}
                      className="text-left text-sm text-(--c-muted) transition-colors hover:text-(--c-fg)"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Polarity & Copyright Bar */}
      <div className="border-t border-(--c-rule) px-gutter py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-(--c-subtle)">
            © 2026 THQ.Digital · Clarity2Cloud Technology Pvt. Ltd.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[36px] items-center gap-2 text-[11px] font-semibold tracking-label text-(--c-fg) uppercase hover:text-(--c-signal-ink)"
            >
              {theme === 'dark' ? (
                <Sun className="size-3.5 text-[#bccf3f]" strokeWidth={1.5} />
              ) : (
                <Moon className="size-3.5" strokeWidth={1.5} />
              )}
              <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} mode</span>
            </button>

            <button
              type="button"
              onClick={() => onScrollTo('hero')}
              className="group inline-flex min-h-[36px] items-center gap-2 text-[11px] font-semibold tracking-label text-(--c-fg) uppercase"
            >
              <span
                aria-hidden="true"
                className="size-[7px] bg-[#bccf3f] transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </div>

      {/* Resource / Legal Info Modal */}
      {modalInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0a0a0b]/70 sm:items-center"
          onClick={() => setActiveInfoKey(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl border border-(--c-rule-strong) bg-(--c-bg) p-7 text-(--c-fg)"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-label text-(--c-signal-ink) uppercase">
                  {modalInfo.category}
                </p>
                <h2 id="info-modal-title" className="mt-2 text-2xl font-medium tracking-tight">
                  {modalInfo.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveInfoKey(null)}
                className="min-h-[40px] px-2 text-xs font-semibold tracking-label text-(--c-subtle) uppercase hover:text-(--c-fg)"
              >
                Close
              </button>
            </div>

            <div className="mt-5 space-y-3 border-t border-(--c-rule) pt-5 text-sm leading-relaxed text-(--c-body)">
              {modalInfo.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveInfoKey(null);
                  onScrollTo('access');
                }}
                className="border border-(--c-fg) bg-(--c-fg) px-4 py-2 text-xs font-semibold tracking-label text-(--c-bg) uppercase transition-colors hover:border-[#bccf3f] hover:bg-[#bccf3f] hover:text-[#0a0a0b]"
              >
                Request Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
