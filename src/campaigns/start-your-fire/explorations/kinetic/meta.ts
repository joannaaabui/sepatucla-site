import type { ExplorationMeta } from "../types";

// "Kinetic intro" (Joanna's brief, 2026-12-22): kinetic typography on curved trajectories, GSAP timeline,
// custom ease, overlapping reveals, settled composition reached in one continuous sequence.
export const KINETIC: ExplorationMeta = {
  title: "Kinetic intro",
  storytelling:
    "The reel plays full-bleed for two seconds. START YOUR FIRE* and the four nights come up from the bottom edge over it, one after another in held poses, like stop motion, and settle into one tight stack: the title top-left, the nights huge and stepped in beneath it. Then the reel itself is the last domino: it lifts in the same held poses, clearing just before COFFEE CHATS lands, and leaves the type on the orange flyer field. Hovering a night slides it sideways after a beat and lights its date in cream; the star lights the same way. The button is APPLY at medium weight on a slim burgundy block, SEE SCHEDULE beside it.",
  rationale:
    "The type layout is the one from After dark, rebuilt (title line top-left, nights big beneath with Switzer superscript dates, action last), with a star after the title for rank. Jenga: every line's box is trimmed to cap height and baseline (text-box: trim-both cap alphabetic, as on Nike's list), one step of the 4px scale between lines (8px on desktop); the nights are indented from the title by 8.5% of the width, the same distance a hover slides them. Motion: the lines launch from the bottom edge of the viewport over the playing reel, so the higher a line sits the further it travels; each rises in seven held poses, runs 10% of its height past its place and drops back on a soft one-overshoot spring, nudging the lines above. The reel is then the sixth line: it lifts in the same seven poses over 0.45 s, timed to clear right before the last night finishes rising, and reveals the orange flyer field from the five Fall 2026 flyers (the amber-orange gradient under grain, values in the creative brief). The ink snaps from vermilion to burgundy as the field appears, since vermilion is never text on orange. Buttons: five Mobbin treatments on the field. Block (Slush) is the label bold on a solid block; light (Figma's big black 'Get started' block) keeps the block but sets the label at medium weight in a slimmer box, brutal by shape and light by weight, and is what the hero uses; frame (Oatly) is the same label in a 1px rectangle with nothing filled; line (Analogue Agency, Studio Freight) drops the box and makes the label one more line of the stack with an arrow, sliding on hover like the nights; outline (Speakeasy) is a 1px pill in small caps. Everything is in the CONFIG object at the top of the script.",
  references: [
    { label: "Nike After Dark Tour", url: "https://www.afterdarktour.nike.com/en", note: "motion reference only: monumental type, one continuous sequence, the hover slide" },
    { label: "GSAP CustomEase", url: "https://gsap.com/docs/v3/Eases/CustomEase/", note: "the landing and knock curves" },
    { label: "Slush — Launch app", url: "https://mobbin.com/sites/sections/f3f5b3b6-aab8-4ac9-9857-2805b5148934", note: "the button as a block of display type (block)" },
    { label: "Figma — Get started for free", url: "https://mobbin.com/sites/sections/ca825e99-08b1-42f7-afde-ab3790f9978a", note: "a big black block, the label at a light weight (light)" },
    { label: "Oatly — So you're wondering about", url: "https://mobbin.com/sites/sections/55f94117-780b-451c-94f4-880f8943ba29", note: "square-cornered rectangles, nothing rounded (frame)" },
    { label: "Analogue Agency — Ready. Set. Grow / Book call", url: "https://mobbin.com/sites/sections/8aefc8b7-fe79-4dfa-b0ce-9aa1677e4e45", note: "the call to action as the next line of the headline (line)" },
    { label: "Studio Freight — Work with us →", url: "https://mobbin.com/sites/sections/dc852911-8e4d-4d21-87fb-9a3e577e2612", note: "text and an arrow, no box (line)" },
    { label: "Speakeasy — Book a demo", url: "https://mobbin.com/sites/sections/36b6a87d-9ef7-41d3-80b6-d9a2f9a62e87", note: "1px pill, small caps (outline)" },
  ],
};

/** Joanna's shortened labels for this hero (2026-12-22): "Apply" for the button, "See schedule" for the link.
 *  Not yet in docs/website-copy.md (HOMEPAGE.hero.primary is still "Apply to SEP"); Creative direction to record. */
export const KINETIC_LABELS = { primary: "Apply", secondary: "See schedule" };

