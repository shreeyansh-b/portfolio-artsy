import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { ArchiveLightbox } from '../components/archive-lightbox'
import { archiveFrames, archivePhotoByline, archivePhotoSrc, archiveThemes } from '../content/archive'

export const Route = createFileRoute('/archive')({
  head: () => ({
    meta: [
      { title: 'Archive' },
      { name: 'description', content: 'A privacy-conscious archive of photographs organised by feeling, not location.' },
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
          <h1 className="mt-5 font-display text-[clamp(3.75rem,6vw,6rem)] leading-[0.82] italic tracking-[-0.05em] text-plum">Keep what<br />felt like<br />something.</h1>
        </div>
        <div className="flex max-w-md flex-col justify-end md:col-span-5 md:col-start-7">
          <p className="text-lg leading-relaxed text-ink/75">A privacy-conscious collection of frames, arranged by feeling instead of place or date.</p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">Select a frame to look closer / esc to return</p>
        </div>
      </section>

      <div className="border-y border-ink/20 px-5 py-4 md:px-8">
        <p className="mx-auto max-w-7xl font-display text-2xl italic text-plum">{archiveFrames.length} photographs across {archiveThemes.length} collections.</p>
      </div>

      <div className="page-frame py-16 md:py-24">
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
