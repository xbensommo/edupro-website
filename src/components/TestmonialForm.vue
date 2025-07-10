<template>
  <section class="py-16 bg-gradient-to-br from-gray-50 to-white">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="playfair text-4xl md:text-5xl font-extrabold text-primary-color mb-4">Share Your Success Story</h2>
        <p class="lora text-gray-600 max-w-2xl mx-auto text-lg">
          We'd love to hear how EduPro has helped you achieve your academic goals!
        </p>
      </div>

      <div class="max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-xl shadow-2xl relative border border-gray-100">
        <form @submit.prevent="submitTestimonial" class="space-y-6">
          <div v-if="!isAuth">
            <label for="fullName" class="block text-gray-700 lora mb-2 font-medium">Full Name</label>
            <input v-model="form.name" type="text" id="fullName" placeholder="Your full name"
              class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200" />
            <p v-if="errors.name" class="text-red-600 text-sm mt-1 flex items-center">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
              {{ errors.name }}
            </p>
          </div>
          <div v-if="!isAuth">
            <label for="email" class="block text-gray-700 lora mb-2 font-medium">Email Address</label>
            <input v-model="form.email" type="email" id="fullName" placeholder="Your email"
              class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200" />
            <p v-if="errors.email" class="text-red-600 text-sm mt-1 flex items-center">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
              {{ errors.email }}
            </p>
          </div>

          <div>
            <label for="academicBackground" class="block text-gray-700 lora mb-2 font-medium">Academic Background / Field of Study</label>
            <input v-model="form.field" type="text" id="academicBackground" placeholder="e.g., University of Namibia - Computer Science"
              class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200" />
            <p v-if="errors.field" class="text-red-600 text-sm mt-1 flex items-center">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
              {{ errors.field }}
            </p>
          </div>

          <div>
            <label class="block text-gray-700 lora mb-2 font-medium">Your Rating</label>
            <div class="flex items-center space-x-1">
              <button type="button" v-for="star in 5" :key="star" @click="form.rating = star"
                class="text-gray-400 hover:text-gold-default transition-colors duration-200 focus:outline-none"
                :class="{'text-gold-default': star <= form.rating}">
                <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.803 2.034a1 1 0 00-.324 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.803-2.034a1 1 0 00-1.175 0l-2.803 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.324-1.118L2.207 8.72a1 1 0 01.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"/>
                </svg>
              </button>
            </div>
            <p v-if="errors.rating" class="text-red-600 text-sm mt-1 flex items-center">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
              {{ errors.rating }}
            </p>
          </div>

          <div>
            <label for="testimonialMessage" class="block text-gray-700 lora mb-2 font-medium">Your Testimonial</label>
            <textarea v-model="form.text" rows="6" id="testimonialMessage" placeholder="Tell us about your experience with EduPro..."
              class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200"></textarea>
            <p v-if="errors.text" class="text-red-600 text-sm mt-1 flex items-center">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
              {{ errors.text }}
            </p>
          </div>

          <button type="submit" :disabled="loading"
            class="bg-gradient-to-r from-secondary to-primary text-white font-bold py-3 px-8 rounded-full text-lg w-full transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-secondary-color focus:ring-opacity-75 disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="!loading">Submit Testimonial</span>
            <span v-else class="flex items-center justify-center">
              <div class="loader ease-linear rounded-full border-4 border-t-4 border-white h-6 w-6 mr-2"></div>
              Submitting...
            </span>
          </button>
        </form>

        <transition name="fade">
          <div><div v-if="showSuccess"
               class="absolute inset-0 bg-green-500 bg-opacity-90 flex items-center justify-center rounded-xl z-20 flex-col p-4 text-center">
              <svg class="w-16 h-16 text-white mb-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <p class="text-white text-xl font-semibold">Testimonial Submitted Successfully!</p>
              <p class="text-white text-sm mt-2">Thank you for sharing your experience.</p>
          </div>
          <div v-if="showError"
               class="absolute inset-0 bg-red-500 bg-opacity-90 flex items-center justify-center rounded-xl z-20 flex-col p-4 text-center">
              <svg class="w-16 h-16 text-white mb-4 animate-shake" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <p class="text-white text-xl font-semibold">Error Submitting Testimonial!</p>
              <p class="text-white text-sm mt-2">Please try again later.</p>
          </div></div>
        </transition>

        <div v-if="loading"
          class="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center rounded-xl z-10">
          <div class="loader ease-linear rounded-full border-4 border-t-4 border-secondary-color h-12 w-12"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import {  serverTimestamp } from 'firebase/firestore';
import { useAppStore } from '../store/appStore';

const st  = useAppStore();

const isAuth =  computed( () => st.currentUser != null)

const form = reactive({
  name: '',
  email: '',
  field: '', // Academic background/field of study
  rating: 0,   // Star rating
  text: ''     // Testimonial message
});

const errors = reactive({
  name: '',
  field: '',
  email: '',
  rating: '',
  text: ''
});

const loading = computed( () => st.loading);
const showSuccess = ref(false);
const showError = ref(false);

const validateForm = () => {
  let isValid = true;

  // Reset errors
  Object.keys(errors).forEach(key => errors[key] = '');

  if (!form.name.trim()) {
    errors.name = 'Full name is required.';
    isValid = isAuth.value ? true : false;
  }

  if (!form.field.trim()) {
    errors.field = 'Academic background/field of study is required.';
    isValid = false;
  }

  if (!form.email.trim() ) {
        errors.email = 'Email is required.';
        isValid = isAuth.value ? true : false;
    } else if (!/\S+@\S+\.\S+/.test(form.email.value)) {
        errors.email = 'Invalid email format.';
        isValid = isAuth.value ? true : false;
    }


  if (form.rating === 0) {
    errors.rating = 'Please provide a star rating.';
    isValid = false;
  }

  if (!form.text.trim()) {
    errors.text = 'Testimonial message is required.';
    isValid = false;
  } else if (form.text.trim().length < 50) { // Minimum length for a meaningful testimonial
    errors.text = 'Testimonial must be at least 50 characters long.';
    isValid = false;
  }

  return isValid;
};

const submitTestimonial = async () => {
  if (!validateForm()) {
    showError.value = true;
    setTimeout(() => { showError.value = false; }, 3000);
    return;
  }

  showSuccess.value = false;
  showError.value = false;

  try {
    
    const c_name = (isAuth.value == true) ? `${st.currentUser.firstName} ${st.currentUser.lastName}` : form.name;

  await st.addTestmonials({
      name: c_name,
      field: form.field,
      rating: form.rating,
      text: form.text,
      email: (isAuth.value == true) ? st.currentUser.email : form.email,
      createdAt: serverTimestamp(),
      status: 'pending' 
    })

    showSuccess.value = true;
    setTimeout(() => { showSuccess.value = false; }, 3000);

    // Reset form
    form.name = '';
    form.field = '';
    form.rating = 0;
    form.text = '';
    form.email = '';
  } catch (error) {
    console.error("Error writing testimonial to Firestore: ", error);
    showError.value = true;
    setTimeout(() => { showError.value = false; }, 3000);
  } finally {
  }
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

/* Simple loader animation */
.loader {
  border-top-color: var(--color-secondary); /* Use your theme color for the loader */
  animation: spin 1s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Fade transition for success/error messages */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Shake animation for error messages */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.animate-shake {
  animation: shake 0.8s cubic-bezier(.36,.07,.19,.97) both;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  perspective: 1000px;
}
</style>