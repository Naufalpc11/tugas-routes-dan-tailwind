<template>
  <component
    :is="componentTag"
    :to="isRouterLink ? href : undefined"
    :href="!isRouterLink && componentTag !== 'button' ? href : undefined"
    :type="componentTag === 'button' ? type : undefined"
    :disabled="componentTag === 'button' ? disabled : undefined"
    :aria-disabled="componentTag !== 'button' && disabled ? 'true' : undefined"
    :tabindex="componentTag !== 'button' && disabled ? -1 : undefined"
    :class="buttonClasses"
    v-bind="$attrs"
  >
    <span
      v-if="$slots.icon && iconPosition === 'left'"
      class="button-icon inline-flex items-center justify-center text-[1.1em] mr-2"
    >
      <slot name="icon" />
    </span>
    <span class="inline-flex items-center justify-center">
      <slot />
    </span>
    <span
      v-if="$slots.icon && iconPosition === 'right'"
      class="button-icon inline-flex items-center justify-center text-[1.1em] ml-2"
    >
      <slot name="icon" />
    </span>
  </component>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

defineOptions({
  name: 'AppButton',
})

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'danger', 'white', 'success'].includes(value),
  },
  href: {
    type: String,
    default: null,
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  block: {
    type: Boolean,
    default: false,
  },
  iconPosition: {
    type: String,
    default: 'right',
    validator: (value) => ['left', 'right'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
})

const isRouterLink = computed(() => Boolean(props.href && props.href.startsWith('/')))
const componentTag = computed(() => {
  if (!props.href) {
    return 'button'
  }
  return isRouterLink.value ? RouterLink : 'a'
})

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-tight text-base no-underline border border-transparent px-6 py-3 transition-all duration-200 ease-out shadow-[0_12px_24px_rgba(0,0,0,0.15)] select-none transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(47,61,245,0.35)] disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-y-0 disabled:focus-visible:outline-none'

const sizeClasses = {
  sm: 'px-5 py-2 text-[0.95rem]',
  md: 'px-6 py-3 text-base',
  lg: 'px-7 py-3.5 text-lg',
}

const variantClasses = {
  primary:
    'text-white bg-[linear-gradient(135deg,#0d19a3_0%,#2f3df5_100%)] hover:shadow-[0_18px_32px_rgba(15,30,180,0.35)]',
  danger:
    'text-white bg-[linear-gradient(135deg,#c62828_0%,#ef5350_100%)] hover:shadow-[0_18px_32px_rgba(198,40,40,0.35)]',
  white:
    'text-white border-white/80 bg-white/20 backdrop-blur hover:bg-white/30 hover:text-white shadow-none',
  success:
    'text-white bg-[linear-gradient(135deg,#0b7a1d_0%,#27b033_100%)] hover:shadow-[0_18px_32px_rgba(11,122,29,0.35)]',
}

const buttonClasses = computed(() => [
  baseClasses,
  sizeClasses[props.size] ?? sizeClasses.md,
  variantClasses[props.variant] ?? variantClasses.primary,
  props.block ? 'w-full' : '',
])
</script>
