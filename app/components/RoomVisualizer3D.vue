<template>
  <div
    id="visualizer-modal"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-5"
    role="dialog"
    aria-modal="true"
  >
    <div
      class="w-full max-w-6xl h-[92vh] sm:h-[86vh] rounded-3xl overflow-hidden bg-[#F8F5F0] dark:bg-[#161310] border border-[#E5DDD0] dark:border-[#2E2822] shadow-2xl flex flex-col lg:flex-row"
    >
      <!-- 3D Viewport -->
      <div class="relative flex-1 min-h-[340px] lg:min-h-0 bg-[#ECE5DA] dark:bg-[#1A1714]">
        <div ref="canvasContainer" class="w-full h-full cursor-grab active:cursor-grabbing" />

        <!-- Top Overlay Header -->
        <div
          class="absolute top-4 inset-x-4 flex items-start justify-between gap-3 pointer-events-none"
        >
          <div class="px-4 py-2.5 rounded-2xl bg-white/85 dark:bg-[#141210]/85 backdrop-blur-md border border-[#E5DDD0] dark:border-[#2E2822] shadow-sm pointer-events-auto">
            <h2 class="text-sm sm:text-base font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
              {{ t('visualizer.title') }}
            </h2>
            <p class="text-[11px] sm:text-xs text-[#6E6358] dark:text-[#A3988C]">
              {{ t('visualizer.subtitle') }}
            </p>
          </div>

          <div class="flex items-center gap-2 pointer-events-auto">
            <button
              id="reset-camera-btn"
              type="button"
              @click="resetCamera"
              class="px-3 py-2 rounded-xl bg-white/85 dark:bg-[#141210]/85 backdrop-blur-md border border-[#E5DDD0] dark:border-[#2E2822] text-xs font-semibold text-[#2A221B] dark:text-[#EAE3D8] hover:border-[#9A6B3B] dark:hover:border-[#D5B173] shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw class="w-3.5 h-3.5" />
              <span class="hidden sm:inline">{{ t('visualizer.resetCamera') }}</span>
            </button>

            <button
              id="close-visualizer-btn"
              type="button"
              @click="$emit('close')"
              class="p-2.5 rounded-xl bg-white/85 dark:bg-[#141210]/85 backdrop-blur-md border border-[#E5DDD0] dark:border-[#2E2822] text-[#2A221B] dark:text-[#EAE3D8] hover:border-[#9A6B3B] dark:hover:border-[#D5B173] shadow-sm cursor-pointer"
              :aria-label="t('visualizer.close')"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Bottom Rotation Controls (Left / Auto-Spin / Right) -->
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/85 dark:bg-[#141210]/85 backdrop-blur-md border border-[#E5DDD0] dark:border-[#2E2822] shadow-md">
          <button
            id="rotate-left-btn"
            type="button"
            @click="rotateRoom(-0.45)"
            class="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-[#2A221B] dark:text-[#EAE3D8] transition-colors cursor-pointer"
            title="Rotate Left"
          >
            <RotateCcw class="w-4 h-4" />
          </button>
          <button
            id="auto-rotate-btn"
            type="button"
            @click="toggleAutoRotate"
            :class="[
              'px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer',
              autoRotate
                ? 'bg-[#9A6B3B] dark:bg-[#D5B173] text-white dark:text-[#141210]'
                : 'text-[#2A221B] dark:text-[#EAE3D8] hover:bg-black/5 dark:hover:bg-white/10',
            ]"
          >
            360°
          </button>
          <button
            id="rotate-right-btn"
            type="button"
            @click="rotateRoom(0.45)"
            class="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-[#2A221B] dark:text-[#EAE3D8] transition-colors cursor-pointer"
            title="Rotate Right"
          >
            <RotateCw class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Summary & WhatsApp Export Sidebar -->
      <aside class="w-full lg:w-96 border-t lg:border-t-0 lg:border-s border-[#E5DDD0] dark:border-[#2C2620] bg-white dark:bg-[#1C1815] p-5 flex flex-col justify-between gap-4 overflow-y-auto">
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-bold text-[#1E1B18] dark:text-[#F4EFE8]">
              {{ t('visualizer.selectedList') }}
            </h3>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F4ECE0] dark:bg-[#2A231C] text-[#9A6B3B] dark:text-[#D5B173]">
              {{ selectedList.length }} {{ t('builder.piecesCount') }}
            </span>
          </div>

          <div class="space-y-2.5 max-h-44 lg:max-h-56 overflow-y-auto">
            <div
              v-for="item in selectedList"
              :key="item.category"
              class="flex items-center gap-3 p-2.5 rounded-xl bg-[#F8F5F0] dark:bg-[#141210] border border-[#E5DDD0] dark:border-[#2C2620]"
            >
              <span
                class="w-7 h-7 rounded-lg border border-black/15 shrink-0"
                :style="{ backgroundColor: item.color.hex }"
              />
              <div class="min-w-0 flex-1">
                <p class="text-xs font-bold text-[#1E1B18] dark:text-[#F4EFE8] truncate">
                  {{ locale === 'ar' ? item.product.nameAr : item.product.nameEn }}
                </p>
                <p class="text-[11px] text-[#6E6358] dark:text-[#A3988C] truncate">
                  {{ locale === 'ar' ? item.color.nameAr : item.color.nameEn }}
                </p>
              </div>
            </div>
          </div>

          <!-- WhatsApp Message Preview -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-[#6E6358] dark:text-[#A3988C]">
                {{ t('visualizer.messagePreview') }}
              </span>
              <button
                id="copy-whatsapp-msg-btn"
                type="button"
                @click="copyMessage"
                class="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6B3B] dark:text-[#D5B173] hover:underline cursor-pointer"
              >
                <Check v-if="copied" class="w-3.5 h-3.5" />
                <Copy v-else class="w-3.5 h-3.5" />
                <span>{{ copied ? t('visualizer.copied') : t('visualizer.copyMessage') }}</span>
              </button>
            </div>
            <pre
              class="p-3 rounded-xl bg-[#F8F5F0] dark:bg-[#141210] border border-[#E5DDD0] dark:border-[#2C2620] text-[11px] leading-relaxed text-[#3A332C] dark:text-[#CFC6BA] whitespace-pre-wrap font-sans max-h-36 overflow-y-auto"
            >{{ whatsappText }}</pre>
          </div>
        </div>

        <div class="space-y-2.5 pt-2 border-t border-[#E5DDD0] dark:border-[#2C2620]">
          <!-- Save 3D Snapshot & GLB Model -->
          <div class="grid grid-cols-2 gap-2">
            <button
              id="save-3d-image-btn"
              type="button"
              @click="save3DImage"
              class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F4ECE0] hover:bg-[#EAE0CF] dark:bg-[#262019] dark:hover:bg-[#322A21] text-[#2A221B] dark:text-[#EAE3D8] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Camera class="w-4 h-4 text-[#9A6B3B] dark:text-[#D5B173]" />
              <span>{{ t('visualizer.saveImage') }}</span>
            </button>

            <button
              id="save-3d-glb-btn"
              type="button"
              @click="save3DModel"
              class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F4ECE0] hover:bg-[#EAE0CF] dark:bg-[#262019] dark:hover:bg-[#322A21] text-[#2A221B] dark:text-[#EAE3D8] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download class="w-4 h-4 text-[#9A6B3B] dark:text-[#D5B173]" />
              <span>{{ t('visualizer.saveGlb') }}</span>
            </button>
          </div>

          <!-- Share 3D Image + Design directly (Native Share on mobile, Download + WhatsApp fallback on desktop) -->
          <button
            id="share-3d-whatsapp-btn"
            type="button"
            @click="share3DToWhatsApp"
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#25D366] text-[#1D9F4D] dark:text-[#4ADE80] hover:bg-[#25D366]/10 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <Share2 class="w-4 h-4" />
            <span>{{ t('visualizer.shareImage') }}</span>
          </button>

          <a
            id="send-design-whatsapp-btn"
            :href="buildWhatsAppUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#25D366]/20 transition-all"
          >
            <MessageCircle class="w-5 h-5 fill-current" />
            <span>{{ t('visualizer.sendDesign') }}</span>
          </a>

          <button
            type="button"
            @click="$emit('close')"
            class="w-full py-2.5 rounded-xl border border-[#DED5C8] dark:border-[#332C25] text-xs sm:text-sm font-semibold text-[#5C5349] dark:text-[#B8AEA2] hover:bg-[#F1ECE4] dark:hover:bg-[#241F1B] transition-colors cursor-pointer"
          >
            {{ t('visualizer.close') }}
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { X, RotateCcw, RotateCw, MessageCircle, Copy, Check, Camera, Download, Share2 } from 'lucide-vue-next'

defineEmits<{ close: [] }>()

const { t, locale } = useI18n()
const { isDark } = useTheme()
const { selectedPieces, selectedList, buildWhatsAppMessage, buildWhatsAppUrl } =
  useRoomBuilder()

const canvasContainer = ref<HTMLDivElement | null>(null)
const copied = ref(false)
const autoRotate = ref(false)

const whatsappText = computed(() => buildWhatsAppMessage())

const copyMessage = async () => {
  try {
    await navigator.clipboard.writeText(whatsappText.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // ignore clipboard error
  }
}

let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let controls: OrbitControls
let animFrameId: number
let furnitureGroup: THREE.Group

const resetCamera = () => {
  if (!camera || !controls) return
  autoRotate.value = false
  controls.autoRotate = false
  camera.position.set(5.4, 4.1, 6.2)
  controls.target.set(0, 0.9, 0)
  controls.update()
}

const rotateRoom = (angleDelta: number) => {
  if (!camera || !controls) return
  const offset = camera.position.clone().sub(controls.target)
  offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), angleDelta)
  camera.position.copy(controls.target).add(offset)
  controls.update()
}

const toggleAutoRotate = () => {
  autoRotate.value = !autoRotate.value
  if (controls) {
    controls.autoRotate = autoRotate.value
    controls.autoRotateSpeed = 2.0
  }
}

const get3DSnapshotBlob = (): Promise<Blob | null> => {
  return new Promise((resolve) => {
    if (!renderer || !scene || !camera) return resolve(null)
    renderer.render(scene, camera)
    renderer.domElement.toBlob((blob) => resolve(blob), 'image/png')
  })
}

const save3DImage = async () => {
  const blob = await get3DSnapshotBlob()
  if (!blob) return
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'room-store-3d-design.png'
  a.click()
  URL.revokeObjectURL(url)
}

const save3DModel = () => {
  if (!scene) return
  const exporter = new GLTFExporter()
  exporter.parse(
    scene,
    (result) => {
      const blob =
        result instanceof ArrayBuffer
          ? new Blob([result], { type: 'model/gltf-binary' })
          : new Blob([JSON.stringify(result)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = result instanceof ArrayBuffer ? 'room-store-3d.glb' : 'room-store-3d.gltf'
      a.click()
      URL.revokeObjectURL(url)
    },
    (err) => {
      console.error('GLB export error:', err)
    },
    { binary: true },
  )
}

const share3DToWhatsApp = async () => {
  const blob = await get3DSnapshotBlob()
  if (blob && typeof navigator !== 'undefined' && navigator.share) {
    const file = new File([blob], 'room-store-3d-design.png', { type: 'image/png' })
    const shareData: ShareData = {
      title: 'Room Store 3D Design',
      text: whatsappText.value,
      files: [file],
    }
    if (!navigator.canShare || navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData)
        return
      } catch {
        // User canceled or share unsupported, fall through
      }
    }
  }
  await save3DImage()
  window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer')
}

const createWoodTexture = (hex: string) => {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')!
  ctx.fillStyle = hex
  ctx.fillRect(0, 0, 256, 256)

  // Subtle realistic wood grain streaks
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * 256
    const w = 1 + Math.random() * 2.5
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)'
    ctx.fillRect(x, 0, w, 256)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

const buildRoomShell = (targetScene: THREE.Scene) => {
  const floorTex = createWoodTexture(isDark.value ? '#332A22' : '#D4BFA6')
  floorTex.repeat.set(3, 3)
  const floorGeo = new THREE.BoxGeometry(7.2, 0.12, 6.4)
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.72,
    metalness: 0.04,
  })
  const floor = new THREE.Mesh(floorGeo, floorMat)
  floor.position.set(0, -0.06, 0)
  floor.receiveShadow = true
  targetScene.add(floor)

  // Soft woven rug under center
  const rugGeo = new THREE.BoxGeometry(3.6, 0.025, 2.8)
  const rugMat = new THREE.MeshStandardMaterial({
    color: isDark.value ? 0x3b3530 : 0xefe9df,
    roughness: 0.96,
  })
  const rug = new THREE.Mesh(rugGeo, rugMat)
  rug.position.set(0, 0.012, 0.35)
  rug.receiveShadow = true
  targetScene.add(rug)

  // Back wall + baseboard
  const wallMat = new THREE.MeshStandardMaterial({
    color: isDark.value ? 0x24201c : 0xf2ece3,
    roughness: 0.9,
  })
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.2, 0.14), wallMat)
  backWall.position.set(0, 1.6, -3.13)
  backWall.receiveShadow = true
  targetScene.add(backWall)

  // Left wall
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.2, 6.4), wallMat)
  leftWall.position.set(-3.53, 1.6, 0)
  leftWall.receiveShadow = true
  targetScene.add(leftWall)

  // Baseboard trim
  const trimMat = new THREE.MeshStandardMaterial({
    color: isDark.value ? 0x1a1714 : 0xe4ddd2,
    roughness: 0.6,
  })
  const trimBack = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.12, 0.03), trimMat)
  trimBack.position.set(0, 0.06, -3.05)
  targetScene.add(trimBack)
  const trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 6.3), trimMat)
  trimLeft.position.set(-3.45, 0.06, 0)
  targetScene.add(trimLeft)
}

