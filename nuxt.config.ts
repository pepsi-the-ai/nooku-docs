export default defineNuxtConfig({
  extends: ['@nuxt-themes/docus'],
  devtools: { enabled: true },
  modules: ['@nuxt/image'],
  
  image: {
    quality: 80,
    format: ['webp', 'jpg', 'png']
  },
  
  content: {
    documentDriven: false,
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark'
      },
      preload: ['vue', 'ts', 'js', 'json', 'css', 'html', 'bash']
    },
    navigation: {
      fields: ['icon', 'title']
    }
  },
  
  app: {
    head: {
      titleTemplate: '%s - Nooku Docs',
      meta: [
        { name: 'description', content: 'Documentation for Nooku - The low-code platform for building Nuxt applications' }
      ]
    }
  },
  
  routeRules: {
    '/': { prerender: true }
  },
  
  nitro: {
    prerender: {
      routes: ['/sitemap.xml']
    }
  },
  
  compatibilityDate: '2026-03-29'
})
