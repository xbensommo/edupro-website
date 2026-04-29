// src/router/index.js
/** @file src/router/index.js */

import {
  createEnterpriseRoutes,
  createLazyHelper,
} from '@/packages'
import { publicRoutes } from './routes/publicRoutes'
import { services } from '@/data/serviceData.js'

const appRouterSettings = {
  appName: 'Edupro Learning & Innovation Center',
  googleAnalyticsId: import.meta.env.VITE_GA_MEASUREMENT_ID,
}

const lazy = createLazyHelper((view, dir) => {
  return dir
    ? import(`@/views/${dir}/${view}.vue`)
    : import(`@/views/${view}.vue`)
})

/**
 * Static public pages known at build time.
 */
const staticRoutes = [
  '/',
  '/booking',
  '/our-legacy',
  '/vacancies',
  '/products',
  '/about',
  '/reviews',
  '/services',
  '/privacy-policy',
]

/**
 * Dynamic service routes generated from local JSON source.
 */
const serviceRoutes = Object.keys(services ?? {}).map(
  (slug) => `/services/${slug}`,
)

/**
 * Final prerender route list for Vite SSG.
 * Dedupe included in case aliases overlap later.
 * @returns {string[]}
 */
export function getPrerenderRoutes() {
  return [...new Set([...staticRoutes, ...serviceRoutes])]
}


/**
 * Shared router scroll behavior.
 * @param {import('vue-router').RouteLocationNormalized} to
 * @param {import('vue-router').RouteLocationNormalized} from
 * @param {import('vue-router').RouterScrollBehavior['savedPosition']} savedPosition
 * @returns {import('vue-router').RouterScrollBehaviorReturn}
 */
export function scrollBehavior(to, from, savedPosition) {
  if (savedPosition) return savedPosition

  if (to.hash) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          el: to.hash,
          behavior: 'smooth',
        })
      }, 300)
    })
  }

  return {
    left: 0,
    top: 0,
    behavior: 'smooth',
  }
}

/**
 * Shared router settings so main.js can install guards
 * with the same app name / GA config.
 */
export { appRouterSettings }

/**
 * Route records for Vite SSG.
 */
export const routes = createEnterpriseRoutes({
  routes: [
    publicRoutes(lazy),
  ],
  settings: appRouterSettings,
  viewLoader: (name) => lazy(name, 'errors'),
})