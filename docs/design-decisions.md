# Design decisions

A log of decisions and their rationale, so any chat can act on them without the conversation
that produced them. Newest first. Architecture decisions for the design system itself (tokens,
two-layer rule, no Storybook, no content collections) are in `DESIGN.md` and are not repeated here.

Add a row when something is decided; move it to Superseded rather than deleting it when it changes.

## Decided

| Date | Decision | Why | Where it lives |
| --- | --- | --- | --- |
| 2026-12-22 | Decisions, copy and the brief live in `docs/`; chats are organised by responsibility with one working area each | Parallel chats do not share history; files are the only shared memory. Prevents two chats editing the same component | `CLAUDE.md`, this folder |
| before 2026-12-22 | Hero explorations are fixed 1440×900 frames, three per audience, on the internal `/explorations` route, each with storytelling, rationale and references | Compare directions at one size with the reasoning beside them instead of across nine chats | `src/campaigns/start-your-fire/explorations/`, `src/pages/explorations.astro` |
| before 2026-12-22 | Homepage is six sections telling one idea, ordered by visitor motivation: aspiration, belonging, action | One narrative rather than a list of features | `content.ts` (HOMEPAGE), `src/pages/index.astro` |
| before 2026-12-22 | Headline and descriptor are locked copy | Campaign identity; every surface says the same thing | `docs/website-copy.md`, `content.ts` |
| before 2026-12-22 | Campaign work stays in `src/campaigns/<slug>/`; shared layer changes need a `/design-system` check | A new campaign every quarter must not erode the chapter's stable components | `DESIGN.md` |

## Open

| Question | Options on the table | Decides | Needed by |
| --- | --- | --- | --- |
| Which hero direction ships | Nine on `/explorations`; the pasted plan suggests refining one strong composition | Joanna, with the Visual design chat | Before Implementation builds the hero |
| Campaign display typeface | Anton (in production), Bebas Neue, Barlow Condensed, Oswald, Archivo Black (explorations) | Creative direction | With the hero |
| Recruitment dates and events | Placeholders from Fall 2026 | Chapter | Before launch |
| `/recruitment` route | Build a page, or point the secondary CTA at `#rush` | Creative direction (IA) | Before launch |
| Photo hosting | Hotlinked from the old Framer site today; move to `public/people/` | Implementation | Before the Framer site is shut down |

## Superseded

_None yet._
