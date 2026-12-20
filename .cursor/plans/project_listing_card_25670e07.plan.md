---
name: Project listing card
overview: "Replace every case study listing card with the reference layout: logo, hex motif, GitHub and live actions, short architecture line, up to three outcome bullets, and technology name chips. Optional card copy lives in the existing case study JSON, with fallbacks when those fields are empty."
todos:
  - id: types
    content: Add optional cardArchitecture and keyOutcomes to both CaseStudy types
    status: completed
  - id: admin
    content: Add Basics fields and emptyStudy defaults for card architecture and key outcomes
    status: completed
  - id: card
    content: Rebuild CaseStudyCard to the reference layout and drop the home full-width span
    status: completed
  - id: verify
    content: Update graphify and check listing cards in light, dark, mobile, and desktop
    status: completed
isProject: false
---

# Project listing card

Replace the case study listing card everywhere it appears: home featured row, category grids, and related studies. Leave [`OverlayCard`](src/components/cards/OverlayCard.tsx) in place. About, philosophy, stats, contact, and the technology library still use it.

Case study pages keep the long architecture paragraph and outcome prose. Only the listing card changes.

## Layout

Rewrite [`CaseStudyCard`](src/features/case-studies/CaseStudyCard.tsx). Same props (`study`, `index`, `className`). Stop using `wide`.

```text
[logo]                          [hex motif]
                                [GitHub] [live]
Title (link to case study)
Summary
ARCHITECTURE
One short line
KEY OUTCOMES
- bullet
- bullet
- bullet
--------------------------------
[React] [Tailwind] [TypeScript]
```

- Surface uses existing card tokens (`bg-card`, border, radius) so light and dark stay one theme. Title and bullets use `text-primary`. The reference mint stays out so it does not fight the electric-blue accent.
- Hex motif is an inline SVG, `aria-hidden`, `pointer-events-none`, primary at low opacity, tucked in the top-right. It shrinks on small screens so it does not cover the title.
- Logo slot uses `study.logo` (else `coverImage`) in a rounded square. If neither exists, show a Lucide `Layers` icon.
- GitHub and live are shadcn `Button` icon links, siblings of the case study `Link`, not nested inside it. GitHub is the first `links` URL on `github.com`. Live is the first other `http(s)` link. Hide a button when that link is missing. `target="_blank"` and `rel="noopener noreferrer"`.
- Title plus the text block link to the case study path. Icon buttons stay separate actions.
- Technology row uses shadcn `Badge` with the technology name only (no logo). Show 4, then `+N`.
- Outcomes are a real `ul`. Labels stay short uppercase, matching the reference.
- Home grid in [`HomePage.tsx`](src/pages/HomePage.tsx) drops `wide` and `featured-card-span`. Every listing card is one column. Grid stays 1 / 2 / 3 columns.

## Card copy

Add optional fields on `CaseStudy` in [`src/types/portfolio.ts`](src/types/portfolio.ts) and the seed twin [`src/content/caseStudies/types.ts`](src/content/caseStudies/types.ts):

- `cardArchitecture?: string`
- `keyOutcomes?: string[]`

No SQL migration. [`caseStudyPayload`](src/services/portfolio-admin.ts) already stores the rest of the study in `case_studies.data` jsonb.

Fallbacks in the card (do not backfill every study):

- Empty `cardArchitecture`: first sentence of `architecture`. If that sentence is long, trim it.
- Empty `keyOutcomes`: first 3 `learnings`.
- Render at most 3 outcome bullets even if more are saved.

## Admin

On the Basics tab in [`AdminCaseStudiesPage.tsx`](src/pages/admin/AdminCaseStudiesPage.tsx), under Summary:

- Input "Card architecture". Hint: one line on listing cards. Empty uses the first sentence of Architecture.
- `StringListField` "Key outcomes". Hint: up to 3 bullets on listing cards. Empty uses the first 3 learnings.

Add both to `emptyStudy`.

## Check

- `graphify update .` after the edits.
- Reuse `http://localhost:8000` if it is already up. Do not start a second Vite.
- Check home, one category grid, and related cards on a case study page. Light and dark. About 375px and about 1280px. Confirm GitHub and live open outward, and the title opens the case study. Confirm a study with empty card fields still shows the fallback line and bullets.
