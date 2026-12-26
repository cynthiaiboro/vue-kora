<script setup lang="ts">
import { useToast } from '../../composables/useToast'

const { toasts, dismiss } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="kora-reset kora-toast-region" role="region" aria-label="Notifications">
      <div aria-live="polite" aria-atomic="true" class="kora-toast-stack">
        <div
          v-for="item in toasts"
          :key="item.id"
          class="kora-toast"
          :class="`kora-toast--${item.variant}`"
          role="status"
        >
          <span class="kora-toast__message">{{ item.message }}</span>
          <button
            type="button"
            class="kora-toast__dismiss"
            aria-label="Dismiss notification"
            @click="dismiss(item.id)"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.kora-toast-region {
  position: fixed;
  bottom: var(--kora-space-4);
  right: var(--kora-space-4);
  z-index: var(--kora-z-toast);
  pointer-events: none;
}

.kora-toast-stack {
  display: flex;
  flex-direction: column;
  gap: var(--kora-space-2);
}

.kora-toast {
  display: flex;
  align-items: center;
  gap: var(--kora-space-3);
  min-width: 16rem;
  max-width: 24rem;
  padding: var(--kora-space-3) var(--kora-space-4);
  border-radius: var(--kora-radius-md);
  background-color: var(--kora-color-bg-raised);
  border: 1px solid var(--kora-color-border);
  box-shadow: var(--kora-shadow-md);
  color: var(--kora-color-text);
  pointer-events: auto;
  animation: kora-toast-in var(--kora-duration-base) var(--kora-ease-standard);
}

@keyframes kora-toast-in {
  from {
    opacity: 0;
    transform: translateX(1rem);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.kora-toast--success {
  border-color: var(--kora-color-success);
}
.kora-toast--warning {
  border-color: var(--kora-color-warning);
}
.kora-toast--danger {
  border-color: var(--kora-color-danger);
}

.kora-toast__message {
  flex: 1;
  font-size: var(--kora-font-size-sm);
}

.kora-toast__dismiss {
  border: none;
  border-radius: var(--kora-radius-sm);
  background: transparent;
  color: var(--kora-color-text-muted);
  cursor: pointer;
  line-height: 1;
  padding: var(--kora-space-1);
  transition: background-color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-toast__dismiss:hover {
  background-color: var(--kora-color-bg-sunken);
}

.kora-toast__dismiss:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}
</style>
