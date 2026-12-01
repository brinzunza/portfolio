import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate, stagger } from 'animejs';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { albums, Photo, photoSrc } from '../data/photos';
import { useLanguage } from '../context/LanguageContext';

// Grid tile for photo i (used as the zoom origin/target)
const tileFor = (i: number) =>
  document.querySelector<HTMLElement>(`[data-photo-index="${i}"]`);

// Size the photo to fit the screen, using the tile image's natural aspect ratio
function fittedSize(i: number, known?: number) {
  const img = tileFor(i)?.querySelector('img');
  const aspect = known ?? (img && img.naturalWidth ? img.naturalWidth / img.naturalHeight : 4 / 3);
  const maxW = window.innerWidth * 0.95;
  const maxH = window.innerHeight * 0.92;
  const w = Math.min(maxW, maxH * aspect);
  return { w, h: w / aspect };
}

// translate/scale that puts the centred photo exactly over its grid tile
function tileTransform(i: number, w: number, h: number) {
  const r = tileFor(i)?.getBoundingClientRect();
  if (!r) return null;
  return {
    translateX: r.left + r.width / 2 - window.innerWidth / 2,
    translateY: r.top + r.height / 2 - window.innerHeight / 2,
    scale: Math.max(r.width / w, r.height / h), // cover the tile, like the grid crop
  };
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Lightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onMove: (i: number) => void;
}) {
  const photo = photos[index];
  const [loaded, setLoaded] = useState(false);
  const [size, setSize] = useState(() => fittedSize(index));
  const backdropRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const firstIndex = useRef(index);

  useEffect(() => setLoaded(false), [index]);

  // load the next/previous photos in the background so the arrows feel instant
  useEffect(() => {
    if (photos.length < 2) return;
    for (const d of [1, -1]) {
      const p = photos[(index + d + photos.length) % photos.length];
      new Image().src = photoSrc(p.id, 'view');
    }
  }, [index, photos]);

  // open: grow from the clicked tile
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    if (!frame || !backdrop) return;
    const fast = reducedMotion();
    const from = tileTransform(index, size.w, size.h);
    animate(backdrop, { opacity: [0, 1], duration: fast ? 0 : 350, ease: 'outQuad' });
    if (from && !fast) {
      animate(frame, {
        translateX: [from.translateX, 0],
        translateY: [from.translateY, 0],
        scale: [from.scale, 1],
        borderRadius: ['16px', '12px'],
        duration: 550,
        ease: 'outExpo',
      });
    }
    if (controlsRef.current) {
      animate(controlsRef.current, { opacity: [0, 1], duration: fast ? 0 : 300, delay: fast ? 0 : 200 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // switching photos: resize to the new aspect and crossfade
  useLayoutEffect(() => {
    if (index === firstIndex.current) return;
    firstIndex.current = -1; // only skip the very first render
    setSize(fittedSize(index));
    if (frameRef.current && !reducedMotion()) {
      animate(frameRef.current, { opacity: [0, 1], scale: [0.97, 1], duration: 380, ease: 'outQuad' });
    }
  }, [index]);

  // close: shrink back into the current photo's tile, then unmount
  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    const fast = reducedMotion();
    if (!frame || !backdrop || fast) return onClose();
    const to = tileTransform(index, size.w, size.h);
    if (controlsRef.current) animate(controlsRef.current, { opacity: 0, duration: 150 });
    animate(backdrop, { opacity: 0, duration: 380, ease: 'inQuad' });
    animate(frame, {
      ...(to ?? { opacity: 0, scale: 0.9 }),
      borderRadius: '16px',
      duration: 420,
      ease: 'inOutQuart',
      onComplete: onClose,
    });
  }, [index, size, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (closing.current) return;
      if (e.key === 'Escape') requestClose();
      if (e.key === 'ArrowRight') onMove((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onMove((index - 1 + photos.length) % photos.length);
    };
    const onResize = () => setSize(fittedSize(index));
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = prev;
    };
  }, [index, photos.length, requestClose, onMove]);

  // Portal to body so page-transition transforms can't break position: fixed
  return createPortal(
    <div
      className="lightbox fixed inset-0 z-[100] flex items-center justify-center"
      onClick={requestClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <div ref={backdropRef} className="absolute inset-0 bg-black/95" style={{ opacity: 0 }} />

      {/* grid image (already cached) shows instantly; the 2560px view version fades in over it */}
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-xl will-change-transform"
        style={{ width: size.w, height: size.h }}
      >
        <img
          src={photoSrc(photo.id, 'grid')}
          alt={photo.title}
          // tile may not have loaded yet (lazy), so correct the shape once this one has
          onLoad={(e) => {
            const im = e.currentTarget;
            const next = fittedSize(index, im.naturalWidth / im.naturalHeight);
            setSize((cur) => (Math.abs(cur.w - next.w) > 1 || Math.abs(cur.h - next.h) > 1 ? next : cur));
          }}
          className="absolute inset-0 w-full h-full object-cover select-none"
          draggable={false}
        />
        <img
          key={photo.id}
          src={photoSrc(photo.id, 'view')}
          alt=""
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          draggable={false}
        />
      </div>

      <div ref={controlsRef} style={{ opacity: 0 }}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            requestClose();
          }}
          className="absolute top-4 right-5 text-white/60 hover:text-white text-3xl leading-none"
          aria-label="close"
        >
          ×
        </button>

        {photos.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMove((index - 1 + photos.length) % photos.length);
              }}
              className="absolute left-2 md:left-5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-4xl px-3 py-6"
              aria-label="previous"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMove((index + 1) % photos.length);
              }}
              className="absolute right-2 md:right-5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-4xl px-3 py-6"
              aria-label="next"
            >
              ›
            </button>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

