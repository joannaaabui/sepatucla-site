// START YOUR FIRE — approved campaign copy, transcribed from docs/website-copy.md (approved 2026-12-22).
// Do not paraphrase the locked lines; change the doc first, then this file.
import type { Action, Event, Project, Feature } from "../../data/types";

/** A candid for the homepage: the image, its crop, and the shot the approved copy asked for (website-copy.md
 *  §03 and §05). Until the photo shoot, the images are frames from the chapter's own reel
 *  (public/campaign/start-your-fire/frames); the brief is what replaces each one. */
export interface Candid { src: string; pos: string; brief: string }
const FRAMES = "/campaign/start-your-fire/frames/";

export const CAMPAIGN = {
  slug: "start-your-fire",
  org: "SEP UCLA",
  headline: "START YOUR FIRE.",                                   // locked
  descriptor: "For people with more than one thing going on.",    // locked
  promise: "Meet people who bring you into their world and want to take part in yours.",
  concept:
    "Passion is contagious. The people we surround ourselves with introduce us to new interests, expand our ambitions and inspire us to pursue things we might have never considered.",
  supporting: [
    "Get carried away by the things you love.",
    "Find people who make your world bigger.",
    "Be the spark in someone else's life.",
    "There is still so much you haven't discovered.",
    "Pursue your interests unapologetically.",
  ],
  // One primary label everywhere (website-copy.md, Global) and one secondary label; the secondary
  // points at the schedule on /recruitment (the homepage is the hero alone from 2026-12-22).
  cta: { href: "https://airtable.com/appSnX1iSjVDpRnfu/pagx7m7xtSaUQWM4S/form", label: "Apply" } as Action,
  secondaryCta: { href: "/recruitment#rush", label: "See the schedule" } as Action,
  // Fall 2026 (docs/creative-brief.md, Dates).
  dates: { applicationsDue: "Sep 29, 11:30 PM", eventsRange: "Sep 28 – Oct 1" },
  positioning: "A professional fraternity at UCLA for people with more than one thing going on.",
};

/** How a night's title breaks in the kinetic hero only; "\n" is a line break there (Joanna, 2026-12-22:
 *  NIGHT on its own line, still part of PROFESSIONAL). The schedule keeps the one-line titles. */
const HERO_BREAKS: Record<string, string> = { "Meet the Chapter": "Meet the\nChapter", "Professional Night": "Professional\nNight" };

/** The four rush nights (website-copy.md §02; the chapter's announcement of 2026-09-22). One source for the
 *  hero's stack (title + short date) and the timeline (day-first date, time, place, entry). */
export const RUSH_NIGHTS = [
  { day: "Mon", date: "Sep 28", title: "Meet the Chapter", time: "7–9 PM", location: "De Neve Auditorium", inviteOnly: false },
  { day: "Tue", date: "Sep 29", title: "Social Night", time: "7–9 PM", location: "Pauley Pavilion", inviteOnly: false },
  { day: "Wed", date: "Sep 30", title: "Professional Night", time: "7–9 PM", location: "Bruin Viewpoint Room", inviteOnly: true },
  { day: "Thu", date: "Oct 1", title: "Coffee Chats", time: "7–9 PM", location: "Engineering IV Patio", inviteOnly: true },
];

const EVENTS: Event[] = RUSH_NIGHTS.map(({ day, date, title, time, location, inviteOnly }) => ({
  date: `${day} · ${date}`,
  title,
  time,
  location,
  inviteOnly,
}));

/** The kinetic hero (Joanna's final cut, 2026-12-22; built in KineticHero.astro from the kinetic exploration).
 *  The locked headline is set with a star in place of the full stop; the nights are the four event titles with
 *  their dates; the labels are Joanna's shortened "Apply" and "See schedule" (website-copy.md §01, 2026-12-22).
 *  No eyebrow, lede or event line: the stack is the whole hero. */
export const HERO = {
  title: "START YOUR FIRE",
  /** The chapter's name, after the title's star, set like the nights' dates (Joanna's pick, 2026-12-22: placement 3
   *  of the six on /explorations). The kinetic hero is the homepage's alone since 2026-12-22, so this is the only
   *  hero that carries it; a page that renders KineticHero again passes HERO.brand with the rest of HERO. */
  brand: "SIGMA ETA PI",
  /** The corner line, bottom-right of the hero (website-copy.md §01; Joanna, 2026-12-22). */
  tagline: "UCLA's co-ed entrepreneurship fraternity",
  nights: RUSH_NIGHTS.map(({ title, date }) => ({ title: HERO_BREAKS[title] ?? title, date })),
  /** The nights and See schedule point at the schedule on the same page (#rush): from 2026-12-23 the homepage
   *  carries the case and the nights under the hero (docs/information-architecture.md), and the campaign page
   *  renders the hero over its own schedule. */
  nightsHref: "#rush",
  primary: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,
  secondary: { href: "#rush", label: "See schedule" } as Action,
  /** The chapter's reel: an 8 s, 480 px stand-in capture (seconds 29.5–37.5) until the real export lands. */
  reel: { src: "/campaign/start-your-fire/rush.webm", poster: "/campaign/start-your-fire/rush-poster.jpg" },
};

