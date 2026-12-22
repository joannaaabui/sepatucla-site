// Approved copy for the direction explorations, resolved once so every hero reads the same lines.
// Source of truth: docs/website-copy.md (01 Hero, 02 Rush week; approved 2026-12-22). Lines that
// content.ts has not been transcribed yet (lede, eyebrow, event line, events, secondary href) are
// inlined here verbatim from the doc; the implementation chat owns the transcription.
import { CAMPAIGN, HOMEPAGE } from "../../content";

export const COPY = {
  org: CAMPAIGN.org,
  eyebrow: "Sigma Eta Pi · UCLA · Fall rush",
  headline: CAMPAIGN.headline, // START YOUR FIRE. (locked)
  descriptor: CAMPAIGN.descriptor, // For people with more than one thing going on. (locked)
  lede: "UCLA's entrepreneurship fraternity, for founders, musicians, designers and people who haven't decided yet.",
  eventLine: "Sep 28 – Oct 1 · Applications close Sep 29, 11:30 PM",
  closes: "Applications close Sep 29, 11:30 PM.",
  dueISO: "2026-09-29T23:30:00-07:00",
  positioning: CAMPAIGN.positioning,
  promise: CAMPAIGN.promise,
  supporting: CAMPAIGN.supporting,
  primary: HOMEPAGE.hero.primary, // Apply to SEP
  secondary: { href: "#rush", label: "See the schedule" },
  events: [
    { day: "Mon", date: "Sep 28", title: "Meet the Chapter", time: "7–9 PM", location: "De Neve Auditorium" },
    { day: "Tue", date: "Sep 29", title: "Social Night", time: "7–9 PM", location: "Pauley Pavilion" },
    { day: "Wed", date: "Sep 30", title: "Professional Night", time: "7–9 PM", location: "Bruin Viewpoint Room" },
    { day: "Thu", date: "Oct 1", title: "Coffee Chats", time: "7–9 PM", location: "Engineering IV Patio" },
  ],
};

/** The rush footage, once it exists (see video/meta.ts for the spec). */
export const REEL = { src: "/campaign/start-your-fire/rush", poster: "/campaign/start-your-fire/rush-poster.jpg" };

/**
 * Photo stand-in. No candid photography exists yet (creative brief: candid, direct flash, people
 * mid-conversation). Until it does, explorations pull a seeded placeholder so composition, tone and
 * crop can be judged on a real photograph. Replace with the campaign assets; nothing else changes.
 */
export const photo = (seed: string, w: number, h: number) => `https://picsum.photos/seed/sep-${seed}/${w}/${h}`;
