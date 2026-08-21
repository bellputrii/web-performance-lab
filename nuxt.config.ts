export default defineNuxtConfig({
  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'bellputrii-project frontend performance optimalization',
      meta: [
        {
          name: 'description',
          content:
            'A personal Nuxt 3 exercise about frontend performance optimization and lazy loading for images, video, and Vue components.',
        },
        {
          name: 'theme-color',
          content: '#fffaf7',
        },
      ],
    },
  },

  nitro: {
    compressPublicAssets: true,
  },

  routeRules: {
    '/images/**': {
      headers: {
        'cache-control': 'public, max-age=31536000, immutable',
      },
    },
    '/videos/**': {
      headers: {
        'cache-control': 'public, max-age=31536000, immutable',
      },
    },
  },
})
