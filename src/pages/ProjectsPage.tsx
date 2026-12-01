import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { NebulaCanvas } from '../components/NebulaCanvas';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  return (
    <div className="bg-[#121213] px-gutter pt-[clamp(7rem,16vh,10rem)] pb-[clamp(5rem,14vh,9rem)] text-[#efeee8]">
      <div className="grid grid-cols-1 gap-y-8 border-b border-[#252527] pb-12 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-8">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            Editorial / Index · 06 projects
          </p>
          <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            Projects
          </h1>
        </div>
        <p className="text-base leading-relaxed text-[#cfcdc5] md:col-span-4">
          Products, systems and tools built far enough to become something of their own. Some
          began as experiments. Others grew from real workflows, technical problems or ideas worth
          taking further.
        </p>
      </div>

      <ol className="divide-y divide-[#252527]">
        {PROJECTS.map((project) => (
          <li key={project.slug} className="py-[clamp(2.5rem,7vh,4.5rem)]">
            <article className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:items-center md:gap-x-[calc(var(--gutter)*1.2)]">
              <div className="md:col-span-6">
                <div className="flex items-center gap-3 text-[11px] font-semibold tracking-label text-[#838387] uppercase tabular-nums">
                  <span>{project.index}</span>
                  <span aria-hidden="true" className="text-[#38383b]">/</span>
                  <span>{project.category}</span>
                </div>

                <h2 className="mt-3 text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.96] font-medium tracking-[-0.045em] text-[#efeee8]">
                  <a
                    href={`#/projects/${project.slug}`}
                    data-cursor="View"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/projects/${project.slug}`);
                    }}
                    className="transition-colors hover:text-[#bccf3f]"
                  >
                    {project.title}
                  </a>
                </h2>

                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#cfcdc5]">
                  {project.summary}
                </p>

                <p className="mt-4 font-mono text-xs text-[#838387]">
                  {project.year} — {project.status}
                </p>

                <div className="mt-6">
                  <a
                    href={`#/projects/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/projects/${project.slug}`);
                    }}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold tracking-label text-[#efeee8] uppercase"
                  >
                    <span className="editorial-underline">Open case study</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#bccf3f]"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              </div>

              <div className="md:col-span-6">
                <div
                  onClick={() => onNavigate(`/projects/${project.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigate(`/projects/${project.slug}`);
                    }
                  }}
                  data-cursor="View"
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border border-[#252527]"
                  style={{ backgroundColor: project.backdropColor }}
                >
                  {project.interactiveType === 'nebula' ? (
                    <NebulaCanvas interactiveHint={false} />
                  ) : project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-6 bg-gradient-to-br from-[#1a1a1c] to-[#121213]">
                      <span className="font-mono text-xs text-[#838387] uppercase">
                        4 Layers · 20 Components
                      </span>
                      <div>
                        <p className="text-2xl font-medium tracking-tight text-[#efeee8]">
                          {project.tagline}
                        </p>
                        <p className="mt-2 font-mono text-xs text-[#bccf3f]">
                          MQTT · Afterlab Agent · Context · Interfaces
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div className="mt-10 border-t border-[#252527] pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm text-[#a9a8a3]">
          <strong className="font-medium text-[#efeee8]">Not everything became a project.</strong>{' '}
          Side Effects is a place for things that happened along the way: experiments, notes and
          unexpected findings.
        </p>
        <a
          href="#/side-effects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/side-effects');
          }}
          className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-label text-[#bccf3f] uppercase hover:text-[#efeee8]"
        >
          <span>Side Effects</span>
          <ArrowRight className="size-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
