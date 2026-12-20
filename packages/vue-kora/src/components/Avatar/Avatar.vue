<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { AvatarProps } from './Avatar.types'

const props = withDefaults(defineProps<AvatarProps>(), {
  src: undefined,
  name: undefined,
  alt: undefined,
  size: 'md',
})

const imageFailed = ref(false)

watch(
  () => props.src,
  () => {
    imageFailed.value = false
  },
)

const accessibleLabel = computed(() => props.alt ?? props.name ?? 'Avatar')

const initials = computed(() => {
  const source = props.name ?? props.alt
  if (!source) return ''
  const parts = source.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase()
  return (parts[0]![0] + parts[parts.length - 1]![0]).toUpperCase()
})

const showImage = computed(() => Boolean(props.src) && !imageFailed.value)

function onError() {
  imageFailed.value = true
}
</script>

<template>
  <span class="kora-reset kora-avatar" :class="`kora-avatar--${size}`">
    <img v-if="showImage" class="kora-avatar__image" :src="src" :alt="accessibleLabel" @error="onError" />
    <span v-else class="kora-avatar__fallback" role="img" :aria-label="accessibleLabel">
      <span aria-hidden="true">{{ initials }}</span>
    </span>
  </span>
</template>

<style scoped>
.kora-avatar {
  display: inline-flex;
  flex-shrink: 0;
  border-radius: var(--kora-radius-full);
  overflow: hidden;
}

.kora-avatar--sm {
  width: var(--kora-space-8);
  height: var(--kora-space-8);
}

.kora-avatar--md {
  width: var(--kora-space-10);
  height: var(--kora-space-10);
}

.kora-avatar--lg {
  width: var(--kora-space-12);
  height: var(--kora-space-12);
}

.kora-avatar__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.kora-avatar__fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: var(--kora-color-primary-subtle);
  color: var(--kora-color-primary);
  font-weight: var(--kora-font-weight-medium);
  line-height: 1;
  user-select: none;
}

.kora-avatar--sm .kora-avatar__fallback {
  font-size: var(--kora-font-size-xs);
}

.kora-avatar--md .kora-avatar__fallback {
  font-size: var(--kora-font-size-sm);
}

.kora-avatar--lg .kora-avatar__fallback {
  font-size: var(--kora-font-size-md);
}
</style>
