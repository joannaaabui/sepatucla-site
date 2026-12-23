// The re-sequenced kinetic intro as a function of its timing, so one build serves the exploration frames
// (Sequence.astro, autoplaying) and the tuner (/explorations/kinetic-tuner, rebuilding on every change).
// Everything here is GSAP: the eases are GSAP's named eases, or a drawn cubic-bezier through CustomEase.
//
// The beats, with where each one starts (all in seconds):
//   1. the reel plays alone for `start`;
//   2. at `start` the reel lifts (cover) and the chapter's name sets off upward in ONE continuous move (name),
//      from its place as the top line to clear of the top edge, so it never stops and restarts at the edge;
//   3. the orange field rises from the bottom past full by `field.over`, starting `field.lag` after the reel
//      has cleared (negative: overlapping);
//   4. the field settles back, starting `settle.lag` after the peak, and the stack falls in from above the top
//      edge with it: the lowest line first through the edge, each line above `fall.stagger` later, the title
//      last, on top (a line from above cannot land before the lines beneath it);
//   5. the action fades in `cta.lag` after the last line lands, the header returns, and the hover pass runs.
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

export interface Move { dur: number; ease: string }
export interface SeqConfig {
  start: number;
  cover: Move;
  name: Move & { lag: number };
  field: Move & { lag: number; over: number };
  settle: Move & { lag: number };
  fall: Move & { lag: number; stagger: number };
  cta: { lag: number; dur: number };
  demo: { after: number; step: number; hold: number };
}

export const DEFAULT_CONFIG: SeqConfig = {
  start: 1.2,
  cover: { dur: 0.5, ease: "power2.inOut" },
  name: { lag: 0, dur: 0.8, ease: "power2.inOut" },
  field: { lag: -0.1, over: 0.3, dur: 0.5, ease: "power2.inOut" },
  settle: { lag: 0, dur: 0.5, ease: "power2.inOut" },
  fall: { lag: 0, stagger: 0.12, dur: 0.5, ease: "power2.inOut" },
  cta: { lag: -0.1, dur: 0.3 },
  demo: { after: 0.05, step: 0.4, hold: 0.34 },
};

/** A GSAP ease from a name ("power2.inOut") or a CSS-style curve ("cubic-bezier(0.65, 0, 0.35, 1)"). */
export const resolveEase = (ease: string): string | gsap.EaseFunction => {
  const m = ease.match(/^cubic-bezier\(([^)]+)\)$/);
  if (!m) return ease;
  const [x1, y1, x2, y2] = m[1].split(",").map((n) => Number(n.trim()));
  const id = `bez-${x1}-${y1}-${x2}-${y2}`.replace(/\./g, "_");
  return CustomEase.get(id) || CustomEase.create(id, `M0,0 C${x1},${y1} ${x2},${y2} 1,1`);
};

/** Where each beat sits on the clock, for the build and for drawing the timeline. */
export const schedule = (c: SeqConfig, lineCount = 5) => {
  const cover = c.start;
  const name = c.start + c.name.lag;
  const field = cover + c.cover.dur + c.field.lag;
  const settle = field + c.field.dur + c.settle.lag;
  const fall = settle + c.fall.lag;
  const landed = fall + (lineCount - 1) * c.fall.stagger + c.fall.dur;
  const cta = landed + c.cta.lag;
  const demo = landed + c.demo.after;
  const end = demo + (lineCount - 2) * c.demo.step + c.demo.hold; // the pass runs over the nights, not the title
  return { cover, name, field, settle, fall, landed, cta, demo, end };
};

export interface Track { key: keyof SeqConfig | "demo"; label: string; at: number; dur: number }
export const tracks = (c: SeqConfig, lineCount = 5): Track[] => {
  const s = schedule(c, lineCount);
  return [
    { key: "start", label: "Reel alone", at: 0, dur: c.start },
    { key: "cover", label: "Reel lifts", at: s.cover, dur: c.cover.dur },
    { key: "name", label: "Name leaves", at: s.name, dur: c.name.dur },
    { key: "field", label: "Field rises", at: s.field, dur: c.field.dur },
    { key: "settle", label: "Field settles", at: s.settle, dur: c.settle.dur },
    { key: "fall", label: "Stack falls", at: s.fall, dur: (lineCount - 1) * c.fall.stagger + c.fall.dur },
    { key: "cta", label: "Action fades", at: s.cta, dur: c.cta.dur },
    { key: "demo", label: "Hover pass", at: s.demo, dur: s.end - s.demo },
  ];
};

