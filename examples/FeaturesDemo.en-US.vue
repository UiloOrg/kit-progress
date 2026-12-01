<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';

const format = (percent: number): string => (percent === 100 ? 'Done' : `${Math.round(percent)}%`);
</script>

<template>
  <UProgress :value="30" :max="50" size="sm" variant="warning" show-label :format="format" />
</template>
