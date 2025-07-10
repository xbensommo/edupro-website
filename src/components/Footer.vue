<template>
  <section class="bg-gray-50 border-t border-gray-200">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div class="md:col-span-1">
          <div class="flex items-center mb-4">
            <router-link to="/">
              <img src="./../assets/logo.png" alt="Edupro Logo" class="relative w-38 md:68 h-auto">
            </router-link>
          </div>
          <p class="text-gray-600 text-sm lora">
            Empowering academic excellence through innovative learning solutions and expert guidance.
          </p>
        </div>

        <div>
          <h4 class="playfair text-lg font-semibold mb-4 text-primary-color">Quick Links</h4>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.name">
              <router-link :to="link.href" class="text-gray-600 hover:text-secondary-color transition-colors lora text-sm">
                {{ link.name }}
              </router-link>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="playfair text-lg font-semibold mb-4 text-primary-color">Contact Us</h4>
          <ul class="space-y-2">
            <li class="flex items-center text-gray-600 lora text-sm">
              <svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Rundu, Kavango East
            </li>
            <li class="flex items-center text-gray-600 lora text-sm">
              <svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <a href="tel:+264815661192" class="hover:text-primary-color transition-colors">+264 81 566 1192</a>
            </li>
            <li class="flex items-center text-gray-600 lora text-sm">
              <svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <a href="tel:+264814489950" class="hover:text-primary-color transition-colors">+264 81 448 9950</a>
            </li>
            <li class="flex items-center text-gray-600 lora text-sm">
              <svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <a href="mailto:info@eduprowriter.co" class="hover:text-primary-color transition-colors">info@eduprowriter.co</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="playfair text-lg font-semibold mb-4 text-primary-color">Connect With Us</h4>
          <div class="flex space-x-4">
            <a v-for="social in socialMedia" :key="social.name" :href="social.url" target="_blank" class="text-gray-600 hover:text-secondary-color transition-colors">
              <span class="sr-only">{{ social.name }}</span>
              </a>
          </div>
        </div>
      </div>

      <div class="pt-8 text-center text-gray-600 text-sm lora">
        <p class="mb-2">
          Designed & Developed by
          <a :href="whatsappDeveloperLink" target="_blank" class="text-secondary-color hover:text-primary-color transition-colors font-medium">
            Totisoft CC.
          </a>
        </p>
        <p class="mb-2">
          <a :href="whatsappDeveloperLink" target="_blank" class="text-secondary-color hover:text-primary-color transition-colors font-medium">
             Send a message
          </a>
        </p>
      </div>
      <div class="pt-8 text-center text-gray-600 text-sm lora">
        <p>
          © {{ new Date().getFullYear() }} EduPro Learning & Innovation Center CC. All rights reserved.
          <router-link to="/privacy" class="text-secondary-color hover:text-primary-color transition-colors ml-2">Privacy Policy</router-link>
          |
          <router-link to="/terms_of_service" class="text-secondary-color hover:text-primary-color transition-colors">Terms of Service</router-link>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineComponent, ref, computed } from 'vue';
import { RouterLink } from 'vue-router'

const quickLinks = ref([
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' }
]);

const socialMedia = ref([
  {
    name: 'Facebook',
    url: '#',
    icon: ""
  },
  // Add similar components for Twitter, LinkedIn, Instagram
]);

const developerPhoneNumber = '264813540304';
const whatsappMessage = encodeURIComponent('I got your number via the EduPro website, I want to talk about your service.');

const whatsappDeveloperLink = computed(() => {
  return `https://wa.me/${developerPhoneNumber}?text=${whatsappMessage}`;
});
</script>

<style scoped>
/* Add any custom styling here if needed */
</style>