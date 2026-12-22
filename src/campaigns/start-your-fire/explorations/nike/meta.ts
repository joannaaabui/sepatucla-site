import type { ExplorationMeta } from "../types";

// "After dark, rebuilt" (Joanna, 2026-12-22): Nike's After Dark Tour hero remade as ours with the picks from
// round four (Clash Display + Switzer; the vermilion flood), Nike's springy, staggered motion, real frames from
// the reel and the phoenix in the middle. No sketch stroke (dropped on Joanna's note).
export const NIKE_REBUILD: ExplorationMeta = {
  title: "After dark, rebuilt",
  storytelling:
    "Six frames from the reel flash under the flood while the title knocks in top-left and the phoenix springs into the middle; the card lifts, the orb rises with one soft overshoot and fills the screen, sinks to the foot, and the four nights knock in one after another under the title.",
  rationale:
    "Nike's hero copied beat for beat from the live site: (1) a flicker montage under the red with the title top-left, (2) the card slides up and the globe rises to fill the frame, (3) it sinks to the bottom edge and rests as a glow while the stepped list comes in. Ours swaps the parts (vermilion for red, cream for white, the phoenix in the middle, START YOUR FIRE. for the title, the four nights for the cities, dates for distances, venue on hover) and keeps Nike's feel of motion: springs, not eases. Every move is a sampled damped spring (fast in, one overshoot, dead stop) and the words and lines are staggered 90–100 ms apart so they knock in like dominoes; the card and the orb's sink use a fast-out curve with no bounce. The title never moves: it is top-left on the card and top-left on the page, only its colour snaps from cream to vermilion the instant the card lifts. The flashing frames are real frames from the campaign reel, chosen for people and free of the reel's own captions: the group in formals, the talk and the wall, the crowd, the group on the beach, the guitar night, the group at the waterfall. Clash Display for everything big, Switzer for everything small. 4.5 s to the button.",
  references: [
    { label: "Nike After Dark Tour", url: "https://www.afterdarktour.nike.com/en", note: "captured frame by frame: flicker title card → card lifts, globe rises → globe sinks, stack slides in" },
        { label: "Campaign reel (@sepatucla, Sep 26)", url: "https://www.instagram.com/p/Ddw7RumSZve/", note: "black opening, sparkler, orange sans" },
  ],
};

export const SHARED_LAYER_NEEDS_NIKE: string[] = [
  "Photos: the six flash frames are 540×960 grabs from the Instagram reel; production needs the originals, landscape where possible, or more of them.",
  "The phoenix is the greyscale PNG Joanna supplied, used as a mask and filled cream; a vector of it would be sharper at 300 px.",
  "Fonts: Clash Display 700 and Switzer 500/600, self-hosted.",
  "Motion: 4.5 s before the button is visible; the springs are sampled linear() curves (Chrome 113+, Safari 17.2+, Firefox 112+), each element has its own keyframes and delay.",
];
