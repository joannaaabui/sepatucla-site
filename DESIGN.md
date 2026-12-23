# Design system — SEP at UCLA

A lightweight system for a site that gets a new recruitment campaign every quarter. The goal is
that each campaign's landing page can look dramatically different while the chapter's pages, nav,
footer and components stay stable and accessible.

## The one rule

**Two layers, hard line between them.**

| Layer | Lives in | Changes | Owns |
| --- | --- | --- | --- |
| Chapter (permanent) | `src/styles`, `src/components`, `src/sections`, `src/layouts`, `src/data` | Rarely, with a check of `/design-system` and every page | Logo, nav, footer, buttons, type, neutrals, spacing, motion, accessibility |
| Campaign (per cycle) | `src/campaigns/<slug>/` and `src/pages/<slug>.astro` | Freely | Theme, copy, dates, bespoke sections, page composition |

A campaign never edits a shared file to get its look. If it needs something the shared layer
cannot do, it builds it inside its own folder. If that thing turns out to be useful for a second
campaign, it is promoted into the shared layer then, not before.

## Foundations

All tokens are in `src/styles/tokens.css`. Tailwind 4 turns them into utilities.

**Primitives** are raw values named by what they are: `ucla-blue`, `neutral-500`, `radius-md`,
`duration-base`. Components do not use color primitives directly.

**Semantic tokens** are named by role and are the only colors components use:

| Token | Utility | Role |
| --- | --- | --- |
| `surface` | `bg-surface` | Page background |
| `surface-alt` | `bg-surface-alt` | Cards, wells, placeholders |
| `ink` | `text-ink` | Body text, borders on emphasis |
| `muted` | `text-muted` | Secondary text |
| `line` | `border-line` | Dividers, card borders |
| `accent` | `bg-accent` | Primary button, timeline marker, focus outline |
| `accent-ink` | `text-accent-ink` | Text on accent |
| `display` | `font-display` | Display headings (defaults to the sans) |

Semantic tokens are declared with `@theme inline` and resolve to runtime CSS variables
(`--surface`, `--ink`, …). That is what makes theming work: a campaign theme sets those variables
under `[data-theme="slug"]` and every utility follows.

**Type.** One family, Geist, self-hosted from `public/fonts/` (variable, 100–900, SIL OFL), with
the body at 16px and `-0.01em` tracking. Six steps, all at weight 500: `text-giant`
(`clamp(3rem, 8vw, 7rem)`, the closing statement only), `text-display` (`clamp(2.5rem, 5.5vw, 4.5rem)`,
tracking -0.03em; a section opens with it), `text-title` (`clamp(1.75rem, 3.5vw, 3rem)`),
`text-statement` (1.625rem; a list row, a lede), body, and `text-sm`. Meta lines (dates, places,
bylines) are 15px muted. A campaign may set its own `--text-display` under `[data-theme]` for its
hero. The `Heading` component decouples level from size so a visual hierarchy never forces a wrong
HTML outline. Hierarchy comes from size and from `muted` against `ink`, never from decoration:
there are no eyebrows, labels or badges above headings anywhere in the chapter layer.

**Spacing and layout.** Tailwind's 4px scale; sections 6rem apart (`--spacing-section`), separated
by whitespace and never by a rule; grids 16px apart, tile grids 2px apart. One content
container, `max-w-site` (1280px), one reading width, `max-w-prose` (42rem), and one lede width,
`max-w-lede` (34rem). Breakpoints are Tailwind defaults, used mobile-first.

**Shape.** `rounded-sm` 8px for images, `rounded-md` 12px for wells (the search field), `rounded-lg`
16px, `rounded-xl` 24px for the page sheet and the curtain opener, and `rounded-full` for buttons; tiles
are square-cornered. No borders on tiles, no shadows,
no gradients, no underlines anywhere in the chapter layer.

**Rules.** A hairline (`border-line`) separates the rows of a list (nights, projects, features) and
the footer from the page. Nothing else carries a rule: not sections, not the header, not cards.

The tokens are Gallery's (`docs/foundations-explorations.md`, 2026-12-22); the scale, the rules, the
tiles and the footer are the second convergence of the site directions (`docs/site-directions.md`).

