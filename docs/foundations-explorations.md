# Chapter foundations: research and directions

**Owner:** Foundations chat (the permanent layer: `src/styles`, `src/components`, `src/sections`,
`src/layouts`). **Status:** 2026-12-22, direction chosen: **Gallery** (8). The tokens proposal below was approved
and applied on 2026-12-22 (`src/styles/tokens.css`, `global.css`, Geist in `public/fonts/`); the
component follow-ups are still flagged. Round one (six divergent
directions) and the other two of round two are kept on the internal `/foundations` route for the
record.

## What this is for

The site has two layers (`DESIGN.md`): a permanent chapter layer and a per-cycle campaign layer. The
campaign layer (hero, rush section, theme) is being designed in the Design exploration chat. This
document is about the layer underneath it: the colour roles, type scale, spacing, layout primitives,
navigation and quality rules that every page shares and that a campaign inherits and overrides.

## Constraints

From Joanna, 2026-12-22, and the design quality sheet already in memory:

- **Sans only.** Every face on the site is a sans; the chapter aligns itself with "modern".
- **No stray text.** No captions, labels, timestamps or decorative words in corners. Everything on
  the page is content or navigation.
- **No glows, no shadows, no gradients.** Translucency is allowed as layering (blur over a photo),
  never as lighting.
- **No decorative underlines.** Links are told apart by weight or colour; the only underline on the
  site would be the global focus style.
- **No hover or motion that is not a state change.**
- **No invented content.** Approved copy from `docs/website-copy.md`; real members from
  `members.ts`; bracketed placeholders where the chapter has not supplied data.
- Campaign colour (the flyer orange, vermilion, burgundy) stays in the campaign layer.

## Decision: Gallery

Joanna chose Gallery on 2026-12-22 over Night and Archive. What that means for the three tiers:

**Foundational (the proposal below, changed only through a logged decision):** warm neutrals on
white with a monochrome accent; Geist as the one chapter face; a five-step type scale with tight
tracking on the large steps; a 4px unit, 80px sections, 16px grid gaps; a 1280px container and a
34rem lede width; radii of 8px for images, 12px for tiles, pill buttons; no rules except the
footer's; no borders, shadows, underlines or gradients anywhere in the chapter layer.

**Flexible (decided page by page):** the masonry wall's column counts (2 / 3 / 5 today) and the
aspect-ratio rotation; how many members the homepage shows before View all; the directory as a
display-size roster versus a table once the company fields exist; whether the header's nav stays
left of a centred wordmark on every page or only on the homepage.

**Campaign (unrestricted):** everything under `[data-theme]`: the seven colour variables, the
display face (General Sans), the hero's own type size, the orange field, motifs and bespoke sections.

## Tokens proposal (applied 2026-12-22)

Approved by Joanna and applied as one change. Checked on `/design-system`, `/`, `/people` and
`/explorations` at desktop and 375px: Geist loads from `public/fonts/Geist-Variable.woff2`
(70 KB, from the `geist` npm package 1.10.0, SIL OFL, licence beside it), body tracking is on,
and the chapter display step measures at its new size. One addition the proposal did not list:
the homepage still uses the shared `Hero` section at the display size, so
`src/campaigns/start-your-fire/theme.css` now carries the old display values under its (Superseded 2026-12-22: the homepage is on the foundations and the theme is colour only.)
`[data-theme]` to keep the campaign headline exactly as it was. That override goes when the
bespoke hero replaces the shared section.

