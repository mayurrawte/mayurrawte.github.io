import { articles, profiles } from '../content';

const [latest, ...earlier] = articles;

const Writing = () => (
  <section id="writing" className="wrap pt-10 md:pt-16 pb-12 md:pb-20 scroll-mt-4">
    <h2 className="label opacity-70 mb-4">Things I’ve written</h2>
    <div className="bento">
      <a
        href={latest.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tile bg-lilac col-span-2 md:col-span-5 md:row-span-3"
      >
        <p className="label opacity-70">Latest · {latest.date} · {latest.tag}</p>
        <h3 className="accent text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.04]">{latest.title}</h3>
        <span className="pill bg-coal text-paper self-start">Read on Medium <span aria-hidden="true">↗</span></span>
      </a>
      <div className="tile justify-start gap-2 bg-white col-span-2 md:col-span-7 md:row-span-3">
        <p className="label opacity-70">Earlier</p>
        <ul>
          {earlier.map((a) => (
            <li key={a.url} className="border-t border-coal/15 first:border-t-0">
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-6 gap-y-1 py-3">
                <span className="accent text-[1.45rem] leading-tight group-hover:underline underline-offset-4 decoration-1">{a.title}</span>
                <span className="label opacity-60 shrink-0">{a.date} · {a.tag}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-auto text-[15px]">
          All of it is on{' '}
          <a href={profiles.medium} target="_blank" rel="noopener noreferrer" className="ulink font-semibold">Medium</a>.
        </p>
      </div>
    </div>
  </section>
);

export default Writing;
