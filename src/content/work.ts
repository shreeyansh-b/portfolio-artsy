type WorkMedia = {
  src: string
  alt: string
  caption?: string
}

type WorkMediaBlock =
  | {
      layout: 'hero'
      items: readonly [WorkMedia]
    }
  | {
      layout: 'pair'
      items: readonly [WorkMedia, WorkMedia]
    }

export type WorkProject = {
  slug: string
  title: string
  year: string
  format: string
  summary: string
  storyLead: string
  story: string
  role: string
  tools: readonly string[]
  repository: string
  media: readonly WorkMediaBlock[]
}

export const workProjects: readonly WorkProject[] = [
  {
    slug: 'loggo',
    title: 'Loggo',
    year: '2025',
    format: 'CLI tool',
    summary: 'A Go command-line tool for searching structured logs on your own machine.',
    storyLead: 'A log file you can ask a question.',
    story: 'Loggo streams entries into a local Badger database and indexes them by level. At the terminal, narrow a search by service or time range, then choose which fields to print.',
    role: 'Backend tooling',
    tools: ['Go', 'Cobra', 'Badger'],
    repository: 'https://github.com/shreeyansh-b/go-log-aggregator',
    media: [],
  },
  {
    slug: 'a-room-full-of-lights',
    title: 'A room full of lights',
    year: '2024',
    format: 'Graphics study',
    summary: 'A first-person OpenGL study of how different lights fall on the same textured surfaces.',
    storyLead: 'Four point lights and a few cubes.',
    story: 'A directional light sets the scene. Four point lights fall off with distance, so the same material reads differently from one cube to the next. A first-person camera lets you see the difference as you move around.',
    role: 'Graphics programming',
    tools: ['C++', 'OpenGL', 'GLSL', 'GLFW', 'GLM', 'GLAD'],
    repository: 'https://github.com/shreeyansh-b/open-gl-prac',
    media: [{
      layout: 'hero',
      items: [{
        src: '/images/work/open-gl-prac/lighting-study.svg',
        alt: 'Illustration of two cubes casting shadows',
        caption: 'Lighting study illustration',
      }],
    }],
  },
  {
    slug: 'meme-generator',
    title: 'Meme generator',
    year: '2024',
    format: 'Web experiment',
    summary: 'A browser editor for turning a meme template into an image of your own.',
    storyLead: 'The joke is in the placement.',
    story: 'Pick a template from the sidebar. Move, rotate, or resize the text directly on the canvas, then export the image.',
    role: 'Design + frontend',
    tools: ['React', 'TypeScript', 'Konva', 'React Query'],
    repository: 'https://github.com/shreeyansh-b/vite-meme',
    media: [
      {
        layout: 'hero',
        items: [{
          src: '/work/meme-generator/cover.jpg',
          alt: 'Meme generator shown on a laptop',
        }],
      },
      {
        layout: 'pair',
        items: [
          {
            src: '/work/meme-generator/ipad.jpg',
            alt: 'Meme generator canvas shown on an iPad',
          },
          {
            src: '/work/meme-generator/surface.jpg',
            alt: 'Meme generator workspace shown on a desk',
          },
        ],
      },
    ],
  },
]

export function getWorkProject(slug: string) {
  return workProjects.find((project) => project.slug === slug)
}
