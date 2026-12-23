# Site directions: the whole site below the hero

**Owner:** the build chat (2026-12-22). **Status:** round 1 built and converged; round 2 built and
converged (2026-12-22); the converged system is applied to the chapter layer and to `/`, `/recruitment`,
`/people`, `/alumni` and `/design-system`. The directions stay on the internal
`/directions` route for the record. Brief from Joanna: "build the components, call Mobbin and explore 6
directions, converge, and then do it again; I like the website to be more contemporary."

## What this is for

The hero is locked: the kinetic stack (`src/campaigns/start-your-fire/KineticHero.astro`) on the flyer
field, Clash Display and Switzer, the four nights as the stack. What was not decided is everything
under it: how the schedule, the positioning, the work, the people and the closing read on the homepage,
and how the other pages continue that. The Gallery foundations (`docs/foundations-explorations.md`) set
the tokens; this round decides the composition and the component shapes on top of them.

Each direction is the full homepage: the real hero, the approved copy from `content.ts`, every real
member from `members.ts`, the labelled placeholder projects, and four stand-in candids captured from the
chapter's own reel (`public/campaign/start-your-fire/frames/`; the reel's poster frame is black, which is
why earlier explorations showed black photo slots).

## Mobbin references (searched 2026-12-22)

| Need | Finds used |
| --- | --- |
| Schedule | Eventbrite's schedule rows (time column, title, hairline); DICE's event page (large date, venue, one red action); TheyDo and Apollo's dated lists |
| People | Linear's monochrome team grid; Mother Design's people wall; Analogue Agency's ruled team list; ClickUp's wall of faces; Equals's bordered squares |
| Statement | Typeform's community opener; KODE Immersive's scratch lines; Epidemic Sound's split opener |
| Work | MOUTHWASH Studio's filter list and ecosystem grid; Cloudstudio's full-bleed tiles with overlaid titles; Vucko's project row; Büro's tape band |
| About | Savor's two-line "Who we are" on cream; Givingli's manifesto; incident.io's founders' note; Cake Equity's candid row |
| Footer | Legora's wordmark cut off the page; Readymag's flat link columns; folk's hairline footer |

## Round 1: six directions

| # | Direction | Field | What carries the page | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Ledger | white | ruled lists at display size, a name index, the wordmark cut off the footer | **Base of the convergence** |
| 2 | Gallery | white | off-white tiles, a masonry wall, pills; the decided foundations | the control; calm but familiar |
| 3 | Poster | campaign bands | Clash Display at 8vw, a schedule tape, full-bleed fields | a campaign site, not a chapter site; set aside |
| 4 | Night | campaign black | cream on black, big dates, monochrome grid | strong grid, but a hard cut at the fold and tiring to read; set aside |
| 5 | Paper | cream | two-line headlines, two-column copy, air | the most grown-up; too quiet for the "it" claim; the indented second line is kept in mind |
| 6 | Wall | white, full-bleed | two-pixel grids, black date tiles, every face | **the faces wall and the date tiles join the convergence** |

Why Ledger as the base: it is the only direction where the approved "Who's in the room" heading has a
natural home (an index of names), it continues the hero's register (big type, nothing decorative) without
repeating its colour, and the footer wordmark gives the chapter a signature that no logo file is needed
for. Why not Gallery: the tiles and the masonry are the most imitated moves on Mobbin this year and read
as a template. Why Wall's two pieces: the chapter's headshots are consistent enough (campus backdrops,
same crop) that all sixty-seven at once is the strongest proof of "people" on the site, and the date as
the biggest thing on a schedule tile is the clearest reading of the week at a glance.

### Converged system after round 1

- **Field and face:** the Gallery tokens stand (white, warm neutrals, Geist, pills).
- **Rules:** hairlines return to the chapter layer as list separators and section boundaries. They are
  structure, not decoration; no boxes, no wells unless a tile is the content (the schedule tiles).
- **Scale:** the display step grows (to 4rem at desktop) and the closing statement gets a larger step, so
  the page keeps the hero's confidence below the fold.
- **Schedule:** the nights as rows (when / what / where) or as date-first tiles; round 2 decides.
- **People on the homepage:** a faces strip, a name index or the full wall; round 2 decides.
- **Work:** numbered rows with a thumbnail on the homepage; the reel stays on `/building`.
- **Footer:** links row, email, copyright, then the wordmark cut off the page; round 2 tests it against
  the centred column.
- **Header:** the Gallery header (links left, wordmark centred, one action right) or the Ledger header
  (wordmark left, links centred); round 2 decides.

## Round 2: six refinements, one setting each

All six are the same component (`src/explorations/site/Converged.astro`) with different settings of
the six open questions, so the second convergence was decided per question:

| # | Refinement | header | rules | schedule | people | scale | footer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | Quiet | wordmark centred | lists | rows | faces strip | base | column |
| 8 | Ruled | wordmark left | sections | rows | name index | base | wordmark |
| 9 | Big | wordmark centred | lists | rows | faces strip | large | wordmark |
| 10 | Tiled | wordmark centred | none | tiles | every face | base | column |
| 11 | Names | wordmark left | lists | rows | name index | large | column |
| 12 | Hybrid | wordmark centred | lists | tiles | faces strip | large | wordmark |

### Decided (the second convergence, 2026-12-22)

- **Header: wordmark centred, links left, one action right.** The Gallery header stands; the Ledger
  header moved the links to the middle for no gain and lost the decided symmetry.
- **Rules: inside lists only.** A hairline separates rows of a list (nights, projects, names) and the
  footer from the page. Section boundaries are whitespace (6rem). Rules at every boundary (Ruled) turned
  the page into a table; none at all (Tiled) left the lists floating.
