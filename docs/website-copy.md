
#### Kinetic hero (shipped 2026-12-22)

Joanna approved the "Kinetic intro" exploration as the production hero on 2026-12-22. It carries
only the type stack: the locked headline, the four rush nights from §02 with their dates, and the
action. These rows apply to it; the eyebrow, event line, lede, index and photo rows above are not
in this hero (they stay approved for any hero that has room for them).

| Element | Copy | Status |
| --- | --- | --- |
| Headline | START YOUR FIRE* | Locked line; the star stands in for the full stop in this hero (approved with the cut, 2026-12-22) |
| Nights | Meet the Chapter · Sep 28, Social Night · Sep 29, Professional Night · Sep 30, Coffee Chats · Oct 1 | Approved (the §02 titles and dates, verbatim; each links to `#rush`) |
| Primary button | Apply | Approved. Joanna's decision of 2026-12-22 for this hero: shortened from "Apply to SEP", which stays the label everywhere else |
| Secondary link | See schedule → `#rush` | Approved. Joanna's decision of 2026-12-22 for this hero: shortened from "See the schedule", which stays the label everywhere else |
| Chapter name | SIGMA ETA PI | Approved (Joanna, 2026-12-22): rides after the star in the headline, set like the nights' dates; on a phone it takes its own line under the headline. Placement 3 of the six on `/explorations`. The full name in caps, like the rest of the hero's type; the header keeps "Sigma Eta Pi" |
# Website copy

**Owner:** Creative direction chat. **Rule:** this file is the approved copy. Implementation
transcribes it into `src/campaigns/start-your-fire/content.ts` and never changes wording there
without a matching change here. Text in `[brackets]` is a placeholder, not approved copy.

Status key: **Locked** never changes. **Approved** can change only through Creative direction.
**Placeholder** needs real content and names its owner and date.

Approved 2026-12-22 with Joanna. No Draft rows remain.

## Transcription notes for Implementation (2026-12-22)

What differs from `content.ts` as it stands today. Everything else transcribes as is.

1. Primary CTA label is **Apply** everywhere (shortened from "Apply to SEP" on 2026-12-22): `CAMPAIGN.cta.label` (was "Rush SEP"),
   `HOMEPAGE.navCta.label` (was "Apply now"), and the inline button in the rush section of
   `src/pages/index.astro` (was "Apply now").
2. Secondary CTA label is **See the schedule** everywhere, target `#rush` on the homepage and
   `/#rush` elsewhere: `CAMPAIGN.secondaryCta` (was `/recruitment`), `hero.secondary` (was
   "Explore rush week"), `finalCta.secondary` (was "View rush schedule").
3. Hero lede is rewritten (see 01).
4. Rush events are real (see 02). Events range is **Sep 28 – Oct 1**, not Sep 28 – Oct 2.
5. Community paragraph 3 is supporting line 4 verbatim (see 05).
6. The four project cards stay placeholders until Joanna supplies them; ship with the
   labelled placeholders.
7. The hero is event-first (see 01): eyebrow now ends in "Fall rush", an event line carries the
   dates, and a member index headed "Who's in the room" sits beside the headline. The promise
   line does not appear in the hero.
8. **Transcribed 2026-12-22** (items 1–5) with the kinetic hero build. The hero that shipped is the
   kinetic intro, not the event-first index hero: see "Kinetic hero" under 01. `/recruitment` now
   ships (see Recruitment page below), so the nav item points there; the secondary links on the
   homepage still point at `#rush`.

## Global

| Element | Copy | Status |
| --- | --- | --- |
| Nav CTA | Apply | Approved. Shortened from "Apply to SEP" (Joanna, 2026-12-22) |
| Page title (home) | Start your fire | Approved. `Base.astro` appends " – Sigma Eta Pi at UCLA" |
| Meta description (home) | A professional fraternity at UCLA for people with more than one thing going on. | Approved (positioning line) |
| Footer email | recruitment@sigmaetapi.com | Approved (unchanged from the old site) |

## Homepage

### 01 Hero — who are these people?

