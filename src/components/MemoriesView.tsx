import React, { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { MEMORIES } from '../data/archive';
import { ALL_PLAYERS } from '../data/players';
import { MemoryCategory, MemoryItem, PlayerProfile } from '../data/types';

const CATEGORIES: ('All' | MemoryCategory)[] = [
  'All',
  'Championship Celebrations',
  'Legendary Batting Moments',
  'Legendary Bowling Moments',
  'Last-Over Finishes',
  'Emotional Moments',
  'Yellow Army',
  'Unforgettable Chepauk Moments',
];

export const MemoriesView: React.FC<{
  embedded?: boolean;
  onOpenFull?: () => void;
  onOpenPlayer?: (player: PlayerProfile) => void;
  onOpenSeason?: (year: number) => void;
}> = ({ embedded = false, onOpenFull, onOpenPlayer, onOpenSeason }) => {
  const [category, setCategory] = useState<'All' | MemoryCategory>('All');
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);

  const items = useMemo(() => {
    const base = category === 'All' ? MEMORIES : MEMORIES.filter((m) => m.category === category);
    return embedded ? base.slice(0, 6) : base;
  }, [category, embedded]);

  const handleOpenPlayer = (id?: string) => {
    if (!id || !onOpenPlayer) return;
    const found = ALL_PLAYERS.find((p) => p.id === id);
    if (found) {
      setSelectedMemory(null);
      onOpenPlayer(found);
    }
  };

  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#F9CD05] text-[#0B1A33]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B1A33] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#0B1A33]/80 uppercase">
              Editorial Experience · Distinct from Photo Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1A33] md:text-5xl">
              MEMORIES & MOMENTS
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#0B1A33]/85">
              Championship nights, final-over miracles, iconic spells, emotional embraces, and the unstoppable roar of the Yellow Army. Click any moment to read its full story.
            </p>
          </div>
          {embedded && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              className="inline-flex shrink-0 items-center gap-2 bg-[#0B1A33] px-5 py-2.5 text-xs font-bold text-[#F9CD05] hover:bg-[#162C54]"
            >
              View All {MEMORIES.length} Moments
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Memory categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-bold transition-colors ${
                category === cat
                  ? 'bg-[#0B1A33] text-[#F9CD05]'
                  : 'border border-[#0B1A33]/40 text-[#0B1A33] hover:bg-[#0B1A33] hover:text-[#F9CD05]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((mem) => (
            <button
              key={mem.id}
              type="button"
              onClick={() => setSelectedMemory(mem)}
              className="group flex flex-col overflow-hidden border-2 border-[#0B1A33] bg-[#0B1A33] text-left text-[#F7F1E1] transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={mem.photoSrc}
                  alt={mem.photoAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A33] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-[#F9CD05] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B1A33] tabular-nums">
                  {mem.year}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#F9CD05]">
                  {mem.category}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-[#F7F1E1] group-hover:text-[#F9CD05]">
                  {mem.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#F9CD05] tabular-nums">{mem.statCallout}</p>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#B6C0D1] line-clamp-3">
                  {mem.context}
                </p>
                <p className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-[#F9CD05]">
                  Read Story
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Memory Detail Modal */}
      {selectedMemory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060C18]/92 p-4 backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMemory(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-[#F9CD05] bg-[#0B1A33] text-[#F7F1E1]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedMemory.photoSrc}
                alt={selectedMemory.photoAlt}
                className="max-h-[45vh] w-full object-cover"
              />
              <button
                type="button"
                aria-label="Close memory detail"
                onClick={() => setSelectedMemory(null)}
                className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center bg-[#F9CD05] text-[#0B1A33] hover:bg-[#FFE159]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 md:p-8">
              <p className="font-mono text-xs text-[#F9CD05] tabular-nums">
                {selectedMemory.year} · {selectedMemory.category} · {selectedMemory.venue}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1]">
                {selectedMemory.title}
              </h3>
              <p className="mt-1 font-mono text-sm font-bold text-[#F9CD05] tabular-nums">
                {selectedMemory.statCallout}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#D8D3C8] md:text-base">
                {selectedMemory.context}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/15 pt-5">
                {selectedMemory.relatedPlayerId && onOpenPlayer && (
                  <button
                    type="button"
                    onClick={() => handleOpenPlayer(selectedMemory.relatedPlayerId)}
                    className="bg-[#F9CD05] px-4 py-2 text-xs font-bold text-[#0B1A33] hover:bg-[#FFE159]"
                  >
                    Open {selectedMemory.relatedPlayerName} Profile
                  </button>
                )}
                {onOpenSeason && (
                  <button
                    type="button"
                    onClick={() => {
                      const yr = selectedMemory.year;
                      setSelectedMemory(null);
                      onOpenSeason(yr);
                    }}
                    className="border border-[#F9CD05] px-4 py-2 text-xs font-bold text-[#F9CD05] hover:bg-[#F9CD05] hover:text-[#0B1A33]"
                  >
                    Explore IPL {selectedMemory.year} Season
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
