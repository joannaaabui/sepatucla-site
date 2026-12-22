# Creative brief — START YOUR FIRE

**Owner:** Creative direction chat. **Status:** confirmed with Joanna on 2026-12-22. The original
brief was never checked in; this document was reconstructed from `src/campaigns/start-your-fire/`
and then every reading was confirmed or replaced in conversation. It is now the brief. Changes go
through the Creative direction chat and are logged in `docs/design-decisions.md`.

## Campaign in one line

SEP (Sigma Eta Pi, UCLA's entrepreneurship fraternity) is people who are genuinely excited about
what they do and who make each other's lives more interesting.

## Cycle

**Fall 2026.** The site is built as the Fall 2026 recruitment cycle. Dates are in the Dates section
below; approved copy is in `docs/website-copy.md`.

## Locked copy

Do not paraphrase these lines anywhere on the site.

| Line | Text |
| --- | --- |
| Headline | START YOUR FIRE. |
| Descriptor | For people with more than one thing going on. |

## Core idea

- **Concept.** Passion is contagious. The people we surround ourselves with introduce us to new
  interests, expand our ambitions and inspire us to pursue things we might have never considered.
- **Promise.** Meet people who bring you into their world and want to take part in yours.
- **Positioning.** A professional fraternity at UCLA for people with more than one thing going on.
- **Supporting lines** (use as section titles and pull quotes, verbatim; never paraphrase one
  where the line itself would do):
  1. Get carried away by the things you love.
  2. Find people who make your world bigger.
  3. Be the spark in someone else's life.
  4. There is still so much you haven't discovered.
  5. Pursue your interests unapologetically.

## Audiences

Three prospective-member perspectives. Full motivation paragraphs are in
`src/campaigns/start-your-fire/explorations/<audience>/meta.ts`.

| Audience | What persuades them | What puts them off |
| --- | --- | --- |
| The ambitious builder | Proof of substance: specific things members are building, momentum, a sign their contribution is wanted | Generic professional-development language, networking-mixer energy |
| The cultural enthusiast | A room of legibly distinct individuals; joining as an exchange of worlds | Being flattened into one lane |
| The curious explorer | Permission to start unsure; a small, social first step; people still figuring it out too | Anything that reads as a bar to clear |

**Decision (2026-12-22): the homepage hero serves all three.** No audience is primary. The homepage
is the one shared funnel, so the hero must pass all three readings; the three-per-audience
explorations were a stress test of the idea, not a segmentation. The test for any hero direction:
a builder sees substance, an enthusiast sees individuals, an explorer sees an invitation. Each
audience then gets its own section lower on the page: the builder in 04 Work, the enthusiast in
03 Positioning and 05 Community, the explorer in the hero lede's last clause and in 06 Final CTA.

## Visitor motivations and page narrative

Three motivations in order: aspiration, belonging, action. The homepage is event first, then
the chapter: an event hero, the rush timeline, then the "what makes us SEP" sections (see
`docs/information-architecture.md`).

**Hero direction (decided 2026-12-22).** A refinement of builder 1 "The ledger" merged with
enthusiast 1 "Contributors", made event-first: on the orange flyer field, the locked headline and
the rush dates on the left, and a ruled, numbered index of real members with their two pursuits
on the right, headed "Who's in the room". No script. It is the only direction that serves all
three audiences at once (the index is the builder's proof, the named individuals are the
enthusiast's distinct people, real people instead of a stat is the explorer's invitation), keeps
the locked headline primary and upright, and works before candid photography exists. The
refined build on `/explorations` is set in Barlow Condensed and must be re-set in General Sans.

## Art direction

Confirmed 2026-12-22.

- **Palette.** Burgundy, vermilion and amber on either a dark, grainy field or a daylight cream.
  Heat is warmth, not nightclub intensity. The values come from the chapter's five Fall 2026
  social flyers (table below); the orange grainy field is what visitors have already seen on
  social, so the hero uses it, and the burgundy-brown field is the dark variant for sections below.
- **Contrast rule (2026-12-22).** Vermilion on the orange field measures 1.75:1, below the 3:1
  floor for large text, so it is never used for text anywhere on the site. On the orange field
  all text is brown `#5C3512` or burgundy `#5A1F12`. Vermilion on orange is allowed only for
  non-text marks: the flame tick, the phoenix logo, rules. Vermilion text is fine on cream.
- **Type (as shipped, 2026-12-22).** The kinetic hero Joanna approved as the final cut is set in
  **Clash Display** Bold (Fontshare) with **Switzer** for the dates and actions, both self-hosted in
  `public/fonts/`; the chapter layer under it is Geist. General Sans, decided earlier for the
  campaign face, was never added and is superseded by the approved cut. Set the display heavy and
  large: monumentality comes from weight and scale, not from condensation. The previous direction (condensed faces: Anton in production, Bebas Neue,
  Barlow Condensed, Oswald and Archivo Black in the explorations) is superseded. Anton leaves
  production with the hero rebuild; the nine explorations were set in condensed type and must be
  re-set in General Sans before one is chosen, since the compositions were tuned to a narrower
  letterform.
- **Photography.** Candid, direct-flash, people mid-conversation. No stock, no laptops, no
  whiteboards. Member headshots are placeholders until candid shots exist.
- **Motifs.** Street signage and sign plates, matchbooks and strike strips, stickers, printed
  ephemera, 1980s editorial weight.
- **Reference bank.** Mobbin links beside each exploration on `/explorations`.

### Campaign palette: the five Fall 2026 social flyers

Sampled by the Design exploration chat from the Figma exports (1080×1350, heavy grain over
everything). These are the canonical campaign values; the Instagram sample further down agrees
with them and is kept as a second reading.

| Role | Values |
| --- | --- |
| Orange field (3 of 5 flyers) | Base `#F08730`; highlights `#F6A54C`, `#FFB682`, `#FFD7A8` (cream); shadows `#B16021`, `#A13119` |
| Dark field (1 flyer) | Burgundy-brown `#4E1F14` → `#712314`; deep brown `#5C3512` |
| Type and marks | Vermilion `#D74311` / `#DA4C02`; hotter `#FF7800`, `#FF2F00` for accents; rules and strokes `#B7652E`, `#CC7E38`, `#B75700` |
| Logo | ΣΗΠ wordmark with phoenix wings, in the vermilion |

Proposed `theme.css` mapping (Implementation owns the file): `--fire-vermilion #D74311`,
`--fire-orange #F08730`, `--fire-amber #F6A54C`, `--fire-burgundy #5A1F12`, `--fire-cream #FFD7A8`,
new `--fire-brown #5C3512`. Semantic tokens still come from `src/styles/tokens.css`.

### Reference artwork: the chapter's Fall 2026 rush announcement

Instagram post `DdnC-g5GLq1` by @sepatucla, 2026-09-22, two slides (2160×2700). Read on
2026-12-22; colours sampled from the image data, typefaces identified by eye.

| Element | Reading |
| --- | --- |
| Field | Amber-orange gradient with grain. Dominant `#E89850` and `#E09048`; highlights to `#F0A860`; deepens to `#E88028` and `#D06020` toward the edges. This is the daylight option of the palette; no burgundy appears in the artwork |
| Ink | Burnt vermilion `#C84000` for the headline, the small labels and the phoenix mark, with hot edges around `#E86828` where the headline "burns". Slide 2 sets event names in white on the same field |
| Headline face | Heavy geometric sans, consistent with General Sans Bold (not read as data; confirm against the source file if the chapter still has it) |
| Secondary face | A condensed transitional serif for "SIGMA ETA PI / FALL RUSH", "UCLA'S PREMIER CO-ED" and the "DAY 1 / SEPT.28 \| 7–9pm" lines. Looks like Instrument Serif (free, Google Fonts). Whether the site adopts a serif for eyebrows and labels is an open question below |

The flyers' headline is a condensed sans with a small flame tick before START; the General Sans
decision stands regardless (reaffirmed 2026-12-22 when the refined hero turned out to be set in
Barlow Condensed). The flame tick survives as a non-text mark.

## Calls to action

One primary label everywhere, one secondary label everywhere. The variation in the code
(Rush SEP / Apply to SEP / Apply now; See the schedule / Explore rush week / View rush schedule)
was not deliberate and is superseded.

| CTA | Label | Target |
| --- | --- | --- |
| Primary | Apply to SEP | Airtable form (`CAMPAIGN.cta.href` in `content.ts`) |
| Secondary | See the schedule | `/#rush` (the Rush week section on the homepage; `#rush` when already on it) |

The nav item "Recruitment" also targets `/#rush`. There is no `/recruitment` page this cycle
(see `docs/information-architecture.md`).

## Dates

Fall 2026. Carried over from the old site, confirmed by Joanna, and cross-checked against the
chapter's rush announcement.

| Item | Value |
| --- | --- |
| Events range | Sep 28 – Oct 1, 2026 (Mon–Thu) |
| Applications due | Sep 29, 2026, 11:30 PM (after Social Night; Wed and Thu are invite-only) |
| Events | Four, all 7–9 PM; titles and locations in `docs/website-copy.md` §02 |

## Open questions

| Question | Owner | Needed by |
| --- | --- | --- |
| Four verified member projects for "What we're building" | Joanna | 2026-12-29 |
| `building` lines ("pursuit · pursuit") for at least eight members, for the hero index | Joanna | 2026-12-29 |
| Candid photography: who shoots it, and when | Joanna | Before launch; sections ship with labelled placeholders until then |
| Secondary serif (Instrument Serif or similar) for eyebrows and labels, to match the rush artwork, or General Sans alone | Joanna | With the hero |