| Element | Copy | Status |
| --- | --- | --- |
| Eyebrow | Sigma Eta Pi · UCLA · Fall rush | Approved, not rendered: the kinetic hero is the stack alone (2026-12-22) |
| Headline | START YOUR FIRE. | Locked |
| Descriptor | For people with more than one thing going on. | Locked |
| Event line | Sep 28 – Oct 1 · Applications close Sep 29, 11:30 PM | Approved (assembled from the confirmed dates; day-first keeps it scannable) |
| Lede | UCLA's entrepreneurship fraternity, for founders, musicians, designers and people who haven't decided yet. | Approved (rewritten 2026-12-22; names all three audiences, the last clause is the explorer's permission to start unsure) |
| Corner line | UCLA's co-ed entrepreneurship fraternity | Approved (Joanna, 2026-12-22; rendered bottom-right of the kinetic hero on the homepage and /recruitment, fading in with the action) |
| Primary button | Apply | Approved. Shortened from "Apply to SEP" (Joanna, 2026-12-22) |
| Secondary link | See the schedule → `#rush` | Approved |
| Index heading | Who's in the room | Approved. Rendered in section 05 over the strip of twelve faces, not in the hero (2026-12-22) |
| Index link | Everyone → `/people` | Proposed 2026-12-22 (under the strip of faces) |
| Index rows | [Member name] — [pursuit] · [pursuit], at least eight members | Placeholder. Owner: Joanna. Needed by 2026-12-29. Lives in `members.ts` as `building`, formatted "pursuit · pursuit" |
| Promise line | — | Not in the hero. It leads section 05 only, so the hero stays about the event |
| Photo note | Candid photo behind the headline column, subject low-left, direct flash | Art direction, not copy |

### 02 Rush week — how can I meet them?

| Element | Copy | Status |
| --- | --- | --- |
| Eyebrow | Recruitment · Sep 28 – Oct 1 | Retired 2026-12-22: the chapter layer has no labels above headings (site directions, round 2). The dates are on the tiles |
| Title | Come meet us. | Approved |
| Body | Get to know our people, hear what we've been working on, and see where you might fit in. | Approved |
| Section button | Apply | Approved. Shortened from "Apply to SEP" (Joanna, 2026-12-22) |
| Closing line | Applications close Sep 29, 11:30 PM. | Approved |

Events (Fall 2026, from the chapter's rush announcement of 2026-09-22; all 7–9 PM):

| Day | Date | Title | Time | Location | Dress | Invite only |
| --- | --- | --- | --- | --- | --- | --- |
| Mon | Sep 28 | Meet the Chapter | 7–9 PM | De Neve Auditorium | Casual | No |
| Tue | Sep 29 | Social Night | 7–9 PM | Pauley Pavilion | Casual | No |
| Wed | Sep 30 | Professional Night | 7–9 PM | Bruin Viewpoint Room | Professional | Yes |
| Thu | Oct 1 | Coffee Chats | 7–9 PM | Engineering IV Patio | Casual | Yes |

Status: Approved. The `Event` type has an `inviteOnly` flag and `EventCard` renders a badge for
it; use it for Wed and Thu. Dress code is extra information the type does not carry today; add
it only if Implementation finds it cheap, otherwise leave it out. Applications close on the
Tuesday because Wed and Thu are invite-only.

### 03 Positioning — what makes SEP different?

| Element | Copy | Status |
| --- | --- | --- |
| Title | Get carried away by the things you love. | Approved (supporting line 1) |
| Paragraph 1 | We start companies. We make music. We design clothes, shoot films, write code and pursue ideas simply because we can't stop thinking about them. | Approved |
| Paragraph 2 | SEP brings these people together. | Approved |

### 04 Work — what we're building

| Element | Copy | Status |
| --- | --- | --- |
| Title | What we're building. | Approved |
| Subtitle | Take a look at the things our members are putting into the world. | Approved |
| Projects | Four cards: [name], Founded/Created/Designed/Produced by [member], [outcome] | Placeholder. Owner: Joanna. Needed by 2026-12-29. Ships with labelled placeholders if missed |

### 05 Community — find your people

| Element | Copy | Status |
| --- | --- | --- |
| Title | Find people who make your world bigger. | Approved (supporting line 2) |
| Paragraph 1 | Meet people who bring you into their world and want to take part in yours. | Approved (promise) |
| Paragraph 2 | Get introduced to something you never thought you'd love. Bring someone along to the things you do. | Approved |
| Paragraph 3 | There is still so much you haven't discovered. | Approved (supporting line 4 verbatim; replaces the paraphrase "There's still so much to discover.") |

### 06 Final CTA

| Element | Copy | Status |
| --- | --- | --- |
| Title | Start somewhere. | Approved |
| Body | Whether you're pursuing something you love or still figuring out what that is, we'd love to meet you. | Approved |
| Primary button | Apply | Approved. Shortened from "Apply to SEP" (Joanna, 2026-12-22) |
| Secondary link | See the schedule → `#rush` | Approved |
| Closing line | Applications close Sep 29, 11:30 PM. | Approved |

## Recruitment page

`/recruitment` ships from 2026-12-22 (see `docs/information-architecture.md`). It has no copy of
its own: the page title **Recruitment** opens it with the dates line as its lede and **Apply**, then
§02 Rush week and §06 Final CTA as written. The dates line doubles as the meta description: "Rush
week Sep 28 – Oct 1. Applications close Sep 29, 11:30 PM." (The kinetic hero stack that opened the
page until later on 2026-12-22 is the homepage's alone now.)

## Why SEP page (`/about`)

`/about` ships from 2026-12-22 (the homepage became the hero alone). Later the same day Joanna made
it the case page, labelled **Why SEP** in the nav (route unchanged; `docs/information-architecture.md`,
"Why us"). §03 Positioning opens it (the headline at the giant step, the two paragraphs as the lede,
the three candids under them), then **What you get**, §04 Work, §05 Community with "Who's in the
room", the index link and the alumni rows (the figure **30+ companies / Alumni destinations**, a link
**Alumni → /alumni**), then **This is for you if…**, and §06 Final CTA as written. Page title
**Why SEP**; the meta description is the positioning line.

The two new sections are proposed copy: the list must be the chapter's own (concrete things, not
professional-development language, which puts the builder off) and the self-portrait must stay an
invitation (the explorer is put off by anything that reads as a bar), with the last line leaving
room for being unsure. Joanna edits the rows; `content.ts` (`ABOUT.whatYouGet`, `ABOUT.forYou`)
follows.

