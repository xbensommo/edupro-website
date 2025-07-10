<template>
  <div>

    <ServiceSection />


    <!-- About Us Section -->
    <section class="py-20 bg-white relative">
      <!-- Desktop Background -->
      <div class="hidden md:block absolute inset-0 z-0 overflow-hidden">
        <img src="./../assets/males.png" alt="About Us" class="w-full h-full object-cover rounded-lg shadow-xl">
        <div
          class="absolute bottom-6 right-6 bg-primary-color p-6 rounded-lg text-[#e5e9f0] playfair text-2xl shadow-lg">
          5+ Years Experience
        </div>
      </div>

      <div class="container mx-auto px-4 relative z-10">
        <!-- Mobile Image -->
        <div class="md:hidden">
          <div class="relative w-full h-full mb-12">
            <img src="./../assets/males.png" alt="About Us" class="rounded-lg shadow-xl w-full">
            <div
              class="absolute -bottom-6 -right-6 bg-primary-color p-6 rounded-lg text-[#e5e9f0] playfair text-2xl shadow-lg">
              5+ Years Experience
            </div>
          </div>
        </div>

        <!-- Content Section -->
        <div class="md:bg-white md:bg-opacity-30 md:backdrop-blur-sm md:p-8 md:rounded-lg">
          <h2 class="playfair text-3xl md:text-5xl text-primary-color font-bold text-center mb-12">
            Why Choose EduPro Learning?
          </h2>

          <!-- Grid Cards Container -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- ... (keep all card content exactly the same) ... -->
            <!-- Expertise Card -->
            <div class="bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-4">Expert Team</h3>
              <ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm">
                <li>Master's & PhD qualified professionals</li>
                <li>Published researchers & conference speakers</li>
                <li>Educators & industry experts</li>
                <li>Personalized service since 2020</li>
              </ul>
            </div>

            <!-- Quality Card -->
            <div class="bg-green-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-4">Quality Commitment</h3>
              <ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm">
                <li>Rigorous project reviews</li>
                <li>Updated academic guidelines</li>
                <li>Curriculum-aligned tutoring</li>
                <li>Modern tech integration</li>
              </ul>
            </div>

            <!-- Client Approach Card -->
            <div class="bg-purple-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-4">Client-Centered</h3>
              <ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm">
                <li>Flexible session formats</li>
                <li>Personalized learning plans</li>
                <li>Multiple communication channels</li>
                <li>Accessibility focus</li>
              </ul>
            </div>

            <!-- Community Card -->
            <div class="bg-orange-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-4">Community Impact</h3>
              <ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm">
                <li>Digital literacy programs</li>
                <li>Youth mentorship initiatives</li>
                <li>Remote area outreach</li>
                <li>Career guidance workshops</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>


    <Commitment />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Commitment from './Commitment.vue'
import ServiceSection from './ServiceSection.vue'


const stats = ref([
  { value: '98%', title: 'Success Rate' },
  { value: '200+', title: 'Students Helped' },
  { value: '10+', title: 'Expert Consultants' },
  { value: '24/7', title: 'Support Available' }
]);

const submitForm = () => {
  // Handle form submission
};
</script>

<style>
@import 'vue3-carousel/dist/carousel.css';

.carousel__pagination-button::after {
  background-color: var(--primary-color);
}

.carousel__pagination-button--active::after {
  background-color: var(--secondary-color);
}

.carousel__prev,
.carousel__next {
  color: var(--primary-color);
  background-color: rgba(255,255,255,0.9);
  padding: 1rem;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.cta-button {
  background: linear-gradient(to right, var(--secondary-color), var(--primary-color));
  box-shadow: 0 0 15px rgba(66, 153, 225, 0.5);
  transition: all 0.3s ease;
}
</style>