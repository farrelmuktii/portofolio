# Design brief and tokens

Subject: a finance student's portfolio. Audience: recruiters (30 seconds) and analysts or scholarship committees (5–10 minutes). Primary job: build trust fast, then make contact easy. Character: calm, precise, humane (the "Sage": evidence over claims).

## Concept: the annotated page

The site reads like a carefully annotated analyst note. Claims sit in the main column; the proof sits beside them as numbered notes, the way a good model cites its sources. This is the one bold move, and it lives in the Home hero: the headline is followed by a sentence with superscript references (1, 2, 3) that point to an **Evidence** column of linked numbers. Everything else stays quiet so the evidence carries the page. Sidenotes in case studies repeat the idea at small scale.

## Colour

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--paper` | `#f4f5f2` | `#13171c` | Page. Cool paper, deliberately not cream |
| `--surface` | `#ffffff` | `#1a1f25` | Footer, file rows, placeholders |
| `--ink` | `#1b2026` | `#e7e9ea` | Text |
| `--ink-muted` | `#4f5761` (6.7:1) | `#a7afb8` (8.1:1) | Secondary text |
| `--rule` / `--rule-strong` | `#d9dcd6` / `#858d96` (3.1:1) | `#2d343c` / `#6f7883` (4.0:1) | Dividers / control borders |
| `--accent` | one of the three below | lighter tint of the same | Primary button, links, markers, focus |

Accent options (Panduan v2, 5.1). Contrast measured against paper and with white text on the solid colour:

| Option | Light | White on it | Dark theme tint | On dark paper |
| --- | --- | --- | --- | --- |
| Ink navy | `#1f3a5f` | 11.5:1 | `#9dbde6` | 9.3:1 |
| Forest green (chosen) | `#2a5a3c` | 8.0:1 | `#94c9a5` | 9.6:1 |
| Oxblood | `#6d2330` | 10.9:1 | `#e7a1ab` | 8.6:1 |

Placeholders use a soft yellow highlight (`--tbd-bg`) so unconfirmed content cannot slip into launch unnoticed.

## Type

- **Newsreader** (variable, optical sizes): headlines, case study prose, key numbers. An editorial serif made for reading on screens; gives the "humane" half.
- **Public Sans** (variable): interface, labels, tables. A neutral, government-grade sans with tabular figures; gives the "precise" half.
- Scale ~1.25 from 17 px: 14 / 17 / 20 / 24 / 30 / 44 / 60. Prose measure 38 rem (under 80 characters). Serif prose at 19 px, line-height 1.65.
- No all-caps labels, no single-word accent in headlines.

## Layout

```
Home hero (≥ 56rem)
+-----------------------------------------------+------------------+
| Farrel Mukti Attallah                         | Evidence         |
| I turn financial and public data              | 1 [N]  models →  |
| into decisions people can act on.             | 2 1    OJK dash →|
| Finance student at [university]. I build      | 3 7    regions → |
| valuation models¹, policy dashboards², ...³   | 4 [N]  awards →  |
| [See case studies] [Download CV (PDF)]        |                  |
+-----------------------------------------------+------------------+
Case study
+-----------+---------------------------+-------------+
| TOC       | title, TL;DR, meta        |             |
| (sticky)  | key numbers               |  sidenotes  |
|           | prose blocks 5–11         |  (≥ 80rem)  |
|           | files, credits, next      |             |
+-----------+---------------------------+-------------+
```

Left aligned throughout. Lists of work and awards are ruled editorial indexes, not grids of identical cards.

## Motion

- One orchestrated moment: Evidence notes settle in after load (opacity + 6 px, 420 ms, 60 ms stagger). Reduced motion: opacity only.
- Feedback only otherwise: press `scale(0.97)` 140 ms, colour hover 150 ms, arrow nudge 3 px, theme crossfade via View Transitions, CSS cross-document view transitions.
- Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.

## Self-review against generic defaults

- Rejected cream + terracotta and near-black + acid accent: paper is cool grey-green, accents come from the guide.
- Rejected the "big number + gradient" hero: numbers live as cited notes beside the claim.
- Rejected SaaS card grids: work and awards are ruled indexes; only files and "next" use bordered boxes.
- Numbered markers are used only where the content is genuinely a sequence of references (evidence notes, regions 1–7).

## Redesign, December 2026: "route and working copy"

Farrel judged the first build flat and generated-looking. Two ideas replace the evidence sidebar as the site's signature (analysis: project file `analisis-benchmark/`).

- **A. The route (Home hero).** Indonesia drawn as an ink line (`RouteMap.astro`), a dotted sea-blue route from Depok out to the regions where Farrel taught, and field photos pinned as polaroids. Under 48rem the photos become a swipeable strip. The route draws once on load (1.6 s, the page's one orchestrated moment); reduced motion shows it drawn.
- **B. The working copy (case studies and Home work cards).** Each case study body is a printed sheet with a wide right margin. Pen notes (`PenNote.astro`) and pen circles or underlines (`Circled.astro`, `lib/sketch.ts`) mark the judgement calls. Home shows each piece of work by its one carrying chart (`WorkSketch.astro`) with a pen note.

### Pen layer

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--pen` | `#b2361f` (5.4:1 on paper) | `#ff9d85` (8.9:1) | Annotation only: notes, circles, the signature. Never buttons or links. |
| `--sea` | `#1d5f73` (6.4:1) | `#86c6d6` (9.5:1) | From the Raja Ampat and Banda Neira photos. The route and one data highlight per chart. |
| `--font-hand` | Caveat | | **Stand-in** for Farrel's scanned handwriting. Replace with SVG traces of his own notes when he sends them. |

This bends "one accent colour": forest green stays the only interactive colour; pen and sea carry meaning (a judgement, a place), not decoration.

Other changes: paper is a touch warmer (`#f3f2ec`) with a faint grain; Home headline uses a display step (`--step-6`, up to 100 px); sections differ in shape (sheets, a full-bleed band, a dense ledger) instead of sharing one frame; the separate Home contact block merged into the footer.

Pen-note text is drafted from each case study's own findings. Farrel should rewrite them in his words before launch.
