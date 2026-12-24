import type { ReactNode } from 'react';


interface Props {
  id: string;
  kicker: string;
  title: string;
  children: ReactNode;
}

const Section = ({ id, kicker, title, children }: Props) => (
  <section id={id} className="scroll-mt-16 border-t border-line">
    <div className="max-w-page mx-auto px-5 md:px-8 py-16 md:py-24">
      <p className="kicker mb-3">{kicker}</p>
      <h2 className="display fade text-[2.25rem] md:text-[3.25rem] mb-10 md:mb-14">{title}</h2>
      {children}
    </div>
  </section>
);

export default Section;
