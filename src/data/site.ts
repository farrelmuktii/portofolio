/**
 * Single source for personal details used across the site.
 * Sources: CV (3 December 2026) and the Ristek Open Class deck (19 November 2026).
 * Anything in [square brackets] is still unconfirmed and renders highlighted (class "tbd").
 */
export const site = {
  name: 'Farrel Mukti Attallah',
  shortName: 'Farrel',
  /** Hero headline (Panduan v2, 6.1). */
  headline: 'From a spreadsheet in Depok to a classroom in Raja Ampat.',
  /** One-line description for SEO and social cards. */
  description:
    'Farrel Mukti Attallah is a finance student at Universitas Indonesia who values companies, writes policy briefs on financial inclusion, and has taught 800+ students in 7 regions of Indonesia.',
  university: 'Universitas Indonesia',
  cohort: 'Class of 2027',
  city: 'Depok, West Java',
  availability: 'Open to internships, collaboration and relevant professional opportunities.',
  email: 'farrelmukti23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/farrelmuktiattallah',
  github: 'https://github.com/farrelmuktii',
  certificates: 'https://bit.ly/Portofolio_Farrel',
  cv: { path: '/cv.pdf', label: 'Download CV', meta: 'PDF' },
  /**
   * Accent colour. One of: 'navy' (ink navy), 'forest' (forest green), 'oxblood'.
   * Forest green chosen 19 Dec 2026: it fits the ESG, energy and sustainable-finance focus
   * and the field photos. Preview others with ?accent=navy or ?accent=oxblood.
   */
  accent: 'forest' as 'navy' | 'forest' | 'oxblood',
};

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/impact', label: 'Impact' },
  { href: '/awards', label: 'Awards' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
];

/** Home "evidence" notes: every number links to its proof (Panduan v2, 3.1 #2). */
export const evidence = [
  { value: '2', label: 'company valuations, with the model or summary you can open', href: '/work?category=valuation' },
  { value: '30 pts', label: 'gap between sharia finance literacy and use, in my policy brief', href: '/work/sharia-inclusion-brief' },
  { value: '800+', label: 'students taught as a volunteer, across 7 regions of Indonesia', href: '/impact' },
  { value: '33', label: 'competitions entered from 2023 to 2025, 15 of them first places', href: '/awards' },
];

/** Home "ledger" under the hero map: each credential links to where it can be checked. */
export const credentials = [
  { value: '2', label: 'company valuations, each with a model or summary you can open', href: '/work?category=valuation' },
  { value: 'OIKN', label: 'funding and investment intern at the capital-city authority, 2026', href: '/work/oikn-memorandum' },
  { value: '15 of 33', label: 'competitions won outright, 2023 to 2025', href: '/awards' },
  { value: 'Top 3', label: 'Most Inspiring Student of ~3,500 at FEB UI, 2025', href: '/awards' },
];

export const howIWork =
  'I listen first, then plan with the people a decision affects. I use AI to search wider and work faster, and I check every number myself before it goes into a model. Each case study shows its assumptions and what could prove me wrong.';