// distance from the hero's top edge, through the offsetParent chain
const topIn = (el: HTMLElement, root: HTMLElement) => {
  let y = 0; let n: HTMLElement | null = el;
  while (n && n !== root) { y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
  return y;
};

const ANIMATED = ".kt-line, .kt-cta-row, .kt-tag, .kt-brand-intro, .kt-cover, .kt-logo, .kt-panel, .kt-field";

/** The final state, with no intro: reduced motion, or a build that failed. */
export const settleSequence = (root: HTMLElement) => {
  (root as any).__ktTl?.kill();
  document.documentElement.removeAttribute("data-intro");
  root.querySelectorAll(".is-hot").forEach((el) => el.classList.remove("is-hot"));
  root.querySelectorAll("video").forEach((v) => v.pause());
  gsap.set(root.querySelectorAll(ANIMATED), { clearProps: "all" });
  gsap.set(root.querySelectorAll(".kt-line, .kt-cta-row, .kt-tag"), { opacity: 1 });
  root.querySelector<HTMLElement>(".kt-cover")?.style.setProperty("display", "none");
  root.querySelector<HTMLElement>(".kt-brand-intro")?.style.setProperty("display", "none");
};

/** Back to the start state (reel playing, name over it, stack hidden), ready for another build. */
export const resetSequence = (root: HTMLElement) => {
  (root as any).__ktTl?.kill();
  (root as any).__ktTl = undefined;
  root.querySelectorAll(".is-hot").forEach((el) => el.classList.remove("is-hot"));
  gsap.set(root.querySelectorAll(ANIMATED), { clearProps: "all" });
  const video = root.querySelector("video");
  if (video) { video.currentTime = 0; video.play().catch(() => {}); }
};

/** Build and start the intro on one hero root. Returns the timeline (also kept on root.__ktTl). */
export const buildSequence = (root: HTMLElement, c: SeqConfig = DEFAULT_CONFIG, { nav = true } = {}) => {
  const cover = root.querySelector<HTMLElement>(".kt-cover")!;
  const logo = cover.querySelector<HTMLElement>(".kt-logo");
  const video = root.querySelector<HTMLVideoElement>("video");
  const panel = root.querySelector<HTMLElement>(".kt-panel")!;
  const fields = panel.querySelectorAll<HTMLElement>(".kt-field");
  const intro = root.querySelector<HTMLElement>(".kt-brand-intro")!;
  // the links, not the items: GSAP folds an element's own translate into its transform, and the hover slide lives on the item
  const lines = [root.querySelector<HTMLElement>("h1")!, ...root.querySelectorAll<HTMLElement>(".kt-item > .kt-line")];
  const cta = [root.querySelector<HTMLElement>(".kt-cta-row")!, ...root.querySelectorAll<HTMLElement>(".kt-tag")];
  const H = root.clientHeight;
  const s = schedule(c, lines.length);
  if (nav) document.documentElement.setAttribute("data-intro", "");

  // the panel: the field exactly in its top part, then the field mirrored below it, so it can rise past full
  panel.style.height = `${(1 + c.field.over) * 100}%`;
  const fieldH = `${100 / (1 + c.field.over)}%`;
  fields.forEach((f, i) => { f.style.height = fieldH; if (i) f.style.top = `calc(${fieldH} - 1px)`; }); // the mirror overlaps the join by a pixel: no seam
  gsap.set(panel, { y: H });

  const tl = gsap.timeline();
  // 2. the reel lifts and wipes the logo; the name sets off in one move, from its place to clear of the top edge
  tl.to(cover, { yPercent: -100, duration: c.cover.dur, ease: resolveEase(c.cover.ease) }, s.cover);
  if (logo) tl.to(logo, { yPercent: 100, duration: c.cover.dur, ease: resolveEase(c.cover.ease) }, s.cover);
  tl.call(() => video?.pause(), undefined, s.cover + c.cover.dur);
  tl.set(cover, { display: "none" }, s.cover + c.cover.dur);
  const introTop = topIn(intro, root);
  tl.to(intro, { y: -(introTop + intro.offsetHeight * 1.2), duration: c.name.dur, ease: resolveEase(c.name.ease) }, s.name);
  tl.set(intro, { display: "none" }, s.name + c.name.dur);
  // 3. the field rises past full
  tl.to(panel, { y: -c.field.over * H, duration: c.field.dur, ease: resolveEase(c.field.ease) }, s.field);
  // 4. the field settles back; the stack falls from above the top edge. Every line starts the same distance up
  //    (the stack's bottom edge, so the whole column waits just above the top) and the lowest line leads: first
  //    through the edge, first to stop, at the stack's bottom boundary; each line above starts a beat later and
  //    lands on the one below, the title last, on top.
  tl.to(panel, { y: 0, duration: c.settle.dur, ease: resolveEase(c.settle.ease) }, s.settle);
  const last = lines[lines.length - 1];
  const drop = topIn(last, root) + last.offsetHeight;
  lines.forEach((el, i) => {
    const at = s.fall + (lines.length - 1 - i) * c.fall.stagger;
    tl.set(el, { opacity: 1 }, at);
    tl.fromTo(el, { y: -drop }, { y: 0, duration: c.fall.dur, ease: resolveEase(c.fall.ease) }, at);
  });
  // 5. the action fades in, the header comes back, then the hover pass
  tl.fromTo(cta, { opacity: 0 }, { opacity: 1, duration: c.cta.dur, ease: "none" }, s.cta);
  if (nav) tl.call(() => document.documentElement.removeAttribute("data-intro"), undefined, s.cta);
  root.querySelectorAll<HTMLElement>(".kt-item").forEach((item, i) => {
    const on = s.demo + i * c.demo.step;
    tl.call(() => item.classList.add("is-hot"), undefined, on);
    tl.call(() => item.classList.remove("is-hot"), undefined, on + c.demo.hold);
  });
  tl.play(0);
  (root as any).__ktTl = tl;
  return tl;
};

/** Start every autoplaying hero on the page once (the exploration frames). */
export const autoplay = (selector = "[data-kt-seq]:not([data-kt-manual])") => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll<HTMLElement>(selector).forEach((root) => {
    if (root.hasAttribute("data-kt-ready")) return;
    root.setAttribute("data-kt-ready", "");
    if (reduce) { settleSequence(root); return; }
    document.fonts.ready.then(() => {
      try { ((window as any).__ktSeq ||= []).push(buildSequence(root)); } catch (e) { settleSequence(root); console.error(e); }
    });
  });
};
