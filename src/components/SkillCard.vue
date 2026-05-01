<template>
  <div
    class="bento-card h-full"
  >
    <div class="flex items-center space-x-2 mb-4">
      <div class="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
        <svg class="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-foreground text-heading">技能栈</h3>
    </div>

    <div class="space-y-4">
      <!-- AI Skills -->
      <div>
        <p class="text-xs font-medium text-secondary mb-3">AI & 大模型</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(skill, index) in skills.ai"
            :key="`ai-${index}`"
            class="px-3 py-1.5 bg-accent text-on-accent text-sm rounded-full font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105"
          >
            {{ skill }}
          </span>
        </div>
      </div>

      <!-- Development -->
      <div>
        <p class="text-xs font-medium text-secondary mb-3">开发 & 工具</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(skill, index) in skills.development"
            :key="`dev-${index}`"
            class="px-3 py-1.5 bg-muted text-foreground text-sm rounded-full font-medium border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:scale-105"
          >
            {{ skill }}
          </span>
        </div>
      </div>

      <!-- Design -->
      <div>
        <p class="text-xs font-medium text-secondary mb-3">设计 & 产品</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(skill, index) in skills.design"
            :key="`design-${index}`"
            class="px-3 py-1.5 bg-muted text-foreground text-sm rounded-full font-medium border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:scale-105"
          >
            {{ skill }}
          </span>
        </div>
      </div>

      <!-- Data -->
      <div>
        <p class="text-xs font-medium text-secondary mb-3">数据 & 分析</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(skill, index) in skills.data"
            :key="`data-${index}`"
            class="px-3 py-1.5 bg-muted text-foreground text-sm rounded-full font-medium border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:scale-105"
          >
            {{ skill }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  skills: {
    type: Object,
    required: true
  }
})
</script>