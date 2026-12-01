// Photo files live in public/images/{mini,grid,view}/<id>.webp, made by
// `npm run photos -- <source images>` (scripts/build-photos.mjs).
export interface Photo {
  id: string;
  title: string;
}

export interface Album {
  id: string;
  title: string;
  coverId: string; // id of the photo used as the album cover
  photos: Photo[];
}

export type PhotoSize = 'mini' | 'grid' | 'view';

// mini: album list thumbnails, grid: album tiles, view: full-screen viewer
export const photoSrc = (id: string, size: PhotoSize) => `/images/${size}/${id}.webp`;

export const albums: Album[] = [
  {
    id: 'abroad',
    title: 'abroad',
    coverId: 'nice',
    photos: [
      { id: 'nice', title: 'nice' },
      { id: 'boats', title: 'boats' },
      { id: 'monaco', title: 'monaco' },
      { id: 'statue', title: 'statue' },
      { id: 'mallorca', title: 'mallorca' },
      { id: 'razz', title: 'razz' },
      { id: 'barca', title: 'barca' },
      { id: 'buildings', title: 'buildings' },
      { id: 'mountains', title: 'mountains' },
      { id: 'nighttime', title: 'nighttime' },
      { id: 'museum', title: 'museum' },
    ],
  },
  {
    id: 'bay',
    title: 'the bay',
    coverId: 'landscape',
    photos: [
      { id: 'landscape', title: 'landscape' },
      { id: 'nature', title: 'nature' },
      { id: 'flowers', title: 'flowers' },
    ],
  },
  {
    id: 'japan',
    title: 'japan',
    coverId: 'tokyo',
    photos: [
      { id: 'walking', title: 'walking' },
      { id: 'tokyo', title: 'tokyo' },
      { id: 'temple', title: 'temple' },
      { id: 'lights', title: 'lights' },
      { id: 'city', title: 'city' },
      { id: 'deer', title: 'deer' },
      { id: 'normal', title: 'normal' },
      { id: 'temple2', title: 'temple2' },
    ],
  },
  {
    id: 'china',
    title: 'china',
    coverId: 'food',
    photos: [
      { id: 'food', title: 'food' },
      { id: 'street', title: 'street' },
    ],
  },
];
