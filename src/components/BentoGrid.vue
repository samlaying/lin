<template>
  <div class="bento-grid">
    <slot></slot>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  columns: {
    type: Number,
    default: 12
  },
  gap: {
    type: String,
    default: '1.5rem'
  }
})
</script>

<style scoped>
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.5rem;
  padding: 1.5rem;
}

@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1rem;
  }
}

@media (min-width: 769px) and (max-width: 1023px) {
  .bento-grid {
    grid-template-columns: repeat(6, 1fr);
  }
}
</style>