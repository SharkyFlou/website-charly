import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import './SlideInOnScroll.css';

type Props = { children: ReactNode; className?: string };

function SlideInOnScroll({ children, className = '' }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const classes = ['slide_in_on_scroll', inView && 'is-visible', className];

  return (
    <div ref={ref} className={classes.filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export default SlideInOnScroll;
