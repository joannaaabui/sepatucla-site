// Chapter-level links that every page shares. The campaign may pass its own nav action through
// Base.astro's navCta; without one, the header shows APPLY (docs/information-architecture.md: the
// Apply to SEP button appears on every page).
import type { Action } from "./types";

export const APPLY: Action = {
  href: "https://airtable.com/appSnX1iSjVDpRnfu/pagx7m7xtSaUQWM4S/form",
  label: "Apply to SEP",
};
