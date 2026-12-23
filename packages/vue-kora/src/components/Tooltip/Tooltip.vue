<script setup lang="ts">
import { ref } from 'vue'
import { useId } from '../../composables/useId'
import type { TooltipProps } from './Tooltip.types'

const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'top',
  openDelay: 200,
})

const tooltipId = useId('kora-tooltip')
const visible = ref(false)
let openTimer: ReturnType<typeof setTimeout> | undefined

function show() {
  clearTimeout(openTimer)
  openTimer = setTimeout(() => {
    visible.value = true
  }, props.openDelay)
}

function hide() {
  clearTimeout(openTimer)
  visible.value = false
}
</script>

<template>
  <span
    class="kora-reset kora-tooltip-wrapper"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
    @keydown.esc="hide"
  >
    <slot :describedby="tooltipId" />
    <span
      v-if="visible"
      :id="tooltipId"
      role="tooltip"
      class="kora-tooltip"
      :class="`kora-tooltip--${placement}`"
    >
      {{ text }}
    </span>
  </span>
</template>

<style scoped>
.kora-tooltip-wrapper {
  position: relative;
  display: inline-flex;
}

.kora-tooltip {
  position: absolute;
  z-index: var(--kora-z-tooltip);
  padding: var(--kora-space-1) var(--kora-space-2);
  border-radius: var(--kora-radius-sm);
  background-color: var(--kora-color-text);
  color: var(--kora-color-bg);
  font-size: var(--kora-font-size-xs);
  white-space: nowrap;
  pointer-events: none;
  box-shadow: var(--kora-shadow-md);
  animation: kora-tooltip-in var(--kora-duration-fast) var(--kora-ease-standard);
}

@keyframes kora-tooltip-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.kora-tooltip--top {
  bottom: calc(100% + var(--kora-space-2));
  left: 50%;
  transform: translateX(-50%);
}

.kora-tooltip--bottom {
  top: calc(100% + var(--kora-space-2));
  left: 50%;
  transform: translateX(-50%);
}

.kora-tooltip--left {
  right: calc(100% + var(--kora-space-2));
  top: 50%;
  transform: translateY(-50%);
}

.kora-tooltip--right {
  left: calc(100% + var(--kora-space-2));
  top: 50%;
  transform: translateY(-50%);
}
</style>
