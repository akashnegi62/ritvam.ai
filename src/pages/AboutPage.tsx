import { ArrowRight } from 'lucide-react';
import { ASSETS, CAREER_TIMELINE } from '../data/siteData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#121213] px-gutter pt-[clamp(7rem,16vh,10rem)] pb-[clamp(5rem,14vh,9rem)] text-[#efeee8]">
      <div className="grid grid-cols-1 gap-y-10 border-b border-[#252527] pb-14 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-7">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            Sandra Bamboo — About
          </p>
          <h1 className="mt-4 text-[clamp(2.8rem,7vw,6rem)] leading-[0.95] font-medium tracking-[-0.048em] text-[#efeee8] text-balance">
            Small questions tend to go a long way
            <span
              aria-hidden="true"
              className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
            />
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[#cfcdc5]">
            Different tools, different disciplines, and more rabbit holes than I ever planned to
            explore. The medium kept changing. The curiosity didn&apos;t.
          </p>
        </div>

        <figure className="md:col-span-4 md:col-start-9">
          <div className="aspect-[3/4] w-full overflow-hidden border border-[#252527] bg-[#1a1a1c]">
            <img
              src={ASSETS.heroPortrait}
              alt="Sandra Bamboo studio portrait"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[12px] text-[#838387]">
            Fig. 1 — Thinking. Probably.
          </figcaption>
        </figure>
      </div>

      {/* Before it was work */}
      <div className="mt-16 grid grid-cols-1 gap-y-8 border-b border-[#252527] pb-16 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <h2 className="text-[11px] font-semibold tracking-label text-[#838387] uppercase md:col-span-4">
          Before it was work
        </h2>
        <div className="space-y-5 text-base leading-[1.75] text-[#e4e2da] md:col-span-7 md:col-start-6">
          <p>
            As far back as I can remember, I was drawing constantly. Somewhere around the age of
            ten or twelve I discovered <strong className="font-medium text-[#efeee8]">Photoshop</strong>.
            Not long after, I was building websites with <strong className="font-medium text-[#efeee8]">FrontPage</strong> and
            setting up forums with <strong className="font-medium text-[#efeee8]">phpBB</strong>.
          </p>
          <p>
            Then came photography, video, music, and plenty of other things I wanted to try. Then it
            became work: marketing first, and more and more of the systems underneath it.
          </p>
        </div>
      </div>

      {/* Career Timeline */}
      <div className="mt-16 border-b border-[#252527] pb-16">
        <div className="flex items-baseline justify-between pb-6">
          <h2 className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            Trajectory
          </h2>
          <span className="font-mono text-xs text-[#838387] tabular-nums">2017 — Now</span>
        </div>

        <ol className="divide-y divide-[#252527] border-t border-[#252527]">
          {CAREER_TIMELINE.map((item) => (
            <li
              key={item.period}
              className="grid grid-cols-1 gap-y-2 py-6 md:grid-cols-12 md:items-baseline md:gap-x-[calc(var(--gutter)*1.2)]"
            >
              <span className="font-mono text-xs text-[#bccf3f] tabular-nums md:col-span-2">
                {item.period}
              </span>
              <span className="text-lg font-medium tracking-tight text-[#efeee8] md:col-span-4">
                {item.role}
              </span>
              <span className="text-sm text-[#a9a8a3] md:col-span-2">
                {item.company} · {item.location}
              </span>
              <p className="text-sm leading-relaxed text-[#cfcdc5] md:col-span-4">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Philosophy */}
      <div className="mt-16 grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <h2 className="text-[1.6rem] leading-tight font-medium tracking-[-0.03em] text-[#efeee8] md:col-span-4">
          From details to the bigger picture.
        </h2>
        <div className="space-y-5 text-base leading-[1.75] text-[#cfcdc5] md:col-span-7 md:col-start-6">
          <p>
            I&apos;ve never been particularly interested in keeping disciplines in separate boxes.
            What I learn about design changes how I approach development. What I know about
            marketing helps me see behaviour, communication and the context around a problem.
          </p>
          <p>
            When I&apos;m thinking about a system of AI agents, for example, the challenge isn&apos;t
            only the technology. It&apos;s understanding the work around it: what each area needs,
            how decisions are made, where the dependencies are and what actually makes it useful.
          </p>

          <div className="pt-4">
            <a
              href="#/method"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/method');
              }}
              className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-label text-[#efeee8] uppercase"
            >
              <span className="editorial-underline">Read my method</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#bccf3f]"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
