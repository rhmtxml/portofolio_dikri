export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  modules: ['@nuxtjs/tailwindcss', 'lenis/nuxt'],
  css: ['lenis/dist/lenis.css', '~/assets/css/main.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  build: {
    transpile: ['lucide-vue-next', 'unhead']
  },
  nitro: {
    static: true,
    externals: {
      inline: ['unhead']
    }
  }
})