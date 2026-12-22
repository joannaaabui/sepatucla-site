import type { ExplorationMeta, ExplorationReference } from "../types";

// Round four (Joanna, 2026-12-22): refine the decided hero, "After dark, scattered", along five axes: motion,
// typography, colour, Nike's intro choreography, layout. One component (Hero.astro) with a prop per axis;
// every frame below holds the other axes at the decided state so a choice can be made per axis.

export type Motion = "steps" | "nike";
export type Palette = "ember" | "reel" | "cream" | "flood";
export type Layout = "scattered" | "stacked" | "centred";
export type TypeKey = "general" | "clash" | "sharpie" | "tanker" | "cabinet";

export interface TypePair {
  label: string;
  display: { family: string; weight: number; tracking: string; leading: number; scale: number };
  text: { family: string; weight: number };
  note: string;
}

/** Display face + text face. All open Fontshare faces, all sans (decided: sans only). */
export const TYPE_PAIRS: Record<TypeKey, TypePair> = {
  general: {
    label: "General Sans, pushed together",
    display: { family: "'General Sans', sans-serif", weight: 700, tracking: "-0.06em", leading: 0.84, scale: 1 },
    text: { family: "'General Sans', sans-serif", weight: 500 },
    note: "The decided face, with the letters pushed together (tracking −0.03 → −0.06em, leading 1 → 0.84) so each word reads as one shape.",
  },
  clash: {
    label: "Clash Display + Switzer",
    display: { family: "'Clash Display', sans-serif", weight: 700, tracking: "-0.035em", leading: 0.88, scale: 1 },
    text: { family: "'Switzer', sans-serif", weight: 500 },
    note: "A geometric display face with a sharper, more drawn feel than General Sans; Switzer for the descriptor and stack keeps the small text plain and neutral.",
  },
  sharpie: {
    label: "Sharpie + General Sans",
    display: { family: "'Sharpie', sans-serif", weight: 700, tracking: "-0.01em", leading: 0.9, scale: 1.22 },
    text: { family: "'General Sans', sans-serif", weight: 500 },
    note: "A heavy condensed sans with a built-in slant, so it reads as a marker or a jersey number; condensed means the words run bigger in the same width. General Sans stays for everything small.",
  },
  tanker: {
    label: "Tanker + General Sans",
    display: { family: "'Tanker', sans-serif", weight: 400, tracking: "0.005em", leading: 0.9, scale: 1.12 },
    text: { family: "'General Sans', sans-serif", weight: 500 },
    note: "An upright heavy condensed display sans, the closest open face to Nike's register and to the reel's captions; one weight, built for exactly this size. General Sans for everything small.",
  },
  cabinet: {
    label: "Cabinet Grotesk + Satoshi",
    display: { family: "'Cabinet Grotesk', sans-serif", weight: 800, tracking: "-0.045em", leading: 0.86, scale: 1 },
    text: { family: "'Satoshi', sans-serif", weight: 500 },
    note: "A grotesk with more character in the counters and terminals than General Sans; Satoshi as the quiet text face.",
  },
};

export interface HeroProps { motion?: Motion; type?: TypeKey; palette?: Palette; layout?: Layout }

export interface VariantMeta extends ExplorationMeta {
  key: string;
  props: HeroProps;
}
export interface AxisMeta { key: string; title: string; lead: string; variants: VariantMeta[] }

const REF_NIKE: ExplorationReference = { label: "Nike After Dark Tour", url: "https://www.afterdarktour.nike.com/en", note: "intro: red-duotone runner with the white title → a red orb floods the viewport → it recedes to the bottom edge → the stack types in; plain CSS, no animation library" };
const REF_REEL: ExplorationReference = { label: "Campaign reel (@sepatucla, Sep 26)", url: "https://www.instagram.com/p/Ddw7RumSZve/", note: "black opening, sparkler, orange sans captions over members' hobbies" };
const REF_DWELL: ExplorationReference = { label: "Dwell", url: "https://dwell.au/", note: "scattered words, inset window" };
const BRIEF: ExplorationReference = { label: "docs/creative-brief.md", note: "vermilion never as text on the orange field; dark grainy field or daylight cream; General Sans heavy and large" };

