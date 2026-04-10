<template>
  <div class="min-h-screen bg-[var(--color-bg-canvas)] selection:bg-[var(--color-primary)]/20 overflow-x-hidden pt-32 pb-20">
    <div class="container-edu">
      
      <div class="mb-20">
        <span class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-4 js-reveal">The Lifestyle Collection</span>
        <h1 class="hero-statement mb-6 js-reveal">Wear the <span class="italic text-[var(--color-primary)]">Legacy</span>.</h1>
        <p class="text-xl text-[var(--color-text-muted)] font-light max-w-2xl js-reveal">
          Official EduPro branded apparel and accessories. Crafted for scholars, innovators, and the academic elite[cite: 6].
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="item in products" :key="item.id" class="edu-card-interactive group flex flex-col p-0 overflow-hidden rounded-2xl js-reveal">
          <div class="aspect-square bg-white relative overflow-hidden">
            <img :src="item.image" :alt="item.name" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
            <div class="absolute top-4 right-4 bg-[var(--color-secondary)] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              N${{ item.price }}
            </div>
          </div>
          
          <div class="p-8 bg-white flex-grow flex flex-col">
            <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-2">{{ item.name }}</h3>
            <p class="text-sm text-[var(--color-text-muted)] font-light mb-6 flex-grow">{{ item.description }}</p>
            
            <div class="flex items-center justify-between mt-auto pt-6 border-t border-[var(--color-border-subtle)]">
              <div class="flex items-center gap-3">
                <button @click="updateQty(item.id, -1)" class="w-8 h-8 rounded-full border border-[var(--color-border-subtle)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">-</button>
                <span class="font-display font-bold w-4 text-center">{{ item.quantity }}</span>
                <button @click="updateQty(item.id, 1)" class="w-8 h-8 rounded-full border border-[var(--color-border-subtle)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Transition name="slide-up">
      <div v-if="totalItems > 0" class="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-50">
        <div class="bg-[var(--color-secondary)] text-white rounded-3xl p-6 shadow-[0_40px_100px_-20px_rgba(13,27,42,0.4)] border border-white/10 backdrop-blur-md">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="text-center md:text-left">
              <p class="text-[10px] uppercase tracking-[0.3em] opacity-60 mb-1">Items Selected: {{ totalItems }}</p>
              <h4 class="font-serif text-3xl">Total: <span class="text-[var(--color-primary-light)]">N${{ totalPrice }}</span></h4>
              <p class="text-[10px] opacity-40 mt-1">*Excluding courier/shipping fees</p>
            </div>
            
            <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button @click="generateWhatsAppMessage(false)" class="px-6 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition-all text-xs uppercase tracking-widest font-bold">
                Local Collection
              </button>
              <button @click="generateWhatsAppMessage(true)" class="btn-primary bg-[#25D366] hover:bg-[#1da851] border-none text-white !py-4">
                <i class="fab fa-whatsapp mr-2 text-lg"></i>
                Order with Courier
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';

const products = ref([
  { id: 1, name: 'Premium Hoodie', price: 450, quantity: 0, description: 'Branded EduPro winter jerseys[cite: 6, 10, 11].', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974' },
  { id: 2, name: 'Legacy Golf Shirt', price: 300, quantity: 0, description: 'Classic polo for institutional excellence.', image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1974' },
  { id: 3, name: 'Essential T-Shirt', price: 250, quantity: 0, description: 'Cotton crew neck with EduPro primary logo.', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1974' },
  { id: 4, name: 'Innovation Mug', price: 150, quantity: 0, description: 'Ceramic matte finish for long research sessions.', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=2070' },
]);

const updateQty = (id, change) => {
  const item = products.value.find(p => p.id === id);
  if (item) item.quantity = Math.max(0, item.quantity + change);
};

const totalItems = computed(() => products.value.reduce((acc, p) => acc + p.quantity, 0));
const totalPrice = computed(() => products.value.reduce((acc, p) => acc + (p.quantity * p.price), 0));

const generateWhatsAppMessage = (withCourier) => {
  const selectedItems = products.value
    .filter(p => p.quantity > 0)
    .map(p => `- ${p.name} (x${p.quantity}): N$${p.price * p.quantity}`)
    .join('%0A');

  const courierText = withCourier ? "I would also like to include courier/shipping to my location." : "I will collect locally.";
  
  const message = `Hello EduPro LIC! I'd like to place a merchandise order[cite: 6, 97]:%0A%0A${selectedItems}%0A%0A*Total: N$${totalPrice.value}*%0A${courierText}`;
  
  window.open(`https://wa.me/264814489950?text=${message}`, '_blank');
};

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
          duration: .2,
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
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.6s var(--ease-expo);
}
.slide-up-enter-from, .slide-up-leave-to {
  transform: translate(-50%, 100%);
  opacity: 0;
}

.shadow-premium {
  box-shadow: 0 40px 100px -20px rgba(13, 27, 42, 0.15);
}
</style>