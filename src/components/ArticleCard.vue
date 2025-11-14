<template>
  <article
    class="article-card group block rounded-[28px] border border-[rgba(19,43,133,0.08)] bg-white shadow-[0_26px_60px_rgba(15,30,80,0.12)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_32px_72px_rgba(15,30,80,0.16)]"
  >
    <component
      :is="href ? 'a' : 'div'"
      class="article-card__link grid h-full grid-rows-[auto_1fr_auto] text-current no-underline"
      :href="href"
      :target="target"
      :rel="relAttribute"
    >
      <figure class="article-card__media relative m-0 aspect-[4/3] overflow-hidden bg-[#f1f3f8]">
        <img
          :src="image"
          :alt="imageAlt"
          loading="lazy"
          class="article-card__image h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </figure>

      <div class="article-card__body grid gap-3 px-7 pt-6 pb-4">
        <h3 class="article-card__title text-[1.15rem] font-bold leading-snug text-[#101c5d]">
          {{ title }}
        </h3>
        <p class="article-card__excerpt text-[0.98rem] leading-relaxed text-[#4a5a7a]">
          {{ excerpt }}
        </p>
      </div>

      <footer class="article-card__footer px-7 pb-6 text-[0.9rem] text-[#101c5db3]">
        <time :datetime="datetime" class="tracking-[0.3px]">{{ date }}</time>
      </footer>
    </component>
  </article>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  excerpt: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  datetime: {
    type: String,
    default: null,
  },
  image: {
    type: String,
    required: true,
  },
  imageAlt: {
    type: String,
    default: '',
  },
  href: {
    type: String,
    default: null,
  },
  target: {
    type: String,
    default: '_self',
  },
})

const relAttribute = computed(() => {
  if (props.target === '_blank') {
    return 'noopener noreferrer'
  }
  return undefined
})
</script>


