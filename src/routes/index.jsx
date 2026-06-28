import Main from '/src/components/main/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  // Bura mütləq strict: false və ya page doğrulaması əlavə edilməlidir
  validateSearch: (search) => ({
    page: search?.page ? Number(search.page) : 1,
  }),
  component: Main,
})