import type { AudienceMeta } from "../types";

export const AUDIENCE: AudienceMeta = {
  key: "explorer",
  name: "The curious explorer",
  motivations:
    "They are not arriving with a pitch deck or a defined lane, and they half-suspect that disqualifies them. What moves them is the feeling of being let into something: a person who talks about their thing with so much heat that it rubs off. They want proof that \"not sure yet\" is a legitimate place to start, that the first step is small and social rather than a test, and that the people on the other side are open about still figuring things out too. The hero has to read as an invitation rather than a bar: low commitment to begin, real people rather than a roster of achievements, and a sense that discovery here is something you do with others, not before you are allowed in.",
  explorations: [
    {
      title: "Light anything",
      storytelling:
        "Before the page asks anything of you, it hands you a board of stickers and says: light the ones you're even a little into — including \"none of these yet\".",
      rationale:
        "The hierarchy opens with a question (\"Not sure what your thing is yet? Good.\") so the locked headline lands as permission rather than a demand, and the supporting line about people making your world bigger sits right under the descriptor. The composition is daylight cream with heat leaking in from the corners, which keeps the palette but drops the nightclub intensity that can read as exclusive. The interaction is a zero-stakes first step done in CSS alone: real checkboxes styled as matchbook-era stickers that ignite when checked, and a line that only appears once something is lit (\"That's a start\"). Nothing is submitted; the point is that the first move costs nothing.",
      references: [
        {
          label: "Pinterest — \"What are you in the mood to do?\"",
          url: "https://mobbin.com/screens/6184c755-8f6c-489d-be40-dd39b420f446",
          note: "picking a few interests as a playful, zero-stakes first action",
        },
        {
          label: "Rows onboarding — \"Not sure yet, I'm just curious\"",
          url: "https://mobbin.com/screens/0ab47e1d-c7a6-4acc-87be-03c99aa7dba4",
          note: "the undecided option offered as a legitimate answer",
        },
        {
          label: "Codecademy — \"Explore the catalog\" prompts",
          url: "https://mobbin.com/screens/014ce7cf-92a3-4f70-8059-60a7c1d3f4ec",
          note: "conversational chips that lower the barrier to a first click",
        },
      ],
    },
    {
      title: "Passed along",
      storytelling:
        "You walk into a room at night; a warm light follows wherever you go, and whoever it reaches lights up — the fire is something people hand you, not something you need to arrive with.",
      rationale:
        "The headline is monumental, but the promise line leads the secondary hierarchy because it is the sentence an explorer most needs to hear: people who bring you into their world and want to take part in yours. Composition gives the bottom third to nine real members standing along the frame like a crowd at a storefront, lit by a cursor-following glow (the one exploration with a small script); cards also light on hover and keyboard-free, since they are decorative. Headshots stand in for candid, direct-flash group photography and should be replaced. The caption makes the metaphor explicit without being cute: \"Move your cursor across the room. That's roughly how it works here.\"",
      references: [
        {
          label: "Glide — \"Meet the companies leveling up\"",
          url: "https://mobbin.com/sites/sections/737ad097-78aa-4fec-9057-4a9382a6a843",
          note: "portraits woven around a huge headline on black; people as the proof",
        },
        {
          label: "Aurora — \"Coming together across engineering\"",
          url: "https://mobbin.com/sites/sections/67805fd8-a745-4bd0-a9c4-f27f2b3730c7",
          note: "faded photos gathering toward one line, the group as the composition",
        },
        {
          label: "Webflow TV — stories hero",
          url: "https://mobbin.com/sites/sections/52e34f14-9964-42cd-87d3-3c30af769b4d",
          note: "cinematic dark hero with faces cut into the headline",
        },
      ],
    },
    {
      title: "The unfinished list",
      storytelling:
        "An editorial page that opens on \"There is still so much you haven't discovered\", posts the headline as a street sign beneath it, and keeps a running list of things worth getting carried away by that ends with a blank for yours.",
      rationale:
        "Here the supporting line leads at the largest size and the locked headline arrives second as a vermilion sign plate, so the first thing read is about the visitor's future rather than a command. Burgundy and amber give it the 1980s editorial weight the brief asks for, and the physical motifs (signage, a matchbook strike strip carrying the CTA) do the work that photography would otherwise do, so it holds up with no imagery at all. The right column is a CSS ticker of concrete, small-scale pursuits that pauses on hover, deliberately mixing the ambitious (a nonprofit) with the modest (a board game) so the explorer sees a range they can imagine joining, and a dashed blank at the bottom reserved for theirs.",
      references: [
        {
          label: "Savee — discovery headline over a wall of specific things",
          url: "https://mobbin.com/screens/44bdfe02-4135-4e3b-a4ed-4c2b6be17335",
          note: "a bold line, then a dense list of concrete objects to browse",
        },
        {
          label: "Cosmos — \"What would you like to see?\"",
          url: "https://mobbin.com/screens/a8ad2460-eb22-4ded-9098-bcfc3cc8a217",
          note: "a long scrolling list of interests beside imagery",
        },
        {
          label: "beehiiv — highlighted-word headline with ephemera",
          url: "https://mobbin.com/screens/ec7fc1f1-531f-4152-bb93-190c11013280",
          note: "heavy condensed type with one word treated as a sticker or plate",
        },
      ],
    },
  ],
};