// The approved homepage sections (website-copy.md §01–§06). From 2026-12-23 the homepage is the kinetic hero
// and the case in one scroll (docs/information-architecture.md, "The homepage carries the case"): §03
// Positioning, §04 Work and §05 Community as the proof, This is for you if, then §02 the nights and §06 the
// close. §02 and §06 also make the Recruitment page. One idea throughout — SEP is people who are genuinely
// excited about what they do, and who make each other's lives more interesting.
// Everything in [brackets] is a placeholder to replace with verified SEP assets before publishing.
export const HOMEPAGE = {
  navCta: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,

  // §01 as approved: the kinetic hero renders only the stack (HERO above), but these rows are approved copy
  // and the explorations read them, so they stay transcribed here.
  hero: {
    eyebrow: "Sigma Eta Pi · UCLA · Fall rush",
    eventLine: `${CAMPAIGN.dates.eventsRange} · Applications close ${CAMPAIGN.dates.applicationsDue}`,
    lede: "UCLA's entrepreneurship fraternity, for founders, musicians, designers and people who haven't decided yet.",
    primary: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,
    secondary: { href: "/recruitment#rush", label: "See the schedule" } as Action,
    indexHeading: "Who's in the room",
  },

  rush: {
    title: "Come meet us.",
    body: "Get to know our people, hear what we've been working on, and see where you might fit in.",
    events: EVENTS,
    closes: `Applications close ${CAMPAIGN.dates.applicationsDue}.`,
  },

  positioning: {
    title: CAMPAIGN.supporting[0], // Get carried away by the things you love.
    paragraphs: [
      "We start companies. We make music. We design clothes, shoot films, write code and pursue ideas simply because we can't stop thinking about them.",
      "SEP brings these people together.",
    ],
    photos: [
      { src: FRAMES + "candid-guitars.jpg", pos: "50% 62%", brief: "Candid photo: a member at a studio desk, sketches everywhere" },
      { src: FRAMES + "candid-beach.jpg", pos: "50% 78%", brief: "Candid photo: a DJ set in a small room, crowd lit by one light" },
      { src: FRAMES + "candid-flash.jpg", pos: "50% 52%", brief: "Candid photo: a pop-up storefront, members in the doorway" },
    ] as Candid[],
  },

  work: {
    title: "What we're building.",
    subtitle: "Take a look at the things our members are putting into the world.",
    // PLACEHOLDER DATA (2026-12-22): fictional members, companies and projects for the interview demo; replace with real data.
    // Four of the eight fictional projects in src/data/projects.ts, in the approved bracket form; Joanna supplies the
    // real four (needed by 2026-12-29). imageNote is empty so the thumbnail is a plain box, not a labelled one.
    projects: [
      { title: "Hillside", byline: "Founded by Anika Raman and Diego Castellanos", outcome: "Student-run food-delivery co-op on the Hill; MVP live in three dorms, 400 orders in the first week", imageNote: "" },
      { title: "Groundwork", byline: "Built by Jasmine Thornton and Henry Okoro", outcome: "Climate-data tool for small farms; MVP with six growers in the Central Valley", imageNote: "" },
      { title: "Kindling", byline: "Founded by Rohan Desai-Park and Katherine Zhao", outcome: "Payments app for small creators; pre-seed, 2,000 creators on the waitlist", imageNote: "" },
      { title: "Last Rental", byline: "Produced by Rosa Delgado", outcome: "Documentary on Westwood's last video store; screened in the Hammer's student series", imageNote: "" },
    ] as Project[],
  },

  community: {
    title: CAMPAIGN.supporting[1], // Find people who make your world bigger.
    paragraphs: [
      CAMPAIGN.promise,
      "Get introduced to something you never thought you'd love. Bring someone along to the things you do.",
      CAMPAIGN.supporting[3], // There is still so much you haven't discovered.
    ],
    // The strip of faces under "Who's in the room" is real members (members.ts); these are the candids the
    // shoot owes the section, kept as the shot list.
    photos: [
      { src: FRAMES + "candid-flash.jpg", pos: "50% 52%", brief: "Candid photo: two members laughing, flash, slightly blurred" },
      { src: FRAMES + "candid-beach.jpg", pos: "50% 78%", brief: "Candid photo: a group on a late-night walk" },
      { src: FRAMES + "candid-table.jpg", pos: "50% 50%", brief: "Candid photo: someone showing a friend their work on a phone" },
      { src: FRAMES + "candid-guitars.jpg", pos: "50% 62%", brief: "Candid photo: a kitchen table covered in a project" },
    ] as Candid[],
    indexHeading: "Who's in the room",
    more: { href: "/people", label: "Everyone" } as Action,
    /** The wall of wordmarks (LogoWall, 2026-12-23): the companies come from members.ts (alumniCompanies(),
     *  placeholder data until Joanna supplies the real list); the figure is "<count> <unit>". Title is draft
     *  copy (website-copy.md, campaign page draft section). */
    alumni: { title: "Where members went.", unit: "companies", more: { href: "/alumni", label: "Alumni" } as Action },
  },

  // PROPOSED COPY (2026-12-22): the self-portrait, written as an invitation, never as criteria (creative brief:
  // the explorer is put off by anything that reads as a bar). The last line leaves room for being unsure.
  // Homepage move 04 (docs/information-architecture.md); the four objections that go with it are not written yet.
  forYou: {
    title: "This is for you if…",
    lines: [
      "You're already making something and want people who'll take it seriously.",
      "You have a half-idea and no team.",
      "You have more than one thing going on and don't want to pick.",
      "You'd rather be in the room than read about it afterwards.",
      "You're not sure yet. That counts.",
    ],
  },

  finalCta: {
    title: "Start somewhere.",
    body: "Whether you're pursuing something you love or still figuring out what that is, we'd love to meet you.",
    primary: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,
    // The schedule on the same page: the homepage and Recruitment both carry #rush.
    secondary: { href: "#rush", label: "See the schedule" } as Action,
    closes: `Applications close ${CAMPAIGN.dates.applicationsDue}.`,
  },
};

