<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Text Column -->
          <div class="lg:col-span-6 space-y-6" data-aos="fade-up">
            <p class="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#9A6B3B] dark:text-[#D5B173]">
              {{ t('hero.eyebrow') }}
            </p>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.2] tracking-tight text-[#1E1B18] dark:text-[#F4EFE8]">
              {{ t('hero.title') }}
            </h1>
            <p class="text-base sm:text-lg text-[#5C5349] dark:text-[#B8AEA2] leading-relaxed max-w-xl">
              {{ t('hero.subtitle') }}
            </p>

            <!-- CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <NuxtLink
                id="hero-builder-cta"
                to="/builder"
                class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#2A221B] hover:bg-[#3D3228] dark:bg-[#D5B173] dark:hover:bg-[#E2C28B] text-[#F8F5F0] dark:text-[#141210] font-semibold text-sm sm:text-base shadow-lg shadow-[#2A221B]/15 dark:shadow-[#D5B173]/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Box class="w-5 h-5" />
                <span>{{ t('hero.ctaPrimary') }}</span>
              </NuxtLink>

              <a
                href="#ready-rooms"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-[#D8CFC2] dark:border-[#332C25] bg-white/70 dark:bg-[#1C1815] hover:border-[#9A6B3B] dark:hover:border-[#D5B173] text-[#2A221B] dark:text-[#EAE3D8] font-semibold text-sm sm:text-base transition-all duration-300"
              >
                <span>{{ t('hero.ctaSecondary') }}</span>
                <ArrowDown class="w-4 h-4" />
              </a>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-4 pt-6 border-t border-[#E5DDD0] dark:border-[#2C2620]">
              <div>
                <div class="text-2xl sm:text-3xl font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
                  {{ t('hero.stat1Value') }}
                </div>
                <div class="text-xs sm:text-sm text-[#6E6358] dark:text-[#9E9387] mt-0.5">
                  {{ t('hero.stat1Label') }}
                </div>
              </div>
              <div>
                <div class="text-2xl sm:text-3xl font-bold text-[#9A6B3B] dark:text-[#D5B173]">
                  {{ t('hero.stat2Value') }}
                </div>
                <div class="text-xs sm:text-sm text-[#6E6358] dark:text-[#9E9387] mt-0.5">
                  {{ t('hero.stat2Label') }}
                </div>
              </div>
              <div>
                <div class="text-2xl sm:text-3xl font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
                  {{ t('hero.stat3Value') }}
                </div>
                <div class="text-xs sm:text-sm text-[#6E6358] dark:text-[#9E9387] mt-0.5">
                  {{ t('hero.stat3Label') }}
                </div>
              </div>
            </div>
          </div>

          <!-- Visual Column -->
          <div class="lg:col-span-6" data-aos="fade-up" data-aos-delay="120">
            <div class="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#2A221B]/15 dark:shadow-black/50 border border-[#E5DDD0] dark:border-[#2C2620] aspect-[16/11]">
              <img
                src="/images/hero-showroom.jpg"
                :alt="t('brand.name')"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Ready-Made Rooms Section -->
    <section id="ready-rooms" class="py-16 sm:py-24 bg-[#F1ECE4]/70 dark:bg-[#191613] border-y border-[#E5DDD0] dark:border-[#28221D]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-12" data-aos="fade-up">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#9A6B3B] dark:text-[#D5B173] mb-2">
            {{ t('readyRooms.eyebrow') }}
          </p>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1B18] dark:text-[#F4EFE8] mb-3">
            {{ t('readyRooms.title') }}
          </h2>
          <p class="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] leading-relaxed">
            {{ t('readyRooms.subtitle') }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <article
            v-for="(room, idx) in readyRooms"
            :key="room.id"
            data-aos="fade-up"
            :data-aos-delay="idx * 100"
            class="group rounded-3xl overflow-hidden bg-white dark:bg-[#1F1B18] border border-[#E5DDD0] dark:border-[#2E2822] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <!-- Image -->
            <div class="relative aspect-[4/3] overflow-hidden bg-[#EAE3D8] dark:bg-[#26211D]">
              <img
                :src="room.image"
                :alt="locale === 'ar' ? room.nameAr : room.nameEn"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                class="absolute top-4 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-[#141210]/85 text-[#2A221B] dark:text-[#EAE3D8] backdrop-blur-sm shadow-sm"
                :class="isRtl ? 'right-4' : 'left-4'"
              >
                {{ locale === 'ar' ? room.tagAr : room.tagEn }}
              </span>
            </div>

            <!-- Content -->
            <div class="p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <h3 class="text-xl font-bold text-[#1E1B18] dark:text-[#F4EFE8] mb-2">
                  {{ locale === 'ar' ? room.nameAr : room.nameEn }}
                </h3>
                <p class="text-sm text-[#6E6358] dark:text-[#A3988C] leading-relaxed">
                  {{ locale === 'ar' ? room.descriptionAr : room.descriptionEn }}
                </p>
              </div>

              <div class="pt-4 border-t border-[#EFE9DF] dark:border-[#2C2620] flex items-center justify-between gap-3">
                <div>
                  <span class="text-xs text-[#7A6E62] dark:text-[#9E9387] block">
                    {{ t('readyRooms.includes') }}
                  </span>
                  <span class="text-lg sm:text-xl font-bold text-[#9A6B3B] dark:text-[#D5B173]">
                    {{ formatPrice(room.price) }} {{ t('readyRooms.currency') }}
                  </span>
                </div>

                <NuxtLink
                  :id="`customize-room-${room.id}`"
                  :to="`/builder?preset=${room.id}`"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2A221B] hover:bg-[#3F3328] dark:bg-[#D5B173] dark:hover:bg-[#E2C28B] text-[#F8F5F0] dark:text-[#141210] text-sm font-semibold transition-colors shrink-0"
                >
                  <SlidersHorizontal class="w-4 h-4" />
                  <span>{{ t('readyRooms.customizeBtn') }}</span>
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Features / Craftsmanship Section -->
    <section class="py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#9A6B3B] dark:text-[#D5B173] mb-2">
            {{ t('features.eyebrow') }}
          </p>
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
            {{ t('features.title') }}
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(item, idx) in t('features.items')"
            :key="idx"
            data-aos="fade-up"
            :data-aos-delay="idx * 100"
            class="p-7 rounded-3xl bg-white dark:bg-[#1C1815] border border-[#E5DDD0] dark:border-[#2C2620] shadow-sm"
          >
            <div class="w-11 h-11 rounded-2xl bg-[#F4ECE0] dark:bg-[#2A231C] text-[#9A6B3B] dark:text-[#D5B173] flex items-center justify-center mb-5">
              <Palette v-if="idx === 0" class="w-5 h-5" />
              <Box v-else-if="idx === 1" class="w-5 h-5" />
              <MessageCircle v-else class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold text-[#1E1B18] dark:text-[#F4EFE8] mb-2">
              {{ item.title }}
            </h3>
            <p class="text-sm text-[#6E6358] dark:text-[#A3988C] leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Box, ArrowDown, SlidersHorizontal, Palette, MessageCircle } from 'lucide-vue-next'

const { t, locale, isRtl } = useI18n()
const { readyRooms, formatPrice } = useRoomBuilder()
</script>
