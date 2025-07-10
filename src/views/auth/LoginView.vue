<template>
    <div
        class="bg-gray-50 dark:bg-navy-dark text-gray-800 dark:text-gray-100 font-inter min-h-screen bg-pattern transition-colors duration-300">
        <!-- Dark Mode Toggle -->
        <div class="absolute top-4 right-4 z-50">
            <button @click="toggleDarkMode"
                class="p-2 rounded-full bg-white dark:bg-navy-dark shadow-md dark:shadow-navy-light/10">
                <svg v-if="!isDark" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-navy-dark" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pastelBlue-light" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
            </button>
        </div>

        <div class="container mx-auto px-4 py-8 md:py-16">
            <!-- Logo and Branding -->

            <div class="flex justify-center mb-8">
                <div class="flex flex-col items-center">
                    <div class="flex items-center mb-2">
                        <img src="../../assets/logo.png" class="w-68 h-auto relative">
                    </div>
                </div>
            </div>

            <!-- Login Form -->
            <div v-if="activeTab === 'login'" class="max-w-4xl mx-auto form-appear">
                <div class="relative">
                    <!-- Login Form (Default View) -->
                    <div id="loginForm" class="relative">
                        <div
                            class="absolute inset-0 bg-gradient-to-br from-pastelBlue-light/30 to-navy-light/30 dark:from-navy-light/30 dark:to-navy-dark/50 rounded-2xl transform -rotate-1 scale-[1.02] z-0">
                        </div>
                        <div class="glass rounded-xl p-8 md:p-12 relative z-10">
                            <div class="text-center mb-8">
                                <h2
                                    class="text-3xl md:text-4xl font-bold font-playfair text-navy-dark dark:text-white mb-2">
                                    Welcome Back</h2>
                                <p class="text-gray-600 dark:text-gray-300">Login to your dashboard to continue your
                                    academic journey</p>
                            </div>

                            <form class="space-y-6" @submit.prevent="loginUser()">
                                <div>
                                    <label for="email"
                                        class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email
                                        Address</label>
                                    <input type="email" id="email" name="email" v-model="loginEmail"
                                        class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelBlue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100"
                                        placeholder="your@email.com" required>
                                </div>

                                <div>
                                    <div class="flex items-center justify-between mb-1">
                                        <label for="password"
                                            class="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                                        <button type="button"
                                            class="text-sm text-primary dark:text-pastelBlue-light hover:underline focus:outline-none">Forgot
                                            Password?</button>
                                    </div>
                                    <input type="password" id="password" name="password" v-model="loginPassword"
                                        class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelBlue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100"
                                        placeholder="••••••••" required>
                                </div>

                                <div class="flex items-center">
                                    <input id="remember-me" name="remember-me" type="checkbox"
                                        class="h-4 w-4 text-primary dark:text-pastelBlue-light focus:ring-primary dark:focus:ring-pastelBlue-light border-gray-300 dark:border-gray-600 rounded">
                                    <label for="remember-me"
                                        class="ml-2 block text-sm text-gray-700 dark:text-gray-300">Remember me</label>
                                </div>

                                <div>
                                    <button type="submit" id="loginButton"
                                        class="w-full bg-[#825E3F] hover:bg-[#825E3F]/90 dark:bg-navy-light dark:hover:bg-navy text-white font-medium py-3 px-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                                        <span>Login to Your Dashboard</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20"
                                            fill="currentColor">
                                            <path fill-rule="evenodd"
                                                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                                <div v-if="error" class="mt-4 text-status-danger ">{{ error }}</div>
                            </form>
                            <!-- Loading Overlay -->
                        <div v-if="loading"
                            class="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg z-10">
                            <div class="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12">
                            </div>
                        </div>
                            <div class="mt-8 text-center">
                                <p class="text-gray-600 dark:text-gray-300">Don't have an account?
                                    <router-link id="" to="/new/signup"
                                        class="text-primary dark:text-pastelBlue-light hover:underline font-medium">Register
                                        Now</router-link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>
  
  <script setup>
import { ref, onMounted, computed, watchEffect } from 'vue'
import { RouterLink , useRouter} from 'vue-router'
  
import { useAppStore } from "../../store/appStore";

const auth = useAppStore();
const router = useRouter();
  
  // Dark Mode
  const isDark = ref(false)
  watchEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDark.value)
      localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    }
  })
  
  // Initialize dark mode
  if (typeof window !== 'undefined') {
    isDark.value = localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  }
  
  const toggleDarkMode = () => {
    isDark.value = !isDark.value
  }
  
  // Tabs
  const activeTab = ref('login')
  
  // Password Visibility
  const showPassword = ref(false)
  const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
  }
  
const loginEmail = ref('')
const loginPassword = ref('')
const error = computed( () => auth.error)
const loading = computed( () => auth.loading)

const loginUser = async () => {
  try{
        await auth.login(loginEmail.value, loginPassword.value);
    if (!auth.error) {
        router.push("/users/panel?user=" + auth.currentUser.uid);
    }
  }catch(err){

  }
};

  </script>
  
  <style>
  .glass {
      background: rgba(255, 255, 255, 0.25);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.18);
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
  }

  .dark .glass {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .bg-pattern {
      background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23825E3F' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }

  .dark .bg-pattern {
      background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23825E3F' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }

  input:focus,
  select:focus {
      box-shadow: 0 0 0 3px rgba(130, 94, 63, 0.2);
  }

  .dark input:focus,
  .dark select:focus {
      box-shadow: 0 0 0 3px rgba(153, 204, 255, 0.2);
  }

  .progress-step {
      transition: all 0.3s ease;
  }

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
          box-shadow: 0 0 0 0 rgba(153, 204, 255, 0.7);
      }

      70% {
          box-shadow: 0 0 0 10px rgba(153, 204, 255, 0);
      }

      100% {
          box-shadow: 0 0 0 0 rgba(153, 204, 255, 0);
      }
  }
  
</style>