<script setup lang="ts">
// ProjectReel: every member project as one looping, scroll-driven reel. The interaction is
// auge-xp.com/works rebuilt on the chapter tokens:
//   - the wheel, a touch drag or the arrow keys move a virtual position through the list, which
//     loops; the position eases toward its target and snaps to the nearest item when input stops;
//   - rows fan out from the centre line (an arc), the active title grows to the title step and the
//     others sit at two thirds of it; the active row opens to make room for the project's media;
//   - the media is revealed from the bottom edge over the previous one; a column of thumbnails
//     drifts beside the list on desktop and the active one slides out as the large one appears;
//   - a band of ink rises from the bottom in proportion to how far through the list you are, and
//     the text inverts over it with a difference blend.
// Interactive, so it is Vue; Astro renders it and hydrates it with client:load. Geometry is written
// to the DOM in a requestAnimationFrame loop, not through reactive style bindings, so one frame is
// a handful of transform writes.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import type { Project } from "../data/types";

const props = withDefaults(
  defineProps<{
    projects: Project[];
    title: string;
    subtitle?: string;
    headingId?: string;
    /** viewport: fill the window below the header. parent: fill the wrapping element. */
    fit?: "viewport" | "parent";
  }>(),
  { subtitle: "", headingId: "reel-title", fit: "parent" },
);

const N = Math.max(1, props.projects.length);
const INDEX_W = 56; // px box the "(001)" label is right-aligned in
const GAP = 8; // px either side of the centre line
const THUMB_X = 56; // thumbnail column at rest
const THUMB_X_NEAR = 29; // thumbnail column one row from the centre

// Slots are fixed DOM rows reused for ever: slot j always holds project j mod N, because the slot
// count is a multiple of N. Only the first N slots are exposed to assistive tech.
const slotCount = ref(N * 3);
const slots = computed(() =>
  Array.from({ length: slotCount.value }, (_, j) => ({ j, project: props.projects[j % N], canonical: j < N })),
);
const activeIndex = ref(0);
const active = computed(() => props.projects[activeIndex.value]);
const number = (i: number) => `(${String(i + 1).padStart(3, "0")})`;

const root = ref<HTMLElement | null>(null);
const band = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);
const pill = ref<HTMLElement | null>(null);
const rowEls: HTMLElement[] = [];
const indexEls: HTMLElement[] = [];
const titleEls: HTMLElement[] = [];
const bylineEls: HTMLElement[] = [];
const thumbEls: HTMLElement[] = [];
const mediaEls: HTMLElement[] = [];
const setRef = (list: HTMLElement[], i: number) => (el: unknown) => {
  if (el) list[i] = el as HTMLElement;
};

