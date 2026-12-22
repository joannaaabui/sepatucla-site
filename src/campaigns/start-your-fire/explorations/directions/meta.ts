import type { ExplorationMeta, ExplorationReference } from "../types";

// Round two of hero explorations (Design exploration chat, 2026-12-22). Brief for this round: the hero has
// to get applications, by (1) positioning SEP, (2) converting to the application, (3) convincing, and
// (4) establishing trust; it should send people to the button or make them want to learn more. Rules
// from Joanna: General Sans only, no captions in the corners, no glows, no underlines, no shadows, no
// filler copy; the creative brief's art direction (dark grainy field or daylight cream, candid direct
// flash, signage / matchbook / sticker / ephemera motifs; vermilion never as text on the orange field).

export interface DirectionMeta extends ExplorationMeta {
  key: string;
  /** Where the direction comes from. */
  source: "reference" | "mobbin" | "divergence";
  /** How it serves each of the four goals, one line each. */
  goals: { position: string; convert: string; convince: string; trust: string };
}

/** The Mobbin finds that fed the three Mobbin directions, with what each contributes. */
export const MOBBIN_FINDS: ExplorationReference[] = [
  { label: "A24 — film list over a still", url: "https://mobbin.com/sites/sections/6273675b-53ef-400e-a5b4-77ff67a08a33", note: "one candid frame, a list of titles in the lower left, the current one lit; sans, nothing else" },
  { label: "Locomotive — red-flooded portrait", url: "https://mobbin.com/sites/sections/6a2f519f-af72-4525-a6ca-2ef3457bdf63", note: "one face, the whole frame one colour, the words pinned bottom-left" },
  { label: "Browserbase — cream field, coarse landscape", url: "https://mobbin.com/sites/sections/8616612a-cd9d-478e-969c-a11502c3d35b", note: "a daylight page: headline and action on cream, a pixel-rendered image as the band below" },
  { label: "Eventbrite Reconvene — title cut across a crowd", url: "https://mobbin.com/sites/sections/2541eadd-ad2c-44c6-801b-55d54119f0e7", note: "people as the field, the heavy title across the lower third" },
  { label: "Freshman — headline over footage, red band", url: "https://mobbin.com/sites/sections/efd2c199-fe77-4b3a-971a-0ec6bdeb686b", note: "giant sans on video, a red marquee along the bottom edge; close to the film-roll reference" },
  { label: "Readymag — photo wall", url: "https://mobbin.com/sites/sections/fbdeae79-9c95-4a76-bba0-8efa93b731b2", note: "overlapping candid prints; the team as a pile of moments" },
  { label: "Typeform — grid of faces", url: "https://mobbin.com/sites/sections/0936d896-f6c2-4d92-bf72-b2303a94cde0", note: "the join-us pattern: headline, then a wall of individual people" },
  { label: "Oatly lookbook — hand-drawn mark over red", url: "https://mobbin.com/sites/sections/d887eb5e-8916-478b-8abe-5cd01415a19c", note: "a sticker-like mark laid over a hot field; the brief's ephemera motif in the wild" },
  { label: "KODE Immersive — scratch lines", url: "https://mobbin.com/sites/sections/2a059cce-8c42-4096-b74a-0ddf77e3e7d3", note: "hand-scratched strokes on white with sans; the sketchy register of the unlinked reference" },
];

const REF_NIKE: ExplorationReference = { label: "Nike After Dark Tour", url: "https://www.afterdarktour.nike.com/en", note: "black field, pure red giant sans stacked and stepped, the warm orb rising, the intro" };
const REF_DWELL: ExplorationReference = { label: "Dwell", url: "https://dwell.au/", note: "warm full-bleed footage, the headline's words scattered across the frame, an inset window of a person, the action beside the descriptor" };
const REF_NITE: ExplorationReference = { label: "Nite Riot", url: "https://mobbin.com/sites/nite-riot-7584c3ea-6f9d-4bef-9fab-e080d435b596/98e3c211-c77f-4600-8e0b-708546fe5821/preview", note: "a hero made of many people; culturally in tune; room for the chapter's own coming-of-age footage" };
const REF_CASSETTE: ExplorationReference = { label: "Cassette — about", url: "https://mobbin.com/sites/sections/a00103f5-0915-407e-b6a1-04176e1d0a00", note: "cut-outs on a dark field, a halftone block, the pieces arriving in sequence; the sans" };
const REF_FOLLOW: ExplorationReference = { label: "FOLLOW.ART", url: "https://mobbin.com/sites/sections/1b62b571-95c7-4925-ad38-28f272c14915", note: "the person in the middle of the frame, a brush of colour behind them, the headline huge beside" };
const BRIEF: ExplorationReference = { label: "docs/creative-brief.md", note: "art direction: dark grainy field or daylight cream; candid direct flash; signage, matchbooks, stickers, ephemera; General Sans heavy and large" };

