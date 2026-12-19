# CLAUDE.md

Personal portfolio of **Farrel Mukti Attallah**, a finance student. Built with Astro, deployed to GitHub Pages at `https://farrelmuktii.github.io/portofolio/`.

This file summarises *Panduan Website Portofolio v2.0* (11 December 2026). The full guide lives in the project files, not in this repo. Read `docs/design-brief.md` before changing visuals and `docs/style-guide-en.md` before writing any website copy.

## The one job of the site

Make a recruiter or scholarship committee trust Farrel quickly, then know how to contact him. Test every change with: *does this help a visitor understand and trust Farrel faster?*

Two reading speeds:

| Visitor | Time | Needs |
| --- | --- | --- |
| Recruiter / HR (banks, consulting, investment) | ~30 s | Who, field, three strongest proofs, CV, contact |
| Senior analyst / interviewer | 5–10 min | Method, assumptions, key numbers, risks, model files |
| Scholarship committee | 5–10 min | Story, values, impact in 7 regions, verifiable awards |

## Seven core decisions

1. **Curate, don't archive.** 3 case studies on Home, 3–5 on Work.
2. **Every number is checkable.** Home numbers link to proof. Each case study ships its model (XLSX) and report (PDF).
3. **Titles state the finding.** "ANTM looks ~X% undervalued under base-case nickel prices", not "Antam Valuation".
4. **Calm, not busy.** Motion 150–300 ms, one accent colour, no custom cursor, preloader or marquee.
5. **Static first.** SVG charts and static sensitivity tables at launch. DCF slider and scrollytelling come later.
6. **Accessible from day one.** WCAG AA contrast, visible keyboard focus, 44 px touch targets, `prefers-reduced-motion`.
7. **Copy follows the style guide.** Active verbs, specific, no hype. Buttons name what actually happens.

## Site map

Main nav (5 items + CV button): Work, Impact, Awards, About, Resume, [Download CV].

| Page | Route | Stage | Status in repo |
| --- | --- | --- | --- |
| Home | `/` | MVP | Built |
| Work | `/work` (filter: Valuation / Data & Policy / Strategy, `?category=`) | MVP | Built |
| Case study | `/work/[slug]` (13-block template) | MVP | Built: `antam-gold`, `alamtri-adro`, `sharia-inclusion-brief`, `oikn-memorandum` |
| Leadership & Impact | `/impact` (map of 7 regions + list + timeline) | MVP | Built |
| Awards | `/awards` (filters in URL: `?category=&level=&year=`) | MVP | Built |
| About | `/about` | MVP | Built |
| Resume | `/resume` + `/cv.pdf` from one data file | MVP | Built |
| Contact | footer: copy email, LinkedIn, availability, WIB | MVP | Built |
| 404 | `/404` | MVP | Built |
| Quick view, Now, Colophon | `/quick`, `/now`, `/colophon` | v1.5 | Not yet |
| Library, Notes | `/library`, `/notes` | Optional | Not yet. Launch Notes only if writing every 1–2 months |

### Home order
1 Hero (headline, intro, "See case studies" + "Download CV (PDF)", route map with polaroids; see design brief "Redesign, December 2026") → 2 Credentials ledger (4 linked items, `credentials` in site.ts) → 3 Selected work as sheets, each with its carrying chart (`WorkSketch.astro`) → 4 How I work (full-bleed band) → 5 Top awards (dense ledger) → contact lives in the footer.

### Case study template (13 blocks)
Blocks 1–4 serve the recruiter; 5–13 serve the analyst.
1 Title as finding · 2 TL;DR (3 points) · 3 Metadata (role, context, duration, tools, date) · 4 Key numbers (3–5 tiles) · 5 Context and question · 6 Approach (data, model, assumptions table) · 7 Core chart (title as conclusion + text description) · 8 Sensitivity (static WACC × g table) · 9 What it means · 10 Risks and limitations · 11 What I would change · 12 Files (type, size, date) · 13 Credits + next case study.
Blocks 1–4 and 12–13 come from frontmatter (`src/content.config.ts`); 5–11 are `##` sections in the MDX body. Valuation pages show "For educational purposes. Not investment advice." in the footer (`isValuation: true`).

## Features by tier

- **MVP (now):** nav with `aria-current`, sticky TOC with scrollspy, breadcrumb + next case study, skip link, clickable evidence strip, downloadable files, created/updated dates, team credits, key-number tiles, static SVG charts, awards filter, impact map + list, light/dark theme, contrast/focus/alt text, zero JS by default, Open Graph + sitemap + JSON-LD Person, copy-email button, CV at a fixed URL, content collections with Zod, auto deploy + link check.
- **v1.5:** recruiter quick view `/quick`, one-pager PDF, one DCF sensitivity slider (Antam, labelled "illustrative", static table stays as fallback), reading progress, view transitions (CSS one is already on), Pagefind search, `/now`, `/colophon`, EN/ID, auto OG images, skill-to-evidence matrix, verified testimonials, command palette (only with Pagefind and a visible trigger).
- **v2 (optional):** OJK scrollytelling, click-to-load dashboards, model explorer, `?for=consulting` ordering, interactive timeline, very subtle artistic layer (off under reduced motion), visual/a11y checks in CI.
- **Avoid:** preloaders, custom cursors, scroll-jacking, skill percentage bars, typewriter hero, heavy 3D/WebGL, logo/skill marquees, magnetic buttons, glassmorphism, purple gradients, emoji icons, an AI chatbot about Farrel (use a recruiter FAQ instead).

