<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useId } from '../../composables/useId'
import { useFocusTrap } from '../../composables/useFocusTrap'
import type { ModalProps } from './Modal.types'

const props = withDefaults(defineProps<ModalProps>(), {
  closeOnEsc: true,
  closeOnOutsideClick: true,
})

const emit = defineEmits<{ 'update:modelValue': [boolean]; close: [] }>()

const titleId = useId('kora-modal-title')
const dialogEl = ref<HTMLElement | null>(null)
const isOpen = computed(() => props.modelValue)

useFocusTrap(dialogEl, isOpen)

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.closeOnEsc) {
    event.stopPropagation()
    close()
  }
}

function onBackdropMousedown(event: MouseEvent) {
  if (props.closeOnOutsideClick && event.target === event.currentTarget) close()
}

watch(
  () => props.modelValue,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  },
  { immediate: true },
)
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="kora-reset kora-modal-backdrop" @mousedown="onBackdropMousedown">
      <div
        ref="dialogEl"
        class="kora-modal"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-labelledby="titleId"
        @keydown="onKeydown"
      >
        <div class="kora-modal__header">
          <h2 :id="titleId" class="kora-modal__title">{{ title }}</h2>
          <button type="button" class="kora-modal__close" aria-label="Close dialog" @click="close">
            ✕
          </button>
        </div>
        <div class="kora-modal__body">
          <slot />
        </div>
        <div v-if="$slots.footer" class="kora-modal__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.kora-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--kora-z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--kora-space-4);
  background-color: rgb(0 0 0 / 0.5);
  animation: kora-modal-backdrop-in var(--kora-duration-base) var(--kora-ease-standard);
}

@keyframes kora-modal-backdrop-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.kora-modal {
  width: 100%;
  max-width: 28rem;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  border-radius: var(--kora-radius-lg);
  background-color: var(--kora-color-bg-raised);
  color: var(--kora-color-text);
  box-shadow: var(--kora-shadow-lg);
  animation: kora-modal-panel-in var(--kora-duration-base) var(--kora-ease-standard);
}

@keyframes kora-modal-panel-in {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(0.5rem);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.kora-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--kora-space-4);
  border-bottom: 1px solid var(--kora-color-border);
}

.kora-modal__title {
  margin: 0;
  font-size: var(--kora-font-size-lg);
  font-weight: var(--kora-font-weight-semibold);
}

.kora-modal__close {
  border: none;
  background: transparent;
  color: var(--kora-color-text-muted);
  cursor: pointer;
  font-size: var(--kora-font-size-md);
  line-height: 1;
  padding: var(--kora-space-1);
  border-radius: var(--kora-radius-sm);
  transition: background-color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-modal__close:hover {
  background-color: var(--kora-color-bg-sunken);
}

.kora-modal__close:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-modal__body {
  padding: var(--kora-space-4);
  overflow-y: auto;
}

.kora-modal__footer {
  padding: var(--kora-space-4);
  border-top: 1px solid var(--kora-color-border);
  display: flex;
  justify-content: flex-end;
  gap: var(--kora-space-2);
}
</style>
