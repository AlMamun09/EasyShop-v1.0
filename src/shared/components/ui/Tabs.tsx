import { type ReactNode } from 'react'

interface Tab {
  id: string
  label: string
  content?: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
}

export function Tabs({ tabs, activeTab, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex border-b border-neutral-200 dark:border-neutral-800 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer
            ${activeTab === tab.id
              ? 'border-brand-700 text-brand-700 dark:border-brand-500 dark:text-brand-500'
              : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
