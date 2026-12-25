import ar from '~/locales/ar.json'
import en from '~/locales/en.json'

type Locale = 'ar' | 'en'

const messages: Record<Locale, typeof ar> = { ar, en }

export function useI18n() {
  const locale = useState<Locale>('roomstore-locale', () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('roomstore-locale')
      if (saved === 'en' || saved === 'ar') return saved
    }
    return 'ar'
  })

  const isRtl = computed(() => locale.value === 'ar')

  const applyLocaleToDom = (loc: Locale) => {
    if (!import.meta.client) return
    document.documentElement.lang = loc
    document.documentElement.dir = loc === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('roomstore-locale', loc)
  }

  const setLocale = (loc: Locale) => {
    locale.value = loc
    applyLocaleToDom(loc)
  }

  const toggleLocale = () => {
    setLocale(locale.value === 'ar' ? 'en' : 'ar')
  }

  const t = (path: string): any => {
    const parts = path.split('.')
    let current: any = messages[locale.value]
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part]
      } else {
        return path
      }
    }
    return current
  }

  const localizedName = (item: { nameAr: string; nameEn: string }) => {
    return locale.value === 'ar' ? item.nameAr : item.nameEn
  }

  return {
    locale,
    isRtl,
    setLocale,
    toggleLocale,
    t,
    localizedName,
    applyLocaleToDom,
  }
}
