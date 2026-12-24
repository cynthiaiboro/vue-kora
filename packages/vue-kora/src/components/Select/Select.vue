<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useId } from '../../composables/useId'
import { useClickOutside } from '../../composables/useClickOutside'
import type { SelectProps } from './Select.types'

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: null,
  placeholder: 'Select an option',
  disabled: false,
})

const emit = defineEmits<{ 'update:modelValue': [string] }>()

const labelId = useId('kora-select-label')
const buttonId = useId('kora-select-button')
const listboxId = useId('kora-select-listbox')

const rootEl = ref<HTMLElement | null>(null)
const open = ref(false)
const activeIndex = ref(0)
let typeaheadBuffer = ''
let typeaheadTimer: ReturnType<typeof setTimeout> | undefined

const selectedIndex = computed(() =>
  props.options.findIndex((opt) => opt.value === props.modelValue),
)
const selectedOption = computed(() =>
  selectedIndex.value >= 0 ? props.options[selectedIndex.value] : null,
)

function optionId(index: number) {
  return `${listboxId}-option-${index}`
}

function openListbox() {
  if (props.disabled) return
  activeIndex.value = selectedIndex.value >= 0 ? selectedIndex.value : 0
  open.value = true
}

function closeListbox() {
  open.value = false
}

function toggle() {
  if (open.value) closeListbox()
  else openListbox()
}

function commit(index: number) {
  const opt = props.options[index]
  if (!opt || opt.disabled) return
  emit('update:modelValue', opt.value)
  closeListbox()
}

function moveActive(delta: number) {
  const opts = props.options
  if (opts.length === 0) return
  let next = activeIndex.value
  for (let i = 0; i < opts.length; i += 1) {
    next = Math.max(0, Math.min(opts.length - 1, next + delta))
    if (!opts[next]?.disabled) break
    if (next === 0 || next === opts.length - 1) break
  }
  activeIndex.value = next
}

function typeahead(char: string) {
  clearTimeout(typeaheadTimer)
  typeaheadBuffer += char.toLowerCase()
  const match = props.options.findIndex((opt) =>
    opt.label.toLowerCase().startsWith(typeaheadBuffer),
  )
  if (match >= 0) activeIndex.value = match
  typeaheadTimer = setTimeout(() => {
    typeaheadBuffer = ''
  }, 500)
}

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      if (!open.value) openListbox()
      else moveActive(1)
      break
    case 'ArrowUp':
      event.preventDefault()
      if (!open.value) openListbox()
      else moveActive(-1)
      break
    case 'Home':
      if (open.value) {
        event.preventDefault()
        activeIndex.value = 0
      }
      break
    case 'End':
      if (open.value) {
        event.preventDefault()
        activeIndex.value = props.options.length - 1
      }
      break
    case 'Enter':
    case ' ':
      event.preventDefault()
      if (open.value) commit(activeIndex.value)
      else openListbox()
      break
    case 'Escape':
      if (open.value) {
        event.preventDefault()
        closeListbox()
      }
      break
    case 'Tab':
      closeListbox()
      break
    default:
      if (event.key.length === 1 && /\S/.test(event.key)) {
        if (!open.value) openListbox()
        typeahead(event.key)
      }
  }
}

useClickOutside(rootEl, () => closeListbox())

async function onOptionMousedown(index: number) {
  await nextTick()
  commit(index)
}
</script>

<template>
  <div ref="rootEl" class="kora-reset kora-select">
    <label :id="labelId" class="kora-select__label">{{ label }}</label>
    <button
      :id="buttonId"
      type="button"
      class="kora-select__button"
      :disabled="disabled"
      role="combobox"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="listboxId"
      :aria-labelledby="labelId"
      :aria-activedescendant="open ? optionId(activeIndex) : undefined"
      @click="toggle"
      @keydown="onKeydown"
    >
      <span :class="{ 'kora-select__placeholder': !selectedOption }">
        {{ selectedOption ? selectedOption.label : placeholder }}
      </span>
      <span class="kora-select__chevron" aria-hidden="true">▾</span>
    </button>
    <ul
      v-show="open"
      :id="listboxId"
      role="listbox"
      class="kora-select__listbox"
      :aria-labelledby="labelId"
      tabindex="-1"
    >
      <li
        v-for="(opt, index) in options"
        :id="optionId(index)"
        :key="opt.value"
        role="option"
        class="kora-select__option"
        :class="{
          'kora-select__option--active': index === activeIndex,
          'kora-select__option--disabled': opt.disabled,
        }"
        :aria-selected="opt.value === modelValue"
        :aria-disabled="opt.disabled || undefined"
        @mousedown.prevent="!opt.disabled && onOptionMousedown(index)"
        @mouseenter="!opt.disabled && (activeIndex = index)"
      >
        {{ opt.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kora-select {
  display: flex;
  flex-direction: column;
  gap: var(--kora-space-1);
  position: relative;
}

.kora-select__label {
  font-size: var(--kora-font-size-sm);
  font-weight: var(--kora-font-weight-medium);
  color: var(--kora-color-text);
}

.kora-select__button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--kora-space-2);
  height: 2.5rem;
  padding: 0 var(--kora-space-3);
  border: 1px solid var(--kora-color-border-strong);
  border-radius: var(--kora-radius-md);
  background-color: var(--kora-color-bg-raised);
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-md);
  cursor: pointer;
  transition:
    border-color var(--kora-duration-fast) var(--kora-ease-standard),
    box-shadow var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-select__button:not(:disabled):not(:focus-visible):hover {
  border-color: var(--kora-color-text-muted);
  box-shadow: var(--kora-shadow-sm);
}

.kora-select__button:focus-visible {
  outline: none;
  border-color: var(--kora-color-primary);
  box-shadow: var(--kora-shadow-focus);
}

.kora-select__button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.kora-select__placeholder {
  color: var(--kora-color-text-muted);
}

.kora-select__chevron {
  color: var(--kora-color-text-muted);
}

.kora-select__listbox {
  position: absolute;
  top: calc(100% + var(--kora-space-1));
  left: 0;
  right: 0;
  z-index: var(--kora-z-dropdown);
  max-height: 16rem;
  overflow-y: auto;
  margin: 0;
  padding: var(--kora-space-1);
  border: 1px solid var(--kora-color-border);
  border-radius: var(--kora-radius-md);
  background-color: var(--kora-color-bg-raised);
  box-shadow: var(--kora-shadow-md);
  list-style: none;
  animation: kora-select-listbox-in var(--kora-duration-fast) var(--kora-ease-standard);
}

@keyframes kora-select-listbox-in {
  from {
    opacity: 0;
    transform: translateY(-0.25rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.kora-select__option {
  padding: var(--kora-space-2) var(--kora-space-3);
  border-radius: var(--kora-radius-sm);
  cursor: pointer;
  color: var(--kora-color-text);
  transition: background-color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-select__option--active {
  background-color: var(--kora-color-primary-subtle);
}

.kora-select__option[aria-selected='true'] {
  font-weight: var(--kora-font-weight-semibold);
}

.kora-select__option--disabled {
  color: var(--kora-color-text-muted);
  cursor: not-allowed;
}
</style>
