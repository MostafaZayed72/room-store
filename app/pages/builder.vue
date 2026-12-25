<template>
  <div class="py-8 sm:py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Page Title -->
      <div class="mb-8" data-aos="fade-up">
        <p class="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#9A6B3B] dark:text-[#D5B173] mb-1.5">
          {{ t('builder.eyebrow') }}
        </p>
        <h1 class="text-2xl sm:text-4xl font-bold text-[#1E1B18] dark:text-[#F4EFE8] mb-2">
          {{ t('builder.title') }}
        </h1>
        <p class="text-sm sm:text-base text-[#5C5349] dark:text-[#B8AEA2] max-w-2xl">
          {{ t('builder.subtitle') }}
        </p>
      </div>

      <!-- Preset Loaded Notice -->
      <div
        v-if="presetBanner"
        class="mb-6 px-4 py-3 rounded-2xl bg-[#EFE6D8] dark:bg-[#262019] border border-[#D8C7AE] dark:border-[#3D3327] flex items-center justify-between gap-3 text-sm text-[#3B2E22] dark:text-[#EADBC5]"
      >
        <div class="flex items-center gap-2">
          <CheckCircle2 class="w-4 h-4 text-[#9A6B3B] dark:text-[#D5B173] shrink-0" />
          <span>{{ t('builder.presetLoaded') }}</span>
        </div>
        <button
          type="button"
          @click="presetBanner = false"
          class="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Main Builder Grid: Sidebar + Products + Live Preview -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <!-- Categories Sidebar -->
        <aside class="lg:col-span-3 lg:sticky lg:top-24" data-aos="fade-up">
          <div class="p-3 sm:p-4 rounded-3xl bg-white dark:bg-[#1C1815] border border-[#E5DDD0] dark:border-[#2C2620] shadow-sm">
            <h2 class="hidden lg:block text-xs font-semibold uppercase tracking-wider text-[#7A6E62] dark:text-[#9E9387] px-3 mb-3">
              {{ t('builder.categoriesTitle') }}
            </h2>
            <div class="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                v-for="cat in categories"
                :key="cat.id"
                :id="`cat-btn-${cat.id}`"
                type="button"
                @click="activeCategory = cat.id"
                :class="[
                  'flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0',
                  activeCategory === cat.id
                    ? 'bg-[#2A221B] dark:bg-[#D5B173] text-[#F8F5F0] dark:text-[#141210] shadow-sm'
                    : 'bg-[#F6F2EC] dark:bg-[#241F1B] text-[#4A423A] dark:text-[#CFC6BA] hover:bg-[#EDE6DA] dark:hover:bg-[#2E2822]',
                ]"
              >
                <span class="flex items-center gap-2.5">
                  <component :is="categoryIcon(cat.icon)" class="w-4 h-4" />
                  <span>{{ locale === 'ar' ? cat.nameAr : cat.nameEn }}</span>
                </span>
                <span
                  v-if="selectedPieces[cat.id]"
                  class="w-2.5 h-2.5 rounded-full border border-white/60 shrink-0"
                  :style="{ backgroundColor: selectedPieces[cat.id]?.color.hex }"
                  :title="t('builder.selectedBadge')"
                />
              </button>
            </div>
          </div>
        </aside>

        <!-- Products Grid -->
        <section class="lg:col-span-5 space-y-5" data-aos="fade-up" data-aos-delay="80">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <article
              v-for="product in activeProducts"
              :key="product.id"
              :id="`product-card-${product.id}`"
              :class="[
                'rounded-3xl overflow-hidden bg-white dark:bg-[#1C1815] border transition-all duration-300',
                isProductSelected(product.id)
                  ? 'border-[#9A6B3B] dark:border-[#D5B173] ring-2 ring-[#9A6B3B]/20 dark:ring-[#D5B173]/20 shadow-md'
                  : 'border-[#E5DDD0] dark:border-[#2C2620] shadow-sm hover:shadow-md',
              ]"
            >
              <div class="grid grid-cols-1 sm:grid-cols-12">
                <!-- Product Image with Live Color-Adaptive Tint -->
                <div class="sm:col-span-5 relative aspect-square sm:aspect-auto bg-[#F2ECE3] dark:bg-[#241F1B] overflow-hidden">
                  <img
                    :src="product.image"
                    :alt="locale === 'ar' ? product.nameAr : product.nameEn"
                    class="w-full h-full object-cover"
                  />
                  <!-- Live Color Tint Layer (updates automatically on swatch or custom picker change) -->
                  <div
                    class="absolute inset-0 pointer-events-none transition-colors duration-300 mix-blend-color opacity-70"
                    :style="{ backgroundColor: getPreviewColor(product).hex }"
                  />
                  <div
                    class="absolute inset-0 pointer-events-none transition-colors duration-300 mix-blend-soft-light opacity-30"
                    :style="{ backgroundColor: getPreviewColor(product).hex }"
                  />

                  <!-- Live Finish Swatch Indicator -->
                  <div
                    class="absolute bottom-3 px-2.5 py-1 rounded-full bg-white/92 dark:bg-[#141210]/88 backdrop-blur-sm border border-[#E5DDD0] dark:border-[#332C25] flex items-center gap-1.5 text-[11px] font-medium text-[#2A221B] dark:text-[#EAE3D8] shadow-sm"
                    :class="isRtl ? 'right-3' : 'left-3'"
                  >
                    <span
                      class="w-3 h-3 rounded-full border border-black/15"
                      :style="{ backgroundColor: getPreviewColor(product).hex }"
                    />
                    <span>{{ locale === 'ar' ? getPreviewColor(product).nameAr : getPreviewColor(product).nameEn }}</span>
                  </div>
                </div>

                <!-- Details, Swatches & Custom Color Picker -->
                <div class="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h3 class="text-base sm:text-lg font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
                      {{ locale === 'ar' ? product.nameAr : product.nameEn }}
                    </h3>
                    <p class="text-xs text-[#7A6E62] dark:text-[#9E9387] mt-1">
                      {{ t('builder.dimensionsLabel') }} {{ product.dimensions }}
                    </p>
                    <div class="text-lg font-bold text-[#9A6B3B] dark:text-[#D5B173] mt-2">
                      {{ formatPrice(product.price) }} {{ t('common.currency') }}
                    </div>

                    <!-- Color Swatches + Custom Color Picker Square -->
                    <div class="mt-3">
                      <span class="text-xs font-medium text-[#6E6358] dark:text-[#A3988C] block mb-2">
                        {{ t('builder.colorLabel') }}
                        <strong class="text-[#1E1B18] dark:text-[#F4EFE8]">
                          {{ locale === 'ar' ? getPreviewColor(product).nameAr : getPreviewColor(product).nameEn }}
                        </strong>
                      </span>

                      <div class="flex flex-wrap items-center gap-2">
                        <!-- Preset Swatches -->
                        <button
                          v-for="color in product.colors"
                          :key="color.id"
                          :id="`swatch-${product.id}-${color.id}`"
                          type="button"
                          @click="handleSwatchClick(product, color)"
                          :title="locale === 'ar' ? color.nameAr : color.nameEn"
                          :class="[
                            'w-7 h-7 rounded-full border-2 transition-transform cursor-pointer',
                            getPreviewColor(product).id === color.id
                              ? 'border-[#9A6B3B] dark:border-[#D5B173] scale-110 ring-2 ring-[#9A6B3B]/30 dark:ring-[#D5B173]/30'
                              : 'border-white dark:border-[#2C2620] hover:scale-105',
                          ]"
                          :style="{ backgroundColor: color.hex }"
                        />

                        <!-- Custom Color Picker Square -->
                        <label
                          :for="`color-picker-${product.id}`"
                          :title="t('builder.pickCustomColor')"
                          :class="[
                            'relative inline-flex items-center gap-1.5 px-2.5 h-7 rounded-lg border text-[11px] font-semibold cursor-pointer transition-all',
                            getPreviewColor(product).id.startsWith('custom-')
                              ? 'border-[#9A6B3B] dark:border-[#D5B173] bg-[#F4ECE0] dark:bg-[#2A231C] text-[#2A221B] dark:text-[#F4EFE8] ring-2 ring-[#9A6B3B]/25'
                              : 'border-[#DED5C8] dark:border-[#332C25] bg-[#F8F5F0] dark:bg-[#241F1B] text-[#5C5349] dark:text-[#CFC6BA] hover:border-[#9A6B3B]',
                          ]"
                        >
                          <span
                            class="w-3.5 h-3.5 rounded-sm border border-black/20 shrink-0"
                            :style="{
                              background: getPreviewColor(product).id.startsWith('custom-')
                                ? getPreviewColor(product).hex
                                : 'conic-gradient(from 0deg, #ef4444, #eab308, #22c55e, #3b82f6, #a855f7, #ef4444)',
                            }"
                          />
                          <span>{{ t('builder.pickCustomColor') }}</span>
                          <input
                            :id="`color-picker-${product.id}`"
                            type="color"
                            :value="getPreviewColor(product).hex"
                            @input="handleCustomColorInput(product, ($event.target as HTMLInputElement).value)"
                            class="sr-only"
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <!-- Select / Remove Actions -->
                  <div class="flex items-center gap-2 pt-2">
                    <button
                      :id="`select-btn-${product.id}`"
                      type="button"
                      @click="handleSelectProduct(product)"
                      :class="[
                        'flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                        isProductSelected(product.id)
                          ? 'bg-[#9A6B3B] dark:bg-[#D5B173] text-white dark:text-[#141210]'
                          : 'bg-[#2A221B] hover:bg-[#3F3328] dark:bg-[#2E2721] dark:hover:bg-[#3B332B] text-[#F8F5F0]',
                      ]"
                    >
                      <Check v-if="isProductSelected(product.id)" class="w-4 h-4" />
                      <Plus v-else class="w-4 h-4" />
                      <span>
                        {{ isProductSelected(product.id) ? t('builder.selectedPiece') : t('builder.selectPiece') }}
                      </span>
                    </button>

                    <button
                      v-if="isProductSelected(product.id)"
                      :id="`remove-btn-${product.id}`"
                      type="button"
                      @click="removePiece(product.category)"
                      class="px-3 py-2.5 rounded-xl border border-[#E5DDD0] dark:border-[#332C25] text-xs font-semibold text-[#9E473D] dark:text-[#E07A6E] hover:bg-[#FDF2F0] dark:hover:bg-[#2C1A18] transition-colors cursor-pointer"
                    >
                      {{ t('builder.removePiece') }}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <!-- Live Room Preview & Summary Panel -->
        <aside class="lg:col-span-4 lg:sticky lg:top-24" data-aos="fade-up" data-aos-delay="140">
          <div class="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1C1815] border border-[#E5DDD0] dark:border-[#2C2620] shadow-sm space-y-5">
            <div class="flex items-center justify-between gap-2">
              <h2 class="text-lg font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
                {{ t('builder.previewTitle') }}
              </h2>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F4ECE0] dark:bg-[#2A231C] text-[#9A6B3B] dark:text-[#D5B173]">
                {{ selectedCount }} {{ t('builder.piecesCount') }}
              </span>
            </div>

            <!-- Empty State -->
            <div
              v-if="selectedCount === 0"
              class="py-10 px-4 rounded-2xl bg-[#F8F5F0] dark:bg-[#141210] border border-dashed border-[#D8CFC2] dark:border-[#2E2822] text-center space-y-2"
            >
              <Box class="w-8 h-8 mx-auto text-[#9A6B3B]/60 dark:text-[#D5B173]/60" />
              <p class="text-sm font-semibold text-[#2A221B] dark:text-[#EAE3D8]">
                {{ t('builder.emptyPreviewTitle') }}
              </p>
              <p class="text-xs text-[#7A6E62] dark:text-[#9E9387]">
                {{ t('builder.emptyPreviewDesc') }}
              </p>
            </div>

            <!-- Live Selected Pieces List -->
            <div v-else class="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              <div
                v-for="item in selectedList"
                :key="item.category"
                class="p-3 rounded-2xl bg-[#F8F5F0] dark:bg-[#141210] border border-[#E5DDD0] dark:border-[#2C2620] flex items-center gap-3"
              >
                <!-- Live Color Swatch -->
                <div
                  class="w-12 h-12 rounded-xl shrink-0 relative overflow-hidden border border-black/10 flex items-end justify-end p-1 transition-colors duration-200"
                  :style="{ backgroundColor: item.color.hex }"
                >
                  <span
                    class="w-3.5 h-3.5 rounded-full border border-white/80 shadow-sm"
                    :style="{ backgroundColor: item.color.accentHex }"
                  />
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      @click="activeCategory = item.category"
                      class="text-xs font-semibold text-[#9A6B3B] dark:text-[#D5B173] hover:underline cursor-pointer"
                    >
                      {{ getCategoryName(item.category) }}
                    </button>
                    <span class="text-xs font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
                      {{ formatPrice(item.product.price) }} {{ t('common.currency') }}
                    </span>
                  </div>
                  <p class="text-sm font-semibold text-[#1E1B18] dark:text-[#F4EFE8] truncate">
                    {{ locale === 'ar' ? item.product.nameAr : item.product.nameEn }}
                  </p>
                  <!-- Inline Color Switcher + Custom Color Picker -->
                  <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
                    <button
                      v-for="c in item.product.colors"
                      :key="c.id"
                      type="button"
                      @click="updateColor(item.category, c)"
                      :title="locale === 'ar' ? c.nameAr : c.nameEn"
                      :class="[
                        'w-4 h-4 rounded-full border transition-transform cursor-pointer',
                        item.color.id === c.id
                          ? 'border-[#1E1B18] dark:border-white scale-115'
                          : 'border-black/15 opacity-75 hover:opacity-100',
                      ]"
                      :style="{ backgroundColor: c.hex }"
                    />
                    <label
                      :for="`preview-picker-${item.category}`"
                      :title="t('builder.pickCustomColor')"
                      class="w-4 h-4 rounded-sm border border-black/25 cursor-pointer shrink-0"
                      :style="{
                        background: item.color.id.startsWith('custom-')
                          ? item.color.hex
                          : 'conic-gradient(from 0deg, #ef4444, #eab308, #22c55e, #3b82f6, #a855f7, #ef4444)',
                      }"
                    >
                      <input
                        :id="`preview-picker-${item.category}`"
                        type="color"
                        :value="item.color.hex"
                        @input="handleCustomColorInput(item.product, ($event.target as HTMLInputElement).value)"
                        class="sr-only"
                      />
                    </label>
                    <span class="text-[11px] text-[#6E6358] dark:text-[#A3988C] ms-1 truncate">
                      {{ locale === 'ar' ? item.color.nameAr : item.color.nameEn }}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  @click="removePiece(item.category)"
                  class="p-1.5 rounded-lg text-[#8A7D70] hover:text-[#B5463A] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  :aria-label="t('builder.removePiece')"
                >
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </div>

            <!-- Total & Actions -->
            <div class="pt-4 border-t border-[#E5DDD0] dark:border-[#2C2620] space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm text-[#6E6358] dark:text-[#A3988C]">
                  {{ t('builder.totalPrice') }}
                </span>
                <span class="text-xl font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
                  {{ formatPrice(totalPrice) }} {{ t('common.currency') }}
                </span>
              </div>

              <!-- Visualize 3D Button -->
              <button
                id="visualize-room-btn"
                type="button"
                :disabled="selectedCount === 0"
                @click="showVisualizer = true"
                class="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#2A221B] hover:bg-[#3F3328] disabled:opacity-45 disabled:cursor-not-allowed dark:bg-[#D5B173] dark:hover:bg-[#E2C28B] text-[#F8F5F0] dark:text-[#141210] font-semibold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
              >
                <Box class="w-5 h-5" />
                <span>{{ t('builder.visualizeBtn') }}</span>
              </button>

              <div v-if="selectedCount > 0" class="flex items-center gap-2">
                <a
                  id="builder-whatsapp-btn"
                  :href="buildWhatsAppUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <MessageCircle class="w-4 h-4" />
                  <span>{{ t('builder.sendWhatsappBtn') }}</span>
                </a>
                <button
                  id="clear-room-btn"
                  type="button"
                  @click="clearRoom"
                  class="px-4 py-2.5 rounded-xl border border-[#DED5C8] dark:border-[#332C25] text-xs sm:text-sm font-semibold text-[#5C5349] dark:text-[#B8AEA2] hover:bg-[#F1ECE4] dark:hover:bg-[#241F1B] transition-colors cursor-pointer"
                >
                  {{ t('builder.clearBtn') }}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>

    <!-- 3D Room Visualizer Modal -->
    <RoomVisualizer3D
      v-if="showVisualizer"
      @close="showVisualizer = false"
    />
  </div>