const createWardrobeMesh = (mainHex: string, accentHex: string, style = 'tall-hinged') => {
  const group = new THREE.Group()
  const mainMat = new THREE.MeshStandardMaterial({
    map: createWoodTexture(mainHex),
    roughness: 0.52,
    metalness: 0.06,
  })
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.28, metalness: 0.72 })
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x1a1714, roughness: 0.8 })
  const mirrorMat = new THREE.MeshStandardMaterial({ color: 0xc9d1d6, roughness: 0.08, metalness: 0.88 })

  if (style === 'sliding') {
    // Wide Kyoto Sliding Wardrobe with 2 overlapping offset sliding panels & recessed grooves
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.25, 0.58), mainMat)
    body.position.y = 1.125
    body.castShadow = true
    body.receiveShadow = true
    group.add(body)

    const doorL = new THREE.Mesh(new THREE.BoxGeometry(1.06, 2.15, 0.04), mainMat)
    doorL.position.set(-0.52, 1.13, 0.305)
    doorL.castShadow = true
    group.add(doorL)

    const doorR = new THREE.Mesh(new THREE.BoxGeometry(1.06, 2.15, 0.04), mainMat)
    doorR.position.set(0.52, 1.13, 0.335)
    doorR.castShadow = true
    group.add(doorR)

    const grooveL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.6, 0.02), accentMat)
    grooveL.position.set(-0.98, 1.13, 0.33)
    group.add(grooveL)

    const grooveR = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.6, 0.02), accentMat)
    grooveR.position.set(0.98, 1.13, 0.36)
    group.add(grooveR)
  } else if (style === 'mirror') {
    // 3-door Atelier Wardrobe with center full-height mirror door
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.3, 0.6), mainMat)
    body.position.y = 1.15
    body.castShadow = true
    body.receiveShadow = true
    group.add(body)

    const mirrorDoor = new THREE.Mesh(new THREE.BoxGeometry(0.58, 2.16, 0.02), mirrorMat)
    mirrorDoor.position.set(0, 1.16, 0.305)
    group.add(mirrorDoor)

    ;[-0.31, 0.31].forEach((x) => {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.015, 2.16, 0.02), seamMat)
      seam.position.set(x, 1.16, 0.305)
      group.add(seam)
    })

    ;[-0.38, 0.38].forEach((x) => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.85, 0.03), accentMat)
      h.position.set(x, 1.15, 0.325)
      group.add(h)
    })
  } else if (style === 'compact') {
    // Nordic 2-door raised on 4 tapered Scandinavian legs
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.95, 0.56), mainMat)
    body.position.y = 1.15
    body.castShadow = true
    body.receiveShadow = true
    group.add(body)

    const legGeo = new THREE.BoxGeometry(0.06, 0.22, 0.06)
    ;[
      [-0.62, 0.11, -0.2],
      [0.62, 0.11, -0.2],
      [-0.62, 0.11, 0.2],
      [0.62, 0.11, 0.2],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, mainMat)
      leg.position.set(x!, y!, z!)
      leg.castShadow = true
      group.add(leg)
    })

    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1.85, 0.02), seamMat)
    seam.position.set(0, 1.15, 0.285)
    group.add(seam)

    ;[-0.07, 0.07].forEach((x) => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.4, 0.03), accentMat)
      h.position.set(x, 1.15, 0.305)
      group.add(h)
    })
  } else if (style === 'fluted') {
    // Venice Fluted Wardrobe with vertical 3D ribbed slats & brass plinth
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.1, 0.58), accentMat)
    plinth.position.y = 0.05
    plinth.castShadow = true
    group.add(plinth)

    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.2, 0.6), mainMat)
    body.position.y = 1.2
    body.castShadow = true
    body.receiveShadow = true
    group.add(body)

    // 14 vertical fluted ribs
    for (let i = -7; i <= 7; i++) {
      if (i === 0) continue
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.035, 2.1, 0.025), mainMat)
      slat.position.set(i * 0.13, 1.2, 0.31)
      slat.castShadow = true
      group.add(slat)
    }

    ;[-0.06, 0.06].forEach((x) => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.9, 0.04), accentMat)
      h.position.set(x, 1.2, 0.335)
      group.add(h)
    })
  } else if (style === 'slim') {
    // Slim 2-door modern wardrobe
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.15, 0.54), mainMat)
    body.position.y = 1.075
    body.castShadow = true
    body.receiveShadow = true
    group.add(body)

    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.015, 2.05, 0.02), seamMat)
    seam.position.set(0, 1.08, 0.275)
    group.add(seam)

    ;[-0.06, 0.06].forEach((x) => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.1, 0.03), accentMat)
      h.position.set(x, 1.08, 0.295)
      group.add(h)
    })
  } else {
    // Default tall-hinged 3-door Milano wardrobe
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.25, 0.62), mainMat)
    body.position.y = 1.125
    body.castShadow = true
    body.receiveShadow = true
    group.add(body)

    ;[-0.31, 0.31].forEach((x) => {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.015, 2.15, 0.02), seamMat)
      seam.position.set(x, 1.14, 0.315)
      group.add(seam)
    })

    ;[-0.38, -0.24, 0.38].forEach((x) => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.72, 0.03), accentMat)
      h.position.set(x, 1.15, 0.335)
      h.castShadow = true
      group.add(h)
    })
  }

  return group
}

