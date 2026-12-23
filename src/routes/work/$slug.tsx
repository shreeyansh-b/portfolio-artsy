import { Link, createFileRoute } from '@tanstack/react-router'

import { AnimatedLink, AnimatedRouteLink } from '../../components/animated-link'
import { notes } from '../../content/notes'
import { getWorkProject } from '../../content/work'

export const Route = createFileRoute('/work/$slug')({
  head: ({ params }) => {
    const project = getWorkProject(params.slug)

    return {
      meta: [
        { title: project ? `${project.title}` : 'Work' },
        { name: 'description', content: project?.summary ?? 'Selected software projects and experiments.' },
      ],
    }
  },
  component: WorkStory,
})

function WorkStory() {
  const { slug } = Route.useParams()
  const project = getWorkProject(slug)
  const relatedNotes = notes.filter((note) => note.workSlug === slug)

  if (!project) {
    return (
      <main className="page-frame py-16 md:py-24">
        <p className="eyebrow">Work / not found</p>
        <h1 className="mt-5 font-display text-[clamp(3.75rem,6vw,6rem)] leading-[0.82] italic tracking-[-0.05em] text-plum">Project not found.</h1>
      </main>
    )
  }

  const cover = project.media.find((block) => block.layout === 'hero')?.items[0]

  return (
    <main className="page-frame">
      <header className="editorial-project-heading">
        <Link className="eyebrow hover:underline" resetScroll={true} to="/work">← All work</Link>
        <h1 className="editorial-title mt-5">{project.title}</h1>
      </header>

      <section className={cover ? 'editorial-catalogue' : 'editorial-catalogue editorial-text-only'}>
        {cover ? (
          <figure className="editorial-project-image min-w-0">
            <div className="editorial-media">
              <img alt={cover.alt} src={cover.src} fetchPriority="high" />
            </div>
            <figcaption className="editorial-caption">
              <span>{project.format} · {project.year}</span>
              {cover.caption ? <span>{cover.caption}</span> : null}
            </figcaption>
          </figure>
        ) : null}
        <div className="min-w-0">
          {!cover ? <p className="eyebrow mb-5">{project.format} · {project.year}</p> : null}
          <h2 className="font-display text-4xl leading-none">{project.storyLead}</h2>
          <p className="mt-5 leading-relaxed text-ink/75">{project.story}</p>
          <dl className="editorial-project-meta">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Tools</dt><dd>{project.tools.join(' · ')}</dd></div>
          </dl>
          <div className="flex flex-wrap gap-3">
            {relatedNotes.map((note) => (
              <AnimatedRouteLink key={note.slug} params={{ slug: note.slug }} to="/notes/$slug">
                Project note <span aria-hidden="true">↗</span>
              </AnimatedRouteLink>
            ))}
            <AnimatedLink href={project.repository} rel="noreferrer" target="_blank">
              Source code <span aria-hidden="true">↗</span>
            </AnimatedLink>
          </div>
        </div>
      </section>

      {project.media.filter((block) => block.layout === 'pair').map((block) => (
        <section aria-label="Project gallery" className="editorial-gallery" key={block.items[0].src}>
          {block.items.map((item) => (
            <figure className="min-w-0" key={item.src}>
              <div className="editorial-media">
                <img alt={item.alt} loading="lazy" src={item.src} />
              </div>
              <figcaption className="editorial-caption">{item.caption ?? item.alt}</figcaption>
            </figure>
          ))}
        </section>
      ))}

      <div className="editorial-section-heading mt-14 pb-12">
        <AnimatedRouteLink to="/work">All work <span aria-hidden="true">↗</span></AnimatedRouteLink>
      </div>
    </main>
  )
}
