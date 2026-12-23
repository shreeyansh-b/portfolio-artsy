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
      <section className="page-frame grid gap-8 py-10 md:grid-cols-12 md:py-14">
        <div className="md:col-span-4">
          <p className="eyebrow">01 / Archive</p>
          <h1 className="mt-5 font-display text-[clamp(3.75rem,6vw,6rem)] leading-[0.82] italic tracking-[-0.05em] text-plum">In passing.</h1>
        </div>
        <div className="flex max-w-md flex-col justify-end md:col-span-5 md:col-start-7">
          <div className="text-lg leading-relaxed text-ink/75">
            <p><dfn className="font-display text-3xl italic text-plum" lang="fr">dépaysement</dfn> <span className="ml-2 text-sm text-ink/65">French noun</span></p>
            <p className="mt-1 font-extralight italic">The feeling of being somewhere unfamiliar.</p>
          </div>
          <p className="archive-pull-quote">
            <span aria-hidden="true" className="archive-quote-mark">“</span>
            The pleasure of walking a little farther than you meant to.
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
