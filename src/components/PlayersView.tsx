import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { ALL_PLAYERS, TOP_CLASS_STARS } from '../data/players';
import { PlayerProfile } from '../data/types';
import { PlayerPortraitPlate } from './MuseumPlates';
import { PlayerProfileModal } from './PlayerProfileModal';

const ROLES = ['All', 'Batter', 'Bowler', 'All-Rounder', 'Wicketkeeper'] as const;
const SEASONS_LIST = [
  'All Seasons',
  ...Array.from({ length: 19 }, (_, i) => String(2008 + i)).filter((y) => y !== '2016' && y !== '2017'),
];

export const PlayersView: React.FC<{
  initialPlayerId?: string | null;
  onSelectPlayerRoute?: (playerId: string | null) => void;
}> = ({ initialPlayerId, onSelectPlayerRoute }) => {
  const [expandedStar, setExpandedStar] = useState<string | null>(TOP_CLASS_STARS[0].id);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [seasonFilter, setSeasonFilter] = useState<string>('All Seasons');
  const [selectedProfile, setSelectedProfile] = useState<PlayerProfile | null>(() =>
    initialPlayerId ? ALL_PLAYERS.find((p) => p.id === initialPlayerId) || null : null
  );

  React.useEffect(() => {
    if (initialPlayerId) {
      const found = ALL_PLAYERS.find((p) => p.id === initialPlayerId) || null;
      setSelectedProfile(found);
    }
  }, [initialPlayerId]);

  const openProfile = (player: PlayerProfile) => {
    setSelectedProfile(player);
    onSelectPlayerRoute?.(player.id);
  };

  const closeProfile = () => {
    setSelectedProfile(null);
    onSelectPlayerRoute?.(null);
  };

  const filteredArchive = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PLAYERS.filter((p) => {
      const matchesName = !q || p.name.toLowerCase().includes(q) || p.country.toLowerCase().includes(q);
      const matchesRole = roleFilter === 'All' || p.role === roleFilter;
      const matchesSeason = seasonFilter === 'All Seasons' || p.seasonYears.includes(Number(seasonFilter));
      return matchesName && matchesRole && matchesSeason;
    });
  }, [query, roleFilter, seasonFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* PART 0: Legends of Chennai Super Kings */}
      <section className="mb-16 border-b border-white/10 pb-14">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#F9CD05] uppercase">Hall of Icons · CSK Career Only</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#F4EFE6] md:text-5xl">
            Legends of Chennai Super Kings
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#9AA3B2]">
            The three towering cornerstones of the franchise — Mahendra Singh Dhoni, Suresh Raina, and Dwayne Bravo. Click any legend to open their full CSK profile.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ALL_PLAYERS.filter((p) => p.tier === 'legend').map((leg) => (
            <button
              key={leg.id}
              type="button"
              onClick={() => openProfile(leg)}
              className="group flex flex-col overflow-hidden border-2 border-[#F9CD05]/40 bg-[#121824] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#F9CD05]"
            >
              <PlayerPortraitPlate
                initials={leg.initials}
                jerseyNumber={leg.jerseyNumber}
                name={leg.name}
                role={leg.role}
                country={leg.country}
                photoUrl={leg.photoUrl}
                accent="gold"
                aspect="aspect-[4/3]"
              />
              <div className="p-5">
                <p className="font-mono text-[11px] text-[#F9CD05] tabular-nums">{leg.seasons}</p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#F4EFE6] group-hover:text-[#F9CD05]">
                  {leg.name}
                </h2>
                <p className="mt-2 text-xs text-[#B6C0D1]">{leg.milestone}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* PART 1: The Stars Who Built the Yellow Legacy (12 Selected Players) */}
      <section>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#C9A227] uppercase">Curated Recognition · Separate from Legends</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F4EFE6] md:text-5xl">
            The Stars Who Built the Yellow Legacy
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9AA3B2]">
            Twelve cornerstone match-winners whose temperament, breakthroughs, and finals brilliance forged Chennai Super Kings across every era. Click any player to inspect their CSK-only profile.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TOP_CLASS_STARS.map((star) => {
            const isOpen = expandedStar === star.id;
            return (
              <div key={star.id} className="group flex flex-col border border-white/10 bg-[#121824] transition-colors hover:border-[#F9CD05]/60">
                <button
                  type="button"
                  onClick={() => setExpandedStar(isOpen ? null : star.id)}
                  className="text-left"
                >
                  <PlayerPortraitPlate
                    initials={star.initials}
                    jerseyNumber={star.jerseyNumber}
                    name={star.name}
                    role={star.role}
                    country={star.country}
                    photoUrl={star.photoUrl}
                    accent="navy"
                    aspect="aspect-[4/3]"
                  />
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#F4EFE6]">{star.name}</h3>
                        <p className="mt-0.5 text-xs text-[#C9A227] tabular-nums">{star.seasons}</p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[#F9CD05]" />
                      ) : (
                        <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#9AA3B2]" />
                      )}
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="animate-fade-up border-t border-white/10 bg-[#0F1624] p-4 text-xs leading-relaxed text-[#D8D3C8]">
                    <p>{star.bio}</p>
                    <p className="mt-3 font-mono text-[11px] text-[#F9CD05] tabular-nums">
                      CSK: {star.cskMatches} Mat
                      {star.cskRuns !== '—' && star.cskRuns !== 0 ? ` · ${star.cskRuns} Runs` : ''}
                      {star.cskWickets !== '—' && star.cskWickets !== 0 ? ` · ${star.cskWickets} Wkts` : ''}
                    </p>
                    <p className="mt-2 text-[#9AA3B2]">{star.milestone}</p>
                    <button
                      type="button"
                      onClick={() => openProfile(star)}
                      className="btn-shine mt-3 bg-[#F9CD05] px-3 py-1.5 font-bold text-[#0B1A33]"
                    >
                      Open full CSK profile
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART 2: Complete Searchable CSK Player Archive */}
      <section className="mt-20 border-t border-white/10 pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-[#C9A227]">Searchable Database · Match Appearances Only</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#F4EFE6] md:text-4xl">
              Complete Player Archive
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#9AA3B2]">
              Showing {filteredArchive.length} verified CSK match-appearance profiles (CSK stats strictly separated from overall IPL totals). Note: archival squad-only players with zero CSK appearances are excluded.
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 grid gap-4 border-y border-white/10 py-5 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9AA3B2]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search player name or country..."
              aria-label="Search CSK players"
              className="w-full border border-white/15 bg-[#121824] py-2.5 pr-4 pl-10 text-sm text-[#F4EFE6] placeholder-[#7C8697] focus:border-[#F9CD05] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 md:col-span-5">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-2 text-xs font-medium transition-colors ${
                  roleFilter === r
                    ? 'bg-[#F9CD05] text-[#0B0F17]'
                    : 'bg-[#141C2B] text-[#D8D3C8] hover:bg-[#1E293B]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="md:col-span-2">
            <select
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value)}
              aria-label="Filter players by season"
              className="w-full border border-white/15 bg-[#121824] px-3 py-2.5 text-xs text-[#F4EFE6] focus:border-[#F9CD05] focus:outline-none"
            >
              {SEASONS_LIST.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Archive Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 font-mono text-xs text-[#9AA3B2]">
                <th className="py-3 pr-4 font-medium">Player</th>
                <th className="py-3 px-3 font-medium">Role</th>
                <th className="py-3 px-3 font-medium">Country</th>
                <th className="py-3 px-3 font-medium">CSK Seasons</th>
                <th className="py-3 px-3 text-right font-medium">Mat</th>
                <th className="py-3 px-3 text-right font-medium text-[#F9CD05]">CSK Runs</th>
                <th className="py-3 px-3 text-right font-medium text-[#F9CD05]">CSK Wkts</th>
                <th className="py-3 pl-3 text-right font-medium">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 tabular-nums">
              {filteredArchive.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-white/[0.03]">
                  <td className="py-3.5 pr-4 font-medium text-[#F4EFE6]">
                    {p.name}
                    {p.tier === 'legend' && (
                      <span className="ml-2 font-mono text-[10px] text-[#F9CD05]">Legend</span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#D8D3C8]">{p.role}</td>
                  <td className="py-3.5 px-3 text-xs text-[#9AA3B2]">{p.country}</td>
                  <td className="py-3.5 px-3 font-mono text-xs text-[#9AA3B2]">{p.seasons}</td>
                  <td className="py-3.5 px-3 text-right text-[#D8D3C8]">{p.cskMatches}</td>
                  <td className="py-3.5 px-3 text-right font-mono text-[#F4EFE6]">
                    {p.cskRuns === 0 ? '—' : p.cskRuns}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono text-[#F4EFE6]">
                    {p.cskWickets === 0 ? '—' : p.cskWickets}
                  </td>
                  <td className="py-3.5 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => openProfile(p)}
                      className="text-xs font-medium text-[#F9CD05] hover:underline"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
              {filteredArchive.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-sm text-[#9AA3B2]">
                    No CSK players match your current search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <PlayerProfileModal player={selectedProfile} onClose={closeProfile} />
    </div>
  );
};
