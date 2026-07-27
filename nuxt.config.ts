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