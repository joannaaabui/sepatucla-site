import type { ExplorationMeta, ExplorationReference } from "../types";

// Round three (Joanna, 2026-12-22): converge on After dark and Scattered. Letters, The sketch, The
// collage and In the middle are out; The crowd is on the edge and left as it is in round two.
export interface PushedMeta extends ExplorationMeta {
  key: string;
  /** What changed from the round-two version, one line each. */
  changes: string[];
  goals: { position: string; convert: string; convince: string; trust: string };
}

const REEL_IG: ExplorationReference = {
  label: "Campaign reel (@sepatucla, Sep 26)",
  url: "https://www.instagram.com/p/Ddw7RumSZve/",
  note: "9:16, 45 s; opens on black with a sparkler and START YOUR FIRE in orange sans, then members' hobbies (diving, climbing, a talk) with short orange captions",
};
const REF_NIKE: ExplorationReference = { label: "Nike After Dark Tour", url: "https://www.afterdarktour.nike.com/en", note: "the opening video, the stepped stack, the orb" };
const REF_DWELL: ExplorationReference = { label: "Dwell", url: "https://dwell.au/", note: "scattered words over footage, the inset window of a person" };
const BRIEF: ExplorationReference = { label: "docs/creative-brief.md", note: "dark grainy field, candid people, General Sans heavy and large" };

export const PUSHED: PushedMeta[] = [
  {
    key: "afterdark3",
    title: "After dark, pushed",
    storytelling: "The reel is the orb: the week's four nights step in under the headline while the footage burns in the corner.",
    rationale:
      "Round two's After dark had the structure right and the orb as decoration. The campaign reel opens on exactly this register (black, a sparkler, orange sans), so the orb now is the reel, cropped to a circle (no loss on 9:16) and tinted by the one gradient. The headline comes down a step and the stack goes up a step so the page reads as one typographic block, the way Nike's does. Hovering or focusing an event line swaps its date for its venue, so the stack answers the next question without adding a line. The intro opens on the footage and the type steps in after it.",
    changes: [
      "The orb is the footage: grayscale reel inside a soft circle, multiplied by the orange–vermilion–burgundy gradient.",
      "Headline 152 → 136 px, event lines 84 → 88 px, so the stack carries the page.",
      "Each event line shows its venue in place of its date on hover or keyboard focus.",
      "Intro: footage first (0–40%), then the eight lines step in; one pause control bottom right.",
    ],
    goals: {
      position: "A programme on a black field: SEP as four nights worth turning up to, in the reel's own colours.",
      convert: "Every event line links to the schedule; the cream button is the only other colour on the page.",
      convince: "The reel runs from the first frame; the venues appear the moment someone looks closer.",
      trust: "Real dates, real rooms, the chapter's own footage; nothing invented, nothing decorative but the orb.",
    },
    references: [REF_NIKE, REEL_IG, BRIEF],
  },
  {
    key: "scattered3",
    title: "Scattered, pushed",
    storytelling: "People fill the frame; the three words sit in the room with them; the inset is one of them, mid-sentence.",
    rationale:
      "The layout is kept exactly: START top left, YOUR right, FIRE. lower middle, the inset between them, descriptor and action bottom right. What was unresolved was the surface. The field is now graded toward the brief's dark warm palette (burgundy over the footage, then grain) instead of a sepia filter, so the cream type and the vermilion button sit on it cleanly. The inset is a 9:16 window, the reel's native shape, with its own footage of one person talking, and it arrives last so the words land first. The approved event line sits above the actions so the date is in the hero. One control pauses both videos.",
    changes: [
      "Field graded with a burgundy layer and grain; the sepia filter is gone.",
      "Inset is 9:16 (the reel's shape), 330 px wide on desktop, with its own footage; it settles in last.",
      "Words a step heavier (semibold → bold) so they hold against the footage.",
      "The approved event line sits between the descriptor and the actions.",
    ],
    goals: {
      position: "People first, words second: SEP as a room you are already half inside.",
      convert: "Descriptor, dates and button are one unit at the bottom right, where the eye lands after the third word.",
      convince: "Two pieces of footage, the room and one person in it: filmed, not staged.",
      trust: "The inset is a member, not a model; the dates are the approved ones; the footage is the chapter's own.",
    },
    references: [REF_DWELL, REEL_IG, BRIEF],
  },
  {
    key: "converged",
    title: "After dark, scattered",
    storytelling: "The footage is the field, the words are scattered across it in vermilion, and the four nights are stacked at the foot of the page as the proof.",
    rationale:
      "The two chosen directions as one hero. From Scattered: the footage as the whole frame, the three-word placement, the 9:16 inset of a person. From After dark: black and vermilion (the reel's opening frame), the programme as a stepped stack with dates and venue-on-hover, the cream action. The field is duotoned (grayscale, burgundy, black) so vermilion type reads on it and the footage stays footage. The stack is smaller than in After dark because it shares the foot of the page with the descriptor and button; on a phone it sits above them. It is the most complete of the three: people, words, programme and action in one frame.",
    changes: [
      "Field: Scattered's full-bleed footage, duotoned so After dark's vermilion type sits on it.",
      "Words: Scattered's placement in After dark's colour and weight.",
      "Foot of the page: After dark's event stack (44 px, venue on hover) beside Scattered's copy block.",
      "Inset: the 9:16 window, between YOUR and FIRE.; pause control top right.",
    ],
    goals: {
      position: "A chapter with a programme: people in the frame and four nights to show up to.",
      convert: "Stack and button share the foot of the page; every event line and the button are real links.",
      convince: "Footage, a face, and named nights with venues, all visible without scrolling.",
      trust: "Approved copy only, the chapter's own footage, the dates as the doc has them.",
    },
    references: [REF_NIKE, REF_DWELL, REEL_IG, BRIEF],
  },
];