export const DIRECTIONS: DirectionMeta[] = [
  {
    key: "afterdark",
    source: "reference",
    title: "After dark",
    storytelling: "Four nights, one week: the hero is the programme, set like a tour poster.",
    rationale:
      "A rebuild of the Nike After Dark hero for SEP. Black field, one colour of type, and a giant left-aligned stack in which the four rush events step in under the headline the way the tour cities do, with the dates as the small superscripts; the warm orb rises from below during the intro. Everything on the page is a thing you can act on: each event is a link to the schedule and the button sits at the foot of the stack. It is the most immersive and the most literal about the event, and it reads at a glance on a phone because the stack simply gets narrower.",
    goals: {
      position: "A tour poster, not a club flyer: SEP as something with dates and venues, worth showing up for.",
      convert: "The stack ends in the button; every event line is itself a link to the schedule.",
      convince: "Four named nights with venues are proof there is a programme, not a vague invitation.",
      trust: "Real dates, real rooms on campus, the chapter's own name; nothing invented.",
    },
    references: [REF_NIKE, BRIEF],
  },
  {
    key: "scattered",
    source: "reference",
    title: "Scattered",
    storytelling: "The words sit in the room with the people; the inset is one of them, mid-sentence.",
    rationale:
      "Dwell's composition in the campaign's register: warm footage fills the frame, the three words of the headline sit in three places across it, a small inset window in the middle carries a second piece of footage (a face), and the descriptor and the action are together at the bottom right. Serif swapped for General Sans, and the field is the brief's grainy dark warmth rather than Dwell's daylight. It is the most human of the six and the least typographic; the headline is read across the room rather than at once.",
    goals: {
      position: "People first, words second: SEP as a room you are already half inside.",
      convert: "Descriptor and button are one unit at the bottom right, where the eye lands after the third word.",
      convince: "Two layers of footage, the room and one person in it, say this is filmed, not staged.",
      trust: "The inset face is a member, not a model; the field is the chapter's own footage.",
    },
    references: [REF_DWELL, BRIEF],
  },
  {
    key: "sketch",
    source: "reference",
    title: "The sketch",
    storytelling: "A scribble on cream becomes the headline; the roll along the bottom is the week.",
    rationale:
      "Built from the description of the third reference (sketchy intro, huge, red and sans, a film roll at the bottom). Cream field, a hand-drawn stroke draws itself around the headline's place and fades back as the headline cuts in over it in vermilion, which is allowed as text on cream. A roll of frames runs along the bottom edge, the brief's printed-ephemera motif as motion. It is the daytime, hand-made counterpart to the dark directions, and the only one where the intro is the idea.",
    goals: {
      position: "Human first, modern second: the hand-drawn stroke says people, the heavy sans says now.",
      convert: "Headline, descriptor, button, in one centred column; the roll pulls the eye down toward the schedule.",
      convince: "The roll is evidence: frames from the chapter's own week, not a stock reel.",
      trust: "Cream and vermilion on white space, no scrim, no trick; the plainest of the set.",
    },
    references: [{ label: "Third reference (no link yet)", note: "sketchy intro, huge, red + sans, film roll at the bottom" }, MOBBIN_FINDS[8], MOBBIN_FINDS[4], BRIEF],
  },
  {
    key: "crowd",
    source: "reference",
    title: "The crowd",
    storytelling: "Twelve people at once: the chapter is the field the headline stands on.",
    rationale:
      "Nite Riot's wall of people, with the chapter's own coming-of-age footage in the tiles. Each tile is a face or a moment, duotoned into the palette so twelve clips read as one surface; the headline and the action sit on top of the whole wall under a flat scrim. Tiles arrive one after another in the intro. Of the six it is the most culturally in tune and the most reliant on footage: with real clips it is the strongest direction for the enthusiast, with stand-ins it is a grid.",
    goals: {
      position: "A collective of distinct people, which is the campaign's core idea made visible.",
      convert: "One centred column over the wall: headline, descriptor, button.",
      convince: "Twelve different people in twelve different moments is a chapter, not a committee.",
      trust: "Faces you could meet next week; the duotone keeps it one brand without hiding them.",
    },
    references: [REF_NITE, MOBBIN_FINDS[6], BRIEF],
  },
  {
    key: "collage",
    source: "reference",
    title: "The collage",
    storytelling: "A cut-out, a halftone block and a sticker land on the dark field, then the words.",
    rationale:
      "Cassette's about page as a hero: pieces of printed matter on a dark grainy field, arriving one at a time in the intro. A torn-edge candid cut-out, a halftone block in vermilion, the chapter's mark as an amber sticker, and the words in one column on the right. It is the brief's motif list (stickers, printed ephemera, 1980s editorial weight) made literal, and the direction with the most personality per square inch. The sticker is the favicon mark until the ΣΗΠ wing mark exists as a vector.",
    goals: {
      position: "SEP as a culture with artefacts, which is how the social flyers already present it.",
      convert: "The words and the button are one column on the right, the only still thing on the page.",
      convince: "Physical pieces imply things made: flyers, prints, a room with stuff in it.",
      trust: "The chapter's own mark as a sticker; a real photograph with its edge torn, not a crop.",
    },
    references: [REF_CASSETTE, MOBBIN_FINDS[7], BRIEF],
  },
  {
    key: "middle",
    source: "reference",
    title: "In the middle",
    storytelling: "One person in the middle of the orange field, the headline huge beside them.",
    rationale:
      "FOLLOW.ART's hero on the chapter's own orange flyer field: a candid, flash-lit person in the middle of the frame with a vermilion brush shape behind them, the headline and the action in brown beside them. Vermilion is used only for the brush, never for text, per the brief's contrast rule. This is the direction closest to what visitors already saw on social, so it carries the campaign identity across with the least translation; the brush is the one hand-made element and gives the page its warmth.",
    goals: {
      position: "Continuity with the flyers: the same field, the same heat, one person added.",
      convert: "Headline, descriptor and button stack in one column; nothing competes with them.",
      convince: "A single, specific member rather than a crowd: who you would actually talk to.",
      trust: "The brief's own palette and contrast rule, the chapter's own photography.",
    },
    references: [REF_FOLLOW, BRIEF],
  },
  {
    key: "list",
    source: "mobbin",
    title: "The list",
    storytelling: "One candid frame; the five things SEP believes, one lit at a time.",
    rationale:
      "From the A24 find: a still fills the frame and a list in the lower left carries the content, the current line lit. The list is the brief's five supporting lines, verbatim, so the hero says what the chapter believes without a paragraph; the headline and descriptor sit at the top left, the action under the list. One line is lit at a time on a slow cycle (reduced motion shows the whole list lit). Chosen because it is the most verbal of the Mobbin directions: it positions by statement rather than by picture.",
    goals: {
      position: "Five beliefs, read one at a time: the clearest statement of what SEP is for.",
      convert: "The button sits directly under the list, where the reading ends.",
      convince: "The lines are specific and unhedged; they sound like people, not a programme.",
      trust: "Approved copy only, over one unretouched frame.",
    },
    references: [MOBBIN_FINDS[0], BRIEF],
  },
  {
    key: "portrait",
    source: "mobbin",
    title: "The portrait",
    storytelling: "One member, the whole frame one colour, the words at their feet.",
    rationale:
      "From the Locomotive find: a face fills the frame and the field is a single red. One member, flash-lit, multiplied into the vermilion so the hero is one colour and one person; the headline, descriptor and action in the lower left, nothing else. Chosen as the most intimate of the Mobbin directions and the most restrained: it asks the visitor to look at a person before reading anything. Of the three it depends most on the photograph being good.",
    goals: {
      position: "SEP as individuals: one person is the whole message.",
      convert: "The copy column is the only other thing on the page; the button ends it.",
      convince: "A portrait that holds the frame says this person is worth your evening.",
      trust: "Eye contact and one colour; no scrim, no stack of claims.",
    },
    references: [MOBBIN_FINDS[1], BRIEF],
  },
  {
    key: "daylight",
    source: "mobbin",
    title: "Daylight",
    storytelling: "Cream, black type, the chapter as a coarse red band below.",
    rationale:
      "From the Browserbase and Eventbrite Reconvene finds: a daylight page with the headline and the action on cream, and the people as a full-width band below, rendered coarse (a tiny image scaled up with nearest-neighbour rendering) and multiplied into vermilion. It is the brief's daylight cream variant and the only direction without a dark field, which makes it the calmest and the most professional; the pixel band keeps it from reading as corporate. Chosen because every other direction is at night.",
    goals: {
      position: "Modern and composed: the professional-fraternity half of the positioning line.",
      convert: "Centred column, button in the middle of the page, no footage to wait for.",
      convince: "The band below is the chapter in one frame, abstracted enough to be a mark.",
      trust: "Daylight, black on cream, large margins; the quietest page in the set.",
    },
    references: [MOBBIN_FINDS[2], MOBBIN_FINDS[3], BRIEF],
  },
  {
    key: "letters",
    source: "divergence",
    title: "Through the letters",
    storytelling: "The headline is the window; the chapter is seen through it.",
    rationale:
      "Nike's giant sans and immersion taken one step further: the headline fills the left of the frame and the footage is visible only inside the letterforms, on a cream field with nothing else but the descriptor, the lede and the action. The footage stays a real video (clipped by an SVG text clipPath), with its pause control. It is the most typographic direction and the one that most needs the footage to be lively, since the letters are the only place it shows.",
    goals: {
      position: "The headline is the brand; the people live inside it.",
      convert: "The copy column on the right is the only text; the button is in it.",
      convince: "Movement inside the letters makes the visitor look twice.",
      trust: "Cream, black, no overlay; the footage is unfiltered where it shows.",
    },
    references: [REF_NIKE, BRIEF],
  },
  {
    key: "deadline",
    source: "divergence",
    title: "The deadline",
    storytelling: "How long is left to apply, as the biggest thing on the page.",
    rationale:
      "Nike's countdown as the hero's whole subject, in the campaign's red: the headline above, the clock to the application deadline as the largest element, the action right under it. Cream on vermilion with the button inverted to cream. It is the most direct conversion device in the set and the least about who SEP is, so it belongs late in the cycle (the last week) rather than at launch; the clock rolls to the next year's date when the deadline has passed, so it keeps running on this preview.",
    goals: {
      position: "Confident enough to say only when, not why.",
      convert: "Urgency as the composition; the button is directly under the clock.",
      convince: "A running clock is a reason to act now rather than later.",
      trust: "The approved closing line is the label; the digits only restate it.",
    },
    references: [REF_NIKE, BRIEF],
  },
];

