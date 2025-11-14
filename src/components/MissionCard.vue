<template>
  <article
    class="mission-card group grid min-h-[210px] place-content-start gap-7 rounded-[22px] border border-[rgba(19,43,133,0.08)] bg-white p-9 text-center text-[#1f2a44] shadow-[0_18px_40px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-2 hover:bg-[#0f214f] hover:text-white hover:shadow-[0_20px_46px_rgba(19,43,133,0.35)] focus-visible:-translate-y-2 focus-visible:bg-[#0f214f] focus-visible:text-white focus-visible:shadow-[0_20px_46px_rgba(19,43,133,0.35)] focus-visible:outline-none max-[560px]:p-6"
    role="article"
    tabindex="0"
  >
    <h3
      class="text-[1.18rem] font-bold text-[#142873] transition-colors duration-300 group-hover:text-white"
    >
      {{ title }}
    </h3>
    <p class="text-[1.02rem] leading-relaxed transition-colors duration-300 group-hover:text-white">
      {{ description }}
    </p>
  </article>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})
</script>
