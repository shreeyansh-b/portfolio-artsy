import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { ArchiveLightbox } from '../components/archive-lightbox'
import { archiveFrames, archivePhotoByline, archivePhotoSrc, archiveThemes } from '../content/archive'

export const Route = createFileRoute('/archive')({
  head: () => ({
    meta: [
      { title: 'Archive' },
      { name: 'description', content: 'Travel photographs from Vietnam, Kazakhstan, and Thailand, arranged by scene.' },
    ],
  }),
  component: Archive,
})

function Archive() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <main>
      <section className="page-frame archive-hero-label">
        <h1 className="archive-hero-title">In passing.</h1>
        <div className="archive-hero-copy">
          <div className="archive-hero-definition">
            <p><dfn lang="fr">dépaysement</dfn> <span>French noun</span></p>
            <p>The feeling of being somewhere unfamiliar.</p>
          </div>
          <p className="archive-hero-quote">
            <span aria-hidden="true">“</span>The pleasure of walking a little farther than you meant to.
          </p>
        </div>
      </section>

      <div className="page-frame pb-16 md:pb-24">
        <hr className="mb-10 border-0 border-t border-rule md:mb-14" />
        {archiveThemes.map((theme, index) => (
          <section className="archive-theme" id={theme.id} key={theme.id}>
            <div className="mb-7 flex items-baseline gap-4 border-b border-ink/25 pb-5">
              <span aria-hidden="true" className="font-mono text-xs tracking-[0.18em] text-magenta">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="font-display text-5xl italic text-plum md:text-6xl">{theme.title}</h2>
            </div>
            <div className="archive-grid">
              {theme.frames.map((frame) => {
                const byline = archivePhotoByline(frame)
                return (
                  <button
                    aria-label={`View photograph: ${frame.title}. ${frame.caption}${byline ? `. ${byline}` : ''}`}
                    className={frame.height > frame.width ? 'archive-frame archive-frame-portrait' : 'archive-frame'}
                    key={frame.file}
                    onClick={() => setActiveIndex(archiveFrames.indexOf(frame))}
                    type="button"
                  >
                    <span className="photo-vignette">
                      <img alt="" decoding="async" height={frame.height} loading="lazy" src={archivePhotoSrc(frame)} width={frame.width} />
                    </span>
                    <span className="archive-frame-caption">{frame.title}</span>
                    {byline && <span className="archive-photo-byline">{byline}</span>}
                  </button>
                  )
              })}
            </div>
          </section>
        ))}
      </div>

      {activeIndex !== null ? (
        <ArchiveLightbox
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      ) : null}
    </main>
  )
}
