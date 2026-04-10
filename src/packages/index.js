/**
 * @title Enterprise Router Package
 * @description A reusable Vue Router wrapper with caching and analytics.
 * @file enterprise-router.js
 */
import { createRouter, createWebHistory } from 'vue-router'

// ============================================================================
// DEFAULT CONFIGURATION
// ============================================================================
const defaults = {
  appName: 'EduPro LIC',
  googleAnalyticsId: null,
  // Default Error Routes Generator
  errorRoutes: (loader) => [
    { path: '/400', name: '400', component: loader('400'), props: route => ({ code: '400', message: route.query.message, description: route.query.reason }) },
    { path: '/401', name: '401', component: loader('401'), props: route => ({ code: '401', message: route.query.message, description: route.query.reason }) },
    { path: '/403', name: '403', component: loader('403'), props: route => ({ code: '403', message: route.query.message, description: route.query.reason }) },
    { path: '/500', name: '500', component: loader('500'), props: route => ({ code: '500', message: route.query.message, description: route.query.reason }) },
    { path: '/:pathMatch(.*)*', name: '404', component: loader('404'), props: { code: '404', message: 'Page Not Found' } }
  ]
}

/**
 * Creates an Enterprise Router instance
 * @param {Object} options
 * @param {Array} options.routes - Your application routes
 * @param {Object} options.settings - App settings (appName, gaId, etc)
 * @param {Function} options.viewLoader - A function to load views (for default error pages)
 */
export function createEnterpriseRouter({ 
  routes = [], 
  settings = {}, 
  viewLoader = null
}) {
  const config = { ...defaults, ...settings }

  // Merge user routes with default error routes if a loader is provided
  const allRoutes = [...routes]
  if (viewLoader && config.errorRoutes) {
    allRoutes.push(...config.errorRoutes(viewLoader))
  }

  // ==========================================================================
  // ROUTER INSTANCE
  // ==========================================================================
  const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: allRoutes,

    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, behavior: 'smooth', top: 0 }
      return { top: 0, left: 0 }
    },

    stringifyQuery: (query) => {
      const parts = []
      for (const key in query) {
        if (query[key] != null) {
          parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(query[key]))}`)
        }
      }
      return parts.length ? '?' + parts.join('&') : ''
    },

    parseQuery: (query) => {
      if (!query || query === '?') return {}
      const parsed = {}
      const search = query.substring(1)
      const pairs = search.split('&')
      for (let i = 0; i < pairs.length; i++) {
        const pair = pairs[i]
        const eqIndex = pair.indexOf('=')
        if (eqIndex === -1) parsed[decodeURIComponent(pair)] = ''
        else parsed[decodeURIComponent(pair.substring(0, eqIndex))] = decodeURIComponent(pair.substring(eqIndex + 1))
      }
      return parsed
    }
  })

  // ==========================================================================
  // GUARDS
  // ==========================================================================
  let navigationStartTime = 0

  router.beforeEach(async (to, from, next) => {
    navigationStartTime = Date.now()

    // 1. DUPLICATE CHECK
    const isInitialLoad = from.matched.length === 0
    const isSameRoute = !isInitialLoad && to.path === from.path && JSON.stringify(to.query) === JSON.stringify(from.query) && from.hash === to.hash

    if (isSameRoute) {
      return next(false)
    }

    // Default Fallthrough
    next()
  })

  // ==========================================================================
  // AFTER EACH
  // ==========================================================================
  router.afterEach((to) => {
    // Timing
    const time = Date.now() - navigationStartTime
    if (time > 100 && import.meta.env.DEV) console.debug(`[Perf] ${to.path}: ${time}ms`)

    // Title
    let title = to.meta?.title || to.name?.toString().replace(/([A-Z])/g, ' $1').trim()
    document.title = title ? `${title} | ${config.appName}` : config.appName

    // Analytics
    if (window.gtag && import.meta.env.PROD && config.googleAnalyticsId) {
      window.gtag('config', config.googleAnalyticsId, {
        page_path: to.path,
        page_title: document.title
      })
    }
  })

  // ==========================================================================
  // GLOBAL ERROR RECOVERY
  // ==========================================================================
  router.onError((error) => {
    if (error.message?.includes('Failed to fetch dynamically imported module')) {
      if (!sessionStorage.getItem('router:chunk_error')) {
        sessionStorage.setItem('router:chunk_error', 'true')
        window.location.reload()
      }
    }
  })

  return router
}

/**
 * Helper to create a standardized lazy loader
 * @param {Function} pathResolver - A function that takes (view, dir) and returns the import string
 */
export const createLazyHelper = (pathResolver) => {
  return (view, dir) => () => pathResolver(view, dir)
}