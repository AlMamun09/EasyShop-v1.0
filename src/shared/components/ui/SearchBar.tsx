import { Search } from 'lucide-react'
import { type InputHTMLAttributes, forwardRef } from 'react'

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ onSearch, className = '', ...props }, ref) => {
    return (
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          ref={ref}
          type="search"
          className={`
            w-full rounded-lg border border-neutral-300 bg-white py-2 pl-10 pr-3 text-base
            placeholder:text-neutral-400
            focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20
            dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100
            min-h-[44px] ${className}
          `}
          {...props}
        />
      </div>
    )
  },
)

SearchBar.displayName = 'SearchBar'
