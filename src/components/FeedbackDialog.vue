<template>
  <div :class="dialogClasses">
    <div :class="iconWrapperClasses" aria-hidden="true">
      <template v-if="variant === 'success'">
        <svg
          width="64"
          height="64"
          viewBox="0 0 88 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="44" cy="44" r="41.5" stroke="#0B7A1D" stroke-width="5" />
          <path
            d="M61.3333 33.3334L38.5 56.1667L26.6666 44.3334"
            stroke="#0B7A1D"
            stroke-width="6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </template>
      <template v-else-if="variant === 'error'">
        <svg
          width="64"
          height="64"
          viewBox="0 0 88 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="44" cy="44" r="41.5" stroke="#C62828" stroke-width="5" />
          <path
            d="M55 33L33 55M33 33L55 55"
            stroke="#C62828"
            stroke-width="6"
            stroke-linecap="round"
          />
        </svg>
      </template>
      <template v-else>
        <svg width="64" height="64" viewBox="0 0 640 640" xmlns="http://www.w3.org/2000/svg">
          <path
            fill="#132B85"
            d="M224 224C224 171 267 128 320 128C373 128 416 171 416 224C416 266.7 388.1 302.9 349.5 315.4C321.1 324.6 288 350.7 288 392V416C288 433.7 302.3 448 320 448C337.7 448 352 433.7 352 416V392C352 390.3 352.6 387.9 355.5 384.7C358.5 381.4 363.4 378.2 369.2 376.3C433.5 355.6 480 295.3 480 224C480 135.6 408.4 64 320 64C231.6 64 160 135.6 160 224C160 241.7 174.3 256 192 256C209.7 256 224 241.7 224 224zM320 576C342.1 576 360 558.1 360 536C360 513.9 342.1 496 320 496C297.9 496 280 513.9 280 536C280 558.1 297.9 576 320 576z"
          />
        </svg>
      </template>
    </div>

    <div class="flex-1 min-w-[240px] space-y-3 text-left max-md:text-center">
      <h3 class="text-[1.6rem] font-extrabold text-[#132b85] md:text-[2rem]">{{ title }}</h3>
      <p class="text-[1.05rem] leading-relaxed text-[#1f2a44]">{{ message }}</p>
    </div>

    <div :class="actionsClasses">
      <Button
        :variant="primaryButtonVariant"
        size="lg"
        class="min-w-[138px]"
        @click="$emit('primary')"
      >
        {{ primaryLabel }}
      </Button>
      <Button
        v-if="variant === 'confirm'"
        variant="danger"
        size="lg"
        class="min-w-[138px]"
        @click="$emit('secondary')"
      >
        {{ secondaryLabel }}
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed } from 'vue'
import Button from './Button.vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'success',
    validator: (value) => ['success', 'confirm', 'error'].includes(value),
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  primaryLabel: {
    type: String,
    default: 'Oke',
  },
  secondaryLabel: {
    type: String,
    default: 'Batal',
  },
})

const primaryButtonVariant = computed(() => {
  if (props.variant === 'error') {
    return 'danger'
  }
  if (props.variant === 'success') {
    return 'success'
  }
  return 'primary'
})

const dialogClasses = computed(() => [
  'feedback-dialog flex w-full max-w-[784px] flex-wrap items-center gap-6 rounded-[36px] border border-[rgba(19,43,133,0.12)] bg-white px-8 py-8 text-[#1f2a44] shadow-[0_35px_80px_rgba(19,43,133,0.18)] md:px-12',
  props.variant === 'error'
    ? 'border-[rgba(198,40,40,0.2)] shadow-[0_35px_80px_rgba(198,40,40,0.18)]'
    : '',
])

const iconWrapperClasses = computed(() => {
  if (props.variant === 'success') {
    return 'flex h-16 w-16 flex-shrink-0 items-center justify-center'
  }

  const base =
    'flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-full border-[3px] p-3'
  if (props.variant === 'error') {
    return `${base} border-[rgba(198,40,40,0.75)]`
  }
  return `${base} border-[rgba(19,43,133,0.8)]`
})

const actionsClasses = computed(() => [
  'feedback-dialog__actions flex w-full flex-wrap items-center justify-center gap-4 md:ml-auto md:w-auto md:justify-end',
])

defineEmits(['primary', 'secondary'])
</script>
