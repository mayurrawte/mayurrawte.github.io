import { photoSummary, photos, profiles } from '../content';

const Photography = () => (
  <section id="photographs" className="wrap pt-10 md:pt-16 scroll-mt-4">
    <h2 className="label opacity-70 mb-4">Photographs I’ve taken</h2>
    <div className="bento">
      {photos.map((p) => (
        <a
          key={p.id}
          href={`https://www.pexels.com/photo/${p.id}/`}
          target="_blank"
          rel="noopener noreferrer"
          className={`tile bg-coal md:aspect-auto ${p.cell}`}
        >
          <img
            src={`https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${p.w}&h=${p.h}`}
            alt={`${p.caption}. ${p.place}`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover ${p.pos}`}
          />
          <span className="pill bg-black/70 text-white absolute left-3 bottom-3 max-w-[calc(100%-24px)] overflow-hidden">{p.caption}</span>
        </a>
      ))}
      <div className="tile bg-zest col-span-2 md:col-span-6 md:row-span-2">
        <p className="label opacity-70">On Pexels</p>
        <p className="heavy text-[clamp(1.6rem,2.7vw,2.5rem)] max-w-[20ch]">{photoSummary}</p>
        <p className="flex flex-wrap gap-2">
          <a href={profiles.pexels} target="_blank" rel="noopener noreferrer" className="pill bg-coal text-paper">Pexels <span aria-hidden="true">↗</span></a>
          <a href={profiles.photoInstagram} target="_blank" rel="noopener noreferrer" className="pill bg-coal text-paper">Instagram <span aria-hidden="true">↗</span></a>
        </p>
      </div>
    </div>
  </section>
);

export default Photography;
