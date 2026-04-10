import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/LandingPage.vue'
import { useAppStore } from "@/store/appStore";



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/review-rating',
      name: 'Reviews',
      component: () => import('@/components/TestmonialForm.vue'),
    },
    
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/LoginView.vue'),
    },
    {
      path: "/reset-password",
      name: "ResetPassword",
      component: () => import("@/views/auth//ResetPassword.vue"),
    },    
    {
      path: '/new/signup',
      name: 'signup',
      component: () => import('@/views/auth/RegisterView.vue'),
    },
    {
      path: '/users/panel',
      name: 'userPanel',
      component: () => import('@/views/dashboard/CustomerDashboard.vue'),
      meta: { requiresAuth: true },
      children:[
        {
          path:'',
          name: 'Panel',
          component: () => import('@/views/dashboard/customer/Dashboard.vue')
        },
        /**  {
          path:'/users/panel/sms',
          name: 'Messages',
          component: () => import('@/views/dashboard/customer/Messages.vue')
        }, */
        {
          path:'/users/panel/rate-us',
          name: 'Leave a testmonial',
          component: () => import('@/components/TestmonialForm.vue')
        },
        {
          path:'/users/panel/submit-work',
          name: 'Submit Work',
          component: () => import('@/views/dashboard/customer/SubmitWork.vue')
        },
        {
          path:'/users/panel/my-submissions',
          name: 'Submissions',
          component: () => import('@/views/dashboard/customer/Submissions.vue')
        },
        /**  {
          path:'/users/panel/payments',
          name: 'Payments',
          component: () => import('@/views/dashboard/customer/Payments.vue')
        } */
       /**  {
          path:'/users/panel/settings',
          name: 'Client Settings',
          component: () => import('@/views/dashboard/customer/Settings.vue')
        }, */
      ]
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/ContactUs.vue'),
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/PrivacyPolicy.vue'),
    },
    {
      path: '/terms_of_service',
      name: 'terms',
      component: () => import('@/views/TermsService.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition){
    if (savedPosition) return savedPosition
    if(to.hash) return { el: to.hash, behavior: 'smooth'}

    return {
      left:0, top: 0, behavior: 'smooth'
    }
  }
})

router.beforeEach(async (to, from, next) => {
  const auth = useAppStore();

  if (!auth.authInitialized) {
    await auth.fetchUser();
  }

  const isLoggedIn = !!auth.currentUser;
  // 🔒 Auth check for protected pages
  if (to.path.startsWith('/users') && !isLoggedIn) {
    return next('/login');
  }

  // 🚫 Prevent logged-in staff from accessing /auth
  if (isLoggedIn && to.path.startsWith('/login')) {
    return next('/users/panel');
  }

  // Role checks (only run if no OOB code guard triggered)
  /* const userRole = auth.currentUser?.role;

  if (
    (to.meta.requiresRole && userRole !== to.meta.requiresRole) ||
    (to.meta.allowedRoles && !to.meta.allowedRoles.includes(userRole))
  ) {
    return next('/unauthorized');
  } */

  // Finally allow navigation
  next();
});


export default router
