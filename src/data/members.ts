export interface PledgeClass {
  key: string;
  name: string;
  /** Term they joined, e.g. "Fall 2025". Shown when filled in. */
  term: string;
}

export interface LeadershipSeat {
  role: string;
  /** Must match a `name` in MEMBERS exactly. Empty = seat shown as TBD. */
  name: string;
}

export interface Member {
  name: string;
  cls: string;
  photo: string;
  major: string;
  year: string | number;
  role: string;
  building: string;
  link: string;
}
// Member data for the People page. Edit this file to update the site.
// One record per person. Empty strings are fields the current site never filled in;
// they are hidden in the UI until populated, never rendered as placeholder text.
//
// Fields:
//   name     - display name
//   cls      - pledge class key (see CLASSES below)
//   photo    - headshot URL (currently hotlinked from the Framer site; move to /people/img/ before launch)
//   major    - e.g. "Computer Science"
//   year     - graduation year, e.g. 2027
//   role     - chapter role, e.g. "President", "VP Recruitment". Anyone with a role appears in Leadership.
//   building - one line: what they are working on, or where they have interned/worked
//   link     - LinkedIn / personal site (optional)

export const CLASSES: PledgeClass[] = [
  // Newest first. `term` is the semester they joined; fill it in and the UI shows it.
  { key: "theta",   name: "Alpha Theta",   term: "" },
  { key: "eta",     name: "Alpha Eta",     term: "" },
  { key: "zeta",    name: "Alpha Zeta",    term: "" },
  { key: "epsilon", name: "Alpha Epsilon", term: "" },
  { key: "delta",   name: "Alpha Delta",   term: "" },
  { key: "gamma",   name: "Alpha Gamma",   term: "" },
];

// Executive board. The current site has no leadership information at all;
// these are structural placeholders so the section exists. Replace name/role with real data
// (or delete entries). A member listed here is looked up by name in MEMBERS for their photo.
export const LEADERSHIP: LeadershipSeat[] = [
  { role: "President",            name: "" },
  { role: "Vice President",       name: "" },
  { role: "VP Recruitment",       name: "" },
  { role: "VP Professional",      name: "" },
  { role: "VP Finance",           name: "" },
  { role: "VP Marketing",         name: "" },
];

const F = "https://framerusercontent.com/images/";

