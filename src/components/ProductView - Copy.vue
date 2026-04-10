<template>
  <section class="relative py-32 overflow-hidden bg-[var(--color-secondary)]">
    
    <div class="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop" 
        alt="EduPro Merchandise Apparel" 
        class="w-full h-full object-cover grayscale opacity-30"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-secondary)] via-[var(--color-secondary)]/80 to-transparent"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[var(--color-secondary)] via-[var(--color-secondary)]/60 to-transparent"></div>
    </div>

    <div class="container-edu relative z-10">
      
      <div class="max-w-3xl mb-20 text-white">
        <span 
          data-aos="fade-up" 
          class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-4"
        >
          The Lifestyle Collection
        </span>
        <h2 
          data-aos="fade-up" 
          data-aos-delay="100" 
          class="font-serif text-5xl md:text-7xl mb-6 leading-tight"
        >
          Wear the <span class="italic text-[var(--color-primary)]">Legacy.</span>
        </h2>
        <p 
          data-aos="fade-up" 
          data-aos-delay="200" 
          class="text-lg md:text-xl text-white/70 font-light max-w-2xl"
        >
          Official EduPro branded apparel. Available exclusively on order. 
          Configure your preferred size and color via our direct support channel.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
        
        <div 
          data-aos="fade-up" 
          data-aos-delay="300" 
          class="bg-white rounded-3xl p-4 md:p-6 flex flex-col sm:flex-row items-center gap-8 group hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] transition-shadow duration-500"
        >
          <div class="w-full sm:w-2/5 aspect-square rounded-2xl overflow-hidden bg-[var(--color-bg-canvas)] relative">
            <img 
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1974&auto=format&fit=crop" 
              alt="EduPro Essential T-Shirt" 
              class="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
            />
            <div class="absolute top-3 left-3 bg-[var(--color-secondary)] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              N$250
            </div>
          </div>
          
          <div class="w-full sm:w-3/5 py-4 flex flex-col h-full justify-between pr-4">
            <div>
              <p class="text-[10px] uppercase tracking-[0.3em] text-[var(--color-primary)] font-bold mb-2">Everyday Wear</p>
              <h3 class="font-serif text-3xl text-[var(--color-secondary)] mb-3">Essential T-Shirt</h3>
              <p class="text-sm text-[var(--color-text-muted)] font-light leading-relaxed mb-6">
                Premium soft cotton crew neck featuring the primary EduPro badge. Perfect for campus representation and casual study sessions.
              </p>
            </div>
            
            <a 
              :href="whatsappLink('Essential T-Shirt', 250)" 
              target="_blank" 
              class="inline-flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors w-fit"
            >
              Order on WhatsApp
              <span class="w-8 h-[1px] bg-[var(--color-secondary)] group-hover:w-12 group-hover:bg-[var(--color-primary)] transition-all"></span>
            </a>
          </div>
        </div>

        <div 
          data-aos="fade-up" 
          data-aos-delay="400" 
          class="bg-white rounded-3xl p-4 md:p-6 flex flex-col sm:flex-row items-center gap-8 group hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] transition-shadow duration-500"
        >
          <div class="w-full sm:w-2/5 aspect-square rounded-2xl overflow-hidden bg-[var(--color-bg-canvas)] relative">
            <img 
              src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop" 
              alt="EduPro Premium Hoodie" 
              class="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
            />
            <div class="absolute top-3 left-3 bg-[var(--color-secondary)] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              N$450
            </div>
          </div>
          
          <div class="w-full sm:w-3/5 py-4 flex flex-col h-full justify-between pr-4">
            <div>
              <p class="text-[10px] uppercase tracking-[0.3em] text-[var(--color-primary)] font-bold mb-2">Winter Collection</p>
              <h3 class="font-serif text-3xl text-[var(--color-secondary)] mb-3">Premium Hoodie</h3>
              <p class="text-sm text-[var(--color-text-muted)] font-light leading-relaxed mb-6">
                Heavyweight branded winter jersey. Designed for comfort during late-night research, featuring a durable front pocket and hood.
              </p>
            </div>
            
            <a 
              :href="whatsappLink('Premium Hoodie', 450)" 
              target="_blank" 
              class="inline-flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors w-fit"
            >
              Order on WhatsApp
              <span class="w-8 h-[1px] bg-[var(--color-secondary)] group-hover:w-12 group-hover:bg-[var(--color-primary)] transition-all"></span>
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
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  })
})
</script>