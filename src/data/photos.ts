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
      { id: 'bay-1', title: 'bay 1' },
      { id: 'bay-2', title: 'bay 2' },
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
  {
    id: 'mexico',
    title: 'mexico',
    coverId: 'mexico-2',
    photos: [
      { id: 'mexico-1', title: 'mexico 1' },
      { id: 'mexico-2', title: 'mexico 2' },
      { id: 'mexico-3', title: 'mexico 3' },
      { id: 'mexico-4', title: 'mexico 4' },
      { id: 'mexico-5', title: 'mexico 5' },
      { id: 'mexico-6', title: 'mexico 6' },
    ],
  },
  {
    id: 'pamplona',
    title: 'pamplona',
    coverId: 'pamplona-4',
    photos: [
      { id: 'pamplona-1', title: 'pamplona 1' },
      { id: 'pamplona-2', title: 'pamplona 2' },
      { id: 'pamplona-3', title: 'pamplona 3' },
      { id: 'pamplona-4', title: 'pamplona 4' },
      { id: 'pamplona-5', title: 'pamplona 5' },
      { id: 'pamplona-6', title: 'pamplona 6' },
      { id: 'pamplona-7', title: 'pamplona 7' },
      { id: 'pamplona-8', title: 'pamplona 8' },
      { id: 'pamplona-9', title: 'pamplona 9' },
      { id: 'pamplona-10', title: 'pamplona 10' },
      { id: 'pamplona-11', title: 'pamplona 11' },
    ],
  },
];
