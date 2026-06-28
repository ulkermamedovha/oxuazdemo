import NewsPage from '/src/components/news/category-page'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/categories/$id')({
  validateSearch: (search) => ({
    page: search?.page ? Number(search.page) : 1,
  }),
  component: NewsPage,
})
