<template>
  <section class="relative py-32 bg-[var(--color-bg-canvas)] overflow-hidden" id="services">
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-[0.03] overflow-hidden">
      <span class="absolute top-10 left-10 font-serif text-[30vw] leading-none">Vacancies</span>
    </div>

    <div class="container-edu relative z-10">
      <div class="max-w-4xl mb-24" data-aos="fade-up">
        <span class="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-[var(--color-primary)] font-bold mb-6">
          <span class="w-8 h-[1px] bg-[var(--color-primary)]"></span>
          Join EduPro Learning & Innovation Center
        </span>

        <h2 class="font-serif text-5xl md:text-7xl text-[var(--color-secondary)] mb-8 leading-[1.1]">
          Current <span class="italic text-[var(--color-primary)]">Vacancies</span>
        </h2>

        <p class="text-lg md:text-xl text-[var(--color-text-muted)] font-light leading-relaxed max-w-2xl">
          Explore opportunities to become part of our growing team.
        </p>
      </div>

      <!-- Show vacancies -->
      <div
        v-if="hasVacancies"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12"
      >
        <router-link
          v-for="(service, index) in serviceList"
          :key="index"
          :to="service.link"
          class="group relative flex flex-col bg-white p-12 rounded-[3rem] border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] overflow-hidden block"
          :class="{ 'lg:mt-16': index === 1 || index === 4, 'lg:-mt-8': index === 2 || index === 5 }"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <span class="absolute -right-4 -top-4 font-serif text-9xl text-[var(--color-primary)]/5 group-hover:text-[var(--color-primary)]/10 transition-colors duration-700 pointer-events-none">
            0{{ index + 1 }}
          </span>

          <div class="relative z-10 flex flex-col h-full">
            <h3 class="font-serif text-3xl text-[var(--color-secondary)] mb-6 group-hover:text-[var(--color-primary)] transition-colors duration-500">
              {{ service.title }}
            </h3>

            <p class="text-[var(--color-text-muted)] font-light leading-relaxed mb-12 text-sm">
              {{ service.desc }}
            </p>

            <div
              v-if="service.link && service.link !== '#'"
              class="mt-auto flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--color-secondary)]"
            >
              <span class="w-0 group-hover:w-8 h-[1px] bg-[var(--color-primary)] transition-all duration-500"></span>
              View Vacancy
              <i class="fas fa-chevron-right text-[8px] group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>
        </router-link>
      </div>

      <!-- Show no vacancies -->
      <div
        v-else
        class="rounded-[3rem] border border-[var(--color-border-subtle)] bg-white p-12 md:p-16 text-center"
        data-aos="fade-up"
      >
        <h3 class="font-serif text-3xl text-[var(--color-secondary)] mb-4">
          No vacancies available
        </h3>
        <p class="text-[var(--color-text-muted)] font-light leading-relaxed max-w-xl mx-auto">
          There are currently no open vacancies. Please check back later for future opportunities.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { vacancies } from '@/data/vacancies'

const serviceList = computed(() => Array.isArray(vacancies) ? vacancies : [])
const hasVacancies = computed(() => serviceList.value.length > 0)

onMounted(() => {
  AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  })
})
</script>

<style scoped>
.container-edu {
  perspective: 1000px;
}
</style>