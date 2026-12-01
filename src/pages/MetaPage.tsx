import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SYNFIELD_PRESS, SYNFIELD_RECOGNITION } from '../data/siteData';

interface MetaPageProps {
  route: string;
  onNavigate: (path: string) => void;
}

export function MetaPage({ route, onNavigate }: MetaPageProps) {
  const isRecognition = route === '/recognition';
  const isColophon = route === '/colophon';

  const titles: Record<string, { kicker: string; title: string; lead: string }> = {
    '/recognition': {
      kicker: 'Awards & Press',
      title: 'Recognition',
      lead: 'Selected acknowledgements for Synfield and interactive web experiments.',
    },
    '/colophon': {
      kicker: 'Colophon',
      title: "How it's made",
      lead: 'Typography, color polarity, interactive shaders, and browser-synthesized sound.',
    },
    '/legal-notice': {
      kicker: 'Legal',
      title: 'Legal notice',
      lead: 'Editorial responsibility and domain ownership details for Sandra Bamboo.',
    },
    '/privacy-policy': {
      kicker: 'Privacy',
      title: 'Privacy policy',
      lead: 'Minimal data collection: messages are used solely to reply to your inquiry.',
    },
    '/cookie-policy': {
      kicker: 'Cookies',
      title: 'Cookie policy',
      lead: 'No advertising cookies, no cross-site tracking, and explicit user preference control.',
    },
  };

  const info = titles[route] || titles['/colophon'];

  return (
    <div className="bg-[#121213] px-gutter pt-[clamp(6.5rem,14vh,9rem)] pb-[clamp(5rem,14vh,9rem)] text-[#efeee8]">
      <a
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-semibold tracking-label text-[#a9a8a3] uppercase hover:text-[#efeee8]"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.5} />
        <span>Home</span>
      </a>

      <div className="mt-8 border-b border-[#252527] pb-12">
        <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
          {info.kicker}
        </p>
        <h1 className="mt-4 text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.95] font-medium tracking-[-0.048em]">
          {info.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#cfcdc5]">{info.lead}</p>
      </div>

      {isRecognition ? (
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
              Awards &amp; Shortlists
            </h2>
            <ul className="mt-5 divide-y divide-[#252527] border-t border-b border-[#252527]">
              {SYNFIELD_RECOGNITION.map((rec) => (
                <li key={rec.label} className="flex items-center justify-between gap-4 py-4">
                  <a
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-lg font-medium text-[#efeee8] hover:text-[#bccf3f]"
                  >
                    <span className="size-[6px] bg-[#bccf3f]" aria-hidden="true" />
                    <span>{rec.label}</span>
                    <ArrowUpRight className="size-4 text-[#838387]" />
                  </a>
                  <span className="font-mono text-xs text-[#838387] uppercase tabular-nums">
                    {rec.category} · {rec.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <h2 className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
              Publications
            </h2>
            <ul className="mt-5 divide-y divide-[#252527] border-t border-b border-[#252527]">
              {SYNFIELD_PRESS.map((p) => (
                <li key={p.name} className="py-3.5">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#cfcdc5] hover:text-[#efeee8]"
                  >
                    <span>{p.name}</span>
                    <ArrowUpRight className="size-3.5 text-[#838387]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : isColophon ? (
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          <dl className="divide-y divide-[#252527] border-t border-b border-[#252527] md:col-span-8">
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Typefaces
              </dt>
              <dd className="text-sm text-[#efeee8] sm:col-span-2">
                Manrope for display and body prose; JetBrains Mono with tabular numerals for system
                indices and telemetry.
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Color Polarity
              </dt>
              <dd className="text-sm text-[#efeee8] sm:col-span-2">
                Carbon (#121213) and Bone (#efeee8) with Lime (#bccf3f) signal accents; flipping to
                warm editorial paper (#ebe9e3) for Side Effects.
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Interactive Surfaces
              </dt>
              <dd className="text-sm text-[#efeee8] sm:col-span-2">
                HTML5 Canvas slit-tear portrait displacement, live Nebula particle currents, SVG
                topology tracing, and optional Web Audio synthesis.
              </dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className="mt-12 max-w-2xl space-y-5 text-base leading-relaxed text-[#cfcdc5]">
          <p>
            Sandra Villalba (Sandra Bamboo) — Barcelona, Spain. Contact:{' '}
            <a
              href="mailto:hi@sandrabamboo.com"
              className="text-[#efeee8] underline decoration-[#38383b] underline-offset-4 hover:decoration-[#bccf3f]"
            >
              hi@sandrabamboo.com
            </a>
            .
          </p>
          <p>
            This portfolio collects personal projects, experiments, and writing. Information sent
            via the contact form is used solely to reply to your message and is never shared with
            third parties or added to mailing lists.
          </p>
        </div>
      )}
    </div>
  );
}
