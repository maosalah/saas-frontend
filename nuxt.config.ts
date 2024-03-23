// https://nuxt.com/docs/api/configuration/nuxt-config
// import config from './vuestic.config.js'

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      link: [
        {
          rel: "preconnect",
          href: "https://fonts.bunny.net",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap",
          crossorigin: "",
        },
      ],
    },
  },
  runtimeConfig: {
    public: {
      BACKEND_URL: "",
    },
  },

  router: {
    middleware: ["init.global"],
  },

  modules: ["@pinia/nuxt", "@vuestic/nuxt", '@nuxtjs/i18n'],
  i18n: {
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
    defaultLocale: 'en'
  },
  pinia: {
    autoImports: ["defineStore", ["defineStore", "definePiniaStore"]],
  },
  vuestic: {
    config: {

      // colors: config.colors,

      // Config here
      // colors: config,
      colors: {
        light: {
          primary: "#154EC1",
          secondary: "#767C88",
          success: "#3D9209",
          info: "#158DE3",
          danger: "#E42222",
          warning: "#FFD43A",
          backgroundPrimary: "#f6f6f6",
          backgroundSecondary: "#FFFFFF",
          backgroundElement: "#ECF0F1",
          backgroundBorder: "#DEE5F2",
          textPrimary: "#262824",
          textInverted: "#FFFFFF",
          shadow: "rgba(0, 0, 0, 0.12)",
          focus: "#49A8FF",
          transparent: "rgba(0, 0, 0, 0)",
        },
        dark: {
          primary: "#f347ff",
          secondary: "#a86200",
          success: "#66BE33",
          info: "#3EAAF8",
          danger: "#F34030",
          warning: "#FFD952",
          backgroundPrimary: "#050A10",
          backgroundSecondary: "#1F262F",
          backgroundElement: "#131A22",
          backgroundBorder: "#3D4C58",
          textPrimary: "#F1F1F1",
          textInverted: "#0B121A",
          shadow: "rgba(255, 255, 255, 0.12)",
          focus: "#49A8FF",
          transparent: "rgba(0, 0, 0, 0)",
        },
      },
    },
  },
  imports: {
    dirs: ["stores"],
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
