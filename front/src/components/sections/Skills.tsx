import { useTranslation } from 'react-i18next';
import { SKILLS_TABS } from '../../data/skills';
import SlideInOnScroll from '../ui/SlideInOnScroll';
import Tabs from '../ui/Tabs';
import Section from './Section';
import SkillItem from './SkillItem';
import './Skills.css';

function Skills() {
  const { t } = useTranslation();
  const tabs = SKILLS_TABS.map((tab) => ({
    id: tab.id,
    label: t(tab.labelKey),
    content: tab.items.map((item) => (
      <SkillItem
        key={item.name}
        src={item.src}
        name={item.name}
        level={t(item.levelKey) + item.suffix}
      />
    )),
  }));

  return (
    <Section id='skills' title={t('skills_title')} className='skills'>
      <SlideInOnScroll className='skills_container'>
        <Tabs label={t('skills_title')} tabs={tabs} />
      </SlideInOnScroll>
    </Section>
  );
}

export default Skills;