export const AXES: AxisMeta[] = [
  {
    key: "motion",
    title: "Motion",
    lead: "Two choreographies for the same final frame. Reload to replay.",
    variants: [
      {
        key: "m-steps", title: "Steps (decided)", props: { motion: "steps" },
        storytelling: "The field fades up, the three words land one after another, the inset settles, the stack steps in, the copy last.",
        rationale: "The round-three intro: one registered property, every layer derives its state from it, 2.8 s. It is calm and the headline is readable within a second.",
        references: [REF_DWELL],
      },
      {
        key: "m-nike", title: "Nike: flood, recede, type in", props: { motion: "nike" },
        storytelling: "Opens like the tour site: the footage flooded vermilion with the words in cream; an orb grows from the foot of the page until it fills the frame; it recedes to the bottom edge and the field comes back dark; the words turn vermilion; the stack types in; the orb stays as a low glow behind it.",
        rationale: "Nike's sequence copied beat for beat (captured frame by frame on the live site: title card → orb floods → orb sinks → stack), 4.4 s, still one property. The orb is the one gradient the page has and it ends where Nike's does. Costs three seconds before the button appears, which is the trade.",
        references: [REF_NIKE],
      },
    ],
  },
  {
    key: "type",
    title: "Typography",
    lead: "Four display faces, each with its text face. All sans. The words are sized so each pair fills the same width.",
    variants: (Object.keys(TYPE_PAIRS) as TypeKey[]).map((k) => ({
      key: `t-${k}`, title: TYPE_PAIRS[k].label, props: { type: k },
      storytelling: TYPE_PAIRS[k].note,
      rationale: k === "general"
        ? "Keeps the decided face and only tightens it. The cheapest change and the one the brief already names."
        : k === "sharpie"
          ? "The loudest option: condensed, heavy and slanted, it has the energy of the reel's sparkler frame. Risk: the slant reads as sport or streetwear before it reads as SEP."
          : k === "tanker"
            ? "The most Nike: upright condensed heavy sans gives the biggest words per width without the slant. Risk: it is a one-weight display face, so the stack and descriptor must stay in General Sans."
          : k === "clash"
            ? "More drawn than General Sans without leaving geometric sans; the stack and descriptor stay neutral in Switzer so only the three words carry the personality."
            : "A grotesk with character, the editorial end of the range; Satoshi keeps the small text plain.",
      references: [REF_REEL, BRIEF],
    })),
  },
  {
    key: "palette",
    title: "Colour",
    lead: "Four ways to colour the same frame, all from the campaign palette; the brief's contrast rule holds in each.",
    variants: [
      { key: "p-ember", title: "Ember (decided)", props: { palette: "ember" }, storytelling: "Dark duotone field, vermilion words and stack, cream copy, cream button.", rationale: "The round-three state: the reel's opening colours.", references: [REF_REEL] },
      { key: "p-reel", title: "Reel orange", props: { palette: "reel" }, storytelling: "The words in the reel's orange, the stack in vermilion, cream copy.", rationale: "Two heats instead of one: the words are the hottest thing, the stack a step cooler. Closest to the reel's captions.", references: [REF_REEL] },
      { key: "p-cream", title: "Cream words", props: { palette: "cream" }, storytelling: "Cream words over the dark field, vermilion stack, vermilion button.", rationale: "Scattered's own palette on After dark's field: the words recede into the room and the programme carries the heat.", references: [REF_DWELL] },
      { key: "p-flood", title: "Vermilion flood", props: { palette: "flood" }, storytelling: "The whole field flooded vermilion, everything else cream, the button black.", rationale: "Nike's title card as the resting state. The loudest option; the footage becomes texture rather than people.", references: [REF_NIKE] },
    ],
  },
  {
    key: "layout",
    title: "Layout",
    lead: "Three placements of the same parts: words, inset, stack, copy.",
    variants: [
      { key: "l-scattered", title: "Scattered (decided)", props: { layout: "scattered" }, storytelling: "START top left, YOUR right, FIRE. lower middle; the inset between them.", rationale: "The decided layout.", references: [REF_DWELL] },
      { key: "l-stacked", title: "Stacked left", props: { layout: "stacked" }, storytelling: "The three words stacked as one block at the top left, the inset at the right, stack and copy at the foot.", rationale: "After dark's block over Scattered's field: reads in one glance, loses the walk across the frame.", references: [REF_NIKE] },
      { key: "l-centred", title: "Centred", props: { layout: "centred" }, storytelling: "The words centred as a block over the inset, which sits behind them in the middle; stack and copy at the foot.", rationale: "The poster version: symmetrical, the person behind the words. Strongest on a phone.", references: [REF_REEL] },
    ],
  },
];

export const SHARED_LAYER_NEEDS_ROUND_FOUR: string[] = [
  "Fonts: Clash Display, Sharpie, Tanker, Cabinet Grotesk, Switzer and Satoshi are loaded from Fontshare on the explorations route only. Whichever pair is chosen gets self-hosted; the others are dropped.",
  "Motion 'nike' adds the orb back (the one gradient) and runs 4.4 s; if chosen, the production hero keeps a single registered property and the same reduced-motion rule (final state, no autoplay).",
  "Palette 'flood' multiplies the footage by vermilion; the real footage should be graded to it in the edit rather than filtered.",
  "Taste-AI skills: installed under .claude/skills (taste-director, taste-search, brand-adherence). Their playbook was followed for this round (identity from the brief and reel; layout, colour and type as three separate sources; decisions recorded in round4/decisions.json), but the Taste Engine MCP they search with is not connected in this session, so the reference searches were Mobbin and the live sites instead.",
];
