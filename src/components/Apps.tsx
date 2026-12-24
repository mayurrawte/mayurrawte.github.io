import Section from './Section';
import ProjectCard from './ProjectCard';
import { fitdash, schooldesk } from '../content';

const Apps = () => (
  <Section id="apps" kicker="Side projects" title="Apps I make on the side.">
    <div className="grid md:grid-cols-2 gap-4 md:gap-5">
      <ProjectCard p={fitdash} className="md:flex-row-reverse">
        <div className="md:w-[42%] shrink-0 bg-black border-b md:border-b-0 md:border-l border-line px-12 pt-8 md:px-7 md:pt-7 max-h-[280px] md:max-h-[340px] overflow-hidden">
          <img
            src="/fitdash-today.webp"
            alt="Fitdash’s Today screen showing sleep, steps and readiness"
            width={600}
            height={1333}
            loading="lazy"
            className="w-full h-auto rounded-t-2xl border border-b-0 border-line"
          />
        </div>
      </ProjectCard>
      <ProjectCard p={schooldesk} />
    </div>
  </Section>
);

export default Apps;
