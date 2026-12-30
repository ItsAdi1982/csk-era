import React, { useMemo, useState } from 'react';
import { ArrowRight, Camera, Maximize2 } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/assets';
import { GalleryPhoto } from '../data/types';
import { LightboxPayload } from './MuseumPlates';

const GALLERY_CATEGORIES: ('All' | GalleryPhoto['category'])[] = [
  'All',
  'Seasons',
  'Players',
  'Batting',
  'Bowling',
  'Trophies',
  'Jerseys',
  'Rivalries',
  'Fans',
  'Chepauk',
];

export const GalleryView: React.FC<{
  embedded?: boolean;
  onOpenFull?: () => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}> = ({ embedded = false, onOpenFull, onOpenLightbox }) => {
  const [cat, setCat] = useState<'All' | GalleryPhoto['category']>('All');

  const photos = useMemo(() => {
    const filtered = cat === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === cat);
    return embedded ? filtered.slice(0, 8) : filtered;
  }, [cat, embedded]);

  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-12'} bg-[#0B1A33] text-[#F7F1E1]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-widest text-[#F9CD05] uppercase">
              <Camera className="h-3.5 w-3.5" />
              Authentic CSK Photography · {GALLERY_PHOTOS.length} Photographs
            </p>
            <h1 className={`mt-2 font-serif font-bold text-[#F7F1E1] ${embedded ? 'text-3xl md:text-5xl' : 'text-4xl md:text-5xl'}`}>
              CSK Photo Gallery
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#B6C0D1]">
              Browse authentic Chennai Super Kings photographs spanning championships, player portraits, batting classics, bowling spells, jerseys, rivalries, Chepauk, and the roaring Yellow Army.
            </p>
          </div>
          {embedded && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              className="btn-shine inline-flex shrink-0 items-center gap-2 bg-[#F9CD05] px-4 py-2.5 text-xs font-bold text-[#0B1A33]"
            >
              View All {GALLERY_PHOTOS.length} Photos
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery photos">
          {GALLERY_CATEGORIES.map((c) => {
            const active = cat === c;
            const count = c === 'All' ? GALLERY_PHOTOS.length : GALLERY_PHOTOS.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c)}
                className={`btn-shine px-3.5 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#F9CD05] text-[#0B1A33]'
                    : 'border border-white/15 bg-[#102344] text-[#F7F1E1] hover:border-[#F9CD05]'
                }`}
              >
                {c} <span className="ml-1 opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Photo Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                onOpenLightbox({
                  kind: 'image',
                  title: photo.title,
                  subtitle: `${photo.category} · ${photo.year}`,
                  src: photo.src,
                  alt: photo.title,
                  caption: photo.caption,
                })
              }
              className="group flex flex-col overflow-hidden border border-white/15 bg-[#102344] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#F9CD05]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071226]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-2.5 left-2.5 bg-[#0B1A33]/85 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F9CD05]">
                  {photo.category}
                </span>
                <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center bg-[#0B1A33]/85 text-[#F9CD05] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-4">
                <p className="font-mono text-[10px] text-[#F9CD05] tabular-nums">{photo.year}</p>
                <h2 className="mt-1 font-serif text-base font-bold text-[#F7F1E1] group-hover:text-[#F9CD05]">
                  {photo.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#B6C0D1]">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
