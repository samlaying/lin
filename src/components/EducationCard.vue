<template>
  <div
    class="bento-card"
  >
    <div class="flex items-start justify-between">
      <div class="flex items-center space-x-4">
        <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent font-bold text-lg">
          {{ education.school.charAt(0) }}
        </div>
        <div class="flex-1">
          <h3 class="text-lg font-bold text-foreground text-heading">{{ education.school }}</h3>
          <p class="text-sm text-secondary">{{ education.major }} · {{ education.degree }}</p>
        </div>
      </div>

      <div class="text-right">
        <div class="inline-flex items-center space-x-1 px-3 py-1 bg-success/10 text-success text-sm rounded-full font-medium">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>{{ education.ranking }}</span>
        </div>
      </div>
    </div>

    <div class="mt-4 pt-4 border-t border-border">
      <p class="text-xs font-medium text-secondary mb-2">核心课程</p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="(course, index) in education.courses"
          :key="index"
          class="px-3 py-1.5 bg-accent/10 text-accent text-xs rounded-lg font-medium border border-accent/20"
        >
          {{ course }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  education: {
    type: Object,
    required: true
  }
})
</script>