import { facts, npmDownloads, profiles, quick, searouteDemo } from '../content';

const About = () => (
  <section id="about" className="wrap py-8 md:py-14 scroll-mt-4">
    <div className="bento">
      <div className="tile bg-coal text-paper col-span-2 md:col-span-7 md:row-span-3">
        <p className="label opacity-70">Hello</p>
        <h2 className="heavy text-[clamp(2.5rem,5.3vw,4.9rem)]">
          I’m Mayur. I build things that <span className="accent text-sun">move freight.</span>
        </h2>
        <p className="max-w-[44ch] text-[17px] opacity-85">
          I lead engineering at Shipthis, where I have worked since 2017. The rest of this page is
          what I do when nobody is asking.
        </p>
      </div>

      <div className="tile bg-flame col-span-2 md:col-span-5 md:row-span-3">
        <p className="label">Where I work</p>
        <div>
          <h3 className="heavy text-[clamp(2.4rem,4vw,3.6rem)]">Shipthis</h3>
          <p className="mt-3 max-w-[42ch] text-[17px]">
            AI-powered freight-forwarding software that covers quote to cash across air, ocean, land
            and rail. More than 100 freight forwarders run on it, and it has handled over a million
            shipments.
          </p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <ol className="label leading-relaxed">
            <li>2017 · Founding engineer</li>
            <li>2021 to now · Chief Technology Officer</li>
          </ol>
          <a href={profiles.shipthis} target="_blank" rel="noopener noreferrer" className="pill bg-coal text-paper">
            shipthis.co <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <a
        href={searouteDemo}
        target="_blank"
        rel="noopener noreferrer"
        className="tile bg-black col-span-2 aspect-[1200/630] md:aspect-auto md:col-span-6 md:row-span-3"
      >
        <img
          src="/searoute-demo.webp"
          alt="The searoute-ts demo: a globe with the route from Singapore to Rotterdam going round Africa because the Suez Canal is closed"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-left"
        />
        <span className="pill bg-white text-coal absolute right-3.5 bottom-3.5">Try the demo <span aria-hidden="true">↗</span></span>
      </a>

      <div className="tile bg-zest md:col-span-3 md:row-span-2">
        <p className="label opacity-70">npm / month</p>
        <div>
          <p className="heavy text-[clamp(2.4rem,4.4vw,4.1rem)]">{npmDownloads}</p>
          <p className="mt-1 text-sm font-medium">downloads of my packages</p>
        </div>
      </div>

      <div className="tile bg-mist md:col-span-3 md:row-span-2 bg-[radial-gradient(theme(colors.coal)_1.3px,transparent_1.4px)] bg-[length:15px_15px]">
        <p className="label opacity-70">Based in</p>
        <span aria-hidden="true" className="absolute right-[26%] top-[34%] w-5 h-5 rounded-full bg-flame shadow-[0_0_0_8px_theme(colors.flame/0.28),0_0_0_18px_theme(colors.flame/0.14)]" />
        <p className="heavy text-[clamp(1.5rem,2.3vw,1.9rem)]">Bengaluru,<br />India</p>
      </div>

      {quick.map((q) => (
        <div key={q.text} className={`tile justify-center col-span-2 heavy text-[1.35rem] ${q.tone}`}>
          {q.text}
        </div>
      ))}

      <div className="tile justify-start bg-white col-span-2 md:col-span-7">
        <p className="label opacity-70">The longer version</p>
        <div className="space-y-4 max-w-[62ch] text-[17px] leading-relaxed">
          <p>
            I started in hardware. My college project, ELIOT, was a prepaid electricity meter that
            talked over MQTT. The paper was published in 2017, and a team of juniors I mentored took
            it to second runner-up at the Kurnool finale of Smart India Hackathon 2018.
          </p>
          <p>
            In 2017 I joined Shipthis as its founding engineer. I have worked on every part of the
            product since, and I have led its engineering as CTO since 2021.
          </p>
          <p>
            Along the way I studied psychology, because I wanted to understand why people abandon
            software that works. <strong className="font-semibold">Working and good turned out to be different things.</strong>
          </p>
          <p>
            The camera is for the quiet hours. Before all of this there was InviBeats, which read a
            heart rate through a phone camera and was selected by Samsung R&amp;D.
          </p>
        </div>
      </div>

      <dl className="tile justify-start gap-0 bg-coal text-paper col-span-2 md:col-span-5">
        {facts.map((f) => (
          <div key={f.label} className="py-3 border-t border-paper/20 first:border-t-0 first:pt-0">
            <dt className="label opacity-60 mb-1">{f.label}</dt>
            <dd className="leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
