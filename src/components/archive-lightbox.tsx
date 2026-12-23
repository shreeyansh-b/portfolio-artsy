import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

import { archiveFrames, archivePhotoByline, archivePhotoSrc } from '../content/archive'

const slides = archiveFrames.map((frame) => ({
  src: archivePhotoSrc(frame, 'lightbox'),
  alt: frame.caption,
  title: frame.title,
  byline: archivePhotoByline(frame),
}))

const slideLabels = new Map(slides.map((slide) => [slide.src, slide]))

export function ArchiveLightbox({ index, onClose }: Readonly<{
  index: number
  onClose: () => void
}>) {
  return (
    <Lightbox
      animation={{ fade: 240, swipe: 340 }}
      carousel={{ padding: '6%', preload: 0 }}
      className="archive-yarl"
      close={onClose}
      index={index}
      labels={{ Close: 'Close frame', Next: 'Next frame', Previous: 'Previous frame' }}
      open
      render={{
        slideFooter: ({ slide }) => {
          if (slide.type !== undefined && slide.type !== 'image') return null
          const label = slideLabels.get(slide.src)
          if (!label) return null

          return (
            <div className="archive-yarl-caption">
              <p>{label.title}</p>
              {label.byline && <p className="archive-photo-byline">{label.byline}</p>}
            </div>
          )
        },
      }}
      slides={slides}
    />
  )
}
