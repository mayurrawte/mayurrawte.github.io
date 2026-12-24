import Section from './Section';

import { profiles } from '../content';

const Work = () => (
  <Section id="work" kicker="Work" title="One product, since 2017.">
    <div className="card grid md:grid-cols-5 gap-8 md:gap-12 p-6 md:p-10">
      <div className="md:col-span-3">
        <h3 className="text-2xl font-semibold tracking-tight">Shipthis</h3>
        <p className="mt-3 text-lg text-sub leading-relaxed">
          AI-powered freight-forwarding software that covers quote to cash across air, ocean, land
          and rail. More than 100 freight forwarders run on it, and it has handled over a million
          shipments.
        </p>
        <a href={profiles.shipthis} target="_blank" rel="noopener noreferrer" className="link inline-block mt-6 font-medium">
          shipthis.co <span aria-hidden="true">↗</span>
        </a>
      </div>
      <ol className="md:col-span-2 md:border-l md:border-line md:pl-10 space-y-6">
        <li>
          <p className="kicker">2021 to now</p>
          <p className="mt-1 font-semibold">Chief Technology Officer</p>
          <p className="text-sub">I lead the engineering team and the platform’s architecture.</p>
        </li>
        <li>
          <p className="kicker">2017</p>
          <p className="mt-1 font-semibold">Founding engineer</p>
          <p className="text-sub">Joined as the first engineer and helped build the first version.</p>
        </li>
      </ol>
    </div>
  </Section>
);

export default Work;
