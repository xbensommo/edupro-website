<template>
  <div
    class="bg-gray-50 dark:bg-navy-dark text-gray-800 dark:text-gray-100 font-inter min-h-screen bg-pattern transition-colors duration-300">
    <div class="absolute top-4 right-4 z-50">
      <button @click="toggleDarkMode"
        class="p-2 rounded-full bg-white dark:bg-navy-dark shadow-md dark:shadow-navy-light/10 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-pastelblue-light">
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
      <div class="flex justify-center mb-8">
        <div class="flex flex-col items-center">
          <div class="flex items-center mb-2">
            <img src="../../assets/logo.png" alt="EduPro Logo" class="w-68 h-auto relative">
          </div>
        </div>
      </div>
      <div v-if="activeTab === 'signup'" class="max-w-4xl mx-auto form-appear">
        <div class="relative">
          <div
            class="absolute inset-0 bg-gradient-to-br from-pastelblue-light/30 to-navy-light/30 dark:from-navy-light/30 dark:to-navy-dark/50 rounded-2xl transform rotate-1 scale-[1.02] z-0">
          </div>
          <div class="glass rounded-xl p-8 md:p-12 relative z-10">
            <div class="text-center mb-8">
              <h2 class="text-3xl md:text-4xl font-bold font-playfair text-navy-dark dark:text-white mb-2">
                Create Your Account</h2>
              <p class="text-gray-600 dark:text-gray-300">Join EduPro to access premium educational
                consultancy services</p>
            </div>

            <form class="space-y-6" @submit.prevent="handleRegister()">
              <div v-if="generalError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                role="alert">
                <strong class="font-bold">Error!</strong>
                <span class="block sm:inline ml-2">{{ generalError }}</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label for="firstName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First
                    Name*</label>
                  <input type="text" id="firstName" name="firstName" v-model.trim="firstName"
                    @blur="validateField('firstName')"
                    :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100', formErrors.firstName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']"
                    placeholder="John" required>
                  <p v-if="formErrors.firstName" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.firstName }}</p>
                </div>
                <div>
                  <label for="lastName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last
                    Name*</label>
                  <input type="text" id="lastName" name="lastName" v-model.trim="lastName"
                    @blur="validateField('lastName')"
                    :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100', formErrors.lastName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']"
                    placeholder="Doe" required>
                  <p v-if="formErrors.lastName" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.lastName }}</p>
                </div>
              </div>

              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email
                  Address*</label>
                <input type="email" id="email" name="email" v-model.trim="email" @blur="validateField('email')"
                  :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100', formErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']"
                  placeholder="your@email.com" required>
                <p v-if="formErrors.email" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.email }}</p>
              </div>

              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone
                  Number</label>
                <input type="tel" id="phone" name="phone" v-model.trim="phone" @blur="validateField('phone')"
                  :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100', formErrors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']"
                  placeholder="+264 (81) 456-7890">
                <p v-if="formErrors.phone" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.phone }}</p>
              </div>

              <div>
                <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password*</label>
                <div class="relative">
                  <input :type="showPassword ? 'text' : 'password'" id="password" name="password" v-model="password"
                    @input="validateField('password')" @blur="validateField('password')"
                    :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100 pr-10', formErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']"
                    placeholder="••••••••" required>
                  <button type="button" @click="togglePasswordVisibility"
                    class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400">
                    <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                      viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064-7 9.542-7 1.26 0 2.48.243 3.618.682m3 2.811a9.003 9.003 0 01-1.555 6.435m-6.435-1.555A9.003 9.003 0 0112 3a9.002 9.002 0 015.646 2.025M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.803 2.034a1 1 0 00-.324 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.803-2.034a1 1 0 00-1.175 0l-2.803 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.324-1.118L2.207 8.72a1 1 0 01.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  </button>
                </div>
                <p v-if="formErrors.password" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.password }}</p>

                <div class="mt-2">
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-xs font-semibold" :style="{ color: passwordStrengthColor }">{{ passwordStrengthText }}</span>
                    <span class="text-xs text-gray-500 dark:text-gray-400">Strength:</span>
                  </div>
                  <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div class="h-2 rounded-full" :style="{ width: passwordStrength + '%', backgroundColor: passwordStrengthColor }"></div>
                  </div>
                  <div class="text-xs text-gray-500 dark:text-gray-400 mt-2">Password must contain:</div>
                  <ul class="mt-1 grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                    <li :class="['flex items-center', hasMinLength ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400']">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="hasMinLength ? 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' : 'M6 18L18 6M6 6l12 12'" />
                      </svg>
                      At least 8 characters
                    </li>
                    <li :class="['flex items-center', hasUppercase ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400']">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="hasUppercase ? 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' : 'M6 18L18 6M6 6l12 12'" />
                      </svg>
                      Uppercase letter
                    </li>
                    <li :class="['flex items-center', hasNumber ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400']">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="hasNumber ? 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' : 'M6 18L18 6M6 6l12 12'" />
                      </svg>
                      Number
                    </li>
                    <li :class="['flex items-center', hasSpecial ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400']">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="hasSpecial ? 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' : 'M6 18L18 6M6 6l12 12'" />
                      </svg>
                      Special character
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm
                  Password*</label>
                <input :type="showPassword ? 'text' : 'password'" id="confirmPassword" name="confirmPassword" v-model="confirmPassword"
                  @input="validateField('confirmPassword')" @blur="validateField('confirmPassword')"
                  :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100 pr-10', formErrors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']"
                  placeholder="••••••••" required>
                <p v-if="formErrors.confirmPassword" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.confirmPassword }}</p>
              </div>

              <div>
                <label for="academicLevel" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Academic
                  Level</label>
                <select id="academicLevel" name="academicLevel" v-model="academicLevel" @blur="validateField('academicLevel')"
                  :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100', formErrors.academicLevel ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']">
                  <option value="">Select your level</option>
                  <option value="high_school">High School</option>
                  <option value="undergraduate">Undergraduate</option>
                  <option value="graduate">Graduate</option>
                  <option value="postgraduate">Postgraduate</option>
                  <option value="professional">Professional</option>
                </select>
                <p v-if="formErrors.academicLevel" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.academicLevel }}</p>
              </div>

              <div>
                <label for="referralSource" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">How did you
                  hear about us?</label>
                <select id="referralSource" name="referralSource" v-model="referralSource" @blur="validateField('referralSource')"
                  :class="['w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelblue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100', formErrors.referralSource ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']">
                  <option value="">Please select</option>
                  <option value="search">Search Engine</option>
                  <option value="social">Social Media</option>
                  <option value="friend">Friend or Colleague</option>
                  <option value="university">University/School</option>
                  <option value="event">Academic Event</option>
                  <option value="other">Other</option>
                </select>
                <p v-if="formErrors.referralSource" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.referralSource }}</p>
              </div>

              <div class="flex items-start">
                <div class="flex items-center h-5">
                  <input id="terms" name="terms" type="checkbox" v-model="termsAccepted"
                    @change="validateField('terms')"
                    :class="['h-4 w-4 text-primary dark:text-pastelblue-light focus:ring-primary dark:focus:ring-pastelblue-light border-gray-300 dark:border-gray-600 rounded', formErrors.terms ? 'border-red-500' : '']">
                </div>
                <div class="ml-3 text-sm">
                  <label for="terms" class="font-medium text-gray-700 dark:text-gray-300">I agree to
                    the <a href="#"
                      class="text-primary dark:text-pastelblue-light hover:underline">Terms of
                      Service</a> and <router-link to="/privacy"
                      class="text-primary dark:text-pastelblue-light hover:underline">Privacy
                      Policy</router-link></label>
                  <p v-if="formErrors.terms" class="text-red-600 dark:text-red-400 text-xs mt-1">{{ formErrors.terms }}</p>
                </div>
              </div>

              <div>
                <button type="submit"
                  :disabled="loading || !isFormValid"
                  :class="['w-full bg-primary hover:bg-primary/90 dark:bg-navy-light dark:hover:bg-navy text-white font-medium py-3 px-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center', { 'pulse-button': !loading, 'opacity-50 cursor-not-allowed': loading || !isFormValid }]">
                  <span v-if="!loading">Create Account</span>
                  <span v-else>Creating account...</span>
                  <svg v-if="!loading" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20"
                    fill="currentColor">
                    <path fill-rule="evenodd"
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                      clip-rule="evenodd" />
                  </svg>
                  <div v-else class="loader ease-linear rounded-full border-2 border-t-2 border-gray-200 h-5 w-5 ml-2"></div>
                </button>
              </div>
              <div class="mt-8 text-center z-10">
                <p class="text-gray-600 dark:text-gray-300">Already have an account?
                  <router-link to="/login"
                    class="text-primary dark:text-pastelblue-light hover:underline font-medium">Login</router-link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch, reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAppStore } from "../../store/appStore";