| Token | Today | Proposed | Note |
| --- | --- | --- | --- |
| `--font-sans` | system-ui stack | `"Geist", system-ui, -apple-system, "Segoe UI", sans-serif` | Self-hosted variable file in `public/fonts/`, `@font-face` in `tokens.css`, weights 400–600, `font-display: swap`. Geist is SIL OFL; a font file is an asset, not a dependency |
| `--display-font` (`:root`) | system-ui stack | the same Geist stack | The campaign theme overrides it to General Sans, as now |
| `--text-display` | `clamp(2.75rem, 7vw, 5rem)` / 0.95 / -0.02em | `clamp(2.25rem, 5vw, 3.5rem)` / 1.05 / -0.03em | The chapter's display. The campaign hero sets its own size in campaign CSS, so this narrows only the chapter's headings |
| `--text-title` | — | `clamp(1.75rem, 3.5vw, 3rem)` / 1.05 / -0.03em | New step: section headings, company names in the roster |
| `--text-statement` | — | `1.625rem` / 1.15 / -0.02em | New step: lead lines under a heading, tile titles |
| body | Tailwind base, 16px / 1.5 | unchanged, plus `letter-spacing: -0.01em` on `body` in `global.css` | Gallery's body tracking |
| small | Tailwind `text-sm` 14px | `text-[0.9375rem]` where Gallery uses it (names, class, dates); not a new token | Flexible; a token only if three components need it |
| `--radius-sm` | 0.25rem | 0.5rem | Images (8px) |
| `--radius-md` | 0.5rem | 0.75rem | Tiles, wells (12px) |
| `--radius-lg` | 0.75rem | 1rem | Kept for a larger well; nothing uses it after the component changes |
| buttons | `rounded-md` | `rounded-full` (Tailwind's own) | Pill, in `Button.astro` |
| `--container-site` | 1100px | 1280px | Gallery's wrap |
| `--container-prose` | 42rem | unchanged | Long copy |
| `--container-lede` | — | 34rem | New: ledes and statements under a heading |
| `--surface` | #ffffff | unchanged | |
| `--surface-alt` | #f4f4f4 | #F4F4F2 | Warm, off-white tiles |
| `--ink` | #111111 | unchanged | |
| `--muted` | #666666 | #6E6E6A | Warm grey; 5.1:1 on white |
| `--line` | #e3e3e3 | #E6E6E2 | Only the footer rule uses it in Gallery |
| `--accent`, `--accent-ink` | #111111, #ffffff | unchanged | Monochrome: accent is ink |
| motion | fast / base / slow | unchanged | |

What the tokens change touches in the shared layer (from a grep on 2026-12-22): `Heading` size
`display` (the only user of `--text-display`); eight `rounded-*` uses in Button, EventCard,
Media, MemberCard, MemberDirectory and CTA; 24 uses of `max-w-site` or `max-w-prose`. No shadows
anywhere.

## Component follow-ups (each flagged separately, after the tokens land)

These are what Gallery changes in the components, in the order the pages need them. None is part
of the tokens change.

1. **Button** (done 2026-12-22): `rounded-full`, weight 500, heights 2.25rem / 2.5rem / 2.75rem
   for sm / md / lg. `secondary` is the surface-alt pill (Gallery has no bordered button);
   `ghost` stays text-only. Checked on `/design-system`, `/` and `/people`.
2. **Link, Nav, Footer, MemberCard** (done 2026-12-22): no underlines. `Link` default is weight
   500 with a colour change on hover; the nav's current page is weight 600 instead of underlined;
   the footer email and the member-card link change colour on hover. The chapter layer now has no
   underline anywhere except the global focus outline.
3. **MemberCard and the People wall** (done 2026-12-22): photo at `rounded-sm` (8px), name at
   500, role and meta in muted, no border, no dashed placeholder, no hover zoom. A `ratio` prop
   (square, portrait, tall) lets the directory rotate photo shapes; the directory lays each class
   out as a CSS-columns wall (2 / 3 / 5) and the search field is a surface-alt pill. Leadership
   and MemberProfiles keep their single-row grids at the default portrait ratio. Checked on
   `/people` at desktop and 375px.
4. **EventCard** (done 2026-12-22): `card` is a flat surface-alt tile, `rounded-md` (12px), no
   border, no hover; date in muted at the top, title at the statement step pushed to the bottom,
   time, location and entry in muted. "Invite only" is a muted line in both variants; the bordered
   badge is gone from `row` too, which is otherwise unchanged. Checked on `/design-system` and
   the homepage timeline at desktop and 375px.
5. **Media** (done 2026-12-22): `rounded-sm` (8px). The dashed placeholder box stays, because it is
   a labelled stand-in for pending photography, not a design element.
6. **Nav and Footer** (done 2026-12-22, Joanna: "centred wordmark everywhere"): the shared header
   is links left, the "Sigma Eta Pi" wordmark centred, the action right, on every page, with no
   rule under it; below 768px the wordmark and the action share the first row and the links wrap
   underneath. The footer is a centred column under the chapter's one rule: wordmark, links, email,
   copyright. The nav items are the decided People, Recruitment, then the Apply to SEP button, which
   now shows on every page by default (`src/data/site.ts` holds the link; a campaign may pass its
   own through `navCta`). The footer lists Home, People, Recruitment and the email.
7. **Companies roster:** now has a home at `/alumni` (its own nav tab since 2026-12-22) and waits on data. A new section, not a component, once `members.ts` or
   `companies.ts` has company, role, stage and year; the display-size list with a founder avatar
   (direction 8, Companies) is the pattern. Not built ahead of the content.

With 1–6 done, every shared component is on the Gallery foundations. Nothing in `src/sections`
changed except through the components it renders.

## Round 2: Linear, Cosmos, Are.na

Measured on the live sites on 2026-12-22 (computed styles, not screenshots), with the Mobbin
captures of Linear and Cosmos for the product surfaces. Are.na is not on Mobbin.

| | Linear (linear.app) | Cosmos (cosmos.so) | Are.na (are.na) |
| --- | --- | --- | --- |
| Field | #08090A | White | Black marketing site; near-white app |
| Face | Inter Variable | Custom grotesk ("cosmosOracle"), Inter-like | Arial clone ("areal"), system fallback |
| Headings | 56px / 40px at weight 510, -2.2% tracking, line-height 1.1 | 48px / 26px at 500, -3% / -2% tracking, line-height 1 | 19.2px at 400 or 700, no tracking |
| Body | 15px #8A8F98 grey under white headings | 16px warm grey, -2% tracking | 12.5px, white on black |
| Buttons | White pill, 13px | Black pill, 15px at 500 | Grey #E2DFE9 or white, 3px radius, 12.5px bold |
| Rules | 1px hairlines between full-width bands | Almost none; 16px gaps do the work | 1px rules under labels and rows; 1px outlined blocks |
| Nav | Mark and links left, one pill right, on a hairline | Menu left, wordmark centred, Sign up right | Mark and search left, two buttons right; breadcrumb page titles |
| People | Square monochrome portraits in a 4-up grid, name and role | Photographs are the content: masonry wall, 5-up, 8px radius | Outlined square blocks, title inside; Info and View columns on a profile |
| Container | 1400px, text columns much narrower | 1280px, grids edge to edge | About 1100px |

What the three share, and what round two is built on:

- One sans, one or two weights. No serif anywhere except Linear's Method page, which is not the
  system.
- Hierarchy from size and from grey against white or black. Nothing is coloured; the only accent
  is the button, and it is ink.
- One-pixel rules or nothing. No shadows, no gradients, no glows, no underlines.
- Everything flush-left in a wide container, with text columns held to 34 to 40rem.
- Images as plain rectangles: a small radius or none, and a grid gap of 16px.
- A single action in the header, the same on every page.

| # | Direction | Field | Led by | Face | From |
| --- | --- | --- | --- | --- | --- |
| 7 | Night | Near-black #08090A | Big quiet headlines, grey copy, a monochrome team grid | Inter | Linear home, about, team grid |
| 8 | Gallery | White | A wall of photographs; display-size company list; off-white event tiles | Geist | Cosmos home and discover |
| 9 | Archive | Light grey #F3F3F3 | Breadcrumb title, Info and View lists, bordered blocks, 13px Arial | Arial, system | Are.na home, about, profile and channel pages |

Why these three:

7. **Night** is Linear's marketing register rather than its dashboard, which is where round one's
   Studio went wrong: 56px headings at 500, grey paragraphs, air, hairlines between bands, and the
   team grid as the single warm moment. A campaign hero in full colour reads at full strength on it.
   Risk: the most imitated site on the internet; it is distinct only through the photography and
   short copy.
8. **Gallery** is the image-first one, so it is where "human" and "the it fraternity" meet: members
   are the content, shown large and in colour, the way Cosmos shows what people save. The
   display-size company list makes a directory look like a roster rather than a spreadsheet, and the
   off-white tiles carry the rush events (a tile is allowed here because it is the reference's own
   pattern, flat, with no border or shadow). Risk: it needs sixty good photographs, and the centred
   wordmark and the tiles have to be made the chapter's own.
9. **Archive** is Are.na's utility register: no web font, no display scale, bold against regular and
   black against grey, a breadcrumb for the title, an Info and View header, outlined square blocks
   for people, a plain table for companies. It is the most honest answer to "alumni database,
   startup database" and the cheapest to run for years. Risk: it reads as a tool; belonging has to
   come from the photographs in the blocks and from the campaign layer.

Shared across the three, and so the current proposal for the foundations whichever wins: the seven
semantic roles with `accent` equal to `ink`; a monochrome base with no chapter colour, so the
campaign supplies all of it; hierarchy by size and grey; one-pixel rules; one action in the header;
a member tile of photo, name and class; the directory as a table, with Stage and Year dropped below
640px; rush events as a table, tiles or a ruled list.

## Research (round 1)

### Reference sites

| Site | What to take | What to leave |
| --- | --- | --- |
| dwell.au | Warmth from real-life photography on a muted olive/cream field; one idea per screen; generous space | Serif display (sans only); small-caps captions and a clock in the corners; scroll-jacked reveals |
| usclavalab.org | The nav is the information architecture: About, Events, Alumni, Exec Board, Startup Directory. An alumni spotlight and a startup directory are first-class pages | Black-on-black register, bracketed "[ About ]" section labels, serif logotype |
| vestucla.com | Institutional claims made with logos and a single strong blue; a clear "Team" and "Events" structure | Stock-feeling sky imagery; serif headline; everything in rounded cards |
| akpsiucla.org/about | Nothing to take. It is the baseline to differ from: a Framer template, blurred glass header, long paragraphs of history, group photos as filler | Room for differentiation: real people named individually, real companies, real dates, and a system that looks designed rather than templated |
| Runner team page (attached) | Dark olive field; ruled grid; monochrome portraits of equal size; name and role, nothing else. The quietest possible team page | Serif title |
| traced.life | Frosted pill navigation and a translucent product card over a street photograph: glass as a surface, not an effect | Gradient field behind the headline; the pop-up |

### Mobbin patterns (links in the direction pages' sources)

- **Team sections.** Linear (dark, square monochrome portraits in a ruled grid, two lines of text
  each) and Height (a compact list with small avatars) are the two ends of the "people as records"
  idea. Maze and Cake Equity show candid photo clusters with no cards; Collins replaces portraits
  with artwork, which is what a chapter without candid photography has to avoid.
- **Directories.** Varsity's portfolio table (name, sector, one-line description, outbound mark)
  and baked.design's year-grouped list are the honest ways to show a startup directory: a table or a
  list, not a card grid of logos. Exa's data table shows how numbered rows read as product UI.
- **Navigation.** Two families: a plain header on a hairline (Linear, Attio, Maze) and a floating
  pill (traced.life, Readymag). Every reference keeps one action in the header.
- **About sections with real people.** Melius (dark, scattered candid prints) and ElevenLabs (one
  group photograph under a short statement) show the two scales of "human": many small moments, or
  one big room.

## The three tiers

**Foundational: consistent across the site, changed only through a logged decision.**

- Semantic colour roles: `surface`, `surface-alt`, `ink`, `muted`, `line`, `accent`, `accent-ink`.
  Components use only these. (Already the rule; the directions fill in values.)
- One sans family for the chapter, four named type steps (display, title, body, meta) and a body
  size. Level and size stay decoupled (`Heading`).
- A spacing unit (4px or 8px) and a container width. Sections are the only things that set vertical
  rhythm; components do not carry outer margins.
- Navigation: mark, People, Companies, Recruitment, one action button. Same on every page.
- Two record components: the **member row/tile** (photo, name, class) and the **directory row**
  (company, founder, class, stage, year). The company directory is a table on wide screens and a
  list on narrow ones, in every direction.
- The quality rules above, and accessibility (`CLAUDE.md` rule 5).

**Flexible: guidelines that can move as pages get built.**

- Photo ratios and grid counts per breakpoint; how many members a section shows before "View all".
- Table columns for the directory until the chapter decides what it wants to publish.
- Whether the header sticks; whether the nav collapses on mobile or wraps.
- The specimen's exact clamp() values; they are starting points.

**Campaign: unrestricted.**

- The hero and the rush section's composition, the theme's override of every semantic token, the
  display face for campaign headlines, motifs (grain, flame tick, strike strip), bespoke sections.

## Round 1, set aside

Six divergent directions from the first brief, reviewed on 2026-12-22 and not liked. Kept as pages
and in the index for the record.

Each is a full page from the same approved copy and the same real members, so only the system
differs. They diverge on purpose along three axes: light or dark field, photo-led or record-led,
and quiet or loud.

| # | Direction | Field | Led by | Volume | Face | From |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Dwelling | Warm cream | Photos | Quiet | Instrument Sans | dwell.au; Maze, Cake Equity |
| 2 | Registry | Dark olive | Records | Quiet | Geist | Runner; Linear, Varsity |
| 3 | Prospectus | White | Numbers and grid | Medium | Schibsted Grotesk | VEST, read against AKPsi; Exa, Varsity |
| 4 | Poster | White with a gold field | Type | Loud | General Sans | The flyers' confidence; UCLA gold as a field |
| 5 | Studio | Near-black | Tables | Quiet | Inter | Linear, Attio, Height |
| 6 | Glasshouse | Photograph | Panels | Medium | Manrope | traced.life; Pitch |

Why these six and not others:

1. **Dwelling** is the straight answer to "I like how human dwell.au feels" with the serif and the
   corner captions removed. If candid photography arrives, this is the direction that uses it best.
2. **Registry** is the attached screenshot taken seriously as a system: the ruled row is the one
   component everything is built from, and monochrome makes 66 headshots of differing quality read
   as one set. It is the strongest base for the alumni and startup databases.
3. **Prospectus** is professionalism made structural: a hard grid, real counts at display size, one
   institutional blue. It is the closest to VEST and so the one most dependent on rigour.
4. **Poster** is the "premier it fraternity" claim said out loud, using the campaign's own face
   (General Sans) so every season's hero and the permanent pages share one voice. The gold field
   says UCLA without a logo.
5. **Studio** speaks to the builder audience in their own register and makes directories feel
   native: a member is a row, a company is a row, search is expected. The most neutral base for any
   campaign colour.
6. **Glasshouse** is traced.life's glass plus Pitch's photo-first team page: the photograph is the
   surface. Translucency is layering, never lighting. It is the most premium and the most dependent
   on photography that does not exist yet.

Rejected on the way: a serif-led editorial direction (sans only); a card-based "startup landing
page" direction (indistinguishable from VEST and from every YC company); a campaign-coloured
direction (the chapter layer must not quote the orange, or the campaign has nowhere to go).

Each page ends with a **System** block stating its colour roles, type steps, spacing and container
as values, so the specimen is read in situ rather than in a table.

## What all nine agree on

These are the provisional foundations whichever direction wins, and the first proposal for
`tokens.css`:

- The seven semantic roles above; `accent` may equal `ink` (monochrome systems are allowed).
- Four type steps plus a figure style with tabular numerals; body between 14px and 18px.
- Container 1100px (Poster asks for 1200px); 4px or 8px unit; section spacing of 80 to 128px.
- Nav: mark, People, Companies, Recruitment, Apply to SEP. Footer repeats it plus the recruitment
  email.
- Member tile: photo (square or 4:5), name, class. Directory row: company, founder, class, stage,
  year; table above 768px, stacked list below.
- Rush events as a table or ruled list with day, title, time, location and entry (open or invite
  only). This is the seasonal component the foundations must carry; every direction renders the
  real Fall 2026 events with it.
- Radius is per direction (0 in Poster and Prospectus, 2px Dwelling, 4px Studio, 24px Glasshouse);
  it is a token, not a habit.

## Data notes

- `members.ts` holds 66 member records (the decisions log says 81; that count included the class
  and leadership entries). The pages show "66 members".
- The company directory shows real names and classes with `[Company]`, `[Role]`, `[Stage]`,
  `[Year]` placeholders. Zero members have a `building` line today; the directory needs its own
  fields (company, role, stage, year, link) in `members.ts` or a new `companies.ts`.
- "Companies" is in the directions' nav as the future directory route. The decisions log retired
  `/building` for this cycle; the name and route are open.

## Where the files are

- `src/explorations/foundations/shared.ts`: content, nav, events, directory rows, direction metadata.
- `src/explorations/foundations/<Direction>.astro`: one full page per direction, self-contained
  styles, no shared-layer imports except `global.css`.
- `src/explorations/foundations/Frame.astro`: the switcher bar (index, previous, next) and fonts.
- `src/explorations/foundations/Specimen.astro`: the System block.
- `src/pages/foundations/`: the index (grouped by round) and nine thin routes. Internal, `noindex`, not in the nav.
- Fonts load from Google Fonts and Fontshare on these routes only; the chosen face is self-hosted
  when it moves into the shared layer.

## Next

1. The component follow-ups, one at a time, each checked on `/design-system` and the pages that use it.
2. Extract the member tile, directory row and events list as shared components only when the
   People page and the first Companies page both need them.