export const SHARED_LAYER_NEEDS_DIRECTIONS: string[] = [
  "Photography and footage: every photo here is a seeded stand-in from picsum.photos so composition and tone can be judged on a real photograph; none is a person. Replace with the brief's candid, direct-flash shots (one portrait for The portrait and In the middle, a face for Scattered's inset, twelve clips for The crowd, eight frames for The sketch's roll) and the rush video at public/campaign/start-your-fire/rush.{webm,mp4} with rush-poster.jpg.",
  "Tokens: theme.css still carries the pre-brief palette; the brief proposes --fire-vermilion #D74311, --fire-orange #F08730, --fire-amber #F6A54C, --fire-burgundy #5A1F12, --fire-cream #FFD7A8 and a new --fire-brown #5C3512. In the middle sets --fire-brown locally until the theme has it.",
  "Font: General Sans is loaded on this route from Fontshare; production self-hosts it. Through the letters uses the font inside an SVG clipPath, which needs the font available before first paint or a reflow after it loads.",
  "Motion: the intros are 1.2–2.6 s, longer than --duration-slow; either add an entrance-duration token or keep intro sequences campaign-local. Each intro is one registered custom property, so reduced motion lands on the final state.",
  "Copy: content.ts still has the superseded lede, eyebrow, event range and secondary href; copy.ts in this folder inlines the approved values from docs/website-copy.md until they are transcribed.",
];
