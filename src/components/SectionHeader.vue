<template>
  <div class="relative mb-12">
    <!-- 英文标签 -->
    <div class="flex items-center mb-4">
      <span class="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-sm bg-accent text-on-accent">
        {{ englishLabel }}
      </span>
    </div>

    <!-- 中文标题 -->
    <h2 class="text-4xl font-bold text-foreground mb-3 relative text-heading">
      {{ chineseTitle }}
      <div class="absolute -bottom-2 left-0 w-16 h-1 bg-accent rounded-full"></div>
    </h2>

    <!-- 引导语 -->
    <p class="text-secondary text-base mt-4 max-w-2xl text-body leading-relaxed">
      {{ description }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  englishLabel: {
    type: String,
    required: true
  },
  chineseTitle: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  colorTheme: {
    type: String,
    default: 'blue'
  }
})
</script>