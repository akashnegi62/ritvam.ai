import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { LandingPage } from './pages/LandingPage';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('ritvam-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [accessMode, setAccessMode] = useState<'waitlist' | 'demo'>('waitlist');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('ritvam-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setMenuOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-(--c-bg) text-(--c-fg) transition-colors duration-300">
      {/* Subtle film grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.09] dark:opacity-[0.11] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n' x='0' y='0' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='2' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`,
        }}
      />

      <CustomCursor />

      <Header
        onScrollTo={scrollToSection}
        onOpenMenu={() => setMenuOpen((prev) => !prev)}
        menuOpen={menuOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onScrollTo={scrollToSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        <LandingPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onScrollTo={scrollToSection}
          accessMode={accessMode}
          onChangeAccessMode={setAccessMode}
        />
      </main>

      <Footer
        onScrollTo={scrollToSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