const createBedMesh = (mainHex: string, accentHex: string, style = 'platform') => {
  const group = new THREE.Group()
  const frameMat = new THREE.MeshStandardMaterial({ map: createWoodTexture(mainHex), roughness: 0.6, metalness: 0.06 })
  const fabricMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.85 })
  const sheetMat = new THREE.MeshStandardMaterial({ color: 0xf5f1ea, roughness: 0.9 })

  const width = style === 'king-timber' ? 2.15 : style === 'boucle' ? 1.8 : 1.95
  const baseHeight = style === 'storage' ? 0.42 : 0.26

  // Frame base
  const base = new THREE.Mesh(new THREE.BoxGeometry(width, baseHeight, 2.2), frameMat)
  base.position.y = baseHeight / 2
  base.castShadow = true
  base.receiveShadow = true
  group.add(base)

  if (style === 'storage') {
    // Visible storage drawer seams on sides & front
    const drawerLine = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.02, 0.015, 0.02),
      new THREE.MeshStandardMaterial({ color: 0x1a1714 }),
    )
    drawerLine.position.set(0, 0.22, 1.105)
    group.add(drawerLine)
  }

  // Headboard variations
  if (style === 'boucle') {
    // Curved plush bouclé headboard
    const hb = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 1.05, 0.18), fabricMat)
    hb.position.set(0, 0.65, -1.03)
    hb.castShadow = true
    group.add(hb)
    const topRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, width + 0.08, 16), fabricMat)
    topRoll.rotation.z = Math.PI / 2
    topRoll.position.set(0, 1.17, -1.03)
    group.add(topRoll)
  } else if (style === 'king-timber') {
    // Solid timber slatted headboard
    const hb = new THREE.Mesh(new THREE.BoxGeometry(width + 0.12, 1.25, 0.12), frameMat)
    hb.position.set(0, 0.72, -1.04)
    hb.castShadow = true
    group.add(hb)
  } else {
    const hb = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 1.15, 0.14), fabricMat)
    hb.position.set(0, 0.65, -1.03)
    hb.castShadow = true
    group.add(hb)
  }

  // Mattress
  const mattressY = baseHeight + 0.11
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(width - 0.12, 0.24, 2.04), sheetMat)
  mattress.position.set(0, mattressY, 0.02)
  mattress.castShadow = true
  mattress.receiveShadow = true
  group.add(mattress)

  // Accent throw blanket
  const throwBlanket = new THREE.Mesh(new THREE.BoxGeometry(width - 0.1, 0.05, 0.72), fabricMat)
  throwBlanket.position.set(0, mattressY + 0.11, 0.56)
  throwBlanket.castShadow = true
  group.add(throwBlanket)

  // Two pillows
  ;[-0.44, 0.44].forEach((x) => {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 0.42), sheetMat)
    pillow.position.set(x, mattressY + 0.17, -0.7)
    pillow.rotation.x = 0.15
    pillow.castShadow = true
    group.add(pillow)
  })

  return group
}

