import { Link, createFileRoute } from '@tanstack/react-router'

import { AnimatedLink, AnimatedRouteLink } from '../components/animated-link'
import { archivePhotoByline, archivePhotoSrc, homeArchivePhotos } from '../content/archive'
import { formatNoteDate, notes } from '../content/notes'
import { getWorkProject } from '../content/work'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { name: 'description', content: 'Travel photographs, short notes, and experiments with graphics and interfaces.' },
    ],
  }),
  component: Home,
})

const selectedWork = ['a-room-full-of-lights', 'meme-generator']
const homeNote = notes.find((note) => !note.workSlug)

function PhotoCaption({ photo, archiveCue = false }: {
  photo: (typeof homeArchivePhotos)['cover']
  archiveCue?: boolean
}) {
  const byline = archivePhotoByline(photo)
  return (
    <figcaption className={archiveCue ? 'home-cover-caption' : undefined}>
      <span>
        <span className="archive-frame-caption">{photo.title}</span>
        {byline && <span className="archive-photo-byline">{byline}</span>}
      </span>
      {archiveCue && <span className="home-text-link">Browse the archive <span aria-hidden="true">↗</span></span>}
    </figcaption>
  )
}

function Home() {
  const { cover, landscape, portrait, details } = homeArchivePhotos

  return (
    <main className="page-frame">
      <section className="editorial-spread">
        <div className="editorial-copy">
          <h1 className="editorial-title">Made <em>&amp; kept.</em></h1>
          <p className="mt-6 max-w-xs leading-relaxed text-ink/75">Travel photographs sit alongside small software projects and notes on making them.</p>
          <AnimatedLink className="mt-6" href="#selected">View projects <span aria-hidden="true">↓</span></AnimatedLink>
        </div>
        <Link aria-label={`Browse the archive: ${cover.caption}`} className="home-cover-link min-w-0" resetScroll={true} to="/archive">
          <figure>
            <div className="editorial-media editorial-cover photo-vignette">
              <img alt={cover.caption} src={archivePhotoSrc(cover)} width={cover.width} height={cover.height} fetchPriority="high" />
            </div>
            <PhotoCaption photo={cover} archiveCue />
          </figure>
        </Link>
      </section>

      <section className="editorial-section" id="selected">
        <div className="editorial-section-heading">
          <h2>Selected work</h2>
          <AnimatedRouteLink to="/work">All projects <span aria-hidden="true">↗</span></AnimatedRouteLink>
        </div>
        <div className="editorial-selection">
          {selectedWork.map((slug) => {
            const project = getWorkProject(slug)
            const cover = project?.media.find((block) => block.layout === 'hero')?.items[0]
            if (!project || !cover) return null
            return (
              <article className="min-w-0" key={project.slug}>
                <Link className="group block" params={{ slug }} resetScroll={true} to="/work/$slug">
                  <div className="editorial-media editorial-thumbnail">
                    <img alt={cover.alt} src={cover.src} loading="lazy" />
                  </div>
                  <p className="editorial-caption"><span>{project.format} · {project.year}</span><span aria-hidden="true">↗</span></p>
                  <h3 className="mt-3 font-display text-3xl leading-none group-hover:underline md:text-5xl">{project.title}</h3>
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="home-archive" className="home-photo-spread">
        <div className="home-photo-caption">
          <h2 id="home-archive" className="font-display text-4xl leading-none md:text-5xl">From the archive</h2>
          <Link className="home-text-link mt-2" resetScroll={true} to="/archive">
            Browse photographs <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="home-photo-sequence">
          <figure className="min-w-0">
            <div className="home-photo-landscape photo-vignette">
              <img alt={landscape.caption} decoding="async" height={landscape.height} loading="lazy" src={archivePhotoSrc(landscape)} width={landscape.width} />
            </div>
            <PhotoCaption photo={landscape} />
          </figure>
          <div className="home-photo-details">
            {details.map((photo) => (
              <figure className="min-w-0" key={photo.file}>
                <div className="photo-vignette">
                  <img alt={photo.caption} decoding="async" height={photo.height} loading="lazy" src={archivePhotoSrc(photo)} width={photo.width} />
                </div>
                <PhotoCaption photo={photo} />
              </figure>
            ))}
          </div>
        </div>
        <figure className="home-photo-portrait">
          <div className="photo-vignette">
            <img alt={portrait.caption} decoding="async" height={portrait.height} loading="lazy" src={archivePhotoSrc(portrait)} width={portrait.width} />
          </div>
          <PhotoCaption photo={portrait} />
        </figure>
      </section>

      {homeNote ? (
        <section aria-labelledby="home-note-title" className="home-note">
          <div className="home-note-meta">
            <Link className="home-text-link" resetScroll={true} to="/notes">All notes <span aria-hidden="true">↗</span></Link>
            <time className="text-xs text-ink/65" dateTime={homeNote.date}>{formatNoteDate(homeNote.date)}</time>
          </div>
          <article className="min-w-0">
            <h2 className="font-display text-4xl leading-none tracking-tight md:text-6xl" id="home-note-title">{homeNote.title}</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75">{homeNote.body.split(/\r?\n\s*\r?\n/)[0]}</p>
            <AnimatedRouteLink className="mt-6" params={{ slug: homeNote.slug }} to="/notes/$slug">
              Read the note <span aria-hidden="true">↗</span>
            </AnimatedRouteLink>
          </article>
        </section>
      ) : null}
    </main>
  )
}
