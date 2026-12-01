import { Moon, Sun } from 'lucide-react';

interface HeaderProps {
  onScrollTo: (id: string) => void;
  onOpenMenu: () => void;
  menuOpen: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Control', target: 'control' },
  { label: 'Principles', target: 'principles' },
  { label: 'Shadow AI', target: 'shadow-ai' },
  { label: 'FAQ', target: 'faq' },
];

export function Header({
  onScrollTo,
  onOpenMenu,
  menuOpen,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-8 px-gutter py-5 text-xs tracking-label text-[#efeee8] mix-blend-difference">
      {/* Zone 1: Single-element Brand wordmark */}
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          onScrollTo('hero');
        }}
        className="pointer-events-auto shrink-0 whitespace-nowrap text-sm font-medium tracking-[-0.02em] text-[#efeee8] transition-opacity hover:opacity-80"
      >
        ritvam/ai
      </a>

      {/* Zone 2: 4 concise single-line text nav links */}
      <nav aria-label="Primary" className="pointer-events-auto hidden items-center gap-6 md:flex">
        {NAV_LINKS.map((item) => (
          <a
            key={item.target}
            href={`#${item.target}`}
            onClick={(e) => {
              e.preventDefault();
              onScrollTo(item.target);
            }}
            className="shrink-0 whitespace-nowrap uppercase opacity-80 transition-opacity duration-200 hover:opacity-100"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Zone 3: Theme icon toggle + primary action */}
      <div className="pointer-events-auto flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="inline-flex size-9 shrink-0 items-center justify-center border border-[#efeee8]/30 text-[#efeee8] transition-colors hover:border-[#bccf3f] hover:text-[#bccf3f]"
        >
          {theme === 'dark' ? (
            <Sun className="size-3.5" strokeWidth={1.5} />
          ) : (
            <Moon className="size-3.5" strokeWidth={1.5} />
          )}
        </button>

        <button
          type="button"
          onClick={() => onScrollTo('access')}
          className="hidden shrink-0 whitespace-nowrap border border-[#efeee8]/40 px-3.5 py-2 text-[11px] font-medium tracking-label text-[#efeee8] uppercase transition-colors hover:border-[#bccf3f] hover:bg-[#bccf3f] hover:text-[#0a0a0b] md:inline-flex"
        >
          Request Demo
        </button>

        <button
          type="button"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
          className="flex min-h-[40px] shrink-0 items-center gap-3 whitespace-nowrap font-medium uppercase md:hidden"
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true" className="relative block h-2 w-6">
            <span
              className={`absolute left-0 block h-px bg-current transition-all duration-300 ${
                menuOpen ? 'top-1 w-6 rotate-45' : 'top-0 w-6'
              }`}
            />
            <span
              className={`absolute left-0 block h-px bg-current transition-all duration-300 ${
                menuOpen ? 'top-1 w-6 -rotate-45' : 'top-2 w-4'
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  );
}
