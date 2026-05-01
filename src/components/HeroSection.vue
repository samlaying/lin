<template>
  <section class="relative overflow-hidden bg-background">
    <!-- 简洁的背景装饰 -->
    <div class="absolute inset-0 opacity-30">
      <div class="absolute top-20 right-20 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>
      <div class="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-muted/50 blur-2xl"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left Side: Avatar and Info -->
        <div class="space-y-6">
          <div class="flex flex-col sm:flex-row items-center sm:space-x-6 space-y-4 sm:space-y-0">
            <div class="relative flex-shrink-0">
              <div class="w-24 h-24 rounded-full overflow-hidden ring-4 ring-surface shadow-lg bg-muted">
                <img
                  :src="hero.avatar"
                  :alt="hero.name"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="absolute -bottom-1 -right-1 w-8 h-8 bg-success rounded-full flex items-center justify-center shadow-lg">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div class="text-center sm:text-left">
              <h1 class="text-4xl sm:text-5xl font-bold text-foreground text-heading">{{ hero.name }}</h1>
              <p class="text-lg text-secondary mt-2 text-body">{{ hero.title }}</p>
            </div>
          </div>

          <div class="space-y-3">
            <div class="inline-block px-4 py-2 bg-accent/10 rounded-full">
              <p class="text-sm font-medium text-accent">{{ hero.slogan }}</p>
            </div>
          </div>
        </div>

        <!-- Right Side: Metrics -->
        <div class="grid grid-cols-1 gap-4">
          <div
            v-for="(metric, index) in metrics"
            :key="index"
          >
            <MetricCard :metric="metric" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineProps } from 'vue'
import MetricCard from './MetricCard.vue'

defineProps({
  hero: {
    type: Object,
    required: true
  },
  metrics: {
    type: Array,
    required: true
  }
})
</script>