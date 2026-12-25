import catalog from '~/data/products.json'

export interface ProductColor {
  id: string
  nameAr: string
  nameEn: string
  hex: string
  accentHex: string
}

export interface Product {
  id: string
  category: string
  nameAr: string
  nameEn: string
  dimensions: string
  price: number
  image: string
  style: string
  colors: ProductColor[]
}

export interface SelectedPiece {
  category: string
  product: Product
  color: ProductColor
}

export function useRoomBuilder() {
  const { locale } = useI18n()

  const selectedPieces = useState<Record<string, SelectedPiece>>('roomstore-selected', () => ({}))

  const categories = catalog.categories
  const products = catalog.products as Product[]
  const readyRooms = catalog.readyRooms

  const selectPiece = (category: string, product: Product, color?: ProductColor) => {
    const chosenColor = color || selectedPieces.value[category]?.color && product.colors.find(c => c.id === selectedPieces.value[category]?.color.id) || product.colors[0]
    if (!chosenColor) return
    selectedPieces.value = {
      ...selectedPieces.value,
      [category]: {
        category,
        product,
        color: chosenColor,
      },
    }
  }

  const updateColor = (category: string, color: ProductColor) => {
    const existing = selectedPieces.value[category]
    if (!existing) return
    selectedPieces.value = {
      ...selectedPieces.value,
      [category]: {
        ...existing,
        color,
      },
    }
  }

  const removePiece = (category: string) => {
    const copy = { ...selectedPieces.value }
    delete copy[category]
    selectedPieces.value = copy
  }

  const clearRoom = () => {
    selectedPieces.value = {}
  }

  const loadPreset = (presetId: string): boolean => {
    const room = readyRooms.find((r) => r.id === presetId)
    if (!room) return false
    const next: Record<string, SelectedPiece> = {}
    for (const [cat, ref] of Object.entries(room.presetPieces)) {
      const prod = products.find((p) => p.id === ref.productId)
      if (!prod) continue
      const col = prod.colors.find((c) => c.id === ref.colorId) || prod.colors[0]
      if (!col) continue
      next[cat] = { category: cat, product: prod, color: col }
    }
    selectedPieces.value = next
    return true
  }

  const selectedList = computed(() => Object.values(selectedPieces.value))
  const selectedCount = computed(() => selectedList.value.length)
  const totalPrice = computed(() =>
    selectedList.value.reduce((sum, item) => sum + item.product.price, 0),
  )

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat(locale.value === 'ar' ? 'ar-EG' : 'en-US').format(amount)
  }

  const buildWhatsAppMessage = () => {
    const isAr = locale.value === 'ar'
    if (selectedList.value.length === 0) {
      return isAr
        ? 'مرحبًا روم ستور، أود الاستفسار عن تصميم غرفة مخصصة.'
        : 'Hello Room Store, I would like to inquire about a custom room design.'
    }

    const header = isAr
      ? 'مرحبًا روم ستور 👋\nهذا هو تصميم الغرفة الخاص بي من باني الأوضة:'
      : 'Hello Room Store 👋\nHere is my custom room design from the Room Builder:'

    const lines = selectedList.value.map((item, idx) => {
      const cat = categories.find((c) => c.id === item.category)
      const catName = cat ? (isAr ? cat.nameAr : cat.nameEn) : item.category
      const prodName = isAr ? item.product.nameAr : item.product.nameEn
      const colorName = isAr ? item.color.nameAr : item.color.nameEn
      const priceStr = formatPrice(item.product.price)
      const curr = isAr ? 'ج.م' : 'EGP'
      return isAr
        ? `${idx + 1}. ${catName}: ${prodName} — اللون: ${colorName} (${priceStr} ${curr})`
        : `${idx + 1}. ${catName}: ${prodName} — Color: ${colorName} (${priceStr} ${curr})`
    })

    const totalLine = isAr
      ? `\nالإجمالي التقديري: ${formatPrice(totalPrice.value)} ج.م`
      : `\nEstimated Total: ${formatPrice(totalPrice.value)} EGP`

    return `${header}\n\n${lines.join('\n')}${totalLine}`
  }

  const buildWhatsAppUrl = () => {
    const text = encodeURIComponent(buildWhatsAppMessage())
    return `https://wa.me/${catalog.whatsappNumber}?text=${text}`
  }

  return {
    categories,
    products,
    readyRooms,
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
    buildWhatsAppMessage,
    buildWhatsAppUrl,
  }
}
