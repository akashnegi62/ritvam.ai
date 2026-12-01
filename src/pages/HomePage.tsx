import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ASSETS,
  HOME_ARCHIVE_PROJECTS,
  SIDE_EFFECTS,
  SYNFIELD_PRESS,
  SYNFIELD_RECOGNITION,
  type ProjectItem,
} from '../data/siteData';
import { SlitTearPortrait } from '../components/SlitTearPortrait';
import { NebulaCanvas } from '../components/NebulaCanvas';
import { AfterlabDiagram } from '../components/AfterlabDiagram';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const heroSectionRef = useRef<HTMLElement>(null);
  const [heroScroll, setHeroScroll] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [odometerReady, setOdometerReady] = useState(false);
  const odometerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = heroSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      setHeroScroll(progress);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const target = odometerRef.current;
    if (!target) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setOdometerReady(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const ai001 = SIDE_EFFECTS.find((e) => e.id === 'AI.001')!;
  const ai004 = SIDE_EFFECTS.find((e) => e.id === 'AI.004')!;
  const featuredNotes = SIDE_EFFECTS.filter((e) => e.id === 'N.008' || e.id === 'N.007');

  // Hero cross-transition values between primary title and secondary statement
  const showStatement = heroScroll > 0.36;
  const statementOpacity = Math.max(0, Math.min(1, (heroScroll - 0.32) / 0.28));
  const titleOpacity = Math.max(0, Math.min(1, 1 - (heroScroll - 0.12) / 0.3));

  return (
    <div className="bg-[#121213]">
      {/* 1. STICKY HERO SECTION WITH INTERACTIVE SLIT-TEAR PORTRAIT */}
      <section
        ref={heroSectionRef}
        aria-labelledby="hero-title"
        className="relative h-[165svh] bg-[#121213]"
      >
        <div className="sticky top-0 h-svh min-h-[36rem] overflow-hidden bg-[#121213]">
          <h1 id="hero-title" className="sr-only">
            Sandra Bamboo — Marketing brain. Engineering mindset.
          </h1>

          {/* Interactive Slit-Tear Portrait Backdrop */}
          <div className="absolute inset-0">
            <SlitTearPortrait
              src={ASSETS.heroPortrait}
              alt="Editorial monochrome portrait of Sandra Bamboo"
              scrollProgress={heroScroll}
            />
          </div>

          {/* Grid Chrome & Type */}
          <div className="relative z-10 grid h-full grid-cols-1 grid-rows-[auto_1fr_auto] px-gutter pt-[clamp(5rem,11vh,7rem)] pb-6 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
            {/* Top Quiet Row */}
            <div className="relative col-span-full pb-3">
              <div className="grid grid-cols-2 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
                <p className="text-[11px] tracking-label text-[#cfcdc5] uppercase md:col-span-4 md:text-xs">
                  Creative technologist
                </p>
                <p className="hidden text-right text-[11px] tracking-label text-[#cfcdc5] uppercase md:col-span-6 md:col-start-7 md:block md:text-xs">
                  Marketing, engineering &amp; systems
                </p>
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 block h-px bg-[#38383b]"
              />
            </div>

            {/* Center Headline / Scroll-Revealed Statement */}
            <div className="relative col-span-full flex items-center">
              {/* Primary Claim */}
              <div
                style={{
                  opacity: titleOpacity,
                  transform: `translateY(${heroScroll * -28}px)`,
                }}
                className={`pointer-events-none w-full transition-none ${
                  showStatement ? 'invisible' : 'visible'
                }`}
              >
                <p
                  aria-hidden="true"
                  className="max-w-5xl text-[clamp(2.9rem,12vw,4.8rem)] leading-[0.92] font-medium tracking-[-0.045em] text-[#efeee8] md:text-[clamp(3.6rem,8.4vw,9.4rem)]"
                >
                  <span className="block">
                    Marketing brain
                    <span
                      aria-hidden="true"
                      className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
                    />
                  </span>
                  <span className="block">
                    Engineering mindset
                    <span
                      aria-hidden="true"
                      className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
                    />
                  </span>
                </p>
              </div>

              {/* Scroll-Triggered Secondary Statement */}
              <div
                style={{
                  opacity: statementOpacity,
                  transform: `translateY(${(1 - statementOpacity) * 28}px)`,
                }}
                className={`pointer-events-none absolute inset-x-0 transition-none ${
                  statementOpacity < 0.02 ? 'invisible' : 'visible'
                }`}
              >
                <p className="max-w-5xl text-[clamp(2.2rem,9vw,3.4rem)] leading-[1.0] tracking-[-0.042em] md:text-[clamp(2.8rem,7.1vw,8.4rem)]">
                  <span className="block font-light text-[#cfcdc5]">From useful systems to</span>
                  <span className="block font-medium text-[#efeee8]">beautifully unnecessary</span>
                  <span className="block font-medium text-[#efeee8]">
                    experiences
                    <span
                      aria-hidden="true"
                      className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
                    />
                  </span>
                </p>
              </div>
            </div>

            {/* Bottom Quiet Row */}
            <div className="relative col-span-full flex items-center justify-between pt-3 md:grid md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 block h-px bg-[#38383b]"
              />

              {/* Scroll Drip Indicator */}
              <div className="flex items-center gap-3 md:col-span-4">
                <span aria-hidden="true" className="relative block h-5 w-px overflow-hidden bg-[#38383b]">
                  <span className="animate-drip absolute inset-x-0 top-0 h-1.5 bg-[#bccf3f]" />
                </span>
                <span className="text-[11px] tracking-label text-[#838387] uppercase">Scroll</span>
                <span aria-hidden="true" className="ml-2 block size-[7px] bg-[#bccf3f]" />
              </div>

              {/* Tagline */}
              <div className="flex items-center justify-end gap-6 md:col-span-6 md:col-start-7">
                <p className="hidden text-[11px] tracking-label text-[#cfcdc5] uppercase sm:block md:text-xs">
                  Side effects included
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED PROJECT 01: SYNFIELD */}
      <section aria-labelledby="home-synfield" className="bg-[#121213] pt-[clamp(4rem,12vh,8rem)]">
        <div className="grid grid-cols-1 gap-y-10 pl-gutter max-md:pr-gutter md:grid-cols-12 md:items-stretch md:gap-x-[calc(var(--gutter)*1.2)]">
          {/* Left Column: Title, Copy, Recognition */}
          <div className="flex flex-col justify-between gap-y-12 md:col-span-5 md:py-1">
            <div>
              <p className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase">
                <span className="text-[#cfcdc5]">Selected</span>
                <span className="mx-2 text-[#38383b]">/</span>
                Interactive audiovisual experience
              </p>

              <h2
                id="home-synfield"
                className="mt-4 -ml-[0.04em] pb-2 text-[clamp(3.4rem,15vw,5.5rem)] leading-[0.88] font-medium tracking-[-0.055em] text-[#efeee8] md:text-[clamp(4rem,7.8vw,8.6rem)]"
              >
                <a
                  href="#/projects/synfield"
                  data-cursor="View"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects/synfield');
                  }}
                  className="transition-colors hover:text-[#e4e2da]"
                >
                  Synfield
                </a>
              </h2>

              <p className="mt-6 max-w-[30ch] text-lg leading-snug tracking-[-0.015em] text-[#e4e2da]">
                Shape the invisible.
              </p>

              <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-[#cfcdc5]">
                An interactive artwork of worlds made of light, matter and sound. No goals, no
                levels, no scores — movement becomes light, and the only thing to do is explore.
              </p>

              <div className="mt-5">
                <a
                  href="#/projects/synfield"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects/synfield');
                  }}
                  className="group inline-flex min-h-[44px] items-center text-[11px] leading-none font-medium tracking-label text-[#efeee8] uppercase md:text-xs"
                >
                  <span className="relative inline-flex items-center gap-2.5 py-1">
                    <span>View project</span>
                    <ArrowRight
                      className="size-3 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#bccf3f]"
                      strokeWidth={1.5}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-px bg-[#38383b]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-[#efeee8] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </span>
                </a>
              </div>
            </div>

            {/* Recognition List */}
            <div className="border-t border-[#252527] pt-5">
              <p className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase">
                Recognition
              </p>
              <ul className="mt-4 space-y-3">
                {SYNFIELD_RECOGNITION.map((rec) => (
                  <li
                    key={rec.label}
                    className="items-baseline gap-x-6 sm:grid sm:grid-cols-[1fr_auto]"
                  >
                    {rec.featured ? (
                      <a
                        href={rec.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-baseline gap-2.5 text-[1.25rem] leading-[1.15] font-medium tracking-[-0.03em] text-[#efeee8] hover:text-[#cfcdc5] md:text-[clamp(1.2rem,1.5vw,1.55rem)]"
                      >
                        <span aria-hidden="true" className="size-[6px] shrink-0 bg-[#bccf3f]" />
                        <span>{rec.label}</span>
                      </a>
                    ) : (
                      <a
                        href={rec.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pl-[16px] text-[1.0625rem] leading-snug tracking-[-0.015em] text-[#e4e2da] underline decoration-[#38383b] underline-offset-4 hover:text-[#efeee8] hover:decoration-[#efeee8]"
                      >
                        {rec.label}
                      </a>
                    )}
                    <span className="mt-1 block pl-[16px] text-[11px] font-semibold tracking-label text-[#838387] uppercase tabular-nums sm:mt-0 sm:pl-0">
                      {rec.featured ? `${rec.category} · ${rec.date}` : rec.date}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 max-w-[44ch] text-[13px] leading-[1.6] text-[#cfcdc5] md:text-sm">
                <span className="text-[#838387]">Featured in </span>
                {SYNFIELD_PRESS.map((outlet, i) => (
                  <span key={outlet.name}>
                    {i > 0 && (i === SYNFIELD_PRESS.length - 1 ? ' and ' : ', ')}
                    <a
                      href={outlet.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#38383b] underline-offset-4 transition-colors hover:text-[#efeee8] hover:decoration-[#efeee8]"
                    >
                      {outlet.name}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
          </div>

          {/* Right Column: Live Interactive Nebula Artwork */}
          <figure className="md:col-span-7 md:col-start-6">
            <div
              onClick={() => onNavigate('/projects/synfield')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('/projects/synfield');
                }
              }}
              data-cursor="Enter"
              aria-label="Synfield — Enter Nebula interactive experience"
              className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden"
            >
              <NebulaCanvas />
            </div>
          </figure>
        </div>
      </section>

      {/* 3. AFTERLAB: COMPLEXITY, MADE READABLE */}
      <section
        aria-labelledby="home-afterlab"
        className="bg-[#121213] px-gutter pt-[clamp(6rem,16vh,11rem)]"
      >
        <div className="grid grid-cols-1 gap-y-12 border-t border-[#252527] pt-[clamp(3rem,8vh,5.5rem)] md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
          {/* Left Sticky Summary */}
          <div className="md:col-span-5">
            <p className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase">
              <span className="text-[#cfcdc5]">Afterlab</span>
              <span className="mx-2 text-[#38383b]">/</span>
              Personal lab
            </p>

            <h2
              id="home-afterlab"
              className="mt-4 text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.045em] text-[#efeee8] text-balance"
            >
              Afterlab: Complexity, made readable.
            </h2>

            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-[#cfcdc5]">
              A self-hosted lab where infrastructure, physical devices, telemetry and AI share one
              system, so it can observe its own state and remember what has happened.
            </p>

            <div className="mt-6">
              <a
                href="#/projects/afterlab"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects/afterlab');
                }}
                className="group inline-flex min-h-[44px] items-center text-[11px] leading-none font-medium tracking-label text-[#efeee8] uppercase md:text-xs"
              >
                <span className="relative inline-flex items-center gap-2.5 py-1">
                  <span>View project</span>
                  <ArrowRight
                    className="size-3 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#bccf3f]"
                    strokeWidth={1.5}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-px bg-[#38383b]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-[#efeee8] transition-transform duration-300 group-hover:scale-x-100"
                  />
                </span>
              </a>
            </div>

            <div className="mt-10 border-t border-[#252527] pt-5">
              <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                One authority
              </p>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#a9a8a3]">
                Everything a device sends goes through the Agent, and only the Agent writes. The
                interfaces read the lab through it, and from its history and memory. Nothing talks
                to the devices directly.
              </p>
            </div>
          </div>

          {/* Right Interactive 4-Layer Architecture Diagram */}
          <figure className="md:col-span-6 md:col-start-7">
            <AfterlabDiagram />
          </figure>
        </div>
      </section>

      {/* 4. PROJECTS INDEX (04 MORE) */}
      <section
        aria-labelledby="home-projects"
        className="bg-[#121213] px-gutter pb-[clamp(5rem,14vh,9rem)]"
      >
        <div className="flex items-baseline justify-between pt-[clamp(5rem,13vh,8.5rem)] pb-4">
          <h2
            id="home-projects"
            className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase"
          >
            Projects
          </h2>
          <a
            href="#/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase tabular-nums transition-colors hover:text-[#efeee8]"
          >
            04 more →
          </a>
        </div>

        <div className="relative">
          <ol aria-label="Additional projects" className="relative border-t border-[#252527]">
            {HOME_ARCHIVE_PROJECTS.map((project, idx) => (
              <li key={project.slug} className="border-b border-[#252527]">
                <a
                  href={`#/projects/${project.slug}`}
                  data-cursor="View"
                  onMouseEnter={() => {
                    setHoveredProject(project);
                  }}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${project.slug}`);
                  }}
                  className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 py-5 outline-none transition-opacity duration-300 md:grid-cols-12 md:items-baseline md:gap-x-[calc(var(--gutter)*1.2)] md:py-[clamp(1.1rem,2.4vh,1.6rem)]"
                >
                  <span className="self-start pt-[0.5em] text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase tabular-nums md:col-span-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <span className="min-w-0 md:col-span-5">
                    <span className="inline-block text-[clamp(1.7rem,7vw,2.2rem)] leading-[1.02] font-medium tracking-[-0.045em] text-[#e4e2da] transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#efeee8] md:text-[clamp(2rem,3.3vw,3.4rem)]">
                      {project.title}
                    </span>
                    <span className="mt-2 block text-[13px] leading-snug text-[#838387] md:hidden">
                      {project.category} · <span className="tabular-nums">{project.year}</span>
                    </span>
                  </span>

                  <span className="hidden text-[13px] leading-snug text-[#a9a8a3] md:col-span-3 md:block">
                    {project.category}
                  </span>

                  <span className="hidden text-[11px] leading-[1.4] font-semibold tracking-label text-[#838387] uppercase tabular-nums md:col-span-1 md:block md:text-right">
                    {project.year}
                  </span>

                  {/* Mobile inline thumbnail */}
                  <span
                    className="block w-[4.75rem] overflow-hidden md:hidden"
                    style={{ aspectRatio: '4 / 3', backgroundColor: project.backdropColor }}
                  >
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ol>

          {/* Desktop Hover Preview Plate */}
          {hoveredProject && hoveredProject.image && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 z-20 hidden w-[16rem] -translate-y-1/2 overflow-hidden border border-[#38383b] bg-[#1a1a1c] shadow-2xl transition-opacity duration-200 lg:block"
              style={{ aspectRatio: '4 / 3' }}
            >
              <img
                src={hoveredProject.image}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* 5. LIGHT POLARITY FLIP: SIDE EFFECTS & ABOUT */}
      <section aria-labelledby="home-side-effects" className="surface-paper px-gutter py-[clamp(5rem,14vh,9rem)]">
        {/* Side Effects Header */}
        <div className="flex flex-col gap-6 border-b border-[rgba(20,20,21,0.12)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="home-side-effects"
              className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#646360] uppercase"
            >
              Side Effects
            </h2>
            <p className="mt-4 max-w-xl text-[clamp(1.85rem,4vw,3.1rem)] leading-[1.06] font-medium tracking-[-0.04em] text-[#141415] text-balance">
              Not everything has to become a project
            </p>
          </div>

          <a
            href="#/side-effects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/side-effects');
            }}
            className="group inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold tracking-label text-[#141415] uppercase md:text-xs"
          >
            <span className="editorial-underline">The archive</span>
            <ArrowRight
              className="size-3 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>

        {/* Giant Odometer AI.001 Showcase */}
        <div ref={odometerRef} className="pt-8">
          <a
            href={`#/experiments/${ai001.slug}`}
            data-cursor="Read"
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/experiments/${ai001.slug}`);
            }}
            className="group grid grid-cols-1 gap-y-6 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]"
          >
            <div className="-my-[0.06em] -ml-[0.05em] text-[clamp(4.6rem,24vw,8.5rem)] leading-none font-medium tracking-[-0.065em] text-[#141415] tabular-nums md:col-span-8 md:text-[clamp(7.5rem,18vw,19rem)]">
              <span className="sr-only">AI.001</span>
              <span aria-hidden="true" className="inline-flex leading-none">
                <span>AI.</span>
                {/* Rolling Odometer Digits 0 0 1 */}
                <span className="inline-block h-[1em] overflow-hidden">
                  <span
                    className="odometer-col block"
                    style={{
                      transform: odometerReady ? 'translateY(-90.909%)' : 'translateY(0%)',
                    }}
                  >
                    {['0', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'].map((d, i) => (
                      <span key={i} className="block h-[1em]">
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="inline-block h-[1em] overflow-hidden">
                  <span
                    className="odometer-col block"
                    style={{
                      transitionDelay: '120ms',
                      transform: odometerReady ? 'translateY(-90.909%)' : 'translateY(0%)',
                    }}
                  >
                    {['0', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'].map((d, i) => (
                      <span key={i} className="block h-[1em]">
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="inline-block h-[1em] overflow-hidden">
                  <span
                    className="odometer-col block"
                    style={{
                      transitionDelay: '220ms',
                      transform: odometerReady ? 'translateY(-91.666%)' : 'translateY(0%)',
                    }}
                  >
                    {['1', '0', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'].map((d, i) => (
                      <span key={i} className="block h-[1em]">
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </div>

            <div className="md:col-span-4 md:pb-4">
              <span className="block text-[11px] leading-[1.4] font-semibold tracking-label text-[#646360] uppercase">
                Selected experiment · {ai001.status}
              </span>
              <span className="mt-3 block text-[1.2rem] leading-[1.22] font-medium tracking-[-0.025em] text-[#141415] md:text-[clamp(1.2rem,1.55vw,1.55rem)]">
                <span className="se-feature-link">{ai001.prompt}</span>
              </span>
            </div>
          </a>
        </div>

        {/* Secondary Experiment AI.004 */}
        <a
          href={`#/experiments/${ai004.slug}`}
          data-cursor="Read"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/experiments/${ai004.slug}`);
          }}
          className="group mt-[clamp(3rem,9vh,6rem)] grid grid-cols-1 gap-y-4 border-t border-[rgba(20,20,21,0.12)] pt-5 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]"
        >
          <span className="-ml-[0.04em] block text-[clamp(3.4rem,14vw,5rem)] leading-[0.9] font-medium tracking-[-0.06em] text-[#141415] tabular-nums md:col-span-5 md:text-[clamp(4.5rem,8.5vw,8.5rem)]">
            {ai004.id}
          </span>
          <span className="block md:col-span-4 md:col-start-9 md:pb-2">
            <span className="flex items-center gap-2 text-[11px] leading-[1.4] font-semibold tracking-label text-[#646360] uppercase">
              <span
                aria-hidden="true"
                className="inline-block size-2 shrink-0 border border-current"
                style={{ background: 'linear-gradient(90deg, currentColor 50%, transparent 50%)' }}
              />
              <span>In progress · Last entry {ai004.date}</span>
            </span>
            <span className="mt-3 block text-[1.125rem] leading-[1.25] font-medium tracking-[-0.02em] text-[#141415] md:text-[clamp(1.1rem,1.35vw,1.4rem)]">
              <span className="se-feature-link">{ai004.prompt}</span>
            </span>
          </span>
        </a>

        {/* Notes Rows N.008 & N.007 */}
        <ol className="mt-[clamp(2.5rem,7vh,4.5rem)] border-b border-[rgba(20,20,21,0.12)]">
          {featuredNotes.map((note) => (
            <li key={note.id} className="border-t border-[rgba(20,20,21,0.12)]">
              <a
                href={`#/notes/${note.slug}`}
                data-cursor="Read"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/notes/${note.slug}`);
                }}
                className="group grid grid-cols-1 items-baseline gap-y-1 py-4 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]"
              >
                <span className="text-[13px] font-semibold tracking-[0.04em] text-[#48484b] tabular-nums md:col-span-2">
                  {note.id}
                </span>
                <span className="text-[1.0625rem] leading-snug font-medium tracking-[-0.015em] text-[#141415] md:col-span-8 md:text-[1.25rem]">
                  <span className="se-feature-link">{note.title}</span>
                </span>
                <span className="text-[13px] text-[#646360] md:col-span-2 md:text-right">
                  {note.date}
                </span>
              </a>
            </li>
          ))}
        </ol>

        {/* Home About Section (Still on Warm Paper Surface) */}
        <section aria-labelledby="home-about" className="mt-[clamp(7rem,20vh,13rem)]">
          <h2
            id="home-about"
            className="text-[11px] leading-[1.4] font-semibold tracking-label text-[#646360] uppercase"
          >
            About
          </h2>

          <p className="mt-5 text-[clamp(2.4rem,9vw,3.2rem)] leading-[0.98] font-medium tracking-[-0.05em] text-[#141415] md:text-[clamp(3.4rem,6.4vw,7rem)]">
            <span className="block">Marketing by trade,</span>
            <span className="block md:pl-[calc((100vw-var(--gutter)*2)/12)]">
              systems by habit.
            </span>
          </p>

          <div className="mt-[clamp(2.5rem,7vh,4.5rem)] grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
            <div className="max-md:order-last md:col-span-3 md:col-start-1 md:row-start-1 md:self-end">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-[11px] leading-[1.4] font-semibold tracking-label text-[#141415] uppercase"
              >
                <span
                  aria-hidden="true"
                  className="size-[7px] bg-[#bccf3f] transition-transform duration-300 group-hover:-translate-y-1"
                />
                <span className="border-b border-[rgba(20,20,21,0.24)] pb-1 transition-colors group-hover:border-[#141415]">
                  Back to top
                </span>
              </button>
            </div>

            <div className="md:col-span-4 md:col-start-9 md:row-start-1">
              <p className="text-[1.0625rem] leading-[1.6] text-[#2c2c2e]">
                Head of Marketing at Creactitud, in Mataró; the rest of the time, a homelab, a few
                devices and the occasional experiment that doesn’t need a reason.
              </p>
              <div className="mt-3">
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[11px] leading-none font-semibold tracking-label text-[#141415] uppercase md:text-xs"
                >
                  <span className="editorial-underline">About</span>
                  <ArrowRight
                    className="size-3 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
