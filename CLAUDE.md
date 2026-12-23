# SEP at UCLA site — conventions

Astro 7 + Tailwind 4 + Vue 3. Static output, deployed by Vercel on every push. Read `DESIGN.md`
before changing anything visual. `AGENTS.md` has the Astro dev-server notes.

## Where things go

- `src/styles/tokens.css` — all design tokens. The only place colors, durations, radii are defined.
- `src/components/` — small, stateless UI pieces. Astro by default; Vue only if it needs browser JS.
- `src/sections/` — full-width page bands built from components. Content comes in as props/slots.
- `src/layouts/Base.astro` — the page shell. Takes `title`, `description`, optional `theme`.
- `src/data/` — shared typed data (`members.ts`) and content types (`types.ts`).
- `src/campaigns/<slug>/` — one folder per recruitment cycle: `theme.css`, `content.ts`, bespoke sections.
- `src/pages/` — routes: `/` (the hero alone), `/about`, `/recruitment`, `/people`, `/alumni` (unlisted); see `docs/information-architecture.md`.
- `src/pages/design-system.astro` — the preview route. Keep it current when adding tokens, variants or sections.
- `src/campaigns/<slug>/explorations/` + `src/pages/explorations.astro` — design explorations. Preview only;
  nothing here is imported by a production page.
- `src/explorations/foundations/` + `src/pages/foundations/` — chapter-foundation directions. Preview only;
  see `docs/foundations-explorations.md`.
- `src/explorations/site/` + `src/pages/directions/` — whole-site directions (two rounds of six). Preview only;
  see `docs/site-directions.md`. The chapter layer is the converged result.
- `docs/` — the shared source of truth between chats: `creative-brief.md`, `website-copy.md`,
  `information-architecture.md`, `design-decisions.md`, `qa-findings.md`.

## Rules

1. **Semantic tokens only in components.** Use `bg-surface`, `text-ink`, `text-muted`, `border-line`,
   `bg-accent`, `text-accent-ink`. Never `bg-neutral-100`, never a hex value, never `bg-ucla-blue`
   directly in a component. If a color is missing, add a semantic token to `tokens.css` first.
2. **Campaign work stays in the campaign folder.** A change under `src/campaigns/<slug>/` or
   `src/pages/<slug>.astro` needs no check of other pages. A change to `src/components`,
   `src/sections`, `src/styles` or `src/layouts` must be checked on `/design-system` and on every
   page that uses the changed thing.
3. **Variant before component.** Extend an existing component with a variant or prop before creating
   a new one. Follow the `base` + `variants` map pattern in `Button.astro`.
4. **No new dependencies without a reason written in the PR.** No icon packs, animation libraries
   or UI kits by default.
5. **Semantic HTML and accessibility are not optional.** Sections have headings and `aria-labelledby`;
   images have `alt` (empty for decorative); interactive elements are real `<a>`/`<button>`; the
   global `:focus-visible` style is the only focus style.
6. **Motion uses the tokens.** `duration-fast|base|slow` and `ease-standard|emphasized`. Reduced
   motion is handled globally; do not add per-component branches.
7. **Content is data.** Copy, dates and lists live in `content.ts` / `members.ts`, not inline in
   markup, so a campaign can be re-run next year by editing one file.
8. **Approved copy comes from `docs/website-copy.md`.** `content.ts` is a transcription of it. Do not
   reword approved or locked copy in code; change the doc first, or ask.

## Working in parallel chats

Several Claude chats may be open on this folder at once, organised by responsibility. Chats do
not share conversation history, so decisions go in files (`docs/`, `DESIGN.md`), not in chat.

| Chat | Responsibility | May edit |
| --- | --- | --- |
| Creative direction | Messaging, information architecture, copy, art direction | `docs/` only |
| Design exploration | Hero variations and interaction prototypes on preview routes | `src/campaigns/<slug>/explorations/`, `src/pages/explorations.astro` |
| Implementation | Production pages, campaign folder, shared components | `src/` except explorations, plus `DESIGN.md` and the design-system route |
| QA | Review the rendered site at mobile and desktop; report, do not fix | `docs/qa-findings.md` only |

- **Start of every chat:** read `CLAUDE.md`, `DESIGN.md` and everything in `docs/`. Say what
  context is missing before starting work.
- **End of a Creative direction session:** record the approved structure, copy and rationale in
  `docs/website-copy.md`, `docs/information-architecture.md` and `docs/design-decisions.md` so
  another chat can implement without this conversation.
- **Implementation** builds from those docs and does not change approved messaging without asking.
- **One writer per file.** Two chats never edit the same file at the same time. If two chats
  must both edit `src/`, give one of them a separate git worktree and review before merging.
- **Do not commit** from a chat that shares this folder unless asked; the user commits.

## Before committing

```
npm run build          # must pass; it also type-checks the Astro frontmatter
```

Then open `/design-system` and the pages you touched in the dev server and look at them at
mobile and desktop widths. Check `git status` and `git diff` so the change is only what you meant.

## Dev server

```
npm run dev            # http://localhost:4321
```

Or use the "astro-dev" entry in `.claude/launch.json` from the Claude desktop app's Browser pane.
