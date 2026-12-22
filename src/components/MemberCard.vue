<script setup lang="ts">
// One member. Used by the Leadership grid, the MemberProfiles section and
// MemberDirectory, so the card is defined exactly once. Gallery foundations: the photo is a plain
// 8px-radius rectangle, no well, no border, no hover motion; the name at 500, everything else muted.
// ratio lets a masonry wall vary the photo shape; single rows keep the default.
import type { Member } from "../data/members";

const props = withDefaults(
  defineProps<{
    member?: Member;
    role?: string;
    ratio?: "square" | "portrait" | "tall";
  }>(),
  { ratio: "portrait" },
);

const ratios = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
};

const meta = () => {
  if (!props.member) return "";
  const bits: string[] = [];
  if (props.member.major) bits.push(props.member.major);
  if (props.member.year) bits.push("’" + String(props.member.year).slice(-2));
  return bits.join(" · ");
};
</script>

<template>
  <li class="flex flex-col">
    <div class="overflow-hidden rounded-sm bg-surface-alt" :class="ratios[ratio]">
      <img v-if="member" :src="member.photo" alt="" loading="lazy" width="400" height="500" class="h-full w-full object-cover" />
    </div>

    <div class="pt-2">
      <h3 class="font-medium leading-snug" :class="{ 'text-muted': !member }">
        <a v-if="member?.link" :href="member.link" rel="noopener" target="_blank" class="no-underline hover:text-muted">
          {{ member.name }}
        </a>
        <template v-else>{{ member?.name ?? "TBD" }}</template>
      </h3>
      <p v-if="role" class="text-[0.9375rem] text-muted">{{ role }}</p>
      <p v-if="meta()" class="text-[0.9375rem] text-muted">{{ meta() }}</p>
      <p v-if="member?.building" class="text-[0.9375rem] text-muted">{{ member.building }}</p>
    </div>
  </li>
</template>
