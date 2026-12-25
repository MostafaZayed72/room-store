import AOS from 'aos'

export default defineNuxtPlugin(() => {
  if (import.meta.client) {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 40,
    })
  }
})
