// PLACEHOLDER DATA (2026-12-22): fictional members, companies and projects for the interview demo; replace with real data.
//
// Every person below is invented. The real roster (names + Framer headshots, no other fields) is in git:
//   git show 6a8b5ba:src/data/members.ts
// Headshots are deliberately empty: MemberCard renders the plain alt-surface box when `photo` is "".
//
// Member data for the People page. Edit this file to update the site.
// One record per person. Empty strings are fields the site has not filled in;
// they are hidden in the UI until populated, never rendered as placeholder text.
//
// Fields:
//   name     - display name
//   cls      - pledge class key (see CLASSES below)
//   photo    - headshot URL ("" until the real photo lands in /people/img/)
//   major    - e.g. "Computer Science"
//   year     - graduation year, e.g. 2027
//   role     - chapter role, e.g. "President", "VP Recruitment". Anyone with a role appears in Leadership.
//   building - one line: what they are working on, and the other thing they do
//   link     - LinkedIn / personal site (optional)
import type { Alum, LeadershipSeat, Member, PledgeClass } from "./types";
export type { Alum, LeadershipSeat, Member, PledgeClass } from "./types";

export const CLASSES: PledgeClass[] = [
  // Newest first. `term` is the quarter they joined; the UI shows it when filled in.
  { key: "theta",   name: "Alpha Theta",   term: "Fall 2026" },
  { key: "eta",     name: "Alpha Eta",     term: "Spring 2026" },
  { key: "zeta",    name: "Alpha Zeta",    term: "Fall 2025" },
  { key: "epsilon", name: "Alpha Epsilon", term: "Spring 2025" },
  { key: "delta",   name: "Alpha Delta",   term: "Fall 2024" },
  { key: "gamma",   name: "Alpha Gamma",   term: "Spring 2024" },
];

// Executive board. A member listed here is looked up by name in MEMBERS for their photo.
export const LEADERSHIP: LeadershipSeat[] = [
  { role: "President",            name: "Jasmine Thornton" },
  { role: "Vice President",       name: "Katherine Zhao" },
  { role: "VP Recruitment",       name: "Maya Castellano" },
  { role: "VP Professional",      name: "Matteo Rinaldi" },
  { role: "VP Finance",           name: "Benjamin Adler" },
  { role: "VP Marketing",         name: "Camila Ortega" },
];

