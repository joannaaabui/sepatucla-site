// Chapter-level links that every page shares. The campaign may pass its own nav action through
// Base.astro's navCta; without one, the header shows APPLY (docs/information-architecture.md: the
// Apply button appears on every page; "Apply to SEP" was shortened on 2026-12-22).
import type { Action } from "./types";

export const APPLY: Action = {
  href: "https://airtable.com/appSnX1iSjVDpRnfu/pagx7m7xtSaUQWM4S/form",
  label: "Apply",
};

/** The chapter's Instagram, where the campaign runs and where most visitors come from. */
export const INSTAGRAM: Action = { href: "https://www.instagram.com/sepatucla/", label: "Instagram" };

/** Footer-only destinations, after the header's items (docs/information-architecture.md, 2026-12-23): the
 *  alumni roster and the page about the campaign. Neither is something a visitor needs during rush week, so
 *  neither is in the header. */
export const FOOTER_ITEMS: Action[] = [
  { href: "/alumni", label: "Alumni" },
  { href: "/start-your-fire", label: "Start Your Fire" },
];
