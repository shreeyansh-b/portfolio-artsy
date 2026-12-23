import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/work')({
  head: () => ({
    meta: [
      { title: 'Work' },
      { name: 'description', content: 'Software experiments in graphics, image editing, and command-line tools.' },
    ],
  }),
  component: WorkLayout,
})

function WorkLayout() {
  return <Outlet />
}
