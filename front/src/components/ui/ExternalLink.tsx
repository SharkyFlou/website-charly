import type { ReactNode } from 'react';
import './ExternalLink.css';

type Props = { href: string; children?: ReactNode };

function ExternalLink({ href, children }: Props) {
  return (
    <a className='link_about' href={href} target='_blank' rel='noreferrer'>
      {children}
    </a>
  );
}

export default ExternalLink;
