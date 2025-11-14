<template>
  <article
    class="feature-card grid justify-items-center gap-5 rounded-xl border border-[rgba(26,35,126,0.08)] bg-white p-8 text-center shadow-[0_16px_32px_rgba(15,30,80,0.12)] transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline-none"
  >
    <div
      class="feature-card__icon grid h-20 w-20 place-items-center rounded-full bg-[#eef2ff] text-[3rem] text-[#1a237e] transition-colors duration-200"
      :class="iconImageUrl ? 'border-2 border-[#1a237e] bg-white text-transparent' : ''"
      aria-hidden="true"
    >
      <img
        v-if="iconImageUrl"
        :src="iconImageUrl"
        :alt="`${title} icon`"
        class="h-12 w-12 object-contain"
      />
      <i v-else :class="fallbackIcon" />
    </div>
    <h3 class="feature-card__title text-2xl font-semibold text-[#333]">{{ title }}</h3>
    <p class="feature-card__description text-base leading-relaxed text-[#666]">
      {{ description }}
    </p>
  </article>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed } from 'vue'

const props = defineProps({
  icon: {
    type: String,
    default: '',
  },
  iconImageUrl: {
    type: String,
    default: null,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})

const fallbackIcon = computed(() => props.icon || (props.iconImageUrl ? '' : 'fa-solid fa-circle'))
</script>
