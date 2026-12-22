const BEGINNER = 'skill_level_beginner';
const INTERMEDIATE = 'skill_level_intermediate';
const ADVANCED = 'skill_level_advanced';

export type Skill = { src: string; name: string; levelKey: string; suffix: string };

export type SkillsTab = { id: string; labelKey: string; items: Skill[] };

const skill = (logo: string, name: string, levelKey: string, suffix = ''): Skill => ({
  src: `/images/logos/${logo}.webp`,
  name,
  levelKey,
  suffix,
});

export const SKILLS_TABS: SkillsTab[] = [
  {
    id: 'TAB_1',
    labelKey: 'skill_tab_core_lang',
    items: [
      skill('java', 'Java', ADVANCED, ' +'),
      skill('c', 'C', ADVANCED),
      skill('c++', 'C++', INTERMEDIATE, ' +'),
      skill('csharp', 'C#', ADVANCED),
      skill('cobol', 'Cobol', INTERMEDIATE, ' +'),
      skill('python', 'Python', INTERMEDIATE),
      skill('javascript', 'Javascript', INTERMEDIATE),
      skill('html5', 'HTML5', ADVANCED, ' +'),
      skill('css', 'CSS', INTERMEDIATE, ' +'),
      skill('php', 'PHP', INTERMEDIATE),
      skill('uml', 'UML', ADVANCED),
      skill('yaml', 'Yaml', BEGINNER, ' +'),
    ],
  },
  {
    id: 'TAB_2',
    labelKey: 'skill_tab_webdev',
    items: [
      skill('javascript', 'Javascript', INTERMEDIATE),
      skill('html5', 'HTML5', ADVANCED, ' +'),
      skill('css', 'CSS', INTERMEDIATE, ' +'),
      skill('reactjs', 'react.js', INTERMEDIATE),
    ],
  },
  {
    id: 'TAB_3',
    labelKey: 'skill_tab_backend',
    items: [
      skill('php', 'PHP', INTERMEDIATE),
      skill('nodejs', 'node.js', INTERMEDIATE),
      skill('laravel', 'Laravel', BEGINNER, ' +'),
      skill('aspnet', 'ASP.net', INTERMEDIATE),
    ],
  },
  {
    id: 'TAB_4',
    labelKey: 'skill_tab_tools_practices',
    items: [
      skill('git', 'git', ADVANCED),
      skill('bash', 'bash', INTERMEDIATE, ' +'),
      skill('uml', 'UML', ADVANCED),
      skill('junit5', 'Junit5', BEGINNER, ' +'),
      skill('docker', 'Docker', INTERMEDIATE),
      skill('yaml', 'Yaml', BEGINNER, ' +'),
    ],
  },
  {
    id: 'TAB_5',
    labelKey: 'skill_tab_other',
    items: [
      skill('sql', 'SQL', INTERMEDIATE, ' +'),
      skill('unity', 'Unity', INTERMEDIATE, ' +'),
      skill('cassandra', 'Cassandra', BEGINNER),
      skill('mongodb', 'MongoDB', BEGINNER),
      skill('redis', 'Redis', BEGINNER),
    ],
  },
];