// Album title with mini versions of its first photos beside it, sized to the title's font height.
function AlbumList() {
  const listRef = useRef<HTMLUListElement>(null);

  // anime.js: stagger the minis in on load, lift them a little on hover
  useEffect(() => {
    if (!listRef.current) return;
    const minis = listRef.current.querySelectorAll('.album-mini');
    const anim = animate(minis, {
      opacity: [0, 1],
      translateY: ['0.3em', 0],
      duration: 600,
      delay: stagger(70, { start: 150 }),
      ease: 'outExpo',
    });
    return () => {
      anim.revert();
    };
  }, []);

  const lift = (el: HTMLElement, up: boolean) => {
    const minis = el.querySelectorAll('.album-mini');
    animate(minis, {
      translateY: up ? '-0.08em' : 0,
      duration: 350,
      delay: up ? stagger(40) : 0,
      ease: 'outQuad',
    });
  };

  return (
    <ul ref={listRef} className="space-y-4">
      {albums.map((a) => (
        <li key={a.id}>
          <Link
            href={`/images?album=${a.id}`}
            onMouseEnter={(e) => lift(e.currentTarget, true)}
            onMouseLeave={(e) => lift(e.currentTarget, false)}
            className="group inline-flex flex-wrap items-center gap-x-4 gap-y-2 py-1 font-roundel text-3xl md:text-5xl leading-none"
          >
            <span>{a.title}</span>
            <span className="flex items-center gap-[0.15em]">
              {a.photos.slice(0, 3).map((p) => (
                <img
                  key={p.id}
                  src={photoSrc(p.id, 'mini')}
                  alt=""
                  loading="lazy"
                  className="album-mini h-[1.1em] w-auto aspect-[4/3] object-cover rounded-[0.12em]"
                />
              ))}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const Images: React.FC = () => {
  const { t } = useLanguage();
  const router = useRouter();
  const albumId = typeof router.query.album === 'string' ? router.query.album : null;
  const album = albums.find((a) => a.id === albumId) || null;
  const [open, setOpen] = useState<number | null>(null);
  // set after mount so server and first client render match (no hydration mismatch)
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (router.isReady) setReady(true);
  }, [router.isReady]);

  useEffect(() => setOpen(null), [albumId]);

  const close = useCallback(() => setOpen(null), []);

  return (
    <div className="py-[25vh] px-8 md:px-16">
      {/* query (?album=) is empty until the router is ready; render nothing before then so
          a direct album link doesn't flash the album list first */}
      <div className={`max-w-4xl ${ready ? '' : 'invisible'}`}>
        {album ? (
          <>
            <Link href="/images" className="text-sm text-black/40 hover:text-black transition-colors">
              ← {t('images.albums')}
            </Link>
            <h1 className="text-2xl md:text-3xl font-roundel mt-3 mb-8">{album.title}</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {album.photos.map((photo, i) => (
                <button
                  key={photo.id}
                  data-photo-index={i}
                  onClick={() => setOpen(i)}
                  className="group block overflow-hidden rounded-2xl bg-black/5 aspect-[4/3]"
                  aria-label={photo.title}
                >
                  <img
                    src={photoSrc(photo.id, 'grid')}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h1 className="text-2xl md:text-3xl font-roundel mb-8">{t('sidebar.images')}</h1>
            <AlbumList />
          </>
        )}
      </div>

      {album && open !== null && (
        <Lightbox photos={album.photos} index={open} onClose={close} onMove={setOpen} />
      )}
    </div>
  );
};

export default Images;
