/**
 * One data source for the HTML resume (/resume) and the PDF (/cv.pdf).
 * Regenerate the PDF after editing: npm run build && npm run cv
 */
export const resume = {
  summary:
    'Finance student who builds valuation models and policy dashboards, and has taught in 7 regions of Indonesia. [Target role and start date.]',
  education: [
    { school: '[University]', degree: '[Bachelor of ..., Finance]', dates: '[YYYY – YYYY, expected]', notes: ['GPA [X.XX] / 4.00', '[Relevant coursework]'] },
  ],
  experience: [
    {
      org: '[Organisation, e.g. OJK]',
      role: '[Role]',
      dates: '[Mon YYYY – Mon YYYY]',
      points: ['[Built X, which helped Y do Z. Start with a verb, end with the result.]', '[Second point with a number.]'],
    },
    {
      org: '[Organisation]',
      role: '[Role]',
      dates: '[Mon YYYY – Mon YYYY]',
      points: ['[Point]'],
    },
  ],
  leadership: [
    { org: '[Programme]', role: '[Role]', dates: '[YYYY]', points: ['[Taught or led ... in [N] regions, reaching [N] people.]'] },
  ],
  awards: ['[Award, organiser, year]', '[Award, organiser, year]', '[Award, organiser, year]'],
  skills: [
    { group: 'Analysis', items: 'Excel financial modelling, DCF and comparables valuation, [Python]' },
    { group: 'Data and tools', items: 'Power BI, [Tableau], [SQL]' },
  ],
  languages: ['Indonesian (native)', 'English ([level, e.g. IELTS X.X])'],
};
