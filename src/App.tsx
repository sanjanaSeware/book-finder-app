import { useEffect, useMemo, useState } from 'react'
import { ErrorMessage } from './components/ErrorMessage'
import { BookCard } from './components/BookCard'
import { Loader } from './components/Loader'
import { SearchBar } from './components/SearchBar'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { searchBooks } from './lib/openLibrary'
import type { Book } from './types/openLibrary'

export default function App() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 450)

  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleQueryChange = (next: string) => {
    setQuery(next)
    if (!next.trim()) {
      setBooks([])
      setError(null)
      setIsLoading(false)
    }
  }

  const trimmed = debouncedQuery.trim()
  const hasSearch = trimmed.length > 0

  const subtitle = useMemo(() => {
    if (!query.trim()) return 'Search by title, discover your next read.'
    return 'Results are fetched from Open Library.'
  }, [query])

  useEffect(() => {
    if (!hasSearch) return

    const controller = new AbortController()
    ;(async () => {
      try {
        setIsLoading(true)
        setError(null)
        const results = await searchBooks(trimmed, { signal: controller.signal })
        setBooks(results)
      } catch (e) {
        if (controller.signal.aborted) return
        const message = e instanceof Error ? e.message : 'Something went wrong.'
        setError(message)
        setBooks([])
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    })()

    return () => controller.abort()
  }, [hasSearch, trimmed])

  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <header className="flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Book Finder
            </h1>
            <p className="text-pretty text-sm text-zinc-300 sm:text-base">
              {subtitle}
            </p>
          </div>

          <SearchBar
            value={query}
            onChange={handleQueryChange}
            placeholder="Search books by title…"
          />
        </header>

        <main className="mt-8 sm:mt-10">
          {error ? (
            <ErrorMessage message={error} />
          ) : isLoading ? (
            <Loader label="Searching books…" />
          ) : hasSearch && books.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-10 text-center">
              <p className="text-sm text-zinc-300 sm:text-base">
                No results found.
              </p>
              <p className="mt-2 text-xs text-zinc-500 sm:text-sm">
                Try a different title or check spelling.
              </p>
            </div>
          ) : books.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {books.map((b) => (
                <BookCard key={b.key} book={b} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-10 text-center">
              <p className="text-sm text-zinc-300 sm:text-base">
                Start typing to search for books.
              </p>
              <p className="mt-2 text-xs text-zinc-500 sm:text-sm">
                Example: <span className="font-medium text-zinc-300">Dune</span>
                ,{' '}
                <span className="font-medium text-zinc-300">Harry Potter</span>,
                or{' '}
                <span className="font-medium text-zinc-300">The Hobbit</span>.
              </p>
            </div>
          )}
        </main>

        <footer className="mt-10 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:mt-12">
          Data from Open Library. Covers provided when available.
        </footer>
      </div>
    </div>
  )
}
