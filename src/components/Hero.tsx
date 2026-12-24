import { profiles, stats } from '../content';

const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(255_162_41/0.13),transparent)]"
    />
    <div className="relative max-w-page mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-14 md:pb-20">
      <p className="chip py-1 px-3 text-[13.5px] gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        CTO at Shipthis · Bengaluru
      </p>
      <h1 className="display fade mt-6 text-[clamp(2.75rem,8.4vw,6rem)]">
        Software for freight.
        <br />
        Tools for developers.
      </h1>
      <p className="mt-7 max-w-[38rem] text-lg md:text-xl text-sub leading-relaxed">
        I’m Mayur Rawte. I joined{' '}
        <a href={profiles.shipthis} target="_blank" rel="noopener noreferrer" className="link">Shipthis</a>{' '}
        as its founding engineer in 2017 and lead its engineering as CTO. Outside work I maintain
        open-source libraries, build small apps and take photographs.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#open-source" className="btn btn-solid">See what I’ve built</a>
        <a href={profiles.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub <span aria-hidden="true">↗</span></a>
        <a href={profiles.linkedin} target="_blank" rel="noopener noreferrer" className="btn">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>

      <dl className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-x-6 border-t border-line">
        {stats.map((s) => (
          <div key={s.value} className="flex flex-col-reverse justify-end py-6 border-b border-line md:border-b-0">
            <dt className="mt-1.5 text-sm text-sub leading-snug max-w-[15rem]">{s.label}</dt>
            <dd className="display text-[2.5rem] md:text-[3.25rem]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
