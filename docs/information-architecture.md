# Information architecture

**Owner:** Creative direction chat. Implementation adds a route only when it is listed here as
shipping. Decided 2026-12-22 with Joanna; rationale in `docs/design-decisions.md`.

## Routes

| Route | Page | Ships this cycle | Notes |
| --- | --- | --- | --- |
| `/` | Homepage, START YOUR FIRE | **Yes** | `src/pages/index.astro`: the kinetic hero alone, filling the viewport (`KineticHero.astro` in a `Curtain`), the header floating over it. Nothing below it. Following About, Recruitment or People plays the hero's recession under the rising page sheet, then the page loads (decided 2026-12-22, later the same day) |
| `/about` | The chapter, and what it is building | **Yes** (from 2026-12-22) | `src/pages/about.astro`: the approved homepage sections §03 Positioning (as the opener), §04 Work (`#work`, the Building page's job), §05 Community with the faces strip and the alumni figure, §06 Final CTA. All from `content.ts` (`ABOUT`) |
| `/recruitment` | The events and the application | **Yes** (from 2026-12-22) | `src/pages/recruitment.astro`: title and the dates line with the primary action, then `RecruitmentTimeline` (`#rush`) and the application CTA, all from `content.ts`. On the chapter tokens; the kinetic hero is the homepage's alone |
| `/people` | Member directory | **Yes** | Vue directory with search; data in `src/data/members.ts` |
| `/alumni` | Alumni by graduating class | **Yes**, unlisted | `src/pages/alumni.astro`, placeholder roster. Linked from About's community section ("Alumni"), not from the nav |
| `/building` | Member projects as a reel | **No** | Built (`src/pages/building.astro`, the looping `ProjectReel`) and superseded by `/about#work`; not linked anywhere. Remove when the About page's work list is confirmed |
| `/design-system` | Token, component and section catalogue | Internal | Not linked from nav. Visual check for shared-layer changes |
| `/explorations` | Nine hero explorations | Internal | Not linked from nav. Design exploration chat's preview route |
| `/foundations/*`, `/directions/*` | Chapter-foundation and whole-site directions | Internal | Not linked from nav. `docs/foundations-explorations.md`, `docs/site-directions.md` |

No other routes. Anything not in this table does not exist.

## Navigation

Nav (Joanna, 2026-12-22, later the same day): **About → `/about`**, **Recruitment → `/recruitment`**,
**People → `/people`** on the left, the **wordmark → `/`** centred, then the CTA button **Apply →
Airtable form**. The CTA appears on every page for the duration of the campaign (every page passes
`navCta`). Alumni left the nav; it is linked from About.

The wordmark is the only way to the homepage's hero state. From the homepage, About, Recruitment and
People play the hero's recession under the rising page sheet before the page loads (`Curtain.astro`);
on every other page the header is the ordinary sticky one.

Footer: Home, About, Recruitment, People, then the recruitment email. Footer items come from the same
`NAV_ITEMS` list.

Implementation note: `Nav.astro` marks the current item with `current.startsWith(item.href)`, so
Recruitment is marked on `/recruitment` and People on `/people`.

## Homepage structure

From 2026-12-22 (later the same day) the homepage is section 01 alone: the kinetic hero, full
viewport, with the header floating over it. Sections 02 and 06 make the Recruitment page and 03–06
make the About page; the table below records the approved sections and where each now lives.

Joanna's original framing (2026-12-22): the hero advertises the recruitment event, one section
carries the event's timeline, and everything below is the traditional "what makes us SEP" content.

| Part | # | Section | Question it answers | Section used | Anchor |
| --- | --- | --- | --- | --- | --- |
| `/` | 01 | Kinetic hero | What's on, and when? | Bespoke campaign hero `KineticHero.astro`: the reel plays, the locked headline and the four nights with their dates rise over it in held poses, the reel lifts to reveal the orange flyer field; Apply and See schedule last (the "Kinetic intro" from `/explorations`, approved 2026-12-22) | — |
| `/recruitment` | 02 | Rush schedule | When and where exactly? | `RecruitmentTimeline` (date-first tiles) | `/recruitment#rush` (target of the hero's "See schedule" and every "See the schedule") |
| `/about` | 03 | Positioning | What makes SEP different? | `Hero` (giant) with the three candids under it | top of the page |
| `/about` | 04 | Work | What are they building? | `ProjectShowcase` (rows) | `#work` |
| `/about` | 05 | Community | Would I belong? | `EditorialSplit`, the faces strip, the alumni figure and link | `#community` |
| `/about`, `/recruitment` | 06 | Final CTA | What do I do now? | `CTA` | `#apply` |

The hero is bespoke to the campaign and lives in `src/campaigns/start-your-fire/`; the shared
`Hero` section is not used on the homepage this cycle. The exploration it was built from, and what it
needed from the shared layer, are in `src/campaigns/start-your-fire/explorations/kinetic/meta.ts` and on
`/explorations#kinetic`. It appears on the homepage only (the dark-field variant on `/recruitment` was
retired on 2026-12-22).

Approved copy for each section is in `docs/website-copy.md`.

## Content model

Typed data, no CMS. `src/data/types.ts` defines `Action`, `Event`, `Project`, `Feature`;
`src/data/members.ts` defines members (name, class, photo, major, year, role, building, link).
Most member fields are empty today; the explorations' "what they are building" lines depend on
`building` being filled in. `Event.inviteOnly` is used for the Wed and Thu rush events.
