// Site directions: six ways the whole site can look below the locked campaign hero. Preview only
// (/directions); nothing here is imported by a production page. Copy is the approved copy transcribed in
// src/campaigns/start-your-fire/content.ts; people are real members; projects are the labelled placeholders.
import { CAMPAIGN, HERO, HOMEPAGE, RUSH_NIGHTS } from "../../campaigns/start-your-fire/content";
import { MEMBERS, CLASSES, type Member } from "../../data/members";

export { CAMPAIGN, HERO, HOMEPAGE, RUSH_NIGHTS, MEMBERS, CLASSES };

export const ORG = {
  name: "Sigma Eta Pi",
  campus: "UCLA",
  email: "recruitment@sigmaetapi.com",
  indexHeading: HOMEPAGE.hero.indexHeading, // "Who's in the room" (approved 2026-12-22)
};

export const NAV = [
  { href: "/people", label: "People" },
  { href: "/alumni", label: "Alumni" },
  { href: "/recruitment", label: "Recruitment" },
];
export const APPLY = HOMEPAGE.navCta;

/** Stand-in candids: four frames captured from the chapter's own reel (public/campaign/start-your-fire/frames),
 *  each with the crop that keeps the people in frame. Real candid photography replaces them. */
export const CANDIDS = [
  { src: "/campaign/start-your-fire/frames/candid-guitars.jpg", pos: "50% 62%" },
  { src: "/campaign/start-your-fire/frames/candid-beach.jpg", pos: "50% 78%" },
  { src: "/campaign/start-your-fire/frames/candid-flash.jpg", pos: "50% 52%" },
  { src: "/campaign/start-your-fire/frames/candid-table.jpg", pos: "50% 50%" },
];
export const candid = (i: number) => CANDIDS[i % CANDIDS.length];

export const COUNTS = { members: MEMBERS.length, classes: CLASSES.length, nights: RUSH_NIGHTS.length };

export const className = (key: string) => CLASSES.find((c) => c.key === key)?.name ?? key;

/** A spread of real members across pledge classes, newest first. */
export function pickMembers(n: number): Member[] {
  const out: Member[] = [];
  const perClass = Math.ceil(n / CLASSES.length);
  for (const c of CLASSES) out.push(...MEMBERS.filter((m) => m.cls === c.key).slice(0, perClass));
  return out.slice(0, n);
}

export interface SiteDirection {
  n: number;
  round: 1 | 2 | 3;
  slug: string;
  name: string;
  premise: string;
  from: string;
  why: string;
  risk: string;
  /** Round 2 only: the settings of the converged system this refinement tests. */
  knobs?: Knobs;
}

/** The axes round 2 tests on the converged system. Each refinement is one setting of these. */
export interface Knobs {
  header: "wordmark-centre" | "wordmark-left";
  rules: "lists" | "sections" | "none";
  schedule: "rows" | "tiles";
  people: "faces" | "index" | "wall";
  scale: "base" | "large";
  footer: "column" | "wordmark";
}

export const ROUNDS = [
  {
    n: 3,
    title: "Round 3: three exits for the hero",
    note:
      "The homepage is the hero alone; following a link closes it. The shipped exit (Curtain.astro) rises the page sheet while the hero recedes. These three are other closings, each the real homepage with the real links, so the hand-off to the next page is judged for real. Mobbin scroll-morph references in docs/site-directions.md, \"Exits\".",
  },
  {
    n: 2,
    title: "Round 2: six refinements of the converged system",
    note:
      "Ledger as the base with the Wall's faces and date tiles, on the Gallery tokens. Each refinement is one setting of the six open questions (header, rules, schedule, people, scale, footer) so the second convergence can be decided per question rather than per page.",
  },
  {
    n: 1,
    title: "Round 1: six directions for the site below the hero",
    note:
      "The hero is locked (the kinetic stack on the flyer field). Each direction is the rest of the homepage built from the same approved copy, real members and the placeholder projects, with its own field, density, type scale, navigation and footer. The brief for the round is \"contemporary\". References are Mobbin sections found 2026-12-22.",
  },
];

