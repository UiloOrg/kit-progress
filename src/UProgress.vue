<script lang="ts">
/**
 * 进度条尺寸。
 * @en Progress size.
 */
export type ProgressSize = 'sm' | 'md' | 'lg';

/**
 * 进度条语义。
 * @en Progress semantic.
 */
export type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger';

/** 进度条属性。 */
export interface Props {
  /**
   * 当前进度。
   * @default 0
   */
  value?: number;
  /**
   * 最大值。
   * @default 100
   */
  max?: number;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: ProgressSize;
  /**
   * 语义颜色。
   * @default 'primary'
   */
  variant?: ProgressVariant;
  /**
   * 是否显示百分比。
   * @default false
   */
  showLabel?: boolean;
  /**
   * 百分比文本格式化。
   * @en Percentage text formatter.
   */
  format?: (percent: number) => string;
  /**
   * 是否为不确定进度。
   * @default false
   * @en Whether the progress is indeterminate.
   */
  indeterminate?: boolean;
  /**
   * 是否显示条纹。
   * @default false
   * @en Whether to show stripes.
   */
  striped?: boolean;
  /**
   * 条纹是否流动。
   * @default false
   * @en Whether stripes animate.
   */
  stripedFlow?: boolean;
  /** 可访问名称。 */
  label?: string;
}
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  value: 0,
  max: 100,
  variant: 'primary',
  showLabel: false,
  indeterminate: false,
  striped: false,
  stripedFlow: false,
  label: '',
});
const props = useComponentProps('UProgress', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UProgress');

const safeMax = computed(() => Math.max(0, props.max));
const clampedValue = computed(() => Math.min(safeMax.value, Math.max(0, props.value)));
const percent = computed(() => {
  if (safeMax.value <= 0) return 0;
  return Math.min(100, Math.max(0, (clampedValue.value / safeMax.value) * 100));
});
const labelText = computed(() =>
  props.format ? props.format(percent.value) : `${Math.round(percent.value)}%`,
);
</script>

<template>
  <div
    class="u-progress"
    :class="[
      `u-progress--${resolvedSize}`,
      {
        'is-indeterminate': indeterminate,
        'is-striped': striped,
        'is-striped-flow': stripedFlow,
      },
    ]"
  >
    <div
      class="u-progress__track"
      role="progressbar"
      :aria-valuenow="indeterminate ? undefined : clampedValue"
      :aria-valuemin="0"
      :aria-valuemax="safeMax"
      :aria-valuetext="indeterminate ? undefined : labelText"
      :aria-busy="indeterminate ? 'true' : undefined"
      v-bind="label ? { 'aria-label': label } : {}"
    >
      <div
        class="u-progress__bar"
        :class="[
          `u-progress__bar--${variant}`,
          {
            'is-striped': striped,
            'is-striped-flow': stripedFlow,
          },
        ]"
        :style="indeterminate ? undefined : { width: `${percent}%` }"
      />
    </div>
    <span v-if="showLabel" class="u-progress__label">{{ labelText }}</span>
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
  height: var(--uilo-size-4);
}

.u-progress--md .u-progress__track {
  height: var(--uilo-size-6);
}

.u-progress--lg .u-progress__track {
  height: var(--uilo-size-8);
}

.u-progress__bar {
  position: relative;
  height: 100%;
  overflow: hidden;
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

.u-progress__bar.is-striped::after {
  --uilo-progress-stripe: repeating-linear-gradient(
    45deg,
    rgb(255 255 255 / 25%) 0 25%,
    transparent 25% 50%
  );

  position: absolute;
  inset: 0;
  background: var(--uilo-progress-stripe);
  background-size: var(--uilo-size-16) var(--uilo-size-16);
  content: '';
}

.u-progress__bar.is-striped-flow::after {
  animation: u-progress-stripes 1s linear infinite;
}

.u-progress.is-indeterminate .u-progress__bar {
  width: 35%;
  animation: u-progress-indeterminate 1.2s ease-in-out infinite;
}

.u-progress__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  font-variant-numeric: tabular-nums;
}

@keyframes u-progress-stripes {
  to {
    background-position: var(--uilo-size-16) 0;
  }
}

@keyframes u-progress-indeterminate {
  from {
    transform: translateX(-120%);
  }

  to {
    transform: translateX(320%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-progress__bar,
  .u-progress__bar.is-striped-flow,
  .u-progress.is-indeterminate .u-progress__bar {
    animation: none;
    transition: none;
  }
}
</style>