| Row | Copy | Status |
| --- | --- | --- |
| Nav labels | Why SEP · Recruitment · People | Decided 2026-12-22 (Joanna: "About becomes Why SEP") |
| Alumni link | Alumni → /alumni | Proposed 2026-12-22 |
| What you get, heading | What you get. | Proposed 2026-12-22 |
| What you get, 01 | **A room that's already building.** Members who are starting companies, releasing music and shipping products, and who'll show you how they did it. | Proposed 2026-12-22 |
| What you get, 02 | **People who take your side project seriously.** Bring a half-idea to a chapter meeting and leave with a team, a deadline and someone's older sibling's phone number. | Proposed 2026-12-22 |
| What you get, 03 | **Alumni who pick up.** Thirty-plus companies on the other end of an introduction, from founders to the people who hire at them. | Proposed 2026-12-22 |
| What you get, 04 | **A pledge class.** The eight to twelve people you go through it with, and know for the rest of your life. | Proposed 2026-12-22; Joanna confirms the class size |
| What you get, 05 | **A reason to ship.** Pitch nights, demo days and chapter deadlines you would never set for yourself. | Proposed 2026-12-22; Joanna confirms the events exist |
| What you get, 06 | **Somewhere to be on a Thursday.** Dinners, trips and the parties afterwards. A fraternity, not a club. | Proposed 2026-12-22 |
| This is for you if, heading | This is for you if… | Proposed 2026-12-22 |
| This is for you if, lines | You're already making something and want people who'll take it seriously. · You have a half-idea and no team. · You have more than one thing going on and don't want to pick. · You'd rather be in the room than read about it afterwards. · You're not sure yet. That counts. | Proposed 2026-12-22 |

## People page

Copy lives in `src/pages/people.astro` and `src/data/members.ts`. Not yet reviewed for the
campaign; add rows here when it is. One change is required now by the IA decision: the
"30+ companies" figure in the hero must not link to `/building#where-we-go` (no such page this
cycle). Render it as plain text.

## Campaign page (`/start-your-fire`) and the flow figure — DRAFT 2026-12-23, for Joanna's approval

`/start-your-fire` ships from 2026-12-23 (`docs/information-architecture.md`, review of 2026-12-23): the page
about the campaign itself, for the interview. The brief's lines on it are verbatim (`docs/creative-brief.md`:
the concept, the promise, the positioning, the five supporting lines); §02 and §06 close it as written. The
rows below are new and are **Draft** until Joanna approves them; `content.ts` (`CAMPAIGN_PAGE`,
`FLOW_CAPTION`) follows. Facts in them come from the brief, `theme.css`, `KineticHero.astro` and the
chapter's Instagram; nothing claims anything about the chapter that is not in those.

