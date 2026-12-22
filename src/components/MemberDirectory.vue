<script setup lang="ts">
// Active members grouped by class, newest first, with live search.
// Interactive, so it is a Vue component; Astro renders it on the server and
// hydrates it in the browser (see client:load in people.astro).
import { computed, ref } from "vue";
import MemberCard from "./MemberCard.vue";
import type { Member, PledgeClass } from "../data/members";

const props = defineProps<{
  classes: PledgeClass[];
  members: Member[];
}>();

const query = ref("");

// The wall: CSS columns, with the photo shape rotating so the columns stagger (Gallery foundations).
const RATIOS = ["square", "portrait", "tall", "portrait", "square"] as const;
const ratio = (i: number) => RATIOS[i % RATIOS.length];

const haystack = (m: Member) => [m.name, m.major, m.building].join(" ").toLowerCase();

const sections = computed(() => {
  const q = query.value.trim().toLowerCase();
  return props.classes
    .map((c, i) => {
      const all = props.members.filter((m) => m.cls === c.key);
      const shown = q ? all.filter((m) => haystack(m).includes(q)) : all;
      const sub = [
        i === 0 ? "Newest class" : "",
        c.term,
        `${all.length} ${all.length === 1 ? "member" : "members"}`,
      ]
        .filter(Boolean)
        .join(" · ");
      return { ...c, id: `class-${c.key}`, sub, members: shown };
    })
    .filter((s) => s.members.length > 0);
});
</script>

<template>
  <!-- sticky sub-nav: jump links + search -->
  <nav
    aria-label="On this page"
    class="sticky top-0 z-10 border-y border-line bg-surface"
  >
    <div class="mx-auto flex max-w-site flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5">
      <ul class="flex flex-wrap gap-4 text-sm">
        <li><a href="#leadership" class="no-underline">Leadership</a></li>
        <li v-for="c in classes" :key="c.key">
          <a :href="`#class-${c.key}`" class="no-underline">{{ c.name }}</a>
        </li>
      </ul>
      <label class="ml-auto w-full max-w-md flex-1 basis-72">
        <span class="sr-only">Search members</span>
        <input
          v-model="query"
          type="search"
          placeholder="Search by name, major, or what they're building"
          autocomplete="off"
          class="w-full rounded-full bg-surface-alt px-4 py-2 text-sm"
        />
      </label>
    </div>
  </nav>

  <section id="actives" aria-labelledby="actives-title" class="mx-auto max-w-site px-4 pt-12">
    <header class="mb-6">
      <h2 id="actives-title" class="text-3xl font-bold leading-tight">Active members</h2>
      <p class="mt-1 text-muted">Grouped by pledge class, newest first.</p>
    </header>

    <section
      v-for="s in sections"
      :key="s.key"
      :id="s.id"
      :aria-labelledby="`${s.id}-title`"
      class="border-t border-line py-8"
    >
      <header class="mb-4">
        <h3 :id="`${s.id}-title`" class="text-xl font-semibold">{{ s.name }}</h3>
        <p class="text-muted">{{ s.sub }}</p>
      </header>
      <ul class="columns-2 gap-4 sm:columns-3 lg:columns-5">
        <MemberCard v-for="(m, i) in s.members" :key="m.name" :member="m" :ratio="ratio(i)" class="mb-4 break-inside-avoid" />
      </ul>
    </section>

    <p v-if="sections.length === 0" class="py-8 text-muted">No members match that search.</p>
  </section>
</template>