const router = useRouter();
const st = useAppStore();

// --- Dark Mode ---
const isDark = ref(false)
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

// --- Form State ---
const activeTab = ref('signup'); // Controls which form is visible
const showPassword = ref(false); // For toggling password visibility

const firstName = ref('');
const lastName = ref('');
const email = ref(''); // Changed from regEmail for clarity/consistency
const phone = ref('');
const password = ref('');
const confirmPassword = ref(''); // Changed from regPassword for clarity/consistency
const academicLevel = ref('');
const referralSource = ref('');
const termsAccepted = ref(false); // Changed from terms for clarity, it's a boolean check

const loading = ref(false);
const generalError = ref(''); // For displaying general form submission errors

// --- Form Validation State ---
const formErrors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  academicLevel: '',
  referralSource: '',
  terms: ''
});

// --- Password Strength & Validation ---
const hasMinLength = computed(() => password.value.length >= 8);
const hasUppercase = computed(() => /[A-Z]/.test(password.value));
const hasNumber = computed(() => /\d/.test(password.value));
const hasSpecial = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(password.value));

const passwordStrength = computed(() => {
  let score = 0;
  if (hasMinLength.value) score += 25;
  if (hasUppercase.value) score += 25;
  if (hasNumber.value) score += 25;
  if (hasSpecial.value) score += 25;
  return score;
});

