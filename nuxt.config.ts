// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  components: true,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ["pruvious"],
  telemetry: false,
  pruvious: {
    jwt: {
      secretKey: "bMnbI6SJJBhG5aZLeZUVOGUnSFBUWfpiNB9d_McE-8w79oHkwHK5lNPgaqDe6-VZ"
    }
  },
  nitro: {
    preset: "azure"
  }
})