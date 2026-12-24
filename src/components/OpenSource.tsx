import Section from './Section';
import ProjectCard from './ProjectCard';
import { featured, projects, searouteDemo, smaller } from '../content';

const OpenSource = () => (
  <Section id="open-source" kicker="Open source" title="Libraries people install.">
    <ProjectCard p={featured} className="lg:flex-row">
      <a href={searouteDemo} target="_blank" rel="noopener noreferrer" className="block lg:w-[58%] shrink-0 border-b lg:border-b-0 lg:border-r border-line">
        <img
          src="https://mayurrawte.is-a.dev/searoute-ts/og.png"
          alt="The searoute-ts demo: a globe with the route from Singapore to Rotterdam going round Africa because the Suez Canal is closed"
          width={1200}
          height={630}
          loading="lazy"
          className="w-full h-auto"
        />
      </a>
    </ProjectCard>
    <div className="mt-4 md:mt-5 grid md:grid-cols-2 gap-4 md:gap-5">
      {projects.map((p) => (
        <ProjectCard key={p.name} p={p} />
      ))}
    </div>

    <ul className="mt-10 md:mt-14 grid md:grid-cols-2 gap-x-12">
      {smaller.map((s) => (
        <li key={s.name} className="border-t border-line">
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-0.5 py-4">
            <span className="font-semibold shrink-0 group-hover:text-accent transition-colors">{s.name}</span>
            <span className="text-sub text-[15px] leading-snug">{s.blurb}</span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default OpenSource;
