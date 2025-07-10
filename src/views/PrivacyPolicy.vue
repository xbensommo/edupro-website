<template>
  <div
    class="bg-gray-50 dark:bg-navy-dark text-gray-800 dark:text-gray-100 font-inter min-h-screen bg-pattern transition-colors duration-300">

    <div class="absolute top-4 right-4 z-50">
      <button @click="toggleDarkMode"
        class="p-2 rounded-full bg-white dark:bg-navy-dark shadow-md dark:shadow-navy-light/10 focus:outline-none focus:ring-2 focus:ring-primary-color dark:focus:ring-pastelblue-light">
        <svg v-if="!isDark" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-navy-dark" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pastelblue-light" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </button>
    </div>

    <div class="container mx-auto px-4 py-8 md:py-16">
      <div class="prose max-w-4xl mx-auto dark:prose-invert">
        <h1 class="font-playfair text-4xl font-bold mb-8 text-navy-dark dark:text-white">Privacy Policy</h1>

        <div class="space-y-6">
          <section>
            <h2 class="text-2xl font-semibold mb-3 text-navy-dark dark:text-white">1. Data Collection</h2>
            <p class="text-gray-700 dark:text-gray-300">We collect:</p>
            <ul class="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
              <li>Contact information (name, email, phone)</li>
              <li>Academic documents (for editing services)</li>
              <li>Payment details (processed securely)</li>
              <li>Usage data through cookies</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold mb-3 text-navy-dark dark:text-white">2. Data Usage</h2>
            <p class="text-gray-700 dark:text-gray-300">Your data is used to:</p>
            <ul class="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
              <li>Provide requested services</li>
              <li>Process payments</li>
              <li>Improve our offerings</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold mb-3 text-navy-dark dark:text-white">3. Data Protection</h2>
            <p class="text-gray-700 dark:text-gray-300">We implement:</p>
            <ul class="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
              <li>SSL encryption for all data transfers</li>
              <li>Secure cloud storage (AWS)</li>
              <li>Regular security audits</li>
              <li>Staff confidentiality agreements</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold mb-3 text-navy-dark dark:text-white">4. User Rights</h2>
            <p class="text-gray-700 dark:text-gray-300">You have the right to:</p>
            <ul class="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
              <li>Access your personal data</li>
              <li>Request corrections</li>
              <li>Withdraw consent</li>
              <li>Request data deletion</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold mb-3 text-navy-dark dark:text-white">5. Third-Party Sharing</h2>
            <p class="text-gray-700 dark:text-gray-300">We only share data with:</p>
            <ul class="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
              <li>Payment processors (PayFast, PayPal)</li>
              <li>Academic consultants (under NDA)</li>
              <li>Legal authorities when required</li>
            </ul>
          </section>

          <section>
            <h2 class="text-2xl font-semibold mb-3 text-navy-dark dark:text-white">6. Policy Updates</h2>
            <p class="text-gray-700 dark:text-gray-300">Changes will be notified via email 30 days before taking effect. Continued use constitutes acceptance.</p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

// --- Dark Mode ---
const isDark = ref(false);

onMounted(() => {
  // Initialize dark mode on mount
  isDark.value = localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', isDark.value);
});

// Watch for changes to isDark and update localStorage/DOM
watch(isDark, (newValue) => {
  document.documentElement.classList.toggle('dark', newValue);
  localStorage.setItem('theme', newValue ? 'dark' : 'light');
});

const toggleDarkMode = () => {
  isDark.value = !isDark.value;
};
</script>

<style>
/* --- THEME COLORS (You should define these in your main CSS or Tailwind config) --- */
/*
If you're using Tailwind, you'd typically define your custom colors in `tailwind.config.js`
For example:
module.exports = {
  theme: {
    extend: {
      colors: {
        'navy-dark': '#0f172a',
        'navy-light': '#2c3e50',
        'pastelblue-light': '#b3d9ff',
        'primary-color': '#825E3F', // Your primary brand color
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
    },
  },
};
*/

/* --- General Styles --- */
.font-inter { font-family: 'Inter', sans-serif; }
.font-playfair { font-family: 'Playfair Display', serif; }

/* Tailwind's @tailwindcss/typography plugin handles most of the prose styling,
   but we'll add specific dark mode overrides if needed or for custom elements. */
.prose {
  /* Default styles for light mode */
  color: inherit; /* Inherit from parent, which is set to text-gray-800 */
}

.dark .prose {
  /* Specific overrides for dark mode */
  color: inherit; /* Inherit from parent, which is set to text-gray-100 */
}

/* Ensure headings and list items also respect the dark/light modes directly
   if not fully covered by `prose` or inherited styles. */
.text-navy-dark {
    color: #0f172a;
}
.dark .text-white {
    color: #fff;
}
.text-gray-700 {
    color: #4a5568; /* Tailwind's gray-700 */
}
.dark .text-gray-300 {
    color: #d1d5db; /* Tailwind's gray-300 */
}

/* --- Background Pattern --- */
.bg-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23825E3F' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.dark .bg-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23825E3F' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
</style>