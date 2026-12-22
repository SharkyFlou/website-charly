import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6';
import SlideInOnScroll from '../ui/SlideInOnScroll';
import './Contact.css';
import Section from './Section';

const EMAIL = 'charly.flu.67.150@gmail.com';

const CONTACT_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/charlyflu',
    Icon: FaLinkedin,
    label: 'in/charlyflu/',
    isExternal: true,
  },
  { name: 'E-mail', href: `mailto:${EMAIL}`, Icon: FaEnvelope, label: EMAIL, isExternal: false },
  {
    name: 'GitHub',
    href: 'https://github.com/SharkyFlou',
    Icon: FaGithub,
    label: 'SharkyFlou',
    isExternal: true,
  },
];

function Contact() {
  const { t } = useTranslation();
  return (
    <Section id='contact' title={t('contact_title')} className='contact'>
      <SlideInOnScroll className='contact_container'>
        {CONTACT_LINKS.map(({ name, href, Icon, label, isExternal }) => (
          <a
            key={href}
            className='contact_item_link'
            href={href}
            aria-label={`${name} : ${label}`}
            {...(isExternal && { target: '_blank', rel: 'noreferrer' })}
          >
            <Icon aria-hidden='true' />
            {label}
          </a>
        ))}
      </SlideInOnScroll>
    </Section>
  );
}

export default Contact;
