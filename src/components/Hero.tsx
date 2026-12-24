import { email, profiles, stats } from '../content';

const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(255_162_41/0.13),transparent)]"
    />
    <div className="relative max-w-page mx-auto px-5 md:px-8 pt-12 md:pt-24 pb-14 md:pb-20">
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-7">
          <p className="text-lg md:text-xl text-sub">Hi, I’m</p>
          <h1 className="display fade mt-1 text-[clamp(3.5rem,10.5vw,7rem)]">Mayur Rawte</h1>
          <p className="display mt-5 text-[1.5rem] md:text-[2rem] leading-tight">
            Engineer, open-source maintainer and photographer.
          </p>
          <p className="mt-5 max-w-[34rem] text-lg text-sub leading-relaxed">
            I lead engineering at{' '}
            <a href={profiles.shipthis} target="_blank" rel="noopener noreferrer" className="link">Shipthis</a>,
            where I have worked since 2017. In my own time I write libraries that work out how ships
            and trains get from one place to another, build small apps and take photographs.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium">
            <a href={`mailto:${email}`} className="btn btn-solid">Email me</a>
            <a href={profiles.github} target="_blank" rel="noopener noreferrer" className="link">GitHub <span aria-hidden="true">↗</span></a>
            <a href={profiles.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={profiles.x} target="_blank" rel="noopener noreferrer" className="link">X <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="order-first md:order-none md:col-span-5 w-40 md:w-full md:max-w-[330px] md:justify-self-end md:rotate-2">
          <img
            src="/mayur-portrait.webp"
            alt="Mayur Rawte standing in front of a hedge wall"
            width={368}
            height={460}
            className="w-full h-auto rounded-3xl border border-line-strong"
          />
          <figcaption className="mt-3 text-sm text-faint hidden md:block">CTO at Shipthis · Bengaluru, India</figcaption>
        </figure>
      </div>

      <dl className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-x-6 border-t border-line">
        {stats.map((s) => (
          <div key={s.value} className="flex flex-col-reverse justify-end py-6 border-b border-line md:border-b-0">
            <dt className="mt-1.5 text-sm text-sub leading-snug max-w-[15rem]">{s.label}</dt>
            <dd className="display text-[2.25rem] md:text-[2.75rem]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
