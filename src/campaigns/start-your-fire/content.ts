// START YOUR FIRE — approved campaign copy from the creative brief. Do not paraphrase the locked lines.
import type { Action } from "../../data/types";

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
  cta: { href: "https://airtable.com/appSnX1iSjVDpRnfu/pagx7m7xtSaUQWM4S/form", label: "Rush SEP" } as Action,
  secondaryCta: { href: "/recruitment", label: "See the schedule" } as Action,
  // TODO: confirm dates for this cycle. Fall 2026 dates from the current site, for layout only.
  dates: { applicationsDue: "Sep 29, 11:30 PM", eventsRange: "Sep 28 – Oct 2" },
  positioning: "A professional fraternity at UCLA for people with more than one thing going on.",
};

// Homepage: six sections, one idea — SEP is people who are genuinely excited about what they do,
// and who make each other's lives more interesting. Visitor motivations: aspiration, belonging, action.
// Everything in [brackets] is a placeholder to replace with verified SEP assets before publishing.
import type { Event, Project } from "../../data/types";

export const HOMEPAGE = {
  navCta: { href: CAMPAIGN.cta.href, label: "Apply to SEP" } as Action,

  hero: {
    eyebrow: "Sigma Eta Pi · UCLA",
    lede: "UCLA's entrepreneurship fraternity for curious minds, ambitious creators and people excited by what's possible.",
    primary: { href: CAMPAIGN.cta.href, label: "Apply to SEP" } as Action,
    secondary: { href: "#rush", label: "Explore rush week" } as Action,
    photo: "Candid photo: a gathering, direct flash, people mid-conversation",
  },

  rush: {
    eyebrow: `Recruitment · ${CAMPAIGN.dates.eventsRange}`,
    title: "Come meet us.",
    body: "Get to know our people, hear what we've been working on, and see where you might fit in.",
    // TODO: real events for this cycle. Day-first dates keep the list scannable on mobile.
    events: [
      { date: "Mon · [date]", title: "[Recruitment event]", time: "[Time]", location: "[Location]" },
      { date: "Tue · [date]", title: "[Recruitment event]", time: "[Time]", location: "[Location]" },
      { date: "Wed · [date]", title: "[Recruitment event]", time: "[Time]", location: "[Location]" },
      { date: "Thu · [date]", title: "[Recruitment event]", time: "[Time]", location: "[Location]" },
    ] as Event[],
    closes: `Applications close ${CAMPAIGN.dates.applicationsDue}.`,
  },

  positioning: {
    title: CAMPAIGN.supporting[0], // Get carried away by the things you love.
    paragraphs: [
      "We start companies. We make music. We design clothes, shoot films, write code and pursue ideas simply because we can't stop thinking about them.",
      "SEP brings these people together.",
    ],
    photos: [
      "Candid photo: a member at a studio desk, sketches everywhere",
      "Candid photo: a DJ set in a small room, crowd lit by one light",
      "Candid photo: a pop-up storefront, members in the doorway",
    ],
  },

  work: {
    title: "What we're building.",
    subtitle: "Take a look at the things our members are putting into the world.",
    // TODO: four real, verified examples. Member-made work first; employers and milestones can go below.
    projects: [
      { title: "[Startup or venture name]", byline: "Founded by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Product or team photo" },
      { title: "[Music collective or event]", byline: "Created by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Photo from the event" },
      { title: "[Fashion or design project]", byline: "Designed by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Lookbook or process photo" },
      { title: "[Film or creative project]", byline: "Produced by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Still from the film" },
    ] as Project[],
  },

  community: {
    title: CAMPAIGN.supporting[1], // Find people who make your world bigger.
    paragraphs: [
      CAMPAIGN.promise,
      "Get introduced to something you never thought you'd love. Bring someone along to the things you do.",
      "There's still so much to discover.",
    ],
    photos: [
      "Candid photo: two members laughing, flash, slightly blurred",
      "Candid photo: a group on a late-night walk",
      "Candid photo: someone showing a friend their work on a phone",
      "Candid photo: a kitchen table covered in a project",
    ],
  },

  finalCta: {
    title: "Start somewhere.",
    body: "Whether you're pursuing something you love or still figuring out what that is, we'd love to meet you.",
    primary: { href: CAMPAIGN.cta.href, label: "Apply to SEP" } as Action,
    secondary: { href: "#rush", label: "View rush schedule" } as Action,
    closes: `Applications close ${CAMPAIGN.dates.applicationsDue}.`,
  },
};
