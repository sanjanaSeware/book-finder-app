type Props = {
  value: string
  onChange: (next: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-200" htmlFor="book-query">
        Search
      </label>
      <div className="relative">
        <input
          id="book-query"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? 'Search…'}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 pr-11 text-sm text-zinc-100 shadow-sm outline-none transition focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/10 sm:text-base"
          autoComplete="off"
          inputMode="search"
        />
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-400">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M16.5 16.5 21 21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <p className="text-xs text-zinc-500">
        Tip: results update as you type (debounced).
      </p>
    </div>
  )
}

