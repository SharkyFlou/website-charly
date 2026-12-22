export type ProgrammingLanguage = { name: string; link: string };

export const LANGUAGES = {
  java: { name: 'Java', link: 'https://www.java.com/fr/' },
  javaSwing: {
    name: 'JavaSwing',
    link: 'https://docs.oracle.com/javase/6/docs/technotes/guides/swing/',
  },
  sqlite: { name: 'SQLite', link: 'https://www.sqlite.org/index.html' },
  csharp: { name: 'C#', link: 'https://learn.microsoft.com/en-us/dotnet/csharp/' },
  winForm: {
    name: 'WinForm',
    link: 'https://learn.microsoft.com/en-us/dotnet/desktop/winforms/?view=netframeworkdesktop-4.8',
  },
  unity: { name: 'Unity', link: 'https://unity.com' },
  mysql: { name: 'MySQL', link: 'https://www.mysql.com' },
  nodejs: { name: 'Node.js', link: 'https://nodejs.org' },
  react: { name: 'React', link: 'https://fr.reactjs.org' },
  express: { name: 'Express', link: 'https://expressjs.com' },
  javascript: { name: 'JavaScript', link: 'https://developer.mozilla.org/fr/docs/Web/JavaScript' },
  c: { name: 'C', link: 'https://www.open-std.org/jtc1/sc22/wg14/' },
  ncurses: { name: 'ncurses', link: 'https://invisible-island.net/ncurses/' },
  python: { name: 'Python', link: 'https://www.python.org' },
  llama2: { name: 'llama2', link: 'https://llama.meta.com' },
  automatic1111: {
    name: 'automatic-1111',
    link: 'https://github.com/AUTOMATIC1111/stable-diffusion-webui',
  },
  css: { name: 'CSS', link: 'https://developer.mozilla.org/fr/docs/Web/CSS' },
  html: { name: 'HTML', link: 'https://developer.mozilla.org/fr/docs/Web/HTML' },
  kotlin: { name: 'Kotlin', link: 'https://kotlinlang.org' },
  jetpackCompose: {
    name: 'Jetpack Compose',
    link: 'https://developer.android.com/jetpack/compose',
  },
} satisfies Record<string, ProgrammingLanguage>;
