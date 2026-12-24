import Section from './Section';
import { facts } from '../content';

const About = () => (
  <Section id="about" kicker="About" title="Build, look, write.">
    <div className="grid md:grid-cols-12 gap-10 md:gap-12">
      <div className="md:col-span-7 space-y-5 text-lg text-sub leading-relaxed">
        <p>
          I started in hardware. My college project, ELIOT, was a prepaid electricity meter that
          talked over MQTT. India’s Ministry of Power &amp; Coal recognised it, and the paper was
          published in 2017.
        </p>
        <p>
          That year I joined Shipthis as its founding engineer. I have worked on every part of the
          product since, and I have led its engineering as CTO since 2021.
        </p>
        <p>
          Along the way I studied psychology, because I wanted to understand why people abandon
          software that works. <span className="text-ink">Working and good turned out to be different things.</span>
        </p>
        <p>
          The camera is for the quiet hours. Before all of this there was InviBeats, which read a
          heart rate through a phone camera and was selected by Samsung R&amp;D.
        </p>
      </div>
      <dl className="md:col-span-4 md:col-start-9 text-[15px]">
        {facts.map((f) => (
          <div key={f.label} className="py-3.5 border-t border-line first:border-t-0 first:pt-0">
            <dt className="kicker mb-1">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default About;
