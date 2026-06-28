import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { Toaster } from './components/ui/sonner'
import { ThemeProvider } from './components/theme-provider'
import { LangProvider } from './lib/i18n'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
})
const router = createRouter({ routeTree })

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <LangProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster />
      </QueryClientProvider>
    </LangProvider>
  </ThemeProvider>
)
