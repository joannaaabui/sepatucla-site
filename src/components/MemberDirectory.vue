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

const count = (key: string) => props.members.filter((m) => m.cls === key).length;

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
  <!-- The class index: every class at the title step with its count as a small superscript, the
       way a magazine contents page reads, then the search field. It is the page's table of
       contents, so it gets the type size, not a sticky bar. -->
  <nav aria-label="Classes" class="mx-auto max-w-site px-4 pt-8">
    <ul class="flex flex-wrap gap-x-10 gap-y-3">
      <li v-for="c in classes" :key="c.key">
        <a :href="`#class-${c.key}`" class="text-title font-medium no-underline hover:text-muted">
          {{ c.name }}<sup class="ml-1 text-sm font-normal text-muted">{{ count(c.key) }}</sup>
        </a>
      </li>
    </ul>
    <label class="mt-10 block max-w-md">
      <span class="sr-only">Search members</span>
      <input
        v-model="query"
        type="search"
        placeholder="Search by name, major, or what they're building"
        autocomplete="off"
        class="w-full rounded-full bg-surface-alt px-5 py-3 text-base"
      />
    </label>
  </nav>

  <!-- One band per class, newest first: the class name at the title step is the page's structure;
       inside it a regular 2 / 3 / 4 grid of 4:5 cards, large enough to scan faces. -->
  <section id="actives" aria-label="Active members" class="mx-auto max-w-site px-4">
    <section
      v-for="s in sections"
      :key="s.key"
      :id="s.id"
      :aria-labelledby="`${s.id}-title`"
      class="pt-16"
    >
      <header class="mb-8">
        <h2 :id="`${s.id}-title`" class="text-title font-medium">{{ s.name }}</h2>
        <p class="mt-2 text-muted">{{ s.sub }}</p>
      </header>
      <ul class="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
        <MemberCard v-for="m in s.members" :key="m.name" :member="m" />
      </ul>
    </section>

    <p v-if="sections.length === 0" class="py-16 text-muted">No members match that search.</p>
  </section>
</template>
