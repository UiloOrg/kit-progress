# UProgress 进度条

[English](https://github.com/UiloOrg/kit-progress/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

展示任务完成进度。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-progress](https://github.com/UiloOrg/kit-progress)
- 文档：[uilo.dev/zh-CN/components/progress](https://uilo.dev/zh-CN/components/progress)

## 安装

```bash
pnpm add @uilo/kit-progress
```

## 使用

```ts
import { UProgress } from '@uilo/kit-progress';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <UProgress :value="60" label="上传进度" />
</template>
```

### 显示数值

```vue
<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <UProgress :value="30" :max="50" size="sm" variant="warning" show-label />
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

### 类型定义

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
