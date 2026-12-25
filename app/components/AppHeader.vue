<template>
  <header
    id="main-header"
    :class="[
      'sticky top-0 z-40 w-full transition-all duration-300 border-b',
      isScrolled
        ? 'py-2.5 bg-[#F8F5F0]/85 dark:bg-[#141210]/85 backdrop-blur-md border-[#E5DDD0]/80 dark:border-[#2C2620]/80 shadow-sm'
        : 'py-4 bg-[#F8F5F0] dark:bg-[#141210] border-transparent',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <!-- Brand -->
      <NuxtLink to="/" class="flex items-center gap-3 group shrink-0">
        <div
          class="w-10 h-10 rounded-xl bg-[#2A221B] dark:bg-[#D5B173] text-[#F8F5F0] dark:text-[#141210] flex items-center justify-center font-bold text-lg tracking-tight transition-transform duration-300 group-hover:scale-105"
        >
          RS
        </div>
        <div class="flex flex-col">
          <span class="font-bold text-lg leading-tight text-[#1E1B18] dark:text-[#F4EFE8]">
            {{ t('brand.name') }}
          </span>
          <span class="text-[11px] text-[#7A6E62] dark:text-[#A3988C] leading-tight">
            {{ t('brand.tagline') }}
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-7 text-sm font-medium">
        <NuxtLink
          to="/"
          class="text-[#4A423A] dark:text-[#CFC6BA] hover:text-[#9A6B3B] dark:hover:text-[#D5B173] transition-colors"
          active-class="!text-[#9A6B3B] dark:!text-[#D5B173] font-semibold"
        >
          {{ t('nav.home') }}
        </NuxtLink>
        <NuxtLink
          to="/#ready-rooms"
          class="text-[#4A423A] dark:text-[#CFC6BA] hover:text-[#9A6B3B] dark:hover:text-[#D5B173] transition-colors"
        >
          {{ t('nav.readyRooms') }}
        </NuxtLink>
        <NuxtLink
          to="/builder"
          class="inline-flex items-center gap-2 text-[#4A423A] dark:text-[#CFC6BA] hover:text-[#9A6B3B] dark:hover:text-[#D5B173] transition-colors"
          active-class="!text-[#9A6B3B] dark:!text-[#D5B173] font-semibold"
        >
          <span>{{ t('nav.builder') }}</span>
          <span
            v-if="selectedCount > 0"
            class="px-2 py-0.5 text-xs rounded-full bg-[#9A6B3B] dark:bg-[#D5B173] text-white dark:text-[#141210] font-semibold"
          >
            {{ selectedCount }}
          </span>
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-2 sm:gap-3">
        <!-- Language Toggle -->
        <button
          id="lang-toggle-btn"
          type="button"
          @click="toggleLocale"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#DED5C8] dark:border-[#2E2822] bg-white/70 dark:bg-[#1E1A17] text-[#2A221B] dark:text-[#EAE3D8] hover:border-[#9A6B3B] dark:hover:border-[#D5B173] transition-colors cursor-pointer"
          :aria-label="t('common.switchLang')"
        >
          <Languages class="w-4 h-4 text-[#9A6B3B] dark:text-[#D5B173]" />
          <span>{{ t('common.switchLang') }}</span>
        </button>

        <!-- Theme Toggle -->
        <button
          id="theme-toggle-btn"
          type="button"
          @click="toggleTheme"
          class="p-2.5 rounded-xl border border-[#DED5C8] dark:border-[#2E2822] bg-white/70 dark:bg-[#1E1A17] text-[#2A221B] dark:text-[#EAE3D8] hover:border-[#9A6B3B] dark:hover:border-[#D5B173] transition-colors cursor-pointer"
          :aria-label="isDark ? t('common.lightMode') : t('common.darkMode')"
          :title="isDark ? t('common.lightMode') : t('common.darkMode')"
        >
          <Sun v-if="isDark" class="w-4 h-4 text-[#D5B173]" />
          <Moon v-else class="w-4 h-4 text-[#6E4730]" />
        </button>

        <!-- Mobile Menu Button -->
        <button
          id="mobile-menu-btn"
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="md:hidden p-2.5 rounded-xl border border-[#DED5C8] dark:border-[#2E2822] bg-white/70 dark:bg-[#1E1A17] text-[#2A221B] dark:text-[#EAE3D8] cursor-pointer"
          aria-label="Toggle Menu"
        >
          <X v-if="mobileOpen" class="w-4 h-4" />
          <Menu v-else class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Mobile Nav Drawer -->
    <div
      v-if="mobileOpen"
      class="md:hidden border-t border-[#E5DDD0] dark:border-[#2C2620] bg-[#F8F5F0]/95 dark:bg-[#141210]/95 backdrop-blur-md px-4 py-4 space-y-2"
    >
      <NuxtLink
        to="/"
        @click="mobileOpen = false"
        class="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#2A221B] dark:text-[#EAE3D8] hover:bg-[#EDE6DA] dark:hover:bg-[#221D19]"
      >
        {{ t('nav.home') }}
      </NuxtLink>
      <NuxtLink
        to="/#ready-rooms"
        @click="mobileOpen = false"
        class="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#2A221B] dark:text-[#EAE3D8] hover:bg-[#EDE6DA] dark:hover:bg-[#221D19]"
      >
        {{ t('nav.readyRooms') }}
      </NuxtLink>
      <NuxtLink
        to="/builder"
        @click="mobileOpen = false"
        class="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-[#2A221B] dark:text-[#EAE3D8] hover:bg-[#EDE6DA] dark:hover:bg-[#221D19]"
      >
        <span>{{ t('nav.builder') }}</span>
        <span
          v-if="selectedCount > 0"
          class="px-2 py-0.5 text-xs rounded-full bg-[#9A6B3B] dark:bg-[#D5B173] text-white dark:text-[#141210] font-semibold"
        >
          {{ selectedCount }}
        </span>
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Languages, Sun, Moon, Menu, X } from 'lucide-vue-next'

const { t, toggleLocale } = useI18n()
const { isDark, toggleTheme } = useTheme()
const { selectedCount } = useRoomBuilder()

const isScrolled = ref(false)
const mobileOpen = ref(false)

const onScroll = () => {
  isScrolled.value = window.scrollY > 24
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
