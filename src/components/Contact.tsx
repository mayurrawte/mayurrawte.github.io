import { elsewhere, email } from '../content';

const Contact = () => (
  <section id="contact" className="wrap pt-16 md:pt-24 pb-10 text-center overflow-hidden">
    <h2 className="anton whitespace-nowrap text-[min(21vw,320px)] leading-[0.82]">
      Say <span className="hollow">hello</span>
    </h2>
    <a href={`mailto:${email}`} className="accent ulink inline-block mt-8 text-zest text-[clamp(1.5rem,4.6vw,3.4rem)] break-all">
      {email}
    </a>
    <ul className="mt-9 flex flex-wrap justify-center gap-2.5">
      {elsewhere.map((e) => (
        <li key={e.label}>
          <a href={e.url} target="_blank" rel="me noopener noreferrer" className="pill border border-bone/40 hover:bg-zest hover:text-night hover:border-zest transition-colors">
            {e.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Contact;
