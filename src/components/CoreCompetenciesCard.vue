<template>
  <div
    class="bento-card"
    @mouseenter="startHover"
    @mouseleave="endHover"
  >
    <div class="flex items-center space-x-2 mb-6">
      <div class="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
        <svg class="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-foreground text-heading">核心能力</h3>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <div
        v-for="(competency, index) in competencies"
        :key="index"
        class="group relative overflow-hidden rounded-xl p-4 bg-muted/50 hover:bg-accent/5 transition-all duration-200 hover:scale-105"
      >
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0">
            <span class="text-2xl">{{ competency.icon }}</span>
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-semibold text-foreground mb-1 text-heading">{{ competency.title }}</h4>
            <p class="text-xs text-secondary leading-relaxed text-body">{{ competency.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  competencies: {
    type: Array,
    required: true
  }
})
</script>