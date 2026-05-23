export default defineNuxtConfig({
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Royal Khalida Tours & Travels | Kashmir & Ladakh Packages from UAE',

      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Royal Khalida Tours & Travels – Premium Kashmir & Ladakh tour packages from Fujairah, UAE. Book your paradise holiday today with Zeeshan.'
        }
      ],

      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png?v=5' },

        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },

        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },

        {
          rel: 'stylesheet',
          href:
            'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap'
        }
      ]
    }
  }
})