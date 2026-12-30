import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import { EDITORIAL_ASSETS } from '../data/assets';
import { LEGENDS } from '../data/players';
import { ArchivalImage, PlayerPortraitPlate } from './MuseumPlates';

export const LegendsView: React.FC = () => {
  const [activeId, setActiveId] = useState(LEGENDS[0].id);
  const active = LEGENDS.find((l) => l.id === activeId) || LEGENDS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-[#C9A227]">Permanent Hall of Icons</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#F4EFE6] md:text-5xl">
          The Legends of Chennai Super Kings
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#9AA3B2]">
          Three towering figures defined the temperament, heartbeat, and championship identity of Chennai Super Kings across nearly two decades.
        </p>
      </div>

      {/* Selector Tabs for the 3 Legends */}
      <div className="mt-10 grid gap-4 border-b border-white/10 pb-8 md:grid-cols-3">
        {LEGENDS.map((legend) => {
          const isSelected = legend.id === active.id;
          return (
            <button
              key={legend.id}
              type="button"
              onClick={() => setActiveId(legend.id)}
              className={`border p-5 text-left transition-colors ${
                isSelected
                  ? 'border-[#F9CD05] bg-[#181D26]'
                  : 'border-white/10 bg-[#101622] hover:border-[#C9A227]/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isSelected ? 'text-[#F9CD05]' : 'text-[#9AA3B2]'}>
                  No. {legend.jerseyNumber}
                </span>
                <span className="text-[#9AA3B2]">{legend.country}</span>
              </div>
              <p className="mt-2 font-serif text-2xl font-semibold text-[#F4EFE6]">
                {legend.name}
              </p>
              <p className="mt-1 text-xs text-[#C9A227]">{legend.nickname}</p>
            </button>
          );
        })}
      </div>

      {/* Dedicated Legend Profile Experience */}
      <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <PlayerPortraitPlate
            initials={active.initials}
            jerseyNumber={active.jerseyNumber}
            name={active.name}
            role={active.eraLabel}
            country={active.seasons}
            photoUrl={active.photoUrl}
            accent="gold"
          />
        </div>

        <div className="flex flex-col justify-between lg:col-span-8">
          <div>
            <p className="font-mono text-xs text-[#F9CD05]">{active.eraLabel}</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#F4EFE6]">
              {active.name}
            </h2>
            <blockquote className="mt-5 border-y border-white/10 py-4 font-serif text-xl italic text-[#F4EFE6]/90">
              {active.quote}
            </blockquote>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D8D3C8]">
              {active.legacyEssay}
            </p>
          </div>

          {/* Full CSK-only stats grid */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-5 tabular-nums">
            {[
              { label: 'CSK Mat', val: active.cskMatches },
              { label: 'Bat Inn', val: active.cskBatInnings },
              { label: 'CSK Runs', val: active.cskRuns },
              { label: 'High Score', val: active.cskHighScore },
              { label: 'Bat Avg', val: active.cskBatAvg },
              { label: 'Strike Rate', val: active.cskStrikeRate },
              { label: '50s / 100s', val: `${active.cskFifties} / ${active.cskHundreds}` },
              { label: '4s / 6s', val: `${active.cskFours} / ${active.cskSixes}` },
              { label: 'CSK Wkts', val: active.cskWickets },
              { label: 'Econ / Best', val: `${active.cskBowlEcon} · ${active.cskBestBowling}` },
            ].map((st) => (
              <div key={st.label} className="bg-[#102344] p-3">
                <p className="text-[11px] text-[#B6C0D1]">{st.label}</p>
                <p className="mt-1 font-mono text-sm font-bold text-[#F9CD05]">{st.val}</p>
              </div>
            ))}
          </div>

          {active.captaincyRecord && (
            <div className="mt-4 border border-[#F9CD05]/45 bg-[#102344] p-4">
              <p className="font-mono text-xs font-semibold text-[#F9CD05]">
                CSK Captaincy Record (IPL Only — Excluding RPS 2016–17)
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#F7F1E1] tabular-nums">
                {active.captaincyRecord.matches} Mat · {active.captaincyRecord.won} Won ·{' '}
                {active.captaincyRecord.lost} Lost · {active.captaincyRecord.nrOrTied} NR/Tied ·{' '}
                Win % {active.captaincyRecord.winPct} · {active.captaincyRecord.titles} Titles ·{' '}
                {active.captaincyRecord.finals} Finals
              </p>
            </div>
          )}

          {/* Strictly separated CSK vs Overall IPL stats */}
          <div className="mt-6 grid gap-6 border-t border-white/10 pt-5 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs text-[#F9CD05]">Best CSK Season & Caps</p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#F4EFE6] tabular-nums">
                {active.bestCskSeason}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F9CD05] tabular-nums">
                <Trophy className="h-3.5 w-3.5" />
                {active.capsAndAwards}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#9AA3B2]">Overall IPL Career (Separate)</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D8D3C8] tabular-nums">
                {active.iplSummaryLine}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#9AA3B2]">
                {active.iplOverallNote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements & Iconic Performances */}
      <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#C9A227]">Major Honors</p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6]">
            Franchise Achievements
          </h3>
          <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {active.achievements.map((item) => (
              <li key={item} className="py-3 text-sm text-[#D8D3C8]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-[#C9A227]">Signature Nights</p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6]">
            Iconic Performances
          </h3>
          <div className="mt-5 space-y-4">
            {active.iconicPerformances.map((perf) => (
              <div key={perf.title} className="border border-white/10 bg-[#121824] p-5">
                <p className="font-mono text-xs text-[#F9CD05] tabular-nums">IPL {perf.year}</p>
                <h4 className="mt-1 font-serif text-lg font-semibold text-[#F4EFE6]">{perf.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9AA3B2]">{perf.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial museum still life footer inside Legends wing */}
      <div className="mt-16 border-t border-white/10 pt-12">
        <ArchivalImage
          src={EDITORIAL_ASSETS.legendsArena.src}
          alt={EDITORIAL_ASSETS.legendsArena.alt}
          caption={EDITORIAL_ASSETS.legendsArena.caption}
          aspectClassName="aspect-[16/7]"
        />
      </div>
    </div>
  );
};
