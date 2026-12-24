import type { ReactNode } from 'react';
import type { Project } from '../content';

const ProjectCard = ({ p, className = '', children }: { p: Project; className?: string; children?: ReactNode }) => (
  <article className={`card flex flex-col overflow-hidden ${className}`}>
    {children}
    <div className="flex flex-col flex-1 p-6 md:p-7">
      <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
      <p className="mt-2 text-sub leading-relaxed">{p.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.chips.map((c) => (
          <span key={c} className="chip">{c}</span>
        ))}
      </div>
      <div className="mt-auto pt-6 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium">
        {p.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link">
            {l.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  </article>
);

export default ProjectCard;