const createNightstandMesh = (mainHex: string, accentHex: string, style = 'two-drawer') => {
  const group = new THREE.Group()
  const mainMat = new THREE.MeshStandardMaterial({ map: createWoodTexture(mainHex), roughness: 0.58 })
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.3, metalness: 0.65 })

  if (style === 'pedestal') {
    // Solid pedestal block nightstand (no legs)
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.45), mainMat)
    box.position.y = 0.27
    box.castShadow = true
    box.receiveShadow = true
    group.add(box)

    ;[0.38, 0.18].forEach((y) => {
      const pull = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.02), accentMat)
      pull.position.set(0, y, 0.235)
      group.add(pull)
    })
  } else if (style === 'open-shelf') {
    // Top drawer + open lower cubby + legs
    const topBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.45), mainMat)
    topBox.position.y = 0.45
    topBox.castShadow = true
    group.add(topBox)

    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.43), mainMat)
    shelf.position.y = 0.18
    shelf.castShadow = true
    group.add(shelf)

    ;[-0.25, 0.25].forEach((x) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.43), mainMat)
      side.position.set(x, 0.28, 0)
      group.add(side)
    })

    const pull = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.02), accentMat)
    pull.position.set(0, 0.45, 0.235)
    group.add(pull)
  } else {
    // Classic 2-drawer on 4 legs
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.45), mainMat)
    box.position.y = 0.32
    box.castShadow = true
    box.receiveShadow = true
    group.add(box)

    const legGeo = new THREE.BoxGeometry(0.05, 0.1, 0.05)
    ;[
      [-0.22, 0.05, -0.17],
      [0.22, 0.05, -0.17],
      [-0.22, 0.05, 0.17],
      [0.22, 0.05, 0.17],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, mainMat)
      leg.position.set(x!, y!, z!)
      leg.castShadow = true
      group.add(leg)
    })

    ;[0.42, 0.24].forEach((y) => {
      const pull = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.02), accentMat)
      pull.position.set(0, y, 0.235)
      group.add(pull)
    })
  }

  // Bedside lamp on top
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.14, 16), accentMat)
  lampBase.position.set(0, 0.63, 0)
  lampBase.castShadow = true
  group.add(lampBase)

  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.14, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0xf7efe2, emissive: 0xffd28a, emissiveIntensity: 0.35 }),
  )
  lampShade.position.set(0, 0.77, 0)
  group.add(lampShade)

  return group
}

