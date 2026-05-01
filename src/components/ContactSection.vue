<template>
  <div class="bento-card">
    <div class="text-center space-y-6">
      <!-- CTA Section -->
      <div class="space-y-2">
        <h3 class="text-2xl font-bold text-foreground text-heading">期待与你交流</h3>
        <p class="text-secondary">一起创造更大的价值</p>
      </div>

      <!-- Contact Buttons -->
      <div class="flex flex-wrap justify-center gap-4">
        <a
          :href="`mailto:${contact.email}`"
          class="inline-flex items-center space-x-2 px-8 py-4 bg-accent text-on-accent rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 touch-target"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
          <span>发送邮件</span>
        </a>

        <a
          v-if="contact.wechat"
          href="javascript:void(0)"
          class="inline-flex items-center space-x-2 px-8 py-4 bg-success text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 touch-target"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-7.536 5.879a1 1 0 001.415 0 3 3 0 014.242 0 1 1 0 001.415-1.415 5 5 0 00-7.072 0 1 1 0 000 1.415z" clip-rule="evenodd" />
          </svg>
          <span>微信联系</span>
        </a>

        <div class="inline-flex items-center space-x-2 px-8 py-4 bg-surface border-2 border-border text-secondary rounded-xl font-medium hover:border-accent hover:text-accent transition-all duration-200 touch-target">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
          </svg>
          <span>{{ contact.location }}</span>
        </div>
      </div>

      <!-- Divider -->
      <div class="w-16 h-1 bg-accent mx-auto rounded-full"></div>

      <!-- Copyright -->
      <div class="space-y-2">
        <p class="text-xs text-secondary">
          © 2024 {{ contact.name || '林承列' }}. 使用 Vue3 + Tailwind CSS 构建
        </p>
        <p class="text-xs text-secondary">
          用 AI 创造价值，让产品驱动增长
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  contact: {
    type: Object,
    required: true
  }
})
</script>