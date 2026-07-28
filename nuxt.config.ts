// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/google-fonts', '@nuxtjs/tailwindcss','pruvious'],
  telemetry: false,
  googleFonts: {
    families: {
      Lato: {
        wght: [400, 700],
        ital: [400, 700],
      },
      Poppins: [500],
    },
  },
  pruvious: {
    language: {
      // List of supported languages in the CMS
      supported: [
        { code: 'en', name: 'English' },
        { code: 'zh', name: '中文' },
      ],

      // Default language
      primary: 'en',

      // Whether to prefix the primary language in the URL
      prefixPrimary: false,

      // The local storage key to store the active language
      localStorageKey: 'language',
    },
    jwt: {
      secretKey: "bMnbI6SJJBhG5aZLeZUVOGUnSFBUWfpiNB9d_McE-8w79oHkwHK5lNPgaqDe6-VZ"
    },
    standardCollections: {
      pages: false,
    },
  },
  nitro: {
    preset: "azure"
  }
})