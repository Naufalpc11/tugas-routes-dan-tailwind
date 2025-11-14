<template>
  <article
    class="relative grid grid-cols-[52px_1fr_auto] items-center gap-4 rounded-[20px] border border-[rgba(19,43,133,0.08)] bg-white px-[1.4rem] py-[1.35rem] text-[#1f2a44] shadow-[0_16px_35px_rgba(19,43,133,0.08)] max-[640px]:grid-cols-[auto_1fr] max-[640px]:gap-3"
  >
    <div
      class="grid h-13 w-13 place-items-center rounded-[16px] bg-[rgba(47,61,245,0.12)] max-[640px]:justify-self-start"
    >
      <img
        v-if="iconImageUrl"
        :src="iconImageUrl"
        alt=""
        loading="lazy"
        class="h-[70%] w-[70%] object-contain"
      />
      <i v-else :class="icon" aria-hidden="true" class="text-[1.15rem] text-[#1b3cc3]" />
    </div>

    <div class="space-y-1">
      <h3 class="text-[1.08rem] font-semibold text-[#142873]">{{ title }}</h3>
      <p v-for="line in lines" :key="line" class="text-[0.95rem] leading-relaxed text-[#4a5a7a]">
        {{ line }}
      </p>
    </div>

    <button
      v-if="copyText && copyable"
      type="button"
      class="grid h-[34px] w-[34px] place-items-center rounded-xl border border-[rgba(19,43,133,0.12)] bg-[rgba(19,43,133,0.06)] text-[#1b3cc3] transition-all duration-200 ease-out hover:bg-[rgba(19,43,133,0.12)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(19,43,133,0.4)] max-[640px]:justify-self-end"
      :aria-label="`Salin ${title}`"
      @click="$emit('copy', copyText)"
    >
      <img :src="copyIcon" alt="" class="h-4 w-4" aria-hidden="true" />
    </button>
  </article>
</template>

<script setup lang="ts">
// @ts-nocheck
import { ICONS } from '@/utils/iconRegistry'

const copyIcon = ICONS.copy

defineProps({
  icon: {
    type: String,
    default: '',
  },
  iconImageUrl: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  lines: {
    type: Array,
    default: () => [],
  },
  copyText: {
    type: String,
    default: '',
  },
  copyable: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['copy'])
</script>
