<template>
  <div
    class="bento-card flex flex-col relative overflow-hidden"
  >
    <!-- Featured Badge -->
    <div
      v-if="project.featured"
      class="absolute top-4 right-4 px-3 py-1 bg-warning text-white text-xs rounded-full font-bold shadow-sm z-10"
    >
      ⭐ 精选项目
    </div>

    <!-- Header -->
    <div class="mb-4">
      <div class="flex items-center space-x-2 mb-3">
        <div
          class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"
        >
          <svg class="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="text-lg font-bold text-foreground text-heading">{{ project.title }}</h3>
      </div>

      <p class="text-sm text-secondary leading-relaxed text-body">{{ project.description }}</p>
    </div>

    <!-- Details -->
    <div class="flex-1 space-y-2 mb-4">
      <div
        v-for="(detail, index) in project.details"
        :key="index"
        class="flex items-start space-x-2"
      >
        <div class="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-success mt-2"></div>
        <p class="text-sm text-secondary leading-relaxed text-body">{{ detail }}</p>
      </div>
    </div>

    <!-- Tech Stack -->
    <div>
      <p class="text-xs font-medium text-secondary mb-2">技术栈</p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="(tech, index) in project.tech"
          :key="index"
          class="px-3 py-1.5 bg-accent/10 text-accent text-xs rounded-lg font-medium border border-accent/20"
        >
          {{ tech }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  project: {
    type: Object,
    required: true
  }
})
</script>