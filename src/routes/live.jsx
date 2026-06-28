import Live from '/src/components/pages/live'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/live')({
  component: Live,
})