const createDresserMesh = (mainHex: string, accentHex: string, style = 'round-mirror') => {
  const group = new THREE.Group()
  const mainMat = new THREE.MeshStandardMaterial({ map: createWoodTexture(mainHex), roughness: 0.55 })
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.3, metalness: 0.6 })
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xdbe3e8, roughness: 0.12, metalness: 0.85 })

  const width = style === 'wide-vanity' ? 1.55 : 1.3
  const topHeight = style === 'wide-vanity' ? 0.34 : 0.24

  const top = new THREE.Mesh(new THREE.BoxGeometry(width, topHeight, 0.48), mainMat)
  top.position.y = 0.72
  top.castShadow = true
  top.receiveShadow = true
  group.add(top)

  const legGeo = new THREE.BoxGeometry(0.06, 0.6, 0.06)
  const lx = width / 2 - 0.1
  ;[
    [-lx, 0.3, -0.18],
    [lx, 0.3, -0.18],
    [-lx, 0.3, 0.18],
    [lx, 0.3, 0.18],
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, mainMat)
    leg.position.set(x!, y!, z!)
    leg.castShadow = true
    group.add(leg)
  })

  if (style === 'wide-vanity') {
    // Rectangular framed mirror + 4 drawer pulls
    const mFrame = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.72, 0.04), mainMat)
    mFrame.position.set(0, 1.32, -0.18)
    mFrame.castShadow = true
    group.add(mFrame)

    const mGlass = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.045), glassMat)
    mGlass.position.set(0, 1.32, -0.175)
    group.add(mGlass)

    ;[-0.4, 0.4].forEach((x) => {
      ;[0.78, 0.64].forEach((y) => {
        const pull = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.02), accentMat)
        pull.position.set(x, y, 0.25)
        group.add(pull)
      })
    })
  } else {
    // Round mirror + 2 drawer pulls
    const mirrorFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 32), mainMat)
    mirrorFrame.rotation.x = Math.PI / 2
    mirrorFrame.position.set(0, 1.38, -0.16)
    mirrorFrame.castShadow = true
    group.add(mirrorFrame)

    const mirrorGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.045, 32), glassMat)
    mirrorGlass.rotation.x = Math.PI / 2
    mirrorGlass.position.set(0, 1.38, -0.155)
    group.add(mirrorGlass)

    ;[-0.3, 0.3].forEach((x) => {
      const pull = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.02), accentMat)
      pull.position.set(x, 0.72, 0.25)
      group.add(pull)
    })
  }

  return group
}