**Motion.** Three durations (`fast` 120ms, `base` 200ms, `slow` 400ms) and two easings
(`standard`, `emphasized`). `prefers-reduced-motion` collapses every transition and animation
globally, so components never need their own reduced-motion branch.

**Scroll and the exit.** The page is an opaque sheet (`Base.astro`) with `rounded-xl` corners that
lifts off the pinned footer at the end. The homepage opens with the hero pinned at full viewport (`Curtain`, the header floating in the
opener's ink): scrolling covers it with the sheet as it recedes, and following a link to another page plays
the same recession as the exit, the sheet rising on `duration-slow` and `ease-emphasized`. Those are the only scroll- or
navigation-driven moves; sections, rows and tiles arrive as they are. Decided in
`docs/site-directions.md`, "Scroll", and `docs/design-decisions.md`.

**Focus.** One global `:focus-visible` outline in the accent color. Components do not define
their own.

## Components (`src/components`)

Small, stateless, prop-driven. Astro unless the component needs browser interaction, in which
case Vue (today only `MemberDirectory`). A component renders content it is given and never
fetches or knows which campaign it is on.

| Component | Variants | Notes |
| --- | --- | --- |
| `Button` | `primary` `secondary` `ghost` × `sm` `md` `lg`, `disabled` | Pills at weight 500; `secondary` is a surface-alt pill. Renders `<a>` with `href`, else `<button>` |
| `Link` | `default` (weight 500, no underline) `arrow` | `external` adds rel/target |
| `Heading` | `level` 1–6 × `size` giant/display/title/statement/md/sm | Level is semantics, size is looks. No eyebrow prop |
| `SectionHeader` | `size` display/title | Heading (display by default), capped at 20ch of its own size, + one lede line at the lede width, 40px above the content |
| `EventCard` | `tile` (`tone` alt/ink/surface) `row` | `tile`: square-cornered, the day number read off the end of `date` at up to 8rem, the rest of the date and the time under it, the title at the bottom; `inviteOnly` is one more meta phrase. `row`: date, title at the statement step, meta right, in a ruled list |
| `Media` | `video` `square` `portrait` (4:5) `landscape` (4:3) `wide` | Image via `src`, anything else via slot |
| `MemberCard` | filled / with `role` / placeholder | Vue, shared by directory and sections. 4:5 photo at 8px, no well, no border; name at 600 over one muted line. The directory lays cards in a regular 2 / 3 / 4 grid under a title-step class heading |
| `ProjectReel` | `fit` viewport/parent | Vue. The Building page's looping, scroll-driven list of projects, after auge-xp.com/works: wheel, drag and arrow keys move it, a click jumps, the active title grows to the title step beside the media, a band of ink tracks progress and the text inverts over it. Takes `projects: Project[]`, `title`, `subtitle` |
| `Nav` | `sticky` `overlay` | Rendered once by `Base.astro`: Recruitment and People left, wordmark centred, Apply right (default from `src/data/site.ts`, overridable per campaign), no rule. `overlay` (a page with a Curtain) is fixed with no surface, visible once the kinetic intro is done, in the colour the opener lends it as `--nav-ink` / `--nav-ink-on`, until the Curtain removes `data-over` on the exit |
| `Footer` | — | Rendered once by `Base.astro`, pinned beneath the sheet on the alt surface: one row of links (Home, the header's items, then `FOOTER_ITEMS` and `INSTAGRAM` from `src/data/site.ts`), the email and the copyright, then the wordmark at 17vw cut off the bottom of the page (decorative, `aria-hidden`). No rule: the sheet's edge separates them |
| `Curtain` | — | The homepage opener and the way off it: full viewport, pinned; scrolling covers it with the page sheet while it scales to 92%, rounds to `rounded-xl` and dims (`--p`, registered in `tokens.css`), and the overlay header settles as the sheet passes; following a site link plays the same recession as the exit, the sheet rising from the bottom, then the page loads. Use through Base's `curtain` slot with the page in the default slot. An element in it marked `data-curtain-ink` lends the overlay header its live text colour. Under reduced motion the link is simply followed |
| `Band` | — | A full-width `bg-surface-alt` wrapper for one or more sections. Pages alternate surface and surface-alt from section to section so no two neighbours share a ground; the sections inside keep their container and padding. No rule at the edge, no shadow (2026-12-23). |

Variant pattern: a `base` class string plus a `variants` map keyed by prop. Add a variant by
adding a key. Add a new component only when no variant of an existing one fits.

## Section patterns (`src/sections`)

A section arranges components into a full-width band and takes its content as props or slots.
Pages are lists of sections.

| Section | Content in | Variation |
| --- | --- | --- |
| `Hero` | `title`, default slot (lede), `actions` slot, optional `media` slot | `align`, `size` display/giant, `level` 1/2 with `id` for a statement under a bespoke h1; media slot switches to two columns. The chapter pages' opener; the campaign hero is bespoke |
| `EditorialSplit` | `title`, default slot, optional `media` slot, optional `below` slot (full width) | Title left at the display step, copy right at 20px; with `media` the copy sits under the title; `reverse` |
| `FeatureGrid` | `items: Feature[]` | `columns` 2/3/4; each item under a hairline, figure at the title step |
| `RecruitmentTimeline` | `events: Event[]`, default slot (closing line + action, laid out as one row) | `lightTile` alt/surface picks the light tile (surface inside a `Band`); `layout` tiles (two-pixel grid, tones alternating ink / alt) or rows (ruled list) |
| `LogoWall` | `names: string[]`, `title` | The companies members went on to as wordmarks: the chapter's sans, one size and colour, five across (two on a phone), a hairline above each; a statement-sized title with `figure` at its right and `more` as an arrow link. Names come from `alumniCompanies()` in `members.ts`; no logo files (2026-12-23). |
| `MemberProfiles` | `members`, `limit`, `moreHref`, `moreLabel` | Six across (three on a phone); `size` display/statement, `standalone` false to sit inside another section's `below` slot |
| `ProjectShowcase` | `projects: Project[]`, default slot for a link to everything | `layout` rows (numbered, thumbnail, title at the statement step, byline and outcome right) or grid (`columns` 2/4, portrait media) |
| `CTA` | `title`, `body`, `primary`, `secondary`, `note` | `size` giant/display. No well: the statement, the actions and the note beside them, then the footer's rule |

Content types are in `src/data/types.ts`.

## Campaigns (`src/campaigns/<slug>`)

```
src/campaigns/fall-2026/
  theme.css        overrides semantic variables under [data-theme="fall-2026"]
  content.ts       copy, dates, events, links — typed with src/data/types.ts
  PosterHero.astro any bespoke section that exists only for this campaign
src/pages/fall-2026.astro   imports the folder, sets theme="fall-2026" on <Base>, composes sections
```

`src/campaigns/example/` is the template. Copy it to start a cycle.

What a campaign may do: swap every semantic token, pick its own display font, compose shared
sections in any order, add bespoke sections, skip the shared hero entirely.

What it may not do: edit `src/components`, `src/sections`, `src/styles/tokens.css` or `Base.astro`
to get its look. Those changes affect every page and go through the shared layer with a check of
`/design-system`.

## Documentation

`/design-system` renders every token, every component variant and every section with sample
content, plus a block under the example theme. It is not linked from the nav. It is the visual
check for any shared change, and the catalogue a new contributor reads first. When Storybook is
added later, stories replace the component half of this page; the token and section halves stay.

## Decisions and non-decisions

- **Tailwind 4 CSS-first config, no `tailwind.config.js`.** Tokens are CSS, which is what a
  theme needs to override at runtime.
- **No Storybook yet.** The preview route covers inspection for a two-person team. Add Storybook
  when there are enough interactive Vue components to need isolated states.
- **No content collections.** Typed TS modules (`members.ts`, `content.ts`) are simpler for a
  handful of pages and give autocomplete. Revisit if campaigns grow past a few files each.
- **No icon, animation or component library.** Nothing yet needs one.
- **Vue only for interaction.** Astro components are zero-JS; the directory's search and the
  Building reel are the only things that need a framework.
- **A page may be the viewport.** `Base.astro` takes `footer={false}` for a page that fills the window
  under the header and takes the wheel itself (`/building`); every other page keeps the footer.
- **Photos are hotlinked from the old Framer site.** Move them to `public/people/` before the
  Framer site is shut down.
