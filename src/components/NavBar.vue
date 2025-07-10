<template>
  <div>
    <CookieBanner />
    <nav :class="['navbar fixed w-full z-20 transition-all duration-300', { 'scrolled': isScrolled }]">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between">
        <div class="flex items-center">
          <router-link to="/">
            <img src="../assets/logo.png" alt="EduPro Logo" class="w-10 md:w-12 h-auto" />
          </router-link>

          <span
            :class="['logo-text ml-3 text-2xl font-bold', isScrolled ? 'text-primary-color' : 'text-white', 'playfair']">
            EduPro
          </span>
        </div>

        <div class="hidden md:flex space-x-8 items-center">
          <router-link v-for="link in navLinks" :key="link.name" :to="link.href"
            :class="['nav-link text-lg lora', isScrolled ? 'text-text-color' : 'text-white', 'hover:text-secondary-color transition-colors duration-200']">
            {{ link.name }}
          </router-link>

          <template v-if="!isLoggedIn">
            <router-link to="/login"
              :class="['nav-link text-lg lora', isScrolled ? 'text-text-color' : 'text-white', 'hover:text-secondary-color transition-colors duration-200']">Login</router-link>
            <router-link to="/new/signup"
              :class="['nav-link text-lg lora px-4 py-2 rounded-full', isScrolled ? 'bg-secondary-color text-white' : 'border border-white text-white', 'hover:bg-primary-color hover:border-primary-color transition-colors duration-200']">Sign Up</router-link>
          </template>

          <template v-else>
            <button @click="handleLogout()"
              :class="['nav-link text-lg lora px-4 py-2 rounded-full', isScrolled ? 'bg-secondary-color text-white' : 'border border-white text-white', 'hover:bg-primary-color hover:border-primary-color transition-colors duration-200']">Logout</button>
          </template>
        </div>

        <div class="md:hidden">
          <button @click="toggleMobileMenu" :class="['focus:outline-none', isScrolled ? 'text-primary-color' : 'text-white']">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <transition name="slide-down">
        <div v-show="isMobileMenuOpen"
          :class="['md:hidden absolute w-full shadow-lg', isScrolled ? 'bg-white' : 'bg-primary-color']">
          <div class="container mx-auto px-4 py-3 flex flex-col items-center space-y-3">
            <router-link v-for="link in navLinks" :key="link.name" :to="link.href" @click="isMobileMenuOpen = false"
              :class="['block py-2 text-lg lora', isScrolled ? 'text-text-color' : 'text-white', 'hover:text-secondary-color transition-colors duration-200 w-full text-center']">
              {{ link.name }}
            </router-link>

            <template v-if="!isLoggedIn">
              <router-link to="/login" @click="isMobileMenuOpen = false"
                :class="['block py-2 text-lg lora', isScrolled ? 'text-text-color' : 'text-white', 'hover:text-secondary-color transition-colors duration-200 w-full text-center']">Login</router-link>
              <router-link to="/new/signup" @click="isMobileMenuOpen = false"
                :class="['block py-2 text-lg lora bg-secondary-color text-white rounded-full', 'hover:bg-primary-color transition-colors duration-200 w-full text-center']">Sign Up</router-link>
            </template>

            <template v-else>
              <button @click="handleLogout(); isMobileMenuOpen = false;"
                :class="['block py-2 text-lg lora bg-secondary-color text-white rounded-full', 'hover:bg-primary-color transition-colors duration-200 w-full text-center']">Logout</button>
            </template>
          </div>
        </div>
      </transition>
    </nav>
  </div>
</template>

<script setup>
import { useRouter, RouterView, RouterLink } from 'vue-router'
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useAppStore } from "../store/appStore";
import CookieBanner from './CookieBanner.vue'

const router = useRouter();

// Reactive state
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const navLinks = ref([
  { name: 'Home', href: '/' },
  { name: 'Rate Us', href: '/review-rating' }, // Link to submit form
  { name: 'Contact', href: '/contact' }
]);

// Methods
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 80; // Adjusted scroll threshold for better feel
};

// Lifecycle hooks
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const auth = useAppStore();
const isLoggedIn = computed(() => !!auth.user);

const handleLogout = async () => {
  await auth.logout();
  router.push("/");
};
</script>

<style scoped>
/* Theme colors from your provided @theme block (ensure these match your Tailwind config or are globally available) */
:root {
  --color-primary: #825E3F; /* Darker brown/gold */
  --color-secondary: #835E41; /* Slightly lighter brown/gold, often used for accents */
  --color-accent: #16232D; /* Dark navy */
  --color-navy-light: #2c3e50;
  --color-navy-default: #1a2a3a;
  --color-navy-dark: #0f172a;
  --color-gold-light: #d4af37;
  --color-gold-default: #b8860b;
  --color-gold-dark: #996515;
  --color-pastelblue-light: #b3d9ff;
  --color-pastelblue-default: #99ccff;
  --color-pastelblue-dark: #66a3ff;
  --fontfamily-playfair: "Playfair Display", serif;
  --fontfamily-inter: "Inter", sans-serif;
  --fontfamily-lora: 'Lora', serif; /* Assuming Lora is for body text */
}

/* Custom CSS for Navbar behavior and theme integration */
.navbar {
  background-color: transparent; /* Initial transparent background */
}

.navbar.scrolled {
  background-color: white; /* Solid white background when scrolled */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow */
}

/* Apply theme colors directly using variables */
.text-primary-color {
  color: var(--color-primary);
}
.text-secondary-color {
  color: var(--color-secondary);
}
.bg-primary-color {
  background-color: var(--color-primary);
}
.bg-secondary-color {
  background-color: var(--color-secondary);
}
.hover\:text-secondary-color:hover {
  color: var(--color-secondary);
}
.hover\:bg-primary-color:hover {
  background-color: var(--color-primary);
}
.border-primary-color {
  border-color: var(--color-primary);
}
/* Text color when not scrolled for clarity against transparent background */
.text-white {
  color: white;
}
/* Default text color for general content (e.g., when scrolled) */
.text-text-color {
  color: #333; /* A dark gray for general text */
}


/* Custom fonts */
.playfair {
  font-family: var(--fontfamily-playfair);
}

.lora {
  font-family: var(--fontfamily-lora);
}

/* Slide down animation for mobile menu */
.slide-down-enter-active, .slide-down-leave-active {
  transition: all 0.3s ease-out;
  overflow: hidden; /* Important for height transition */
}

.slide-down-enter-from, .slide-down-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>