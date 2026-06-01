import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'

interface DateInputProps {
  label?: string
  value: string
  onChange: (value: string) => void
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function DateInput({ label, value, onChange }: DateInputProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const [{ top, bottom, left, width, up }, setPos] = useState({ top: 0, bottom: 0, left: 0, width: 0, up: false })
  const [viewDate, setViewDate] = useState(() => {
    if (value) {
      const d = new Date(value + 'T00:00:00')
      return isNaN(d.getTime()) ? new Date() : d
    }
    return new Date()
  })

  const updatePos = useCallback(() => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect()
      const vh = window.innerHeight
      const est = 320
      const below = vh - r.bottom
      setPos({
        top: r.bottom + 4,
        bottom: vh - r.top + 4,
        left: r.left,
        width: r.width,
        up: below < est && r.top > below,
      })
    }
  }, [])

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

  const selectedDate = value ? new Date(value + 'T00:00:00') : null

  const daysInMonth = useMemo(() => {
    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const totalDays = new Date(year, month + 1, 0).getDate()
    return { firstDay, totalDays }
  }, [viewDate.getFullYear(), viewDate.getMonth()])

  function prevMonth() {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))
  }

  function nextMonth() {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))
  }

  function isToday(day: number) {
    const today = new Date()
    return (
      today.getDate() === day &&
      today.getMonth() === viewDate.getMonth() &&
      today.getFullYear() === viewDate.getFullYear()
    )
  }

  function isSelected(day: number) {
    if (!selectedDate) return false
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === viewDate.getMonth() &&
      selectedDate.getFullYear() === viewDate.getFullYear()
    )
  }

  function selectDay(day: number) {
    const m = viewDate.getMonth() + 1
    const d = String(day).padStart(2, '0')
    const month = String(m).padStart(2, '0')
    const y = viewDate.getFullYear()
    onChange(`${y}-${month}-${d}`)
    setOpen(false)
  }

  function todayLabel() {
    if (!value) return ''
    return selectedDate?.toLocaleDateString('en-GB') || ''
  }

  const clearDate = () => {
    onChange('')
    setOpen(false)
  }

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
        <CalendarDays size={18} className="shrink-0 text-neutral-400" />
        <span className={`flex-1 text-base ${value ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400'}`}>
          {value ? todayLabel() : 'Pick a date'}
        </span>
        {value && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); clearDate() }}
            className="text-xs text-neutral-400 hover:text-red-500 mr-1 cursor-pointer"
          >
            Clear
          </button>
        )}
      </button>
      {open && (
        <>
          <div
            style={{
              position: 'fixed',
              [up ? 'bottom' : 'top']: up ? bottom : top,
              left,
              width,
            }}
            className="z-50 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
          >
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={prevMonth}
                className="flex size-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                className="flex size-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium text-neutral-400">
              {DAYS.map((d) => (
                <div key={d} className="py-1">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 text-center text-sm">
              {Array.from({ length: daysInMonth.firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth.totalDays }).map((_, i) => {
                const day = i + 1
                const sel = isSelected(day)
                const today = isToday(day)
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => selectDay(day)}
                    className={`
                      relative mx-auto flex size-9 items-center justify-center rounded-xl text-sm transition-colors
                      ${sel
                        ? 'bg-brand-600 text-white font-semibold shadow-sm'
                        : today
                          ? 'text-brand-600 font-semibold hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-900/20'
                          : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
                      }
                      cursor-pointer
                    `}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
