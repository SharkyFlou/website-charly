import { useTranslation } from 'react-i18next';
import Rain from '../components/effects/Rain';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import Career from '../components/sections/Career';
import Contact from '../components/sections/Contact';
import HeroSection from '../components/sections/HeroSection';
import Projects from '../components/sections/Projects';
import Skills from '../components/sections/Skills';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useHashScroll } from '../hooks/useHashScroll';

function HomePage() {
  const { t } = useTranslation();
  useDocumentTitle(t('page_title_home'));
  useHashScroll();

  return (
    <>
      <a className='skip-link' href='#main'>
        {t('skip_to_content')}
      </a>
      <Rain />
      <Navbar />
      <main id='main' tabIndex={-1}>
        <HeroSection />
        <Projects />
        <Career />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
