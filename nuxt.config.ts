export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', 'lenis/nuxt'],
  css: ['lenis/dist/lenis.css', '~/assets/css/main.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  build: {
    transpile: ['lucide-vue-next']
  },
  nitro: {
    preset: 'vercel',
    externals: {
      inline: ['lucide-vue-next']
    }
  }
})