// --- geometry, measured on mount and resize ------------------------------------------------------
const G = {
  vw: 0,
  vh: 0,
  cx: 0,
  pitch: 64,
  expand: 0,
  mediaW: 0,
  mediaH: 0,
  thumbW: 67,
  thumbH: 42,
  desktop: true,
  reduced: false,
  knots: [0, 70, 30, 12, 4, 0],
  titleMaxW: 320,
  titleH: [] as number[],
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mod = (a: number, n: number) => ((a % n) + n) % n;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Horizontal push away from the centre line, by distance from the active row in rows.
function bulge(ad: number) {
  const i = Math.floor(ad);
  if (i >= 5) return 0;
  return lerp(G.knots[i], G.knots[i + 1], ad - i);
}

async function measure() {
  const el = root.value;
  if (!el) return;
  if (props.fit === "viewport") {
    const top = el.getBoundingClientRect().top + window.scrollY;
    el.style.height = `${Math.max(320, window.innerHeight - top)}px`;
  }
  G.vw = el.clientWidth;
  G.vh = el.clientHeight;
  G.cx = G.vw / 2;
  G.desktop = G.vw >= 1024;
  G.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const font = titleEls[0] ? parseFloat(getComputedStyle(titleEls[0]).fontSize) : 32;
  // Row pitch: a one-line title at two thirds plus air; three lines at two thirds still fit.
  G.pitch = Math.round(font * 2.2);
  if (G.desktop) {
    G.mediaW = clamp(Math.round(G.vw * 0.39), 300, 640);
    G.mediaH = Math.round(G.mediaW * 0.625);
    G.expand = G.mediaH + Math.round(G.pitch / 3) * 2 - G.pitch;
    G.knots = [G.mediaW / 2 + 32, 70, 30, 12, 4, 0];
  } else {
    G.mediaW = G.vw;
    G.mediaH = G.vh;
    G.expand = Math.round(G.pitch * 1.6);
    G.knots = [28, 14, 6, 2, 0, 0];
  }
  // The active title has to fit between the media and the right edge; at two thirds the others do too.
  G.titleMaxW = Math.max(160, G.vw - (G.cx + G.knots[0] + 16));
  G.thumbH = Math.round(G.pitch * 0.66);
  G.thumbW = Math.round(G.thumbH * 1.6);
  if (stage.value) {
    const s = stage.value.style;
    s.left = G.desktop ? `${Math.round(G.cx - G.mediaW / 2)}px` : "0";
    s.top = G.desktop ? `${Math.round(G.vh / 2 - G.mediaH / 2)}px` : "0";
    s.width = `${G.mediaW}px`;
    s.height = `${G.mediaH}px`;
  }
  const need = N * Math.ceil((G.vh / G.pitch + 8) / N);
  if (need !== slotCount.value) {
    slotCount.value = need;
    await nextTick();
  }
  for (let j = 0; j < slotCount.value; j++) {
    if (titleEls[j]) titleEls[j].style.maxWidth = `${G.titleMaxW}px`;
    if (bylineEls[j]) bylineEls[j].style.maxWidth = `${G.titleMaxW}px`;
    G.titleH[j] = titleEls[j]?.offsetHeight ?? 0;
    const t = thumbEls[j];
    if (t) {
      t.style.width = `${G.thumbW}px`;
      t.style.height = `${G.thumbH}px`;
    }
  }
  render();
}

// --- motion state ----------------------------------------------------------------------------------
let pos = 0; // eased position, in rows
let target = 0; // where pos is heading
let anchor = 0; // the last item we settled on, or are snapping to
let fromIndex = 0; // the item whose media is underneath during a reveal
let bandPos = 0;
let last = 0;
let raf = 0;
let snapTimer = 0;
const slotK: number[] = [];

function setActive() {
  activeIndex.value = mod(anchor, N);
}

function render() {
  const { vh, cx, pitch, expand, desktop } = G;
  const S = slotCount.value;
  const limit = vh / pitch / 2 + 3;
  const settled = Math.abs(target - pos) < 0.02 && Number.isInteger(target) && !snapTimer;
  // Rows fade out over the last stretch before the top and bottom edges (the heading sits there).
  const fade = pitch * 1.5;
  const topPad = desktop ? 0 : 88;

  for (let j = 0; j < S; j++) {
    const row = rowEls[j];
    if (!row) continue;
    const k = j + S * Math.round((pos - j) / S);
    slotK[j] = k;
    const d = k - pos;
    const ad = Math.abs(d);
    const thumb = thumbEls[j];
    if (ad > limit) {
      row.style.visibility = "hidden";
      if (thumb) thumb.style.visibility = "hidden";
      continue;
    }
    const y = vh / 2 - pitch / 2 + d * pitch + (expand / 2) * clamp(d, -1, 1);
    const near = 1 - Math.min(ad, 1);
    const scale = 2 / 3 + near / 3;
    const bul = bulge(ad);
    const opacity = clamp(Math.min(y - topPad, vh - y - pitch) / fade, 0, 1);
    row.style.visibility = "visible";
    row.style.opacity = String(opacity);
    row.style.transform = `translate3d(0,${y}px,0)`;
    indexEls[j].style.transform = `translate3d(${cx - GAP - bul - INDEX_W}px,${pitch * 0.2}px,0)`;
    titleEls[j].style.transform = `translate3d(${cx + GAP + bul}px,${pitch * 0.08}px,0) scale(${scale})`;
    const by = bylineEls[j];
    by.style.transform = `translate3d(${cx + GAP + bul}px,${pitch * 0.08 + G.titleH[j] * scale + 8}px,0)`;
    by.style.opacity = settled && k === target ? "1" : "0";
    if (thumb) {
      if (desktop) {
        const x = ad >= 1 ? lerp(THUMB_X_NEAR, THUMB_X, (Math.min(ad, 5) - 1) / 4) : lerp(-(G.thumbW + 24), THUMB_X_NEAR, ad);
        thumb.style.visibility = "visible";
        thumb.style.opacity = String(opacity);
        thumb.style.transform = `translate3d(${x}px,${y + (pitch - G.thumbH) / 2}px,0)`;
      } else {
        thumb.style.visibility = "hidden";
      }
    }
  }

  // Media: the item we are heading to is revealed from the bottom over the one we are leaving.
  while (Math.abs(pos - fromIndex) >= 1) fromIndex += Math.sign(pos - fromIndex);
  const f = Math.floor(pos);
  const top = fromIndex === f ? f + 1 : f;
  const bottom = top === f ? f + 1 : f;
  const reveal = clamp(1 - Math.abs(top - pos), 0, 1);
  for (let i = 0; i < N; i++) mediaEls[i].style.visibility = "hidden";
  const bottomEl = mediaEls[mod(bottom, N)];
  bottomEl.style.visibility = "visible";
  bottomEl.style.zIndex = "1";
  bottomEl.style.clipPath = "none";
  if (N > 1) {
    const topEl = mediaEls[mod(top, N)];
    topEl.style.visibility = reveal > 0 ? "visible" : "hidden";
    topEl.style.zIndex = "2";
    topEl.style.clipPath = `inset(${(1 - reveal) * 100}% 0 0 0)`;
  }

  if (band.value) band.value.style.transform = `scaleY(${bandPos})`;
}

function tick(now: number) {
  const dt = Math.min(64, now - last);
  last = now;
  const diff = target - pos;
  pos = Math.abs(diff) < 0.001 ? target : pos + diff * (G.reduced ? 1 : 1 - Math.exp(-dt / 120));
  const bandTarget = mod(pos, N) / N;
  const bd = bandTarget - bandPos;
  bandPos = Math.abs(bd) < 0.001 ? bandTarget : bandPos + bd * (G.reduced ? 1 : 1 - Math.exp(-dt / 160));
  render();
  raf = pos !== target || bandPos !== bandTarget ? requestAnimationFrame(tick) : 0;
}
function kick() {
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}

// --- input -----------------------------------------------------------------------------------------
function snap() {
  snapTimer = 0;
  const delta = target - anchor;
  const n = Math.abs(delta) < 0.1 ? 0 : Math.max(1, Math.round(Math.abs(delta)));
  anchor += Math.sign(delta) * n;
  target = anchor;
  setActive();
  kick();
}
function goTo(k: number) {
  window.clearTimeout(snapTimer);
  snapTimer = 0;
  anchor = k;
  target = k;
  setActive();
  kick();
}
function onWheel(e: WheelEvent) {
  e.preventDefault();
  const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  target += clamp(dy / (G.pitch * 2.4), -2, 2);
  window.clearTimeout(snapTimer);
  snapTimer = window.setTimeout(snap, 140);
  kick();
}

let drag: { y: number; start: number; lastY: number; lastT: number; vy: number } | null = null;
function onPointerDown(e: PointerEvent) {
  if (e.pointerType === "mouse") return;
  drag = { y: e.clientY, start: target, lastY: e.clientY, lastT: e.timeStamp, vy: 0 };
  window.clearTimeout(snapTimer);
  snapTimer = 0;
  try {
    root.value?.setPointerCapture(e.pointerId);
  } catch {
    /* a pointer the browser no longer tracks */
  }
}
function onPointerMove(e: PointerEvent) {
  if (!drag) return;
  const dt = Math.max(1, e.timeStamp - drag.lastT);
  drag.vy = (drag.lastY - e.clientY) / dt;
  drag.lastY = e.clientY;
  drag.lastT = e.timeStamp;
  target = drag.start + (drag.y - e.clientY) / G.pitch;
  kick();
}
function onPointerUp() {
  if (!drag) return;
  target += clamp((drag.vy / G.pitch) * 80, -2, 2);
  drag = null;
  snap();
}
// Focusing a row that is off screen makes the browser scroll the overflow-hidden root; undo that.
function resetScroll() {
  const el = root.value;
  if (el) {
    el.scrollTop = 0;
    el.scrollLeft = 0;
  }
}
function onFocus(j: number) {
  resetScroll();
  goTo(slotK[j]);
}
function onKey(e: KeyboardEvent) {
  const next: Record<string, number> = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
  if (e.key in next) {
    e.preventDefault();
    goTo(anchor + next[e.key]);
  }
}

// The "View project" pill follows the pointer over the active media, when it links somewhere.
function onStageEnter() {
  if (pill.value) pill.value.style.opacity = "1";
}
function onStageMove(e: PointerEvent) {
  const p = pill.value;
  const r = root.value?.getBoundingClientRect();
  if (!p || !r) return;
  p.style.transform = `translate3d(${e.clientX - r.left + 20}px,${e.clientY - r.top + 28}px,0)`;
}
function onStageLeave() {
  if (pill.value) pill.value.style.opacity = "0";
}

let ro: ResizeObserver | null = null;
onMounted(async () => {
  await measure();
  // Re-measure once the display face has loaded, so cached title heights are right.
  document.fonts?.ready.then(measure);
  ro = new ResizeObserver(() => measure());
  ro.observe(root.value as HTMLElement);
  root.value?.addEventListener("wheel", onWheel, { passive: false });
});
onBeforeUnmount(() => {
  ro?.disconnect();
  root.value?.removeEventListener("wheel", onWheel);
  cancelAnimationFrame(raf);
  window.clearTimeout(snapTimer);
});
</script>

<template>
  <section
    ref="root"
    :aria-labelledby="headingId"
    class="relative isolate h-full touch-none overflow-hidden select-none bg-surface"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKey"
    @scroll.passive="resetScroll"
  >
    <!-- Progress: a band of ink rising from the bottom, item 1 none, the last almost all. -->
    <div ref="band" aria-hidden="true" class="absolute inset-0 z-0 hidden origin-bottom bg-ink lg:block" style="transform: scaleY(0)"></div>

    <!-- The large media, one layer per project, revealed from the bottom edge. -->
    <div ref="stage" class="absolute z-0 isolate" style="left: 0; top: 0; width: 100%; height: 100%">
      <div
        v-for="(p, i) in projects"
        :key="i"
        :ref="setRef(mediaEls, i)"
        class="absolute inset-0 overflow-hidden bg-surface-alt lg:rounded-sm"
        style="visibility: hidden"
      >
        <img v-if="p.image" :src="p.image" :alt="p.title" class="h-full w-full object-cover" loading="lazy" decoding="async" />
        <div v-else class="flex h-full items-end border border-dashed border-line p-3 text-xs uppercase tracking-wide text-muted" aria-hidden="true">
          {{ p.imageNote ?? p.title }}
        </div>
      </div>
      <a
        v-if="active?.href"
        :href="active.href"
        :aria-label="`View ${active.title}`"
        class="absolute inset-0 z-10 cursor-pointer"
        @pointerenter="onStageEnter"
        @pointermove="onStageMove"
        @pointerleave="onStageLeave"
      ></a>
    </div>

    <!-- Thumbnail column, desktop only. Decorative: the list already names every project. -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 z-0 hidden lg:block">
      <div
        v-for="s in slots"
        :key="s.j"
        :ref="setRef(thumbEls, s.j)"
        class="absolute top-0 left-0 overflow-hidden rounded-sm bg-surface-alt"
        style="visibility: hidden"
      >
        <img v-if="s.project.image" :src="s.project.image" alt="" class="h-full w-full object-cover" loading="lazy" decoding="async" />
      </div>
    </div>

    <!-- Everything typographic sits in one difference-blended layer: ink over the surface, surface
         over the band and the media, with no per-row colour logic. -->
    <div class="pointer-events-none absolute inset-0 z-10 text-surface mix-blend-difference">
      <header class="absolute top-5 left-4 z-10 max-w-[14rem] lg:right-4 lg:left-auto">
        <h1 :id="headingId" class="text-sm font-semibold">{{ title }}</h1>
        <p v-if="subtitle" class="mt-1 text-sm text-muted">{{ subtitle }}</p>
      </header>

      <ul class="absolute inset-0 m-0 list-none p-0">
        <li
          v-for="s in slots"
          :key="s.j"
          :ref="setRef(rowEls, s.j)"
          :aria-hidden="s.canonical ? undefined : 'true'"
          class="pointer-events-auto absolute inset-x-0 top-0 cursor-pointer"
          :style="{ height: `${G.pitch}px`, visibility: 'hidden' }"
          @click="goTo(slotK[s.j])"
        >
          <span
            :ref="setRef(indexEls, s.j)"
            aria-hidden="true"
            class="absolute top-0 left-0 block text-right text-xs tabular-nums text-muted"
            :style="{ width: `${INDEX_W}px` }"
          >
            {{ number(s.j % N) }}
          </span>
          <button
            type="button"
            :ref="setRef(titleEls, s.j)"
            :tabindex="s.canonical ? 0 : -1"
            class="absolute top-0 left-0 block w-max origin-top-left cursor-pointer text-left leading-[1] font-semibold text-title"
            @focus="onFocus(s.j)"
          >
            {{ s.project.title }}
          </button>
          <p
            :ref="setRef(bylineEls, s.j)"
            class="absolute top-0 left-0 w-max text-sm text-muted transition-opacity duration-base ease-standard"
            style="opacity: 0"
          >
            {{ s.project.byline }}<br />{{ s.project.outcome }}
          </p>
        </li>
      </ul>
    </div>

    <div
      ref="pill"
      aria-hidden="true"
      class="pointer-events-none absolute top-0 left-0 z-20 hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-opacity duration-fast lg:block"
      style="opacity: 0"
    >
      View project
    </div>
  </section>
</template>
