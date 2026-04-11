<template>
  <div ref="parallaxContainer" class="relative h-screen overflow-hidden bg-[var(--color-bg-canvas)]">
    
    <div class="absolute inset-0 z-0">
      <img 
        ref="parallaxBg"
        class="w-full h-full object-cover scale-110 filter grayscale contrast-[1.1] opacity-15" 
        src="../../assets/2.jpg" 
        alt="EduPro Learning and Innovation Center"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-canvas)] via-transparent to-[var(--color-bg-canvas)]"></div>
    </div>

    <div class="container-edu relative z-10 h-full flex flex-col items-center justify-center text-center">
      
      <div class="overflow-hidden mb-4">
        <span class="js-reveal-text block text-[10px] uppercase tracking-[0.6em] text-[var(--color-primary)] font-display font-bold">
          Tutoring • Academic Support • Research Guidance
        </span>
      </div>

      <div class="max-w-5xl">
        <h1 class="hero-title hero-statement text-[var(--color-secondary)] mb-8">
          EduPro <span class="italic text-[var(--color-primary)]">Learning</span> and <br class="hidden md:block" />
          Innovation Center
        </h1>

        <div class="overflow-hidden mb-6">
          <!--<p class="hero-description text-[var(--color-text-muted)] text-lg md:text-2xl max-w-3xl  mx-auto leading-relaxed font-light">
             Tutoring, academic support, editing, research guidance, and workshops for school, university, and postgraduate clients.
          </p>  -->
        </div>

        <div class="overflow-hidden mb-12">
          <!-- <p class="text-sm md:text-base max-w-3xl mx-auto leading-relaxed text-[var(--color-text-muted)]/85">
            We provide tutoring, editing, coaching, and academic support services. We do not complete graded assignments or examinations on behalf of students.
          </p> -->
        </div>

        <div class="hero-actions flex flex-col sm:flex-row items-center justify-center gap-8">
          <router-link to="/booking" class="btn-primary group">
            Booking
            <i class="fa-brands fa-whatsapp ml-3 transition-transform group-hover:-translate-y-1"></i>
          </router-link>

          <router-link to="/services" class="flex items-center gap-3 text-xs uppercase tracking-widest font-display text-[var(--color-secondary)] group">
            <span class="w-8 h-[1px] bg-[var(--color-secondary)] group-hover:w-12 transition-all"></span>
            Explore Services
          </router-link>
        </div>
      </div>
    </div>

    <div class="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] border border-[var(--color-primary)] rounded-full opacity-5 pointer-events-none"></div>

    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 flex flex-col items-center gap-2">
      <div class="w-[1px] h-12 bg-gradient-to-b from-[var(--color-secondary)] to-transparent"></div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const parallaxContainer = ref(null);
const parallaxBg = ref(null);

onMounted(() => {
  const tl = gsap.timeline({
    defaults: { ease: "expo.out", duration: 1.8 }
  });

  // Entry Animation Sequence
  tl.from(".js-reveal-text", { y: 20, opacity: 0 }, 0.2)
    .from(".hero-title", { 
      y: 100, 
      skewY: 6, 
      opacity: 0, 
      stagger: 0.1 
    }, 0.4)
    .from(".hero-description", { y: 30, opacity: 0 }, 0.8)
    .from(".hero-actions", { y: 20, opacity: 0 }, 1.0);

  // Smooth Zoom-out for the background image
  gsap.to(parallaxBg.value, {
    scale: 1,
    opacity: 0.2,
    duration: 3,
    ease: "power2.out"
  });

  // Parallax Scroll Effect
  gsap.to(parallaxBg.value, {
    scrollTrigger: {
      trigger: parallaxContainer.value,
      start: "top top",
      end: "bottom top",
      scrub: true
    },
    y: 100,
    ease: "none"
  });
});
</script>

<style scoped>
/* Ensure the Serif font feels premium and tight */
.hero-statement {
  letter-spacing: -0.03em;
  line-height: 1.05;
}

/* Custom easing for the button and links */
.btn-primary {
  transition: all 0.6s cubic-bezier(0.19, 1, 0.22, 1);
}
</style>