// What you get: PROPOSED COPY (2026-12-22), not rendered since 2026-12-23. It made the case page's second move;
// it is off the homepage scroll until Joanna confirms the facts in it (the class size, the pitch nights and
// demo days) and approves the rows (docs/design-decisions.md, 2026-12-23). Kept so the section can come back
// as a FeatureGrid under the positioning when it does.
export const WHAT_YOU_GET = {
  title: "What you get.",
  items: [
    { figure: "01", title: "A room that's already building", body: "Members who are starting companies, releasing music and shipping products, and who'll show you how they did it." },
    { figure: "02", title: "People who take your side project seriously", body: "Bring a half-idea to a chapter meeting and leave with a team, a deadline and someone's older sibling's phone number." },
    { figure: "03", title: "Alumni who pick up", body: "Thirty-plus companies on the other end of an introduction, from founders to the people who hire at them." },
    { figure: "04", title: "A pledge class", body: "The eight to twelve people you go through it with, and know for the rest of your life." },
    { figure: "05", title: "A reason to ship", body: "Pitch nights, demo days and chapter deadlines you would never set for yourself." },
    { figure: "06", title: "Somewhere to be on a Thursday", body: "Dinners, trips and the parties afterwards. A fraternity, not a club." },
  ] as Feature[],
};

// /recruitment: one page about the events and the application (website-copy.md §02 and §06); no copy of
// its own. The kinetic hero is the homepage's alone (Joanna, 2026-12-22); this page opens with its title
// and the dates line, the primary action beside them.
export const RECRUITMENT = {
  title: "Recruitment",
  description: `Rush week ${CAMPAIGN.dates.eventsRange}. ${HOMEPAGE.rush.closes}`,
  primary: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,
  rush: HOMEPAGE.rush,
  finalCta: HOMEPAGE.finalCta,
};

// /start-your-fire: the page about the campaign itself (Joanna presents it; docs/information-architecture.md,
// 2026-12-23). It renders the production hero over its own schedule, then the idea, the system, the intro, the
// chapter's Instagram and the nights. The brief's lines are verbatim (docs/creative-brief.md); the section
// titles and ledes are DRAFT COPY (2026-12-23) in docs/website-copy.md, "Campaign page", for Joanna's approval.
// Colour values are the ones theme.css renders.
const INTRO = "/campaign/start-your-fire/intro/";

