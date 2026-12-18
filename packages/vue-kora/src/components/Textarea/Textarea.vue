<script setup lang="ts">
import { computed } from 'vue'
import { useId } from '../../composables/useId'
import type { TextareaProps } from './Textarea.types'

const props = withDefaults(defineProps<TextareaProps>(), {
  modelValue: '',
  placeholder: undefined,
  rows: 3,
  helpText: undefined,
  error: undefined,
  disabled: false,
  required: false,
})

const emit = defineEmits<{ 'update:modelValue': [string] }>()

const textareaId = useId('kora-textarea')
const helpId = useId('kora-textarea-help')
const errorId = useId('kora-textarea-error')

const describedBy = computed(() => {
  if (props.error) return errorId
  if (props.helpText) return helpId
  return undefined
})

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLTextAreaElement).value)
}
</script>

<template>
  <div class="kora-reset kora-field">
    <label :for="textareaId" class="kora-field__label">
      {{ label }}
      <span v-if="required" class="kora-field__required" aria-hidden="true">*</span>
    </label>
    <textarea
      :id="textareaId"
      class="kora-field__textarea"
      :class="{ 'kora-field__textarea--error': error }"
      :rows="rows"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      @input="onInput"
    />
    <p v-if="error" :id="errorId" class="kora-field__message kora-field__message--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="helpText" :id="helpId" class="kora-field__message">{{ helpText }}</p>
  </div>
</template>

<style scoped>
.kora-field {
  display: flex;
  flex-direction: column;
  gap: var(--kora-space-1);
}

.kora-field__label {
  font-size: var(--kora-font-size-sm);
  font-weight: var(--kora-font-weight-medium);
  color: var(--kora-color-text);
}

.kora-field__required {
  color: var(--kora-color-danger);
}

.kora-field__textarea {
  padding: var(--kora-space-2) var(--kora-space-3);
  border: 1px solid var(--kora-color-border-strong);
  border-radius: var(--kora-radius-md);
  background-color: var(--kora-color-bg-raised);
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-md);
  font-family: inherit;
  resize: vertical;
}

.kora-field__textarea:focus-visible {
  outline: none;
  border-color: var(--kora-color-primary);
  box-shadow: var(--kora-shadow-focus);
}

.kora-field__textarea:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.kora-field__textarea--error {
  border-color: var(--kora-color-danger);
}

.kora-field__message {
  margin: 0;
  font-size: var(--kora-font-size-xs);
  color: var(--kora-color-text-muted);
}

.kora-field__message--error {
  color: var(--kora-color-danger);
}
</style>
