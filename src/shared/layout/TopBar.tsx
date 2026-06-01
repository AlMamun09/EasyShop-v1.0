import { Menu, Moon, Sun } from 'lucide-react'
import { useThemeStore } from '@/shared/stores/themeStore'

interface TopBarProps {
  onMenuClick: () => void
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const { theme, setTheme } = useThemeStore()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-950">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden cursor-pointer"
        aria-label="Toggle menu"
      >
        <Menu size={22} />
      </button>
      <div className="hidden md:block" />
      <button
        onClick={toggleTheme}
        className="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  )
}
