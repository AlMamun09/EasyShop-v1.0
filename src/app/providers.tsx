import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { useThemeStore } from '@/shared/stores/themeStore'
import '@/shared/i18n'

function ThemeInitializer({ children }: { children: React.ReactNode }) {
  const setTheme = useThemeStore((s) => s.setTheme)
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    setTheme(theme)
  }, [theme, setTheme])

  return <>{children}</>
}

export function Providers() {
  return (
    <ThemeInitializer>
      <RouterProvider router={router} />
    </ThemeInitializer>
  )
}
