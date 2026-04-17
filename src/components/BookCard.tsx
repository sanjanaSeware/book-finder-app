import type { Book } from '../types/openLibrary'

type Props = {
  book: Book
}

export function BookCard({ book }: Props) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900/60 hover:shadow-lg hover:shadow-black/20">
      <div className="flex gap-4 p-4">
        <div className="h-28 w-20 shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={`Cover for ${book.title}`}
              className="h-full w-full object-cover transition duration-200 group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-[10px] font-medium text-zinc-500">
                No cover
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold tracking-tight text-zinc-50 sm:text-base">
            {book.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-sm text-zinc-300">
            {book.author}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-950/40 px-2 py-1 text-xs text-zinc-300">
              First published:{' '}
              <span className="ml-1 font-medium text-zinc-100">
                {book.firstPublishYear ?? '—'}
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

