import type { ExplorationMeta } from "../types";

// The chosen direction (Joanna, 2026-12-22): builder 1 "The ledger" merged with enthusiast 1
// "Contributors". One file, responsive with container queries, shown at 1440×900 and 390×844.
export const REFINED: ExplorationMeta = {
  title: "The ledger, refined",
  storytelling:
    "The headline (General Sans Bold, monumental by weight and scale) makes the claim over a candid flash photograph; beside it, a ruled index of real people and the two things each has going on is the receipt.",
  rationale:
    "This is the one composition that serves all three audiences at once. The index is the builder's proof (specific pursuits, real counts), the named individuals are the enthusiast's room of legibly distinct people, and leading with people rather than a stat or a bar is the explorer's invitation. The locked headline stays primary, upright and stacked, with the last word in vermilion so 'FIRE.' is the hottest thing on the page. It needs no script: rows are real links to /people, portraits go from monochrome to colour on hover or keyboard focus, and the global focus ring is the only focus style. The photo field is a labelled placeholder until candid photography exists; the index carries the right half on its own, so the hero does not depend on the photo. At mobile widths the same markup stacks: eyebrow, headline, descriptor, actions, then the first four rows of the index. Pursuit lines are illustrative until members.ts has `building` filled in.",
  references: [
    {
      label: "Analogue Agency — statement beside a ruled list of people",
      url: "https://mobbin.com/sites/sections/1d822f31-3963-417c-afeb-3c5deb144cfc",
      note: "the two-column shape: a claim on the left, a vertical rule, people with one line each on the right",
    },
    {
      label: "Pentagram — partners grid",
      url: "https://mobbin.com/sites/sections/2a1f372b-ac0b-48d5-8f4c-18f60ae040c1",
      note: "monochrome portraits with a name and one small caption; people as the content, no cards",
    },
    {
      label: "Eventbrite — Discover Reconvene",
      url: "https://mobbin.com/sites/sections/2541eadd-ad2c-44c6-801b-55d54119f0e7",
      note: "condensed uppercase headline sitting on a candid crowd photograph, type overlapping the image",
    },
    {
      label: "COLLINS — team on a near-black field",
      url: "https://mobbin.com/sites/sections/2087e2cb-e15b-47b1-97ff-d7b4f71b70a6",
      note: "dark warm field, each person named with a small role line; restraint around the portraits",
    },
    {
      label: "Dazed MENA 100 (Awwwards)",
      url: "https://www.awwwards.com/sites/dazed-mena-100",
      note: "a list of real names as the composition itself, set in one hot colour",
    },
    {
      label: "DoubleTake (Awwwards)",
      url: "https://www.awwwards.com/sites/doubletake",
      note: "dark editorial hero, last word of the headline in the accent, small figures strip at the bottom",
    },
    {
      label: "Oatly — Future of Taste hero",
      url: "https://mobbin.com/sites/sections/02b14036-fdac-4007-b70f-9b897d4af987",
      note: "kept from enthusiast 1: stacked condensed headline over a flash-lit photograph",
    },
    {
      label: "Metalab — impact rows",
      url: "https://mobbin.com/sites/sections/93bb5d7f-995a-4784-a9ec-fad6ccc40830",
      note: "kept from builder 1: numbered, ruled rows with tiny captions as proof",
    },
  ],
};

// What the Implementation chat needs from the shared layer to build this in production.
// Nothing here is required to render the exploration; it lists what a clean production build wants.
export const SHARED_LAYER_NEEDS: string[] = [
  "Hero section variant `index` (or a new campaign-only section): two columns at ≥1024px, media behind the left column, a slot for a ruled list on the right. The shared `Hero` has a `media` slot that switches to two columns, but media there is a column, not a field behind the type.",
  "A `Button` prop or variant for uppercase tracked labels in the display face, or accept `class` overrides as the explorations do today (`font-['General_Sans'] uppercase tracking-wider`).",
  "Campaign tokens already cover the palette (`--fire-*` in theme.css). One new semantic-ish token is useful: `--line-on-dark` (cream at 20–25% alpha) for rules on the dark field, instead of the `/20` opacity utilities used here.",
  "Display face: General Sans (Fontshare, weights 500–700), loaded on the preview route only today; the campaign page must load it (Base `head` slot) and theme.css should set --display-font to it.",
  "Member data: `building` filled in for at least eight members, written as two pursuits separated by ' · ', so the index needs no placeholder text.",
  "Candid photograph for the field behind the headline: a gathering, direct flash, dark surroundings; ~900×900, subject low-left so the headline sits on the darkest third.",
];

