<template>
  <section class="py-20 bg-gradient-to-br from-gray-50 to-white">
    <div class="container mx-auto px-4">
      <h1 class="playfair text-4xl md:text-5xl font-extrabold text-center mb-16 text-primary-color drop-shadow-sm">
        Get in Touch With Us
      </h1>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 items-start">
        <div class="bg-white p-8 md:p-10 rounded-xl shadow-2xl relative border border-gray-100 transform transition-transform duration-300 hover:scale-[1.01]">
          <h2 class="playfair text-3xl font-bold text-primary-color mb-8 text-center md:text-left">Send Us a Message</h2>
          <form @submit.prevent="submitForm" class="space-y-6">
            <div>
              <label for="fullName" class="block text-gray-700 lora mb-2 font-medium">Full Name</label>
              <input v-model="form.name" type="text" id="fullName" placeholder="Your full name"
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200" />
              <p v-if="errors.name" class="text-red-600 text-sm mt-1 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                {{ errors.name }}
              </p>
            </div>

            <div>
              <label for="emailAddress" class="block text-gray-700 lora mb-2 font-medium">Email Address</label>
              <input v-model="form.email" type="email" id="emailAddress" placeholder="you@example.com"
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200" />
              <p v-if="errors.email" class="text-red-600 text-sm mt-1 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                {{ errors.email }}
              </p>
            </div>

            <div>
              <label for="subject" class="block text-gray-700 lora mb-2 font-medium">Subject</label>
              <input v-model="form.subject" type="text" id="subject" placeholder="Regarding your services..."
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200" />
              <p v-if="errors.subject" class="text-red-600 text-sm mt-1 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                {{ errors.subject }}
              </p>
            </div>

            <div>
              <label for="message" class="block text-gray-700 lora mb-2 font-medium">Message</label>
              <textarea v-model="form.message" rows="6" id="message" placeholder="Type your message here..."
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-color focus:border-transparent transition-all duration-200"></textarea>
              <p v-if="errors.message" class="text-red-600 text-sm mt-1 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                {{ errors.message }}
              </p>
            </div>

            <button type="submit" :disabled="loading"
              class="bg-gradient-to-r from-secondary to-primary text-white font-bold py-3 px-8 rounded-full text-lg w-full transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-secondary-color focus:ring-opacity-75 disabled:opacity-50 disabled:cursor-not-allowed">
              <span v-if="!loading">Send Message</span>
              <span v-else class="flex items-center justify-center">
                <div class="loader ease-linear rounded-full border-4 border-t-4 border-white h-6 w-6 mr-2"></div>
                Sending...
              </span>
            </button>
          </form>

          <transition name="fade">
            <div>
              <div v-if="showSuccess"
                 class="absolute inset-0 bg-green-500 bg-opacity-90 flex items-center justify-center rounded-xl z-20 flex-col p-4 text-center">
                <svg class="w-16 h-16 text-white mb-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <p class="text-white text-xl font-semibold">Message Sent Successfully!</p>
                <p class="text-white text-sm mt-2">We'll get back to you shortly.</p>
            </div>
            <div v-if="showError"
                 class="absolute inset-0 bg-red-500 bg-opacity-90 flex items-center justify-center rounded-xl z-20 flex-col p-4 text-center">
                <svg class="w-16 h-16 text-white mb-4 animate-shake" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <p class="text-white text-xl font-semibold">Error Sending Message!</p>
                <p class="text-white text-sm mt-2">Please try again later or contact us directly.</p>
            </div>
            </div>
          </transition>

          <div v-if="loading"
            class="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center rounded-xl z-10">
            <div class="loader ease-linear rounded-full border-4 border-t-4 border-secondary-color h-12 w-12"></div>
          </div>
        </div>

        <div class="space-y-10">
          <div class="bg-white p-8 md:p-10 rounded-xl shadow-2xl border border-gray-100 transform transition-transform duration-300 hover:scale-[1.01]">
            <h3 class="playfair text-3xl font-bold mb-8 text-primary-color text-center md:text-left">Reach Out Directly</h3>
            <ul class="space-y-6 text-gray-700 lora">
              <li class="flex items-center text-lg">
                <svg class="w-6 h-6 mr-4 text-secondary-color flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                Rundu, Kavango East, Namibia
              </li>
              <li class="flex items-center text-lg">
                <svg class="w-6 h-6 mr-4 text-secondary-color flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <a href="tel:+264815661192" class="hover:text-primary-color transition-colors">+264 81 566 1192</a>
              </li>
              <li class="flex items-center text-lg">
                <svg class="w-6 h-6 mr-4 text-secondary-color flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <a href="tel:+264814489950" class="hover:text-primary-color transition-colors">+264 81 448 9950</a>
              </li>
              <li class="flex items-center text-lg">
                <svg class="w-6 h-6 mr-4 text-secondary-color flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <a href="mailto:info@eduprowriter.co" class="hover:text-primary-color transition-colors">info@eduprowriter.co</a>
              </li>
            </ul>
          </div>

          <div class="mt-4 bg-white p-2 rounded-xl shadow-2xl border border-gray-100 transform transition-transform duration-300 hover:scale-[1.01]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30327.97017684617!2d17.91572697845348!3d-17.913506140683058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1bd04018e69d74a9%3A0xc331a19b88950d60!2sRundu!5e0!3m2!1sen!2dna!4v1707297926177!5m2!1sen!2dna"
              class="w-full h-80 rounded-lg border-0" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { db } from '../firebase.js'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const errors = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const loading = ref(false);
