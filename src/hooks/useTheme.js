import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // Storage can be unavailable in private browsing; use the system setting.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const userSelectedTheme = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme

    if (userSelectedTheme.current) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme)
      } catch {
        // The selected theme still applies for this page session.
      }
    }
  }, [theme])

  useEffect(() => {
    let hasSavedPreference = false
    try {
      hasSavedPreference = window.localStorage.getItem(STORAGE_KEY) !== null
    } catch {
      // If storage is unavailable, keep following the system preference.
    }

    if (hasSavedPreference) return undefined

    const systemPreference = window.matchMedia('(prefers-color-scheme: dark)')
    const updateFromSystem = (event) => setTheme(event.matches ? 'dark' : 'light')
    systemPreference.addEventListener('change', updateFromSystem)

    return () => systemPreference.removeEventListener('change', updateFromSystem)
  }, [])

  const toggleTheme = () => {
    userSelectedTheme.current = true
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
