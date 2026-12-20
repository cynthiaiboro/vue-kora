<script setup lang="ts">
import { ref, watch } from 'vue'
import { useId } from '../../composables/useId'
import type { CheckboxProps } from './Checkbox.types'

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: false,
  indeterminate: false,
  disabled: false,
  label: undefined,
})

const emit = defineEmits<{ 'update:modelValue': [boolean] }>()

const inputId = useId('kora-checkbox')
const inputEl = ref<HTMLInputElement | null>(null)

watch(
  () => props.indeterminate,
  (val) => {
    if (inputEl.value) inputEl.value.indeterminate = val
  },
  { immediate: true },
)

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).checked)
}
</script>

<template>
  <label class="kora-reset kora-checkbox" :class="{ 'kora-checkbox--disabled': disabled }" :for="inputId">
    <input
      :id="inputId"
      ref="inputEl"
      type="checkbox"
      class="kora-checkbox__input"
      :checked="modelValue"
      :disabled="disabled"
      :aria-checked="indeterminate ? 'mixed' : modelValue"
      @change="onChange"
    />
    <span class="kora-checkbox__box" aria-hidden="true">
      <svg v-if="indeterminate" viewBox="0 0 16 16" class="kora-checkbox__icon">
        <rect x="3" y="7" width="10" height="2" rx="1" fill="currentColor" />
      </svg>
      <svg v-else-if="modelValue" viewBox="0 0 16 16" class="kora-checkbox__icon">
        <path
          d="M3 8.5L6 11.5L13 4.5"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>
    <span v-if="label || $slots.default" class="kora-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.kora-checkbox {
  display: inline-flex;
  align-items: center;
  gap: var(--kora-space-2);
  cursor: pointer;
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-sm);
}

.kora-checkbox--disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.kora-checkbox__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.kora-checkbox__box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.125rem;
  height: 1.125rem;
  flex-shrink: 0;
  border: 1.5px solid var(--kora-color-border-strong);
  border-radius: var(--kora-radius-sm);
  background-color: var(--kora-color-bg-raised);
  color: var(--kora-color-text-on-primary);
  transition:
    background-color var(--kora-duration-fast) var(--kora-ease-standard),
    border-color var(--kora-duration-fast) var(--kora-ease-standard),
    box-shadow var(--kora-duration-fast) var(--kora-ease-standard),
    transform var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-checkbox__input:checked + .kora-checkbox__box,
.kora-checkbox__input[aria-checked='mixed'] + .kora-checkbox__box {
  background-color: var(--kora-color-primary);
  border-color: var(--kora-color-primary);
}

.kora-checkbox:not(.kora-checkbox--disabled):hover .kora-checkbox__box {
  border-color: var(--kora-color-primary);
  box-shadow: var(--kora-shadow-sm);
}

.kora-checkbox:not(.kora-checkbox--disabled):active .kora-checkbox__box {
  transform: scale(0.92);
}

.kora-checkbox__input:focus-visible + .kora-checkbox__box {
  box-shadow: var(--kora-shadow-focus);
}

.kora-checkbox__icon {
  width: 0.75rem;
  height: 0.75rem;
}
</style>
