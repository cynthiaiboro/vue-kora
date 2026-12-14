<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch } from 'vue'
import { RadioGroupContextKey } from './RadioGroupContext'

const props = withDefaults(
  defineProps<{
    value: string
    disabled?: boolean
    label?: string
  }>(),
  {
    disabled: false,
    label: undefined,
  },
)

const context = inject(RadioGroupContextKey)
if (!context) throw new Error('<Radio> must be used inside <RadioGroup>')

const el = ref<HTMLInputElement | null>(null)
const isDisabled = computed(() => context!.disabled || props.disabled)
const isChecked = computed(() => context!.modelValue.value === props.value)
const isFirstEnabled = computed(
  () => context!.radios.value.find((r) => !r.disabled)?.value === props.value,
)
const tabindex = computed(() => {
  if (isDisabled.value) return -1
  if (context!.modelValue.value === undefined) return isFirstEnabled.value ? 0 : -1
  return isChecked.value ? 0 : -1
})

function syncRegistration() {
  if (!el.value) return
  context!.register({ value: props.value, el: el.value, disabled: isDisabled.value })
}

onMounted(syncRegistration)
watch(isDisabled, syncRegistration)
onUnmounted(() => context!.unregister(props.value))

function onChange() {
  if (!isDisabled.value) context!.select(props.value)
}
</script>

<template>
  <label class="kora-reset kora-radio" :class="{ 'kora-radio--disabled': isDisabled }">
    <input
      :id="context.idFor(value)"
      ref="el"
      type="radio"
      class="kora-radio__input"
      :name="context.name"
      :value="value"
      :checked="isChecked"
      :disabled="isDisabled"
      :tabindex="tabindex"
      @change="onChange"
    />
    <span class="kora-radio__dot" aria-hidden="true"></span>
    <span v-if="label || $slots.default" class="kora-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.kora-radio {
  display: inline-flex;
  align-items: center;
  gap: var(--kora-space-2);
  cursor: pointer;
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-sm);
}

.kora-radio--disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.kora-radio__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.kora-radio__dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.125rem;
  height: 1.125rem;
  flex-shrink: 0;
  border: 1.5px solid var(--kora-color-border-strong);
  border-radius: var(--kora-radius-full);
  background-color: var(--kora-color-bg-raised);
  transition: border-color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-radio__dot::after {
  content: '';
  width: 0.5rem;
  height: 0.5rem;
  border-radius: var(--kora-radius-full);
  background-color: var(--kora-color-primary);
  transform: scale(0);
  transition: transform var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-radio__input:checked + .kora-radio__dot {
  border-color: var(--kora-color-primary);
}

.kora-radio__input:checked + .kora-radio__dot::after {
  transform: scale(1);
}

.kora-radio__input:focus-visible + .kora-radio__dot {
  box-shadow: var(--kora-shadow-focus);
}
</style>