## UI rules (Panduan v2, section 5)

- **Buttons:** primary (solid accent, max one or two per view), secondary (outline, 3:1 border), ghost, text link, icon (40–44 px, needs `aria-label`), segmented. `<a>` for navigation, `<button>` for actions. Classes: `.btn .btn--primary|--secondary|--ghost|--icon`, sizes `--sm` 32 px, default 40 px, `--lg` 48 px; touch targets grow to 44 px on coarse pointers.
- **States:** hover only inside `@media (hover:hover) and (pointer:fine)`, 4–8% shift, no movement. Focus: `outline: 2px solid var(--focus); outline-offset: 2px`. Pressed: `scale(0.97)` 100–160 ms ease-out. Avoid disabled buttons. Loading: fixed width, `aria-busy`. Success: inline "Copied" for 1.5–2 s, announced via `role="status"`.
- **Motion:** press 100–160 ms; tooltip 125–200 ms; dropdown 150–250 ms; modal 200–300 ms from scale 0.96 + opacity 0; colour hover 150 ms; stagger 30–80 ms. Ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`. Never ease-in for UI, never animate from `scale(0)`, never animate keyboard-triggered actions. Reduced motion keeps opacity/colour, drops movement.
- **Labels:** verb first, say the result, sentence case ("Read case study"), name file type and size ("Download CV (PDF, 120 KB)"). No "Submit", "Click here", "Learn more".
- **Components:** key-number tiles use tabular numerals, units and period ("FY2025"), source in a note, no count-up animation. Project rows are one `<a>`. Timelines are `<ol>` with dates, no scroll animations. Tables: right-aligned numbers, `<caption>`, horizontal scroll on mobile. Sidenotes in the margin on wide screens. Prefer inline status over toasts.

## Writing rules (English site copy)

Full guide: `docs/style-guide-en.md` (Lampiran A). Tone: personal portfolio, *personal, confident, understated*. "I" for Farrel, "you" for the visitor. Sentence case everywhere. Explain finance terms on first use, e.g. "WACC (the average cost of the company's funding)". Avoid: revolutionary, the best, cutting-edge, limitless, passionate, innovative solutions.

**Never invent facts.** Anything not confirmed stays in `[square brackets]`, e.g. `[N]`, `[university]`, `[month 2027]`, `~[X]%`. Brackets render highlighted (class `tbd`) in both MDX (via `src/lib/rehype-tbd.mjs`) and data files (via `tbd()` in `src/lib/format.ts`). Before launch, search the repo for `[` placeholders and the `.tbd` highlight should appear nowhere.

Ready microcopy: "Email copied. Paste it into your mail app." / "Couldn't copy. Select the address above instead." / "Showing 6 of [N] awards" / "No awards match these filters. Clear filters to see all [N]." / "This page isn't in the model. Try a case study or go back home." / "Open to internships from [month 2027]. Based in [city] (WIB, UTC+7)." / "For educational purposes. Not investment advice."

## Where things live

```
src/data/site.ts          name, headline, email, links, availability, evidence strip, ACCENT
src/data/resume.ts        single source for /resume and /cv.pdf
src/content/work/*.mdx    case studies (schema in src/content.config.ts)
src/content/awards.json   awards
src/content/regions.json  the 7 regions (lon/lat place the map markers)
src/data/indonesia-map.json  simplified province shapes for the impact map
src/styles/tokens.css     colours, type, spacing, motion
src/styles/global.css     base, buttons, chips, prose, tables, print, reduced motion
public/files/             model and report downloads (FileList reads size from disk; placeholder until a file exists)
public/images/            photos (currently low-res crops from the Ristek Open Class deck; replace with originals)
public/cv.pdf             generated from /resume: `npm run build && npm run cv`
docs/design-brief.md      design tokens and reasoning
```

## Accent colour

One variable: `--accent`. Options: forest green (chosen, Dec 2026), ink navy, oxblood. Change `accent` in `src/data/site.ts`. To preview on the live site, add `?accent=forest` (or `oxblood`, `navy`) to any URL; it sticks while browsing. `?accent=reset` clears it. All three pass WCAG AA in light and dark themes.

## Commands

```
npm install
npm run dev        # http://localhost:4321/portofolio/
npm run build
npm run preview
npm run cv         # after build; needs Playwright (npm i -D playwright && npx playwright install chromium)
```

## Done checklist for any change

- Test at 375, 768 and 1440 px, light and dark.
- Keyboard only: skip link, visible focus, nothing hidden under the sticky header.
- Lighthouse 90+ and no axe violations.
- Copy passes the English checklist: purpose clear fast, specific headline, one idea per paragraph, buttons name the action, no unexplained jargon or hype, consistent terms, scannable on mobile.

## Build order (Panduan v2, section 9)

1. Farrel picks 5 references from the benchmark list (at least one from category A and C).
2. Fill the 13-block template for Antam first.
3. Design brief and tokens (done: `docs/design-brief.md`, `src/styles/tokens.css`).
4. Build MVP features (this skeleton).
5. Test 375/768/1440, Lighthouse 90+, keyboard, 5-second test with 3 people.
6. Launch, then v1.5: quick view, one-pager, Pagefind, view transitions.
7. DCF slider on Antam, then EN/ID, then OJK scrollytelling.
