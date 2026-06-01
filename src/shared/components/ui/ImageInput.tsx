import { useRef } from 'react'
import { Upload, X } from 'lucide-react'

interface ImageInputProps {
  value: string
  onChange: (value: string) => void
}

export function ImageInput({ value, onChange }: ImageInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result as string)
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
        Product Image
      </label>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className="relative flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 transition-colors hover:border-brand-400 hover:bg-brand-50/50 dark:border-neutral-700 dark:bg-neutral-800/50 dark:hover:border-brand-500 dark:hover:bg-brand-900/10"
        style={{ width: 160, height: 160 }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
          }}
        />
        {value ? (
          <>
            <img src={value} alt="Preview" className="size-full object-cover" />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onChange('') }}
              className="absolute right-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1.5 text-neutral-400">
            <Upload size={24} />
            <span className="text-xs font-medium">Upload Image</span>
            <span className="text-[10px]">Click or drag & drop</span>
          </div>
        )}
      </div>
    </div>
  )
}
