import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  ssr: false,

  css: ['~/assets/css/tailwind.css'],

  vite: {
    plugins: [tailwindcss()],
  },
})