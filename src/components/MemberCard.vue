<script setup lang="ts">
// One member. Used by the MemberProfiles section and MemberDirectory, so the card is defined
// exactly once. Gallery foundations: the photo is a plain 8px-radius 4:5 rectangle, no well, no
// border, no hover motion. Hierarchy is the name at 600 over one muted line (role, or major and
// year, or what they are building: whichever the data has first).
import type { Member } from "../data/members";

const props = defineProps<{
  member?: Member;
  role?: string;
}>();

const sub = () => {
  if (props.role) return props.role;
  if (!props.member) return "";
  const bits: string[] = [];
  if (props.member.major) bits.push(props.member.major);
  if (props.member.year) bits.push("’" + String(props.member.year).slice(-2));
  if (bits.length) return bits.join(" · ");
  return props.member.building;
};
</script>

<template>
  <li class="flex flex-col">
    <div class="aspect-[4/5] overflow-hidden rounded-sm bg-surface-alt">
      <img v-if="member?.photo" :src="member.photo" alt="" loading="lazy" width="400" height="500" class="h-full w-full object-cover" />
    </div>

    <div class="pt-3">
      <h3 class="text-[1.0625rem] font-semibold leading-snug" :class="{ 'text-muted': !member }">
        <a v-if="member?.link" :href="member.link" rel="noopener" target="_blank" class="no-underline hover:text-muted">
          {{ member.name }}
        </a>
        <template v-else>{{ member?.name ?? "TBD" }}</template>
      </h3>
      <p v-if="sub()" class="text-[0.9375rem] text-muted">{{ sub() }}</p>
    </div>
  </li>
</template>