export const MEMBERS: Member[] = [
  // ---- Alpha Theta (newest) ----
  { name: "Aiera Mohsin",        cls: "theta", photo: F + "VFAHWeLvy6FYMjHgQZXn1hGhCTc.jpg?scale-down-to=1024&width=905&height=1304", major: "", year: "", role: "", building: "", link: "" },
  { name: "Alexandru Cismaru",   cls: "theta", photo: F + "YGYnArEKdnoYZC70OqNLRvVdZY.png?scale-down-to=1024&width=796&height=1083", major: "", year: "", role: "", building: "", link: "" },
  { name: "Hannah He",           cls: "theta", photo: F + "lT9eOOIhyB9AHl6tc5HwEhotB6E.jpg?scale-down-to=1024&width=3601&height=4845", major: "", year: "", role: "", building: "", link: "" },
  { name: "Jasmin Jabara",       cls: "theta", photo: F + "98dpazlFwSN7sjIdruVJqsGmmT4.jpg?scale-down-to=1024&width=3537&height=4786", major: "", year: "", role: "", building: "", link: "" },
  { name: "Jason Yu",            cls: "theta", photo: F + "K1qtyNU8IQGJWJKYXRmh7XrgFXk.jpg?scale-down-to=1024&width=3312&height=3800", major: "", year: "", role: "", building: "", link: "" },
  { name: "Jerry Vo",            cls: "theta", photo: F + "rOfUbydxcry0DMjXnwPvIcwl1ak.jpg?scale-down-to=1024&width=3780&height=6101", major: "", year: "", role: "", building: "", link: "" },
  { name: "Kavin Ramesh",        cls: "theta", photo: F + "a2Qr1fzWcoRvqu2EAc9rcbNTA.jpg?scale-down-to=1024&width=3686&height=5162", major: "", year: "", role: "", building: "", link: "" },
  { name: "Navya Rawal",         cls: "theta", photo: F + "ue7tOtQdfxQ4fIh0t3HjWkXju2I.jpg?scale-down-to=1024&width=3154&height=4235", major: "", year: "", role: "", building: "", link: "" },
  { name: "Rena Kim",            cls: "theta", photo: F + "YAjBXTLxixao0ufqf5s1lAY0wco.png?width=889&height=1360", major: "", year: "", role: "", building: "", link: "" },
  { name: "Nikhil Sakthirajan",  cls: "theta", photo: F + "sV7UYQG8JOTUaHRpiC9ptz8txxY.jpg?scale-down-to=1024&width=2843&height=4491", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sofia Llabres",       cls: "theta", photo: F + "BG9yxiO39RBnv9kljvTBzGbgCk.jpg?width=639&height=836", major: "", year: "", role: "", building: "", link: "" },

  // ---- Alpha Eta ----
  { name: "Anannya Shah",        cls: "eta", photo: F + "4iM6qMEMZlQJok68q7YCYGPlgY.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },
  { name: "Ani Kishore",         cls: "eta", photo: F + "QlB5lq8v9WuAqnqxTS707jhEsA8.png?scale-down-to=1024&width=1024&height=1536", major: "", year: "", role: "", building: "", link: "" },
  { name: "Darren Le",           cls: "eta", photo: F + "r5HMD4r3aN9Z1a0ujYRT4XXvI.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },
  { name: "Evan Rose",           cls: "eta", photo: F + "dvtpwEfxm8mmPvsyntniwUDIlM.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },
  { name: "Harrison Nguyen",     cls: "eta", photo: F + "rqddVAjKiYXbr5q2RJsMUFZzBDM.png?scale-down-to=1024&width=1024&height=1536", major: "", year: "", role: "", building: "", link: "" },
  { name: "Henry McNamara",      cls: "eta", photo: F + "mKpQfCNEdECt9q66rdn4sZjglQw.jpeg?scale-down-to=1024&width=3000&height=4499", major: "", year: "", role: "", building: "", link: "" },
  { name: "Maddie Kuan",         cls: "eta", photo: F + "AsfEOZl17L13YsMbJciD2o8OonE.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },
  { name: "Matthew Hun",         cls: "eta", photo: F + "sixx0C8tSZyzcKNgge8QeQqtYxM.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sophia Bao",          cls: "eta", photo: F + "k5S9GEl6I5jhCA3yKxDjpt1DR8A.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },
  { name: "Tyler Kastenholz",    cls: "eta", photo: F + "0fAsNDSsPchg27EQO5X5OuOFLI.jpg?scale-down-to=1024&width=2848&height=4272", major: "", year: "", role: "", building: "", link: "" },

  // ---- Alpha Zeta ----
  { name: "Armaan Bassi",        cls: "zeta", photo: F + "XJztBeqbDrhoKXgmWXs7CgLe0CY.jpeg?scale-down-to=512&width=826&height=734", major: "", year: "", role: "", building: "", link: "" },
  { name: "Barima Adusei-Poku",  cls: "zeta", photo: F + "MxTG8HF7geBgEKDBp71RkCten0.jpg?scale-down-to=1024&width=4643&height=6962", major: "", year: "", role: "", building: "", link: "" },
  { name: "Beck Peterson",       cls: "zeta", photo: F + "0Vd5fEkd7M5AKEd5WRUfh78y2Y.png?scale-down-to=1024&width=2001&height=3001", major: "", year: "", role: "", building: "", link: "" },
  { name: "Elijah Bautista",     cls: "zeta", photo: F + "xkfaL1wIzm5c1PehdadHCbQwEk.png?scale-down-to=1024&width=1022&height=1526", major: "", year: "", role: "", building: "", link: "" },
  { name: "Fiona Macleitch",     cls: "zeta", photo: F + "0rHItmWnczBrulUSId4vfYtvXQ.jpeg?scale-down-to=1024&width=896&height=1088", major: "", year: "", role: "", building: "", link: "" },
  { name: "Gary Li",             cls: "zeta", photo: F + "ZIgsG1tfL8lhksVzTmcuLsxn7N8.png?scale-down-to=1024&width=2000&height=3000", major: "", year: "", role: "", building: "", link: "" },
  { name: "Joanna Bui",          cls: "zeta", photo: F + "aCRbgZGnyXtPWU8ZTzMaph4WzE.jpeg?width=682&height=1024", major: "", year: "", role: "", building: "", link: "" },
  { name: "Joseph Wang",         cls: "zeta", photo: F + "MM8XyeYGk322DcZOqIAglcqlhQw.png?scale-down-to=1024&width=1152&height=1538", major: "", year: "", role: "", building: "", link: "" },
  { name: "Kera Chang",          cls: "zeta", photo: F + "WaiMhleFRMk0zkUXKTE6yjUicM.png?scale-down-to=1024&width=2000&height=3000", major: "", year: "", role: "", building: "", link: "" },
  { name: "Kevin He",            cls: "zeta", photo: F + "kocazwhKTB0jGyaW965J5tNAQ.jpeg?scale-down-to=1024&width=4000&height=6000", major: "", year: "", role: "", building: "", link: "" },
  { name: "Ruhaan Mahindru",     cls: "zeta", photo: F + "EijmVZkMSIEWsffOsCr6fQBM.jpg?scale-down-to=1024&width=829&height=1181", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sharan Subramanian",  cls: "zeta", photo: F + "efGYPyHM2QILKAkGpdHjtSFA3s.jpeg?scale-down-to=1024&width=4480&height=6720", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sonali Vaid",         cls: "zeta", photo: F + "FtPY8Gxjukom57pJXUM9LsMfM.png?scale-down-to=1024&width=2000&height=3000", major: "", year: "", role: "", building: "", link: "" },

  // ---- Alpha Epsilon ----
  { name: "Amanda Lee",          cls: "epsilon", photo: F + "30TqY79JX87XR04ThX0KWCn3AH8.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Aryan Dutta Baruah",  cls: "epsilon", photo: F + "I4rbGZHz4gLaTUC6JAsZa3TGlg4.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Aryan Tripathi",      cls: "epsilon", photo: F + "h0L9OwKz8DvVEDlXTB1nJA3OUko.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Brandon Bao",         cls: "epsilon", photo: F + "8Zc1mr13gto4YyyYNk3S4APjYQU.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Dilnar Yu",           cls: "epsilon", photo: F + "ea9q2Ro3bzyZ3wqsI5MBjow5pY.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Elise Wu",            cls: "epsilon", photo: F + "L3TjlzcpWIzzOXAOYAziJdLmM9U.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Johnathan Gossaye",   cls: "epsilon", photo: F + "kj7KQS7mcqNaIKk5cceLMRv1fug.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Kit He",              cls: "epsilon", photo: F + "bFCb13c1WnWNOfViq396Q6W6Htw.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Layla AlGhamdi",      cls: "epsilon", photo: F + "FOHF44M9qM3ApiiatMBh8MbaIk.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Natalie Tan",         cls: "epsilon", photo: F + "8QyyrGayiZ4CAxW2upijQxvrVVY.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Rahul Nanda",         cls: "epsilon", photo: F + "6UwJCTXxeZMbxhOnzyVfNCGHt0.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Saathvik Pai",        cls: "epsilon", photo: F + "vECYPPgkvwRFBQEcSOsz9Veb4.png?width=282&height=592", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sam Waugh",           cls: "epsilon", photo: F + "yyDGvkaKEmxtM2LAn8ZhJfCgoKk.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Ved Vedere",          cls: "epsilon", photo: F + "0tGkxp7D6EzHaMadBJw7WWFZ68.png?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },

  // ---- Alpha Delta ----
  { name: "Anirudh Chatterjee",  cls: "delta", photo: F + "8b9tHCxLwDmKerI7XCFtU3o8SM.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Annika Danne",        cls: "delta", photo: F + "4jy6ZUXMmCBWxJh2O5T101FSPw.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Arushi Gupta",        cls: "delta", photo: F + "JNhOEs1YhPNCyj8qmxshl3vKig.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Ash Barrett",         cls: "delta", photo: F + "oeATRj4cLePCJYxTVsOv8izOxFE.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Charlotte Chiang",    cls: "delta", photo: F + "mIPXwdQvkqrAolJlWqMLSPFawiM.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Cheryl Wu",           cls: "delta", photo: F + "OqOc4y6WxOzWYL1GB2OLBzB2Qk.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Edward Ke",           cls: "delta", photo: F + "YtetP57UNBn7lRURnkHqVf4k7E.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Huixi Lee",           cls: "delta", photo: F + "yli43YI24HshqgqVuYNqv2kGM.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Leilani Pradis",      cls: "delta", photo: F + "wBr8TSknuYbnCGDQxpjgKWx6g.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Mahi Ghia",           cls: "delta", photo: F + "T6C9Vh026oSVgkfmmPPZudH1Vk.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Ming Lo",             cls: "delta", photo: F + "uAhufl8bR4NsXMET2xnq06Gyrmo.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sophie Liu",          cls: "delta", photo: F + "LB1QpxrlHflvvrWxzJwK0djlFfc.jpg?scale-down-to=1024&width=1365&height=2048", major: "", year: "", role: "", building: "", link: "" },

  // ---- Alpha Gamma (most senior) ----
  { name: "Franco Cachay",       cls: "gamma", photo: F + "8IFlO3pXhDZ1OGE1aYzPi6xtjms.png?scale-down-to=1024&width=1319&height=1688", major: "", year: "", role: "", building: "", link: "" },
  { name: "Kareena Gupta-Martinez", cls: "gamma", photo: F + "fDM2XBY1jF41KGJguCz3eA0WJEQ.png?width=624&height=937", major: "", year: "", role: "", building: "", link: "" },
  { name: "Quinn Kiefer",        cls: "gamma", photo: F + "rm2YWP2opHIU2MmwbrvaihGZM.png?width=493&height=740", major: "", year: "", role: "", building: "", link: "" },
  { name: "Sofia Barajas",       cls: "gamma", photo: F + "tDv0slOsBFkeBZDz098krOWP8.png?width=620&height=935", major: "", year: "", role: "", building: "", link: "" },
  { name: "Theo Luu",            cls: "gamma", photo: F + "YADHFYfvAaZssjO63DIYMajB4.png?width=622&height=933", major: "", year: "", role: "", building: "", link: "" },
  { name: "Valerie Fan",         cls: "gamma", photo: F + "ou6PSyjdUitIy1WH2PVbwRrYGBw.png?width=620&height=937", major: "", year: "", role: "", building: "", link: "" },
];


/** A spread of n members across the classes, newest class first: the homepage's "Who's in the room" strip. */
export function spreadMembers(n: number): Member[] {
  const out: Member[] = [];
  const perClass = Math.ceil(n / CLASSES.length);
  for (const c of CLASSES) out.push(...MEMBERS.filter((m) => m.cls === c.key).slice(0, perClass));
  return out.slice(0, n);
}
