<template>
  <div
    class="bento-card flex flex-col"
    :style="{ animationDelay: `${index * 0.2}s` }"
  >
    <!-- Header -->
    <div class="flex items-start justify-between mb-4">
      <div class="flex-1">
        <div class="flex items-center space-x-2 mb-2">
          <div
            class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-white font-bold"
          >
            {{ experience.company.charAt(0) }}
          </div>
          <div>
            <h3 class="text-lg font-bold text-foreground text-heading">{{ experience.company }}</h3>
            <p v-if="experience.department" class="text-sm text-secondary">{{ experience.department }}</p>
          </div>
        </div>
      </div>
      <div class="text-right">
        <span class="inline-block px-3 py-1 bg-success/10 text-success text-xs rounded-full font-medium">
          {{ experience.duration }}
        </span>
      </div>
    </div>

    <!-- Position -->
    <div class="mb-4">
      <h4 class="text-base font-semibold text-foreground mb-1 text-heading">{{ experience.position }}</h4>
    </div>

    <!-- Highlights -->
    <div class="flex-1 space-y-3 mb-4">
      <div
        v-for="(highlight, idx) in experience.highlights"
        :key="idx"
        class="flex items-start space-x-2"
      >
        <div
          class="flex-shrink-0 w-5 h-5 rounded-full bg-success/10 flex items-center justify-center mt-0.5"
        >
          <svg class="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="text-sm text-secondary leading-relaxed text-body">{{ highlight }}</p>
      </div>
    </div>

    <!-- Tags -->
    <div class="flex flex-wrap gap-2">
      <span
        v-for="(tag, idx) in experience.tags"
        :key="idx"
        class="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  experience: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    default: 0
  }
})
</script>