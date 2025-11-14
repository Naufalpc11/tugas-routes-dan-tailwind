<template>
  <button
    class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/15 text-white shadow-[0_12px_28px_rgba(0,0,0,0.2)] transition-all duration-200 ease-out hover:bg-white/20 hover:border-white/90 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 disabled:opacity-45 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-y-0"
    type="button"
    :disabled="props.disabled"
    v-bind="$attrs"
  >
    <span class="inline-flex items-center justify-center text-lg">
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>
