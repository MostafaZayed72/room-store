export function useTheme() {
  const isDark = useState<boolean>('roomstore-dark', () => {
    if (import.meta.client) {
      return document.documentElement.classList.contains('dark')
    }
    return false
  })

  const applyTheme = (dark: boolean) => {
    if (!import.meta.client) return
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('roomstore-theme', dark ? 'dark' : 'light')
  }

  const initTheme = () => {
    if (!import.meta.client) return
    const saved = localStorage.getItem('roomstore-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = saved ? saved === 'dark' : prefersDark
    isDark.value = dark
    applyTheme(dark)
  }

  const toggleTheme = () => {
    isDark.value = !isDark.value
    applyTheme(isDark.value)
  }

  return {
    isDark,
    initTheme,
    toggleTheme,
  }
}
