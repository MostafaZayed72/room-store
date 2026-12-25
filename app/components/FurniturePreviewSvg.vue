<template>
  <div
    class="w-full h-full flex items-center justify-center p-4 bg-[#F3EDE4] dark:bg-[#231E1A] transition-colors duration-300 relative overflow-hidden"
  >
    <!-- Subtle fixed studio floor shadow -->
    <div
      class="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full bg-black/10 dark:bg-black/35 blur-md pointer-events-none"
    />

    <svg
      viewBox="0 0 240 220"
      class="w-full h-full max-h-[210px] drop-shadow-sm relative z-10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient :id="`wood-${uid}`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" :stop-color="color.hex" stop-opacity="1" />
          <stop offset="60%" :stop-color="color.hex" stop-opacity="0.92" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0.22" />
        </linearGradient>
        <linearGradient :id="`shade-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0.18" />
        </linearGradient>
        <linearGradient :id="`glass-${uid}`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E6F2F5" stop-opacity="0.55" />
          <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#B9CDD4" stop-opacity="0.45" />
        </linearGradient>
      </defs>

      <!-- WARDROBES -->
      <g v-if="category === 'wardrobe'">
        <!-- 1. Tall Hinged 3-Door (w-1) -->
        <g v-if="styleName === 'tall-hinged'">
          <rect x="48" y="22" width="144" height="170" rx="4" :fill="color.hex" />
          <rect x="48" y="22" width="144" height="170" rx="4" :fill="`url(#shade-${uid})`" />
          <rect x="54" y="192" width="132" height="10" rx="2" :fill="color.hex" />
          <rect x="54" y="192" width="132" height="10" rx="2" fill="#000" fill-opacity="0.2" />
          <line x1="96" y1="26" x2="96" y2="188" stroke="#000" stroke-opacity="0.22" stroke-width="1.5" />
          <line x1="144" y1="26" x2="144" y2="188" stroke="#000" stroke-opacity="0.22" stroke-width="1.5" />
          <rect x="90" y="88" width="3" height="44" rx="1.5" :fill="color.accentHex" />
          <rect x="100" y="88" width="3" height="44" rx="1.5" :fill="color.accentHex" />
          <rect x="148" y="88" width="3" height="44" rx="1.5" :fill="color.accentHex" />
        </g>

        <!-- 2. Sliding Kyoto Wardrobe (w-2) -->
        <g v-else-if="styleName === 'sliding'">
          <rect x="32" y="30" width="176" height="162" rx="4" :fill="color.hex" />
          <rect x="32" y="30" width="176" height="162" rx="4" :fill="`url(#shade-${uid})`" />
          <rect x="38" y="192" width="164" height="10" rx="2" :fill="color.hex" />
          <rect x="38" y="192" width="164" height="10" rx="2" fill="#000" fill-opacity="0.22" />
          <!-- Sliding overlap panels -->
          <rect x="37" y="35" width="84" height="152" rx="2" :fill="color.hex" stroke="#000" stroke-opacity="0.18" />
          <rect x="119" y="35" width="84" height="152" rx="2" :fill="color.hex" stroke="#000" stroke-opacity="0.22" />
          <rect x="112" y="75" width="3" height="68" rx="1.5" :fill="color.accentHex" />
          <rect x="125" y="75" width="3" height="68" rx="1.5" :fill="color.accentHex" />
        </g>

        <!-- 3. Atelier Mirror Wardrobe (w-3) -->
        <g v-else-if="styleName === 'mirror'">
          <rect x="44" y="20" width="152" height="174" rx="4" :fill="color.hex" />
          <rect x="44" y="20" width="152" height="174" rx="4" :fill="`url(#shade-${uid})`" />
          <rect x="50" y="194" width="140" height="8" rx="2" :fill="color.accentHex" />
          <!-- Center Mirror Door -->
          <rect x="95" y="25" width="50" height="164" rx="2" :fill="`url(#glass-${uid})`" stroke="#000" stroke-opacity="0.15" />
          <line x1="104" y1="36" x2="136" y2="110" stroke="#fff" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round" />
          <rect x="88" y="84" width="3.5" height="52" rx="1.5" :fill="color.accentHex" />
          <rect x="148" y="84" width="3.5" height="52" rx="1.5" :fill="color.accentHex" />
        </g>

        <!-- 4. Nordic 2-Door with Tapered Legs (w-4) -->
        <g v-else-if="styleName === 'compact'">
          <polygon points="68,180 78,180 70,204 62,204" :fill="color.hex" />
          <polygon points="162,180 172,180 178,204 170,204" :fill="color.hex" />
          <rect x="58" y="28" width="124" height="154" rx="5" :fill="color.hex" />
          <rect x="58" y="28" width="124" height="154" rx="5" :fill="`url(#shade-${uid})`" />
          <line x1="120" y1="32" x2="120" y2="178" stroke="#000" stroke-opacity="0.22" stroke-width="1.5" />
          <rect x="112" y="92" width="3" height="32" rx="1.5" :fill="color.accentHex" />
          <rect x="125" y="92" width="3" height="32" rx="1.5" :fill="color.accentHex" />
        </g>

        <!-- 5. Venice Fluted Ribbed Wardrobe (w-5) -->
        <g v-else-if="styleName === 'fluted'">
          <rect x="34" y="22" width="172" height="168" rx="10" :fill="color.hex" />
          <rect x="34" y="22" width="172" height="168" rx="10" :fill="`url(#shade-${uid})`" />
          <!-- Fluted vertical slats -->
          <g stroke="#000" stroke-opacity="0.2" stroke-width="1.5">
            <line v-for="n in 16" :key="n" :x1="40 + n * 10" y1="26" :x2="40 + n * 10" y2="186" />
          </g>
          <rect x="44" y="190" width="152" height="10" rx="2" :fill="color.accentHex" />
          <rect x="114" y="88" width="3.5" height="58" rx="1.5" :fill="color.accentHex" />
          <rect x="123" y="88" width="3.5" height="58" rx="1.5" :fill="color.accentHex" />
        </g>

        <!-- 6. Slim Modern Wardrobe (w-6) -->
        <g v-else>
          <rect x="64" y="24" width="112" height="168" rx="3" :fill="color.hex" />
          <rect x="64" y="24" width="112" height="168" rx="3" :fill="`url(#shade-${uid})`" />
          <rect x="68" y="192" width="104" height="8" rx="1.5" fill="#000" fill-opacity="0.2" />
          <line x1="120" y1="28" x2="120" y2="188" stroke="#000" stroke-opacity="0.22" stroke-width="1.5" />
          <rect x="114" y="70" width="2.5" height="72" rx="1" :fill="color.accentHex" />
          <rect x="123.5" y="70" width="2.5" height="72" rx="1" :fill="color.accentHex" />
        </g>
      </g>

      <!-- BEDS -->
      <g v-else-if="category === 'bed'">
        <!-- Upholstered Headboard -->
        <rect
          x="36"
          :y="styleName === 'king-timber' ? 42 : 48"
          width="168"
          height="78"
          :rx="styleName === 'boucle' ? 18 : 6"
          :fill="styleName === 'king-timber' ? color.hex : color.accentHex"
          stroke="#000"
          stroke-opacity="0.12"
        />
        <!-- Vertical Tufting for platform/storage -->
        <g v-if="styleName === 'platform' || styleName === 'storage'" stroke="#000" stroke-opacity="0.12" stroke-width="1.5">
          <line x1="78" y1="52" x2="78" y2="112" />
          <line x1="120" y1="52" x2="120" y2="112" />
          <line x1="162" y1="52" x2="162" y2="112" />
        </g>
        <!-- Mattress -->
        <rect x="40" y="112" width="160" height="36" rx="6" fill="#F8F5EF" stroke="#000" stroke-opacity="0.1" />
        <!-- Pillows -->
        <rect x="52" y="96" width="60" height="22" rx="6" fill="#FFFFFF" stroke="#000" stroke-opacity="0.1" />
        <rect x="128" y="96" width="60" height="22" rx="6" fill="#FFFFFF" stroke="#000" stroke-opacity="0.1" />
        <!-- Throw Blanket -->
        <rect x="40" y="130" width="160" height="20" rx="4" :fill="color.accentHex" fill-opacity="0.85" />
        <!-- Wooden Base Frame -->
        <rect x="34" y="146" width="172" :height="styleName === 'storage' ? 36 : 24" rx="4" :fill="color.hex" />
        <rect x="34" y="146" width="172" :height="styleName === 'storage' ? 36 : 24" rx="4" :fill="`url(#shade-${uid})`" />
        <!-- Storage drawer line -->
        <line v-if="styleName === 'storage'" x1="44" y1="164" x2="196" y2="164" stroke="#000" stroke-opacity="0.22" stroke-width="1.5" />
        <!-- Legs -->
        <g v-if="styleName !== 'storage'">
          <rect x="42" y="170" width="10" height="20" rx="2" :fill="color.hex" />
          <rect x="188" y="170" width="10" height="20" rx="2" :fill="color.hex" />
        </g>
      </g>

      <!-- DRESSERS -->
      <g v-else-if="category === 'dresser'">
        <!-- Round Mirror (d-1) or Wide Rectangular Mirror (d-2) -->
        <g v-if="styleName === 'round-mirror'">
          <circle cx="120" cy="64" r="40" :fill="color.hex" />
          <circle cx="120" cy="64" r="35" :fill="`url(#glass-${uid})`" />
          <line x1="100" y1="45" x2="136" y2="82" stroke="#fff" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round" />
        </g>
        <g v-else>
          <rect x="58" y="28" width="124" height="68" rx="6" :fill="color.hex" />
          <rect x="64" y="34" width="112" height="56" rx="3" :fill="`url(#glass-${uid})`" />
        </g>
        <!-- Vanity Body -->
        <rect x="38" y="106" width="164" height="36" rx="4" :fill="color.hex" />
        <rect x="38" y="106" width="164" height="36" rx="4" :fill="`url(#shade-${uid})`" />
        <!-- Drawers -->
        <line x1="120" y1="110" x2="120" y2="138" stroke="#000" stroke-opacity="0.2" stroke-width="1.5" />
        <rect x="70" y="122" width="22" height="3.5" rx="1.5" :fill="color.accentHex" />
        <rect x="148" y="122" width="22" height="3.5" rx="1.5" :fill="color.accentHex" />
        <!-- Legs -->
        <polygon points="46,142 56,142 50,196 42,196" :fill="color.hex" />
        <polygon points="184,142 194,142 198,196 190,196" :fill="color.hex" />
        <!-- Stool -->
        <rect x="92" y="160" width="56" height="14" rx="4" :fill="color.accentHex" />
        <rect x="98" y="174" width="7" height="22" rx="1.5" :fill="color.hex" />
        <rect x="135" y="174" width="7" height="22" rx="1.5" :fill="color.hex" />
      </g>

      <!-- NIGHTSTANDS -->
      <g v-else-if="category === 'nightstand'">
        <!-- Small Lamp on top -->
        <rect x="114" y="64" width="12" height="18" rx="2" :fill="color.accentHex" />
        <polygon points="104,42 136,42 142,66 98,66" fill="#F8F1E3" stroke="#000" stroke-opacity="0.12" />
        <!-- Body -->
        <rect x="58" y="82" width="124" height="82" rx="5" :fill="color.hex" />
        <rect x="58" y="82" width="124" height="82" rx="5" :fill="`url(#shade-${uid})`" />
        <g v-if="styleName === 'open-shelf'">
          <rect x="68" y="124" width="104" height="30" rx="2" fill="#000" fill-opacity="0.22" />
          <rect x="104" y="102" width="32" height="4" rx="2" :fill="color.accentHex" />
        </g>
        <g v-else>
          <line x1="64" y1="123" x2="176" y2="123" stroke="#000" stroke-opacity="0.22" stroke-width="1.5" />
          <rect x="104" y="101" width="32" height="4" rx="2" :fill="color.accentHex" />
          <rect x="104" y="141" width="32" height="4" rx="2" :fill="color.accentHex" />
        </g>
        <!-- Legs or Pedestal -->
        <rect v-if="styleName === 'pedestal'" x="74" y="164" width="92" height="16" rx="3" :fill="color.hex" />
        <g v-else>
          <polygon points="66,164 76,164 70,196 62,196" :fill="color.hex" />
          <polygon points="164,164 174,164 178,196 170,196" :fill="color.hex" />
        </g>
      </g>

      <!-- VITRINES -->
      <g v-else-if="category === 'vitrine'">
        <rect
          :x="styleName === 'wide-vitrine' ? 32 : 62"
          y="22"
          :width="styleName === 'wide-vitrine' ? 176 : 116"
          height="172"
          rx="5"
          :fill="color.hex"
        />
        <rect
          :x="styleName === 'wide-vitrine' ? 32 : 62"
          y="22"
          :width="styleName === 'wide-vitrine' ? 176 : 116"
          height="172"
          rx="5"
          :fill="`url(#shade-${uid})`"
        />
        <!-- Glass Interior -->
        <rect
          :x="styleName === 'wide-vitrine' ? 40 : 70"
          y="30"
          :width="styleName === 'wide-vitrine' ? 160 : 100"
          height="132"
          rx="2"
          :fill="`url(#glass-${uid})`"
        />
        <!-- Warm LED Shelves -->
        <g :stroke="color.accentHex" stroke-width="2.5">
          <line :x1="styleName === 'wide-vitrine' ? 42 : 72" y1="64" :x2="styleName === 'wide-vitrine' ? 198 : 168" y2="64" />
          <line :x1="styleName === 'wide-vitrine' ? 42 : 72" y1="98" :x2="styleName === 'wide-vitrine' ? 198 : 168" y2="98" />
          <line :x1="styleName === 'wide-vitrine' ? 42 : 72" y1="132" :x2="styleName === 'wide-vitrine' ? 198 : 168" y2="132" />
        </g>
        <!-- Door Dividers -->
        <line v-if="styleName === 'wide-vitrine'" x1="93" y1="30" x2="93" y2="162" :stroke="color.hex" stroke-width="4" />
        <line v-if="styleName === 'wide-vitrine'" x1="147" y1="30" x2="147" y2="162" :stroke="color.hex" stroke-width="4" />
        <line v-else x1="120" y1="30" x2="120" y2="162" :stroke="color.hex" stroke-width="4" />
        <!-- Base legs -->
        <rect :x="styleName === 'wide-vitrine' ? 42 : 70" y="194" width="10" height="10" rx="2" :fill="color.hex" />
        <rect :x="styleName === 'wide-vitrine' ? 188 : 160" y="194" width="10" height="10" rx="2" :fill="color.hex" />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import type { ProductColor } from '~/composables/useRoomBuilder'

defineProps<{
  category: string
  styleName: string
  color: ProductColor
}>()

const uid = useId()
</script>