- **Schedule: date-first tiles.** The four nights as a two-pixel grid of tiles, the day number the
  largest thing on each, alternating ink and off-white. The hero already lists the nights as text, so the
  rows repeated it in a quieter voice; the tiles give the week a second reading at a glance.
- **People on the homepage: a strip of twelve faces** under the approved "Who's in the room" heading, with
  the link to everyone. The name index (Ruled, Names) is a list of names until the chapter fills in
  what people do; the full wall (Tiled) belongs on `/people`, not between the work and the closing.
- **Scale: large.** The display step goes to 4.5rem at desktop and the closing statement gets its own
  step (7rem). Below a hero of that size the base scale read as a different, smaller site.
- **Footer: the wordmark cut off the page**, under one row of links, the email and the copyright. It is
  the only signature the chapter has that does not need a logo file.

### Applied to the chapter layer

The decided settings are now the shared components (see `DESIGN.md` for the component table and
`docs/design-decisions.md` for the log). In short: `tokens.css` gains `--text-giant` and a larger
display step; `Heading` and `SectionHeader` lose the eyebrow; `EventCard` becomes the date-first
tile (and a plain row); `RecruitmentTimeline` lays the tiles in the two-pixel grid or the rows under
hairlines; `ProjectShowcase` gains the numbered-rows layout; `EditorialSplit` becomes title-left,
copy-right with a full-width `below` slot; `CTA` is the giant closing; `Footer` carries the wordmark.

## Scroll: the page is a sheet (2026-12-22)

Joanna chose 12 (Hybrid) and asked for the kinetic hero to fill the screen and round out as the page
scrolls, with scroll moves that fit Hybrid, the campaign and a contemporary, young site. Mobbin references:

| Reference | What it gave |
| --- | --- |
| Waabi (home) | A full-bleed video opener with the header floating over it, no surface of its own |
| Superpower (footer) | The page as a white sheet with rounded corners over a black band beneath it |
| Oryzo (home) | A full-screen opener that the next section slides over |
| MOUTHWASH Studio, Studio Freight, KOBU, Structured (footers) | The wordmark as the last thing on the page, revealed as the page ends |

Decided: one idea, used twice. The page is an opaque sheet with 1.5rem corners (`--radius-xl`).

- **Top: the Curtain** (`src/components/Curtain.astro`, used through Base's `curtain` slot). The opener
  fills the viewport (`KineticHero fill`) and, since later on 2026-12-22, is the whole homepage. Following
  About, Recruitment or People covers it with the rising sheet while it recedes: scale to 92%, corners to the
  sheet radius, a dim toward ink at 45%; then the page loads on that surface. (It began as a scroll-driven
  recession under the homepage's sections; Joanna then made the homepage the hero alone, so the same move
  became the exit.)
- **The header floats** (`Nav variant="overlay"`): fixed, no surface, in the ink the opener is showing (the
  hero lends its live colour through `data-curtain-ink`: vermilion over the reel, burgundy on the field, so
  the no-vermilion-on-orange rule holds). It settles onto its 85% surface and blur the moment the sheet
  passes under it.
- **Bottom: the footer reveal.** The footer is pinned beneath the sheet on the alt surface; the sheet lifts
  off it at the end of every page, which is how the wordmark arrives. No rule between them: the sheet's
  edge is the separation.
- Nothing else moves on scroll. Rows, tiles and faces arrive as they are; the site directions' restraint
  stands, and the three moves are structural (where the page is), not decorative.
- Reduced motion: the link is simply followed; the footer reveal has no motion of its own.

## Exits: six scroll morphs on Mobbin, three closings for the hero (2026-12-22)

Joanna asked for six scroll-morph examples and three directions for the transition between pages,
especially the closing of the hero. Mobbin holds stills, so each morph is read from its frame.

| # | Reference | The morph |
| --- | --- | --- |
| 1 | Oryzo, hero | The full-bleed image splits along a horizontal seam on "scroll to continue"; the halves part |
| 2 | Readymag, examples | Pages fan out as a tilted stack, each covering the last, as the list scrolls |
| 3 | Phantom, hero | The hero is an inset card with rounded corners inside the page, not full bleed: the state a full hero shrinks to |
| 4 | Glide, hero | A rounded hero card with the page sheet already rising beneath it |
| 5 | metic., studio | Lines converge to a labelled vanishing point; the page is counted ("01/07", "9/15 found") as it scrolls |
| 6 | Doordash Design, packing | One object centred on white with a progress counter at the corner; the scroll morphs the object |
| + | Slack, footer | The surface rolls over the footer on a curved edge; Maze's field dissolves into scattered tiles |

Three directions, each the real homepage with the real links, on `/directions` as round 3
(`src/explorations/site/Exit.astro`; the shipped exit is `Curtain.astro`, the sheet rising while the hero
recedes). All three run --p on the slow token stretched by half; the header settles as before.

| # | Exit | What happens | From |
| --- | --- | --- | --- |
| 13 | Split (`/directions/exit-split`) | The hero tears along a seam at its middle; the next page's surface opens in the gap and widens until the hero is gone | Oryzo (1) |
| 14 | Iris (`/directions/exit-iris`) | The hero contracts to a rounded card, then to a point at the centre, over the next page's surface | metic. (5), Doordash (6), Phantom (3) |
| 15 | Push (`/directions/exit-push`) | A scroll, not a wipe: the sheet rises as if scrolled while the hero drifts up at a third of the speed and dims | Glide (4), Slack |

Open question for Joanna: which exit ships, and whether the exit should run longer than the slow token
(the explorations use 1.5× slow, 600ms; the shipped one uses slow, 400ms).
