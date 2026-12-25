<template>
  <div
    class="fixed bottom-5 z-40 flex flex-col items-center gap-3"
    :class="isRtl ? 'left-5' : 'right-5'"
  >
    <!-- Scroll to Top with Circular Progress Ring -->
    <button
      id="scroll-top-btn"
      type="button"
      @click="scrollToTop"
      :class="[
        'relative w-12 h-12 rounded-full bg-white/90 dark:bg-[#1F1B18]/90 backdrop-blur-md shadow-lg border border-[#E2D9CC] dark:border-[#322B24] flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-105',
        showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none',
      ]"
      :aria-label="t('common.scrollTop')"
      :title="t('common.scrollTop')"
    >
      <svg class="w-12 h-12 -rotate-90 absolute inset-0" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          class="text-[#E5DDD0] dark:text-[#2E2822]"
        />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          class="text-[#9A6B3B] dark:text-[#D5B173] transition-all duration-150"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
        />
      </svg>
      <ArrowUp class="w-4 h-4 text-[#2A221B] dark:text-[#EAE3D8] relative z-10" />
    </button>

    <!-- Floating WhatsApp Button -->
    <a
      id="floating-whatsapp-btn"
      :href="buildWhatsAppUrl()"
      target="_blank"
      rel="noopener noreferrer"
      class="group relative w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-lg shadow-[#25D366]/30 flex items-center justify-center transition-all duration-300 hover:scale-105"
      :aria-label="t('common.whatsappFloat')"
      :title="t('common.whatsappFloat')"
    >
      <MessageCircle class="w-6 h-6 fill-current" />
    </a>
  </div>
</template>

<script setup lang="ts">
import { ArrowUp, MessageCircle } from 'lucide-vue-next'

const { t, isRtl } = useI18n()
const { buildWhatsAppUrl } = useRoomBuilder()

const scrollProgress = ref(0)
const showScrollTop = ref(false)
const radius = 20
const circumference = 2 * Math.PI * radius

const dashOffset = computed(() => {
  return circumference - (scrollProgress.value / 100) * circumference
})

const handleScroll = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  showScrollTop.value = scrollTop > 140
  if (docHeight > 0) {
    scrollProgress.value = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
  } else {
    scrollProgress.value = 0
  }
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
