<template>
  <Transition name="slide-up">
    <div v-if="!consentGiven" class="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-[100]">
      <div class="bg-white border border-[var(--color-border-subtle)] rounded-[32px] p-6 md:p-8 shadow-premium backdrop-blur-md">
        <div class="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div class="flex-1 text-center md:text-left">
            <div class="flex items-center justify-center md:justify-start gap-3 mb-2">
              <div class="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse"></div>
              <span class="text-[10px] uppercase tracking-[0.3em] font-display font-bold text-[var(--color-primary)]">
                Digital Privacy
              </span>
            </div>
            <p class="text-[var(--color-text-muted)] font-sans text-sm md:text-base leading-relaxed">
              We use cookies to refine our educational experience. By interacting with our center, you acknowledge our 
              <router-link to="/cookie-policy" class="text-[var(--color-secondary)] font-medium underline underline-offset-4 hover:text-[var(--color-primary)] transition-colors">
                data standards
              </router-link>.
            </p>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button 
              @click="rejectCookies" 
              class="px-8 py-3 rounded-full border border-[var(--color-border-subtle)] text-[var(--color-secondary)] text-xs uppercase tracking-widest font-bold hover:bg-[var(--color-bg-canvas)] transition-all"
            >
              Essential Only
            </button>
            <button 
              @click="acceptCookies" 
              class="btn-primary !py-3 !px-10 rounded-full shadow-lg shadow-[var(--color-primary)]/20"
            >
              Accept All
            </button>
          </div>
          
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const consentGiven = ref(true); // Default to true to prevent flash before mount

onMounted(() => {
  // Check localStorage after component mounts to avoid SSR hydration issues
  consentGiven.value = localStorage.getItem('cookieConsent') !== null;
});

const acceptCookies = () => {
  localStorage.setItem('cookieConsent', 'accepted');
  consentGiven.value = true;
};

const rejectCookies = () => {
  localStorage.setItem('cookieConsent', 'rejected');
  consentGiven.value = true;
};
</script>

<style scoped>
.shadow-premium {
  box-shadow: 0 30px 60px -12px rgba(13, 27, 42, 0.15), 
              0 18px 36px -18px rgba(13, 27, 42, 0.2);
}

/* Awwwards-style weightless transition */
.slide-up-enter-active, 
.slide-up-leave-active {
  transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1);
}

.slide-up-enter-from {
  transform: translate(-50%, 40px);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translate(-50%, 20px);
  opacity: 0;
}
</style>