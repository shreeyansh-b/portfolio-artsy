import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/work')({
  head: () => ({
    meta: [
      { title: 'Work' },
      { name: 'description', content: 'Small experiments and project stories.' },
    ],
  }),
  component: WorkLayout,
})

function WorkLayout() {
  return <Outlet />
}
