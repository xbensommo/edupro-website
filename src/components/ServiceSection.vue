<template>
  <section class="py-24 bg-[var(--color-bg-canvas)] overflow-hidden">
    <div class="container-edu">
      
      <div class="max-w-4xl mb-20">
        <span 
          class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-4"
          data-aos="fade-up"
        >
          Core Competencies
        </span>
        <h2 
          class="font-serif text-5xl md:text-7xl text-[var(--color-secondary)] mb-8"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Our Quality <span class="italic text-[var(--color-primary)]">Services</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div 
          class="edu-card-interactive group bg-white p-10 rounded-[2rem] border border-[var(--color-border-subtle)]"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div class="mb-10 text-[var(--color-primary)] opacity-80 group-hover:scale-110 transition-transform duration-500">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
          <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-6">Academic Support</h3>
          <ul class="space-y-4">
            <li v-for="item in ['Proofreading', 'Editing', 'Referencing', 'Research Guidance']" :key="item" 
                class="text-[10px] uppercase tracking-widest font-bold text-[var(--color-text-muted)] flex items-center gap-3">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] opacity-40"></span>
              {{ item }}
            </li>
          </ul>
        </div>

        <div 
          class="edu-card-interactive group bg-white p-10 rounded-[2rem] border border-[var(--color-border-subtle)]"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div class="mb-10 text-[var(--color-primary)] opacity-80 group-hover:scale-110 transition-transform duration-500">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-6">Workshops</h3>
          <ul class="space-y-4">
            <li v-for="item in ['Academic Writing', 'Research Methods', 'Study Skills']" :key="item" 
                class="text-[10px] uppercase tracking-widest font-bold text-[var(--color-text-muted)] flex items-center gap-3">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] opacity-40"></span>
              {{ item }}
            </li>
          </ul>
        </div>

        <div 
          class="edu-card-interactive group bg-white p-10 rounded-[2rem] border border-[var(--color-border-subtle)]"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div class="mb-10 text-[var(--color-primary)] opacity-80 group-hover:scale-110 transition-transform duration-500">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-6">Tutoring</h3>
          <ul class="space-y-4">
            <li v-for="item in ['Tertiary Tutoring', 'Grade 6–12', 'Exam Prep', 'Holiday Classes']" :key="item" 
                class="text-[10px] uppercase tracking-widest font-bold text-[var(--color-text-muted)] flex items-center gap-3">
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] opacity-40"></span>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>

      <div 
        class="mt-24 relative overflow-hidden bg-[var(--color-secondary)] rounded-[3rem] p-12 md:p-16 text-white shadow-2xl"
        data-aos="zoom-in-up"
      >
        <div class="absolute -right-20 -bottom-20 w-80 h-80 border border-white/5 rounded-full"></div>
        
        <div class="relative z-10 max-w-4xl">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-[1px] bg-[var(--color-primary)]"></div>
            <span class="text-[10px] uppercase tracking-[0.4em] text-[var(--color-primary)] font-bold">Disclosure</span>
          </div>
          <h3 class="font-serif text-3xl md:text-5xl mb-8 italic">Academic Integrity Statement</h3>
          <p class="text-xl md:text-2xl text-white/70 font-light leading-relaxed">
            EduPro provides tutoring, editing, coaching, and academic support services. 
            <span class="text-white font-medium border-b-2 border-[var(--color-primary)] pb-1">We do not complete graded assignments or examinations</span> on behalf of students. Our mission is to guide students, not replace their effort.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

onMounted(() => {
  AOS.init({
    duration: 1000, // Duration of animations
    once: true,     // Whether animation should happen only once
    easing: 'ease-out-quad',
  })
})
</script>

<style scoped>
.edu-card-interactive {
  @apply flex flex-col items-start transition-all duration-500;
}
</style>