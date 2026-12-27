// Single source of truth for every fact shown on the site.
// Version numbers and metrics must never be typed anywhere else.

export type Lang = 'tr' | 'en';

export const SITE = {
  name: 'Rynia Studios',
  origin: 'https://ryniastudios.com.tr',
  slogan: 'Craft over bloat.',
  email: 'ryniastudios@gmail.com',
  themeColor: '#090c0a',
  ogImage: '/og/rynia-studios.jpg',
  paths: { tr: '/', en: '/en/' },
  // Cloudflare Pages redirects *.html, so link to the final URLs.
  privacy: '/studio-privacy',
  cookies: '/cerez-politikasi',
  terms: '/kullanim-kosullari',
} as const;

export const SOCIAL = {
  github: 'https://github.com/Rynia',
  discord: 'https://ryniastudios.com.tr/discord/studio',
  instagram: 'https://www.instagram.com/ryniastudio/',
  x: 'https://x.com/RyniaStudio',
  fiverr: 'https://www.fiverr.com/ryniastudio',
  bionluk: 'https://bionluk.com/ryniaa',
} as const;

export const WIREPULSE = {
  version: '0.7.0',
  downloads: '2,100+',
  contributors: 11,
  testsPassed: 72,
  testsTotal: 72,
  runtimeDependencies: 0,
  command: 'npx wirepulse studio',
  repo: 'https://github.com/Rynia/wirepulse',
  studio: 'https://rynia.github.io/wirepulse/',
  npm: 'https://www.npmjs.com/package/wirepulse',
} as const;

export const CUNDA = {
  name: 'Özmenler Cunda Enginarcısı',
  url: 'https://cunda-enginarcisi.pages.dev',
  imageReduction: 94.9,
  reviews: 21,
} as const;

export const AURELIA = {
  name: 'Aurelia Dental Studio',
  url: '/demos/aurelia/',
} as const;

export interface Contribution {
  repo: string;
  number: number;
  title: string;
  status: 'Open' | 'Merged';
}

// Status read from the GitHub API on `checkedAt`. Update both together.
export const CONTRIBUTIONS: { checkedAt: string; items: Contribution[] } = {
  checkedAt: '2026-12-25',
  items: [
    {
      repo: 'typescript-eslint/typescript-eslint',
      number: 13464,
      title: 'fix(typescript-estree): ignore non-type-aware parses in single-run fallback',
      status: 'Open',
    },
    {
      repo: 'draarivpatel-ui/stillfield',
      number: 24,
      title: "fix(web): keep raw URL filename when bare '%' breaks decodeURIComponent",
      status: 'Merged',
    },
    {
      repo: 'DhanushKenkiri/ctrlwhy',
      number: 5,
      title: 'feat(guard): detect removed dependencies in pom.xml and build.gradle',
      status: 'Merged',
    },
    {
      repo: 'kwitosse/graphspotlight',
      number: 431,
      title: 'feat(examples): add Restore sample button to GEXF example',
      status: 'Merged',
    },
  ],
};
