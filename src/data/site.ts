/**
 * Single source for personal details used across the site.
 * Anything in [square brackets] is a placeholder: replace it with checked, real content.
 * Placeholders render with a dotted underline (class "tbd") so none slip into launch.
 */
export const site = {
  name: 'Farrel Mukti Attallah',
  shortName: 'Farrel',
  /** Hero headline (Panduan v2, 6.1). */
  headline: 'I turn financial and public data into decisions people can act on.',
  /** One-line description for SEO and social cards. */
  description:
    'Farrel Mukti Attallah is a finance student who builds valuation models and policy dashboards, and has taught in 7 regions of Indonesia.',
  university: '[university]',
  cohort: '[class of 20XX]',
  city: '[city]',
  availability: 'Open to internships from [month 2027].',
  email: '[name@example.com]',
  linkedin: 'https://www.linkedin.com/in/[handle]',
  github: 'https://github.com/farrelmuktii',
  cv: { path: '/cv.pdf', label: 'Download CV', meta: 'PDF, [size] KB' },
  /**
   * Accent colour. One of: 'navy' (ink navy), 'forest' (forest green), 'oxblood'.
   * Temporary default until Farrel picks one. Preview others with ?accent=forest on any page.
   */
  accent: 'navy' as 'navy' | 'forest' | 'oxblood',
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
  { value: '[N]', label: 'valuation models with files you can open', href: '/work?category=valuation' },
  { value: '1', label: 'OJK financial inclusion dashboard', href: '/work/ojk-inclusion-dashboard' },
  { value: '7', label: 'regions of Indonesia where I taught and led programmes', href: '/impact' },
  { value: '[N]', label: 'awards, each with a certificate link', href: '/awards' },
];

export const howIWork =
  'I start with the question someone needs answered, then build the smallest model that answers it honestly. I write down every assumption, show where the numbers come from, and say what could prove me wrong.';