// ---------------------------------------------------------------------------------------------
// Event-first revision (Joanna, 2026-12-22, after seeing the social flyers): the hero advertises
// the recruitment event, on the orange flyer field; the event block replaces the people index.
export const REFINED_EVENT: ExplorationMeta = {
  title: "The flyer, pinned up",
  storytelling:
    "The website hero is the flyer people already saw on social, with the event details pinned on top of it: same orange field, same vermilion headline, and a cream notice that says when and where.",
  rationale:
    "Joanna's direction is that the hero sells the recruitment event, with the timeline and the 'what makes us SEP' sections below. So the composition keeps the refined ledger's shape (monumental stacked headline left, a ruled block right) but the right block is now the event: the week's dates at display size, the four days as rows and the deadline closing it. The palette is sampled from the five flyers and scoped to this file: #F08730 field with amber light low-left and heat in the top-right corner, deep brown #5C3512 for the headline (burgundy #5A1F12 for FIRE.) and body, cream #FFD7A8 for the notice, vermilion #D74311 for the flame, the dates, the button and the arrows, with heavy grain multiplied over everything as on the flyers. The flyers set the headline in vermilion on the orange, but that pair is 1.75:1, below the 3:1 floor for large text; brown is 4.16:1 and burgundy 5.01:1, so the website headline is brown and the vermilion is spent where it can sit on cream or carry no text. The flame tick before START is carried over from the flyer. The notice carries a strike strip along its top (the matchbook motif from the brief) and nothing else decorative: no shadow, no rotation, no card chrome. The days are plain rows, not links; the one secondary action is the link to the timeline, and the global focus ring is the only focus style. At mobile widths it stacks and the notice shows the dates, the first day and the deadline.",
  references: [
    { label: "Fall Rush social flyers (31, 23, 24, Group 20, 32 1)", note: "the field, the grain, the vermilion headline with the flame tick, the ΣΗΠ wing mark; palette sampled from these" },
    { label: "Eventbrite — Reconvene Summit", url: "https://mobbin.com/sites/sections/d2ac77c3-af65-4cfb-9f59-227d98a51578", note: "the date sits above a condensed uppercase headline; event first, atmosphere second" },
    { label: "Stripe Sessions", url: "https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404", note: "dates and place as small typographic captions on the hero, not a form" },
    { label: "Mural — event hero", url: "https://mobbin.com/sites/sections/abfa1ea0-e633-4591-bd82-cc4eb6eb1c4e", note: "headline, then date and time as the only facts, flat colour field" },
    { label: "Analogue Agency — statement beside a ruled list", url: "https://mobbin.com/sites/sections/1d822f31-3963-417c-afeb-3c5deb144cfc", note: "kept from the ledger: claim left, ruled rows right" },
    { label: "Metalab — impact rows", url: "https://mobbin.com/sites/sections/93bb5d7f-995a-4784-a9ec-fad6ccc40830", note: "kept: numbered, ruled rows with small captions" },
  ],
};

export const SHARED_LAYER_NEEDS_EVENT: string[] = [
  "theme.css (campaign folder, Implementation): --fire-vermilion #D74311, --fire-orange #F08730, --fire-amber #F6A54C, --fire-burgundy #5A1F12, --fire-cream #FFD7A8, new --fire-brown #5C3512 and --fire-rule #B7652E. Semantic: --surface #F08730, --ink #5C3512, --muted #8A4A1E, --line #B7652E, --accent #D74311, --accent-ink #FFD7A8. The dark flyer field (#4E1F14–#712314) is the dark variant for sections below.",
  "Hero section: a variant with a `notice` slot (right column, ≥1024px) and a full-bleed field behind the whole band; or a campaign-only section built from this file.",
  "RecruitmentTimeline is the section the hero's 'See the schedule' link points at (#rush); it should accept the same `events` data so the hero and timeline never disagree.",
  "Content (Creative direction): the key event's real name, dates, times and locations; the eyebrow (flyers say 'UCLA's premier co-ed entrepreneurship fraternity', the copy doc says 'Sigma Eta Pi · UCLA'); the primary label is 'Apply to SEP'.",
  "Assets: the ΣΗΠ wing mark as an SVG (it is only embedded as a PNG in the flyers); General Sans loaded by the campaign page. content.ts: eyebrow to 'Sigma Eta Pi · UCLA · Fall rush', eventsRange to 'Sep 28 – Oct 1', cta label to 'Apply to SEP', and the four real events from docs/website-copy.md §02.",
  "Grain: a shared `grain` utility or one SVG filter in the layout, so campaign sections do not each inline their own feTurbulence.",
];
