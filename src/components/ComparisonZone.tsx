import React, { useMemo, useState } from 'react';
import { BarChart3, Shield, Swords, Users } from 'lucide-react';
import { CAPTAIN_RECORDS } from '../data/archive';
import { ALL_PLAYERS } from '../data/players';
import { SEASONS } from '../data/seasons';
import { PlayerProfile } from '../data/types';
import { PlayerPortraitPlate, SeasonCoverPlate } from './MuseumPlates';

type CompareMode = 'batter' | 'bowler' | 'captain' | 'season';

const parseNum = (v: number | string | undefined): number | null => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (!v) return null;
  const cleaned = String(v).replace(/[^0-9.]/g, '');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
};

const StatBarRow: React.FC<{
  label: string;
  aVal: string | number;
  bVal: string | number;
  lowerIsBetter?: boolean;
}> = ({ label, aVal, bVal, lowerIsBetter = false }) => {
  const numA = parseNum(aVal);
  const numB = parseNum(bVal);

  let aLeads = false;
  let bLeads = false;
  if (numA !== null && numB !== null && numA !== numB) {
    aLeads = lowerIsBetter ? numA < numB : numA > numB;
    bLeads = lowerIsBetter ? numB < numA : numB > numA;
  }

  const total = numA !== null && numB !== null ? numA + numB : 0;
  const pctA = total > 0 ? Math.round((numA! / total) * 100) : 50;
  const pctB = total > 0 ? 100 - pctA : 50;

  return (
    <div className="border-b border-white/10 py-3.5">
      <div className="grid grid-cols-12 items-center gap-2 text-sm tabular-nums">
        <div
          className={`col-span-4 text-left font-mono text-sm font-bold ${
            aLeads ? 'text-[#F9CD05]' : 'text-[#F7F1E1]'
          }`}
        >
          {aVal}
          {aLeads && <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[#F9CD05] align-middle" aria-hidden="true" />}
        </div>
        <div className="col-span-4 text-center font-mono text-[11px] uppercase tracking-wider text-[#B6C0D1]">
          {label}
        </div>
        <div
          className={`col-span-4 text-right font-mono text-sm font-bold ${
            bLeads ? 'text-[#F9CD05]' : 'text-[#F7F1E1]'
          }`}
        >
          {bLeads && <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#F9CD05] align-middle" aria-hidden="true" />}
          {bVal}
        </div>
      </div>

      {total > 0 && (
        <div className="mt-2 flex h-1.5 w-full overflow-hidden bg-white/10">
          <div
            className={`h-full transition-all duration-300 ${aLeads ? 'bg-[#F9CD05]' : 'bg-white/35'}`}
            style={{ width: `${pctA}%` }}
          />
          <div
            className={`h-full transition-all duration-300 ${bLeads ? 'bg-[#F9CD05]' : 'bg-white/20'}`}
            style={{ width: `${pctB}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const ComparisonZone: React.FC<{
  embedded?: boolean;
  onOpenPlayer?: (player: PlayerProfile) => void;
}> = ({ embedded = false, onOpenPlayer }) => {
  const [mode, setMode] = useState<CompareMode>('batter');

  const batters = useMemo(
    () => ALL_PLAYERS.filter((p) => typeof p.cskRuns === 'number' && p.cskRuns > 0),
    []
  );
  const bowlers = useMemo(
    () => ALL_PLAYERS.filter((p) => typeof p.cskWickets === 'number' && p.cskWickets > 0),
    []
  );

  const [batA, setBatA] = useState('suresh-raina');
  const [batB, setBatB] = useState('michael-hussey');
  const [bowlA, setBowlA] = useState('ravindra-jadeja');
  const [bowlB, setBowlB] = useState('dwayne-bravo');
  const [capA, setCapA] = useState('dhoni');
  const [capB, setCapB] = useState('gaikwad');
  const [yrA, setYrA] = useState(2021);
  const [yrB, setYrB] = useState(2023);

  const pBatA = batters.find((p) => p.id === batA) || batters[0];
  const pBatB = batters.find((p) => p.id === batB) || batters[1];
  const pBowlA = bowlers.find((p) => p.id === bowlA) || bowlers[0];
  const pBowlB = bowlers.find((p) => p.id === bowlB) || bowlers[1];
  const cA = CAPTAIN_RECORDS.find((c) => c.id === capA) || CAPTAIN_RECORDS[0];
  const cB = CAPTAIN_RECORDS.find((c) => c.id === capB) || CAPTAIN_RECORDS[1];
  const sA = SEASONS.find((s) => s.year === yrA) || SEASONS[0];
  const sB = SEASONS.find((s) => s.year === yrB) || SEASONS[SEASONS.length - 1];

  const getFiftyPlus = (p: PlayerProfile) => {
    const f = parseNum(p.cskFifties);
    const h = parseNum(p.cskHundreds);
    if (f === null && h === null) return '—';
    return String((f || 0) + (h || 0));
  };

  const MODES: { id: CompareMode; label: string; icon: React.ReactNode }[] = [
    { id: 'batter', label: 'Batter vs Batter', icon: <Swords className="h-3.5 w-3.5" /> },
    { id: 'bowler', label: 'Bowler vs Bowler', icon: <BarChart3 className="h-3.5 w-3.5" /> },
    { id: 'captain', label: 'Captain vs Captain', icon: <Shield className="h-3.5 w-3.5" /> },
    { id: 'season', label: 'Season vs Season', icon: <Users className="h-3.5 w-3.5" /> },
  ];

  return (
    <section
      id="comparison-zone"
      className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#0B1A33] text-[#F7F1E1]`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#F9CD05] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#F9CD05] uppercase">
              Interactive Head-to-Head Analytics · CSK Data Only
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1] md:text-5xl">
              THE CSK COMPARISON ZONE
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#B6C0D1]">
              Compare verified Chennai Super Kings batters, bowlers, captains, or full championship seasons side-by-side. Yellow marks the higher statistical figure (or lower economy/average for bowlers) — you interpret the legacy.
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4" role="tablist" aria-label="Comparison modes">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`inline-flex items-center justify-center gap-2 border-2 px-4 py-3 text-xs font-bold transition-colors ${
                mode === m.id
                  ? 'border-[#F9CD05] bg-[#F9CD05] text-[#0B1A33]'
                  : 'border-white/15 bg-[#102344] text-[#F7F1E1] hover:border-[#F9CD05]'
              }`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>

        {/* BATTER VS BATTER */}
        {mode === 'batter' && (
          <div className="mt-8 border border-[#F9CD05]/30 bg-[#0E1E3A] p-5 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { val: batA, set: setBatA, player: pBatA, side: 'Batter A', presets: ['suresh-raina', 'ruturaj-gaikwad', 'ms-dhoni'] },
                { val: batB, set: setBatB, player: pBatB, side: 'Batter B', presets: ['michael-hussey', 'faf-du-plessis', 'ambati-rayudu'] },
              ].map((col) => (
                <div key={col.side} className="space-y-4">
                  <label className="block font-mono text-[11px] text-[#F9CD05]">{col.side}</label>
                  <select
                    value={col.val}
                    onChange={(e) => col.set(e.target.value)}
                    aria-label={`Select ${col.side}`}
                    className="w-full border border-[#F9CD05]/50 bg-[#0B1A33] px-3 py-2.5 text-sm font-semibold text-[#F7F1E1] focus:border-[#F9CD05] focus:outline-none"
                  >
                    {batters.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.cskRuns} CSK runs)
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-3 items-center gap-4 border border-white/10 bg-[#0B1A33] p-4">
                    <div className="col-span-1">
                      <PlayerPortraitPlate
                        initials={col.player.initials}
                        jerseyNumber={col.player.jerseyNumber}
                        name={col.player.name}
                        role={col.player.role}
                        country={col.player.country}
                        accent="gold"
                        aspect="aspect-[4/4]"
                      />
                    </div>
                    <div className="col-span-2">
                      <p className="font-mono text-[11px] text-[#F9CD05] tabular-nums">{col.player.seasons}</p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-[#F7F1E1] md:text-2xl">
                        {col.player.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#B6C0D1]">{col.player.role} · {col.player.country}</p>
                      {onOpenPlayer && (
                        <button
                          type="button"
                          onClick={() => onOpenPlayer(col.player)}
                          className="mt-3 font-mono text-xs font-semibold text-[#F9CD05] hover:underline"
                        >
                          Open CSK profile
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Matchups */}
            <div className="mt-6 flex flex-wrap items-center gap-2 border-y border-white/10 py-3">
              <span className="font-mono text-[11px] text-[#B6C0D1]">Popular Matchups:</span>
              {[
                { label: 'Raina vs Hussey', a: 'suresh-raina', b: 'michael-hussey' },
                { label: 'Gaikwad vs Faf', a: 'ruturaj-gaikwad', b: 'faf-du-plessis' },
                { label: 'Dhoni vs Rayudu', a: 'ms-dhoni', b: 'ambati-rayudu' },
                { label: 'Dube vs Watson', a: 'shivam-dube', b: 'shane-watson' },
              ].map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => {
                    setBatA(m.a);
                    setBatB(m.b);
                  }}
                  className="border border-white/15 px-3 py-1 text-xs text-[#F7F1E1] hover:border-[#F9CD05] hover:text-[#F9CD05]"
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <StatBarRow label="Matches" aVal={pBatA.cskMatches} bVal={pBatB.cskMatches} />
              <StatBarRow label="Innings" aVal={pBatA.cskBatInnings} bVal={pBatB.cskBatInnings} />
              <StatBarRow label="CSK Runs" aVal={pBatA.cskRuns} bVal={pBatB.cskRuns} />
              <StatBarRow label="Batting Avg" aVal={pBatA.cskBatAvg} bVal={pBatB.cskBatAvg} />
              <StatBarRow label="Strike Rate" aVal={pBatA.cskStrikeRate} bVal={pBatB.cskStrikeRate} />
              <StatBarRow label="Highest Score" aVal={pBatA.cskHighScore} bVal={pBatB.cskHighScore} />
              <StatBarRow label="Centuries (100s)" aVal={pBatA.cskHundreds} bVal={pBatB.cskHundreds} />
              <StatBarRow label="Half-Centuries (50s)" aVal={pBatA.cskFifties} bVal={pBatB.cskFifties} />
              <StatBarRow label="50+ Scores" aVal={getFiftyPlus(pBatA)} bVal={getFiftyPlus(pBatB)} />
              <StatBarRow label="Fours (4s)" aVal={pBatA.cskFours} bVal={pBatB.cskFours} />
              <StatBarRow label="Sixes (6s)" aVal={pBatA.cskSixes} bVal={pBatB.cskSixes} />
            </div>
          </div>
        )}

        {/* BOWLER VS BOWLER */}
        {mode === 'bowler' && (
          <div className="mt-8 border border-[#F9CD05]/30 bg-[#0E1E3A] p-5 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { val: bowlA, set: setBowlA, player: pBowlA, side: 'Bowler A' },
                { val: bowlB, set: setBowlB, player: pBowlB, side: 'Bowler B' },
              ].map((col) => (
                <div key={col.side} className="space-y-4">
                  <label className="block font-mono text-[11px] text-[#F9CD05]">{col.side}</label>
                  <select
                    value={col.val}
                    onChange={(e) => col.set(e.target.value)}
                    aria-label={`Select ${col.side}`}
                    className="w-full border border-[#F9CD05]/50 bg-[#0B1A33] px-3 py-2.5 text-sm font-semibold text-[#F7F1E1] focus:border-[#F9CD05] focus:outline-none"
                  >
                    {bowlers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.cskWickets} CSK wkts)
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-3 items-center gap-4 border border-white/10 bg-[#0B1A33] p-4">
                    <div className="col-span-1">
                      <PlayerPortraitPlate
                        initials={col.player.initials}
                        jerseyNumber={col.player.jerseyNumber}
                        name={col.player.name}
                        role={col.player.role}
                        country={col.player.country}
                        accent="navy"
                        aspect="aspect-[4/4]"
                      />
                    </div>
                    <div className="col-span-2">
                      <p className="font-mono text-[11px] text-[#F9CD05] tabular-nums">{col.player.seasons}</p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-[#F7F1E1] md:text-2xl">
                        {col.player.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#B6C0D1]">Best: {col.player.cskBestBowling} · Econ: {col.player.cskBowlEcon}</p>
                      {onOpenPlayer && (
                        <button
                          type="button"
                          onClick={() => onOpenPlayer(col.player)}
                          className="mt-3 font-mono text-xs font-semibold text-[#F9CD05] hover:underline"
                        >
                          Open CSK profile
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <StatBarRow label="Matches" aVal={pBowlA.cskMatches} bVal={pBowlB.cskMatches} />
              <StatBarRow label="Overs" aVal={pBowlA.cskOvers} bVal={pBowlB.cskOvers} />
              <StatBarRow label="CSK Wickets" aVal={pBowlA.cskWickets} bVal={pBowlB.cskWickets} />
              <StatBarRow label="Bowling Avg (lower better)" aVal={pBowlA.cskBowlAvg} bVal={pBowlB.cskBowlAvg} lowerIsBetter />
              <StatBarRow label="Economy Rate (lower better)" aVal={pBowlA.cskBowlEcon} bVal={pBowlB.cskBowlEcon} lowerIsBetter />
              <StatBarRow label="Strike Rate (lower better)" aVal={pBowlA.cskBowlStrikeRate} bVal={pBowlB.cskBowlStrikeRate} lowerIsBetter />
              <StatBarRow label="Best Figures" aVal={pBowlA.cskBestBowling} bVal={pBowlB.cskBestBowling} />
              <StatBarRow label="Dot Balls" aVal={pBowlA.cskDotBalls || '—'} bVal={pBowlB.cskDotBalls || '—'} />
              <StatBarRow label="4W / 5W Hauls" aVal={pBowlA.cskBestBowling.startsWith('5/') ? 'Incl. 5W' : pBowlA.cskBestBowling.startsWith('4/') ? 'Incl. 4W' : '—'} bVal={pBowlB.cskBestBowling.startsWith('5/') ? 'Incl. 5W' : pBowlB.cskBestBowling.startsWith('4/') ? 'Incl. 4W' : '—'} />
            </div>
          </div>
        )}

        {/* CAPTAIN VS CAPTAIN */}
        {mode === 'captain' && (
          <div className="mt-8 border border-[#F9CD05]/30 bg-[#0E1E3A] p-5 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { val: capA, set: setCapA, cap: cA, side: 'Captain A' },
                { val: capB, set: setCapB, cap: cB, side: 'Captain B' },
              ].map((col) => (
                <div key={col.side} className="space-y-4">
                  <label className="block font-mono text-[11px] text-[#F9CD05]">{col.side}</label>
                  <select
                    value={col.val}
                    onChange={(e) => col.set(e.target.value)}
                    aria-label={`Select ${col.side}`}
                    className="w-full border border-[#F9CD05]/50 bg-[#0B1A33] px-3 py-2.5 text-sm font-semibold text-[#F7F1E1] focus:border-[#F9CD05] focus:outline-none"
                  >
                    {CAPTAIN_RECORDS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.span})
                      </option>
                    ))}
                  </select>
                  <div className="border border-white/10 bg-[#0B1A33] p-5">
                    <p className="font-mono text-xs text-[#F9CD05] tabular-nums">{col.cap.span}</p>
                    <h3 className="mt-1 font-serif text-3xl font-bold text-[#F7F1E1]">{col.cap.name}</h3>
                    <p className="mt-2 text-xs text-[#B6C0D1]">{col.cap.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <StatBarRow label="Matches Captained" aVal={cA.matches} bVal={cB.matches} />
              <StatBarRow label="Wins" aVal={cA.won} bVal={cB.won} />
              <StatBarRow label="Losses" aVal={cA.lost} bVal={cB.lost} lowerIsBetter />
              <StatBarRow label="Win Percentage" aVal={cA.winPct} bVal={cB.winPct} />
              <StatBarRow label="IPL Titles" aVal={cA.titles} bVal={cB.titles} />
              <StatBarRow label="Playoff Appearances" aVal={cA.playoffs} bVal={cB.playoffs} />
              <StatBarRow label="Finals Reached" aVal={cA.finals} bVal={cB.finals} />
            </div>
          </div>
        )}

        {/* SEASON VS SEASON */}
        {mode === 'season' && (
          <div className="mt-8 border border-[#F9CD05]/30 bg-[#0E1E3A] p-5 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { val: yrA, set: setYrA, season: sA, side: 'Season A' },
                { val: yrB, set: setYrB, season: sB, side: 'Season B' },
              ].map((col) => (
                <div key={col.side} className="space-y-4">
                  <label className="block font-mono text-[11px] text-[#F9CD05]">{col.side}</label>
                  <select
                    value={col.val}
                    onChange={(e) => col.set(Number(e.target.value))}
                    aria-label={`Select ${col.side}`}
                    className="w-full border border-[#F9CD05]/50 bg-[#0B1A33] px-3 py-2.5 text-sm font-semibold text-[#F7F1E1] focus:border-[#F9CD05] focus:outline-none"
                  >
                    {SEASONS.map((s) => (
                      <option key={s.year} value={s.year}>
                        CSK {s.year} — {s.title}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-12 gap-4 border border-white/10 bg-[#0B1A33] p-4">
                    <div className="col-span-5 sm:col-span-4">
                      <SeasonCoverPlate season={col.season} compact />
                    </div>
                    <div className="col-span-7 sm:col-span-8">
                      <p className="font-mono text-xs text-[#F9CD05]">{col.season.finalResult}</p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-[#F7F1E1]">
                        CSK {col.season.year}
                      </h3>
                      <p className="mt-2 text-xs text-[#B6C0D1]">Captain: {col.season.captain}</p>
                      <p className="text-xs text-[#B6C0D1]">Coach: {col.season.coach}</p>
                      <p className="mt-1 text-xs text-[#F7F1E1]">League: {col.season.leaguePosition}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <StatBarRow label="Matches Played" aVal={sA.played} bVal={sB.played} />
              <StatBarRow label="Wins" aVal={sA.won} bVal={sB.won} />
              <StatBarRow label="Losses" aVal={sA.lost} bVal={sB.lost} lowerIsBetter />
              <StatBarRow label="Points" aVal={sA.points} bVal={sB.points} />
              <StatBarRow label="Net Run Rate" aVal={sA.nrr} bVal={sB.nrr} />
              <StatBarRow label="Top Batter" aVal={sA.topBatters[0] ? `${sA.topBatters[0].name} (${sA.topBatters[0].runs})` : '—'} bVal={sB.topBatters[0] ? `${sB.topBatters[0].name} (${sB.topBatters[0].runs})` : '—'} />
              <StatBarRow label="Top Bowler" aVal={sA.topBowlers[0] ? `${sA.topBowlers[0].name} (${sA.topBowlers[0].wickets}w)` : '—'} bVal={sB.topBowlers[0] ? `${sB.topBowlers[0].name} (${sB.topBowlers[0].wickets}w)` : '—'} />
              <StatBarRow label="Listed Squad Size" aVal={sA.squad.length} bVal={sB.squad.length} />
            </div>

            {/* Side-by-side top batters & bowlers */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {[sA, sB].map((s) => (
                <div key={s.year} className="border border-white/10 bg-[#0B1A33] p-5">
                  <p className="font-mono text-xs font-bold text-[#F9CD05]">CSK {s.year} Top 5 Batters & Top 3 Bowlers</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#D8D3C8] tabular-nums">
                    {s.topBatters.slice(0, 5).map((b) => (
                      <li key={b.name} className="flex justify-between">
                        <span>{b.rank}. {b.name}</span>
                        <span className="font-mono text-[#F9CD05]">{b.runs} runs</span>
                      </li>
                    ))}
                  </ul>
                  <div className="my-3 border-t border-white/10" />
                  <ul className="space-y-1.5 text-xs text-[#D8D3C8] tabular-nums">
                    {s.topBowlers.slice(0, 3).map((b) => (
                      <li key={b.name} className="flex justify-between">
                        <span>{b.rank}. {b.name}</span>
                        <span className="font-mono text-[#F9CD05]">{b.wickets} wkts</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
