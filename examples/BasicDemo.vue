<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">基础进度</h3>
      <UProgress :value="60" label="上传进度" show-label />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">不确定进度</h3>
      <UProgress indeterminate label="正在计算" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">流动条纹</h3>
      <UProgress :value="70" variant="warning" striped striped-flow label="同步进度" />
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
