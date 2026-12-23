import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/notes')({
  head: () => ({
    meta: [
      { title: 'Notes' },
      { name: 'description', content: 'Short notes on graphics, code, music, and photography.' },
    ],
  }),
  component: NotesLayout,
})

function NotesLayout() {
  return <Outlet />
}
