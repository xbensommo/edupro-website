<template>
  <header 
    ref="heroRef"
    class="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[var(--color-bg-canvas)]"
  >
    <div class="absolute inset-0 z-0 overflow-hidden">
      <img 
        ref="imageRef"
        src="../assets/2.png" 
        alt="Students collaborating on academic research in a professional setting" 
        class="w-full h-full object-cover scale-110 opacity-20 filter grayscale contrast-125"
        loading="eager"
        fetchpriority="high"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-canvas)]/40 via-transparent to-[var(--color-bg-canvas)]"></div>
    </div>

    <div class="container-edu relative z-10 text-center">
      <div class="max-w-5xl mx-auto">
        
        <div class="overflow-hidden mb-6">
          <span class="hero-accent block text-[10px] uppercase tracking-[0.8em] text-[var(--color-primary)] font-display font-bold">
            Innovation & Academic Excellence
          </span>
        </div>

        <h1 class="hero-title hero-statement mb-8 text-[var(--color-secondary)]">
          Your Future, <br class="hidden md:block" />
          <span class="italic text-[var(--color-primary)] relative">
            Deciphered.
            <svg class="absolute -right-12 -top-4 w-24 h-24 opacity-10 hidden lg:block animate-spin-slow" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="10 5" />
            </svg>
          </span>
        </h1>
        
        <div class="overflow-hidden mb-12">
          <p class="hero-description font-sans text-xl md:text-2xl text-[var(--color-text-muted)] max-w-2xl mx-auto leading-relaxed font-light">
            From first-year foundations to postgraduate defense. Expert consultancy for the next generation of <span class="text-[var(--color-secondary)] font-medium">Namibian innovators</span>.
          </p>
        </div>

        <div class="hero-actions flex flex-col sm:flex-row gap-8 justify-center items-center">
          <router-link 
            to="/new/signup"
            class="btn-primary group"
          >
            Submit for Excellence
            <i class="fa-solid fa-arrow-right-long ml-3 transform transition-transform group-hover:translate-x-2"></i>
          </router-link>

          <router-link 
            to="/programs"
            class="group text-sm font-display uppercase tracking-widest text-[var(--color-secondary)] flex items-center gap-2 hover:text-[var(--color-primary)] transition-colors"
          >
            Explore Programs
            <span class="w-8 h-[1px] bg-[var(--color-secondary)] group-hover:w-12 group-hover:bg-[var(--color-primary)] transition-all"></span>
          </router-link>
        </div>
      </div>
    </div>

    <div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
      <span class="text-[8px] uppercase tracking-[0.4em] rotate-90 mb-8 font-bold">Scroll</span>
      <div class="w-[1px] h-16 bg-gradient-to-b from-[var(--color-secondary)] to-transparent"></div>
    </div>
  </header>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const heroRef = ref(null);
const imageRef = ref(null);

onMounted(() => {
  const tl = gsap.timeline({
    defaults: { ease: "expo.out", duration: 2 }
  });

  // 1. Initial Image Zoom-Out (The "Oroya" Entry)
  tl.to(imageRef.value, {
    scale: 1,
    opacity: 0.15,
    duration: 3,
  }, 0);

  // 2. Text Reveal sequence
  tl.from(".hero-accent", {
    y: 20,
    opacity: 0,
    duration: 1.2
  }, 0.5);

  tl.from(".hero-title", {
    y: 100,
    skewY: 7,
    opacity: 0,
    stagger: 0.2
  }, 0.7);

  tl.from(".hero-description", {
    y: 40,
    opacity: 0,
    duration: 1.5
  }, 1.2);

  tl.from(".hero-actions", {
    y: 20,
    opacity: 0,
    duration: 1.2
  }, 1.5);

  // 3. Scroll-Based Parallax for the Background
  gsap.to(imageRef.value, {
    scrollTrigger: {
      trigger: heroRef.value,
      start: "top top",
      end: "bottom top",
      scrub: true
    },
    y: 150,
    scale: 1.2
  });
});
</script>

<style scoped>
.animate-spin-slow {
  animation: spin 12s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Ensure font clarity for Awwwards inspection */
.hero-statement {
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
</style>