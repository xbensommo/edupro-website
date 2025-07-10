<template>
   
  </template>
  
  <script>
  import { ref, computed, watch } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  
  export default {
    setup() {
      const router = useRouter()
      const route = useRoute()
      const isSidebarActive = ref(false)
      
      // Get navigation routes from router
      const navigationRoutes = computed(() => {
        return router.options.routes[0].children
      })
      
      // Current route title
      const currentRouteTitle = computed(() => {
        return route.meta?.title || 'Dashboard'
      })
      
      // Handle navigation
      const handleNavClick = (navigate) => {
        navigate()
        closeSidebarOnMobile()
      }
      
      // Close sidebar on mobile
      const closeSidebarOnMobile = () => {
        if (window.innerWidth < 1024) {
          isSidebarActive.value = false
        }
      }
      
      // Toggle sidebar
      const toggleSidebar = () => {
        isSidebarActive.value = !isSidebarActive.value
      }
      
      // Close sidebar
      const closeSidebar = () => {
        isSidebarActive.value = false
      }
      
      // Handle window resize
      const handleResize = () => {
        if (window.innerWidth >= 1024) {
          isSidebarActive.value = false
        }
      }
      
      // Watch route changes to close sidebar on mobile
      watch(() => route.name, () => {
        closeSidebarOnMobile()
      })
      
      // Add event listeners
      window.addEventListener('resize', handleResize)
      handleResize() // Initial call
      
      return {
        isSidebarActive,
        navigationRoutes,
        currentRouteTitle,
        handleNavClick,
        toggleSidebar,
        closeSidebar
      }
    }
  }
  </script>
  
  <style scoped>
  /* Same styles as previous implementation */
  .app-container {
    display: flex;
    min-height: 100vh;
  }
  
  .hamburger {
    position: fixed;
    top: 20px;
    left: 20px;
    z-index: 20;
    cursor: pointer;
    display: none;
  }
  
  .sidebar {
    width: 250px;
    background-color: white;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    position: relative;
    transition: transform 0.3s ease;
    z-index: 15;
  }
  
  #overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 10;
    display: none;
  }
  
  #content {
    flex: 1;
    padding: 20px;
    margin-left: 250px;
  }
  
  .nav-item {
    padding: 12px 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: background-color 0.2s;
  }
  
  .nav-item:hover {
    background-color: #f5f5f5;
  }
  
  .nav-item.active {
    background-color: #e9f7fe;
    color: #0ea5e9;
    border-left: 3px solid #0ea5e9;
  }
  
  .nav-item i {
    width: 24px;
    margin-right: 12px;
  }
  
  /* Responsive styles */
  @media (max-width: 1023px) {
    .hamburger {
      display: block;
    }
    
    .sidebar {
      position: fixed;
      height: 100%;
      transform: translateX(-100%);
    }
    
    .sidebar.active {
      transform: translateX(0);
    }
    
    #content {
      margin-left: 0;
      padding-top: 70px;
    }
    
    #overlay {
      display: block;
    }
  }
  </style>