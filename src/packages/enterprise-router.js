// src/packages/enterprise-router.js
/** @file src/packages/enterprise-router.js */

const defaults = {
  appName: 'Edupro Learning & Innovation Center',
  sensitiveRoles: [],
  googleAnalyticsId: null,
  errorRoutes: (loader) => [
    {
      path: '/400',
      name: '400',
      component: loader('400'),
      props: (route) => ({
        code: '400',
        message: route.query.message,
        description: route.query.reason,
      }),
    },
    {
      path: '/401',
      name: '401',
      component: loader('401'),
      props: (route) => ({
        code: '401',
        message: route.query.message,
        description: route.query.reason,
      }),
    },
    {
      path: '/403',
      name: '403',
      component: loader('403'),
      props: (route) => ({
        code: '403',
        message: route.query.message,
        description: route.query.reason,
      }),
    },
    {
      path: '/500',
      name: '500',
      component: loader('500'),
      props: (route) => ({
        code: '500',
        message: route.query.message,
        description: route.query.reason,
      }),
    },
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      component: loader('404'),
      props: {
        code: '404',
        message: 'Page Not Found',
      },
    },
  ],
}

function getStore(useStore) {
  try {
    return typeof useStore === 'function' ? useStore() : null
  } catch {
    return null
  }
}

function setDocumentTitle(title) {
  if (!import.meta.env.SSR && typeof document !== 'undefined') {
    document.title = title
  }
}

function buildPageTitle(to, appName) {
  const rawTitle =
    to.meta?.title ||
    (typeof to.name === 'string'
      ? to.name.replace(/([A-Z])/g, ' $1').trim()
      : '')

  return rawTitle ? `${rawTitle} | ${appName}` : appName
}

/**
 * Build route records only.
 * @param {Object} options
 * @param {Array} options.routes
 * @param {Function|null} options.viewLoader
 * @param {Object} options.settings
 * @returns {Array}
 */
export function createEnterpriseRoutes({
  routes = [],
  viewLoader = null,
  settings = {},
} = {}) {
  const config = { ...defaults, ...settings }
  const normalizedRoutes = Array.isArray(routes) ? routes : [routes]
  const allRoutes = [...normalizedRoutes]

  if (viewLoader && typeof config.errorRoutes === 'function') {
    allRoutes.push(...config.errorRoutes(viewLoader))
  }

  return allRoutes.flat(Infinity).filter(Boolean)
}

/**
 * Install reusable enterprise guards.
 * @param {import('vue-router').Router} router
 * @param {Object} options
 * @param {Function} [options.useStore]
 * @param {Object} [options.settings]
 * @param {Object} [options.adapters]
 * @returns {import('vue-router').Router}
 */
export function installEnterpriseRouterGuards(
  router,
  {
    useStore = null,
    settings = {},
    adapters = {},
  } = {},
) {
  const config = { ...defaults, ...settings }
  let navigationStartTime = 0

  router.beforeEach((to, from, next) => {
    navigationStartTime = Date.now()

    const store = getStore(useStore)

    if (typeof adapters.loading === 'function') {
      adapters.loading(store, true)
    }

    const isInitialLoad = from.matched.length === 0
    const isSameRoute =
      !isInitialLoad &&
      to.path === from.path &&
      JSON.stringify(to.query) === JSON.stringify(from.query) &&
      to.hash === from.hash

    if (isSameRoute) {
      if (typeof adapters.loading === 'function') {
        adapters.loading(store, false)
      }
      return next(false)
    }

    next()
  })

  router.afterEach((to) => {
    const store = getStore(useStore)

    if (typeof adapters.loading === 'function') {
      adapters.loading(store, false)
    }

    const title = buildPageTitle(to, config.appName)
    setDocumentTitle(title)

    const time = Date.now() - navigationStartTime
    if (time > 100 && import.meta.env.DEV) {
      console.debug(`[Perf] ${to.fullPath}: ${time}ms`)
    }

    if (
      !import.meta.env.SSR &&
      typeof window !== 'undefined' &&
      typeof window.gtag === 'function' &&
      import.meta.env.PROD &&
      config.googleAnalyticsId
    ) {
      window.gtag('config', config.googleAnalyticsId, {
        page_path: to.fullPath,
        page_title: title,
      })
    }
  })

  router.onError((error) => {
    const store = getStore(useStore)

    if (typeof adapters.loading === 'function') {
      adapters.loading(store, false)
    }

    if (
      !import.meta.env.SSR &&
      error?.message?.includes('Failed to fetch dynamically imported module')
    ) {
      const key = 'router:chunk_error'

      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, 'true')
        window.location.reload()
      }
    }
  })

  return router
}

/**
 * Helper to standardize lazy loaders.
 * @param {(view: string, dir?: string) => Promise<any>} pathResolver
 * @returns {(view: string, dir?: string) => () => Promise<any>}
 */
export function createLazyHelper(pathResolver) {
  return (view, dir) => () => pathResolver(view, dir)
}
