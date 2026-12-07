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
