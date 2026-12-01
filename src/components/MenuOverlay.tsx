import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onScrollTo: (id: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const MENU_ITEMS = [
  { key: '01', label: 'Control at the Centre', target: 'control' },
  { key: '02', label: 'Design Principles', target: 'principles' },
  { key: '03', label: 'Shadow AI', target: 'shadow-ai' },
  { key: '04', label: 'Join Waiting List', target: 'access' },
  { key: '05', label: 'FAQs', target: 'faq' },
];

export function MenuOverlay({
  open,
  onClose,
  onScrollTo,
  theme,
  onToggleTheme,
}: MenuOverlayProps) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < MENU_ITEMS.length) {
        onScrollTo(MENU_ITEMS[idx].target);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, onScrollTo]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      className="fixed inset-0 z-40 flex flex-col justify-between bg-(--c-bg) px-gutter pt-24 pb-8 text-(--c-fg)"
    >
      <div className="my-auto w-full">
        <nav aria-label="Full menu">
          <ol>
            {MENU_ITEMS.map((item) => (
              <li key={item.key} className="relative border-t border-(--c-rule) last:border-b">
                <a
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo(item.target);
                    onClose();
                  }}
                  className="group block py-3 text-(--c-fg) transition-colors hover:text-(--c-muted) md:py-4"
                >
                  <span className="flex items-baseline gap-4 md:gap-8">
                    <span className="relative w-8 text-[11px] tracking-label text-(--c-subtle) tabular-nums md:w-12">
                      {item.key}
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-[2.1em] size-[7px] -translate-y-1/2 scale-0 bg-[#bccf3f] transition-transform duration-300 group-hover:scale-100"
                      />
                    </span>
                    <span className="text-[clamp(1.75rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.04em]">
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <a
            href="#access"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('access');
              onClose();
            }}
            className="group inline-flex flex-wrap items-baseline gap-4"
          >
            <span className="text-[11px] tracking-label text-(--c-subtle) uppercase">
              Governance Beta
            </span>
            <span className="inline-flex items-center gap-1.5 text-lg font-medium tracking-tight text-(--c-fg)">
              Request Demo
              <ArrowRight
                className="size-3.5 text-(--c-muted) transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#bccf3f]"
                strokeWidth={1.5}
              />
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex min-h-[40px] items-center gap-2.5 text-[11px] tracking-label text-(--c-muted) uppercase hover:text-(--c-fg)"
            >
              <span
                aria-hidden="true"
                className={`inline-block size-[7px] ${
                  theme === 'dark' ? 'bg-[#bccf3f]' : 'border border-current bg-(--c-fg)'
                }`}
              />
              <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
