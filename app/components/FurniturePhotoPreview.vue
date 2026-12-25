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

    <!-- Photorealistic canvas with border flood-fill background isolation -->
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
let cachedMask: Float32Array | null = null
let cachedSrc = ''

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '')
  const num = parseInt(
    clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean,
    16,
  )
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

/**
 * Computes a smooth foreground mask [0..1] using BFS flood-fill from image borders.
 * Background = pixels connected to borders that are neutral/low-chroma and bright,
 * with small color gradient steps. Interior highlights inside furniture are never reached!
 */
const computeForegroundMask = (imgData: ImageData): Float32Array => {
  const w = imgData.width
  const h = imgData.height
  const data = imgData.data
  const n = w * h

  const isBg = new Uint8Array(n)
  const visited = new Uint8Array(n)
  const queue = new Int32Array(n)
  let head = 0
  let tail = 0

  const isNeutralBgPixel = (idx: number) => {
    const p = idx * 4
    const r = data[p]!
    const g = data[p + 1]!
    const b = data[p + 2]!
    const maxC = Math.max(r, g, b)
    const minC = Math.min(r, g, b)
    const chroma = maxC - minC
    const lum = (r + g + b) / 3
    // Catch both dark/neutral floor shadows (chroma < 24, lum > 55) and warm beige plaster walls (chroma < 46, lum > 135)
    return (chroma < 24 && lum > 55) || (chroma < 46 && lum > 135)
  }

  const enqueue = (idx: number) => {
    if (visited[idx]) return
    visited[idx] = 1
    if (isNeutralBgPixel(idx)) {
      isBg[idx] = 1
      queue[tail++] = idx
    }
  }

  // Seed flood-fill from all 4 borders
  for (let x = 0; x < w; x++) {
    enqueue(x)
    enqueue((h - 1) * w + x)
  }
  for (let y = 0; y < h; y++) {
    enqueue(y * w)
    enqueue(y * w + (w - 1))
  }

  // BFS 4-connected
  while (head < tail) {
    const curr = queue[head++]!
    const cx = curr % w
    const cy = (curr - cx) / w
    const cp = curr * 4
    const cr = data[cp]!
    const cg = data[cp + 1]!
    const cb = data[cp + 2]!

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < w - 1 ? curr + 1 : -1,
      cy > 0 ? curr - w : -1,
      cy < h - 1 ? curr + w : -1,
    ]

    for (let k = 0; k < 4; k++) {
      const nb = neighbors[k]!
      if (nb < 0 || visited[nb]) continue
      const np = nb * 4
      const nr = data[np]!
      const ng = data[np + 1]!
      const nbB = data[np + 2]!

      // Stop flood-fill at sharp furniture edges
      const diff = Math.abs(cr - nr) + Math.abs(cg - ng) + Math.abs(cb - nbB)
      if (diff < 32 && isNeutralBgPixel(nb)) {
        visited[nb] = 1
        isBg[nb] = 1
        queue[tail++] = nb
      }
    }
  }

  // Convert binary mask to soft feathered foreground mask (1 = furniture, 0 = background)
  const raw = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    raw[i] = isBg[i] ? 0 : 1
  }

  // Fast 3x3 box blur pass for anti-aliased edges
  const smooth = new Float32Array(n)
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      const sum =
        raw[i - w - 1]! +
        raw[i - w]! +
        raw[i - w + 1]! +
        raw[i - 1]! +
        raw[i]! +
        raw[i + 1]! +
        raw[i + w - 1]! +
        raw[i + w]! +
        raw[i + w + 1]!
      smooth[i] = sum / 9
    }
  }

  return smooth
}

const applyColorToCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas || !originalImageData || !cachedMask) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // If on default original finish, render crisp original photo
  if (props.defaultHex && props.targetHex.toLowerCase() === props.defaultHex.toLowerCase()) {
    ctx.putImageData(originalImageData, 0, 0)
    canvasReady.value = true
    return
  }

  const srcData = originalImageData.data
  const out = ctx.createImageData(originalImageData.width, originalImageData.height)
  const dst = out.data

  const [tr, tg, tb] = hexToRgb(props.targetHex)
  const targetLum = (0.299 * tr + 0.587 * tg + 0.114 * tb) / 255

  // Soften extreme neon saturation slightly so it looks like real wood stain / lacquer
  const avgT = (tr + tg + tb) / 3
  const nr = Math.round(avgT + (tr - avgT) * 0.68)
  const ng = Math.round(avgT + (tg - avgT) * 0.68)
  const nb = Math.round(avgT + (tb - avgT) * 0.68)

  for (let i = 0, p = 0; i < srcData.length; i += 4, p++) {
    const r = srcData[i]!
    const g = srcData[i + 1]!
    const b = srcData[i + 2]!
    const a = srcData[i + 3]!
    let mask = cachedMask[p]!

    // Guard against recoloring bright neutral white sheets or bright plaster walls
    const maxC = Math.max(r, g, b)
    const minC = Math.min(r, g, b)
    const chroma = maxC - minC
    const brightness = (r + g + b) / 3
    if (chroma < 26 && brightness > 182) {
      mask = 0
    }

    if (mask <= 0.02) {
      dst[i] = r
      dst[i + 1] = g
      dst[i + 2] = b
      dst[i + 3] = a
    } else {
      // Preserve real wood grain & shadow luminance from original photo
      const origLum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
      const shade = origLum * (0.65 + targetLum * 0.75)

      const cr = Math.min(255, Math.max(0, Math.round(nr * (0.35 + shade * 0.85))))
      const cg = Math.min(255, Math.max(0, Math.round(ng * (0.35 + shade * 0.85))))
      const cb = Math.min(255, Math.max(0, Math.round(nb * (0.35 + shade * 0.85))))

      dst[i] = Math.round(r * (1 - mask) + cr * mask)
      dst[i + 1] = Math.round(g * (1 - mask) + cg * mask)
      dst[i + 2] = Math.round(b * (1 - mask) + cb * mask)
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
    const maxDim = 480
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.round(img.naturalWidth * scale)
    const h = Math.round(img.naturalHeight * scale)
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return
    ctx.drawImage(img, 0, 0, w, h)
    originalImageData = ctx.getImageData(0, 0, w, h)
    cachedMask = computeForegroundMask(originalImageData)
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
    cachedMask = null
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
