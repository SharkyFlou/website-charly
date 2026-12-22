import { useEffect, type ReactNode } from 'react';
import { FaArrowLeft } from 'react-icons/fa6';
import { Link } from 'react-router';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import Preferences from '../ui/Preferences';
import './SimplePage.css';

type Props = {
  backTo: string;
  backLabel: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

// Gabarit des pages secondaires (jeux, confidentialité, page introuvable).
function SimplePage({ backTo, backLabel, title, subtitle, children }: Props) {
  useDocumentTitle(title);
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className='simple-page'>
      <header className='simple-page__topbar'>
        <Link to={backTo} className='back-button'>
          <FaArrowLeft aria-hidden='true' />
          <span>{backLabel}</span>
        </Link>
        <Preferences />
      </header>
      <main className='simple-page__content'>
        <h1 className='simple-page__title'>{title}</h1>
        {subtitle && <p className='simple-page__subtitle'>{subtitle}</p>}
        {children}
      </main>
    </div>
  );
}

export default SimplePage;
