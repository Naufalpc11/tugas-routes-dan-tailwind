<template>
  <div
    class="service-row grid min-h-[500px] overflow-hidden rounded-[32px] bg-white shadow-[0_24px_60px_rgba(15,30,80,0.12)] lg:grid-cols-2"
    :class="reverse ? 'bg-[#f8f9fa]' : ''"
    ref="root"
  >
    <div
      class="service-image h-[300px] w-full bg-cover bg-center bg-no-repeat lg:h-full lg:min-h-[500px]"
      :class="[imageClass, reverse ? 'lg:order-2' : 'lg:order-1']"
      :style="imageStyles"
    ></div>
    <div
      class="service-content flex flex-col gap-6 px-6 py-10 text-[#1f2a44] lg:order-2 lg:px-16"
      :class="reverse ? 'lg:order-1' : ''"
    >
      <div
        class="service-icon mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#1a237e]"
        :class="{
          'border-2 border-[#1a237e] bg-white': Boolean(iconImageUrl),
        }"
      >
        <img
          v-if="iconImageUrl"
          :src="iconImageUrl"
          :alt="`${title} icon`"
          class="h-12 w-12 object-contain"
        />
        <i v-else :class="icon" class="text-2xl text-[#1a237e]"></i>
      </div>
      <h3 class="text-3xl font-semibold text-[#1a237e]">{{ title }}</h3>
      <p class="text-lg leading-relaxed text-[#666]">{{ description }}</p>
      <ul class="space-y-4">
        <li v-for="item in items" :key="item" class="relative pl-8 text-lg text-[#444]">
          <span
            class="absolute left-0 top-1 text-2xl leading-none text-[#1a237e]"
            aria-hidden="true"
            >&bull;</span
          >
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed, ref } from 'vue'

const fallbackServiceImages = {
  'service-image-resep': new URL('../assets/HeroSection/Article.jpg', import.meta.url).href,
  'service-image-konsultasi': new URL('../assets/HeroSection/AboutUs.jpg', import.meta.url).href,
  'service-image-pemeriksaan': new URL('../assets/HeroSection/Contact.jpg', import.meta.url).href,
}

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: '',
  },
  iconImageUrl: {
    type: String,
    default: null,
  },
  description: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: () => [],
  },
  imageClass: {
    type: String,
    default: '',
  },
  imageUrl: {
    type: String,
    default: null,
  },
  reverse: {
    type: Boolean,
    default: false,
  },
})

const imageStyles = computed(() => {
  const source = props.imageUrl ?? fallbackServiceImages[props.imageClass] ?? null
  return source
    ? {
        backgroundImage: `url(${source})`,
      }
    : {}
})
const root = ref(null)

defineExpose({
  root,
})
</script>