const passwordStrengthColor = computed(() => {
  if (passwordStrength.value < 50) return '#ef4444'; // red-500
  if (passwordStrength.value < 100) return '#f97316'; // orange-500
  return '#22c55e'; // green-500
});

const passwordStrengthText = computed(() => {
  if (password.value.length === 0) return '';
  if (passwordStrength.value < 50) return 'Weak';
  if (passwordStrength.value < 100) return 'Medium';
  return 'Strong';
});

const passwordsMatch = computed(() => password.value === confirmPassword.value && password.value !== '');

// --- Field Validation Logic ---
const validateField = (field) => {
  generalError.value = ''; // Clear general error when a field is interacted with
  let isValid = true;
  switch (field) {
    case 'firstName':
      if (!firstName.value.trim()) {
        formErrors.firstName = 'First Name is required.';
        isValid = false;
      } else {
        formErrors.firstName = '';
      }
      break;
    case 'lastName':
      if (!lastName.value.trim()) {
        formErrors.lastName = 'Last Name is required.';
        isValid = false;
      } else {
        formErrors.lastName = '';
      }
      break;
    case 'email':
      if (!email.value.trim()) {
        formErrors.email = 'Email Address is required.';
        isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(email.value)) {
        formErrors.email = 'Invalid email format.';
        isValid = false;
      } else {
        formErrors.email = '';
      }
      break;
    case 'phone':
        // Optional: Add phone number validation regex if desired
        formErrors.phone = ''; // Clear for now, as it's optional
        break;
    case 'password':
      if (!password.value) {
        formErrors.password = 'Password is required.';
        isValid = false;
      } else if (!hasMinLength.value || !hasUppercase.value || !hasNumber.value || !hasSpecial.value) {
        formErrors.password = 'Password does not meet all requirements.';
        isValid = false;
      } else {
        formErrors.password = '';
      }
      // Also re-validate confirm password if password changes
      if (confirmPassword.value !== '') {
          validateField('confirmPassword');
      }
      break;
    case 'confirmPassword':
      if (!confirmPassword.value) {
        formErrors.confirmPassword = 'Confirm Password is required.';
        isValid = false;
      } else if (password.value !== confirmPassword.value) {
        formErrors.confirmPassword = 'Passwords do not match.';
        isValid = false;
      } else {
        formErrors.confirmPassword = '';
      }
      break;
    case 'academicLevel':
        // Optional: If this field is required, add validation here
        formErrors.academicLevel = ''; // Clear for now, as it's optional
        break;
    case 'referralSource':
        // Optional: If this field is required, add validation here
        formErrors.referralSource = ''; // Clear for now, as it's optional
        break;
    case 'terms':
      if (!termsAccepted.value) {
        formErrors.terms = 'You must accept the Terms of Service and Privacy Policy.';
        isValid = false;
      } else {
        formErrors.terms = '';
      }
      break;
  }
  return isValid;
};

