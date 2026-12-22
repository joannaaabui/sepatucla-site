# QA findings

**Owner:** QA chat (write access to this file only). The QA chat reviews the rendered site at
mobile and desktop widths and records what it finds here; it does not edit source. Implementation
picks items up from this list and marks them.

Severity: **Blocker** (wrong, broken or inaccessible), **Should fix**, **Nice to have**.

| # | Date | Page / width | Severity | Finding | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-22 | `/`, all widths | Should fix | `public/campaign/start-your-fire/rush-poster.jpg` is an all-black frame (mean luminance 0), so the hero shows black until the reel plays and wherever the reel cannot. Re-export the poster from a lit frame of `rush.webm` (the frames in `public/campaign/start-your-fire/frames/` were captured from it at 2.9–5.7 s) | Open |
| 2 | 2026-12-22 | build | Nice to have | `npm run build` does not type-check the frontmatter as CLAUDE.md says: `astro check` needs `@astrojs/check` and `typescript`, which are not installed. Add them as dev dependencies (reason: the check CLAUDE.md already relies on) or amend the note | Open |

Status values: Open, In progress, Fixed (with commit), Won't fix (with reason).
