# Information architecture

**Owner:** Creative direction chat. Implementation adds a route only when it is listed here as
shipping. Decided 2026-12-22 with Joanna; rationale in `docs/design-decisions.md`.

## Routes

| Route | Page | Ships this cycle | Notes |
| --- | --- | --- | --- |
| `/` | Homepage, START YOUR FIRE | **Yes** | `src/pages/index.astro`; six sections below. The hero is the bespoke kinetic intro, `src/campaigns/start-your-fire/KineticHero.astro` (2026-12-22) |
| `/people` | Member directory | **Yes** | Vue directory with search; data in `src/data/members.ts`. Remove the link on "30+ companies" (it pointed at `/building#where-we-go`); render the figure as plain text |
| `/building` | Member projects / ventures | **No** | Built (`src/pages/building.astro`, the looping `ProjectReel`) but not linked from the nav, footer or homepage while the four projects are placeholders. Revisit when `members.ts` has `building` lines and the four project cards are real |
| `/recruitment` | Rush schedule and application | **Yes** (from 2026-12-22) | `src/pages/recruitment.astro`, built on the landing: the kinetic hero stack on the dark field, then `RecruitmentTimeline` (`#rush`) and the application CTA, all from `content.ts`. The nav and footer Recruitment items point here; the homepage's own secondary links still point at `#rush` on the homepage |
| `/design-system` | Token, component and section catalogue | Internal | Not linked from nav. Visual check for shared-layer changes |
| `/explorations` | Nine hero explorations | Internal | Not linked from nav. Design exploration chat's preview route |
| `/foundations/*`, `/directions/*` | Chapter-foundation and whole-site directions | Internal | Not linked from nav. `docs/foundations-explorations.md`, `docs/site-directions.md` |

No other routes. Anything not in this table does not exist.

## Navigation

Nav, left to right: **wordmark → `/`**, **People → `/people`**, **Alumni → `/alumni`**, **Recruitment →
`/recruitment`** (was `/#rush` until the page was built on 2026-12-22), then the CTA button **Apply to SEP → Airtable form**. The CTA appears on every page for the
duration of the campaign, not only on the homepage (every page then passes `navCta`).

Order follows the visitor motivations: belonging (People), then action (Recruitment, Apply).

Footer: Home, People, Alumni, Recruitment (→ `/recruitment`), then the recruitment email. Footer items come from the same
`NAV_ITEMS` list, so removing Building from the nav removes it from the footer.

Implementation note: `Nav.astro` marks the current item with `current.startsWith(item.href)`, so
Recruitment is marked on `/recruitment` and People on `/people`.

## Homepage structure

Event first, then the chapter. Joanna's framing (2026-12-22): the hero advertises the recruitment
event, one section carries the event's timeline, and everything below is the traditional
"what makes us SEP" content. Six sections, three parts.

| Part | # | Section | Question it answers | Section used | Anchor |
| --- | --- | --- | --- | --- | --- |
| The event | 01 | Kinetic hero | What's on, and when? | Bespoke campaign hero `KineticHero.astro`: the reel plays, the locked headline and the four nights with their dates rise over it in held poses, the reel lifts to reveal the orange flyer field; Apply and See schedule last (the "Kinetic intro" from `/explorations`, approved 2026-12-22) | — |
| The event | 02 | Rush schedule | When and where exactly? | `RecruitmentTimeline` (date-first tiles) | `#rush` (target of the hero's "See schedule" and the closing's "See the schedule") |
| What makes us SEP | 03 | Positioning | What makes SEP different? | `EditorialSplit` | `#positioning` |
| What makes us SEP | 04 | Work | What are they building? | `ProjectShowcase` | `#work` |
| What makes us SEP | 05 | Community | Would I belong? | `EditorialSplit` (reversed) | `#community` |
| What makes us SEP | 06 | Final CTA | What do I do now? | `CTA` | `#apply` |

The hero is bespoke to the campaign and lives in `src/campaigns/start-your-fire/`; the shared
`Hero` section is not used on the homepage this cycle. The exploration it was built from, and what it
needed from the shared layer, are in `src/campaigns/start-your-fire/explorations/kinetic/meta.ts` and on
`/explorations#kinetic`. `/recruitment` reuses the same hero with `field="dark"` and no reel.

Approved copy for each section is in `docs/website-copy.md`.

## Content model

Typed data, no CMS. `src/data/types.ts` defines `Action`, `Event`, `Project`, `Feature`;
`src/data/members.ts` defines members (name, class, photo, major, year, role, building, link).
Most member fields are empty today; the explorations' "what they are building" lines depend on
`building` being filled in. `Event.inviteOnly` is used for the Wed and Thu rush events.
