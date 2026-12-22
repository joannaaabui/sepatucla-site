// Chapter-level links that every page shares. The campaign may pass its own nav action through
// Base.astro's navCta; without one, the header shows APPLY (docs/information-architecture.md: the
// Apply button appears on every page; "Apply to SEP" was shortened on 2026-12-22).
import type { Action } from "./types";

export const APPLY: Action = {
  href: "https://airtable.com/appSnX1iSjVDpRnfu/pagx7m7xtSaUQWM4S/form",
  label: "Apply",
};
