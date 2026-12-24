import Section from './Section';
import { photoSummary, photos, profiles } from '../content';

const Photography = () => (
  <Section id="photography" kicker="Photography" title="Things that stood still.">
    <div className="grid grid-cols-2 md:grid-cols-4 md:auto-rows-[310px] gap-x-3 gap-y-5 md:gap-x-4">
      {photos.map((p) => {
        // Twice the size it is shown at, which is sharp on a phone or a retina screen.
        const src = `https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${p.w * 2}&h=${p.h * 2}${p.focusY ? `&crop=focalpoint&fp-y=${p.focusY}` : ''}`;
        return (
          <a
            key={p.id}
            href={`https://www.pexels.com/photo/${p.id}/`}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col ${p.cell}`}
          >
            <span className={`relative block overflow-hidden rounded-2xl border border-line bg-panel md:aspect-auto md:flex-1 ${p.cell === 'col-span-2' ? 'aspect-[3/2]' : 'aspect-[4/5]'}`}>
              <img
                src={src}
                alt={`${p.caption}. ${p.place}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </span>
            <span className="mt-2.5 text-sm font-medium truncate group-hover:text-accent transition-colors">{p.caption}</span>
            <span className="text-[13px] text-faint truncate">{p.place}</span>
          </a>
        );
      })}
    </div>
    <p className="mt-8 text-sub">
      {photoSummary} More on{' '}
      <a href={profiles.pexels} target="_blank" rel="noopener noreferrer" className="link">Pexels</a>{' '}
      and{' '}
      <a href={profiles.photoInstagram} target="_blank" rel="noopener noreferrer" className="link">Instagram</a>.
    </p>
  </Section>
);

export default Photography;
