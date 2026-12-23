// START YOUR FIRE — approved campaign copy, transcribed from docs/website-copy.md (approved 2026-12-22).
// Do not paraphrase the locked lines; change the doc first, then this file.
import type { Action, Event, Project } from "../../data/types";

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
  nightsHref: "/recruitment#rush",
  primary: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,
  secondary: { href: "/recruitment", label: "See schedule" } as Action,
  /** The chapter's reel: an 8 s, 480 px stand-in capture (seconds 29.5–37.5) until the real export lands. */
  reel: { src: "/campaign/start-your-fire/rush.webm", poster: "/campaign/start-your-fire/rush-poster.jpg" },
};

// The approved homepage sections (website-copy.md §01–§06). From 2026-12-22 the homepage itself is the
// kinetic hero alone; §02 and §06 make the Recruitment page and §03–§05 (with §06) make the About page
// (docs/information-architecture.md). One idea throughout — SEP is people who are genuinely excited
// about what they do, and who make each other's lives more interesting.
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
  },

  finalCta: {
    title: "Start somewhere.",
    body: "Whether you're pursuing something you love or still figuring out what that is, we'd love to meet you.",
    primary: { href: CAMPAIGN.cta.href, label: "Apply" } as Action,
    secondary: { href: "/recruitment#rush", label: "See the schedule" } as Action,
    closes: `Applications close ${CAMPAIGN.dates.applicationsDue}.`,
  },
};

// /about: the chapter itself, and what it is building (the Building page's job, folded in here on
// 2026-12-22). §03 Positioning opens the page, then §04 Work, §05 Community and §06 as the close.
export const ABOUT = {
  title: "About",
  description: CAMPAIGN.positioning,
  positioning: HOMEPAGE.positioning,
  work: HOMEPAGE.work,
  community: HOMEPAGE.community,
  finalCta: HOMEPAGE.finalCta,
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
