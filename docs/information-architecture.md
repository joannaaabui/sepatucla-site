# Information architecture

**Owner:** Creative direction chat. Implementation adds a route only when it is listed here.

## Routes

| Route | Page | Status | Notes |
| --- | --- | --- | --- |
| `/` | Homepage, START YOUR FIRE | Built, placeholder content | `src/pages/index.astro`; six sections below |
| `/people` | Member directory | Built | Vue directory with search; data in `src/data/members.ts` |
| `/building` | Member projects / ventures | **In nav, no page** | Linked from Nav and Footer. Build it or drop the link |
| `/recruitment` | Rush schedule and application | **In nav, no page** | Linked from Nav, Footer and the hero's secondary CTA. Build it or point links at `/#rush` |
| `/design-system` | Token, component and section catalogue | Built, internal | Not linked from nav. Visual check for shared-layer changes |
| `/explorations` | Nine hero explorations | Built, internal | Not linked from nav. Design exploration chat's preview route |

## Navigation

Nav (left to right): ΣΗΠ mark → home, Building, Recruitment, People, then a CTA button when the page
passes one (homepage passes "Apply now"). Footer repeats Home plus the nav items and the
recruitment email.

**Decide:** nav order and whether Building ships this cycle. Record in `docs/design-decisions.md`.

## Homepage structure

One idea in six sections. Each answers a visitor's question in the order they ask it.

| # | Section | Question it answers | Shared section used |
| --- | --- | --- | --- |
| 01 | Hero | Who are these people? | `Hero` (or a bespoke campaign hero once a direction is chosen) |
| 02 | Rush week | How can I meet them? | `RecruitmentTimeline`, anchored `#rush` |
| 03 | Positioning | What makes SEP different? | `EditorialSplit` |
| 04 | Work | What are they building? | `ProjectShowcase` |
| 05 | Community | Would I belong? | `EditorialSplit` (reversed) |
| 06 | Final CTA | What do I do now? | `CTA` |

Approved copy for each section is in `docs/website-copy.md`.

## Content model

Typed data, no CMS. `src/data/types.ts` defines `Action`, `Event`, `Project`, `Feature`;
`src/data/members.ts` defines members (name, class, photo, major, year, role, building, link).
Most member fields are empty today; the explorations' "what they are building" lines depend on
`building` being filled in.
