type PhotoDetails = {
  title: string
  taken?: string
  place?: string
}

type ArchivePhoto = PhotoDetails & {
  file: string
  caption: string
  width: number
  height: number
}

function photo(index: number, caption: string, details: PhotoDetails, width = 800, height = 360): ArchivePhoto {
  return { ...details, file: `travel-${String(index).padStart(2, '0')}.webp`, caption, width, height }
}

// Public print labels shared by photographs from the same trip.
const vietnam = { place: 'Vietnam', taken: 'Autumn 2023' }
const kazakhstan = { place: 'Kazakhstan', taken: 'Early spring 2024' }
const thailand = { place: 'Thailand', taken: 'Late summer 2026' }
const mountainLake = photo(12, 'Blue water between forested mountain slopes', { title: 'Below the treeline', ...kazakhstan })
const harbour = photo(14, 'Boats in a harbour under a blue evening sky', { title: 'At anchor, after dusk', ...thailand }, 800, 369)
const palms = photo(15, 'Palms leaning over a sandy beach', { title: 'Palms over the tide', ...thailand }, 370, 800)
const redBridge = photo(5, 'A red bridge glimpsed through the trees', { title: 'Red through the leaves', ...vietnam })
const hillside = photo(16, 'A wooded hillside seen from across the bay', { title: 'Across the bay', ...thailand }, 800, 369)

export const homeArchivePhotos = {
  cover: mountainLake,
  landscape: harbour,
  portrait: palms,
  details: [redBridge, hillside],
}

export const archiveThemes = [
  {
    id: 'street-level',
    title: 'Street level',
    frames: [
      photo(1, 'A scooter crossing a tree-lined street', {
        title: 'Passing through the shade',
        ...vietnam,
      }),
      photo(4, 'A narrow street between yellow shopfronts', { title: 'The yellow lane', ...vietnam }, 485, 800),
      redBridge,
      photo(13, 'Tables beneath strings of flags in a covered market', { title: 'Under the bunting', ...thailand }, 800, 370),
      photo(9, 'A blue bus passing bare trees', { title: 'Blue bus, bare branches', ...kazakhstan }),
      photo(10, 'Snowy peaks at the end of a city street', { title: 'Snow at the end of the street', ...kazakhstan }),
    ],
  },
  {
    id: 'higher-ground',
    title: 'Higher ground',
    frames: [
      photo(6, 'A road winding past snowbanks', { title: 'The road through snow', ...kazakhstan }),
      photo(7, 'A cabin beneath a mountain pass', { title: 'Cabin below the pass', ...kazakhstan }),
      photo(11, 'A vehicle on a dirt road between ochre hills', { title: 'An ochre detour', ...kazakhstan }),
      mountainLake,
    ],
  },
  {
    id: 'waterside',
    title: 'Waterside',
    frames: [
      harbour,
      palms,
      photo(8, 'A row of lights across the water at dusk', { title: 'Lights on the far bank', ...kazakhstan }),
      hillside,
      photo(2, 'Hills and stone walls reflected in still water', { title: 'The hill, twice', ...vietnam }),
      photo(3, 'A bright blue sky reflected in a lake', { title: 'A second sky', ...vietnam }),
    ],
  },
]

export const archiveFrames = archiveThemes.flatMap((theme) => theme.frames)

export function archivePhotoByline(frame: ArchivePhoto) {
  return [frame.place?.trim(), frame.taken?.trim()].filter(Boolean).join(' · ')
}

export function archivePhotoSrc(frame: ArchivePhoto, size: 'thumbnails' | 'lightbox' = 'thumbnails') {
  return `/images/archive/${size}/${frame.file}`
}
