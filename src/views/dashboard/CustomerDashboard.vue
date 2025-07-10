<template>
  <div>
    <div class="overlay" v-if="sidebarActive" @click="closeSidebar"></div>

    <div class="hamburger" @click="toggleSidebar">
      <i class="fas fa-bars text-xl text-primary"></i>
      <span class="sr-only"></span>
    </div>

    <div class="sidebar" :class="{ active: sidebarActive }">
      <div class="p-6 border-b border-gray-200">
        <h1 class="text-2xl font-bold text-accent-color">EduPro</h1>
        <p class="text-sm text-gray-500 mt-1">Client Management System</p>
      </div>

      <div class="py-4">
        <router-link to="/users/panel/" class="nav-item" :class="{ active: $route.path === '/users/panel' }">
          <i class="fas fa-th-large"></i>
          <span>Dashboard</span>
        </router-link>
        <router-link to="/users/panel/submit-work" class="nav-item"
          :class="{ active: $route.path === '/users/panel/submit-work' }">
          <i class="fas fa-upload"></i>
          <span>Submit Work</span>
        </router-link>

        <router-link to="/users/panel/rate-us" class="nav-item"
          :class="{ active: $route.path === '/users/panel/rate-us' }">
          <i class="fas fa-upload"></i>
          <span>Rate Us</span>
        </router-link>

        <router-link to="/users/panel/my-submissions" class="nav-item"
          :class="{ active: $route.path === '/users/panel/my-submissions' }">
          <i class="fas fa-folder"></i>
          <span>My Submissions</span>
        </router-link>
        <button @click="handleLogout" class="nav-item w-full" :class="{ active: $route.path === '/' }">
          <i class="fas fa-folder"></i>
          <span>Log out</span>
        </button>
        
        <!--  <router-link to="/users/panel/settings" class="nav-item"
          :class="{ active: $route.path === '/users/panel/settings' }">
          <i class="fas fa-cog"></i>
          <span>Settings</span>
        </router-link> -->
      </div>

      <div class="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200">
        <div class="flex items-center">
          <div class="w-10 h-10 rounded-full bg-primary-color flex items-center justify-center text-white">
            <span class="font-semibold">JS</span>
          </div>
          <div class="ml-3">
            <p class="font-medium">{{ auth.currentUser.firstName.charAt(0).toUpperCase() +
              auth.currentUser.lastName.slice(1) }} {{ auth.currentUser.lastName.charAt(0).toUpperCase() +
                auth.currentUser.lastName.slice(1) }}</p>
            <p class="text-xs text-gray-500">CLIENT</p>
          </div>
        </div>
      </div>
    </div>

    <div class="content">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-accent-color">{{ currentRouteTitle }}</h1>
        <div class="flex items-center">
          <!-- <div class="relative mr-4">
            <i class="fas fa-bell text-xl text-gray-500 cursor-pointer hover:text-primary-color transition-colors"></i>
            <div class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <span class="text-white text-xs">3</span>
            </div>
          </div> -->
          <router-link to="/users/panel/submit-work" class="btn-primary">
            <i class="fas fa-plus mr-2"></i> New Submission
          </router-link>
        </div>
      </div>

      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAppStore } from '@/store/appStore';
import "@/assets/customer.css";

const route = useRoute();
const router = useRouter();
const auth = useAppStore();
const sidebarActive = ref(false);
const currentRouteTitle = computed(() => {
  const routeName = route.name || '';
  return routeName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
});

const toggleSidebar = () => {
  sidebarActive.value = !sidebarActive.value;
};

const closeSidebar = () => {
  sidebarActive.value = false;
};

const handleResize = () => {
  if (window.innerWidth >= 1024) {
    sidebarActive.value = false;
  }
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
  handleResize(); // Initial check
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});


const handleLogout = async () => {
  await auth.logout();
  window.location.href = "/login"
};
</script>
