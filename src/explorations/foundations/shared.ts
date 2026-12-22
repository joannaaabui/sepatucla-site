// Chapter foundations explorations: content and direction metadata shared by the /foundations pages.
// Copy is approved copy from docs/website-copy.md and docs/creative-brief.md. Bracketed text is a placeholder
// for data the chapter has not supplied yet (company directory), never invented content.
import { MEMBERS, CLASSES, type Member } from "../../data/members";

export const ORG = {
  name: "Sigma Eta Pi",
  short: "SEP",
  mark: "ΣΗΠ",
  campus: "UCLA",
  descriptor: "UCLA's co-ed entrepreneurship fraternity",
  positioning: "A professional fraternity at UCLA for people with more than one thing going on.",
  lede: "UCLA's entrepreneurship fraternity, for founders, musicians, designers and people who haven't decided yet.",
  promise: "Meet people who bring you into their world and want to take part in yours.",
  supporting: [
    "Get carried away by the things you love.",
    "Find people who make your world bigger.",
    "Be the spark in someone else's life.",
    "There is still so much you haven't discovered.",
    "Pursue your interests unapologetically.",
  ],
  email: "recruitment@sigmaetapi.com",
};

// Nav for the foundations: the decided items (People, Recruitment, Apply) plus Companies, the future
// directory route the decisions log says to revisit once the chapter has the data.
export const NAV = [
  { href: "/people", label: "People" },
  { href: "/companies", label: "Companies" },
  { href: "/#rush", label: "Recruitment" },
];
export const CTA = { label: "Apply to SEP", href: "https://airtable.com/appSnX1iSjVDpRnfu/pagx7m7xtSaUQWM4S/form" };
export const SECONDARY = { label: "See the schedule", href: "#rush" };

export const RUSH = {
  title: "Come meet us.",
  body: "Get to know our people, hear what we've been working on, and see where you might fit in.",
  range: "Sep 28 – Oct 1",
  closes: "Applications close Sep 29, 11:30 PM.",
  events: [
    { day: "Mon", date: "Sep 28", title: "Meet the Chapter", time: "7–9 PM", location: "De Neve Auditorium", inviteOnly: false },
    { day: "Tue", date: "Sep 29", title: "Social Night", time: "7–9 PM", location: "Pauley Pavilion", inviteOnly: false },
    { day: "Wed", date: "Sep 30", title: "Professional Night", time: "7–9 PM", location: "Bruin Viewpoint Room", inviteOnly: true },
    { day: "Thu", date: "Oct 1", title: "Coffee Chats", time: "7–9 PM", location: "Engineering IV Patio", inviteOnly: true },
  ],
};

export const COUNTS = {
  members: MEMBERS.length,
  classes: CLASSES.length,
};

export const className = (key: string) => CLASSES.find((c) => c.key === key)?.name ?? key;

/** A spread of real members across pledge classes, newest first. */
export function pickMembers(n: number): Member[] {
  const out: Member[] = [];
  const perClass = Math.ceil(n / CLASSES.length);
  for (const c of CLASSES) out.push(...MEMBERS.filter((m) => m.cls === c.key).slice(0, perClass));
  return out.slice(0, n);
}

/** Company directory rows. Names, classes and photos are real; the company fields are placeholders until
 *  the chapter supplies them (docs/design-decisions.md: zero members have a `building` line today). */
export const DIRECTORY = pickMembers(8).map((m) => ({
  name: m.name,
  cls: className(m.cls),
  photo: m.photo,
  company: "[Company]",
  role: "[Role]",
  stage: "[Stage]",
  year: "[Year]",
}));

export interface Direction {
  n: number;
  round: 1 | 2;
  slug: string;
  name: string;
  premise: string;
  from: string;
  face: string;
  why: string;
  risk: string;
}