export const SHARED_LAYER_NEEDS_ROUND_THREE: string[] = [
  "Footage: the campaign reel is 9:16. The orb (After dark) and the inset (Scattered, converged) take it as is; the full-bleed field in Scattered and the converged hero needs a landscape cut, or a still, since a centre crop of 9:16 to 16:10 keeps a third of the frame. Files: public/campaign/start-your-fire/rush.{webm,mp4} and rush-inset.{webm,mp4}, each under ~6 MB, no audio.",
  "Grading: the stand-ins are graded in CSS (grayscale/multiply for the duotone, burgundy layer for the warm field). The real footage should be graded in the edit so the page ships without filters.",
  "Copy: the hero text is docs/website-copy.md only. The Instagram lines (\"Everyone has a spark. The difference is what you do with it.\", \"SEP is a community of builders and entrepreneurs who turn ideas into action.\", \"Rush starts September 28th.\") are candidates for the descriptor/lede slot if the creative-direction chat approves them into the doc.",
  "Footage.astro/FootageToggle.astro: one control per hero drives every video under its data-footage root; the production Hero gets the same pair.",
];

// Decided (Joanna, 2026-12-22): "After dark, scattered" goes forward. After dark and Scattered stay on the
// route as the two it came from. The creative-direction chat carries this into docs/design-decisions.md.
export const DECIDED_KEY = "converged";

/** What the implementation chat needs to build the production hero from round3/Converged.astro. */
export const HANDOFF: string[] = [
  "Source: round3/Converged.astro, with Footage.astro and FootageToggle.astro (one control drives every video under the data-footage root). Build it as the campaign's hero section; nothing from explorations is imported by a production page.",
  "Field: full-bleed footage, a landscape cut of the reel or a still (the reel is 9:16; a centre crop keeps a third of the frame). Duotone in the stand-in is CSS (grayscale, contrast 1.15, brightness 0.8) under a burgundy layer at 40% and a black layer at 45%, then grain at 0.14; grade the real footage in the edit and keep only the two flat layers and the grain.",
  "Words: General Sans 700, uppercase, tracking −0.03em, 150 px desktop / 72 px phone. Desktop: START left 48 px top 6%; YOUR right 64 px top 28%; FIRE. left 30% top 50%. Phone: START left 20 px top 7%; YOUR right 20 px top 27%; FIRE. left 12% top 44%. Colour vermilion. The h1 is the three words; pointer-events off so the inset and links beneath stay clickable.",
  "Inset: 9:16 window, 300 px wide desktop at left 48% top 12%; 46% wide on phone at left 42% top 19%. Its own footage of one person mid-sentence, same grade as the field. Sits under the words (z below the h1) and over the field.",
  "Stack: the four rush events as links to #rush, 44 px desktop / 24 px phone, bold uppercase, tracking −0.02em; date as a 14/11 px superscript; the venue replaces the date on hover and keyboard focus (the venue span is aria-hidden; the date is the accessible text). Line colour vermilion, cream on hover/focus.",
  "Copy block: descriptor 22/17 px medium in cream; primary button 'Apply to SEP' with --accent remapped to cream and --accent-ink to black inside the hero; secondary 'See the schedule' as a plain link, amber on hover. Desktop: stack bottom-left and copy block bottom-right in one row, 48 px side padding, 40 px bottom. Phone: stack above the copy, 20 px padding, 24 px bottom.",
  "Motion: one registered property (--intro) animated 0→1 over 2.8 s with cubic-bezier(0.3, 0, 0, 1); every layer derives its state from it: field 0–30%, words from 18% + 12% per word over 30%, inset 50–75%, stack lines from 60% + 5% per line over 25%, copy 80–100%. Reduced motion lands on the final state and the videos do not autoplay. Pause control top right, hidden until a video has metadata.",
  "Content: everything from content.ts once docs/website-copy.md is transcribed: headline, descriptor, events with date/time/location, the primary href, secondary href #rush. No other text on the page.",
  "Assets: public/campaign/start-your-fire/rush.{webm,mp4} (field), rush-inset.{webm,mp4} (9:16), posters for both; each under ~6 MB, no audio track. General Sans 500/600/700 self-hosted.",
];
