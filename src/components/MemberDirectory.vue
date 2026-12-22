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
  <!-- sub-nav: jump links + search. Sticks under the 64px site header from md up; on phones the
       header takes two rows, so the sub-nav scrolls with the page instead of hiding behind it. -->
  <nav
    aria-label="On this page"
    class="z-10 border-y border-line bg-surface md:sticky md:top-16"
  >
    <div class="mx-auto flex max-w-site flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5">
      <ul class="flex flex-wrap gap-4 text-sm">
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
      <ul class="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        <MemberCard v-for="m in s.members" :key="m.name" :member="m" />
      </ul>
    </section>

    <p v-if="sections.length === 0" class="py-16 text-muted">No members match that search.</p>
  </section>
</template>
