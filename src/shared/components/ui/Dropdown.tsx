import { useState, useRef, useEffect, useCallback } from 'react'
import { ChevronDown, Check } from 'lucide-react'

interface DropdownOption {
  value: string
  label: string
  subtitle?: string
  icon?: React.ReactNode
}

interface DropdownProps {
  label?: string
  value: string
  onChange: (value: string) => void
  options: DropdownOption[]
  placeholder?: string
}

export function Dropdown({ label, value, onChange, options, placeholder }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const [{ top, bottom, left, width, up }, setPos] = useState({ top: 0, bottom: 0, left: 0, width: 0, up: false })

  const updatePos = useCallback(() => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect()
      const vh = window.innerHeight
      const est = options.length * 40 + 16
      const below = vh - r.bottom
      setPos({
        top: r.bottom + 4,
        bottom: vh - r.top + 4,
        left: r.left,
        width: r.width,
        up: below < est && r.top > below,
      })
    }
  }, [options])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!open) return
    updatePos()
    window.addEventListener('scroll', updatePos, true)
    window.addEventListener('resize', updatePos)
    return () => {
      window.removeEventListener('scroll', updatePos, true)
      window.removeEventListener('resize', updatePos)
    }
  }, [open, updatePos])

  const selected = options.find((o) => o.value === value)

  return (
    <div ref={ref} className="relative flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {label}
        </label>
      )}
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={`
          flex w-full items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-left
          transition-all duration-150 min-h-[44px]
          ${open
            ? 'border-brand-500 ring-2 ring-brand-500/20 shadow-sm'
            : 'border-neutral-300 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-600'
          }
          dark:bg-neutral-900 dark:text-neutral-100 cursor-pointer
        `}
      >
        {selected?.icon && <span className="shrink-0">{selected.icon}</span>}
        <span className={`flex-1 text-base ${selected ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400'}`}>
          {selected ? selected.label : (placeholder || 'Select...')}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-neutral-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <>
          <div
            style={{
              position: 'fixed',
              [up ? 'bottom' : 'top']: up ? bottom : top,
              left,
              width,
              maxHeight: up
                ? `calc(${bottom}px - 16px)`
                : `calc(100vh - ${top}px - 16px)`,
            }}
            className="z-50 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => { onChange(opt.value); setOpen(false) }}
                  className={`
                    flex w-full items-center gap-3 px-4 py-3 text-left transition-colors
                    ${isSelected
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'
                      : 'text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }
                    cursor-pointer
                  `}
                >
                  {opt.icon && (
                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                      isSelected
                        ? 'bg-brand-100 dark:bg-brand-900/30'
                        : 'bg-neutral-100 dark:bg-neutral-800'
                    }`}>
                      {opt.icon}
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{opt.label}</p>
                    {opt.subtitle && (
                      <p className="text-xs text-neutral-400 truncate">{opt.subtitle}</p>
                    )}
                  </div>
                  {isSelected && <Check size={16} className="shrink-0 text-brand-600" />}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
