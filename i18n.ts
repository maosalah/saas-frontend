import { createI18n } from 'vue-i18n'

export default defineNuxtPlugin(({ vueApp }) => {
  const i18n = createI18n({
    locales: [
      {
        code: 'en',
        file: 'en.json'
      },
     
      {
        code: 'br',
        file: 'br.json'
      }
    ],
    lazy: true,
    langDir: 'lang',
    defaultLocale: 'en',

    // legacy: false,
    // globalInjection: true,
    // locale: 'en',
   
  })

  vueApp.use(i18n)
})