const createVitrineMesh = (mainHex: string, accentHex: string, style = 'double-glass') => {
  const group = new THREE.Group()
  const mainMat = new THREE.MeshStandardMaterial({ map: createWoodTexture(mainHex), roughness: 0.5 })
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdce6ea,
    transparent: true,
    opacity: 0.35,
    roughness: 0.1,
    metalness: 0.2,
  })
  const ledMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: 0xffd28a,
    emissiveIntensity: 0.45,
  })

  const w = style === 'wide-vitrine' ? 1.55 : style === 'tall-glass' ? 0.85 : 1.06
  const h = style === 'wide-vitrine' ? 1.95 : 2.1

  const back = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, h, 0.06), mainMat)
  back.position.set(0, h / 2, -0.2)
  back.castShadow = true
  group.add(back)

  ;[-w / 2 + 0.03, w / 2 - 0.03].forEach((x) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.44), mainMat)
    side.position.set(x, h / 2, 0)
    side.castShadow = true
    group.add(side)
  })

  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.46), mainMat)
  top.position.set(0, h - 0.02, 0)
  top.castShadow = true
  group.add(top)

  const bottom = new THREE.Mesh(
    new THREE.BoxGeometry(w, style === 'wide-vitrine' ? 0.52 : 0.14, 0.46),
    mainMat,
  )
  bottom.position.set(0, style === 'wide-vitrine' ? 0.26 : 0.07, 0)
  bottom.castShadow = true
  group.add(bottom)

  // Shelves with warm LED strip
  const shelfLevels = style === 'tall-glass' ? [0.5, 0.95, 1.4, 1.78] : [0.65, 1.12, 1.58]
  shelfLevels.forEach((y) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, 0.025, 0.38), ledMat)
    shelf.position.set(0, y, -0.01)
    group.add(shelf)
  })

  // Glass front
  const glassFront = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, h - 0.25, 0.02), glassMat)
  glassFront.position.set(0, h / 2 + 0.05, 0.21)
  group.add(glassFront)

  return group
}

