<script setup>
import { useRouter } from 'vue-router';
import { useHead } from '@unhead/vue';

const router = useRouter();
const props = defineProps(['code', 'message', 'description']);

useHead({
  title: `${props.code || 'Notice'} | EduPro Learning Center`
});

const goBack = () => {
  if (router.options.history.state.back) {
    router.back();
  } else {
    router.push('/');
  }
};
</script>

<template>
  <div class="min-h-screen bg-[var(--color-bg-canvas)] flex flex-col items-center justify-center p-6 selection:bg-[var(--color-primary)] selection:text-white overflow-hidden">
    
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      <h1 class="text-[40vw] font-serif font-bold text-[var(--color-secondary)] opacity-[0.03] tracking-tighter leading-none select-none translate-y-10">
        {{ code || '404' }}
      </h1>
    </div>

    <div class="relative z-10 flex flex-col items-center max-w-2xl w-full">
      <div class="mb-12 relative">
        <div class="w-24 h-24 rounded-full border border-[var(--color-primary)] flex items-center justify-center animate-pulse">
          <div class="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div>
        </div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-[var(--color-primary)] opacity-20 scale-150"></div>
      </div>

      <div class="text-center space-y-6">
        <span class="text-[11px] uppercase tracking-[0.6em] text-[var(--color-primary)] font-display font-bold block mb-2">
          Innovation Interrupted
        </span>
        
        <h2 class="hero-statement italic text-4xl md:text-6xl text-[var(--color-secondary)]">
          {{ message || 'Uncharted Territory' }}
        </h2>
        
        <p class="text-[var(--color-text-muted)] text-lg md:text-xl max-w-md mx-auto leading-relaxed font-sans font-light">
          {{ description || "This specific node of innovation isn't available yet. Our curators are constantly expanding the EduPro digital landscape." }}
        </p>
      </div>

      <div class="mt-16 flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
        <button 
          @click="goBack" 
          class="group flex items-center gap-3 text-[var(--color-secondary)] font-display text-xs uppercase tracking-widest transition-all duration-300 hover:text-[var(--color-primary)]"
        >
          <span class="w-10 h-[1px] bg-[var(--color-secondary)] group-hover:bg-[var(--color-primary)] group-hover:w-14 transition-all duration-500"></span>
          Previous Chapter
        </button>
        
        <button 
          @click="router.push('/')" 
          class="btn-primary"
        >
          Return to Hub
          <i class="fas fa-chevron-right ml-3 text-[10px]"></i>
        </button>
      </div>

      <div class="mt-24 flex items-center gap-4 opacity-20 hover:opacity-100 transition-opacity duration-700 cursor-default">
        <span class="h-[1px] w-12 bg-[var(--color-secondary)]"></span>
        <i class="fas fa-microchip text-[var(--color-primary)] text-sm"></i>
        <span class="h-[1px] w-12 bg-[var(--color-secondary)]"></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Kinetic Text Entrance */
.hero-statement {
  animation: revealUp 1.2s var(--ease-expo) forwards;
}

@keyframes revealUp {
  from {
    opacity: 0;
    transform: translateY(40px) skewY(2deg);
  }
  to {
    opacity: 1;
    transform: translateY(0) skewY(0deg);
  }
}

/* Custom easing curve for that "Awwwards" weightlessness */
:root {
  --ease-expo: cubic-bezier(0.19, 1, 0.22, 1);
}
</style>