export const SHARED_LAYER_NEEDS_KINETIC: string[] = [
  "GSAP 3.13 + CustomEase are loaded from jsDelivr on the explorations page only; production would add gsap as a dependency (reason: stepped and custom eases, per-line launch distances computed from layout, overlapping position offsets).",
  "text-box: trim-both cap alphabetic needs Chrome 133+ / Safari 18.2+; Firefox falls back to normal line boxes, so the stack gains air there. A line-height fallback is the alternative.",
  "No pause control on the footage, on Joanna's note; it plays about 4 s before it lifts away, so WCAG 2.2.2 is met.",
  "The orange field's four values are local custom properties in Field.astro, from the creative brief's flyer palette; they belong in theme.css once Implementation maps the flyer palette.",
  "The ink snaps from vermilion to burgundy when the field appears; production should check the moment at 60 fps and may prefer the snap a pose earlier.",
  "The footage is an 8 s, 480 px screen capture of the reel (seconds 29.5–37.5, no captions) at /campaign/start-your-fire/rush.webm, a stand-in for the real export.",
  "The labels Apply and See schedule are shorter than the approved copy (Apply to SEP / See the schedule); docs/website-copy.md needs the change before content.ts carries it.",
  "Fonts: Clash Display 500 and 700 and Switzer 500/600, self-hosted.",
];

/** The chapter's name as it goes in the hero (Joanna, 2026-12-22). content.ts carries "SEP UCLA" as the org
 *  and the header sets "Sigma Eta Pi"; the hero gets the full name in caps, like the rest of its type. */
export const BRAND_NAME = "SIGMA ETA PI";

export type BrandPlacement = "top" | "eyebrow" | "super" | "right" | "lockup" | "edge";

/** SIGMA ETA PI in the hero: six placements, each after a Mobbin reference (sheet: BrandOptions.astro). */
export const BRAND_PLACEMENTS: { placement: BrandPlacement; meta: ExplorationMeta }[] = [
  {
    placement: "top",
    meta: {
      title: "1 · Centred at the top",
      storytelling: "The name sits centred at the top of the hero, in the header's own wordmark setting, so it is where the header's wordmark lands once the intro lets the header back in.",
      rationale: "Switzer semibold caps, tracked, the setting Nav.astro uses for the wordmark. The hero carries the name during the intro, while the header is hidden, and the header takes over in the same place after; nothing moves. Reads as a masthead, not a caption.",
      references: [
        { label: "Unseen Studio", url: "https://mobbin.com/sites/sections/64611226-7921-4e34-9001-83c7e91bd803", note: "the studio name as the only small text, the title centred" },
        { label: "Microsoft AI", url: "https://mobbin.com/sites/sections/057209db-db9a-4f89-9eba-2f4144f1f099", note: "the wordmark centred at the top of a full-bleed hero" },
      ],
    },
  },
  {
    placement: "eyebrow",
    meta: {
      title: "2 · Above the title",
      storytelling: "The name is the first line of the stack: small, flush with the title's left edge, one step above it.",
      rationale: "The same Switzer setting as the header, in flow above START YOUR FIRE so it belongs to the type, not the corner. The stack moves down by the line's height. It is the approved eyebrow reduced to the name alone.",
      references: [
        { label: "Studio Freight", url: "https://mobbin.com/sites/sections/37214c10-d891-48bc-a46e-6050033671b4", note: "a small mono line above the monumental headline, at its edge" },
        { label: "Better Stack", url: "https://mobbin.com/sites/sections/56c3bc9d-a358-4878-ba6b-0989d6eef012", note: "the wordmark directly above the headline" },
      ],
    },
  },
  {
    placement: "super",
    meta: {
      title: "3 · After the star",
      storytelling: "The name rides after START YOUR FIRE*, set exactly like the nights' dates: Switzer semibold at the cap line.",
      rationale: "The title gets what every night already has, a superscript in the sans. The name sits at the same height and size as Sep 28 below it, so the stack has one rule for secondary text. Nothing is added to the hero's grid; the hero's own device carries it.",
      references: [
        { label: "Samara", url: "https://mobbin.com/sites/sections/19d48f9c-20f5-4d4e-84a8-a0abfcf2133c", note: "a short descriptor beside the big XL 10, at its cap line" },
        { label: "Locomotive", url: "https://mobbin.com/sites/sections/6a2f519f-af72-4525-a6ca-2ef3457bdf63", note: "the name and a star in one lockup, small marks hung off the big line" },
      ],
    },
  },
  {
    placement: "right",
    meta: {
      title: "4 · Top-right, opposite the title",
      storytelling: "The name sits top-right on the title's cap line, the only thing in the right half of the hero's first row.",
      rationale: "The title owns the left; the name answers it from the right margin, same cap line, in the header's Switzer setting. The corner line stays bottom-right, so the two small lines frame the right edge top and bottom.",
      references: [
        { label: "Frontify", url: "https://mobbin.com/sites/sections/9dc7cb3d-08cc-4c17-bb89-4373060676f2", note: "the headline left, a short line top-right on the same row" },
        { label: "Samara", url: "https://mobbin.com/sites/sections/19d48f9c-20f5-4d4e-84a8-a0abfcf2133c", note: "a descriptor at the right of the headline's row" },
      ],
    },
  },
  {
    placement: "lockup",
    meta: {
      title: "5 · Lockup with the corner line",
      storytelling: "The name and the corner line become one lockup bottom-right: SIGMA ETA PI in Clash Display at medium weight, the tagline under it.",
      rationale: "The corner line already says what the chapter is; putting the name over it makes the corner a signature rather than a caption. Clash Display 500 at about 2.2% of the width keeps it below the nights in rank and above the sans.",
      references: [
        { label: "Locomotive", url: "https://mobbin.com/sites/sections/6a2f519f-af72-4525-a6ca-2ef3457bdf63", note: "name and descriptor as one lockup at the bottom of the hero" },
        { label: "Koto", url: "https://mobbin.com/sites/sections/062eb6b8-b141-4fe5-8c11-9edc778e2468", note: "We're Koto / The Creative Company, two lines in the bottom corner" },
      ],
    },
  },
  {
    placement: "edge",
    meta: {
      title: "6 · Monumental, cut by the bottom edge",
      storytelling: "The name runs as one line across the bottom of the hero at the stack's own scale, its lower third cut off by the edge, behind the action.",
      rationale: "Clash Display 700 at about 11.4% of the width, so SIGMA ETA PI nearly spans the margins; the cut says the hero continues below the fold. It is the loudest option and the only one in display type at display size; the corner line moves up to clear it.",
      references: [
        { label: "KOBU", url: "https://mobbin.com/sites/sections/92720ac4-a34f-4460-854c-ba4c969c697e", note: "the name as the whole hero, edge to edge" },
        { label: "Ragged Edge", url: "https://mobbin.com/sites/sections/43c73fab-1d6d-4c5d-b249-00ded740cada", note: "the wordmark huge and cut by the top edge" },
      ],
    },
  },
];

