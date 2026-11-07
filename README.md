# UProgress 进度条

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

展示任务完成进度。

- 分类：反馈
- 起始版本：0.1.0
- 文档：[progress](../../../docs/components/progress.md)

## 安装

```bash
pnpm add @uilo/kit-progress
```

按需引入样式：

```ts
import '@uilo/kit-progress/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <UProgress :value="60" show-label label="上传进度" />
</template>
```

## API

### 属性

| 属性         | 类型              | 默认值      | 说明             |
| ------------ | ----------------- | ----------- | ---------------- |
| `value?`     | `number`          | `0`         | 当前进度。       |
| `max?`       | `number`          | `100`       | 最大值。         |
| `size?`      | `ProgressSize`    | `'md'`      | 尺寸。           |
| `variant?`   | `ProgressVariant` | `'primary'` | 语义颜色。       |
| `showLabel?` | `boolean`         | `false`     | 是否显示百分比。 |
| `label?`     | `string`          | `—`         | 可访问名称。     |

## 示例

- `BasicDemo.vue`：基础用法
