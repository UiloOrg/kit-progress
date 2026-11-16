<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

import type { Props } from './progress.types';

const props = withDefaults(defineProps<Props>(), {
  value: 0,
  max: 100,
  variant: 'primary',
  showLabel: false,
  label: '',
});
const size = useComponentSize(props, ['sm', 'md', 'lg']);

const percent = computed(() => {
  if (props.max <= 0) return 0;
  return Math.min(100, Math.max(0, (props.value / props.max) * 100));
});
</script>

<template>
  <div class="u-progress" :class="`u-progress--${size}`">
    <div
      class="u-progress__track"
      role="progressbar"
      :aria-valuenow="value"
      :aria-valuemin="0"
      :aria-valuemax="max"
      v-bind="label ? { 'aria-label': label } : {}"
    >
      <div
        class="u-progress__bar"
        :class="`u-progress__bar--${variant}`"
        :style="{ width: `${percent}%` }"
      />
    </div>
    <span v-if="showLabel" class="u-progress__label">{{ Math.round(percent) }}%</span>
  </div>
</template>

<style scoped>
.u-progress {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.u-progress__track {
  flex: 1;
  overflow: hidden;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-accent);
}

.u-progress--sm .u-progress__track {
  height: 4px;
}

.u-progress--md .u-progress__track {
  height: 6px;
}

.u-progress--lg .u-progress__track {
  height: 8px;
}

.u-progress__bar {
  height: 100%;
  border-radius: inherit;
  background: var(--uilo-color-action-primary);
  transition: width var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-progress__bar--success {
  background: var(--uilo-color-state-success);
}

.u-progress__bar--warning {
  background: var(--uilo-color-state-warning);
}

.u-progress__bar--danger {
  background: var(--uilo-color-state-danger);
}

.u-progress__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  font-variant-numeric: tabular-nums;
}
</style>