</template>

<script setup lang="ts">
import {
  DoorClosed,
  BedDouble,
  Sparkles,
  LampFloor,
  Archive,
  Check,
  Plus,
  Trash2,
  Box,
  MessageCircle,
  CheckCircle2,
  X,
} from 'lucide-vue-next'
import type { Product, ProductColor } from '~/composables/useRoomBuilder'

const { t, locale, isRtl } = useI18n()
const {
  categories,
  products,
  selectedPieces,
  selectedList,
  selectedCount,
  totalPrice,
  selectPiece,
  updateColor,
  removePiece,
  clearRoom,
  loadPreset,
  formatPrice,
  buildWhatsAppUrl,
} = useRoomBuilder()

const route = useRoute()
const activeCategory = ref('wardrobe')
const previewColors = ref<Record<string, ProductColor>>({})
const showVisualizer = ref(false)
const presetBanner = ref(false)

onMounted(() => {
  const preset = route.query.preset
  if (typeof preset === 'string' && preset) {
    if (loadPreset(preset)) {
      presetBanner.value = true
    }
  }
})

const activeProducts = computed(() =>
  products.filter((p) => p.category === activeCategory.value),
)

const categoryIcon = (iconName: string) => {
  const map: Record<string, any> = {
    DoorClosed,
    BedDouble,
    Sparkles,
    LampFloor,
    Archive,
  }
  return map[iconName] || Box
}

