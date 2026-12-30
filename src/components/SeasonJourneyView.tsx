import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldAlert, Trophy } from 'lucide-react';
import { SEASONS } from '../data/seasons';
import { SeasonData } from '../data/types';
import { SeasonCoverPlate } from './MuseumPlates';

type SeasonFilter = 'All' | 'Champions' | 'Finals' | 'Early Era' | 'Golden Dynasty' | 'Comeback Era' | 'Modern Era';

const FILTERS: SeasonFilter[] = [
  'All',
  'Champions',
  'Finals',
  'Early Era',
  'Golden Dynasty',
  'Comeback Era',
  'Modern Era',
];

export const SeasonJourneyView: React.FC<{
  selectedYear: number | null;
  onSelectYear: (year: number | null) => void;
}> = ({ selectedYear, onSelectYear }) => {
  const [filter, setFilter] = useState<SeasonFilter>('All');

  const activeSeason: SeasonData | null = useMemo(
    () => (selectedYear ? SEASONS.find((s) => s.year === selectedYear) || null : null),
    [selectedYear]
  );

  const filteredSeasons = useMemo(() => {
    return SEASONS.filter((s) => {
      if (filter === 'All') return true;
      if (filter === 'Champions') return Boolean(s.isChampion);
      if (filter === 'Finals') return Boolean(s.isChampion || s.isRunnerUp);
      return s.era === filter;
    });
  }, [filter]);

  if (activeSeason) {
    const idx = SEASONS.findIndex((s) => s.year === activeSeason.year);
    const prev = idx > 0 ? SEASONS[idx - 1] : null;
    const next = idx < SEASONS.length - 1 ? SEASONS[idx + 1] : null;
    const indianSquad = activeSeason.squad.filter((p) => p.category === 'Indian');
    const overseasSquad = activeSeason.squad.filter((p) => p.category === 'Overseas');

    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top breadcrumb & season stepper */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <button
            type="button"
            onClick={() => onSelectYear(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F9CD05] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Season Timeline
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && onSelectYear(prev.year)}
              className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 font-mono text-xs text-[#F4EFE6] tabular-nums transition-colors hover:border-[#F9CD05] hover:text-[#F9CD05] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {prev ? prev.year : '—'}
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onSelectYear(next.year)}
              className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 font-mono text-xs text-[#F4EFE6] tabular-nums transition-colors hover:border-[#F9CD05] hover:text-[#F9CD05] disabled:cursor-not-allowed disabled:opacity-35"
            >
              {next ? next.year : '—'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Season Hero Split */}
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SeasonCoverPlate season={activeSeason} />
          </div>

          <div className="flex flex-col justify-between lg:col-span-8">
            <div>
              <p className="font-mono text-xs text-[#C9A227] tabular-nums">
                Season Archive · {activeSeason.era} · IPL {activeSeason.year}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#F4EFE6] md:text-5xl">
                {activeSeason.year} — {activeSeason.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D8D3C8]">
                {activeSeason.overview}
              </p>
            </div>

            {activeSeason.suspended ? (
              <div className="mt-8 border border-[#475569]/50 bg-[#141922] p-6">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#94A3B8]" />
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#F4EFE6]">
                      CSK Did Not Participate — Suspension
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#9AA3B2]">
                      {activeSeason.suspensionNote}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-white/10 py-6 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[#9AA3B2]">Captain</p>
                  <p className="mt-1 text-sm font-semibold text-[#F4EFE6]">{activeSeason.captain}</p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA3B2]">Head Coach</p>
                  <p className="mt-1 text-sm font-semibold text-[#F4EFE6]">{activeSeason.coach}</p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA3B2]">League Position</p>
                  <p className="mt-1 text-sm font-semibold text-[#F9CD05] tabular-nums">{activeSeason.leaguePosition}</p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA3B2]">Record (P / W / L / NR)</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#F4EFE6] tabular-nums">
                    {activeSeason.played} / {activeSeason.won} / {activeSeason.lost} / {activeSeason.tiedOrNr}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA3B2]">Points</p>
                  <p className="mt-1 font-mono text-sm text-[#F4EFE6] tabular-nums">{activeSeason.points}</p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA3B2]">Net Run Rate</p>
                  <p className="mt-1 font-mono text-sm text-[#F4EFE6] tabular-nums">{activeSeason.nrr}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-[#9AA3B2]">Final Result</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#F4EFE6]">
                    {activeSeason.isChampion && <Trophy className="h-4 w-4 text-[#F9CD05]" />}
                    {activeSeason.finalResult}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Non-suspended full season sections */}
        {!activeSeason.suspended && (
          <>
            {/* B. Top Five Batters */}
            <section className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <p className="font-mono text-xs text-[#C9A227]">Section B · Verified CSK Batting Totals</p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6] md:text-3xl">
                    Top Five Batters of {activeSeason.year}
                  </h2>
                </div>
                <span className="text-xs text-[#9AA3B2]">Ranked by CSK season runs</span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 font-mono text-xs text-[#9AA3B2]">
                      <th className="py-3 pr-4 font-medium">#</th>
                      <th className="py-3 pr-4 font-medium">Player</th>
                      <th className="py-3 px-3 text-right font-medium">Mat</th>
                      <th className="py-3 px-3 text-right font-medium">Inn</th>
                      <th className="py-3 px-3 text-right font-medium text-[#F9CD05]">Runs</th>
                      <th className="py-3 px-3 text-right font-medium">HS</th>
                      <th className="py-3 px-3 text-right font-medium">Avg</th>
                      <th className="py-3 px-3 text-right font-medium">SR</th>
                      <th className="py-3 px-3 text-right font-medium">50s</th>
                      <th className="py-3 pl-3 text-right font-medium">100s</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8 tabular-nums">
                    {activeSeason.topBatters.map((bat) => (
                      <tr key={bat.rank} className="transition-colors hover:bg-white/[0.03]">
                        <td className="py-3.5 pr-4 font-mono text-xs text-[#C9A227]">{bat.rank}</td>
                        <td className="py-3.5 pr-4 font-medium text-[#F4EFE6]">{bat.name}</td>
                        <td className="py-3.5 px-3 text-right text-[#9AA3B2]">{bat.matches || '—'}</td>
                        <td className="py-3.5 px-3 text-right text-[#9AA3B2]">{bat.innings}</td>
                        <td className="py-3.5 px-3 text-right font-mono font-semibold text-[#F9CD05]">
                          {bat.runs > 0 ? bat.runs : '—'}
                        </td>
                        <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{bat.highScore}</td>
                        <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{bat.average}</td>
                        <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{bat.strikeRate}</td>
                        <td className="py-3.5 px-3 text-right text-[#9AA3B2]">{bat.fifties}</td>
                        <td className="py-3.5 pl-3 text-right text-[#9AA3B2]">{bat.hundreds}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* C. Top Three Bowlers */}
            <section className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <p className="font-mono text-xs text-[#C9A227]">Section C · Verified CSK Bowling Totals</p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6] md:text-3xl">
                    Top Three Bowlers of {activeSeason.year}
                  </h2>
                </div>
                <span className="text-xs text-[#9AA3B2]">Ranked by CSK season wickets</span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 font-mono text-xs text-[#9AA3B2]">
                      <th className="py-3 pr-4 font-medium">#</th>
                      <th className="py-3 pr-4 font-medium">Bowler</th>
                      <th className="py-3 px-3 text-right font-medium">Mat</th>
                      <th className="py-3 px-3 text-right font-medium">Overs</th>
                      <th className="py-3 px-3 text-right font-medium text-[#F9CD05]">Wkts</th>
                      <th className="py-3 px-3 text-right font-medium">Avg</th>
                      <th className="py-3 px-3 text-right font-medium">Econ</th>
                      <th className="py-3 px-3 text-right font-medium">SR</th>
                      <th className="py-3 pl-3 text-right font-medium">Best</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8 tabular-nums">
                    {activeSeason.topBowlers.map((bw) => (
                      <tr key={bw.rank} className="transition-colors hover:bg-white/[0.03]">
                        <td className="py-3.5 pr-4 font-mono text-xs text-[#C9A227]">{bw.rank}</td>
                        <td className="py-3.5 pr-4 font-medium text-[#F4EFE6]">{bw.name}</td>
                        <td className="py-3.5 px-3 text-right text-[#9AA3B2]">{bw.matches || '—'}</td>
                        <td className="py-3.5 px-3 text-right text-[#9AA3B2]">{bw.overs}</td>
                        <td className="py-3.5 px-3 text-right font-mono font-semibold text-[#F9CD05]">{bw.wickets}</td>
                        <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{bw.average}</td>
                        <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{bw.economy}</td>
                        <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{bw.strikeRate}</td>
                        <td className="py-3.5 pl-3 text-right text-[#D8D3C8]">{bw.bestFigures}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* A2. Official Core Squad Split */}
            <section className="mt-16">
              <div className="border-b border-white/10 pb-3">
                <p className="font-mono text-xs text-[#C9A227]">Squad Register · Indian & Overseas</p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6] md:text-3xl">
                  Key Squad Members ({activeSeason.year})
                </h2>
              </div>
              <div className="mt-6 grid gap-10 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-mono text-xs text-[#F9CD05]">
                    Indian Contingent ({indianSquad.length})
                  </h3>
                  <ul className="divide-y divide-white/8 border-t border-white/10">
                    {indianSquad.map((p) => (
                      <li key={p.name} className="flex items-center justify-between py-2.5 text-sm">
                        <span className="font-medium text-[#F4EFE6]">
                          {p.name}
                          {p.isCaptain && <span className="ml-2 text-xs text-[#F9CD05]">(C)</span>}
                        </span>
                        <span className="text-xs text-[#9AA3B2]">{p.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-mono text-xs text-[#C9A227]">
                    Overseas Contingent ({overseasSquad.length})
                  </h3>
                  <ul className="divide-y divide-white/8 border-t border-white/10">
                    {overseasSquad.map((p) => (
                      <li key={p.name} className="flex items-center justify-between py-2.5 text-sm">
                        <span className="font-medium text-[#F4EFE6]">{p.name}</span>
                        <span className="text-xs text-[#9AA3B2]">{p.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </>
        )}

        {/* D. Memorable Moments */}
        <section className="mt-16">
          <div className="border-b border-white/10 pb-3">
            <p className="font-mono text-xs text-[#C9A227]">Section D · Historical Notes</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6] md:text-3xl">
              Memorable Moments
            </h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {activeSeason.moments.map((m) => (
              <article key={m.title} className="border border-white/10 bg-[#121824] p-5">
                <p className="font-mono text-[11px] text-[#C9A227]">{m.type}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#F4EFE6]">{m.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA3B2]">{m.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* E. Match Archive */}
        {!activeSeason.suspended && activeSeason.matches.length > 0 && (
          <section className="mt-16">
            <div className="border-b border-white/10 pb-3">
              <p className="font-mono text-xs text-[#C9A227]">Section E · Defining Fixtures</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6] md:text-3xl">
                Season Match Archive
              </h2>
            </div>
            <div className="mt-6 divide-y divide-white/10 border-b border-white/10">
              {activeSeason.matches.map((match) => (
                <article key={`${match.date}-${match.opponent}`} className="grid gap-4 py-6 lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <p className="font-mono text-xs text-[#C9A227] tabular-nums">{match.date}</p>
                    <p className="mt-1 text-sm font-semibold text-[#F4EFE6]">{match.stage}</p>
                    <p className="text-xs text-[#9AA3B2]">{match.venue}</p>
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="font-serif text-lg font-semibold text-[#F4EFE6]">
                      CSK vs {match.opponent}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#D8D3C8] tabular-nums">{match.scores}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#9AA3B2]">{match.summary}</p>
                  </div>
                  <div className="flex flex-col justify-start lg:col-span-4 lg:items-end lg:text-right">
                    <p className={`text-sm font-semibold ${match.outcome === 'Won' ? 'text-[#F9CD05]' : 'text-[#D8D3C8]'}`}>
                      {match.result}
                    </p>
                    <p className="mt-1 text-xs text-[#9AA3B2]">
                      Player of the Match: <span className="text-[#F4EFE6]">{match.playerOfMatch}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <p className="mt-10 border-t border-white/10 pt-5 text-xs text-[#9AA3B2]">
          Source verification: {activeSeason.sourceNote}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-[#C9A227]">Complete Chronology · 2008–2026</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#F4EFE6] md:text-5xl">
          The Season Journey
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#9AA3B2]">
          Select any of Chennai Super Kings’ 17 participating IPL seasons (2008–2015 and 2018–2026) to enter its historical archive — complete with squads, leading batters and bowlers, turning points, and defining matches.
        </p>
      </div>

      {/* Interactive Filter Segmented Controls */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-6" role="tablist" aria-label="Filter seasons by era">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#F9CD05] text-[#0B0F17]'
                  : 'bg-[#141C2B] text-[#D8D3C8] hover:bg-[#1D273B] hover:text-[#F4EFE6]'
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Timeline Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredSeasons.map((season) => (
          <button
            key={season.year}
            type="button"
            onClick={() => onSelectYear(season.year)}
            className="group flex flex-col text-left transition-transform duration-200 hover:-translate-y-1"
          >
            <SeasonCoverPlate season={season} />
            <div className="mt-3">
              <p className="text-xs leading-relaxed text-[#9AA3B2] group-hover:text-[#D8D3C8]">
                {season.tagline}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
