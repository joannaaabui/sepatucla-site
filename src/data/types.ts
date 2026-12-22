// Shared content types. Campaign content files (src/campaigns/<slug>/content.ts) use these.

export interface Event {
  /** Display date, e.g. "Mon, Sep 28" */
  date: string;
  title: string;
  time?: string;
  location?: string;
  attire?: string;
  inviteOnly?: boolean;
  href?: string;
}

export interface Action {
  href: string;
  label: string;
}

export interface Feature {
  title: string;
  body: string;
  /** Optional short stat or glyph shown above the title, e.g. "$1.2B+" */
  figure?: string;
}

export interface Project {
  /** What was made: a company, an event, a film, a collection */
  title: string;
  /** Who made it, e.g. "Founded by Joanna Bui" */
  byline: string;
  /** One specific, verifiable outcome */
  outcome: string;
  image?: string;
  /** Shown as the image placeholder label until a real image exists */
  imageNote?: string;
  href?: string;
}

export interface Alum {
  name: string;
  /** Class name as a string, e.g. "Alpha Beta": alumni classes predate CLASSES in members.ts. */
  cls: string;
  /** Graduation year */
  year: number;
  role: string;
  company: string;
  link?: string;
}
