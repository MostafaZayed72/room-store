<template>
  <footer class="border-t border-[#E5DDD0] dark:border-[#2C2620] bg-[#F1ECE4] dark:bg-[#100E0C] py-10 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div
          class="w-9 h-9 rounded-lg bg-[#2A221B] dark:bg-[#D5B173] text-[#F8F5F0] dark:text-[#141210] flex items-center justify-center font-bold text-sm"
        >
          RS
        </div>
        <span class="font-semibold text-[#1E1B18] dark:text-[#F4EFE8]">
          {{ t('brand.name') }}
        </span>
      </div>

      <p class="text-xs sm:text-sm text-[#6E6358] dark:text-[#9A8F83] text-center">
        {{ t('common.footerRights') }}
      </p>

      <div class="flex items-center gap-5 text-sm">
        <NuxtLink
          to="/"
          class="text-[#5A5046] dark:text-[#BEB3A7] hover:text-[#9A6B3B] dark:hover:text-[#D5B173] transition-colors"
        >
          {{ t('nav.home') }}
        </NuxtLink>
        <NuxtLink
          to="/builder"
          class="text-[#5A5046] dark:text-[#BEB3A7] hover:text-[#9A6B3B] dark:hover:text-[#D5B173] transition-colors"
        >
          {{ t('nav.builder') }}
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>