export const ROUNDS = [
  {
    n: 2,
    title: "Round 2: Linear, Cosmos, Are.na",
    note: "Three directions on the grammar those three systems share: one sans, hierarchy from size and grey, one-pixel rules, nothing decorative. They differ in field, scale and what leads the page.",
  },
  {
    n: 1,
    title: "Round 1, set aside",
    note: "Six divergent directions from the first brief. Kept for the record; not in the running.",
  },
];

export const DIRECTIONS: Direction[] = [
  {
    n: 1,
    round: 1,
    slug: "dwelling",
    name: "Dwelling",
    premise: "Warm paper, olive ink, photographs as the largest element on every page. The chapter reads as a place people live in, not a programme.",
    from: "dwell.au (human, lived-in photography on a warm field); Maze and Cake Equity team sections on Mobbin (candid photo clusters, no cards).",
    face: "Instrument Sans",
    why: "The most direct answer to \"this feels human\". Everything about the hierarchy comes from photo scale and whitespace, so the system has very few rules to learn, and a seasonal hero can be as loud as it likes against a quiet chapter.",
    risk: "Depends on candid photography existing. With headshots alone it reads as a yearbook, and the warm palette drifts towards the campaign's orange unless the two are kept apart.",
  },
  {
    n: 2,
    round: 1,
    slug: "registry",
    name: "Registry",
    premise: "A dark olive field, monochrome portraits in a ruled grid, small type. People and companies are records in an index, and the index is the brand.",
    from: "The Runner team page you attached; Linear's team grid and Varsity's portfolio table on Mobbin.",
    face: "Geist",
    why: "It takes the alumni and startup databases seriously as the chapter's permanent surfaces: the ruled row is the one component everything else is built from. Monochrome photos make 81 headshots of differing quality look like one set.",
    risk: "Reserved to the point of cold. The \"it fraternity\" energy has to come entirely from the campaign layer, and the small type needs discipline on mobile.",
  },
  {
    n: 3,
    round: 1,
    slug: "prospectus",
    name: "Prospectus",
    premise: "White, a hard twelve-column grid, large numerals and one institutional blue. The chapter presents itself the way a school or a fund does.",
    from: "VEST at UCLA (blue, institutional claims) read against AKPsi's about page; Exa and Varsity directory sections on Mobbin for the ruled, numbered table.",
    face: "Schibsted Grotesk",
    why: "The professionalism you asked for, made structural rather than decorative: the grid and the numbers do the persuading. UCLA blue as the only colour ties the chapter to campus without quoting the campaign palette.",
    risk: "Closest to what VEST already does. Differentiation has to come from rigour and real figures, and it reads corporate if the type scale is not pushed hard enough.",
  },
  {
    n: 4,
    round: 1,
    slug: "poster",
    name: "Poster",
    premise: "Black on white at poster scale, heavy General Sans, one full-bleed gold field. Everything is big, flush-left and declarative.",
    from: "The confidence of the campaign flyers carried into the permanent layer; SSENSE-style editorial headers from the earlier exploration bank; UCLA gold reclaimed as a field rather than a highlight.",
    face: "General Sans",
    why: "The \"premier\" claim, said out loud. Using the campaign's own face for the chapter means every season's hero and the permanent pages share one voice, and the gold field says UCLA without a logo.",
    risk: "Loud foundations leave the campaign less room; the hero has to be louder still or it disappears. Gold and the campaign orange sit close, so the pairing needs a rule.",
  },
  {
    n: 5,
    round: 1,
    slug: "studio",
    name: "Studio",
    premise: "Near-black, hairline rules, 14px body, tabular figures. The site behaves like the product dashboards the members build.",
    from: "Linear and Attio on Mobbin (one-pixel lines, dense tables, people as rows); Height's team list.",
    face: "Inter",
    why: "Speaks to the builder audience in their own register and makes the databases feel native: a directory is a table, a member is a row, and search is expected. The darkest, most neutral base, so any campaign colour reads at full strength on top.",
    risk: "Looks like every startup's marketing site. Belonging and warmth have to come from the photography and the copy, because the chrome gives none.",
  },
  {
    n: 6,
    round: 1,
    slug: "glasshouse",
    name: "Glasshouse",
    premise: "Photography is the page; text sits on frosted translucent panels. The nav is a floating pill, sections are panels over one continuous image.",
    from: "traced.life (frosted pill nav and product card over a street photograph); Pitch's team page on Mobbin for photo-first layouts.",
    face: "Manrope",
    why: "The only direction where the photograph is the surface, so \"human\" and \"premium\" come from the same move. Translucency is used as layering, not lighting: blur over an image, no glow, no gradient, no shadow.",
    risk: "Needs full-bleed candid photography on every page; with placeholders it is a theory. Backdrop blur costs on low-end phones and the panels must never become cards with shadows.",
  },
  {
    n: 7,
    round: 2,
    slug: "night",
    name: "Night",
    premise: "Linear's register: a near-black field, Inter at 500 with tight tracking for every heading, grey body copy, pill buttons, full-width hairlines between sections and a grid of square monochrome portraits.",
    from: "linear.app (home, about, team grid): #08090A field, 56px headings at weight 510 and -2.2% tracking, 15px #8A8F98 body, 1px rules, white pill buttons.",
    face: "Inter",
    why: "Linear's marketing site is not a dashboard, which is what round one's Studio became. It is big quiet headlines, grey paragraphs and air, with the team grid as the one warm moment. That carries the \"premier\" claim without raising its voice, and a campaign hero in full colour reads at full strength on it.",
    risk: "The most imitated site on the internet. It is distinct only if the photography is good and the copy stays short; a wall of grey paragraphs turns it into every seed-stage landing page.",
  },
  {
    n: 8,
    round: 2,
    slug: "gallery",
    name: "Gallery",
    premise: "Cosmos's register: white, a tight grotesk at 500 with -3% tracking, a centred wordmark, a wall of photographs in a masonry grid, display-size lists, and off-white tiles for the events.",
    from: "cosmos.so (home, discover): white field, 48px headings at weight 500 and -3% tracking, 16px body in warm grey, #F4F4F2 tiles with a 12px radius, black pill buttons, 16px image gaps, centred wordmark with Menu left and Sign up right.",
    face: "Geist",
    why: "The only one of the three that is image-first, so it is where \"human\" and \"it\" meet: members are the content, shown at scale and in colour, the way Cosmos shows what its users save. The display-size company list is a directory that looks like a brand roster rather than a spreadsheet.",
    risk: "Needs sixty good photographs, not sixty headshots of differing quality; the wall exposes every weak one. The centred wordmark and the tiles are Cosmos's most recognisable moves and have to be made the chapter's own.",
  },
  {
    n: 9,
    round: 2,
    slug: "archive",
    name: "Archive",
    premise: "Are.na's register: a light grey field, Arial at 13px, bold 19px headings, breadcrumbs, grey and black buttons with a 3px radius, two-column info lists, and square bordered blocks for people.",
    from: "are.na (home, about, profile and channel pages): #000 or near-white fields, Arial (\"areal\") at 12.5px and 19.2px, no tracking, #E2DFE9 buttons with a 3px radius, breadcrumb titles, Info and View columns on a hairline, outlined square blocks.",
    face: "Arial / Helvetica, system",
    why: "The most honest answer to \"alumni database, startup database\": the site is an index and says so. No web font, no display scale, no imagery as decoration; the hierarchy is bold versus regular and black versus grey. It is the hardest of the three to confuse with a startup landing page, and the cheapest to run for years.",
    risk: "Reads as a tool, not a fraternity. Belonging has to come from the photographs in the blocks and from the campaign layer, and small Arial needs a strict 4px rhythm or it looks unfinished rather than deliberate.",
  },
];
