import type { AudienceMeta } from "../types";

export const AUDIENCE: AudienceMeta = {
  key: "builder",
  name: "The ambitious builder",
  motivations:
    "The builder already has something going: a project, a lab, a side business, a thesis. They are not looking for a club to give them an identity; they are looking for people who will take their work seriously and make it move faster. What persuades them is evidence, not atmosphere: specific things other members are doing, a sense that the room has momentum, and a signal that their own contribution would be wanted. They distrust generic professional-development language and anything that looks like a networking mixer. Fire, for them, is initiative that catches: a person who is carried away by their own pursuit and pulls others in. So each exploration leads with proof of substance and treats collaboration as fuel, and none of them show a laptop or a whiteboard.",
  explorations: [
    {
      title: "The ledger",
      storytelling: "The headline makes the claim and a typeset index of real members and what they are building sits beside it as the receipt.",
      rationale:
        "Builders want proof before promise, so the composition is an editorial two-column spread: monumental stacked headline on the left, a numbered ledger of people and pursuits on the right, with real member and class counts pulled from the data. Hierarchy runs headline → descriptor → ledger → CTA; the ledger is the thing that makes the headline credible. Hovering a row lights it burgundy and slides in the person's photo, so the list feels like a directory of people you could actually meet rather than a stat. Headshots are placeholders for candid shots; pursuit lines are TODO placeholders until members.ts has real `building` entries.",
      references: [
        { label: "Typesafe AI — editorial grid", url: "https://mobbin.com/sites/sections/d4099f10-4742-4a2c-871f-b342ff8943b6", note: "one colour field, labeled columns, giant statement over a ruled index" },
        { label: "Metalab — impact rows", url: "https://mobbin.com/sites/sections/93bb5d7f-995a-4784-a9ec-fad6ccc40830", note: "numbered, ruled rows with tiny captions as proof" },
        { label: "Spade — data as texture", url: "https://mobbin.com/sites/sections/9b6f664a-b824-4de5-9b81-54126c6a391e", note: "raw substance running beside the headline, not behind a stock photo" },
      ],
    },
    {
      title: "Pass it on",
      storytelling: "A chain of six members hands the spark down the line; hover one and the fuse to the next person ignites.",
      rationale:
        "This one leads with the supporting line 'Be the spark in someone else's life' because the builder's real question is whether collaboration here is real. The composition is horizontal and human: six tilted portraits connected by a fuse, with a short pursuit under each, and the headline anchoring the bottom like a poster footer rather than shouting at the top. The interaction is the message: hovering a person lifts them, warms their frame, and lights the fuse segment leading to the next person, so the idea of fire as a shared thing is felt, not described. Pure CSS (adjacent-sibling selector); portraits are headshot placeholders for candid shots.",
      references: [
        { label: "Patreon Pull Up — portraits around a headline", url: "https://mobbin.com/sites/sections/c9c9b900-698d-4cbd-aa77-b21081dc09d5", note: "near-black field, tilted portrait cards, sticker-like mark" },
        { label: "FOLLOW.ART — Join", url: "https://mobbin.com/sites/sections/3ef0ccd2-d6ee-408e-b1b6-448a0d0f2686", note: "one hot colour, monumental word, faces placed inside the type" },
        { label: "Apollo — community photos", url: "https://mobbin.com/sites/sections/5e409534-a2ac-4bf2-afc8-e85b69a1eabb", note: "burgundy field with candid groups; what to avoid is photos as wallpaper" },
      ],
    },
    {
      title: "More than one thing",
      storytelling: "The descriptor becomes the monument because it describes the builder's actual week, while the headline runs down the edge like a storefront sign.",
      rationale:
        "Inverting the hierarchy: 'For people with more than one thing going on' is set at 136px because it is the line a builder recognises themselves in, and the locked headline becomes a vertical vermilion sign on the right edge, a street-signage motif from the brief. Under the descriptor a line hard-cuts every 1.4s between concrete things members are doing, a rhythmic edit rather than a fade, so the hero has momentum without any video. The bottom strip is a ledger of real numbers (members, classes, deadline) with the CTA, Metalab-style, and the sign brightens on hover. Only exploration with a script; it respects reduced motion. Pursuits are TODO placeholders.",
      references: [
        { label: "SSENSE — editorial header", url: "https://mobbin.com/sites/sections/4de98a06-dbff-4e54-83c6-a301c519bba0", note: "monumental all-caps statement with a tiny CTA, no imagery needed" },
        { label: "Metalab — impact rows", url: "https://mobbin.com/sites/sections/93bb5d7f-995a-4784-a9ec-fad6ccc40830", note: "huge numbers, small captions, ruled strip" },
        { label: "Phantom — animated stat", url: "https://mobbin.com/sites/sections/3f841a54-d4dd-414c-863a-97417d079161", note: "one live, changing figure inside a static sentence" },
      ],
    },
  ],
};
