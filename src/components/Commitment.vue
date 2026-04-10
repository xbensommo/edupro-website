<template>
  <section class="relative py-24 overflow-hidden">
    <div class="container-edu">
      <div class="relative bg-[var(--color-secondary)] rounded-[40px] p-10 md:p-20 shadow-premium group overflow-hidden">
        
        <div class="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary)] opacity-[0.03] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:opacity-[0.07] transition-opacity duration-1000"></div>
        <div class="absolute bottom-0 left-0 w-64 h-64 border border-[var(--color-primary)] opacity-5 rounded-full -translate-x-1/2 translate-y-1/2 animate-spin-slow"></div>

        <div class="relative z-10 max-w-4xl mx-auto text-center">
          
          <div class="flex items-center justify-center gap-4 mb-10 js-reveal">
            <div class="w-8 h-[1px] bg-[var(--color-primary)]"></div>
            <span class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary-light)] font-bold">
              Our Core Commitment
            </span>
            <div class="w-8 h-[1px] bg-[var(--color-primary)]"></div>
          </div>

          <h2 class="font-serif text-4xl md:text-6xl text-white mb-10 leading-[1.1] js-reveal">
            Bridging Excellence with <br/>
            <span class="italic text-[var(--color-primary-light)]">Community Empowerment</span>
          </h2>

          <div class="relative px-4 md:px-12 js-reveal">
            <span class="absolute -top-6 -left-2 text-7xl font-serif text-[var(--color-primary)] opacity-20">“</span>
            
            <p class="font-sans text-lg md:text-2xl text-white/80 font-light leading-relaxed tracking-wide">
              At <span class="text-white font-medium">EduPro</span>, we bridge academic excellence with community empowerment. 
              Through innovative solutions and personalized support, we equip learners at all levels with 
              the critical skills for success, while fostering 
              <span class="text-[var(--color-primary-light)] italic">digital citizenship</span> and 
              <span class="text-[var(--color-primary-light)] italic">career readiness</span> in Namibia.
            </p>

            <span class="absolute -bottom-12 -right-2 text-7xl font-serif text-[var(--color-primary)] opacity-20 rotate-180">“</span>
          </div>

          <div class="mt-16 flex flex-col items-center js-reveal">
            <div class="w-px h-12 bg-gradient-to-b from-[var(--color-primary)] to-transparent mb-6"></div>
            <p class="font-display text-[10px] uppercase tracking-[0.4em] text-white/40">
              The EduPro Learning & Innovation Center
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.utils.toArray('.js-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
          ease: 'power4.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  })
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<style scoped>
.animate-spin-slow {
  animation: spin 30s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.shadow-premium {
  box-shadow: 0 50px 100px -20px rgba(13, 27, 42, 0.3);
}
</style>