import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: false,
  css: ['~/assets/css/main.css', 'aos/dist/aos.css'],
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        strict: false,
      },
    },
  },
  app: {
    head: {
      title: 'روم ستور | Room Store — باني الأوضة التفاعلي',
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'روم ستور — معرض أثاث عصري وباني أوضة تفاعلي ثلاثي الأبعاد لتصميم غرفتك بالقطع والألوان التي تناسب ذوقك.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'روم ستور | Room Store' },
        { property: 'og:url', content: 'https://room-store-beta.vercel.app/' },
        { property: 'og:title', content: 'روم ستور | Room Store — باني الأوضة التفاعلي' },
        {
          property: 'og:description',
          content:
            'روم ستور — معرض أثاث عصري وباني أوضة تفاعلي ثلاثي الأبعاد لتصميم غرفتك بالقطع والألوان التي تناسب ذوقك.',
        },
        { property: 'og:image', content: 'https://room-store-beta.vercel.app/images/og-logo.jpg' },
        { property: 'og:image:secure_url', content: 'https://room-store-beta.vercel.app/images/og-logo.jpg' },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Room Store — Furniture & More' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'روم ستور | Room Store — باني الأوضة التفاعلي' },
        {
          name: 'twitter:description',
          content:
            'روم ستور — معرض أثاث عصري وباني أوضة تفاعلي ثلاثي الأبعاد لتصميم غرفتك بالقطع والألوان التي تناسب ذوقك.',
        },
        { name: 'twitter:image', content: 'https://room-store-beta.vercel.app/images/og-logo.jpg' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap',
        },
      ],
      script: [
        {
          innerHTML: `(function(){try{var t=localStorage.getItem('roomstore-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}var l=localStorage.getItem('roomstore-locale');if(l==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr';}else{document.documentElement.lang='ar';document.documentElement.dir='rtl';}}catch(e){}})();`,
        },
      ],
    },
  },
})