export const MEMBERS: Member[] = [
  // ---- Alpha Theta (newest) ----
  { name: "Priya Natarajan",      cls: "theta", photo: "", major: "Computer Science",        year: 2030, role: "", building: "Building a study-group matcher for lower-division CS; shoots 35mm on weekends", link: "" },
  { name: "Marcus Oyelaran",      cls: "theta", photo: "", major: "Business Economics",      year: 2029, role: "", building: "Runs a resale account for vintage running shoes; learning Portuguese", link: "" },
  { name: "Elena Vasquez-Ruiz",   cls: "theta", photo: "", major: "Design Media Arts",       year: 2030, role: "", building: "Designing the posters for a Westwood house-show series; sews her own jackets", link: "" },
  { name: "Daniel Chao",          cls: "theta", photo: "", major: "Electrical Engineering",  year: 2029, role: "", building: "Prototyping a solar charging bench for Bruin Plaza; plays club volleyball", link: "" },
  { name: "Hana Okafor",          cls: "theta", photo: "", major: "Cognitive Science",       year: 2030, role: "", building: "Researching attention in a Franz Hall lab; writes a weekly newsletter on sleep", link: "" },
  { name: "Tomás Reyes",          cls: "theta", photo: "", major: "Economics",               year: 2029, role: "", building: "Building a pricing model for a friend's coffee cart; coaches youth soccer in Palms", link: "" },
  { name: "Grace Lindqvist",      cls: "theta", photo: "", major: "Microbiology, Immunology & Molecular Genetics", year: 2030, role: "", building: "Working on a low-cost water-testing kit with a Boelter lab; sings alto in a chamber choir", link: "" },
  { name: "Arjun Mehta-Collins",  cls: "theta", photo: "", major: "Computer Science",        year: 2029, role: "", building: "Writing a bot that tracks enrollment openings; training for a first marathon", link: "" },
  { name: "Naomi Takeda",         cls: "theta", photo: "", major: "Communication",           year: 2030, role: "", building: "Producing a podcast about students who work full-time; bakes sourdough for the floor", link: "" },
  { name: "Caleb Osei",           cls: "theta", photo: "", major: "Business Economics",      year: 2029, role: "", building: "Treasurer of a student-run venture fund; plays pickup at the Wooden Center", link: "" },
  { name: "Isabel Ferreira",      cls: "theta", photo: "", major: "Statistics & Data Science", year: 2030, role: "", building: "Mapping bike-theft reports around campus; teaches a beginner salsa class", link: "" },
  { name: "Owen Marchetti",       cls: "theta", photo: "", major: "Mechanical Engineering",  year: 2029, role: "", building: "Building an electric longboard from scratch; films skate edits", link: "" },

  // ---- Alpha Eta ----
  { name: "Leila Haddad",         cls: "eta", photo: "", major: "Computer Science",          year: 2029, role: "", building: "Shipping Kindling, a creator-payments app, with two Delta members; climbs at the Wooden Center wall", link: "" },
  { name: "Jonah Whitfield",      cls: "eta", photo: "", major: "Economics",                 year: 2028, role: "", building: "Interning at a seed-stage fund in Santa Monica; writes about transit for the Daily Bruin", link: "" },
  { name: "Mei-Lin Chou",         cls: "eta", photo: "", major: "Design Media Arts",         year: 2029, role: "", building: "Designing an identity for a campus climate collective; throws pottery on Sundays", link: "" },
  { name: "Andre Baptiste",       cls: "eta", photo: "", major: "Electrical Engineering",    year: 2028, role: "", building: "Building the radio mesh for Clearroom, the Boelter air-sensor project; DJs house sets", link: "" },
  { name: "Sofía Alarcón",        cls: "eta", photo: "", major: "Cognitive Science",         year: 2029, role: "", building: "Studying how people decide what to read; runs a book club that only reads first novels", link: "" },
  { name: "Ravi Krishnamoorthy",  cls: "eta", photo: "", major: "Business Economics",        year: 2028, role: "", building: "Co-founder of Pagecount, the textbook-rental co-op; plays tabla", link: "" },
  { name: "Chloe Bergstrom",      cls: "eta", photo: "", major: "Microbiology, Immunology & Molecular Genetics", year: 2029, role: "", building: "Working on a fermentation startup out of a shared kitchen in Mar Vista; paints murals", link: "" },
  { name: "Isaac Adeyemi",        cls: "eta", photo: "", major: "Computer Science",          year: 2028, role: "", building: "Building a scheduling tool for student clubs; coaches the chess club", link: "" },
  { name: "Yara Mansour",         cls: "eta", photo: "", major: "Political Science",         year: 2029, role: "", building: "Started a voter-registration nonprofit for first-years; runs trail races", link: "" },
  { name: "Felix Nakamura",       cls: "eta", photo: "", major: "Economics",                 year: 2028, role: "", building: "Analyst at a student consulting group; restores film cameras", link: "" },
  { name: "Amara Nwosu",          cls: "eta", photo: "", major: "Statistics & Data Science", year: 2029, role: "", building: "Modelling food-truck demand on the Hill; plays flag football", link: "" },
  { name: "Lucas Petrov",         cls: "eta", photo: "", major: "Computer Science",          year: 2028, role: "", building: "Building Backyard, a social app for small friend groups; makes beats", link: "" },

  // ---- Alpha Zeta ----
  { name: "Anika Raman",          cls: "zeta", photo: "", major: "Computer Science",         year: 2028, role: "", building: "Co-founder of Hillside, the campus food-delivery co-op; swims masters", link: "" },
  { name: "Diego Castellanos",    cls: "zeta", photo: "", major: "Business Economics",       year: 2028, role: "", building: "Runs operations for Hillside; plays guitar in a two-piece", link: "" },
  { name: "Harper Lindgren",      cls: "zeta", photo: "", major: "Design Media Arts",        year: 2028, role: "", building: "Designing a type family for the Hammer's student program; skateboards", link: "" },
  { name: "Kwame Boateng",        cls: "zeta", photo: "", major: "Electrical Engineering",   year: 2028, role: "", building: "Leading Clearroom, the Boelter hardware project on indoor air sensors; brews coffee competitively", link: "" },
  { name: "Nadia Petrosyan",      cls: "zeta", photo: "", major: "Cognitive Science",        year: 2029, role: "", building: "Researching voice interfaces for older adults; teaches kids to code in Koreatown", link: "" },
  { name: "Samuel Achebe",        cls: "zeta", photo: "", major: "Economics",                year: 2028, role: "", building: "Building a rent-comparison tool for Westwood; plays rugby", link: "" },
  { name: "Lily Fernandes",       cls: "zeta", photo: "", major: "Microbiology, Immunology & Molecular Genetics", year: 2029, role: "", building: "Working on a diagnostics startup with a med-school mentor; runs a plant swap", link: "" },
  { name: "Ethan Vuong",          cls: "zeta", photo: "", major: "Computer Science",         year: 2028, role: "", building: "Writing the backend for Groundwork, a climate-data tool; cycles PCH on Saturdays", link: "" },
  { name: "Rosa Delgado",         cls: "zeta", photo: "", major: "Communication",            year: 2028, role: "", building: "Producing a documentary about Westwood's last video store; organises open mics", link: "" },
  { name: "Nikolai Andersen",     cls: "zeta", photo: "", major: "Business Economics",       year: 2029, role: "", building: "Interning at a growth-stage startup in Culver City; sails out of Marina del Rey", link: "" },
  { name: "Zainab Qureshi",       cls: "zeta", photo: "", major: "Computer Science",         year: 2028, role: "", building: "Building an accessibility checker for course sites; writes short fiction", link: "" },
  { name: "Miles Okonkwo",        cls: "zeta", photo: "", major: "Mechanical Engineering",   year: 2028, role: "", building: "Designing a folding bike trailer; plays drums", link: "" },

  // ---- Alpha Epsilon ----
  { name: "Jasmine Thornton",     cls: "epsilon", photo: "", major: "Business Economics",    year: 2027, role: "President",      building: "Leading Groundwork, a climate-data tool for small farms; runs half-marathons", link: "" },
  { name: "Rohan Desai-Park",     cls: "epsilon", photo: "", major: "Computer Science",      year: 2027, role: "", building: "Co-founder of Kindling, a creator-payments app; plays jazz piano", link: "" },
  { name: "Camila Ortega",        cls: "epsilon", photo: "", major: "Design Media Arts",     year: 2028, role: "VP Marketing",   building: "Designing a lookbook for a small LA label; shoots medium format", link: "" },
  { name: "Benjamin Adler",       cls: "epsilon", photo: "", major: "Economics",             year: 2027, role: "VP Finance",     building: "Interned in venture debt; plays chess competitively", link: "" },
  { name: "Aisha Mohammed",       cls: "epsilon", photo: "", major: "Cognitive Science",     year: 2027, role: "", building: "Researching misinformation in a Communication lab; teaches a yoga class", link: "" },
  { name: "Theo Lindström",       cls: "epsilon", photo: "", major: "Electrical Engineering", year: 2028, role: "", building: "Building an open-source battery monitor; restores synths", link: "" },
  { name: "Vivian Huang",         cls: "epsilon", photo: "", major: "Microbiology, Immunology & Molecular Genetics", year: 2027, role: "", building: "Started Open Bench, a nonprofit that sends lab kits to high schools; plays viola", link: "" },
  { name: "Omar El-Sayed",        cls: "epsilon", photo: "", major: "Computer Science",      year: 2028, role: "", building: "Building a social app for running clubs; coaches cross country", link: "" },
  { name: "Maya Castellano",      cls: "epsilon", photo: "", major: "Business Economics",    year: 2027, role: "VP Recruitment", building: "Launching a campus pop-up market; dances with a hip-hop team", link: "" },
  { name: "Julian Wachowski",     cls: "epsilon", photo: "", major: "Statistics & Data Science", year: 2027, role: "", building: "Building a wildfire-risk dashboard for LA County; backpacks the Sierra", link: "" },
  { name: "Serena Ikeda",         cls: "epsilon", photo: "", major: "Communication",         year: 2028, role: "", building: "Producing a student talk series on side projects; knits", link: "" },
  { name: "Patrick Oduya",        cls: "epsilon", photo: "", major: "Economics",             year: 2027, role: "", building: "Analyst at a student venture fund; plays golf", link: "" },

  // ---- Alpha Delta ----
  { name: "Katherine Zhao",       cls: "delta", photo: "", major: "Computer Science",        year: 2027, role: "Vice President",  building: "Shipping Kindling, a creator-payments app; plays cello", link: "" },
  { name: "Matteo Rinaldi",       cls: "delta", photo: "", major: "Business Economics",      year: 2027, role: "VP Professional", building: "Interned at a late-stage fintech; cooks for twenty every Sunday", link: "" },
  { name: "Fatima Alvi",          cls: "delta", photo: "", major: "Cognitive Science",       year: 2027, role: "", building: "Running a Boelter hardware project on sleep tracking; writes poetry", link: "" },
  { name: "Christopher Mbeki",    cls: "delta", photo: "", major: "Electrical Engineering",  year: 2027, role: "", building: "Building a low-power sensor for urban farms; plays bass", link: "" },
  { name: "Renee Dubois",         cls: "delta", photo: "", major: "Design Media Arts",       year: 2027, role: "", building: "Art-directing Backyard, a social app for small friend groups; screen-prints tees", link: "" },
  { name: "Adrian Kowalczyk",     cls: "delta", photo: "", major: "Economics",               year: 2027, role: "", building: "Co-founder of Pagecount, acquired by a campus bookstore group; runs ultras", link: "" },
  { name: "Olivia Santos",        cls: "delta", photo: "", major: "Microbiology, Immunology & Molecular Genetics", year: 2027, role: "", building: "Co-founder of a pre-seed diagnostics startup; surfs at dawn", link: "" },
  { name: "Henry Okoro",          cls: "delta", photo: "", major: "Computer Science",        year: 2027, role: "", building: "Engineer on Groundwork, a climate-data tool; plays pickleball", link: "" },
  { name: "Sasha Morales",        cls: "delta", photo: "", major: "Communication",           year: 2027, role: "", building: "Producing a short film shot in Westwood; swims", link: "" },

  // ---- Alpha Gamma (most senior) ----
  { name: "William Tanaka",       cls: "gamma", photo: "", major: "Economics",               year: 2027, role: "", building: "Founder of a resale marketplace for dorm furniture; rock climbs", link: "" },
  { name: "Gabriela Moreno",      cls: "gamma", photo: "", major: "Design Media Arts",       year: 2027, role: "", building: "Designing a wayfinding system for the Hill; runs a zine fair", link: "" },
  { name: "Nathan Achterberg",    cls: "gamma", photo: "", major: "Computer Science",        year: 2027, role: "", building: "Engineer on a wildfire-risk dashboard; brews kombucha", link: "" },
  { name: "Simone Laurent",       cls: "gamma", photo: "", major: "Business Economics",      year: 2027, role: "", building: "Running a nonprofit that funds student side projects; plays tennis", link: "" },
  { name: "David Nguyen-Park",    cls: "gamma", photo: "", major: "Electrical Engineering",  year: 2027, role: "", building: "Leading Clearroom's power team; cycles", link: "" },
  { name: "Alexis Romero",        cls: "gamma", photo: "", major: "Cognitive Science",       year: 2027, role: "", building: "Researching habit formation; hosts a weekly dinner", link: "" },
];

