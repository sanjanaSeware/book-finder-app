## Book Finder (Open Library)

### Who this app is for
Book readers who want a quick way to discover books by searching titles.

### What problem it solves
Instead of bouncing between multiple sites, you can search a title and instantly see a clean list of matching books (cover when available, author, and first publish year) powered by the free Open Library API.

### Features
- **Title search** with debounced input (reduces unnecessary API calls)
- **Responsive UI** (mobile → desktop)
- **Result cards** showing:
  - Cover image (if available)
  - Title
  - Author name(s)
  - First publish year
- **Edge case handling**:
  - Loading spinner while fetching
  - “No results found” state
  - Error message if the API fails
- **Reusable components**: `SearchBar`, `BookCard`, `Loader`, `ErrorMessage`

### Tech stack
- **React** (functional components + hooks)
- **Vite** (fast dev + build)
- **TypeScript**
- **Tailwind CSS** (modern utility-first styling)
- **Open Library API** (free, no paid APIs)

### Getting started
From the `book-finder` folder:

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

### API used
- Search endpoint: `https://openlibrary.org/search.json?q=YOUR_QUERY`
- Cover images: `https://covers.openlibrary.org/b/id/COVER_ID-M.jpg`

### Project structure
Key folders:
- `src/components/`: reusable UI components
- `src/hooks/`: reusable hooks (debounce)
- `src/lib/`: API client / mapping logic
- `src/types/`: shared TypeScript types

### Future improvements
- Add filters (year range, author, language)
- Add pagination / infinite scroll
- Add a “Save to favorites” list using local storage
- Add book details view (Open Library Works/Edition endpoints)
