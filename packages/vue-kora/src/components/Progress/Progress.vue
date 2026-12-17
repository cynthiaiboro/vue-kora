<script setup lang="ts">
import { computed } from 'vue'
import type { ProgressProps } from './Progress.types'

const props = withDefaults(defineProps<ProgressProps>(), {
  value: 0,
  max: 100,
  indeterminate: false,
  label: undefined,
})

const percent = computed(() => {
  if (props.max <= 0) return 0
  return Math.min(100, Math.max(0, (props.value / props.max) * 100))
})
</script>

<template>
  <div
    class="kora-reset kora-progress"
    role="progressbar"
    :aria-valuenow="indeterminate ? undefined : value"
    :aria-valuemin="indeterminate ? undefined : 0"
    :aria-valuemax="indeterminate ? undefined : max"
    :aria-label="label"
    :class="{ 'kora-progress--indeterminate': indeterminate }"
  >
    <div class="kora-progress__track">
      <div
        class="kora-progress__bar"
        :style="indeterminate ? undefined : { width: `${percent}%` }"
      />
    </div>
  </div>
</template>

<style scoped>
.kora-progress {
  display: block;
  width: 100%;
}

.kora-progress__track {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: var(--kora-space-2);
  border-radius: var(--kora-radius-full);
  background-color: var(--kora-color-bg-sunken);
}

.kora-progress__bar {
  height: 100%;
  border-radius: var(--kora-radius-full);
  background-color: var(--kora-color-primary);
  box-shadow: var(--kora-shadow-sm);
  transition: width var(--kora-duration-base) var(--kora-ease-standard);
}

.kora-progress--indeterminate .kora-progress__bar {
  position: absolute;
  width: 40%;
  animation: kora-progress-indeterminate var(--kora-duration-slow) infinite
    var(--kora-ease-standard);
  animation-duration: 1.4s;
}

@keyframes kora-progress-indeterminate {
  0% {
    left: -40%;
  }
  100% {
    left: 100%;
  }
}
</style>
