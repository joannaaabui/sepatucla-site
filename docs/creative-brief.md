# Creative brief — START YOUR FIRE

**Owner:** Creative direction chat. **Status:** reconstructed on 2026-12-22 from
`src/campaigns/start-your-fire/` (the original brief was never checked in). Anything marked
**Confirm** is a best reading of the code, not an approved decision; the Creative direction chat
verifies or replaces it and removes the marker.

## Campaign in one line

SEP (Sigma Eta Pi, UCLA's entrepreneurship fraternity) is people who are genuinely excited about
what they do and who make each other's lives more interesting.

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
- **Supporting lines** (use as section titles and pull quotes):
  1. Get carried away by the things you love.
  2. Find people who make your world bigger.
  3. Be the spark in someone else's life.
  4. There is still so much you haven't discovered.
  5. Pursue your interests unapologetically.

## Audiences

Three prospective-member perspectives drive the hero explorations. Full motivation paragraphs
are in `src/campaigns/start-your-fire/explorations/<audience>/meta.ts`.

| Audience | What persuades them | What puts them off |
| --- | --- | --- |
| The ambitious builder | Proof of substance: specific things members are building, momentum, a sign their contribution is wanted | Generic professional-development language, networking-mixer energy |
| The cultural enthusiast | A room of legibly distinct individuals; joining as an exchange of worlds | Being flattened into one lane |
| The curious explorer | Permission to start unsure; a small, social first step; people still figuring it out too | Anything that reads as a bar to clear |

**Confirm:** is one audience primary for the homepage hero, or does the hero have to serve all three?

## Visitor motivations and page narrative

Three motivations in order: aspiration, belonging, action. The homepage is six sections telling
one idea (see `docs/information-architecture.md`).

## Art direction

As practised in the explorations. **Confirm** each line.

- **Palette.** Burgundy, vermilion and amber on either a dark, grainy field or a daylight cream.
  Heat is warmth, not nightclub intensity.
- **Type.** Condensed, monumental display type. Production uses Anton; the explorations also tried
  Bebas Neue, Barlow Condensed, Oswald and Archivo Black. **Confirm** one campaign display face.
- **Photography.** Candid, direct-flash, people mid-conversation. No stock, no laptops, no
  whiteboards. Member headshots are placeholders until candid shots exist.
- **Motifs.** Street signage and sign plates, matchbooks and strike strips, stickers, printed
  ephemera, 1980s editorial weight.
- **Reference bank.** Mobbin links beside each exploration on `/explorations`.

## Calls to action

| CTA | Label | Target |
| --- | --- | --- |
| Primary | Rush SEP / Apply to SEP / Apply now | Airtable form (see `CAMPAIGN.cta.href` in `content.ts`) |
| Secondary | See the schedule / Explore rush week | `/recruitment` (route does not exist yet) or `#rush` on the homepage |

**Confirm:** one primary label everywhere, or is the variation deliberate?

## Dates

**Confirm.** Current values are Fall 2026 dates copied from the old site for layout only:
applications due Sep 29, 11:30 PM; events Sep 28 – Oct 2.

## Open questions

- Which hero direction goes to production? (nine candidates on `/explorations`)
- Real recruitment events, dates and locations for this cycle.
- Four verified member projects for the "What we're building" section.
- Candid photography: who shoots it, and when.
