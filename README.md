# UProgress Progress

English | [简体中文](https://github.com/UiloOrg/kit-progress/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Shows task completion progress.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-progress](https://github.com/UiloOrg/kit-progress)

## Install

```bash
pnpm add @uilo/kit-progress
```

## Usage

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <UProgress :value="60" label="Upload progress" />
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Show value

## API

### Props

| Prop         | Type              | Default     | Description                 |
| ------------ | ----------------- | ----------- | --------------------------- |
| `value?`     | `number`          | `0`         | Current value.              |
| `max?`       | `number`          | `100`       | Maximum value.              |
| `size?`      | `ProgressSize`    | `'md'`      | Size.                       |
| `variant?`   | `ProgressVariant` | `'primary'` | Semantic color.             |
| `showLabel?` | `boolean`         | `false`     | Whether to show percentage. |
| `label?`     | `string`          | `—`         | Accessible name.            |

### Type definitions

#### `ProgressSize`

进度条尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `ProgressVariant`

进度条语义。

```ts
'primary' | 'success' | 'warning' | 'danger';
```