export const CAMPAIGN_PAGE = {
  title: "The campaign",
  description: "START YOUR FIRE, Sigma Eta Pi's Fall 2026 recruitment campaign: the idea, the palette, the type and the hero.",

  idea: {
    title: "Passion is contagious.", // the first sentence of the brief's concept
    paragraphs: [
      "The people we surround ourselves with introduce us to new interests, expand our ambitions and inspire us to pursue things we might have never considered.",
      CAMPAIGN.promise,
      CAMPAIGN.positioning,
    ],
    lines: CAMPAIGN.supporting,
  },

  system: {
    title: "The system.",
    body: "The palette is sampled from the chapter's five Fall 2026 flyers. The campaign sets Clash Display and Switzer; the chapter's pages stay in Geist.",
    palette: [
      { name: "Vermilion", token: "--fire-vermilion", hex: "#E43C20" },
      { name: "Orange", token: "--fire-orange", hex: "#FF7A24" },
      { name: "Amber", token: "--fire-amber", hex: "#FFB64D" },
      { name: "Yellow", token: "--fire-yellow", hex: "#FFD100" },
      { name: "Burgundy", token: "--fire-burgundy", hex: "#6F1727" },
      { name: "Brown", token: "--fire-brown", hex: "#5C3512" },
      { name: "Black", token: "--fire-black", hex: "#171311" },
      { name: "Cream", token: "--fire-cream", hex: "#FFF3DE" },
    ],
    field: { name: "The flyer field", note: "#F6A54C to #B16021, the gradient of the chapter's flyers, under film grain" },
    rule: {
      title: "Vermilion is never text on the orange field.",
      body: "The pairing measures 1.75:1, under the 3:1 floor for large text. Text on orange is brown or burgundy; vermilion is for marks only.",
      pairs: [
        { ink: "--fire-brown", label: "Brown", text: true },
        { ink: "--fire-burgundy", label: "Burgundy", text: true },
        { ink: "--fire-vermilion", label: "Vermilion", text: false },
      ],
    },
    type: [
      { face: "Clash Display Bold", role: "The headline and the nights", sample: "START YOUR FIRE", style: "display" },
      { face: "Switzer Semibold", role: "The dates, the actions and the corner line", sample: "Sep 28 · See schedule", style: "sans" },
      { face: "Geist", role: "Everything on the chapter's pages", sample: CAMPAIGN.positioning, style: "chapter" },
    ],
  },

  intro: {
    title: "The intro.",
    body: "The reel plays first. It lifts, the orange field rises, and the nights fall into place from the bottom up; the title lands last.",
    // Stills from the capture of 2026-12-23 (docs/screenshots/hero-timing-2026-12-23), at 1440 wide.
    frames: [
      { src: INTRO + "1.65s.jpg", time: "1.65 s" },
      { src: INTRO + "2.0s.jpg", time: "2.0 s" },
      { src: INTRO + "2.5s.jpg", time: "2.5 s" },
      { src: INTRO + "3.3s.jpg", time: "3.3 s" },
      { src: INTRO + "4.0s.jpg", time: "4.0 s" },
      { src: INTRO + "settled.jpg", time: "Settled" },
    ],
    // The beats, from KineticHero.astro's CONFIG (Joanna's timing from the tuner, 2026-12-23).
    beats: [
      { when: "0 – 1.6 s", what: "The reel plays. The only line on it is SIGMA ETA PI, set like the title." },
      { when: "1.5 – 2.1 s", what: "The name sets off upward in one move; the reel lifts; the orange field rises from the bottom edge and settles." },
      { when: "1.9 – 3.5 s", what: "The stack falls from above the top edge, Coffee Chats first, each line a beat later, the title last." },
      { when: "2.1 – 3.6 s", what: "A scripted hover pass lights each night from the bottom up as it lands." },
      { when: "4.8 s", what: "Apply fades in and the header comes back." },
    ],
    live: { href: "/", label: "See it live" } as Action,
  },

  social: {
    title: "On @sepatucla.",
    body: "The campaign ran on the chapter's Instagram: the rush announcement on Sep 22, the reel on Sep 26.",
    handle: { href: "https://www.instagram.com/sepatucla/", label: "@sepatucla" } as Action,
    posts: [
      { href: "https://www.instagram.com/p/DdnC-g5GLq1/", label: "Rush announcement", date: "Sep 22" },
      { href: "https://www.instagram.com/p/Ddw7RumSZve/", label: "Campaign reel", date: "Sep 26" },
    ],
    // Four frames from the reel (public/campaign/start-your-fire/frames).
    frames: HOMEPAGE.community.photos,
  },
};

/** The line over the week-as-a-flow figure (ApplicationFlow.astro) on the homepage and Recruitment. DRAFT COPY
 *  (2026-12-23; docs/website-copy.md, "Campaign page"): the funnel in one sentence, from the IA decision that
 *  applicants come to two nights before they apply and that Wednesday and Thursday are invite-only. */
export const FLOW_CAPTION = `Come to the open nights, then apply by ${CAMPAIGN.dates.applicationsDue}. Wednesday and Thursday are by invitation.`;
