<template>
  <section class="py-32 bg-[var(--color-bg-canvas)] overflow-hidden">
    <div class="container-edu">
      
      <div class="max-w-3xl mb-20" data-aos="fade-up">
        <span class="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-[var(--color-primary)] font-bold mb-6">
          <span class="w-8 h-[1px] bg-[var(--color-primary)]"></span>
          Success Stories
        </span>
        <h2 class="font-serif text-5xl md:text-7xl text-[var(--color-secondary)] mb-8">
          Voices of <span class="italic text-[var(--color-primary)]">Impact.</span>
        </h2>
        <p class="text-lg text-[var(--color-text-muted)] font-light leading-relaxed">
          Real conversations, real results. We take pride in the unfiltered feedback from our students and partners.
        </p>
      </div>

      <div class="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        <div 
          v-for="(image, index) in testimonialImages" 
          :key="index"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
          class="break-inside-avoid"
        >
          <div class="group relative bg-white p-4 rounded-[2rem] border border-[var(--color-border-subtle)] shadow-sm hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 overflow-hidden">
            
            <div class="relative rounded-[1.5rem] overflow-hidden border border-gray-100">
              <img 
                :src="image" 
                alt="WhatsApp Testimonial" 
                class="w-full h-auto grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
              />
              
              <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-secondary)]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <a 
  href="https://wa.me/264814489950?text=Hello%20EduPro%2C%20I%20would%20like%20to%20make%20an%20inquiry." 
  target="_blank" 
  rel="noopener noreferrer"
  class="group cursor-pointer"
>
  <div class="bg-white/90 backdrop-blur-md p-3 rounded-full hover:bg-white transition-all shadow-sm">
    <i class="fab fa-whatsapp text-green-500 text-xl"></i>
  </div>
</a>
              </div>
            </div>

            <div class="mt-6 px-2 flex justify-between items-center">
              <span class="text-[9px] uppercase tracking-widest font-bold text-[var(--color-secondary)]/40">Verified Interaction</span>
              <span class="text-[10px] font-serif italic text-[var(--color-primary)]">EduPro Success</span>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-24 text-center" data-aos="fade-up">
        <p class="font-serif text-2xl text-[var(--color-secondary)] mb-8">Ready to be our next success story?</p>
        <router-link to="/booking" class="inline-block px-12 py-5 bg-[var(--color-secondary)] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[var(--color-primary)] transition-all duration-500 shadow-xl">
          Start Your Consultation
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AOS from 'aos'

/**
 * AUTO-SCAN LOGIC:
 * This tells Vite to look into your assets folder for any images 
 * inside a subfolder named 'testimonials'.
 */
const testimonialImages = ref([])

onMounted(() => {
  // 1. Scan the folder
  const modules = import.meta.glob('@/assets/testimonials/*.{png,jpg,jpeg,webp}', { eager: true })
  
  // 2. Map the file paths to the array
  testimonialImages.value = Object.values(modules).map(m => m.default)

  // 3. Init Animations
  AOS.init({
    duration: 1000,
    once: true
  })
})
</script>

<style scoped>
/* Break-inside-avoid ensures cards don't split across columns in masonry */
.break-inside-avoid {
  break-inside: avoid;
}
</style>