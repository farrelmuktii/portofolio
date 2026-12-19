/**
 * One data source for the HTML resume (/resume) and the PDF (/cv.pdf).
 * Source: CV, 3 December 2026. Regenerate the PDF after editing: npm run build && npm run cv
 */
export const resume = {
  headline: 'Investment and financial analysis · Valuation and financial modelling · ESG, energy and sustainable finance',
  summary:
    "Final-year finance student at Universitas Indonesia, named FEB UI's Most Outstanding Student in Scientific Writing (2024) and Top 3 Most Inspiring Student (2025), with 33 competition entries and 15 first places. Interned in Funding and Investment at the Nusantara Capital City Authority (OIKN) and built independent projects on Antam, Alamtri Resources and sharia financial inclusion. Taught 800+ students across 7 regions as a volunteer.",
  education: [
    {
      school: 'Universitas Indonesia, Depok',
      degree: 'Bachelor of Management, concentration in Finance',
      dates: 'Jun 2022 – Aug 2027 (expected)',
      notes: ['GPA: Very Satisfactory', 'Karya Salemba Empat (KSE) merit-based scholarship'],
    },
  ],
  projects: [
    { name: 'Antam gold business, investment note', points: ['DCF in Excel with three scenarios; base case about Rp23 trillion. Estimated 24–49% of 2025 profit per gram came from gold price gains on inventory.'] },
    { name: 'Alamtri Resources (ADRO)', points: ['Integrated model to 2030 with DCF and three scenarios; base case about Rp4,700 per share.'] },
    { name: 'Sharia financial inclusion', points: ['Policy brief (30-point literacy–inclusion gap), interactive data project and 6 regulatory explainers. Self-initiated independent work.'] },
  ],
  experience: [
    {
      org: 'Otorita Ibu Kota Nusantara (OIKN)',
      role: 'Funding and Investment Intern',
      dates: 'Jul 2026 – Aug 2026',
      points: [
        "Revised OIKN's grant-scheme Information Memorandum from 93 to 154 pages (78 projects, IDR 8.95–9.13 trillion, 200% super tax deduction for corporate contributors), adding ESG branding benefits, decree alignment, benchmarked price estimates and a brochure.",
        "Restructured investor pitch decks and presented the revised memorandum to OIKN's Deputy and Director of Funding and Investment.",
        "Studied Nusantara's forest-city model (75% green space) on Phase 2 site visits, comparing how zoning rules are applied against planned designs.",
      ],
    },
  ],
  leadership: [
    { org: 'World Youth Action, Raja Ampat, Papua', role: 'Coordinator of Education', dates: 'Dec 2024 – Feb 2025', points: ['Led an 8-member team delivering an education programme for ~80 children.'] },
    { org: 'Asa Tanpa Batas, Banda Neira, Maluku', role: 'Coordinator of Education Division', dates: 'May 2025 – Aug 2025', points: ["Led a 15-member team to design and run Sekolah Pulau #5's field programme."] },
    { org: 'CANOPI Indonesia, Depok', role: 'Head of Education Division', dates: 'Aug 2024 – Jan 2025', points: ['Led a 5-member team designing outreach for an AAPG-funded renewable-energy project, reaching ~30 students and 10–15 residents in Sukabumi.'] },
  ],
  awards: [
    "Most Outstanding Student, Scientific Writing, FEB UI (2024); selected from ~3,500 undergraduates",
    'Top 3 Most Inspiring Student, FEB UI (2025)',
    '1st place, International Sustainable Energy Competition by AAPG (2024)',
    '2nd place, ISIC International Essay Competition (2024)',
    'Finalist, IMCC MSS International Business Case Competition (2025)',
    '33 competitions (2023–2025), 15 first places',
  ],
  speaking: [
    'Speaker and mentor: IBEC FEB UI Edu Talk, Kelas Inspirasi, AIESEC Future Leader, Ristek Open Class on Business Partnership and Growth (Fasilkom UI), KOMPEK FEB UI Paper Competition Training (2024–2025).',
  ],
  skills: [
    { group: 'Analysis', items: 'Financial modelling (Excel), investment and financial analysis, regulatory and policy analysis, statistical analysis (STATA)' },
    { group: 'Tools', items: 'Dashboards (HTML/JavaScript), Claude, ChatGPT' },
    { group: 'Certifications', items: 'Finansiologi Financial Modelling; Equity Research Masterclass (KSPM FEB UB); Claude Academy: AI Fluency (2026)' },
  ],
  languages: ['Indonesian (native)', 'English (intermediate; EPT UI passed)'],
};