// Watch password fields to trigger validation/updates
watch(password, () => {
    // Only re-validate confirmPassword if it's already filled
    if (confirmPassword.value !== '') {
        validateField('confirmPassword');
    }
});

watch(confirmPassword, () => {
    validateField('confirmPassword');
});


// Check if the entire form is valid
const isFormValid = computed(() => {
  return (
    firstName.value.trim() !== '' && !formErrors.firstName &&
    lastName.value.trim() !== '' && !formErrors.lastName &&
    email.value.trim() !== '' && !formErrors.email &&
    password.value !== '' && !formErrors.password &&
    confirmPassword.value !== '' && !formErrors.confirmPassword &&
    passwordsMatch.value &&
    termsAccepted.value && !formErrors.terms
    // Optional fields like phone, academicLevel, referralSource don't block submission
  );
});


// --- Handle Registration ---
const handleRegister = async () => {
  generalError.value = ''; // Clear previous general errors
  let formHasErrors = false;

  // Validate all fields on submission
  for (const field in formErrors) {
    if (!validateField(field)) {
      formHasErrors = true;
    }
  }

  if (formHasErrors || !isFormValid.value) {
    generalError.value = 'Please correct the errors in the form.';
    return;
  }

  loading.value = true;
  try {
    await st.signUp(email.value, password.value, {
      firstName: firstName.value,
      lastName: lastName.value,
      phone: phone.value,
      academicLevel: academicLevel.value,
      referralSource: referralSource.value,
      role: 'client',
      createdAt: new Date()
    });

    if (!st.error) {
      window.location.href = "/users/panel"
    } else {
      generalError.value = st.error; // Display Firebase error
    }
  } catch (error) {
    console.error("Registration error:", error);
    generalError.value = "An unexpected error occurred during registration. Please try again.";
  } finally {
    loading.value = false;
  }
};

// --- Password Visibility Toggle ---
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};
</script>

<style>

/* --- General Styles --- */
.font-inter { font-family: 'Inter', sans-serif; }
.font-playfair { font-family: 'Playfair Display', serif; }

/* Custom utility for general text color, useful when switching themes */
.text-text-color { color: #333; }
.dark .text-text-color { color: #ccc; }


/* --- Loader Animation --- */
.loader {
  border-top-color: var(--color-primary); /* Use theme color for loader */
  animation: spin 1s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* --- Glassmorphism Effect --- */
.glass {
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
}

.dark .glass {
    background: rgba(15, 23, 42, 0.6); /* Using navy-dark for dark mode glass */
    border: 1px solid rgba(255, 255, 255, 0.08);
}

/* --- Background Pattern --- */
.bg-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23825E3F' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.dark .bg-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23825E3F' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

/* --- Input Focus Styles (using theme colors) --- */
input:focus,
select:focus {
    box-shadow: 0 0 0 3px var(--color-primary-focus-ring); /* A light tint of primary */
    border-color: var(--color-primary);
}

.dark input:focus,
.dark select:focus {
    box-shadow: 0 0 0 3px var(--color-pastelblue-focus-ring); /* A light tint of pastelBlue */
    border-color: var(--color-pastelblue-light);
}

/* Define focus ring colors as variables if they aren't globally in Tailwind config */
:root {
  --color-primary-focus-ring: rgba(130, 94, 63, 0.2);
  --color-pastelblue-focus-ring: rgba(153, 204, 255, 0.2);
}


/* --- Form Appearance Animation --- */
.form-appear {
  animation: formAppear 0.5s ease-out forwards;
}

@keyframes formAppear {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* --- Pulse Button Animation (for primary action) --- */
.pulse-button {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(130, 94, 63, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(130, 94, 63, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(130, 94, 63, 0);
  }
}

.dark .pulse-button {
  animation: darkPulse 2s infinite;
}

@keyframes darkPulse {
  0% {
    box-shadow: 0 0 0 0 rgba(44, 62, 80, 0.7); /* Using navy-light for dark pulse */
  }
  70% {
    box-shadow: 0 0 0 10px rgba(44, 62, 80, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(44, 62, 80, 0);
  }
}
</style>