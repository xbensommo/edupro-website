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

            <!-- Navigation Tabs -->
            <!-- <div class="max-w-4xl mx-auto mb-8">
                <div class="flex justify-center">
                    <div class="inline-flex rounded-md shadow-sm" role="group">
                        <button @click="activeTab = 'login'" :class="[
                  'px-6 py-3 text-sm font-medium rounded-l-lg focus:z-10 focus:outline-none',
                  activeTab === 'login' 
                      ? 'bg-[#825E3F] text-white dark:bg-navy-light' 
                    : 'bg-white dark:bg-navy-dark text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-light/20'
                ]">
                            Login
                        </button>
                        <button @click="activeTab = 'forgot'" :class="[
                  'px-6 py-3 text-sm font-medium rounded-r-lg focus:z-10 focus:outline-none',
                  activeTab === 'forgot' 
                      ? 'bg-[#825E3F] text-white dark:bg-navy-light' 
                    : 'bg-white dark:bg-navy-dark text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-light/20'
                ]">
                            Forgot Password
                        </button>
                    </div>
                </div>
            </div> -->

            <!-- Forgot Password Form -->
            <div class="max-w-4xl mx-auto form-appear">
                <!-- ... Forgot Password Steps ... -->
                <div class="relative">
                    <div
                        class="absolute inset-0 bg-gradient-to-br from-pastelBlue-light/30 to-navy-light/30 dark:from-navy-light/30 dark:to-navy-dark/50 rounded-2xl transform -rotate-1 scale-[1.02] z-0">
                    </div>
                    <div class="glass rounded-xl p-8 md:p-12 relative z-10">
                        <!-- Step 1: Email Request Form (Default View) -->
                        <div id="forgotStep1" class="form-appear">
                            <div class="text-center mb-8">
                                <div
                                    class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#825E3F]/10 dark:bg-navy-light/20 mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        class="h-8 w-8 text-primary dark:text-pastelBlue-light" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                    </svg>
                                </div>
                                <h2
                                    class="text-3xl md:text-4xl font-bold font-playfair text-navy-dark dark:text-white mb-2">
                                    Forgot Your Password?</h2>
                                <p class="text-gray-600 dark:text-gray-300">Enter your email address and we'll send you
                                    a link to reset your password</p>
                            </div>

                            <form class="space-y-6" @submit.prevent="handleReset()">
                                <div>
                                    <label for="resetEmail"
                                        class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email
                                        Address</label>
                                    <input type="email" id="resetEmail" name="resetEmail"
                                        class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelBlue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100"
                                        placeholder="your@email.com" required v-model="emailRest">
                                </div>

                                <div>
                                    <button type="submit" id="sendResetLinkBtn"
                                        class="w-full bg-[#825E3F] hover:bg-[#825E3F]/90 dark:bg-navy-light dark:hover:bg-navy text-white font-medium py-3 px-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                                        <span>Send Reset Link</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20"
                                            fill="currentColor">
                                            <path
                                                d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                    </button>
                                </div>
                            </form>

                            <div class="mt-8 text-center">
                                <p class="text-gray-600 dark:text-gray-300">Remember your password?
                                    <a href="#"
                                        class="text-primary dark:text-pastelBlue-light hover:underline font-medium">Login</a>
                                </p>
                            </div>
                        </div>

                        <!-- Step 2: Email Sent Confirmation (Hidden by Default) -->
                        <div id="forgotStep2" class="hidden form-appear">
                            <div class="text-center mb-8">
                                <div
                                    class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        class="h-8 w-8 text-green-600 dark:text-green-400" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h2
                                    class="text-3xl md:text-4xl font-bold font-playfair text-navy-dark dark:text-white mb-2">
                                    Check Your Email</h2>
                                <p class="text-gray-600 dark:text-gray-300 mb-4">We've sent a password reset link to
                                    <span id="sentEmailAddress"
                                        class="font-medium text-navy-dark dark:text-white">your@email.com</span>
                                </p>
                                <p class="text-gray-600 dark:text-gray-300">Please check your inbox and follow the
                                    instructions to reset your password. The link will expire in 24 hours.</p>
                            </div>

                            <div class="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
                                <div class="flex">
                                    <div class="flex-shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            class="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none"
                                            viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div class="ml-3">
                                        <p class="text-sm text-blue-700 dark:text-blue-300">If you don't see the email,
                                            please check your spam folder or request another reset link.</p>
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-4">
                                <button type="button" id="resendLinkBtn"
                                    class="w-full bg-white hover:bg-gray-100 dark:bg-transparent dark:hover:bg-white/5 text-gray-800 dark:text-gray-200 font-medium py-3 px-4 rounded-lg border border-gray-300 dark:border-gray-600 transition duration-300 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20"
                                        fill="currentColor">
                                        <path fill-rule="evenodd"
                                            d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                                            clip-rule="evenodd" />
                                    </svg>
                                    <span>Resend Reset Link</span>
                                </button>

                                <button type="button" id="backToLoginBtn"
                                    class="w-full bg-[#825E3F] hover:bg-[#825E3F]/90 dark:bg-navy-light dark:hover:bg-navy text-white font-medium py-3 px-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                                    <span>Back to Login</span>
                                </button>
                            </div>
                        </div>

                        <!-- Step 3: Reset Password Form (Hidden by Default) -->
                        <div id="forgotStep3" class="hidden form-appear">
                            <div class="text-center mb-8">
                                <div
                                    class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#825E3F]/10 dark:bg-navy-light/20 mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        class="h-8 w-8 text-primary dark:text-pastelBlue-light" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <h2
                                    class="text-3xl md:text-4xl font-bold font-playfair text-navy-dark dark:text-white mb-2">
                                    Reset Your Password</h2>
                                <p class="text-gray-600 dark:text-gray-300">Create a new password for your account</p>
                            </div>

                            <form class="space-y-6">
                                <div>
                                    <label for="newPassword"
                                        class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New
                                        Password</label>
                                    <div class="relative">
                                        <input type="password" id="newPassword" name="newPassword"
                                            class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelBlue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100"
                                            placeholder="••••••••" required>
                                        <button type="button" id="toggleNewPassword"
                                            class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                                                viewBox="0 0 24 24" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="mt-2">
                                        <div class="text-xs text-gray-500 dark:text-gray-400">Password must contain:
                                        </div>
                                        <ul class="mt-1 grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                                            <li class="flex items-center text-gray-500 dark:text-gray-400"
                                                id="resetMinLength">
                                                <svg xmlns="http://www.w3.org/2000/svg"
                                                    class="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24"
                                                    stroke="currentColor">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                At least 8 characters
                                            </li>
                                            <li class="flex items-center text-gray-500 dark:text-gray-400"
                                                id="resetHasUppercase">
                                                <svg xmlns="http://www.w3.org/2000/svg"
                                                    class="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24"
                                                    stroke="currentColor">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Uppercase letter
                                            </li>
                                            <li class="flex items-center text-gray-500 dark:text-gray-400"
                                                id="resetHasNumber">
                                                <svg xmlns="http://www.w3.org/2000/svg"
                                                    class="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24"
                                                    stroke="currentColor">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Number
                                            </li>
                                            <li class="flex items-center text-gray-500 dark:text-gray-400"
                                                id="resetHasSpecial">
                                                <svg xmlns="http://www.w3.org/2000/svg"
                                                    class="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24"
                                                    stroke="currentColor">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Special character
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div>
                                    <label for="confirmNewPassword"
                                        class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm
                                        New Password</label>
                                    <div class="relative">
                                        <input type="password" id="confirmNewPassword" name="confirmNewPassword"
                                            class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-primary dark:focus:border-pastelBlue-light bg-white dark:bg-navy-dark/50 text-gray-900 dark:text-gray-100"
                                            placeholder="••••••••" required>
                                        <button type="button" id="toggleConfirmNewPassword"
                                            class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                                                viewBox="0 0 24 24" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </button>
                                    </div>
                                    <p id="passwordMatchMessage" class="mt-1 text-xs hidden"></p>
                                </div>

                                <div>
                                    <button type="button" id="resetPasswordBtn"
                                        class="w-full bg-[#825E3F] hover:bg-[#825E3F]/90 dark:bg-navy-light dark:hover:bg-navy text-white font-medium py-3 px-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                                        <span>Reset Password</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20"
                                            fill="currentColor">
                                            <path fill-rule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </form>
                        </div>

                        <!-- Step 4: Reset Success (Hidden by Default) -->
                        <div id="forgotStep4" class="hidden form-appear">
                            <div class="text-center mb-8">
                                <div
                                    class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        class="h-8 w-8 text-green-600 dark:text-green-400" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h2
                                    class="text-3xl md:text-4xl font-bold font-playfair text-navy-dark dark:text-white mb-2">
                                    Password Reset Successful!</h2>
                                <p class="text-gray-600 dark:text-gray-300 mb-6">Your password has been successfully
                                    reset. You can now log in with your new password.</p>

                                <button type="button" id="goToLoginBtn"
                                    class="w-full bg-[#825E3F] hover:bg-[#825E3F]/90 dark:bg-navy-light dark:hover:bg-navy text-white font-medium py-3 px-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center">
                                    <span>Go to Login</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20"
                                        fill="currentColor">
                                        <path fill-rule="evenodd"
                                            d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                                            clip-rule="evenodd" />
                                    </svg>
                                </button>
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
  
  // Password Visibility
  const showPassword = ref(false)
  const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
  }
  
  
  
const currentView = ref('loading')
const user = ref(null)
const emailRest = ref('')
const successMessage = ref('')
const errorMessage = ref('')
const loading = ref(false)

const handleReset = async () => {
  successMessage.value = "";
  await auth.resetPassword(emailRest.value);
  if (!auth.error) {
    successMessage.value = "Check your email for a password reset link.";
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