import React from 'react';
import { ArrowLeft, ArrowRight, Trophy } from 'lucide-react';
import { CHAMPIONSHIP_STORIES } from '../data/archive';
import { EDITORIAL_ASSETS } from '../data/assets';
import { SEASONS } from '../data/seasons';
import { ArchivalImage } from './MuseumPlates';

export const ChampionshipDetailView: React.FC<{
  year: number;
  onBack: () => void;
  onSelectChampionship: (year: number) => void;
  onOpenFullSeason: (year: number) => void;
}> = ({ year, onBack, onSelectChampionship, onOpenFullSeason }) => {
  const story = CHAMPIONSHIP_STORIES.find((c) => c.year === year) || CHAMPIONSHIP_STORIES[0];
  const season = SEASONS.find((s) => s.year === story.year);
  const idx = CHAMPIONSHIP_STORIES.findIndex((c) => c.year === story.year);
  const prev = idx > 0 ? CHAMPIONSHIP_STORIES[idx - 1] : null;
  const next = idx < CHAMPIONSHIP_STORIES.length - 1 ? CHAMPIONSHIP_STORIES[idx + 1] : null;
  const asset = EDITORIAL_ASSETS[story.assetKey];

  const indianSquad = season ? season.squad.filter((p) => p.category === 'Indian') : [];
  const overseasSquad = season ? season.squad.filter((p) => p.category === 'Overseas') : [];

  return (
    <div className="min-h-screen">
      {/* Bold Yellow Championship Hero */}
      <section className="bg-[#F9CD05] text-[#0B1A33]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B1A33]/20 pb-5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1A33] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Homepage
            </button>

            <div className="flex items-center gap-2">
              {prev && (
                <button
                  type="button"
                  onClick={() => onSelectChampionship(prev.year)}
                  className="inline-flex items-center gap-1.5 border border-[#0B1A33]/35 px-3 py-1.5 font-mono text-xs font-semibold text-[#0B1A33] tabular-nums transition-colors hover:bg-[#0B1A33] hover:text-[#F9CD05]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {prev.year}
                </button>
              )}
              {next && (
                <button
                  type="button"
                  onClick={() => onSelectChampionship(next.year)}
                  className="inline-flex items-center gap-1.5 border border-[#0B1A33]/35 px-3 py-1.5 font-mono text-xs font-semibold text-[#0B1A33] tabular-nums transition-colors hover:bg-[#0B1A33] hover:text-[#F9CD05]"
                >
                  {next.year}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#0B1A33]/80 uppercase">
                  <Trophy className="h-4 w-4" />
                  IPL Title {story.romanNumeral} · {story.year}
                </p>
                <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#0B1A33] md:text-6xl">
                  {story.year} — {story.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0B1A33]/85 md:text-lg">
                  {story.shortDesc}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#0B1A33]/20 pt-6 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs font-medium text-[#0B1A33]/70">Captain</p>
                  <p className="mt-0.5 font-semibold text-[#0B1A33]">{season?.captain ?? 'MS Dhoni'}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#0B1A33]/70">Head Coach</p>
                  <p className="mt-0.5 font-semibold text-[#0B1A33]">{season?.coach ?? 'Stephen Fleming'}</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs font-medium text-[#0B1A33]/70">Final Result</p>
                  <p className="mt-0.5 font-semibold text-[#0B1A33]">{story.finalMargin}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArchivalImage
                src={asset.src}
                alt={asset.alt}
                caption={asset.caption}
                aspectClassName="aspect-[16/10]"
                showEditorialNote={false}
              />
              <p className="mt-2 text-xs text-[#0B1A33]/75">{asset.caption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Final Match Strip */}
      <section className="bg-[#0B1A33] text-[#F7F1E1]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 border-b border-white/15 pb-8 md:grid-cols-4">
            <div>
              <p className="font-mono text-[11px] text-[#F9CD05]">Final Date</p>
              <p className="mt-1 text-base font-semibold">{story.finalDate}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-[#F9CD05]">Venue</p>
              <p className="mt-1 text-base font-semibold">{story.finalVenue}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-[#F9CD05]">Final Scoreline</p>
              <p className="mt-1 font-mono text-sm font-semibold tabular-nums">{story.finalScores}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-[#F9CD05]">Player of the Final</p>
              <p className="mt-1 text-base font-semibold">{story.playerOfFinal}</p>
            </div>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#F9CD05]">League-Stage Journey</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8D3C8]">{story.leagueJourney}</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#F9CD05]">Playoff Journey</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8D3C8]">{story.playoffJourney}</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#F9CD05]">The Final Match</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8D3C8]">{story.finalMatchStory}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cream Editorial Key Performances & Significance */}
      <section className="bg-[#F7F1E1] text-[#0B1A33]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold text-[#8A6500]">Championship Architects</p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#0B1A33] md:text-4xl">
            Defining Performances of {story.year}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {story.keyPerformances.map((perf) => (
              <article key={perf.player + perf.figure} className="border border-[#0B1A33]/15 bg-white p-5">
                <p className="font-mono text-xs font-semibold text-[#8A6500] tabular-nums">{perf.figure}</p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#0B1A33]">{perf.player}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">{perf.context}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 border border-[#0B1A33]/15 bg-[#0B1A33] p-8 text-[#F7F1E1]">
            <p className="font-mono text-xs text-[#F9CD05]">Why This Title Mattered</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F9CD05] md:text-3xl">
              Historical Significance
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F7F1E1]/90">
              {story.historicalSignificance}
            </p>
          </div>
        </div>
      </section>

      {/* Yellow Band: Top 5 Batters, Top 3 Bowlers & Squad */}
      {season && (
        <section className="bg-[#F9CD05] text-[#0B1A33]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Top 5 Batters */}
              <div>
                <p className="font-mono text-xs font-semibold text-[#0B1A33]/75">Verified CSK Batting Totals</p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#0B1A33] md:text-3xl">
                  Top Five Batters ({story.year})
                </h2>
                <div className="mt-4 overflow-x-auto bg-[#0B1A33] p-5 text-[#F7F1E1]">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/15 font-mono text-xs text-[#F9CD05]">
                        <th className="py-2 pr-3">#</th>
                        <th className="py-2 pr-3">Batter</th>
                        <th className="py-2 px-2 text-right">Runs</th>
                        <th className="py-2 px-2 text-right">Avg</th>
                        <th className="py-2 pl-2 text-right">SR</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 tabular-nums">
                      {season.topBatters.map((bat) => (
                        <tr key={bat.rank}>
                          <td className="py-2.5 pr-3 font-mono text-xs text-[#F9CD05]">{bat.rank}</td>
                          <td className="py-2.5 pr-3 font-medium">{bat.name}</td>
                          <td className="py-2.5 px-2 text-right font-mono font-bold text-[#F9CD05]">{bat.runs}</td>
                          <td className="py-2.5 px-2 text-right text-[#D8D3C8]">{bat.average}</td>
                          <td className="py-2.5 pl-2 text-right text-[#D8D3C8]">{bat.strikeRate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Top 3 Bowlers */}
              <div>
                <p className="font-mono text-xs font-semibold text-[#0B1A33]/75">Verified CSK Bowling Totals</p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#0B1A33] md:text-3xl">
                  Top Three Bowlers ({story.year})
                </h2>
                <div className="mt-4 overflow-x-auto bg-[#0B1A33] p-5 text-[#F7F1E1]">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/15 font-mono text-xs text-[#F9CD05]">
                        <th className="py-2 pr-3">#</th>
                        <th className="py-2 pr-3">Bowler</th>
                        <th className="py-2 px-2 text-right">Wkts</th>
                        <th className="py-2 px-2 text-right">Econ</th>
                        <th className="py-2 pl-2 text-right">Best</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 tabular-nums">
                      {season.topBowlers.map((bw) => (
                        <tr key={bw.rank}>
                          <td className="py-2.5 pr-3 font-mono text-xs text-[#F9CD05]">{bw.rank}</td>
                          <td className="py-2.5 pr-3 font-medium">{bw.name}</td>
                          <td className="py-2.5 px-2 text-right font-mono font-bold text-[#F9CD05]">{bw.wickets}</td>
                          <td className="py-2.5 px-2 text-right text-[#D8D3C8]">{bw.economy}</td>
                          <td className="py-2.5 pl-2 text-right text-[#D8D3C8]">{bw.bestFigures}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Squad Snapshot */}
                <div className="mt-6 grid gap-4 border-t border-[#0B1A33]/20 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#0B1A33]">Indian Squad ({indianSquad.length})</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0B1A33]/85">
                      {indianSquad.map((p) => p.name).join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold text-[#0B1A33]">Overseas Squad ({overseasSquad.length})</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0B1A33]/85">
                      {overseasSquad.map((p) => p.name).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1A33]/20 pt-6">
              <button
                type="button"
                onClick={() => onOpenFullSeason(story.year)}
                className="bg-[#0B1A33] px-5 py-2.5 text-xs font-semibold text-[#F9CD05] transition-colors hover:bg-[#17284A]"
              >
                Open Full {story.year} Season Match Archive
              </button>

              <div className="flex flex-wrap gap-2">
                {CHAMPIONSHIP_STORIES.map((c) => (
                  <button
                    key={c.year}
                    type="button"
                    onClick={() => onSelectChampionship(c.year)}
                    className={`px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      c.year === story.year
                        ? 'bg-[#0B1A33] text-[#F9CD05]'
                        : 'border border-[#0B1A33]/35 text-[#0B1A33] hover:bg-[#0B1A33] hover:text-[#F9CD05]'
                    }`}
                  >
                    {c.year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
