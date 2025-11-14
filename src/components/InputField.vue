<template>
  <label :for="fieldId" :class="rootClasses">
    <span v-if="label" class="text-[0.95rem] font-semibold tracking-wide text-[#142873]">
      {{ label }}
      <span v-if="required" aria-hidden="true" class="ml-1 text-[#c62828]">*</span>
    </span>

    <component
      :is="isTextarea ? 'textarea' : 'input'"
      :id="fieldId"
      :class="[
        controlBaseClasses,
        isTextarea ? 'min-h-[180px]' : '',
        error ? errorControlClasses : focusControlClasses,
      ]"
      :type="isTextarea ? undefined : type"
      :placeholder="placeholder"
      :rows="isTextarea ? rows : undefined"
      :disabled="disabled"
      :autocomplete="autocomplete"
      :name="name"
      :aria-required="required ? 'true' : undefined"
      :aria-invalid="error ? 'true' : 'false'"
      :value="stringifiedValue"
      @input="handleInput"
      v-bind="$attrs"
    />

    <span v-if="hint && !error" class="text-[0.85rem] text-[#1f2a44]/70">{{ hint }}</span>
    <span v-if="error" class="text-[0.85rem] text-[#c62828]" role="alert">{{ error }}</span>
  </label>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  textarea: {
    type: Boolean,
    default: false,
  },
  rows: {
    type: Number,
    default: 5,
  },
  required: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  hint: {
    type: String,
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: null,
  },
  autocomplete: {
    type: String,
    default: 'off',
  },
  name: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur', 'input'])

let autoId = 0
const generateId = () => `input-field-${++autoId}`

const internalId = ref(props.id ?? generateId())
watch(
  () => props.id,
  (newId) => {
    if (newId) {
      internalId.value = newId
    }
  },
)

const isTextarea = computed(() => props.textarea || props.type === 'textarea')
const fieldId = computed(() => internalId.value)
const stringifiedValue = computed(() =>
  props.modelValue === null || props.modelValue === undefined ? '' : String(props.modelValue),
)

const rootClasses = computed(() => [
  'flex flex-col gap-2 text-[#1f2a44]',
  props.disabled ? 'opacity-70 pointer-events-none' : '',
])

const controlBaseClasses =
  'w-full rounded-xl border border-[rgba(19,43,133,0.18)] bg-white px-4 py-3 text-base text-[#1f2a44] caret-[#132b85] transition-all duration-200 placeholder:text-[#1f2a44]/35 disabled:cursor-not-allowed disabled:bg-[#f5f7fb] disabled:opacity-60'

const focusControlClasses =
  'focus:border-[rgba(47,61,245,0.6)] focus:shadow-[0_0_0_4px_rgba(47,61,245,0.12)]'

const errorControlClasses =
  'border-[rgba(198,40,40,0.6)] focus:border-[rgba(198,40,40,0.8)] focus:shadow-[0_0_0_4px_rgba(198,40,40,0.15)]'

const handleInput = (event: { target: { value: unknown } }) => {
  const rawValue = event.target.value
  const nextValue =
    props.type === 'number' && rawValue !== ''
      ? Number.isNaN(Number(rawValue))
        ? rawValue
        : Number(rawValue)
      : rawValue

  emit('update:modelValue', nextValue)
  emit('input', event)
}
</script>