const populateFurniture = () => {
  if (!furnitureGroup) return
  furnitureGroup.clear()

  const pieces = selectedPieces.value

  if (pieces.wardrobe) {
    const mesh = createWardrobeMesh(
      pieces.wardrobe.color.hex,
      pieces.wardrobe.color.accentHex,
      pieces.wardrobe.product.style,
    )
    mesh.position.set(-2.95, 0, -1.2)
    mesh.rotation.y = Math.PI / 2
    furnitureGroup.add(mesh)
  }

  if (pieces.bed) {
    const mesh = createBedMesh(
      pieces.bed.color.hex,
      pieces.bed.color.accentHex,
      pieces.bed.product.style,
    )
    mesh.position.set(0.1, 0, -1.85)
    furnitureGroup.add(mesh)
  }

  if (pieces.nightstand) {
    const mesh = createNightstandMesh(
      pieces.nightstand.color.hex,
      pieces.nightstand.color.accentHex,
      pieces.nightstand.product.style,
    )
    mesh.position.set(-1.35, 0, -2.65)
    furnitureGroup.add(mesh)
  }

  if (pieces.dresser) {
    const mesh = createDresserMesh(
      pieces.dresser.color.hex,
      pieces.dresser.color.accentHex,
      pieces.dresser.product.style,
    )
    mesh.position.set(2.35, 0, -2.6)
    furnitureGroup.add(mesh)
  }

  if (pieces.vitrine) {
    const mesh = createVitrineMesh(
      pieces.vitrine.color.hex,
      pieces.vitrine.color.accentHex,
      pieces.vitrine.product.style,
    )
    mesh.position.set(2.75, 0, -0.4)
    mesh.rotation.y = -Math.PI / 2
    furnitureGroup.add(mesh)
  }
}

