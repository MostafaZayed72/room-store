<template>
  <div>
    <!-- Hero Section with Auto-Advancing Ken Burns Carousel -->
    <section class="relative overflow-hidden min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center">
      <!-- Background Carousel Slides -->
      <div class="absolute inset-0 z-0 bg-[#1A1613]">
        <div
          v-for="(slide, idx) in heroSlides"
          :key="slide.image"
          :class="[
            'absolute inset-0 transition-opacity duration-1000 ease-in-out overflow-hidden',
            currentSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0',
          ]"
        >
          <img
            :src="slide.image"
            :alt="locale === 'ar' ? slide.labelAr : slide.labelEn"
            :class="[
              'w-full h-full object-cover',
              currentSlide === idx ? 'animate-ken-burns' : '',
            ]"
          />
        </div>

        <!-- Architectural Gradient Overlay for crisp legibility -->
        <div
          class="absolute inset-0 z-20"
          :class="
            isRtl
              ? 'bg-gradient-to-l from-[#14110E]/92 via-[#14110E]/70 to-[#14110E]/30'
              : 'bg-gradient-to-r from-[#14110E]/92 via-[#14110E]/70 to-[#14110E]/30'
          "
        />
        <div class="absolute inset-0 z-20 bg-gradient-to-t from-[#14110E]/80 via-transparent to-[#14110E]/30" />
      </div>

      <!-- Hero Content -->
      <div class="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
        <div class="max-w-2xl space-y-6" data-aos="fade-up">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#E5C185]">
            {{ t('hero.eyebrow') }}
          </p>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.2] tracking-tight text-white">
            {{ t('hero.title') }}
          </h1>
          <p class="text-base sm:text-lg text-[#E5DDD0] leading-relaxed max-w-xl">
            {{ t('hero.subtitle') }}
          </p>

          <!-- CTAs -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <NuxtLink
              id="hero-builder-cta"
              to="/builder"
              class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#D5B173] hover:bg-[#E4C58D] text-[#141210] font-bold text-sm sm:text-base shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Box class="w-5 h-5" />
              <span>{{ t('hero.ctaPrimary') }}</span>
            </NuxtLink>

            <a
              href="#ready-rooms"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-sm sm:text-base transition-all duration-300"
            >
              <span>{{ t('hero.ctaSecondary') }}</span>
              <ArrowDown class="w-4 h-4" />
            </a>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg">
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-white">
                {{ t('hero.stat1Value') }}
              </div>
              <div class="text-xs sm:text-sm text-[#CFC6BA] mt-0.5">
                {{ t('hero.stat1Label') }}
              </div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-[#E5C185]">
                {{ t('hero.stat2Value') }}
              </div>
              <div class="text-xs sm:text-sm text-[#CFC6BA] mt-0.5">
                {{ t('hero.stat2Label') }}
              </div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-white">
                {{ t('hero.stat3Value') }}
              </div>
              <div class="text-xs sm:text-sm text-[#CFC6BA] mt-0.5">
                {{ t('hero.stat3Label') }}
              </div>
            </div>
          </div>
        </div>

        <!-- Carousel Controls & Slide Caption -->
        <div class="mt-10 flex items-center justify-between gap-4 pe-16 sm:pe-20">
          <div class="flex items-center gap-2">
            <button
              v-for="(slide, idx) in heroSlides"
              :key="slide.image"
              type="button"
              @click="goToSlide(idx)"
              :aria-label="`Slide ${idx + 1}`"
              :class="[
                'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                currentSlide === idx ? 'w-10 bg-[#D5B173]' : 'w-3 bg-white/35 hover:bg-white/60',
              ]"
            />
          </div>

          <div class="flex items-center gap-2">
            <span class="hidden sm:inline text-xs font-medium text-[#E5DDD0] me-2">
              {{ locale === 'ar' ? heroSlides[currentSlide]?.labelAr : heroSlides[currentSlide]?.labelEn }}
            </span>
            <button
              type="button"
              @click="prevSlide"
              class="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-sm transition-colors cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronRight v-if="isRtl" class="w-4 h-4" />
              <ChevronLeft v-else class="w-4 h-4" />
            </button>
            <button
              type="button"
              @click="nextSlide"
              class="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-sm transition-colors cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronLeft v-if="isRtl" class="w-4 h-4" />
              <ChevronRight v-else class="w-4 h-4" />
            </button>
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
import {
  Box,
  ArrowDown,
  SlidersHorizontal,
  Palette,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-vue-next'

const { t, locale, isRtl } = useI18n()
const { readyRooms, formatPrice } = useRoomBuilder()

const heroSlides = [
  {
    image: '/images/hero-showroom.jpg',
    labelAr: 'جناح روم ستور الرئيسي',
    labelEn: 'Room Store Flagship Suite',
  },
  {
    image: '/images/room-bedroom.jpg',
    labelAr: 'غرفة نوم أوبال الكاملة',
    labelEn: 'Opal Complete Bedroom',
  },
  {
    image: '/images/room-dining.jpg',
    labelAr: 'جناح سفرة ونيش نورا',
    labelEn: 'Nora Dining & Vitrine',
  },
  {
    image: '/images/room-vitrine.jpg',
    labelAr: 'ركن نيش وتخزين سول',
    labelEn: 'Sol Vitrine & Storage',
  },
]

const currentSlide = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const startAutoPlay = () => {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  }, 5500)
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  startAutoPlay()
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + heroSlides.length) % heroSlides.length
  startAutoPlay()
}

const goToSlide = (idx: number) => {
  currentSlide.value = idx
  startAutoPlay()
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
