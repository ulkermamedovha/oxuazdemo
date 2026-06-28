import SearchResults from '/src/components/pages/search-results'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/search')({
  validateSearch: (search) => ({
    q: search?.q ? String(search.q) : '',
    page: search?.page ? Number(search.page) : 1,
  }),
  component: SearchResults,
})
