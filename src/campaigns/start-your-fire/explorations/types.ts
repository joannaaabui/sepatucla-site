export interface ExplorationReference {
  label: string;
  url?: string;
  /** What was taken from it, in a few words. */
  note?: string;
}

export interface ExplorationMeta {
  /** Short name for the direction, e.g. "The lit match" */
  title: string;
  /** One sentence: the story this hero tells this audience. */
  storytelling?: string;
  /** 2–4 sentences: why this works for the audience; what differs in hierarchy, composition, interaction. */
  rationale: string;
  references?: ExplorationReference[];
}

export interface AudienceMeta {
  key: "builder" | "enthusiast" | "explorer";
  name: string;
  /** One paragraph: who they are and what moves them, in the agent's words. */
  motivations: string;
  explorations: [ExplorationMeta, ExplorationMeta, ExplorationMeta];
}
