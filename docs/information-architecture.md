# Information architecture

**Owner:** Creative direction chat. Implementation adds a route only when it is listed here as
shipping. Decided 2026-12-22 with Joanna; rationale in `docs/design-decisions.md`.

## Routes

| Route | Page | Ships this cycle | Notes |
| --- | --- | --- | --- |
| `/` | Homepage, START YOUR FIRE | **Yes** | `src/pages/index.astro`: the kinetic hero alone, filling the viewport (`KineticHero.astro` in a `Curtain`), the header floating over it. Nothing below it. Following About, Recruitment or People plays the hero's recession under the rising page sheet, then the page loads (decided 2026-12-22, later the same day) |
| `/about` | Why SEP: the case page | **Yes** (from 2026-12-22) | `src/pages/about.astro`: §03 Positioning (as the opener), What you get (`#get`, a numbered `FeatureGrid`), §04 Work (`#work`, the Building page's job), §05 Community with the faces strip and the alumni figure, This is for you if (`#for-you`), §06 Final CTA. All from `content.ts` (`ABOUT`). Labelled **Why SEP** in the nav since later on 2026-12-22 |
| `/recruitment` | The events and the application | **Yes** (from 2026-12-22) | `src/pages/recruitment.astro`: title and the dates line with the primary action, then `RecruitmentTimeline` (`#rush`) and the application CTA, all from `content.ts`. On the chapter tokens; the kinetic hero is the homepage's alone |
| `/people` | Member directory | **Yes** | Vue directory with search; data in `src/data/members.ts` |
| `/alumni` | Alumni by graduating class | **Yes**, unlisted | `src/pages/alumni.astro`, placeholder roster. Linked from About's community section ("Alumni"), not from the nav |
| `/building` | Member projects as a reel | **No** | Built (`src/pages/building.astro`, the looping `ProjectReel`) and superseded by `/about#work`; not linked anywhere. Remove when the About page's work list is confirmed |
| `/design-system` | Token, component and section catalogue | Internal | Not linked from nav. Visual check for shared-layer changes |
| `/explorations` | Nine hero explorations | Internal | Not linked from nav. Design exploration chat's preview route |
| `/foundations/*`, `/directions/*` | Chapter-foundation and whole-site directions | Internal | Not linked from nav. `docs/foundations-explorations.md`, `docs/site-directions.md` |

No other routes. Anything not in this table does not exist.

## Navigation

Nav (Joanna, 2026-12-22, later the same day; the first label renamed later still): **Why SEP → `/about`**, **Recruitment → `/recruitment`**,
**People → `/people`** on the left, the **wordmark → `/`** centred, then the CTA button **Apply →
Airtable form**. The CTA appears on every page for the duration of the campaign (every page passes
`navCta`). Alumni left the nav; it is linked from About.

The wordmark is the only way to the homepage's hero state. From the homepage, About, Recruitment and
People play the hero's recession under the rising page sheet before the page loads (`Curtain.astro`);
on every other page the header is the ordinary sticky one.

Footer: Home, Why SEP, Recruitment, People, then the recruitment email. Footer items come from the same
`NAV_ITEMS` list.

Implementation note: `Nav.astro` marks the current item with `current.startsWith(item.href)`, so
Recruitment is marked on `/recruitment` and People on `/people`.

## "Why us": the case page (decided 2026-12-22: About becomes Why SEP)

**Decision (Joanna, 2026-12-22, "About becomes Why SEP").** The recommendation below is taken:
`/about` is the case page, labelled **Why SEP** in the nav and the footer, with the two new sections
built from proposed copy (`docs/website-copy.md`, "Why SEP page"). The research that led there:

Joanna asked whether there should be a "Why us" page, against two goals: the business goal is more
*qualified* applications; the user goal is to decide whether the fraternity is worth joining.

**How join and apply pages on Mobbin make the case.** Across careers pages, membership programs and
accelerators the structure is the same five moves, in this order, and the move that produces
*qualified* applicants is the fourth:

| Move | What it answers | Mobbin references |
| --- | --- | --- |
| 1 Why we exist | What is this | Sana careers: "Come and do your life's work", mission paragraph, then "Shared values" as a grid of short bold leads |
| 2 What you get | What's in it for me | A24 membership: a numbered list of eight concrete things beside the join button; Mailchimp & Co "What you get just for joining", four columns; Dropbox "What's in it for you", bold lead + one line each; Faire "Why join?", three reasons |
| 3 Proof | Is it real | Fruitful "Then everything changed.", a grid of members with one quote each; Patreon club captains' quotes directly above Apply; HoneyBook member outcomes as cards; Teachable "Meet some of our members" |
| 4 Who it's for | Should I apply | Wise early careers "Step 1: should I apply?", a bulleted self-portrait of the person they want; Stripe "What does Stripe look for in an Insider?" then Apply; Customer.io "What makes a good partner?"; monday U "Perfect for you if…"; Webflow "Eligibility" tiles then "Sound like you?" with the apply button |
| 5 How and when | What happens next | Faire "It's easy to get started" 01–03; Eventbrite accelerator's selection process as an accordion; Sana's open positions as a plain list |

Nobody on Mobbin runs "About" and "Why us" as two pages: the case is one page, and the company
page is either that page (Sana, Perplexity) or absent.

**Recommendation.** Do not add a fourth nav item. The About page already holds moves 1 and 3
(positioning, the work list, the faces, the alumni figure) and the Apply CTA; it is missing moves 2
and 4, which are the ones that do the persuading and the qualifying. Make About the case page and
label it for the decision the visitor is making:

| Nav | Route | Page |
| --- | --- | --- |
| **Why SEP** | `/about` (route unchanged; the label changes) | The case, in the five moves: Positioning (§03) · **What you get** (new: a numbered list, the A24 pattern) · Work (§04) and the alumni figure as proof, with two or three member quotes if Joanna has them · **Who we look for** (new: "This is for you if…", four to six lines) · Final CTA (§06) |
| Recruitment | `/recruitment` | Unchanged: the dates, the events, Apply (move 5) |
| People | `/people` | Unchanged: the room, which is proof of its own |

The alternative, a fourth item "Why us" beside "About", splits one argument across two pages with
no clear line between them, which is the confusing navigation Joanna flagged today.

**Two constraints on the new sections.** "Who we look for" must read as an invitation, not a bar:
the explorer audience is put off by "anything that reads as a bar to clear" (creative brief), so
it is written as "This is for you if you…", never as criteria, and the last line leaves room for
being unsure. "What you get" must be concrete (names, numbers, things that happen on a Tuesday),
not professional-development language, which puts the builder off.

**Open questions for Joanna.** The copy for both new sections does not exist yet: the list of what
members actually get, and the self-portrait of the member the chapter wants. Both go in
`docs/website-copy.md` when approved, then into `content.ts` (`ABOUT`).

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
