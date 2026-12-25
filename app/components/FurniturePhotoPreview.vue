<template>
  <div class="w-full h-full relative bg-[#EAE4DA] dark:bg-[#221D19] overflow-hidden">
    <!-- Hidden source image -->
    <img
      ref="imgRef"
      :src="src"
      :alt="alt"
      crossorigin="anonymous"
      class="w-full h-full object-cover"
      :class="{ 'opacity-0': canvasReady }"
      @load="renderRecolored"
    />

    <!-- Photorealistic canvas with background-preserving furniture recoloring -->
    <canvas
      ref="canvasRef"
      class="absolute inset-0 w-full h-full object-cover transition-opacity duration-200"
      :class="canvasReady ? 'opacity-100' : 'opacity-0'"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
  targetHex: string
  defaultHex?: string
}>()

const imgRef = ref<HTMLImageElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const canvasReady = ref(false)

let originalImageData: ImageData | null = null
let cachedSrc = ''

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '')
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

const rgbToHsl = (r: number, g: number, b: number): [number, number, number] => {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }
  return [h, s, l]
}

const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
  let r: number, g: number, b: number
  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1 / 6) return p + (q - p) * 6 * t
      if (t < 1 / 2) return q
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
      return p
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1 / 3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1 / 3)
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]
}

const applyColorToCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas || !originalImageData) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // If user is on the default/original color, show original crisp photo
  if (props.defaultHex && props.targetHex.toLowerCase() === props.defaultHex.toLowerCase()) {
    ctx.putImageData(originalImageData, 0, 0)
    canvasReady.value = true
    return
  }

  const srcData = originalImageData.data
  const out = ctx.createImageData(originalImageData.width, originalImageData.height)
  const dst = out.data

  const w = originalImageData.width
  const h = originalImageData.height

  // Sample top-left & top-right corner studio background color
  const idxTL = (10 * w + 10) * 4
  const idxTR = (10 * w + (w - 10)) * 4
  const bgR = ((srcData[idxTL] || 225) + (srcData[idxTR] || 225)) / 2
  const bgG = ((srcData[idxTL + 1] || 220) + (srcData[idxTR + 1] || 220)) / 2
  const bgB = ((srcData[idxTL + 2] || 212) + (srcData[idxTR + 2] || 212)) / 2

  const [tr, tg, tb] = hexToRgb(props.targetHex)
  const [targetH, targetS, targetL] = rgbToHsl(tr, tg, tb)

  // Compute lightness shift relative to a mid-tone wood (~0.45)
  const lBias = targetL - 0.44

  for (let i = 0; i < srcData.length; i += 4) {
    const r = srcData[i]!
    const g = srcData[i + 1]!
    const b = srcData[i + 2]!
    const a = srcData[i + 3]!

    // Distance from studio wall/floor background
    const dr = r - bgR
    const dg = g - bgG
    const db = b - bgB
    const distFromBg = Math.sqrt(dr * dr + dg * dg + db * db)

    // Also check if pixel is bright neutral studio shadow/floor
    const maxC = Math.max(r, g, b)
    const minC = Math.min(r, g, b)
    const chroma = maxC - minC
    const brightness = (r + g + b) / 3

    // Smooth mask: 0 = background (untouched), 1 = furniture (recolored)
    let mask = 0
    if (distFromBg > 24 && (chroma > 14 || brightness < 175)) {
      mask = Math.min(1, (distFromBg - 24) / 32)
    }

    if (mask <= 0.01) {
      dst[i] = r
      dst[i + 1] = g
      dst[i + 2] = b
      dst[i + 3] = a
    } else {
      const [, origS, origL] = rgbToHsl(r, g, b)
      // Preserve wood grain & shading while shifting hue/saturation/lightness to target color
      const newL = Math.max(0.06, Math.min(0.92, origL + lBias * 0.55))
      const newS = Math.min(0.95, targetS * 0.85 + origS * 0.15)
      const [nr, ng, nb] = hslToRgb(targetH, newS, newL)

      dst[i] = Math.round(r * (1 - mask) + nr * mask)
      dst[i + 1] = Math.round(g * (1 - mask) + ng * mask)
      dst[i + 2] = Math.round(b * (1 - mask) + nb * mask)
      dst[i + 3] = a
    }
  }

  ctx.putImageData(out, 0, 0)
  canvasReady.value = true
}

const renderRecolored = () => {
  const img = imgRef.value
  const canvas = canvasRef.value
  if (!img || !canvas || !img.complete || img.naturalWidth === 0) return

  if (cachedSrc !== props.src || !originalImageData) {
    // Downscale slightly for instant <15ms pixel processing while staying razor sharp
    const maxDim = 560
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.round(img.naturalWidth * scale)
    const h = Math.round(img.naturalHeight * scale)
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return
    ctx.drawImage(img, 0, 0, w, h)
    originalImageData = ctx.getImageData(0, 0, w, h)
    cachedSrc = props.src
  }

  applyColorToCanvas()
}

onMounted(() => {
  if (imgRef.value?.complete) {
    renderRecolored()
  }
})

watch(
  () => props.src,
  () => {
    originalImageData = null
    canvasReady.value = false
    nextTick(renderRecolored)
  },
)

watch(
  () => props.targetHex,
  () => {
    applyColorToCanvas()
  },
)
</script>
