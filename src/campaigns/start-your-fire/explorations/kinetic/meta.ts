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
