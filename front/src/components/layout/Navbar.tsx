import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { useNavbarVisibility } from '../../hooks/useNavbarVisibility';
import Preferences from '../ui/Preferences';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', labelKey: 'navbar_home' },
  { to: '/#projects', labelKey: 'navbar_projects' },
  { to: '/#career', labelKey: 'navbar_career' },
  { to: '/#skills', labelKey: 'navbar_skills' },
];

function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isVisible = useNavbarVisibility();

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeMenu();
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className={isVisible || isMenuOpen ? 'navbar' : 'navbar hidden'}>
      <nav className='navbar-container' aria-label={t('navbar_label')}>
        <Link to='/' className='navbar-logo' aria-label={t('navbar_home')} onClick={closeMenu}>
          <img src='/images/logo.webp' alt='' width='45' height='45' />
        </Link>

        <button
          type='button'
          ref={menuButtonRef}
          className={isMenuOpen ? 'menu-icon open' : 'menu-icon'}
          aria-expanded={isMenuOpen}
          aria-controls='nav-menu'
          aria-label={t('navbar_menu')}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id='nav-menu' className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
          {NAV_ITEMS.map(({ to, labelKey }) => (
            <li key={to}>
              <Link to={to} className='nav-link' onClick={closeMenu}>
                {t(labelKey)}
              </Link>
            </li>
          ))}
          <li>
            <Link to='/#contact' className='contact-button' onClick={closeMenu}>
              {t('navbar_contact')}
            </Link>
          </li>
          <li>
            <Preferences />
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
