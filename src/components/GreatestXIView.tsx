import React, { useState } from 'react';
import { ArrowRight, Shield } from 'lucide-react';
import { GREATEST_XI } from '../data/archive';
import { ALL_PLAYERS } from '../data/players';
import { GreatestXISlot, PlayerProfile } from '../data/types';

export const GreatestXIView: React.FC<{
  embedded?: boolean;
  onOpenFull?: () => void;
  onOpenPlayer?: (player: PlayerProfile) => void;
}> = ({ embedded = false, onOpenFull, onOpenPlayer }) => {
  const startingXI = GREATEST_XI.filter((p) => p.slotType === 'XI');
  const twelfthMan = GREATEST_XI.find((p) => p.slotType === '12th');
  const impactPlayer = GREATEST_XI.find((p) => p.slotType === 'Impact');

  const [selectedSlot, setSelectedSlot] = useState<GreatestXISlot>(startingXI[5]); // MS Dhoni default
  const [customCaptainId, setCustomCaptainId] = useState<string>(() => {
    try {
      return localStorage.getItem('csk_fanpage_xi_captain') || 'ms-dhoni';
    } catch {
      return 'ms-dhoni';
    }
  });

  const handleSetCaptain = (playerId: string) => {
    setCustomCaptainId(playerId);
    try {
      localStorage.setItem('csk_fanpage_xi_captain', playerId);
    } catch {
      // ignore storage errors
    }
  };

  const openProfile = (playerId: string) => {
    if (!onOpenPlayer) return;
    const found = ALL_PLAYERS.find((p) => p.id === playerId);
    if (found) onOpenPlayer(found);
  };

  const activeCaptain = startingXI.find((p) => p.playerId === customCaptainId) || startingXI[5];

  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#F7F1E1] text-[#0B1A33]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B1A33] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#8A6500] uppercase">
              Editorial Fan Selection · Not an Official CSK List
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1A33] md:text-5xl">
              THE GREATEST CSK PLAYING XI
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#334155]">
              An interactive cricket-ground formation respecting IPL’s four-overseas rule, Chepauk spin mastery, swing, and death bowling — with separate 12th Player and Impact Player slots. Click any player on the field to inspect their selection case.
            </p>
          </div>
          {embedded && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              className="inline-flex shrink-0 items-center gap-2 bg-[#0B1A33] px-5 py-2.5 text-xs font-bold text-[#F9CD05] hover:bg-[#162C54]"
            >
              Open Full Interactive XI
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Team Balance Strip */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="border-2 border-[#0B1A33] bg-[#0B1A33] p-4 text-[#F7F1E1]">
            <p className="font-mono text-[10px] text-[#F9CD05]">CAPTAIN</p>
            <p className="mt-1 text-sm font-bold">{activeCaptain.name} (C)</p>
          </div>
          <div className="border-2 border-[#0B1A33] bg-white p-4">
            <p className="font-mono text-[10px] text-[#8A6500]">WICKETKEEPER</p>
            <p className="mt-1 text-sm font-bold">MS Dhoni (WK)</p>
          </div>
          <div className="border-2 border-[#0B1A33] bg-white p-4">
            <p className="font-mono text-[10px] text-[#8A6500]">OVERSEAS (4 MAX)</p>
            <p className="mt-1 text-sm font-bold">Hussey · Faf · Bravo · Pathirana</p>
          </div>
          <div className="border-2 border-[#0B1A33] bg-white p-4">
            <p className="font-mono text-[10px] text-[#8A6500]">BOWLING OPTIONS</p>
            <p className="mt-1 text-sm font-bold">5 Frontline (2 Spin · 3 Pace)</p>
          </div>
        </div>

        {/* Main Interactive Cricket Field + Detail Panel */}
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Lush Stadium Oval Formation */}
          <div className="relative overflow-hidden border-2 border-[#0B1A33] bg-gradient-to-b from-[#14532D] via-[#166534] to-[#0E4023] p-4 sm:p-6 lg:col-span-7">
            <div className="relative mx-auto aspect-[4/4.3] max-w-xl">
              {/* Outer boundary & 30-yard circle */}
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <ellipse cx="50" cy="50" rx="46" ry="47" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.6" />
                <ellipse cx="50" cy="50" rx="28" ry="29" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" strokeDasharray="2 1.8" />
                {/* 22-yard pitch strip */}
                <rect x="46.8" y="39" width="6.4" height="22" rx="0.8" fill="#D9B97A" stroke="rgba(255,255,255,0.4)" strokeWidth="0.4" />
                {/* Crease lines */}
                <line x1="46.8" y1="42" x2="53.2" y2="42" stroke="#FFFFFF" strokeWidth="0.4" />
                <line x1="46.8" y1="58" x2="53.2" y2="58" stroke="#FFFFFF" strokeWidth="0.4" />
              </svg>

              {/* 11 Interactive Field Nodes */}
              {startingXI.map((slot) => {
                const pos = slot.fieldPos || { x: 50, y: 50 };
                const isSelected = selectedSlot.playerId === slot.playerId;
                const isCap = customCaptainId === slot.playerId;
                return (
                  <button
                    key={slot.playerId}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-transform hover:scale-110 ${
                      isSelected ? 'z-20 scale-110' : 'z-10'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold shadow-lg sm:h-11 sm:w-11 ${
                        isSelected
                          ? 'border-white bg-[#F9CD05] text-[#0B1A33]'
                          : 'border-[#F9CD05] bg-[#0B1A33] text-[#F9CD05]'
                      }`}
                    >
                      {slot.jerseyNumber}
                    </span>
                    <span
                      className={`mt-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold shadow ${
                        isSelected ? 'bg-[#F9CD05] text-[#0B1A33]' : 'bg-[#0B1A33]/92 text-[#F7F1E1]'
                      }`}
                    >
                      {slot.name.split(' ').slice(-1)[0]}
                      {isCap ? ' (C)' : ''}
                      {slot.isKeeper ? ' (WK)' : ''}
                      {slot.isOverseas ? ' ✈' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-center font-mono text-[11px] text-white/80">
              Editorial Starting XI Formation · Click any jersey marker to inspect
            </p>
          </div>

          {/* Selected Player Details & 12th/Impact Slots */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="border-2 border-[#0B1A33] bg-[#0B1A33] p-6 text-[#F7F1E1]">
              <div className="flex items-center justify-between font-mono text-xs text-[#F9CD05]">
                <span>
                  {selectedSlot.slotType === 'XI'
                    ? `BATTING ORDER #${selectedSlot.order}`
                    : selectedSlot.roleLabel.toUpperCase()}
                </span>
                <span>{selectedSlot.isOverseas ? 'Overseas' : 'Indian'}</span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1]">
                {selectedSlot.name}
                <span className="ml-2 font-mono text-lg text-[#F9CD05]">#{selectedSlot.jerseyNumber}</span>
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#B6C0D1]">{selectedSlot.roleLabel}</p>
              <p className="mt-4 border-y border-white/15 py-3 font-mono text-xs font-bold text-[#F9CD05] tabular-nums">
                {selectedSlot.cskStatLine}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#D8D3C8]">{selectedSlot.rationale}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {onOpenPlayer && (
                  <button
                    type="button"
                    onClick={() => openProfile(selectedSlot.playerId)}
                    className="bg-[#F9CD05] px-4 py-2 text-xs font-bold text-[#0B1A33] hover:bg-[#FFE159]"
                  >
                    Open Full CSK Profile
                  </button>
                )}
                {selectedSlot.slotType === 'XI' && customCaptainId !== selectedSlot.playerId && (
                  <button
                    type="button"
                    onClick={() => handleSetCaptain(selectedSlot.playerId)}
                    className="inline-flex items-center gap-1.5 border border-[#F9CD05] px-3 py-2 text-xs font-bold text-[#F9CD05] hover:bg-[#F9CD05] hover:text-[#0B1A33]"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Assign Captain
                  </button>
                )}
              </div>
            </div>

            {/* Separate 12th Player & Impact Player */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[twelfthMan, impactPlayer].map(
                (extra) =>
                  extra && (
                    <button
                      key={extra.playerId}
                      type="button"
                      onClick={() => setSelectedSlot(extra)}
                      className={`border-2 p-4 text-left transition-colors ${
                        selectedSlot.playerId === extra.playerId
                          ? 'border-[#0B1A33] bg-[#F9CD05] text-[#0B1A33]'
                          : 'border-[#0B1A33] bg-white text-[#0B1A33] hover:bg-[#F9CD05]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                        <span>{extra.slotType === '12th' ? '12th Player / Reserve' : 'Dedicated Impact Player'}</span>
                        <span>#{extra.jerseyNumber}</span>
                      </div>
                      <p className="mt-1 font-serif text-xl font-bold">{extra.name}</p>
                      <p className="mt-0.5 font-mono text-[11px] tabular-nums">{extra.cskStatLine}</p>
                    </button>
                  )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
