<template>
  <div class="min-h-screen flex flex-col bg-[#F8F5F0] dark:bg-[#141210] text-[#1E1B18] dark:text-[#F4EFE8] transition-colors duration-300">
    <AppHeader />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <AppFooter />
    <FloatingControls />
  </div>
</template>

<script setup lang="ts">
import AOS from 'aos'

const { locale, applyLocaleToDom } = useI18n()
const { initTheme } = useTheme()
const route = useRoute()

onMounted(() => {
  initTheme()
  applyLocaleToDom(locale.value)
})

watch(
  () => route.fullPath,
  () => {
    nextTick(() => {
      AOS.refresh()
    })
  },
)
</script>
