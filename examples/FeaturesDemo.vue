<script setup lang="ts">
import { UProgress } from '@uilo/kit-progress';
</script>

<template>
  <UProgress :value="30" :max="50" size="sm" variant="warning" show-label />
</template>
