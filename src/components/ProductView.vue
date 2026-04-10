<template>
  <section class="relative py-32 bg-[var(--color-bg-canvas)] overflow-hidden selection:bg-[var(--color-primary)]/20">
    
    <div class="absolute top-0 right-0 w-[50vw] h-[50vw] border border-[var(--color-primary)] opacity-[0.03] rounded-full translate-x-1/3 -translate-y-1/4 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-[30vw] h-[30vw] border border-[var(--color-primary)] opacity-[0.03] rounded-full -translate-x-1/4 translate-y-1/4 pointer-events-none"></div>

    <div class="container-edu relative z-10">
      
      <div class="text-center max-w-3xl mx-auto mb-24">
        <span 
          data-aos="fade-up" 
          class="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-[var(--color-primary)] font-bold mb-6"
        >
          <span class="w-8 h-[1px] bg-[var(--color-primary)]"></span>
          The Lifestyle Collection
          <span class="w-8 h-[1px] bg-[var(--color-primary)]"></span>
        </span>
        
        <h2 
          data-aos="fade-up" 
          data-aos-delay="100" 
          class="font-serif text-5xl md:text-7xl text-[var(--color-secondary)] mb-6 leading-[1.1]"
        >
          Wear the <span class="italic text-[var(--color-primary)]">Legacy.</span>
        </h2>
        
        <p 
          data-aos="fade-up" 
          data-aos-delay="200" 
          class="text-lg md:text-xl text-[var(--color-text-muted)] font-light leading-relaxed max-w-2xl mx-auto"
        >
          Official EduPro branded apparel. Designed with minimal elegance and crafted for the academic elite. 
          Available exclusively on order.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 max-w-5xl mx-auto">
        
        <div 
          data-aos="fade-up" 
          data-aos-delay="300" 
          class="group flex flex-col"
        >
          <div class="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-white mb-8 border border-[var(--color-border-subtle)] shadow-sm group-hover:shadow-[0_40px_80px_-20px_rgba(13,27,42,0.08)] transition-all duration-700">
            <img 
              src="./../assets/female_t_shirt.png" 
              alt="EduPro Essential T-Shirt" 
              class="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-[var(--ease-expo)]"
            />
            
            <div class="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md text-[var(--color-secondary)] border border-[var(--color-border-subtle)] text-[10px] font-display font-bold px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
              N$250
            </div>
          </div>
          
          <div class="flex flex-col items-center text-center px-4">
            <p class="text-[10px] uppercase tracking-[0.3em] text-[var(--color-primary)] font-bold mb-3">Everyday Wear</p>
            <h3 class="font-serif text-3xl text-[var(--color-secondary)] mb-4">Essential T-Shirt</h3>
            <p class="text-sm text-[var(--color-text-muted)] font-light leading-relaxed mb-8 max-w-sm">
              Premium soft cotton crew neck featuring the primary EduPro badge. Perfect for campus representation and casual study sessions.
            </p>
            
            <a 
              :href="whatsappLink('Essential T-Shirt', 250)" 
              target="_blank" 
              class="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[var(--color-border-subtle)] text-xs uppercase tracking-widest font-display font-bold text-[var(--color-secondary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all duration-500"
            >
              Order via WhatsApp
              <i class="fab fa-whatsapp text-sm"></i>
            </a>
          </div>
        </div>

        <div 
          data-aos="fade-up" 
          data-aos-delay="400" 
          class="group flex flex-col mt-0 md:mt-16" 
        >
          <div class="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-white mb-8 border border-[var(--color-border-subtle)] shadow-sm group-hover:shadow-[0_40px_80px_-20px_rgba(13,27,42,0.08)] transition-all duration-700">
            <img 
              src="../assets/sommo.png" 
              alt="EduPro Premium Hoodie" 
              class="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-[var(--ease-expo)]"
            />
            
            <div class="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md text-[var(--color-secondary)] border border-[var(--color-border-subtle)] text-[10px] font-display font-bold px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
              N$450
            </div>
          </div>
          
          <div class="flex flex-col items-center text-center px-4">
            <p class="text-[10px] uppercase tracking-[0.3em] text-[var(--color-primary)] font-bold mb-3">Winter Collection</p>
            <h3 class="font-serif text-3xl text-[var(--color-secondary)] mb-4">Premium Hoodie</h3>
            <p class="text-sm text-[var(--color-text-muted)] font-light leading-relaxed mb-8 max-w-sm">
              Heavyweight branded winter jersey. Designed for comfort during late-night research, featuring a durable front pocket and hood.
            </p>
            
            <a 
              :href="whatsappLink('Premium Hoodie', 450)" 
              target="_blank" 
              class="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[var(--color-border-subtle)] text-xs uppercase tracking-widest font-display font-bold text-[var(--color-secondary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all duration-500"
            >
              Order via WhatsApp
              <i class="fab fa-whatsapp text-sm"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const WHATSAPP_NUMBER = '264814489950'

const whatsappLink = (itemName, price) => {
  const message = `Hello EduPro! I am interested in ordering the ${itemName} (N$${price}). Could you please share the available colors and sizes?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

onMounted(() => {
  AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  })
})
</script>