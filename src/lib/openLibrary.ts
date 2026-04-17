import type {
  Book,
  OpenLibrarySearchDoc,
  OpenLibrarySearchResponse,
} from '../types/openLibrary'

function coverUrlFromId(coverId: number, size: 'S' | 'M' | 'L' = 'M') {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}

function docToBook(doc: OpenLibrarySearchDoc): Book {
  const title = doc.title?.trim() || 'Untitled'
  const author =
    doc.author_name?.filter(Boolean).join(', ').trim() || 'Unknown author'

  return {
    key: doc.key,
    title,
    author,
    firstPublishYear: typeof doc.first_publish_year === 'number' ? doc.first_publish_year : null,
    coverUrl: typeof doc.cover_i === 'number' ? coverUrlFromId(doc.cover_i, 'M') : null,
  }
}

export async function searchBooks(
  titleQuery: string,
  options?: { signal?: AbortSignal; limit?: number },
): Promise<Book[]> {
  const q = titleQuery.trim()
  if (!q) return []

  const limit = options?.limit ?? 30
  const url = new URL('https://openlibrary.org/search.json')
  url.searchParams.set('q', q)
  url.searchParams.set('limit', String(limit))

  const res = await fetch(url.toString(), { signal: options?.signal })
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`)
  }

  const data = (await res.json()) as OpenLibrarySearchResponse
  const docs = Array.isArray(data.docs) ? data.docs : []
  return docs.map(docToBook)
}