/** Joanna's pick (2026-12-22): "super", the name after the star, set like the nights' dates; it goes into
 *  KineticHero.astro. Kept in reserve: "edge", the monumental line cut by the bottom edge. If the page is
 *  reworked so "Why us" follows the hero on the same scroll, that line becomes the scroll cue: cut off at the
 *  fold, it says there is more and could ride up with the scroll as a fun interaction. The Creative direction
 *  chat owns that page decision; Implementation builds whichever applies. */
export const BRAND_PICK: BrandPlacement = "super";

/** "Kinetic intro, re-sequenced" (Joanna, 2026-12-23): the production hero with its intro re-cut after Nike After
 *  Dark's sequencing. Sequence.astro; frames 10 and 11 on /explorations. */
export const KINETIC_SEQUENCE: ExplorationMeta = {
  title: "Kinetic intro, re-sequenced",
  storytelling:
    "The reel plays with SIGMA ETA PI as the top line, set like the title, and no header. The reel slides up and the name sets off upward in one continuous move, from its place as the top line to clear of the edge. The orange field slides up from the bottom past full, then settles back down, and the stack falls with it from above the top edge: the lowest line first through the edge, each line above a beat later, START YOUR FIRE last on top, until the column stops where its bottom lands. The action fades in, the header returns, and the hover pass runs.",
  rationale:
    "Nike's intro, beat for beat: the title card lifts with the title on it, the globe rises up past its rest, then sinks back, and the list drops into place as it settles. Ours: the reel is the card, the flyer field is the globe (a panel taller than the hero, the field exactly in its top part and the field's edge colour below, so it can rise 30% past full and come back), and the stack is the list. No held poses, no springs: every slide is one quick acceleration in and out on the same curve, so the reel, the field and each line share one tempo; the name's exit is a single 0.8 s move rather than two joined ones, so it never hesitates at the edge. The lines fall as a column: every line launches from the same height (the stack's bottom edge, so the whole column waits just above the top), each 0.12 s after the one above, so the stack stretches open as it falls and closes as it lands; the gaps open and shut, the lines never cross. 1.2 s of reel, 0.5 s lift, 0.4 s rise, 0.5 s settle with the fall, under 3.5 s to the button. Every value and curve is editable live at /explorations/kinetic-tuner, which rebuilds this same component and exports the settings.",
  references: [
    { label: "Nike After Dark Tour", url: "https://www.afterdarktour.nike.com/en", note: "the card lifts with the title, the globe rises past full and sinks back, the list drops in as it settles" },
  ],
};
