// PLACEHOLDER DATA (2026-12-22): fictional members, companies and projects for the interview demo; replace with real data.
//
// Member projects for the Building page. Chapter-level data, so no campaign owns it.
// Content rule (docs/website-copy.md §04): verified member-made work, "[name], Founded/Created/
// Designed/Produced by [member], [outcome]". Owner: Joanna, needed by 2026-12-29. The reel needs eight
// to loop well. The bylines name members from src/data/members.ts (also fictional). `imageNote` is left
// empty so the thumbnail is a plain alt-surface box in the demo rather than a labelled one; give each
// entry an `image` (or a note) when the real photos land.
// The homepage's four cards are a separate list in src/campaigns/start-your-fire/content.ts.
import type { Project } from "./types";

export const PROJECTS: Project[] = [
  { title: "Hillside", byline: "Founded by Anika Raman and Diego Castellanos", outcome: "Student-run food-delivery co-op on the Hill; MVP live in three dorms, 400 orders in the first week", imageNote: "" },
  { title: "Groundwork", byline: "Built by Jasmine Thornton and Henry Okoro", outcome: "Climate-data tool for small farms; MVP with six growers in the Central Valley", imageNote: "" },
  { title: "Kindling", byline: "Founded by Rohan Desai-Park and Katherine Zhao", outcome: "Payments app for small creators; pre-seed, 2,000 creators on the waitlist", imageNote: "" },
  { title: "Clearroom", byline: "Built by Kwame Boateng and Andre Baptiste", outcome: "Indoor air-quality sensors out of the Boelter labs; twelve units installed in Powell Library", imageNote: "" },
  { title: "Open Bench", byline: "Started by Vivian Huang", outcome: "Nonprofit sending lab kits to LAUSD high schools; 900 kits delivered", imageNote: "" },
  { title: "Backyard", byline: "Built by Lucas Petrov and Renee Dubois", outcome: "A social app for small friend groups; idea stage, forty testers on campus", imageNote: "" },
  { title: "Pagecount", byline: "Founded by Adrian Kowalczyk and Ravi Krishnamoorthy", outcome: "Textbook-rental co-op; acquired by a campus bookstore group in 2026", imageNote: "" },
  { title: "Last Rental", byline: "Produced by Rosa Delgado", outcome: "Documentary on Westwood's last video store; screened in the Hammer's student series", imageNote: "" },
];
