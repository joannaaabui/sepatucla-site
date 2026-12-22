<script setup lang="ts">
// One member. Used by the Leadership grid, the MemberProfiles section and
// MemberDirectory, so the card is defined exactly once.
import type { Member } from "../data/members";

const props = defineProps<{
  member?: Member;
  role?: string;
}>();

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
    <div
      class="aspect-[3/4] overflow-hidden rounded-lg bg-surface-alt"
      :class="{ 'border border-dashed border-line bg-transparent': !member }"
    >
      <img
        v-if="member"
        :src="member.photo"
        alt=""
        loading="lazy"
        width="300"
        height="400"
        class="h-full w-full object-cover transition-transform duration-slow ease-emphasized hover:scale-[1.03]"
      />
    </div>

    <div class="pt-2">
      <h3 class="font-semibold leading-snug" :class="{ 'text-muted': !member }">
        <a v-if="member?.link" :href="member.link" rel="noopener" target="_blank" class="no-underline hover:underline">
          {{ member.name }}
        </a>
        <template v-else>{{ member?.name ?? "TBD" }}</template>
      </h3>
      <p v-if="role" class="text-sm">{{ role }}</p>
      <p v-if="meta()" class="text-sm text-muted">{{ meta() }}</p>
      <p v-if="member?.building" class="text-sm text-muted">{{ member.building }}</p>
    </div>
  </li>
</template>
