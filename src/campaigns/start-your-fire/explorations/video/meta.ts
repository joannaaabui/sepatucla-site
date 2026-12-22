import type { ExplorationMeta } from "../types";

// Video hero (Joanna, 2026-12-22): the rush video is the field, the mark is layered over it and animated,
// the primary action sits under the mark. This folder is the Design exploration chat's working area for
// the hero, which is the one part of the page that changes visually every cycle.
export const VIDEO: ExplorationMeta = {
  title: "The reel",
  storytelling:
    "The chapter's own footage is the proof: people mid-conversation fill the frame, the mark assembles over them like a sign being switched on, and the one thing to do sits right under it.",
  rationale:
    "Taken from lamalama.com: a full-bleed, muted, looping video as the field; the mark assembles on a dark curtain before the footage fades up behind it; the locked headline and descriptor sit under the mark, with the action under them. The entrance is one 2.4s sequence: the mark's outline draws, the fill floods in, the curtain lifts and the video comes up, the mark settles upward as the words and the action rise under it. Revised 2026-12-22 to the round-two rules: no corner captions, no glow, no underline. It is all CSS, driven by one registered custom property, so the global reduced-motion rule lands every layer on its final state at once; the video does not autoplay under reduced motion and has a real pause button. The locked headline is the h1; the primary and secondary labels are the approved ones. Nothing here depends on the footage: with the files missing, the dark ember field shows and is labelled. Mobile keeps the same order at a smaller scale.",
  references: [
    { label: "Lama Lama — homepage", url: "https://lamalama.com/", note: "video as the field; the mark assembles on black before the hero fades in; a mono label `[ We are Lama Lama ]` carries the words; headline revealed word by word after the mark" },
    { label: "Fall Rush social flyers (31, 23, 24, Group 20, 32 1)", note: "the ΣΗΠ wing mark and the grain; the mark here is the site's favicon until the wing mark exists as an SVG" },
    { label: "DoubleTake (Awwwards)", url: "https://www.awwwards.com/sites/doubletake", note: "dark editorial field, one hot accent, small type held to the corners" },
    { label: "COLLINS — team on a near-black field", url: "https://mobbin.com/sites/sections/2087e2cb-e15b-47b1-97ff-d7b4f71b70a6", note: "restraint around the centre; the corners do the labelling" },
  ],
};

export const SHARED_LAYER_NEEDS_VIDEO: string[] = [
  "Assets: public/campaign/start-your-fire/rush.webm and rush.mp4 (16:9, 1920×1080, no audio track, 10–20 s loop, under ~6 MB each; the hero crops to the centre on phones so keep the action in the middle third) and rush-poster.jpg (first frame, ~1920×1080, under 200 KB). The ΣΗΠ wing mark as an SVG; it is only a raster mask in the flyers and the favicon mark stands in for it here.",
  "Hero section: a `video` variant (or a campaign-only section built from this file) with a full-bleed `<video>` behind a centred stack, a permanent scrim, and the pause control. The shared `Hero`'s `media` slot renders a column, not a field.",
  "Motion: the intro runs 2.4 s, longer than `--duration-slow` (400 ms). Either add an `--duration-intro` token for page-entrance sequences, or keep it campaign-local as here. The `@property` registration is per file today; if a second section animates the same way, move it to the campaign theme.",
  "Font: General Sans (Fontshare) is loaded on the explorations route only; the campaign page must self-host the files per the brief.",
  "Content: `HOMEPAGE.hero.primary.label` is already 'Apply to SEP'; `CAMPAIGN.cta.label` and `secondaryCta.href` still carry the superseded values ('Rush SEP', '/recruitment') and should be transcribed from docs/website-copy.md.",
];
