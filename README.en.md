# UProgress Progress

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Shows task completion progress.

- Category：Feedback
- Since：0.1.0
- Docs：[progress](../../../docs/en/components/progress.md)

## Install

```bash
pnpm add @uilo/kit-progress
```

Import styles：

```ts
import '@uilo/kit-progress/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <UProgress :value="60" show-label label="Upload progress" />
</template>
```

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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
