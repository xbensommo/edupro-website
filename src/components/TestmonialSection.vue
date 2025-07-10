<template>
  <section id="testimonials" class="py-16 bg-gradient-to-br from-gray-50 to-white">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="playfair text-4xl md:text-5xl font-extrabold text-primary-color mb-4">What Our Students Say</h2>
        <p class="lora text-gray-600 max-w-2xl mx-auto text-lg">Hear from students who have achieved academic excellence and transformed their learning journey with EduPro.</p>
      </div>

      <div class="relative">
        <div v-if="testimonials.length > 0" ref="slider"
          class="testimonial-slider flex overflow-x-auto pb-8 -mx-4 px-4 hide-scrollbar snap-x snap-mandatory">
          <div v-for="(testimonial, index) in testimonials" :key="testimonial.id"
            class="testimonial-slide flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4 snap-center">
            <div class="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col justify-between border border-gray-100 transform transition-transform duration-300 hover:scale-[1.02]">
              <div>
                <div class="flex items-center mb-4">
                  <div class="mr-4 flex-shrink-0">
                    <div class="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                         :style="{ backgroundColor: getInitialBgColor(testimonial.name) }">
                      {{ testimonial.name.charAt(0) }}
                    </div>
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 text-lg playfair">{{ testimonial.name }}</h4>
                    <p class="text-gray-600 text-sm lora">{{ testimonial.field || testimonial.location }}</p>
                    <div class="flex mt-1">
                      <svg v-for="star in 5" :key="star" class="w-5 h-5"
                           :class="[star <= testimonial.rating ? 'text-gold-default' : 'text-gray-300']"
                           fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.803 2.034a1 1 0 00-.324 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.803-2.034a1 1 0 00-1.175 0l-2.803 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.324-1.118L2.207 8.72a1 1 0 01.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <p class="text-gray-700 lora text-base">"{{ testimonial.text }}"</p>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="text-center py-10">
            <p class="lora text-gray-500 text-xl">No student testimonials available yet.</p>
            <router-link to="/review-rating" class="lora text-gray-400 text-md mt-2">Check back soon or submit your own success story!</router-link>
        </div>


        <div v-if="testimonials.length > 0" class="flex justify-center mt-8">
          <button @click="prevTestimonial"
            class="mx-2 p-3 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-secondary-color">
            <svg class="w-6 h-6 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <div class="flex items-center">
            <button v-for="(_, index) in testimonials" :key="index" class="mx-1 w-3 h-3 rounded-full transition-colors duration-300"
              :class="currentTestimonial === index ? 'bg-primary-color' : 'bg-gray-300'"
              @click="goToTestimonial(index)"></button>
          </div>
          <button @click="nextTestimonial"
            class="mx-2 p-3 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-secondary-color">
            <svg class="w-6 h-6 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAppStore } from '@/store/appStore';

const st = useAppStore();

const testimonials = computed(() => st.testmonials.items);
const currentTestimonial = ref(0);
const slider = ref(null);
let autoSlideInterval;
const CACHE_DURATION = 160 * 60 * 1000; //  cache period

onMounted(loadTestimonials);

async function loadTestimonials() {
  const cachedData = localStorage.getItem('cachedTestimonials');
  const cacheTimestamp = localStorage.getItem('cacheTimestamp');

  // Use cache if valid
  if (cachedData && cacheTimestamp && Date.now() - cacheTimestamp < CACHE_DURATION) {
    //testimonials.value = JSON.parse(cachedData);
    initSlider();
    return;
  }

  try {
    st.fetchInitialPageTestmonials();

    // Update cache only if data was successfully fetched
    if (st.testmonials.total > 0) {
      localStorage.setItem('cachedTestimonials', JSON.stringify(st.testmonials.items));
      localStorage.setItem('cacheTimestamp', Date.now());
    } else {
      // Clear cache if no reviewed testimonials are found
      localStorage.removeItem('cachedTestimonials');
      localStorage.removeItem('cacheTimestamp');
    }

  } catch (error) {
    console.error("Error loading testimonials:", error);
    // On error, testimonials.value will remain an empty array or retain previous data if error after cache check.
    // We could also explicitly clear it: testimonials.value = [];
  } finally {
    initSlider();
  }
}

function initSlider() {
  setupAutoSlide();
  // Ensure the slider is ready and there are testimonials before trying to scroll
  if (slider.value && testimonials.value.length > 0) {
      scrollToCurrent();
  } else if (slider.value) {
      // Small delay if content isn't immediately ready (e.g., during initial render)
      setTimeout(scrollToCurrent, 100);
  }
}

function setupAutoSlide() {
  clearInterval(autoSlideInterval);
  // Only auto-slide if there's more than one testimonial to show
  if (testimonials.value.length > 1) {
    autoSlideInterval = setInterval(() => {
      nextTestimonial();
    }, 5000);
  }
}

function goToTestimonial(index) {
  currentTestimonial.value = index;
  scrollToCurrent();
  resetAutoSlide();
}

function prevTestimonial() {
  currentTestimonial.value = currentTestimonial.value === 0
    ? testimonials.value.length - 1
    : testimonials.value.length > 0 ? currentTestimonial.value - 1 : 0; // Handle empty array
  scrollToCurrent();
  resetAutoSlide();
}

function nextTestimonial() {
  currentTestimonial.value = testimonials.value.length > 0
    ? (currentTestimonial.value === testimonials.value.length - 1 ? 0 : currentTestimonial.value + 1)
    : 0; // Handle empty array
  scrollToCurrent();
  resetAutoSlide();
}

function scrollToCurrent() {
  if (!slider.value || testimonials.value.length === 0 || !slider.value.children[currentTestimonial.value]) return;

  const currentSlide = slider.value.children[currentTestimonial.value];
  const scrollLeft = currentSlide.offsetLeft - (slider.value.offsetWidth - currentSlide.offsetWidth) / 2;

  slider.value.scrollTo({
    left: scrollLeft,
    behavior: 'smooth'
  });
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  setupAutoSlide();
}

const getInitialBgColor = (name) => {
  const colors = [
    '#a2d2ff',
    '#cdb4db',
    '#ffc8dd',
    '#bde0fe',
    '#ffadad',
    '#fdffb6'
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};
</script>

---

<style scoped>
/* Theme colors from your provided @theme block */
:root {
  --color-primary: #825E3F;
  --color-secondary: #835E41;
  --color-accent: #16232D;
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
}

/* Apply theme colors to Tailwind classes if not configured globally */
.text-primary-color {
  color: var(--color-primary);
}
.text-secondary-color {
  color: var(--color-secondary);
}
.text-gold-default {
  color: var(--color-gold-default);
}
.bg-primary-color {
  background-color: var(--color-primary);
}
.bg-secondary-color {
  background-color: var(--color-secondary);
}
.border-primary-color {
  border-color: var(--color-primary);
}
.focus\:ring-secondary-color:focus {
  --tw-ring-color: var(--color-secondary);
}

/* Custom fonts directly applied or via Tailwind config */
.playfair {
  font-family: var(--fontfamily-playfair);
}
.lora {
    font-family: 'Lora', serif; /* Assuming Lora is for body text, ensure it's imported or available */
}


.testimonial-slider {
  scrollbar-width: none;
  /* Firefox */
  -ms-overflow-style: none;
  /* IE/Edge */
}

.testimonial-slider::-webkit-scrollbar {
  display: none;
  /* Chrome/Safari/Opera */
}

.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.snap-x {
  scroll-snap-type: x mandatory;
}

.snap-center {
  scroll-snap-align: center;
}
</style>