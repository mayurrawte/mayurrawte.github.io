import Section from './Section';
import { articles, profiles } from '../content';

const Writing = () => (
  <Section id="writing" kicker="Writing" title="Between deploys, I write.">
    <ul>
      {articles.map((a) => (
        <li key={a.url} className="border-t border-line">
          <a href={a.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-12 gap-x-4 gap-y-1 items-baseline py-5">
            <span className="kicker col-span-6 md:col-span-2">{a.date}</span>
            <span className="kicker col-span-6 md:col-span-2 md:order-3 text-right">{a.tag}</span>
            <span className="display col-span-12 md:col-span-8 text-[1.4rem] md:text-[1.65rem] leading-snug group-hover:text-accent transition-colors">
              {a.title}
            </span>
          </a>
        </li>
      ))}
    </ul>
    <p className="mt-8 text-sub">
      All of it is on{' '}
      <a href={profiles.medium} target="_blank" rel="noopener noreferrer" className="link">Medium</a>.
    </p>
  </Section>
);

export default Writing;
