<script setup lang="ts">
import { useId } from '../../composables/useId'
import type { SwitchProps } from './Switch.types'

const props = withDefaults(defineProps<SwitchProps>(), {
  modelValue: false,
  disabled: false,
  label: undefined,
})

const emit = defineEmits<{ 'update:modelValue': [boolean] }>()

const labelId = useId('kora-switch-label')

function toggle() {
  if (props.disabled) return
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <span class="kora-reset kora-switch-row">
    <button
      type="button"
      class="kora-switch"
      :class="{ 'kora-switch--checked': modelValue, 'kora-switch--disabled': disabled }"
      role="switch"
      :aria-checked="modelValue"
      :aria-labelledby="label ? labelId : undefined"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="kora-switch__thumb" />
    </button>
    <label v-if="label" :id="labelId" class="kora-switch__label" @click="toggle">{{ label }}</label>
  </span>
</template>

<style scoped>
.kora-switch-row {
  display: inline-flex;
  align-items: center;
  gap: var(--kora-space-2);
}

.kora-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 2.25rem;
  height: 1.25rem;
  padding: 2px;
  border: none;
  border-radius: var(--kora-radius-full);
  background-color: var(--kora-color-border-strong);
  cursor: pointer;
  transition:
    background-color var(--kora-duration-fast) var(--kora-ease-standard),
    box-shadow var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-switch:not(.kora-switch--disabled):hover {
  box-shadow: var(--kora-shadow-sm);
}

.kora-switch:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-switch--checked {
  background-color: var(--kora-color-primary);
}

.kora-switch--disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.kora-switch__thumb {
  width: 1rem;
  height: 1rem;
  border-radius: var(--kora-radius-full);
  background-color: #ffffff;
  box-shadow: var(--kora-shadow-sm);
  transition: transform var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-switch:not(.kora-switch--disabled):active .kora-switch__thumb {
  transform: scale(0.88);
}

.kora-switch--checked:not(.kora-switch--disabled):active .kora-switch__thumb {
  transform: translateX(1rem) scale(0.88);
}

.kora-switch--checked .kora-switch__thumb {
  transform: translateX(1rem);
}

.kora-switch__label {
  font-size: var(--kora-font-size-sm);
  color: var(--kora-color-text);
  cursor: pointer;
}
</style>