onMounted(() => {
  const container = canvasContainer.value
  if (!container) return

  scene = new THREE.Scene()
  scene.background = new THREE.Color(isDark.value ? 0x181512 : 0xefe9e0)

  camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100)
  camera.position.set(5.4, 4.1, 6.2)

  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  container.appendChild(renderer.domElement)

  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.06
  controls.maxPolarAngle = Math.PI / 2 - 0.04
  controls.minDistance = 3
  controls.maxDistance = 14
  controls.target.set(0, 0.9, 0)
  controls.update()

  // Architectural Lighting
  const ambientLight = new THREE.AmbientLight(0xfff8ee, 0.85)
  scene.add(ambientLight)

  const sunLight = new THREE.DirectionalLight(0xfff5e4, 1.35)
  sunLight.position.set(5, 8, 5)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.width = 1024
  sunLight.shadow.mapSize.height = 1024
  sunLight.shadow.camera.near = 0.5
  sunLight.shadow.camera.far = 25
  scene.add(sunLight)

  const fillLight = new THREE.DirectionalLight(0xe6eef8, 0.45)
  fillLight.position.set(-5, 4, -3)
  scene.add(fillLight)

  buildRoomShell(scene)

  furnitureGroup = new THREE.Group()
  scene.add(furnitureGroup)
  populateFurniture()

  const animate = () => {
    animFrameId = requestAnimationFrame(animate)
    controls.update()
    renderer.render(scene, camera)
  }
  animate()

  const onResize = () => {
    if (!container || !renderer || !camera) return
    camera.aspect = container.clientWidth / container.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(container.clientWidth, container.clientHeight)
  }
  window.addEventListener('resize', onResize)

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    cancelAnimationFrame(animFrameId)
    controls.dispose()
    renderer.dispose()
  })
})
</script>
