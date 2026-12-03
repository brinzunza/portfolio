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
    id: 'mexico',
    title: 'mexico',
    coverId: 'mexico-2',
    photos: [
      { id: 'mexico-4', title: 'mexico 4' },
      { id: 'mexico-5', title: 'mexico 5' },
      { id: 'mexico-6', title: 'mexico 6' },
      { id: 'mexico-1', title: 'mexico 1' },
      { id: 'mexico-2', title: 'mexico 2' },
      { id: 'mexico-3', title: 'mexico 3' },
    ],
  },
  {
    id: 'pamplona',
    title: 'pamplona',
    coverId: 'pamplona-4',
    photos: [
      { id: 'pamplona-4', title: 'pamplona 4' },
      { id: 'pamplona-5', title: 'pamplona 5' },
      { id: 'pamplona-6', title: 'pamplona 6' },
      { id: 'pamplona-7', title: 'pamplona 7' },
      { id: 'pamplona-9', title: 'pamplona 9' },
      { id: 'pamplona-1', title: 'pamplona 1' },
      { id: 'pamplona-2', title: 'pamplona 2' },
      { id: 'pamplona-3', title: 'pamplona 3' },
      { id: 'pamplona-8', title: 'pamplona 8' },
      { id: 'pamplona-10', title: 'pamplona 10' },
      { id: 'pamplona-11', title: 'pamplona 11' },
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
    id: 'abroad',
    title: 'abroad',
    coverId: 'nice',
    photos: [
      { id: 'nice', title: 'nice' },
      { id: 'boats', title: 'boats' },
      { id: 'monaco', title: 'monaco' },
      { id: 'mallorca', title: 'mallorca' },
      { id: 'buildings', title: 'buildings' },
      { id: 'mountains', title: 'mountains' },
      { id: 'nighttime', title: 'nighttime' },
      { id: 'realmadrid', title: 'realmadrid' },
      { id: 'madrid', title: 'madrid' },
      { id: 'abroad-4', title: 'abroad 4' },
      { id: 'abroad-5', title: 'abroad 5' },
      { id: 'abroad-6', title: 'abroad 6' },
      { id: 'abroad-7', title: 'abroad 7' },
      { id: 'abroad-8', title: 'abroad 8' },
      { id: 'abroad-9', title: 'abroad 9' },
      { id: 'abroad-10', title: 'abroad 10' },
      { id: 'abroad-11', title: 'abroad 11' },
      { id: 'abroad-12', title: 'abroad 12' },
      { id: 'abroad-13', title: 'abroad 13' },
      { id: 'abroad-14', title: 'abroad 14' },
      { id: 'abroad-15', title: 'abroad 15' },
      { id: 'abroad-16', title: 'abroad 16' },
      { id: 'abroad-17', title: 'abroad 17' },
    ],
  },
  {
    id: 'barcelona',
    title: 'barcelona',
    coverId: 'barca2',
    photos: [
      { id: 'statue', title: 'statue' },
      { id: 'razz', title: 'razz' },
      { id: 'barca', title: 'barca' },
      { id: 'museum', title: 'museum' },
      { id: 'barca2', title: 'barca2' },
      { id: 'abroad-1', title: 'abroad 1' },
      { id: 'abroad-2', title: 'abroad 2' },
      { id: 'abroad-3', title: 'abroad 3' },
      { id: 'barca3', title: 'barca3' },
      { id: 'barca4', title: 'barca4' },
      { id: 'barca5', title: 'barca5' },
      { id: 'barca6', title: 'barca6' },
    ],
  },
];
