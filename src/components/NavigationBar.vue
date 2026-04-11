<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const closeMobileMenu = () => { isMobileMenuOpen.value = false; };

// Close menu automatically on route change (Mobile UX)
watch(() => route.path, () => { closeMobileMenu(); });

const navLinks = [
  { name: 'Our Team', href: '/our-legacy' },
  { name: 'Merchandise', href: '/products' },
  { name: 'Services', href: '/services' },
];

const handleScroll = () => { isScrolled.value = window.scrollY > 30; };
onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
  <header 
    class="fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-[var(--ease-expo)]"
    :class="[isScrolled ? 'py-3' : 'py-6 md:py-8']"
  >
    <div class="container-edu">
      <nav 
        class="flex items-center justify-between rounded-full px-6 py-2 transition-all duration-500 border border-transparent"
        :class="[isScrolled ? 'bg-white/80 backdrop-blur-2xl border-[var(--color-border-subtle)] shadow-premium' : 'bg-transparent']"
      >  
        <router-link to="/" class="flex items-center gap-3 group">
          <div class="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[var(--color-secondary)] rounded-full transition-transform duration-500 group-hover:rotate-12">
            <img src="@/assets/logo.png" alt="EduProlic" class="w-16 h-auto object-contain brightness-0 invert" />
          </div>
          <div class="flex flex-col">
            <span class="font-serif text-lg font-bold tracking-tight text-[var(--color-secondary)]">EDUPROLIC</span>
          </div>
        </router-link>

        <div class="hidden md:flex items-center gap-10">
          <router-link 
            v-for="link in navLinks" :key="link.name" :to="link.href"
            class="nav-link text-xs font-display uppercase tracking-widest text-[var(--color-secondary)]"
          >
            {{ link.name }}
          </router-link>
          
          <router-link to="/booking" class="btn-primary !px-6 !py-2.5 !text-[10px]">
            Booking             <i class="fa-brands fa-whatsapp ml-3 transition-transform group-hover:-translate-y-1"></i>
          </router-link>
        </div>

        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden relative z-[110] w-10 h-10 flex flex-col justify-center items-center gap-1.5"
        >
          <span class="w-5 h-[1.5px] bg-[var(--color-secondary)] transition-all duration-500" :class="{'rotate-45 translate-y-[4px] bg-[var(--color-primary)]': isMobileMenuOpen}"></span>
          <span class="w-5 h-[1.5px] bg-[var(--color-secondary)] transition-all duration-300" :class="{'opacity-0': isMobileMenuOpen}"></span>
          <span class="w-3 h-[1.5px] bg-[var(--color-secondary)] self-end transition-all duration-500" :class="{'-rotate-45 -translate-y-[5px] w-5 bg-[var(--color-primary)]': isMobileMenuOpen}"></span>
        </button>
      </nav>
    </div>

    <transition name="menu-slide">
      <div v-if="isMobileMenuOpen" class="fixed inset-0 bg-[var(--color-bg-canvas)] z-[100] flex flex-col p-12 overflow-hidden">
        <div class="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none">
          <span class="text-[60vw] font-serif font-bold fixed bottom-0 right-0 translate-y-20 translate-x-20">EDU</span>
        </div>

        <div class="mt-20 flex flex-col gap-8">
          <router-link 
            v-for="(link, index) in navLinks" :key="link.name" 
            :to="link.href"
            class="text-5xl font-serif text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
            :style="{ transitionDelay: `${index * 100}ms` }"
          >
            {{ link.name }}
          </router-link>
        </div>

        <div class="mt-auto border-t border-[var(--color-border-subtle)] pt-12 flex flex-col gap-6">
          <p class="text-[var(--color-text-muted)] text-sm font-sans uppercase tracking-widest">Connect with us</p>
          <div class="flex gap-6 text-2xl text-[var(--color-secondary)]">
            <i class="fa-brands fa-linkedin hover:text-[var(--color-primary)] transition-colors"></i>
            <i class="fa-brands fa-whatsapp hover:text-[var(--color-primary)] transition-colors"></i>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.menu-slide-enter-active, .menu-slide-leave-active {
  transition: all 0.8s var(--ease-expo);
}
.menu-slide-enter-from, .menu-slide-leave-to {
  transform: translateX(100%);
}
</style>