<template>
  <!-- 跳过导航链接，提升可访问性 -->
  <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-on-accent rounded">
    跳过导航
  </a>

  <nav class="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border" aria-label="主导航">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo/Brand -->
        <div class="flex-shrink-0">
          <a href="#home" class="flex items-center space-x-2 group touch-target">
            <div class="w-10 h-10 rounded-lg bg-accent text-white flex items-center justify-center font-bold text-base shadow-sm transition-transform duration-200 group-hover:scale-105">
              L
            </div>
            <span class="text-foreground font-semibold text-heading group-hover:text-accent transition-colors duration-200">林承列</span>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-1">
          <a
            v-for="item in navItems"
            :key="item.name"
            :href="item.href"
            class="px-4 py-2 text-secondary hover:text-accent hover:bg-accent/5 rounded-lg transition-all duration-200 text-sm font-medium relative group touch-target"
          >
            {{ item.name }}
            <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-200 group-hover:w-full"></span>
          </a>
        </div>

        <!-- CTA Button -->
        <div class="hidden md:block">
          <a
            href="mailto:linchenglie@email.com"
            class="inline-flex items-center space-x-2 px-5 py-2.5 bg-accent text-on-accent rounded-lg text-sm font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 touch-target"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <span>联系我</span>
          </a>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button
            @click="toggleMobileMenu"
            class="inline-flex items-center justify-center p-2 rounded-md text-secondary hover:text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent touch-target"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-show="mobileMenuOpen" class="md:hidden bg-surface border-t border-border">
      <div class="px-4 pt-2 pb-4 space-y-1">
        <a
          v-for="item in navItems"
          :key="item.name"
          :href="item.href"
          @click="closeMobileMenu"
          class="block px-4 py-2 text-secondary hover:text-accent hover:bg-accent/5 rounded-lg transition-all duration-200 text-sm font-medium touch-target"
        >
          {{ item.name }}
        </a>
        <a
          href="mailto:linchenglie@email.com"
          class="block px-4 py-2 text-accent hover:bg-accent/5 rounded-lg transition-all duration-200 text-sm font-medium touch-target"
        >
          联系我
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const navItems = [
  { name: '首页', href: '#home' },
  { name: '经历', href: '#experience' },
  { name: '项目', href: '#projects' },
  { name: '能力', href: '#competencies' },
  { name: '关于我', href: '#about' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>