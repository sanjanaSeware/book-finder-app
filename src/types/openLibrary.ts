export type OpenLibrarySearchDoc = {
  key: string
  title?: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
}

export type OpenLibrarySearchResponse = {
  numFound?: number
  docs: OpenLibrarySearchDoc[]
}

export type Book = {
  key: string
  title: string
  author: string
  firstPublishYear: number | null
  coverUrl: string | null
}

