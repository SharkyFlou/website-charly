import type { ReactNode } from 'react';
import SlideInOnScroll from '../ui/SlideInOnScroll';
import './Section.css';

type Props = { id: string; title: string; className: string; children: ReactNode };

// Une section de l'accueil : la barre inclinée, l'ancre du menu et le titre animé.
function Section({ id, title, className, children }: Props) {
  const titleId = `${id}-title`;
  return (
    <>
      <div className={`section_bar bar_${id}`} />
      <section id={id} className={className} aria-labelledby={titleId}>
        <SlideInOnScroll>
          <h2 id={titleId} className='section_title'>
            {title}
          </h2>
        </SlideInOnScroll>
        {children}
      </section>
    </>
  );
}

export default Section;
