import { searouteDownloads, ticker } from '../content';

const Hero = () => (
  <section className="overflow-hidden">
    <div className="wrap">
      <div className="relative mt-4 md:mt-2">
        <h1 className="anton text-center whitespace-nowrap text-[34vw] md:text-[min(26vw,390px)] leading-[0.8] tracking-[-0.012em]">
          <span className="block">Mayur</span>{' '}
          <span className="block hollow">Rawte</span>
        </h1>
        <div className="absolute left-1/2 top-1/2 w-[30vw] md:w-[min(23vw,330px)] aspect-[3/4] -translate-x-1/2 -translate-y-1/2 -rotate-[5deg] rounded-full overflow-hidden border-[3px] md:border-[5px] border-night shadow-[0_0_0_3px_theme(colors.zest)]">
          <img
            src="/mayur-portrait.webp"
            alt="Mayur Rawte standing in front of a hedge wall"
            width={368}
            height={460}
            className="w-full h-full object-cover object-[50%_25%] grayscale contrast-125"
          />
        </div>
        <span className="sticker bg-zest left-[57%] top-[15%] rotate-[7deg]">CTO @ Shipthis</span>
        <span className="sticker bg-flame left-[4%] md:left-[22%] top-[58%] -rotate-[8deg]">{searouteDownloads} npm downloads / month</span>
        <span className="sticker bg-bone right-0 md:right-[6%] top-[45%] rotate-[4deg]">Bengaluru</span>
      </div>
      <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 mt-7 md:mt-6 pb-8 text-lg md:text-xl leading-snug">
        <p className="max-w-[24ch]">
          I build <span className="accent text-[1.25em] text-zest">freight software</span> for a living and
          open-source libraries for fun.
        </p>
        <p className="max-w-[32ch] md:justify-self-end md:text-right text-bone/85">
          Founding engineer at Shipthis in 2017. CTO since 2021. Photographer when the laptop is shut.
        </p>
      </div>
    </div>
    <div className="-rotate-[1.2deg] scale-[1.03] bg-zest text-night overflow-hidden whitespace-nowrap py-2.5 mb-6 anton text-[22px] md:text-[30px] tracking-[0.03em]">
      <div className="inline-block animate-marquee hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} aria-hidden={copy > 0}>
            {ticker.map((t) => (
              <span key={t}>{t} ✳ </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
