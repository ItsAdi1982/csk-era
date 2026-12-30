import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Award, Search, Shield, Trophy } from 'lucide-react';
import {
  CAPTAIN_RECORDS,
  ORANGE_CAP_WINNERS,
  PURPLE_CAP_WINNERS,
  RECORD_BEST_BOWLING,
  RECORD_HIGH_SCORES,
  RECORD_PARTNERSHIPS,
  RECORD_RUN_SCORERS,
  RECORD_WICKET_TAKERS,
  SINGLE_SEASON_BATTING_RECORDS,
  SINGLE_SEASON_BOWLING_RECORDS,
  TEAM_RECORDS,
} from '../data/archive';
import { ALL_PLAYERS } from '../data/players';
import { SEASONS } from '../data/seasons';
import { PlayerProfile } from '../data/types';

type BookCategory = 'batting' | 'bowling' | 'captaincy' | 'team';

export const RecordsView: React.FC<{
  embedded?: boolean;
  onOpenPlayer?: (player: PlayerProfile) => void;
  onOpenFull?: () => void;
}> = ({ embedded = false, onOpenPlayer, onOpenFull }) => {
  const [category, setCategory] = useState<BookCategory>('batting');
  const [query, setQuery] = useState('');
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [runSort, setRunSort] = useState<'runs' | 'matches'>('runs');
  const [wktSort, setWktSort] = useState<'wickets' | 'matches'>('wickets');

  const q = query.trim().toLowerCase();

  const openPlayerById = (id: string) => {
    if (!onOpenPlayer) return;
    const found = ALL_PLAYERS.find((p) => p.id === id);
    if (found) onOpenPlayer(found);
  };

  const sortedRuns = useMemo(() => {
    return [...RECORD_RUN_SCORERS]
      .filter((r) => !q || r.name.toLowerCase().includes(q) || r.note.toLowerCase().includes(q))
      .sort((a, b) => b[runSort] - a[runSort]);
  }, [runSort, q]);

  const sortedWickets = useMemo(() => {
    return [...RECORD_WICKET_TAKERS]
      .filter((w) => !q || w.name.toLowerCase().includes(q) || w.note.toLowerCase().includes(q))
      .sort((a, b) => b[wktSort] - a[wktSort]);
  }, [wktSort, q]);

  const filteredHighScores = useMemo(() => {
    return RECORD_HIGH_SCORES.filter((row) => {
      const mQ = !q || row.name.toLowerCase().includes(q) || row.opponent.toLowerCase().includes(q) || String(row.year).includes(q);
      const mY = seasonFilter === 'All' || String(row.year) === seasonFilter;
      return mQ && mY;
    });
  }, [q, seasonFilter]);

  const filteredBestBowling = useMemo(() => {
    return RECORD_BEST_BOWLING.filter((row) => {
      const mQ = !q || row.name.toLowerCase().includes(q) || row.opponent.toLowerCase().includes(q) || String(row.year).includes(q);
      const mY = seasonFilter === 'All' || String(row.year) === seasonFilter;
      return mQ && mY;
    });
  }, [q, seasonFilter]);

  const maxRuns = RECORD_RUN_SCORERS[0].runs;
  const maxWkts = RECORD_WICKET_TAKERS[0].wickets;

  const teamLeadingScorers = useMemo(() => {
    return SEASONS.filter((s) => s.topBatters[0]).map((s) => ({
      year: s.year,
      name: s.topBatters[0].name,
      runs: s.topBatters[0].runs,
      wonOrangeCap: ORANGE_CAP_WINNERS.some((oc) => oc.year === s.year && oc.player === s.topBatters[0].name),
    }));
  }, []);

  const teamLeadingWickets = useMemo(() => {
    return SEASONS.filter((s) => s.topBowlers[0]).map((s) => ({
      year: s.year,
      name: s.topBowlers[0].name,
      wickets: s.topBowlers[0].wickets,
      wonPurpleCap: PURPLE_CAP_WINNERS.some((pc) => pc.year === s.year && pc.player === s.topBowlers[0].name),
    }));
  }, []);

  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#F7F1E1] text-[#0B1A33]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B1A33] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#8A6500] uppercase">
              Interactive Franchise Database · CSK IPL Records Only (2008–2026)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1A33] md:text-5xl">
              THE CSK RECORD BOOK
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#334155]">
              Four complete record divisions — Batting, Bowling, Captaincy, and Team — strictly separating CSK-only IPL stats from other franchises and CLT20, and explicitly distinguishing IPL Orange/Purple Cap winners from CSK team leaders.
            </p>
          </div>
          {embedded && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              className="shrink-0 bg-[#0B1A33] px-5 py-2.5 text-xs font-bold text-[#F9CD05] hover:bg-[#162C54]"
            >
              Open Full Record Book Page
            </button>
          )}
        </div>

        {/* Category Navigation */}
        <div className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4" role="tablist" aria-label="CSK Record Book Categories">
          {[
            { id: 'batting' as BookCategory, label: 'Batting Records', icon: <Trophy className="h-3.5 w-3.5" /> },
            { id: 'bowling' as BookCategory, label: 'Bowling Records', icon: <Award className="h-3.5 w-3.5" /> },
            { id: 'captaincy' as BookCategory, label: 'Captaincy Records', icon: <Shield className="h-3.5 w-3.5" /> },
            { id: 'team' as BookCategory, label: 'Team Records', icon: <Trophy className="h-3.5 w-3.5" /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={category === t.id}
              onClick={() => setCategory(t.id)}
              className={`inline-flex items-center justify-center gap-2 border-2 px-4 py-3 text-xs font-bold transition-colors ${
                category === t.id
                  ? 'border-[#0B1A33] bg-[#0B1A33] text-[#F9CD05]'
                  : 'border-[#0B1A33]/30 bg-white/70 text-[#0B1A33] hover:border-[#0B1A33]'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Search & Season Filter Bar (for batting & bowling) */}
        {(category === 'batting' || category === 'bowling') && (
          <div className="mt-6 grid gap-3 sm:grid-cols-12">
            <div className="relative sm:col-span-8">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#334155]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search player, opponent, or year..."
                aria-label="Search CSK Record Book"
                className="w-full border-2 border-[#0B1A33]/25 bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B1A33] placeholder-[#64748B] focus:border-[#0B1A33] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-4">
              <select
                value={seasonFilter}
                onChange={(e) => setSeasonFilter(e.target.value)}
                aria-label="Filter records by season"
                className="w-full border-2 border-[#0B1A33]/25 bg-white px-3 py-2.5 text-sm font-medium text-[#0B1A33] focus:border-[#0B1A33] focus:outline-none"
              >
                <option value="All">All 17 Seasons</option>
                {SEASONS.map((s) => (
                  <option key={s.year} value={String(s.year)}>
                    IPL {s.year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* ================= BATTING RECORDS ================= */}
        {category === 'batting' && (
          <div className="mt-8 space-y-12">
            {/* Single-season batting highlights */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SINGLE_SEASON_BATTING_RECORDS.map((rec) => (
                <div key={rec.metric} className="border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-[#F7F1E1]">
                  <p className="font-mono text-[11px] font-semibold text-[#F9CD05]">{rec.metric}</p>
                  <p className="mt-2 font-serif text-3xl font-bold text-[#F9CD05] tabular-nums">{rec.value}</p>
                  <p className="mt-1 text-sm font-semibold text-[#F7F1E1]">{rec.holder} · {rec.year}</p>
                  <p className="mt-1 text-xs text-[#B6C0D1]">{rec.detail}</p>
                </div>
              ))}
            </div>

            {/* Orange Cap Winners Timeline */}
            <div className="border-2 border-[#0B1A33] bg-[#F9CD05] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-bold uppercase text-[#0B1A33]/80">Official IPL Honour</p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#0B1A33]">
                    CSK IPL Orange Cap Winners (3 Times)
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0B1A33]">
                  Distinct from CSK team-leading scorers
                </span>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {ORANGE_CAP_WINNERS.map((oc) => (
                  <button
                    key={oc.year}
                    type="button"
                    onClick={() => openPlayerById(oc.playerId)}
                    className="border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-left text-[#F7F1E1] transition-transform hover:-translate-y-1"
                  >
                    <p className="font-mono text-xs font-bold text-[#F9CD05] tabular-nums">IPL {oc.year} · Orange Cap</p>
                    <p className="mt-1 font-serif text-2xl font-bold text-[#F7F1E1]">{oc.player}</p>
                    <p className="mt-2 font-mono text-sm font-bold text-[#F9CD05] tabular-nums">
                      {oc.primaryStat} · {oc.matches} Mat
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#B6C0D1] tabular-nums">
                      Avg {oc.avg} · {oc.secondaryStat} · HS {oc.best}
                    </p>
                    <p className="mt-2 text-xs text-[#D8D3C8]">{oc.note}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* All-time run scorers table */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-bold text-[#0B1A33]">All-Time CSK Run Scorers (IPL Only)</h3>
                <button
                  type="button"
                  onClick={() => setRunSort((s) => (s === 'runs' ? 'matches' : 'runs'))}
                  className="inline-flex items-center gap-1.5 border-2 border-[#0B1A33] px-3 py-1.5 text-xs font-bold text-[#0B1A33] hover:bg-[#0B1A33] hover:text-[#F9CD05]"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  Sort by {runSort === 'runs' ? 'Matches' : 'Runs'}
                </button>
              </div>
              <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
                <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                  <thead className="bg-[#0B1A33] font-mono text-xs text-[#F9CD05]">
                    <tr>
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-3">Batter</th>
                      <th className="py-3 px-3 text-right">Mat</th>
                      <th className="py-3 px-3 text-right">Runs</th>
                      <th className="py-3 px-3">Scale</th>
                      <th className="py-3 px-3 text-right">Avg</th>
                      <th className="py-3 px-3 text-right">SR</th>
                      <th className="py-3 px-3 text-right">50s/100s</th>
                      <th className="py-3 px-3 text-right">4s/6s</th>
                      <th className="py-3 px-4 text-right">HS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                    {sortedRuns.map((row, idx) => (
                      <tr key={row.name} className="hover:bg-[#F9CD05]/20">
                        <td className="py-3 px-4 font-mono text-xs font-bold text-[#8A6500]">{idx + 1}</td>
                        <td className="py-3 px-3">
                          <button
                            type="button"
                            onClick={() => openPlayerById(row.playerId)}
                            className="font-bold text-[#0B1A33] hover:underline"
                          >
                            {row.name}
                          </button>
                          <p className="text-[11px] text-[#475569]">{row.note}</p>
                        </td>
                        <td className="py-3 px-3 text-right">{row.matches}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-[#0B1A33]">{row.runs.toLocaleString()}</td>
                        <td className="w-28 py-3 px-3">
                          <div className="h-2 w-full bg-[#0B1A33]/10">
                            <div className="h-full bg-[#F9CD05]" style={{ width: `${Math.round((row.runs / maxRuns) * 100)}%` }} />
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right">{row.avg}</td>
                        <td className="py-3 px-3 text-right">{row.sr}</td>
                        <td className="py-3 px-3 text-right font-mono text-xs">{row.fifties}/{row.hundreds}</td>
                        <td className="py-3 px-3 text-right font-mono text-xs">{row.fours}/{row.sixes}</td>
                        <td className="py-3 px-4 text-right font-mono font-semibold">{row.hs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Highest individual scores & partnerships */}
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="mb-3 font-serif text-xl font-bold text-[#0B1A33]">Highest Individual Scores for CSK</h3>
                <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead className="bg-[#0B1A33] font-mono text-[#F9CD05]">
                      <tr>
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Batter</th>
                        <th className="py-2.5 px-3 text-right">Score</th>
                        <th className="py-2.5 px-3">Opponent</th>
                        <th className="py-2.5 px-3 text-right">Year</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                      {filteredHighScores.map((row) => (
                        <tr key={`${row.name}-${row.year}-${row.score}`} className="hover:bg-[#F9CD05]/20">
                          <td className="py-2.5 px-3 font-mono font-bold text-[#8A6500]">{row.rank}</td>
                          <td className="py-2.5 px-3 font-semibold">{row.name}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold">{row.score} ({row.balls})</td>
                          <td className="py-2.5 px-3">{row.opponent}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{row.year}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="lg:col-span-5">
                <h3 className="mb-3 font-serif text-xl font-bold text-[#0B1A33]">Top CSK Partnerships</h3>
                <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="bg-[#0B1A33] font-mono text-[#F9CD05]">
                      <tr>
                        <th className="py-2.5 px-3">Pair</th>
                        <th className="py-2.5 px-3 text-right">Runs</th>
                        <th className="py-2.5 px-3 text-right">Year</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                      {RECORD_PARTNERSHIPS.map((row) => (
                        <tr key={`${row.pair}-${row.year}`} className="hover:bg-[#F9CD05]/20">
                          <td className="py-2.5 px-3 font-semibold">
                            {row.pair}
                            <span className="block text-[10px] font-normal text-[#475569]">{row.wicket} vs {row.opponent}</span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold">{row.runs}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{row.year}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Season-by-season CSK Team Leaders vs IPL Orange Cap */}
            {!embedded && (
              <div>
                <h3 className="mb-2 font-serif text-2xl font-bold text-[#0B1A33]">
                  CSK Season-Leading Run Scorers vs IPL Orange Cap
                </h3>
                <p className="mb-3 text-xs text-[#475569]">
                  Only rows marked “Orange Cap Winner” led the entire IPL that year. All other rows indicate CSK’s internal leading scorer only.
                </p>
                <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {teamLeadingScorers.map((item) => (
                    <div
                      key={item.year}
                      className={`border p-3 text-xs tabular-nums ${
                        item.wonOrangeCap
                          ? 'border-[#0B1A33] bg-[#F9CD05] font-semibold text-[#0B1A33]'
                          : 'border-[#0B1A33]/20 bg-white text-[#0B1A33]'
                      }`}
                    >
                      <div className="flex justify-between font-mono text-[11px]">
                        <span>{item.year}</span>
                        <span>{item.wonOrangeCap ? 'Orange Cap Winner' : 'CSK Leader Only'}</span>
                      </div>
                      <p className="mt-1 font-bold">{item.name} — {item.runs} runs</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= BOWLING RECORDS ================= */}
        {category === 'bowling' && (
          <div className="mt-8 space-y-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SINGLE_SEASON_BOWLING_RECORDS.map((rec) => (
                <div key={rec.metric} className="border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-[#F7F1E1]">
                  <p className="font-mono text-[11px] font-semibold text-[#F9CD05]">{rec.metric}</p>
                  <p className="mt-2 font-serif text-3xl font-bold text-[#F9CD05] tabular-nums">{rec.value}</p>
                  <p className="mt-1 text-sm font-semibold text-[#F7F1E1]">{rec.holder} · {rec.year}</p>
                  <p className="mt-1 text-xs text-[#B6C0D1]">{rec.detail}</p>
                </div>
              ))}
            </div>

            {/* Purple Cap Winners Timeline */}
            <div className="border-2 border-[#0B1A33] bg-[#0B1A33] p-6 text-[#F7F1E1]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-bold uppercase text-[#F9CD05]">Official IPL Honour</p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#F7F1E1]">
                    CSK IPL Purple Cap Winners (4 Times)
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#B6C0D1]">
                  Distinct from CSK team-leading wicket-takers
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PURPLE_CAP_WINNERS.map((pc) => (
                  <button
                    key={pc.year}
                    type="button"
                    onClick={() => openPlayerById(pc.playerId)}
                    className="border-2 border-[#F9CD05]/60 bg-[#102344] p-4 text-left transition-colors hover:border-[#F9CD05]"
                  >
                    <p className="font-mono text-xs font-bold text-[#F9CD05] tabular-nums">IPL {pc.year} · Purple Cap</p>
                    <p className="mt-1 font-serif text-xl font-bold text-[#F7F1E1]">{pc.player}</p>
                    <p className="mt-2 font-mono text-sm font-bold text-[#F9CD05] tabular-nums">{pc.primaryStat}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#B6C0D1] tabular-nums">
                      {pc.secondaryStat} · Avg {pc.avg} · Best {pc.best}
                    </p>
                    <p className="mt-2 text-xs text-[#D8D3C8]">{pc.note}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* All-time wicket takers */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-bold text-[#0B1A33]">All-Time CSK Wicket Takers (IPL Only)</h3>
                <button
                  type="button"
                  onClick={() => setWktSort((s) => (s === 'wickets' ? 'matches' : 'wickets'))}
                  className="inline-flex items-center gap-1.5 border-2 border-[#0B1A33] px-3 py-1.5 text-xs font-bold text-[#0B1A33] hover:bg-[#0B1A33] hover:text-[#F9CD05]"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  Sort by {wktSort === 'wickets' ? 'Matches' : 'Wickets'}
                </button>
              </div>
              <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead className="bg-[#0B1A33] font-mono text-xs text-[#F9CD05]">
                    <tr>
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-3">Bowler</th>
                      <th className="py-3 px-3 text-right">Mat</th>
                      <th className="py-3 px-3 text-right">Wkts</th>
                      <th className="py-3 px-3">Scale</th>
                      <th className="py-3 px-3 text-right">Econ</th>
                      <th className="py-3 px-3 text-right">Avg</th>
                      <th className="py-3 px-4 text-right">Best</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                    {sortedWickets.map((row, idx) => (
                      <tr key={row.name} className="hover:bg-[#F9CD05]/20">
                        <td className="py-3 px-4 font-mono text-xs font-bold text-[#8A6500]">{idx + 1}</td>
                        <td className="py-3 px-3">
                          <button
                            type="button"
                            onClick={() => openPlayerById(row.playerId)}
                            className="font-bold text-[#0B1A33] hover:underline"
                          >
                            {row.name}
                          </button>
                          <p className="text-[11px] text-[#475569]">{row.note}</p>
                        </td>
                        <td className="py-3 px-3 text-right">{row.matches}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-[#0B1A33]">{row.wickets}</td>
                        <td className="w-32 py-3 px-3">
                          <div className="h-2 w-full bg-[#0B1A33]/10">
                            <div className="h-full bg-[#0B1A33]" style={{ width: `${Math.round((row.wickets / maxWkts) * 100)}%` }} />
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right">{row.econ}</td>
                        <td className="py-3 px-3 text-right">{row.avg}</td>
                        <td className="py-3 px-4 text-right font-mono font-semibold">{row.best}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Best Bowling Figures */}
            <div>
              <h3 className="mb-3 font-serif text-xl font-bold text-[#0B1A33]">Best Individual Bowling Figures for CSK</h3>
              <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead className="bg-[#0B1A33] font-mono text-[#F9CD05]">
                    <tr>
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-3">Bowler</th>
                      <th className="py-2.5 px-3 text-right">Figures</th>
                      <th className="py-2.5 px-3 text-right">Overs</th>
                      <th className="py-2.5 px-3">Opponent</th>
                      <th className="py-2.5 px-3 text-right">Year</th>
                      <th className="py-2.5 px-3">Venue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                    {filteredBestBowling.map((row) => (
                      <tr key={`${row.name}-${row.year}-${row.figures}`} className="hover:bg-[#F9CD05]/20">
                        <td className="py-2.5 px-3 font-mono font-bold text-[#8A6500]">{row.rank}</td>
                        <td className="py-2.5 px-3 font-semibold">{row.name}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold">{row.figures}</td>
                        <td className="py-2.5 px-3 text-right">{row.overs}</td>
                        <td className="py-2.5 px-3">{row.opponent}</td>
                        <td className="py-2.5 px-3 text-right font-mono">{row.year}</td>
                        <td className="py-2.5 px-3">{row.venue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {!embedded && (
              <div>
                <h3 className="mb-2 font-serif text-2xl font-bold text-[#0B1A33]">
                  CSK Season-Leading Wicket-Takers vs IPL Purple Cap
                </h3>
                <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {teamLeadingWickets.map((item) => (
                    <div
                      key={item.year}
                      className={`border p-3 text-xs tabular-nums ${
                        item.wonPurpleCap
                          ? 'border-[#0B1A33] bg-[#0B1A33] font-semibold text-[#F9CD05]'
                          : 'border-[#0B1A33]/20 bg-white text-[#0B1A33]'
                      }`}
                    >
                      <div className="flex justify-between font-mono text-[11px]">
                        <span>{item.year}</span>
                        <span>{item.wonPurpleCap ? 'Purple Cap Winner' : 'CSK Leader Only'}</span>
                      </div>
                      <p className="mt-1 font-bold">{item.name} — {item.wickets} wkts</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= CAPTAINCY RECORDS ================= */}
        {category === 'captaincy' && (
          <div className="mt-8 space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {CAPTAIN_RECORDS.map((cap) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => openPlayerById(cap.playerId)}
                  className="flex flex-col border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-left text-[#F7F1E1] transition-transform hover:-translate-y-1"
                >
                  <p className="font-mono text-[11px] font-semibold text-[#F9CD05] tabular-nums">{cap.span}</p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#F7F1E1]">{cap.name}</h3>
                  <p className="mt-3 font-serif text-4xl font-bold text-[#F9CD05] tabular-nums">{cap.winPct}</p>
                  <p className="font-mono text-[11px] text-[#B6C0D1]">
                    {cap.won}W · {cap.lost}L · {cap.noResult} NR ({cap.matches} Mat)
                  </p>
                  <p className="mt-3 border-t border-white/15 pt-2.5 font-mono text-xs text-[#F9CD05] tabular-nums">
                    {cap.titles} Titles · {cap.finals} Finals · {cap.playoffs} Playoffs
                  </p>
                  <p className="mt-2 text-xs text-[#D8D3C8]">{cap.note}</p>
                </button>
              ))}
            </div>

            <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
              <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                <thead className="bg-[#0B1A33] font-mono text-xs text-[#F9CD05]">
                  <tr>
                    <th className="py-3 px-4">Captain</th>
                    <th className="py-3 px-3">Span</th>
                    <th className="py-3 px-3 text-right">Mat</th>
                    <th className="py-3 px-3 text-right">Won</th>
                    <th className="py-3 px-3 text-right">Lost</th>
                    <th className="py-3 px-3 text-right">T / NR</th>
                    <th className="py-3 px-3 text-right">Win %</th>
                    <th className="py-3 px-3 text-right">Titles</th>
                    <th className="py-3 px-4 text-right">Finals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                  {CAPTAIN_RECORDS.map((cap) => (
                    <tr key={cap.id} className="hover:bg-[#F9CD05]/20">
                      <td className="py-3 px-4 font-bold text-[#0B1A33]">{cap.name}</td>
                      <td className="py-3 px-3 font-mono text-xs">{cap.span}</td>
                      <td className="py-3 px-3 text-right">{cap.matches}</td>
                      <td className="py-3 px-3 text-right font-bold">{cap.won}</td>
                      <td className="py-3 px-3 text-right">{cap.lost}</td>
                      <td className="py-3 px-3 text-right">{cap.tied} / {cap.noResult}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-[#8A6500]">{cap.winPct}</td>
                      <td className="py-3 px-3 text-right font-bold">{cap.titles}</td>
                      <td className="py-3 px-4 text-right">{cap.finals}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#475569]">
              Qualification rule: Highest winning percentage leader requires minimum 20 matches captained for CSK (MS Dhoni: 59.82%). Win % excludes no-results.
            </p>
          </div>
        )}

        {/* ================= TEAM RECORDS ================= */}
        {category === 'team' && (
          <div className="mt-8 space-y-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {TEAM_RECORDS.map((rec) => (
                <div key={rec.metric} className="border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-[#F7F1E1]">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#F9CD05]">{rec.metric}</p>
                  <p className="mt-2 font-serif text-3xl font-bold text-[#F9CD05] tabular-nums">{rec.value}</p>
                  <p className="mt-1 text-xs font-bold text-[#F7F1E1]">{rec.opponent}</p>
                  <p className="mt-1 text-[11px] text-[#B6C0D1]">{rec.detail}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="mb-3 font-serif text-2xl font-bold text-[#0B1A33]">
                Season-by-Season Team Ledger (17 Participating Seasons)
              </h3>
              <div className="overflow-x-auto border-2 border-[#0B1A33] bg-white">
                <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                  <thead className="bg-[#0B1A33] font-mono text-xs text-[#F9CD05]">
                    <tr>
                      <th className="py-3 px-4">Year</th>
                      <th className="py-3 px-3 text-right">P</th>
                      <th className="py-3 px-3 text-right">W</th>
                      <th className="py-3 px-3 text-right">L</th>
                      <th className="py-3 px-3 text-right">NR</th>
                      <th className="py-3 px-3 text-right">Pts</th>
                      <th className="py-3 px-3">League</th>
                      <th className="py-3 px-3">Final Result</th>
                      <th className="py-3 px-4">Captain</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1A33]/12 tabular-nums">
                    {SEASONS.map((s) => (
                      <tr key={s.year} className={s.isChampion ? 'bg-[#F9CD05]/25 font-semibold' : 'hover:bg-[#F9CD05]/10'}>
                        <td className="py-2.5 px-4 font-mono font-bold text-[#0B1A33]">{s.year}</td>
                        <td className="py-2.5 px-3 text-right">{s.played}</td>
                        <td className="py-2.5 px-3 text-right font-bold">{s.won}</td>
                        <td className="py-2.5 px-3 text-right">{s.lost}</td>
                        <td className="py-2.5 px-3 text-right">{s.tiedOrNr}</td>
                        <td className="py-2.5 px-3 text-right font-mono">{s.points}</td>
                        <td className="py-2.5 px-3 text-xs">{s.leaguePosition}</td>
                        <td className="py-2.5 px-3 text-xs font-semibold">{s.finalResult}</td>
                        <td className="py-2.5 px-4 text-xs">{s.captain}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
