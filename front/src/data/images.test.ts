import { expect, it } from 'vitest';
import { CAREER_ENTRIES } from './career';
import { PROJECTS } from './projects';
import { SKILLS_TABS } from './skills';

const available = Object.keys(import.meta.glob('/public/images/**')).map((path) =>
  path.replace('/public', '')
);

it('ne cite que des images qui existent', () => {
  const used = [
    ...PROJECTS.flatMap((project) => project.slides),
    ...CAREER_ENTRIES.map((entry) => entry.src),
    ...SKILLS_TABS.flatMap((tab) => tab.items.map((item) => item.src)),
  ];
  expect(available.length).toBeGreaterThan(0);
  expect(used.filter((src) => !available.includes(src))).toEqual([]);
});
