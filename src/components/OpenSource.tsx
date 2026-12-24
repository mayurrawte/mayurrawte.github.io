import { projects, smaller } from '../content';

const OpenSource = () => (
  <section id="built" className="wrap py-14 md:py-24 scroll-mt-4">
    <h2 className="label text-zest">Things I’ve built</h2>
    <ol className="mt-5">
      {projects.map((p, i) => (
        <li
          key={p.name}
          className="grid md:grid-cols-[56px_1fr_minmax(0,430px)] items-baseline md:items-center gap-x-5 gap-y-2 border-t border-bone/20 px-1 py-4 transition-[background-color,color,padding] duration-200 hover:bg-zest hover:text-night hover:pl-5"
        >
          <span className="label opacity-55">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="anton text-[clamp(2.1rem,5.2vw,4.9rem)] leading-none">
            <a href={p.links[0].url} target="_blank" rel="noopener noreferrer">{p.name}</a>
          </h3>
          <div className="text-[15px] leading-snug">
            <p>{p.blurb}</p>
            <p className="label mt-2 opacity-60">{p.chips.join(' · ')}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-semibold">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="ulink">
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </p>
          </div>
        </li>
      ))}
    </ol>

    <h3 className="label text-bone/60 mt-14">Smaller tools</h3>
    <ul className="mt-3 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10">
      {smaller.map((s) => (
        <li key={s.name} className="border-t border-bone/20">
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="group block py-4">
            <span className="font-semibold group-hover:text-zest transition-colors">{s.name} <span aria-hidden="true">↗</span></span>
            <span className="block mt-0.5 text-[15px] leading-snug text-bone/70">{s.blurb}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default OpenSource;
