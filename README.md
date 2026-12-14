<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UProgress Progress

English | [简体中文](https://github.com/UiloOrg/kit-progress/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Shows task completion progress with determinate/indeterminate, stripes and formatted text.

- Category: Feedback
- Since: 0.1.0
- Repository: [UiloOrg/kit-progress](https://github.com/UiloOrg/kit-progress)
- Documentation: [uiloorg.github.io/kit/components/progress](https://uiloorg.github.io/kit/components/progress)

## Install

```bash
pnpm add @uilo/kit-progress
```

## Usage

```ts
import { UProgress } from '@uilo/kit-progress';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic progress</h3>
      <UProgress :value="60" label="Upload progress" show-label />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Indeterminate</h3>
      <UProgress indeterminate label="Calculating" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Animated stripes</h3>
      <UProgress :value="70" variant="warning" striped striped-flow label="Sync progress" />
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: grid;
  gap: calc(var(--uilo-space-4) + var(--uilo-space-1));
  max-width: calc(520 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Show value

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';

const format = (percent: number): string => (percent === 100 ? 'Done' : `${Math.round(percent)}%`);
</script>

<template>
  <UProgress :value="30" :max="50" size="sm" variant="warning" show-label :format="format" />
</template>
```

## API

### Props

| Prop             | Type                          | Default     | Description                            |
| ---------------- | ----------------------------- | ----------- | -------------------------------------- |
| `value?`         | `number`                      | `0`         | Current value.                         |
| `max?`           | `number`                      | `100`       | Maximum value.                         |
| `size?`          | `ProgressSize`                | `'md'`      | Size.                                  |
| `variant?`       | `ProgressVariant`             | `'primary'` | Semantic color.                        |
| `showLabel?`     | `boolean`                     | `false`     | Whether to show percentage.            |
| `format?`        | `(percent: number) => string` | `—`         | Percentage text formatter.             |
| `indeterminate?` | `boolean`                     | `false`     | Whether the progress is indeterminate. |
| `striped?`       | `boolean`                     | `false`     | Whether to show stripes.               |
| `stripedFlow?`   | `boolean`                     | `false`     | Whether stripes animate.               |
| `label?`         | `string`                      | `''`        | Accessible name.                       |

### Type definitions

#### `ProgressSize`

Progress size.

```ts
'sm' | 'md' | 'lg';
```

#### `ProgressVariant`

Progress semantic.

```ts
'primary' | 'success' | 'warning' | 'danger';
```
