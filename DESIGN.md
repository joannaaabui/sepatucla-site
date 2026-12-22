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
the body at 16px and `-0.01em` tracking. Five steps: `text-display` (`clamp(2.25rem, 5vw, 3.5rem)`,
tracking -0.03em), `text-title` (`clamp(1.75rem, 3.5vw, 3rem)`), `text-statement` (1.625rem),
body, and `text-sm`. A campaign may set its own `--text-display` under `[data-theme]` for its hero.
The `Heading` component decouples level from size so a visual hierarchy never forces a wrong
HTML outline. Hierarchy comes from size and from `muted` against `ink`, never from decoration.

**Spacing and layout.** Tailwind's 4px scale; sections 80px apart, grids 16px apart. One content
container, `max-w-site` (1280px), one reading width, `max-w-prose` (42rem), and one lede width,
`max-w-lede` (34rem). Breakpoints are Tailwind defaults, used mobile-first.

**Shape.** `rounded-sm` 8px for images, `rounded-md` 12px for tiles and wells, `rounded-lg` 16px,
and `rounded-full` for buttons. No borders on tiles, no shadows, no gradients, no underlines
anywhere in the chapter layer. The direction behind these values is Gallery, chosen on 2026-12-22;
see `docs/foundations-explorations.md`.

**Motion.** Three durations (`fast` 120ms, `base` 200ms, `slow` 400ms) and two easings
(`standard`, `emphasized`). `prefers-reduced-motion` collapses every transition and animation
globally, so components never need their own reduced-motion branch.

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
| `Heading` | `level` 1–6 × `size` display/xl/lg/md/sm, `eyebrow` | Level is semantics, size is looks. `display` is the Gallery step at weight 500 |
| `SectionHeader` | — | Heading + subtitle at the top of a section |
| `EventCard` | `card` `row` | `card` is a flat surface-alt tile, 12px radius, title at the statement step; `inviteOnly` is a muted line; `row` is used inside timelines |
| `Media` | `video` `square` `portrait` `wide` | Image via `src`, anything else via slot |
| `MemberCard` | filled / with `role` / placeholder | Vue, shared by directory and sections. 4:5 photo at 8px, no well, no border; name at 600 over one muted line. The directory lays cards in a regular 2 / 3 / 4 grid under a title-step class heading |
| `ProjectReel` | `fit` viewport/parent | Vue. The Building page's looping, scroll-driven list of projects, after auge-xp.com/works: wheel, drag and arrow keys move it, a click jumps, the active title grows to the title step beside the media, a band of ink tracks progress and the text inverts over it. Takes `projects: Project[]`, `title`, `subtitle` |
| `Nav`, `Footer` | — | Rendered once by `Base.astro`. Header: People, Alumni and Recruitment left, wordmark centred, Apply to SEP right (default from `src/data/site.ts`, overridable per campaign), no rule; footer: centred column under the one rule |

Variant pattern: a `base` class string plus a `variants` map keyed by prop. Add a variant by
adding a key. Add a new component only when no variant of an existing one fits.

## Section patterns (`src/sections`)

A section arranges components into a full-width band and takes its content as props or slots.
Pages are lists of sections.

| Section | Content in | Variation |
| --- | --- | --- |
| `Hero` | `title`, `eyebrow`, default slot (lede), `actions` slot, optional `media` slot | `align`, `size`; media slot switches to two columns |
| `EditorialSplit` | `title`, default slot, `media` slot | `reverse` |
| `FeatureGrid` | `items: Feature[]` | `columns` 2/3/4 |
| `RecruitmentTimeline` | `events: Event[]`, default slot for a closing action | — |
| `MemberProfiles` | `members`, `limit`, `moreHref` | — |
| `CTA` | `title`, `body`, `primary`, `secondary` | `tone` plain/accent |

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