const getCategoryName = (catId: string) => {
  const cat = categories.find((c) => c.id === catId)
  if (!cat) return catId
  return locale.value === 'ar' ? cat.nameAr : cat.nameEn
}

const isProductSelected = (productId: string) => {
  return selectedPieces.value[activeCategory.value]?.product.id === productId
}

const getPreviewColor = (product: Product): ProductColor => {
  const selected = selectedPieces.value[product.category]
  if (selected && selected.product.id === product.id) {
    return selected.color
  }
  return previewColors.value[product.id] || product.colors[0]!
}

const handleSwatchClick = (product: Product, color: ProductColor) => {
  previewColors.value[product.id] = color
  if (selectedPieces.value[product.category]?.product.id === product.id) {
    updateColor(product.category, color)
  }
}

const handleCustomColorInput = (product: Product, hex: string) => {
  const customColor: ProductColor = {
    id: `custom-${hex.replace('#', '')}`,
    nameAr: `${t('builder.customColor')} (${hex.toUpperCase()})`,
    nameEn: `${t('builder.customColor')} (${hex.toUpperCase()})`,
    hex,
    accentHex: '#C8A46B',
  }
  previewColors.value[product.id] = customColor
  if (selectedPieces.value[product.category]?.product.id === product.id) {
    updateColor(product.category, customColor)
  }
}

const handleSelectProduct = (product: Product) => {
  const color = getPreviewColor(product)
  selectPiece(product.category, product, color)
}
</script>
