import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { NebulaCanvas } from '../components/NebulaCanvas';
import { AfterlabDiagram } from '../components/AfterlabDiagram';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProjectDetailPage({ slug, onNavigate }: ProjectDetailPageProps) {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[idx] || PROJECTS[0];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="bg-[#121213] px-gutter pt-[clamp(6.5rem,14vh,9rem)] pb-[clamp(5rem,14vh,9rem)] text-[#efeee8]">
      <a
        href="#/projects"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/projects');
        }}
        className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-semibold tracking-label text-[#a9a8a3] uppercase transition-colors hover:text-[#efeee8]"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.5} />
        <span>All projects</span>
      </a>

      <div className="mt-8 grid grid-cols-1 gap-y-8 border-b border-[#252527] pb-12 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-8">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase tabular-nums">
            {project.index} / {project.category} · {project.year}
          </p>
          <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            {project.title}
          </h1>
          <p className="mt-4 text-xl leading-snug tracking-[-0.015em] text-[#e4e2da]">
            {project.tagline}
          </p>
        </div>

        <div className="md:col-span-4">
          <p className="text-base leading-relaxed text-[#cfcdc5]">{project.summary}</p>
        </div>
      </div>

      {/* Primary Visual Showcase */}
      <div className="mt-10">
        {project.interactiveType === 'nebula' ? (
          <div className="aspect-[16/9] min-h-[22rem] w-full overflow-hidden border border-[#252527]">
            <NebulaCanvas fullMode interactiveHint={false} />
          </div>
        ) : project.interactiveType === 'afterlab' ? (
          <div className="border border-[#252527] bg-[#161618] p-6 md:p-10">
            <AfterlabDiagram />
          </div>
        ) : project.image ? (
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#252527] bg-[#1a1a1c]">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
      </div>

      {/* Editorial Narrative & Metadata */}
      <div className="mt-14 grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="space-y-6 md:col-span-7">
          <h2 className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            Context &amp; System Notes
          </h2>
          {project.overview.map((paragraph, i) => (
            <p key={i} className="text-base leading-[1.7] text-[#e4e2da]">
              {paragraph}
            </p>
          ))}

          <div className="border-t border-[#252527] pt-6">
            <h3 className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
              Key Signals
            </h3>
            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-baseline gap-3 text-sm text-[#cfcdc5]">
                  <span aria-hidden="true" className="size-[6px] shrink-0 bg-[#bccf3f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <dl className="divide-y divide-[#252527] border-t border-b border-[#252527]">
            {project.details.map((row) => (
              <div key={row.label} className="py-4">
                <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                  {row.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#efeee8]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* Next Project Link */}
      <div className="mt-20 border-t border-[#252527] pt-8">
        <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
          Next project
        </p>
        <a
          href={`#/projects/${nextProject.slug}`}
          data-cursor="View"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/projects/${nextProject.slug}`);
          }}
          className="group mt-3 flex items-baseline justify-between gap-4"
        >
          <span className="text-[clamp(2rem,5vw,4rem)] font-medium tracking-[-0.045em] text-[#efeee8] transition-colors group-hover:text-[#bccf3f]">
            {nextProject.title}
          </span>
          <ArrowRight
            className="size-6 shrink-0 text-[#838387] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#bccf3f]"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </div>
  );
}