export const DIRECTIONS: SiteDirection[] = [
  {
    n: 13, round: 3, slug: "exit-split", name: "Split",
    premise: "The hero tears along a seam at its middle; the next page's surface opens in the gap and widens until the hero is gone.",
    from: "Oryzo's hero, which splits on scroll; the Zara editorial cover's cut",
    why: "The most graphic of the three and the closest to the campaign's flyer energy: a tear, not a fade. The seam is at the type's height, so the headline is the last thing to go.",
    risk: "A single element cannot move two halves apart, so the halves stay put and the gap eats them; on a slow machine it can read as a glitch.",
  },
  {
    n: 14, round: 3, slug: "exit-iris", name: "Iris",
    premise: "The hero contracts to a rounded card, then to a point at the centre, over the next page's surface.",
    from: "metic.'s vanishing point, Doordash Design's centred object with a counter, Phantom's inset hero card",
    why: "The literal closing of the hero: it becomes a card, then a point. The rounded corners tie it to the page sheet and the shipped exit.",
    risk: "The centre of the hero is the reel's or the field's least interesting area, so the last frames are a dim square; the type is clipped off early.",
  },
  {
    n: 15, round: 3, slug: "exit-push", name: "Push",
    premise: "A scroll, not a wipe: the page sheet rises as if scrolled while the hero drifts up at a third of the speed and dims.",
    from: "Glide's hero card with the sheet beneath it, Slack's curved footer roll",
    why: "What Joanna first asked for, the scroll-down, played as the exit: no scaling, so the hero keeps its full size until the sheet covers it, the way a page scrolls.",
    risk: "The least distinct from an ordinary navigation; the parallax is subtle enough to miss, and the dim does most of the work.",
  },
  {
    n: 1,
    round: 1,
    slug: "ledger",
    name: "Ledger",
    premise:
      "White, hairlines, an index. Every section is a ruled list at display size: the nights as rows, the projects numbered, every member's name in columns under \"Who's in the room\", and the wordmark cut off the bottom of the page.",
    from: "Eventbrite's schedule rows, Analogue Agency's ruled team list, MOUTHWASH Studio's filter list, Legora's oversized footer wordmark (Mobbin).",
    why: "The most verbal and the most contemporary-editorial of the six: no tiles, no wells, just type and rules, so the page reads like a programme. The name index is the first place the approved \"Who's in the room\" heading actually works, and the footer wordmark gives the chapter a signature without a logo.",
    risk: "Rules were ruled out of the chapter layer in the Gallery decision; this direction argues for one exception. Sixty-seven names in columns are only as good as the names.",
  },
  {
    n: 2,
    round: 1,
    slug: "gallery",
    name: "Gallery",
    premise:
      "The chosen foundations, finished: white, off-white tiles for the nights, a masonry wall of members, portrait media for the projects, a centred wordmark and pill buttons.",
    from: "cosmos.so; Mother Design's people grid and MOUTHWASH Studio's ecosystem grid (Mobbin).",
    why: "The baseline every other direction is measured against. It is already decided and partly built, so it is the cheapest to ship and the calmest under a loud hero; the comparison shows what the other five add or lose.",
    risk: "It is the most familiar of the six, and the tiles and the centred wordmark are Cosmos's moves. Contemporary only if the photographs are strong.",
  },
  {
    n: 3,
    round: 1,
    slug: "poster",
    name: "Poster",
    premise:
      "Bands. Each section is a full-bleed poster in one of the campaign's fields (orange, black, cream, vermilion) with a headline in Clash Display at 8vw, and a tape of the schedule running across the orange band.",
    from: "Büro's tape band, Freshman's red marquee, Cloudstudio's full-bleed work tiles (Mobbin); the Fall 2026 social flyers.",
    why: "The site that most looks like the flyers people have already seen: the hero's voice carried through the whole page instead of stopping at the fold. It is the loudest and the most obviously \"campaign\".",
    risk: "It is a campaign site, not a chapter site: next year's cycle would have to rebuild every band. Clash Display below the hero breaks the sans-only chapter rule unless the chapter adopts it.",
  },
  {
    n: 4,
    round: 1,
    slug: "night",
    name: "Night",
    premise:
      "The hero's black never ends. Cream type on the campaign black for the whole page, vermilion on the actions only, the nights as a ticket list with large dates, the members as a grid of square monochrome portraits.",
    from: "DICE's event page, Linear's team grid, Epidemic Sound's community opener (Mobbin).",
    why: "The hero lands on the orange field; this direction says the site is the night the flyers advertise. Dark pages read as contemporary by default and the monochrome grid makes sixty-seven headshots of differing quality one set.",
    risk: "The orange hero on a black page is a hard cut at the fold, and dark pages hide weak photographs less than they seem to. Long reading on black tires.",
  },
  {
    n: 5,
    round: 1,
    slug: "paper",
    name: "Paper",
    premise:
      "Warm cream, near-black ink, headlines on two lines with the second line indented, body copy in two columns, small precise photographs with air around them, the schedule set as a programme.",
    from: "Savor's \"Who we are\", Givingli's manifesto, incident.io's founders' note (Mobbin).",
    why: "The quietest and the most grown-up: it treats the visitor as a reader. The cream sits between the flyer orange and the chapter's white, so the hero's field fades into the page instead of cutting against it.",
    risk: "Quiet becomes dull without good copy and real photographs, and two-column text needs discipline on phones. The least \"it fraternity\" of the six.",
  },
  {
    n: 6,
    round: 1,
    slug: "wall",
    name: "Wall",
    premise:
      "Dense and image-first. Full-bleed grids with two-pixel gaps: four black tiles for the nights with the date as the biggest thing on them, four project tiles with the title on a flat band, and every member's face in one wall.",
    from: "ClickUp's wall of faces, Patreon's creator grid, Vucko's project row, Cloudstudio's overlaid titles (Mobbin).",
    why: "The chapter as a crowd: the claim that SEP is people is made by showing all of them at once, and the page needs almost no copy. It is the direction that scales best as the chapter grows.",
    risk: "It needs sixty-seven decent photographs and eight real project images to work; with placeholders it is a spreadsheet. The densest page is also the heaviest.",
  },
  {
    n: 7, round: 2, slug: "quiet", name: "Quiet",
    premise: "The converged system at its calmest: Gallery header, hairlines inside lists only, the nights as rows, a strip of twelve faces, the base scale, the centred footer column.",
    from: "Round 1: Ledger's lists on Gallery's chrome.", why: "The control for round 2: every other refinement changes one or two settings from this.", risk: "Could be too quiet after the hero.",
    knobs: { header: "wordmark-centre", rules: "lists", schedule: "rows", people: "faces", scale: "base", footer: "column" },
  },
  {
    n: 8, round: 2, slug: "ruled", name: "Ruled",
    premise: "The full Ledger reading: wordmark left, a hairline at every section boundary, the name index instead of faces, the wordmark cut off the footer.",
    from: "Round 1: Ledger.", why: "Tests whether the rules and the index carry the page without photographs.", risk: "Text-only people; the index is a list of names until the chapter fills in what they do.",
    knobs: { header: "wordmark-left", rules: "sections", schedule: "rows", people: "index", scale: "base", footer: "wordmark" },
  },
  {
    n: 9, round: 2, slug: "big", name: "Big",
    premise: "Quiet, scaled up: the display step at 4.5rem, the closing statement at 7rem, the footer wordmark.",
    from: "Round 1: Ledger's closing and footer.", why: "Tests how far the chapter layer can follow the hero's size before it competes with it.", risk: "Two giant statements on one page (the hero and the closing) may be one too many.",
    knobs: { header: "wordmark-centre", rules: "lists", schedule: "rows", people: "faces", scale: "large", footer: "wordmark" },
  },
  {
    n: 10, round: 2, slug: "tiled", name: "Tiled",
    premise: "The Wall reading: no rules at all, the nights as four date-first tiles, every member's face in one wall on the homepage, the centred footer.",
    from: "Round 1: Wall.", why: "Tests the two Wall pieces inside the converged system, with whitespace instead of rules doing the separating.", risk: "Sixty-seven faces on the homepage is a long scroll before the closing.",
    knobs: { header: "wordmark-centre", rules: "none", schedule: "tiles", people: "wall", scale: "base", footer: "column" },
  },
  {
    n: 11, round: 2, slug: "names", name: "Names",
    premise: "Ruled, but at the large scale and with the centred footer: wordmark left, hairlines inside lists, rows, the name index, the big closing.",
    from: "Round 1: Ledger.", why: "Separates the index from the section rules: is it the list of names or the lines that make Ledger read as an index?", risk: "Same as Ruled: names only.",
    knobs: { header: "wordmark-left", rules: "lists", schedule: "rows", people: "index", scale: "large", footer: "column" },
  },
  {
    n: 12, round: 2, slug: "hybrid", name: "Hybrid",
    premise: "The predicted winner: Gallery header, hairlines inside lists, the date tiles for the nights, the faces strip, the large scale, the footer wordmark.",
    from: "Round 1: Ledger, Wall and Gallery, one piece each.", why: "The tiles make the week readable at a glance, the faces make the people real, the scale keeps the hero's confidence, the wordmark signs the page.", risk: "The most moves of the six; the risk is that it reads as assembled rather than designed.",
    knobs: { header: "wordmark-centre", rules: "lists", schedule: "tiles", people: "faces", scale: "large", footer: "wordmark" },
  },
];