const showSuccess = ref(false);
const showError = ref(false);

const validateForm = () => {
  let isValid = true;

  errors.name = '';
  errors.email = '';
  errors.subject = '';
  errors.message = '';

  if (!form.name.trim()) {
    errors.name = 'Full name is required.';
    isValid = false;
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required.';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Email is not valid.';
    isValid = false;
  }

  if (!form.subject.trim()) {
    errors.subject = 'Subject is required.';
    isValid = false;
  }

  if (!form.message.trim()) {
    errors.message = 'Message is required.';
    isValid = false;
  }

  return isValid;
};

const submitForm = async () => {
  if (!validateForm()) {
    showError.value = true;
    setTimeout(() => { showError.value = false; }, 3000); // Hide error after 3 seconds
    return;
  }

  loading.value = true;
  showSuccess.value = false;
  showError.value = false;

  try {
    await addDoc(collection(db, "contactMessages"), {
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
      createdAt: serverTimestamp()
    });

    showSuccess.value = true;
    setTimeout(() => { showSuccess.value = false; }, 3000); // Hide success after 3 seconds

    // Reset form
    form.name = '';
    form.email = '';
    form.subject = '';
    form.message = '';
  } catch (error) {
    console.error("Error writing to Firestore: ", error);
    showError.value = true;
    setTimeout(() => { showError.value = false; }, 3000); // Hide error after 3 seconds
  } finally {
    loading.value = false;
  }
};
</script>

---

<style scoped>
/* Simple loader animation */
.loader {
  border-top-color: var(--secondary-color); /* Use your theme color for the loader */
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

/* Custom colors (assuming you have these defined in your Tailwind config or global CSS) */
/*
:root {
    --primary-color: #YOUR_PRIMARY_COLOR;
    --secondary-color: #YOUR_SECONDARY_COLOR;
}

.text-primary-color {
    color: var(--primary-color);
}

.text-secondary-color {
    color: var(--secondary-color);
}

.from-secondary-color {
    background-image: linear-gradient(to right, var(--secondary-color), var(--primary-color));
}

.to-primary-color {
    background-image: linear-gradient(to right, var(--secondary-color), var(--primary-color));
}
*/
</style>