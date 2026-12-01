export interface Photo {
  id: string;
  title: string;
  thumb: string; // ~1600px, shown in grids
  full: string; // full resolution, shown when expanded
}

export interface Album {
  id: string;
  title: string;
  coverId: string; // id of the photo used as the album cover
  photos: Photo[];
}

export const albums: Album[] = [
  {
    id: 'abroad',
    title: 'abroad',
    coverId: 'nice',
    photos: [
      { id: 'nice', title: 'nice', thumb: '/images/thumb/nice.jpg', full: '/images/full/nice.jpg' },
      { id: 'boats', title: 'boats', thumb: '/images/thumb/boats.jpg', full: '/images/full/boats.jpg' },
      { id: 'monaco', title: 'monaco', thumb: '/images/thumb/monaco.jpg', full: '/images/full/monaco.jpg' },
      { id: 'statue', title: 'statue', thumb: '/images/thumb/statue.jpg', full: '/images/full/statue.jpg' },
      { id: 'mallorca', title: 'mallorca', thumb: '/images/thumb/mallorca.jpg', full: '/images/full/mallorca.jpg' },
      { id: 'razz', title: 'razz', thumb: '/images/thumb/razz.jpg', full: '/images/full/razz.jpg' },
      { id: 'barca', title: 'barca', thumb: '/images/thumb/barca.jpg', full: '/images/full/barca.jpg' },
      { id: 'buildings', title: 'buildings', thumb: '/images/thumb/buildings.jpg', full: '/images/full/buildings.jpg' },
      { id: 'mountains', title: 'mountains', thumb: '/images/thumb/mountains.jpg', full: '/images/full/mountains.jpg' },
      { id: 'nighttime', title: 'nighttime', thumb: '/images/thumb/nighttime.jpg', full: '/images/full/nighttime.jpg' },
      { id: 'museum', title: 'museum', thumb: '/images/thumb/museum.jpg', full: '/images/full/museum.jpg' },
    ],
  },
  {
    id: 'bay',
    title: 'the bay',
    coverId: 'landscape',
    photos: [
      { id: 'landscape', title: 'landscape', thumb: '/images/thumb/landscape.jpg', full: '/images/full/landscape.jpg' },
      { id: 'nature', title: 'nature', thumb: '/images/thumb/nature.jpg', full: '/images/full/nature.jpg' },
      { id: 'flowers', title: 'flowers', thumb: '/images/thumb/flowers.jpg', full: '/images/full/flowers.jpg' },
    ],
  },
];
