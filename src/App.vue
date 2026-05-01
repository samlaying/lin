<template>
  <div class="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
    <!-- Navigation Bar -->
    <NavigationBar />

    <!-- Header Hero Section -->
    <section id="home" class="pt-16">
      <HeroSection :hero="profileData.hero" :metrics="profileData.metrics" />
    </section>

    <!-- Main Content -->
    <main id="main-content" class="spacing-container" aria-label="主要内容">
      <!-- Experience Section -->
      <section id="experience" class="spacing-section">
        <div class="max-w-4xl mx-auto">
          <SectionHeader
            english-label="EXPERIENCE"
            chinese-title="实习经历"
            description="用结果说话，用增长证明价值"
            color-theme="blue"
          />
        </div>
        <BentoGrid>
          <div
            v-for="(experience, index) in profileData.experiences"
            :key="`exp-${index}`"
            :class="index === 0 ? 'col-span-12 md:col-span-6 lg:col-span-8' : 'col-span-12 md:col-span-6 lg:col-span-4'"
          >
            <ExperienceCard :experience="experience" :index="index" />
          </div>
        </BentoGrid>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="spacing-section">
        <div class="max-w-4xl mx-auto">
          <SectionHeader
            english-label="PROJECTS"
            chinese-title="项目展示"
            description="将想法转化为现实，用技术创造价值"
            color-theme="purple"
          />
        </div>
        <BentoGrid>
          <div class="col-span-12">
            <ProjectCard :project="profileData.projects[0]" />
          </div>
        </BentoGrid>
      </section>

      <!-- Core Competencies Section -->
      <section id="competencies" class="spacing-section">
        <div class="max-w-4xl mx-auto">
          <SectionHeader
            english-label="CORE COMPETENCIES"
            chinese-title="核心能力"
            description="专业技能与工具的深度融合"
            color-theme="green"
          />
        </div>
        <BentoGrid>
          <div class="col-span-12">
            <CoreCompetenciesCard :competencies="profileData.coreCompetencies" />
          </div>
        </BentoGrid>
      </section>

      <!-- Skills & Education Section -->
      <section id="about" class="spacing-section">
        <div class="max-w-4xl mx-auto">
          <SectionHeader
            english-label="SKILLS & EDUCATION"
            chinese-title="技能与教育"
            description="持续学习，不断精进"
            color-theme="orange"
          />
        </div>
        <BentoGrid>
          <!-- Skills Card -->
          <div class="col-span-12 md:col-span-6">
            <SkillCard :skills="profileData.skills" />
          </div>

          <!-- Tools Grid -->
          <div class="col-span-12 md:col-span-6">
            <ToolGrid :tools="profileData.skills.tools" />
          </div>

          <!-- Education Card -->
          <div class="col-span-12">
            <EducationCard :education="profileData.education" />
          </div>
        </BentoGrid>
      </section>
    </main>

    <!-- Footer -->
    <footer class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ContactSection :contact="profileData.contact" />
    </footer>
  </div>
</template>

<script setup>
import { profileData } from './data/profileData.js'
import NavigationBar from './components/NavigationBar.vue'
import SectionHeader from './components/SectionHeader.vue'
import HeroSection from './components/HeroSection.vue'
import MetricCard from './components/MetricCard.vue'
import BentoGrid from './components/BentoGrid.vue'
import CoreCompetenciesCard from './components/CoreCompetenciesCard.vue'
import ExperienceCard from './components/ExperienceCard.vue'
import ProjectCard from './components/ProjectCard.vue'
import SkillCard from './components/SkillCard.vue'
import ToolGrid from './components/ToolGrid.vue'
import EducationCard from './components/EducationCard.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<style scoped>
/* 自定义滚动动画 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}
</style>