| Row | Copy | Status |
| --- | --- | --- |
| Page title | The campaign | Draft 2026-12-23 |
| Meta description | START YOUR FIRE, Sigma Eta Pi's Fall 2026 recruitment campaign: the idea, the palette, the type and the hero. | Draft 2026-12-23 |
| The idea, title | Passion is contagious. | Draft 2026-12-23 (the first sentence of the brief's concept) |
| The idea, paragraphs | The rest of the concept · the promise · the positioning, verbatim from the brief; then the five supporting lines as a list | Approved lines, draft arrangement |
| The system, title | The system. | Draft 2026-12-23 |
| The system, lede | The palette is sampled from the chapter's five Fall 2026 flyers. The campaign sets Clash Display and Switzer; the chapter's pages stay in Geist. | Draft 2026-12-23 |
| Swatch names | Vermilion · Orange · Amber · Yellow · Burgundy · Brown · Black · Cream, each with the hex `theme.css` renders | Draft 2026-12-23 |
| The field | **The flyer field** · #F6A54C to #B16021, the gradient of the chapter's flyers, under film grain | Draft 2026-12-23 |
| The rule, title | Vermilion is never text on the orange field. | Draft 2026-12-23 (the decision of 2026-12-22) |
| The rule, body | The pairing measures 1.75:1, under the 3:1 floor for large text. Text on orange is brown or burgundy; vermilion is for marks only. | Draft 2026-12-23 |
| The rule, tile labels | Brown · Text / Burgundy · Text / Vermilion · Marks only | Draft 2026-12-23 |
| Type specimens | **Clash Display Bold**, The headline and the nights / **Switzer Semibold**, The dates, the actions and the corner line / **Geist**, Everything on the chapter's pages | Draft 2026-12-23 |
| The intro, title | The intro. | Draft 2026-12-23 |
| The intro, lede | The reel plays first. It lifts, the orange field rises, and the nights fall into place from the bottom up; the title lands last. | Draft 2026-12-23 |
| The intro, frames | Six stills at 1.65 s · 2.0 s · 2.5 s · 3.3 s · 4.0 s · Settled; alt text "The intro at …" | Draft 2026-12-23 (stills from the PR 15 capture; the hover pass has since moved 1 s earlier) |
| The intro, beats | 0 – 1.6 s The reel plays. The only line on it is SIGMA ETA PI, set like the title. · 1.5 – 2.1 s The name sets off upward in one move; the reel lifts; the orange field rises from the bottom edge and settles. · 1.9 – 3.5 s The stack falls from above the top edge, Coffee Chats first, each line a beat later, the title last. · 2.1 – 3.6 s A scripted hover pass lights each night from the bottom up as it lands. · 4.8 s Apply fades in and the header comes back. | Draft 2026-12-23 (from `KineticHero.astro`'s CONFIG) |
| The intro, link | See it live → `/` | Draft 2026-12-23 |
| Instagram, title | On @sepatucla. | Draft 2026-12-23 |
| Instagram, lede | The campaign ran on the chapter's Instagram: the rush announcement on Sep 22, the reel on Sep 26. | Draft 2026-12-23 |
| Instagram, posts | Sep 22 **Rush announcement** → instagram.com/p/DdnC-g5GLq1 · Sep 26 **Campaign reel** → instagram.com/p/Ddw7RumSZve · each with Open →; then @sepatucla → instagram.com/sepatucla | Draft 2026-12-23 |
| Flow figure, sentence (homepage and Recruitment) | Come to the open nights, then apply by Sep 29, 11:30 PM. Wednesday and Thursday are by invitation. | Draft 2026-12-23 (the funnel from the IA decision of 2026-12-23) |
| Flow figure, labels | The nights' day, date and title from §02; "Invite only"; "Applications close Sep 29, 11:30 PM" | Approved (§02 and §06), reused |
| Wall of companies (homepage), title | Where members went. | Draft 2026-12-23 (replaces the proposed "Alumni destinations · 30+ companies") |
| Wall of companies, figure | "<count> companies", the count from the alumni data; the names are the `company` field of `members.ts` (placeholder until the real list) | Draft 2026-12-23 |
| Wall of companies, link | Alumni → `/alumni` | Approved (People page), reused |
| Footer labels | Alumni · Start Your Fire · Instagram | Draft 2026-12-23 |

**Why SEP page: retired 2026-12-23.** Its sections are the homepage scroll now (`#who`, `#proof`,
`#community`, `#for-you`, `#rush`, `#apply`). What you get is not rendered until Joanna approves the rows;
This is for you if renders as Proposed. The alumni figure and the Alumni and Everyone links render as
written above.
