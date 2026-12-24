import Section from './Section';
import { elsewhere, email } from '../content';

const Contact = () => (
  <Section id="contact" kicker="Contact" title="Get in touch.">
    <p className="text-lg text-sub mb-4">Email is best. I usually reply within a day.</p>
    <a href={`mailto:${email}`} className="display link text-[1.7rem] sm:text-[2.6rem] md:text-[3.5rem]">
      {email}
    </a>
    <ul className="mt-12 flex flex-wrap gap-2.5">
      {elsewhere.map((e) => (
        <li key={e.label}>
          <a href={e.url} target="_blank" rel="me noopener noreferrer" className="btn font-medium">
            {e.label} <span aria-hidden="true" className="text-faint">↗</span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default Contact;
