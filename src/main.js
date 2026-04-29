// src/main.js
/** @file src/main.js */

import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'
import App from './App.vue'
import {
  routes,
  getPrerenderRoutes,
  appRouterSettings, scrollBehavior
} from '@/router'
import { installEnterpriseRouterGuards } from '@/packages'
import { permissionDirective } from './directives/permission'
import './main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

export const createApp = ViteSSG(
  App,
  { routes, scrollBehavior },
  ({ app, router }) => {
    const pinia = createPinia()

    app.use(pinia)
    app.directive('permission', permissionDirective)

    installEnterpriseRouterGuards(router, {
      settings: appRouterSettings,
      adapters: {
        loading(store, isLoading) {
          if (store && 'isLoading' in store) {
            store.isLoading = isLoading
          }
        },
      },
    })

    /**
     * Vue runtime error handler.
     * Client only because redirecting to /500 is browser behavior.
     */
    app.config.errorHandler = () => {
      if (!import.meta.env.SSR) {
        router.push({
          name: '500',
          query: {
            message: 'Application Crash',
            reason: 'A critical rendering error occurred.',
          },
        })
      }
    }

    /**
     * Global unhandled promise rejection handler.
     * Client only.
     */
    if (!import.meta.env.SSR) {
      window.addEventListener('unhandledrejection', () => {
        router.push({
          name: '500',
          query: {
            message: 'Server Error',
            reason: 'Our systems are experiencing a technical issue.',
          },
        })
      })
    }
  },
)

/**
 * Routes to prerender at build time.
 */
export async function includedRoutes() {
  return getPrerenderRoutes()
}