// Alumni for the Alumni page, newest graduates first. `cls` is the class name as a string because the
// alumni classes predate CLASSES above.
export const ALUMNI: Alum[] = [
  { name: "Rachel Kimura",      cls: "Alpha Beta",  year: 2026, role: "Software Engineer",           company: "Stripe", link: "" },
  { name: "Daniel Abara",       cls: "Alpha Beta",  year: 2026, role: "Associate Consultant",        company: "Bain & Company", link: "" },
  { name: "Sophie Marchand",    cls: "Alpha Beta",  year: 2026, role: "Product Designer",            company: "Figma", link: "" },
  { name: "Kevin Olatunji",     cls: "Alpha Beta",  year: 2026, role: "Founder",                     company: "Lantern (YC S26)", link: "" },
  { name: "Priyanka Rao",       cls: "Alpha Alpha", year: 2025, role: "Software Engineer",           company: "Google", link: "" },
  { name: "Marcus Feldman",     cls: "Alpha Alpha", year: 2025, role: "Investor",                    company: "Upfront Ventures", link: "" },
  { name: "Elena Castro",       cls: "Alpha Alpha", year: 2025, role: "Forward Deployed Engineer",   company: "Palantir", link: "" },
  { name: "Jordan Blake",       cls: "Alpha Alpha", year: 2025, role: "Co-founder & CEO",            company: "Ledgerline (pre-seed)", link: "" },
  { name: "Amy Tran",           cls: "Alpha Alpha", year: 2025, role: "Product Manager",             company: "Notion", link: "" },
  { name: "Samuel Greer",       cls: "Omega",       year: 2024, role: "Software Engineer",           company: "OpenAI", link: "" },
  { name: "Leah Goldstein",     cls: "Omega",       year: 2024, role: "Brand Designer",              company: "Nike", link: "" },
  { name: "Victor Mendes",      cls: "Omega",       year: 2024, role: "Associate",                   company: "Bessemer Venture Partners", link: "" },
  { name: "Hannah Yusuf",       cls: "Omega",       year: 2024, role: "Program Manager",             company: "Microsoft", link: "" },
  { name: "Brian Kwok",         cls: "Omega",       year: 2024, role: "Founder",                     company: "Parcel Labs (acquired 2026)", link: "" },
  { name: "Natalia Sokolova",   cls: "Psi",         year: 2023, role: "Hardware Engineer",           company: "Apple", link: "" },
  { name: "Andrew Osei",        cls: "Psi",         year: 2023, role: "Growth Lead",                 company: "Ramp", link: "" },
  { name: "Claire Beaumont",    cls: "Psi",         year: 2023, role: "Investor",                    company: "Kleiner Perkins", link: "" },
  { name: "Ryan Castillo",      cls: "Psi",         year: 2023, role: "Software Engineer",           company: "Anduril", link: "" },
  { name: "Jenna Park",         cls: "Psi",         year: 2023, role: "Co-founder",                  company: "Northline Health (Series A)", link: "" },
  { name: "Michael Adebayo",    cls: "Chi",         year: 2022, role: "Senior Product Manager",      company: "Snap", link: "" },
  { name: "Lauren Whitaker",    cls: "Chi",         year: 2022, role: "Consultant",                  company: "McKinsey & Company", link: "" },
  { name: "Tariq Hassan",       cls: "Chi",         year: 2022, role: "Staff Engineer",              company: "Netflix", link: "" },
  { name: "Emily Nakagawa",     cls: "Chi",         year: 2022, role: "Founder",                     company: "Studio Ninety", link: "" },
  { name: "Chris Lindqvist",    cls: "Chi",         year: 2022, role: "Principal",                   company: "General Catalyst", link: "" },
];

/** A spread of n members across the classes, newest class first: the homepage's "Who's in the room" strip. */
export function spreadMembers(n: number): Member[] {
  const out: Member[] = [];
  const perClass = Math.ceil(n / CLASSES.length);
  for (const c of CLASSES) out.push(...MEMBERS.filter((m) => m.cls === c.key).slice(0, perClass));
  return out.slice(0, n);
}

/** The companies alumni went on to, unique, in roster order, without the notes in brackets
 *  ("Lantern (YC S26)" → "Lantern"). Feeds the homepage's wall of wordmarks (LogoWall). */
export function alumniCompanies(): string[] {
  return [...new Set(ALUMNI.map((a) => a.company.replace(/\s*\([^)]*\)\s*$/, "").trim()))];
}
