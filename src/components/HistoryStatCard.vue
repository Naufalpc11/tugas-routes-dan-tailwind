<template>
  <article
    class="history-stat-card grid justify-items-center gap-3 rounded-[24px] border border-[rgba(19,43,133,0.08)] bg-gradient-to-b from-[#f6f8ff] to-[#f0f3ff] p-6 text-center text-[#1f2a44] shadow-[0_16px_40px_rgba(19,43,133,0.12)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_22px_46px_rgba(16,35,120,0.22)] focus-visible:-translate-y-1.5 focus-visible:shadow-[0_22px_46px_rgba(16,35,120,0.22)] focus-visible:outline-none"
    tabindex="0"
  >
    <div class="icon grid h-15 w-15 place-items-center rounded-[18px] bg-[rgba(47,61,245,0.12)]">
      <img
        v-if="iconImageUrl"
        :src="iconImageUrl"
        alt=""
        loading="lazy"
        class="h-[70%] w-[70%] object-contain"
      />
      <i v-else :class="icon" aria-hidden="true" class="text-[1.55rem] text-[#1b3cc3]" />
    </div>
    <div class="value text-2xl font-bold text-[#101c5d]">{{ value }}</div>
    <div class="label text-[0.98rem] text-[#5c6789]">{{ label }}</div>
  </article>
</template>

<script setup lang="ts">
defineProps({
  icon: {
    type: String,
    default: '',
  },
  iconImageUrl: {
    type: String,
    default: '',
  },
  value: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})
</script>
