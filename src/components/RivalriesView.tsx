import React, { useState } from 'react';
import { ArrowRight, Camera, Maximize2, Trophy } from 'lucide-react';
import { RIVALRIES } from '../data/archive';
import { LightboxPayload } from './MuseumPlates';

const TeamCrestBadge: React.FC<{ label: string; bg: string; fg: string; accent: string }> = ({
  label,
  bg,
  fg,
  accent,
}) => (
  <div
    className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 shadow-md"
    style={{ backgroundColor: bg, color: fg, borderColor: accent }}
  >
    <span className="font-serif text-lg font-extrabold tracking-tight">{label}</span>
  </div>
);

export const RivalriesView: React.FC<{
  embedded?: boolean;
  onOpenFull?: () => void;
  initialRivalryId?: string | null;
  onSelectRivalryRoute?: (rivalryId: string) => void;
  onOpenLightbox?: (payload: LightboxPayload) => void;
}> = ({ embedded = false, onOpenFull, initialRivalryId, onSelectRivalryRoute, onOpenLightbox }) => {
  const [selectedId, setSelectedId] = useState(
    initialRivalryId && RIVALRIES.some((r) => r.id === initialRivalryId)
      ? initialRivalryId
      : RIVALRIES[0].id
  );

  React.useEffect(() => {
    if (initialRivalryId && RIVALRIES.some((r) => r.id === initialRivalryId)) {
      setSelectedId(initialRivalryId);
    }
  }, [initialRivalryId]);

  const handleSelectRival = (id: string) => {
    setSelectedId(id);
    onSelectRivalryRoute?.(id);
  };

  const active = RIVALRIES.find((r) => r.id === selectedId) || RIVALRIES[0];

  const decided = Math.max(active.played - active.noResult, 1);
  const cskPct = Math.round((active.cskWins / decided) * 100);
  const oppPct = 100 - cskPct;

  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#0B1A33] text-[#F7F1E1]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#F9CD05] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#F9CD05] uppercase">
              Head-to-Head Contests · All 9 IPL Franchises (Through 2026)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1] md:text-5xl">
              THE RIVALRIES
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#B6C0D1]">
              Select any opponent below to explore CSK’s verified head-to-head record, win percentage, highest team total, finals history, and defining clashes.
            </p>
          </div>
          {embedded && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              className="btn-shine inline-flex shrink-0 items-center gap-2 bg-[#F9CD05] px-5 py-2.5 text-xs font-bold text-[#0B1A33] hover:bg-[#FFE159]"
            >
              Full Rivalries Hub
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* 9 Franchise Selector Grid */}
        <div className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
          {RIVALRIES.map((rival) => {
            const isSelected = rival.id === active.id;
            return (
              <button
                key={rival.id}
                type="button"
                onClick={() => handleSelectRival(rival.id)}
                className={`btn-shine border-2 px-3 py-3 text-center transition-all ${
                  isSelected
                    ? 'border-[#F9CD05] bg-[#F9CD05] text-[#0B1A33]'
                    : 'border-white/15 bg-[#102344] text-[#F7F1E1] hover:border-[#F9CD05]'
                }`}
              >
                <span className="block font-mono text-sm font-extrabold">{rival.shortName}</span>
                <span
                  className={`mt-0.5 block font-mono text-[10px] tabular-nums ${
                    isSelected ? 'text-[#0B1A33]/85 font-bold' : 'text-[#B6C0D1]'
                  }`}
                >
                  {rival.cskWins}–{rival.opponentWins}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Matchup Banner */}
        <div className="mt-8 grid gap-8 border-2 border-[#F9CD05]/40 bg-[#0F2140] p-6 md:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* CSK vs Opponent Crest Badges */}
            <div className="flex flex-wrap items-center gap-4">
              <TeamCrestBadge label="CSK" bg="#F9CD05" fg="#0B1A33" accent="#0B1A33" />
              <span className="font-mono text-sm font-extrabold text-[#F9CD05]">VS</span>
              <TeamCrestBadge
                label={active.shortName}
                bg={active.color}
                fg="#FFFFFF"
                accent={active.accentColor}
              />
              <div className="ml-1">
                <p className="font-mono text-xs text-[#F9CD05]">{active.headline}</p>
                <h3 className="font-serif text-2xl font-bold text-[#F7F1E1] md:text-4xl">
                  CSK vs {active.opponent}
                </h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#D8D3C8] md:text-base">{active.history}</p>

            {/* Proportional Win Bar */}
            <div className="mt-7">
              <div className="mb-2 flex items-center justify-between font-mono text-xs font-bold tabular-nums">
                <span className="text-[#F9CD05]">CSK Wins: {active.cskWins} ({cskPct}%)</span>
                <span className="text-[#B6C0D1]">{active.shortName} Wins: {active.opponentWins} ({oppPct}%)</span>
              </div>
              <div className="flex h-3.5 w-full overflow-hidden bg-white/10">
                <div className="h-full bg-[#F9CD05] transition-all duration-300" style={{ width: `${cskPct}%` }} />
                <div className="h-full bg-white/30 transition-all duration-300" style={{ width: `${oppPct}%` }} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
                <div className="border border-white/10 bg-[#0B1A33] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Meetings</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-[#F7F1E1]">{active.played}</p>
                </div>
                <div className="border border-white/10 bg-[#0B1A33] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">NR / Tied</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-[#F7F1E1]">{active.noResult}</p>
                </div>
                <div className="border border-white/10 bg-[#0B1A33] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">CSK Highest Total</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-[#F9CD05]">{active.cskHighestTotal}</p>
                  <p className="text-[10px] text-[#B6C0D1]">{active.cskHighestDetail}</p>
                </div>
                <div className="border border-white/10 bg-[#0B1A33] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Finals / Playoffs</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-[#F9CD05]">
                    {active.finalsPlayed} / {active.playoffsPlayed}
                  </p>
                  {active.finalsPlayed > 0 && (
                    <p className="text-[10px] text-[#D8D3C8]">CSK won {active.finalsWon} final(s)</p>
                  )}
                </div>
              </div>
            </div>

            {/* Notable Meetings Archive */}
            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="font-mono text-xs font-bold text-[#F9CD05]">Defining Meetings vs {active.shortName}</p>
              <div className="mt-3 space-y-2">
                {active.notableMeetings.map((m) => (
                  <div
                    key={`${m.year}-${m.stage}-${m.result}`}
                    className="flex flex-col justify-between gap-1 border-b border-white/10 pb-2 text-xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="font-mono font-bold text-[#F9CD05] tabular-nums">{m.year} · {m.stage}</span>
                      <span className="ml-2 text-[#F7F1E1]">{m.highlight}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#B6C0D1]">{m.result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="group relative overflow-hidden border-2 border-[#F9CD05]/40 bg-[#0B1A33]">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox?.({
                    kind: 'image',
                    title: `CSK vs ${active.opponent}`,
                    subtitle: active.headline,
                    src: active.photoSrc,
                    alt: active.photoCaption,
                    caption: active.photoCaption,
                  })
                }
                aria-label={`Inspect ${active.photoCaption}`}
                className="relative block w-full text-left"
              >
                <img
                  src={active.photoSrc}
                  alt={active.photoCaption}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                {onOpenLightbox && (
                  <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center bg-[#0B1A33]/85 text-[#F9CD05] transition-colors group-hover:bg-[#F9CD05] group-hover:text-[#0B1A33]">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                )}
              </button>
              <p className="p-3 text-[11px] text-[#B6C0D1]">{active.photoCaption}</p>
            </div>

            <div className="border-2 border-[#F9CD05] bg-[#0B1A33] p-5">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#F9CD05]">
                <Trophy className="h-3.5 w-3.5" />
                Iconic Meeting · {active.iconicMatch.year} {active.iconicMatch.stage}
              </p>
              <p className="mt-1 text-xs text-[#B6C0D1]">{active.iconicMatch.venue}</p>
              <p className="mt-3 font-mono text-sm font-bold text-[#F7F1E1] tabular-nums">
                {active.iconicMatch.scoreline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#D8D3C8]">{active.iconicMatch.summary}</p>
              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="font-mono text-[11px] text-[#F9CD05]">Signature Performances:</p>
                <ul className="mt-1.5 space-y-1 text-xs text-[#D8D3C8]">
                  {active.keyPerformances.map((kp) => (
                    <li key={kp}>— {kp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Rivalry Matchday Photo Archive */}
        {active.galleryPhotos && active.galleryPhotos.length > 0 && (
          <div className="mt-8 border border-white/15 bg-[#0F2140] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#F9CD05] uppercase">
                <Camera className="h-4 w-4" />
                Matchday Photo Archive · CSK vs {active.shortName}
              </p>
              <span className="font-mono text-[11px] text-[#B6C0D1] tabular-nums">
                {active.galleryPhotos.length} Authentic Frames
              </span>
            </div>
            <div
              className={`mt-4 grid gap-4 sm:grid-cols-2 ${
                active.galleryPhotos.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
              }`}
            >
              {active.galleryPhotos.map((photo, idx) => (
                <button
                  key={`${active.id}-photo-${photo.src}`}
                  type="button"
                  onClick={() =>
                    onOpenLightbox?.({
                      kind: 'image',
                      title: `CSK vs ${active.opponent} — Frame ${idx + 1}`,
                      subtitle: active.headline,
                      src: photo.src,
                      alt: photo.caption,
                      caption: photo.caption,
                    })
                  }
                  className="group flex flex-col overflow-hidden border border-white/15 bg-[#0B1A33] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#F9CD05]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {onOpenLightbox && (
                      <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center bg-[#0B1A33]/80 text-[#F9CD05] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-2 p-2.5 text-[11px] leading-snug text-[#D8D3C8]">
                    {photo.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Full Ledger Table */}
        {!embedded && (
          <div className="mt-12">
            <h3 className="mb-4 font-serif text-2xl font-bold text-[#F7F1E1]">Complete Head-to-Head Summary</h3>
            <div className="overflow-x-auto border border-white/15 bg-[#0F2140]">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-[#071226] font-mono text-xs text-[#F9CD05]">
                  <tr>
                    <th className="py-3 px-4">Opponent</th>
                    <th className="py-3 px-3 text-right">Played</th>
                    <th className="py-3 px-3 text-right">CSK Wins</th>
                    <th className="py-3 px-3 text-right">Opp Wins</th>
                    <th className="py-3 px-3 text-right">NR/T</th>
                    <th className="py-3 px-3 text-right">CSK High</th>
                    <th className="py-3 px-4 text-right">Finals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 tabular-nums">
                  {RIVALRIES.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedId(r.id)}
                      className="cursor-pointer hover:bg-[#F9CD05]/10"
                    >
                      <td className="py-3 px-4 font-semibold text-[#F7F1E1]">{r.opponent}</td>
                      <td className="py-3 px-3 text-right">{r.played}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-[#F9CD05]">{r.cskWins}</td>
                      <td className="py-3 px-3 text-right text-[#B6C0D1]">{r.opponentWins}</td>
                      <td className="py-3 px-3 text-right text-[#B6C0D1]">{r.noResult}</td>
                      <td className="py-3 px-3 text-right font-mono text-[#F9CD05]">{r.cskHighestTotal}</td>
                      <td className="py-3 px-4 text-right text-xs">
                        {r.finalsPlayed > 0 ? `${r.finalsPlayed} (Won ${r.finalsWon})` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
