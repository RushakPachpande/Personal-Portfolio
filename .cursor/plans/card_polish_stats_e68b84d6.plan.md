---
name: Card polish stats
overview: Polish the case study listing card for touch size, readable type, and clearer hover, and remove the empty stats band from standard overlay cards that have no stats.
todos:
  - id: no-stats
    content: Hide the overlay stats row when a card has no stats, and collapse that grid track on standard cards
    status: completed
  - id: polish-card
    content: Raise listing-card touch targets, body type, link name, and hover feedback
    status: completed
  - id: verify-ui
    content: Check Engineering Areas and listing cards in light, dark, mobile, and desktop
    status: completed
isProject: false
---

# Card polish and empty stats

## Empty stats band

The selected element is an Engineering Areas card in [`EngineeringAreas.tsx`](src/features/home/EngineeringAreas.tsx). It uses [`OverlayCard`](src/components/cards/OverlayCard.tsx) at `size="standard"` and does not pass `stats`.

[`OverlayCard`](src/components/cards/OverlayCard.tsx) always renders `OverlayCardStats`. On standard cards, [`.overlay-card__bottom`](src/index.css) is a 3-row grid and [`.overlay-card__stats`](src/index.css) is a fixed `2.75rem` track with top and bottom borders. That is the blank bar between the title and the description. Compact and panel sizes already hide it. No current caller passes `stats`.

- Render `OverlayCardStats` only when `stats` has items.
- When it does not, add `overlay-card--no-stats`.
- In [`src/index.css`](src/index.css), make standard cards with that class use two rows: title, then body. Give the body the old stats height so the description moves up and the outer card height stays `22.1rem`. About and Philosophy standard cards lose the same blank bar. Cards that later pass stats keep the stats row.

## Listing card polish

Stay on existing tokens (`bg-card`, `text-primary`, `text-muted-foreground`, `border-border`). No second palette. Structure stays: logo, hex motif, GitHub and live actions, title, summary, architecture, outcomes, chips.

In [`CaseStudyCard.tsx`](src/features/case-studies/CaseStudyCard.tsx):

- Icon links become 44px (`size-11`) with `gap-2` between them. Labels stay on the anchors.
- Summary, architecture line, and outcome text use `text-base leading-relaxed` so body copy is 16px with line-height 1.5. Section labels stay small, medium weight, sentence case (`Architecture`, `Key outcomes`).
- Set the case-study link accessible name from the title (`aria-labelledby` on the heading) so the link is not announced as the full card essay. The text stays visible.
- Hover and press change border and shadow only, about 200ms. No tilt, no scale, no new entrance motion. Existing `Reveal` already respects reduced motion.
- Logo `img` gets `width`, `height`, and `loading="lazy"` so the mark does not shift layout.

## Check

Reuse `http://localhost:8000` if it is already up. Confirm Engineering Areas has no empty bordered band between title and description. Confirm listing cards on home in light and dark, at about 375px and about 1280px: 44px icon targets, 16px body, title still opens the case study, live link still opens outward.
