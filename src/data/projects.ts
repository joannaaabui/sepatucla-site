// Member projects for the Building page. Chapter-level data, so no campaign owns it.
// Content rule (docs/website-copy.md §04): verified member-made work, "[name], Founded/Created/
// Designed/Produced by [member], [outcome]". Owner: Joanna, needed by 2026-12-29. Until then every
// entry is a labelled placeholder in the approved bracket form; the reel needs eight to loop well.
// The homepage's four cards are a separate list in src/campaigns/start-your-fire/content.ts.
import type { Project } from "./types";

export const PROJECTS: Project[] = [
  { title: "[Startup or venture name]", byline: "Founded by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Product or team photo" },
  { title: "[Music collective or event]", byline: "Created by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Photo from the event" },
  { title: "[Fashion or design project]", byline: "Designed by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Lookbook or process photo" },
  { title: "[Film or creative project]", byline: "Produced by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Still from the film" },
  { title: "[App or product]", byline: "Built by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Screenshot or product photo" },
  { title: "[Pop-up or community event]", byline: "Organised by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Photo from the night" },
  { title: "[Nonprofit or initiative]", byline: "Started by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Photo of the work" },
  { title: "[Podcast or publication]", byline: "Hosted by [member name]", outcome: "[Specific accomplishment or project outcome]", imageNote: "Cover or recording photo" },
];
