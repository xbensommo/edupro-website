<!-- CookiePreferences.vue -->
<template>
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <h1 class="playfair text-4xl font-bold mb-8">Cookie Preferences</h1>
        
        <div class="bg-gray-50 p-6 rounded-lg shadow-md">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-lg font-semibold">Essential Cookies</h3>
              <p class="text-gray-600 text-sm">Required for basic site functionality</p>
            </div>
            <input type="checkbox" checked disabled class="w-5 h-5 text-primary-color">
          </div>
  
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-lg font-semibold">Analytics Cookies</h3>
              <p class="text-gray-600 text-sm">Help us improve our services</p>
            </div>
            <input v-model="analytics" type="checkbox" class="w-5 h-5 text-primary-color">
          </div>
  
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-semibold">Marketing Cookies</h3>
              <p class="text-gray-600 text-sm">Personalize your experience</p>
            </div>
            <input v-model="marketing" type="checkbox" class="w-5 h-5 text-primary-color">
          </div>
  
          <button @click="savePreferences"
                  class="mt-8 bg-primary-color text-white px-6 py-2 rounded-full hover:bg-primary-600 transition-colors">
            Save Preferences
          </button>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  const analytics = ref(false);
  const marketing = ref(false);
  
  const savePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify({
      analytics: analytics.value,
      marketing: marketing.value
    }));
  };
  </script>