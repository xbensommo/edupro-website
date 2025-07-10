<!-- CookieBanner.vue -->
<template>
    <div v-if="!consentGiven" class="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4">
      <div class="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <div class="mb-4 md:mb-0 md:mr-6">
          <p class="text-gray-600 lora text-sm">
            We use cookies to enhance your experience. By continuing to visit this site,
            you agree to our use of cookies.
            <router-link to="/cookie-policy" class="text-[#825E3F]-color hover:underline">
              Learn more
            </router-link>
          </p>
        </div>
        
        <div class="flex space-x-4 border-gray-500">
          <button @click="acceptCookies" 
                  class="bg-primary-color text-[#2d3748] px-6 py-2 rounded-full hover:bg-primary-600 transition-colors">
            Accept
          </button>
          <button @click="rejectCookies" 
                  class="border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors">
            Reject
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  const consentGiven = ref(localStorage.getItem('cookieConsent') !== null);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    consentGiven.value = true;
  };
  
  const rejectCookies = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    consentGiven.value = true;
  };
  </script>