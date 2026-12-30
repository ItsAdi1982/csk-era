import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { JERSEYS } from '../data/archive';
import { JerseyIllustration, LightboxPayload } from './MuseumPlates';

export const JerseyEvolutionView: React.FC<{
  embedded?: boolean;
  onOpenFull?: () => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}> = ({ embedded = false, onOpenFull, onOpenLightbox }) => {
  const [selectedYear, setSelectedYear] = useState<number>(2023);
  const activeKit = JERSEYS.find((j) => j.year === selectedYear) || JERSEYS[0];

  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#F9CD05] text-[#0B1A33]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B1A33] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#0B1A33]/80 uppercase">
              Official Match Kits · 17 Participating IPL Seasons (2008–2026)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1A33] md:text-5xl">
              THE YELLOW JERSEY EVOLUTION
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#0B1A33]/85">
              Select any season along the horizontal timeline to inspect CSK’s official match kit design, sponsor lineage, championship star progression, and shoulder camo evolution.
            </p>
          </div>
          {embedded && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              className="inline-flex shrink-0 items-center gap-2 bg-[#0B1A33] px-5 py-2.5 text-xs font-bold text-[#F9CD05] hover:bg-[#162C54]"
            >
              Full Kit Exhibition
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Horizontal Interactive 17-Season Selector */}
        <div className="mt-8 overflow-x-auto pb-2" role="tablist" aria-label="Select jersey season">
          <div className="inline-flex min-w-full gap-2">
            {JERSEYS.map((kit) => {
              const active = kit.year === activeKit.year;
              return (
                <button
                  key={kit.year}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(kit.year)}
                  className={`shrink-0 border-2 px-4 py-2.5 font-mono text-xs font-bold tabular-nums transition-colors ${
                    active
                      ? 'border-[#0B1A33] bg-[#0B1A33] text-[#F9CD05]'
                      : 'border-[#0B1A33]/35 bg-white/60 text-[#0B1A33] hover:border-[#0B1A33] hover:bg-white'
                  }`}
                >
                  {kit.year}
                  {kit.starsAboveCrest > 0 && (
                    <span className="ml-1.5 text-[10px] opacity-80">{kit.starsAboveCrest}★</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Kit Spotlight */}
        <div className="mt-6 grid items-center gap-8 border-2 border-[#0B1A33] bg-[#0B1A33] p-6 text-[#F7F1E1] md:p-10 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <JerseyIllustration kit={activeKit} size="lg" />
            <button
              type="button"
              aria-label={`Zoom ${activeKit.year} CSK jersey`}
              onClick={() =>
                onOpenLightbox({
                  kind: 'jersey',
                  jersey: activeKit,
                  title: `${activeKit.year} Official Match Jersey`,
                  subtitle: `${activeKit.eraName} · Sponsor: ${activeKit.mainSponsor} · ${activeKit.starsAboveCrest} Star(s)`,
                  caption: `${activeKit.designNotes} Notable change: ${activeKit.notableChange} (${activeKit.trainingNote})`,
                })
              }
              className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center bg-[#F9CD05] text-[#0B1A33] hover:bg-[#FFE159]"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-bold text-[#F9CD05] tabular-nums">
              IPL {activeKit.year} · {activeKit.eraName}
            </p>
            <h3 className="mt-2 font-serif text-4xl font-bold text-[#F7F1E1]">
              {activeKit.year} Official Match Kit
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#D8D3C8]">{activeKit.designNotes}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/15 py-5 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] text-[#B6C0D1]">PRINCIPAL SPONSOR</p>
                <p className="mt-1 text-sm font-bold text-[#F9CD05]">{activeKit.mainSponsor}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#B6C0D1]">MANUFACTURER</p>
                <p className="mt-1 text-sm font-bold text-[#F7F1E1]">{activeKit.kitManufacturer}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#B6C0D1]">CHAMPIONSHIP STARS</p>
                <p className="mt-1 text-sm font-bold text-[#F9CD05]">
                  {activeKit.starsAboveCrest > 0 ? '★'.repeat(activeKit.starsAboveCrest) : 'None yet'}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#B6C0D1]">SECONDARY SPONSORS</p>
                <p className="mt-1 text-xs font-semibold text-[#F7F1E1]">{activeKit.secondarySponsors}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#B6C0D1]">KEY DESIGN CHANGE</p>
                <p className="mt-1 text-xs font-semibold text-[#F7F1E1]">{activeKit.notableChange}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#B6C0D1]">CLASSIFICATION</p>
                <p className="mt-1 text-xs font-semibold text-[#F7F1E1]">{activeKit.kitType}</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#B6C0D1]">
              Visual note: Custom vector kit illustration documenting verified colours, sponsors, armed-forces camo shoulders (2021+), and star count. Training jerseys and unofficial fan kits are excluded.
            </p>
          </div>
        </div>

        {/* Full grid shown on standalone jerseys page */}
        {!embedded && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JERSEYS.map((kit) => (
              <button
                key={kit.year}
                type="button"
                onClick={() => setSelectedYear(kit.year)}
                className={`flex flex-col border-2 text-left transition-transform hover:-translate-y-1 ${
                  kit.year === activeKit.year
                    ? 'border-[#0B1A33] bg-[#0B1A33] text-[#F7F1E1]'
                    : 'border-[#0B1A33]/30 bg-white text-[#0B1A33]'
                }`}
              >
                <JerseyIllustration kit={kit} size="sm" />
                <div className="p-4">
                  <div className="flex items-baseline justify-between font-mono text-xs font-bold tabular-nums">
                    <span className={kit.year === activeKit.year ? 'text-[#F9CD05]' : 'text-[#0B1A33]'}>{kit.year}</span>
                    <span>{kit.starsAboveCrest}★</span>
                  </div>
                  <p className="mt-1 text-xs font-bold">{kit.mainSponsor}</p>
                  <p className={`text-[11px] ${kit.year === activeKit.year ? 'text-[#B6C0D1]' : 'text-[#475569]'}`}>
                    {kit.eraName}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
