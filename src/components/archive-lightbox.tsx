import Lightbox, { useController, useLightboxState, useNavigationState } from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

import { archiveFrames, archivePhotoByline, archivePhotoSrc } from '../content/archive'

const slides = archiveFrames.map((frame) => ({
  src: archivePhotoSrc(frame, 'lightbox'),
  alt: frame.caption,
  title: frame.title,
  byline: archivePhotoByline(frame),
}))

const slideLabels = new Map(slides.map((slide) => [slide.src, slide]))

function MobileFrameNavigation() {
  const { prev, next } = useController()
  const { currentIndex, slides } = useLightboxState()
  const { prevDisabled, nextDisabled } = useNavigationState()

  return (
    <div aria-label="Browse photographs" className="archive-yarl-mobile-navigation" role="group">
      <button disabled={prevDisabled} onClick={() => prev()} type="button">Previous</button>
      <span aria-hidden="true">{String(currentIndex + 1).padStart(2, '0')} / {slides.length}</span>
      <button disabled={nextDisabled} onClick={() => next()} type="button">Next</button>
    </div>
  )
}

export function ArchiveLightbox({ index, onClose }: Readonly<{
  index: number
  onClose: () => void
}>) {
  return (
    <Lightbox
      animation={{ fade: 240, swipe: 340 }}
      carousel={{ padding: '6%', preload: 0, imageProps: { style: { maxHeight: 'var(--archive-lightbox-image-height, 100%)' } } }}
      className="archive-yarl"
      close={onClose}
      index={index}
      labels={{ Close: 'Close frame', Next: 'Next frame', Previous: 'Previous frame' }}
      open
      render={{
        controls: () => <MobileFrameNavigation />,
        slideContainer: ({ slide, children }) => {
          if (slide.type !== undefined && slide.type !== 'image') return children
          const label = slideLabels.get(slide.src)
          if (!label) return children

          return (
            <figure className="archive-yarl-figure">
              {children}
              <figcaption className="archive-yarl-caption">
                <p>{label.title}</p>
                {label.byline && <p className="archive-photo-byline">{label.byline}</p>}
              </figcaption>
            </figure>
          )
        },
      }}
      slides={slides}
    />
  )
}
