<template>
  <div v-if="content" :key="route.params.slug" class="min-h-screen bg-[var(--color-bg-canvas)] selection:bg-[var(--color-primary)]/10">
    
    <nav class="fixed top-8 left-0 w-full z-50 px-6 pointer-events-none">
      <div class="container-edu max-w-7xl">
        <router-link
          to="/services"
          class="pointer-events-auto inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-all bg-white/80 backdrop-blur-md py-3 px-6 rounded-full border border-[var(--color-border-subtle)] shadow-sm"
        >
          <i class="fas fa-chevron-left text-[8px]"></i> Back to Collection
        </router-link>
      </div>
    </nav>

    <header class="relative min-h-[80vh] flex flex-col justify-center pt-32 pb-20 px-6 overflow-hidden">
      <div class="container-edu grid lg:grid-cols-2 gap-16 items-center">
        
        <div class="relative z-10" data-aos="fade-right">
          <span class="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[var(--color-primary)] font-bold mb-8">
            <span class="w-8 h-px bg-[var(--color-primary)]"></span>
            Academic Excellence
          </span>
          <h1 class="font-serif text-6xl md:text-8xl text-[var(--color-secondary)] mb-10 leading-[1.1]">
            {{ content.title.split(' ').slice(0, -1).join(' ') }}
            <span class="italic text-[var(--color-primary)]">{{ content.title.split(' ').pop() }}</span>
          </h1>
          <p class="text-xl md:text-2xl text-[var(--color-text-muted)] font-light max-w-xl leading-relaxed italic border-l-2 border-[var(--color-primary)]/20 pl-8">
            "{{ content.intro }}"
          </p>
        </div>

        <div class="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl" data-aos="fade-left">
          <img :src="content.image" class="w-full h-full object-cover scale-105" alt="Service Detail" />
          <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-secondary)]/40 to-transparent"></div>
        </div>
      </div>
    </header>

    <div class="container-edu max-w-6xl px-6 py-32">
      <div class="grid lg:grid-cols-12 gap-20">
        
        <div class="lg:col-span-7 space-y-24">
          
          <section data-aos="fade-up">
            <h2 class="font-serif text-4xl text-[var(--color-secondary)] mb-12 flex items-baseline gap-4">
              Scope of <span class="italic text-[var(--color-primary)]">Expertise</span>
            </h2>

            <div class="grid sm:grid-cols-2 gap-6">
              <div
                v-for="(item, index) in content.supportAreas"
                :key="item"
                class="p-8 rounded-3xl bg-white border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.03)] transition-all duration-500 group"
              >
                <span class="block text-[10px] font-bold text-[var(--color-primary)]/40 mb-4 tracking-tighter">0{{ index + 1 }}</span>
                <span class="text-[var(--color-secondary)] text-sm font-medium tracking-tight uppercase tracking-[0.1em]">{{ item }}</span>
              </div>
            </div>
          </section>

          <section data-aos="fade-up" class="relative p-12 md:p-16 rounded-[4rem] overflow-hidden bg-white border border-[var(--color-border-subtle)]">
            <div class="absolute top-0 right-0 w-32 h-32 bg-[var(--color-bg-canvas)] rounded-bl-[4rem]"></div>
            <h2 class="font-serif text-3xl text-[var(--color-secondary)] mb-8">The Experience</h2>
            <p class="text-xl text-[var(--color-text-muted)] font-light leading-relaxed italic mb-12">
              {{ content.expectations }}
            </p>

            <div class="flex flex-col sm:flex-row items-center gap-8 py-8 border-t border-[var(--color-bg-canvas)]">
              <div class="w-16 h-16 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] shrink-0">
                <i class="fas fa-shield-halved text-xl"></i>
              </div>
              <div>
                <p class="text-[10px] uppercase tracking-[0.3em] font-bold text-[var(--color-primary)] mb-1">Quality Assurance</p>
                <p class="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  Every interaction is guided by current academic standards and a deep commitment to student growth.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div class="lg:col-span-5 relative">
          <div class="sticky top-32 space-y-8" data-aos="fade-up">
            
            <div class="bg-[var(--color-secondary)] text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
              <div class="relative z-10">
                <h3 class="font-serif text-4xl mb-6">Begin your <br/> journey.</h3>
                <p class="text-white/60 text-sm mb-12 leading-relaxed font-light">
                  Submit your request today. Our support is tailored for school, university, and postgraduate clients seeking structured excellence.
                </p>

                <button
                  @click="goToBookSessionPage"
                  class="w-full py-6 bg-[var(--color-primary)] text-white rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center group/btn hover:bg-white hover:text-[var(--color-secondary)] transition-all duration-500 shadow-xl"
                >
                  Request Consultation
                  <i class="fas fa-arrow-right ml-3 group-hover/btn:translate-x-2 transition-transform"></i>
                </button>
              </div>
              
              <i class="fas fa-graduation-cap absolute -right-12 -bottom-12 text-white/5 text-[240px] rotate-12 group-hover:rotate-0 transition-transform duration-1000"></i>
            </div>

            </div>
        </div>

      </div>
    </div>
  </div>

  <div v-else class="h-screen flex flex-col items-center justify-center bg-[var(--color-bg-canvas)]">
    <span class="font-serif text-8xl text-[var(--color-primary)]/10 mb-4 italic">404</span>
    <h2 class="font-serif text-3xl text-[var(--color-secondary)] mb-8 tracking-tight">Service not found.</h2>
    <router-link to="/services" class="px-10 py-4 bg-[var(--color-secondary)] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[var(--color-primary)] transition-colors">
      Return to Collection
    </router-link>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { services } from '@/data/serviceData'
import AOS from 'aos'
import 'aos/dist/aos.css'

const route = useRoute()
const router = useRouter()

const content = computed(() => services[route.params.slug])

useHead({
  title: computed(() => content.value ? `${content.value.title} | EduProLIC` : 'Service | EduProLIC'),
  meta: [
    {
      name: 'description',
      content: computed(() => content.value ? content.value.intro : 'Academic support and research guidance from EduProLIC.')
    }
  ]
})

const goToBookSessionPage = () => {
  router.push('/booking')
}

watch(() => route.params.slug, () => {
  window.scrollTo(0, 0)
  AOS.refresh()
})

onMounted(() => {
  AOS.init({
    duration: 1200,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  })
})
</script>