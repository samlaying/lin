<template>
  <div
    class="bento-card group overflow-hidden relative"
  >
    <div class="flex items-center justify-between mb-6">
      <div
        class="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-2xl transition-transform duration-200 group-hover:scale-110"
      >
        {{ metric.icon }}
      </div>
      <div class="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
        <svg class="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      </div>
    </div>

    <div class="text-center">
      <p class="text-4xl font-bold text-accent mb-2 transition-transform duration-200 group-hover:scale-105 inline-block text-heading">{{ metric.value }}</p>
      <p class="text-sm text-secondary text-body">{{ metric.label }}</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  metric: {
    type: Object,
    required: true
  }
})
</script>