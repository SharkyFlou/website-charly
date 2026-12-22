export type CareerEntry = {
  id: string;
  src: string;
  // Dimensions de l'image : sa place est réservée, et la page ne saute pas quand elle arrive.
  width: number;
  height: number;
  altKey: string;
  // La phrase traduite contient une balise par lien : "au <cnam>CNAM</cnam>".
  textKey: string;
  links?: Record<string, string>;
  yearStart: number;
  yearEnd?: number | 'today';
  side: 'left' | 'right';
  // Masquée tant que le visiteur n'a pas cliqué sur « Voir plus ».
  isOld?: boolean;
};

export const CAREER_ENTRIES: CareerEntry[] = [
  {
    id: 'eid',
    src: '/images/career/eid.webp',
    width: 600,
    height: 418,
    altKey: 'career_eid_alt',
    textKey: 'career_eid',
    links: {
      cnam: 'https://www.cnam-grandest.fr/formations/ing3400a/',
      eid: 'https://www.e-i.com/fr/index.html',
    },
    yearStart: 2024,
    yearEnd: 'today',
    side: 'left',
  },
  {
    id: 'cnam',
    src: '/images/career/cnam.webp',
    width: 600,
    height: 450,
    altKey: 'career_cnam_alt',
    textKey: 'career_cnam',
    links: { cnam: 'https://www.cnam-grandest.fr/formations/ing3400a/' },
    yearStart: 2024,
    yearEnd: 'today',
    side: 'right',
  },
  {
    id: 'abas',
    src: '/images/career/abas-forterro.webp',
    width: 600,
    height: 435,
    altKey: 'career_abas_alt',
    textKey: 'career_abas',
    links: { abas: 'https://abas-bs.com/fr' },
    yearStart: 2023,
    yearEnd: 2024,
    side: 'left',
  },
  {
    id: 'iut-2023',
    src: '/images/career/iut-robert-schuman-2022.webp',
    width: 600,
    height: 338,
    altKey: 'career_iut_2023_alt',
    textKey: 'career_iut_2023',
    links: { iut: 'https://iutrs.unistra.fr' },
    yearStart: 2023,
    yearEnd: 2024,
    side: 'right',
  },
  {
    id: 'hindserhof',
    src: '/images/career/hindserhof.webp',
    width: 600,
    height: 400,
    altKey: 'career_hindserhof_alt',
    textKey: 'career_hindserhof',
    links: { hindserhof: 'https://www.hindserhof.fr' },
    yearStart: 2022,
    yearEnd: 2023,
    side: 'left',
  },
  {
    id: 'mtu',
    src: '/images/career/mtu-campus.webp',
    width: 580,
    height: 360,
    altKey: 'career_mtu_alt',
    textKey: 'career_mtu',
    links: { mtu: 'https://www.mtu.ie' },
    yearStart: 2023,
    side: 'right',
  },
  {
    id: 'iut-2021',
    src: '/images/career/iut-robert-schuman.webp',
    width: 600,
    height: 320,
    altKey: 'career_iut_2021_alt',
    textKey: 'career_iut_2021',
    links: { iut: 'https://iutrs.unistra.fr' },
    yearStart: 2021,
    yearEnd: 2022,
    side: 'left',
  },
  {
    id: 'pizza',
    src: '/images/career/pizza-stella.webp',
    width: 600,
    height: 450,
    altKey: 'career_pizza_alt',
    textKey: 'career_pizza',
    yearStart: 2020,
    side: 'right',
    isOld: true,
  },
  {
    id: 'tabacco',
    src: '/images/career/tabacco-field.webp',
    width: 600,
    height: 307,
    altKey: 'career_tabacco_alt',
    textKey: 'career_tabacco',
    yearStart: 2019,
    side: 'left',
    isOld: true,
  },
  {
    id: 'schwilgue',
    src: '/images/career/lycee-jean-baptiste-schwilgue.webp',
    width: 600,
    height: 450,
    altKey: 'career_schwilgue_alt',
    textKey: 'career_schwilgue',
    links: { schwilgue: 'https://lyc-schwilgue-selestat.site.ac-strasbourg.fr' },
    yearStart: 2019,
    yearEnd: 2021,
    side: 'right',
    isOld: true,
  },
];
