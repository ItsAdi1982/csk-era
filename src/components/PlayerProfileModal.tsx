import React from 'react';
import { Trophy, X } from 'lucide-react';
import { PlayerProfile } from '../data/types';

export const PlayerProfileModal: React.FC<{
  player: PlayerProfile | null;
  onClose: () => void;
}> = ({ player, onClose }) => {
  if (!player) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071226]/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${player.name} CSK Career Profile`}
      onClick={onClose}
    >
      <div
        className="animate-modal-in max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-[#F9CD05] bg-[#0B1A33] text-[#F7F1E1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top CSK Yellow Banner */}
        <div className="flex items-start justify-between gap-4 bg-[#F9CD05] p-6 text-[#0B1A33]">
          <div className="flex items-center gap-4">
            {player.photoUrl && (
              <img
                src={player.photoUrl}
                alt={player.name}
                className="hidden h-20 w-20 shrink-0 border-2 border-[#0B1A33] object-cover object-top sm:block"
              />
            )}
            <div>
              <p className="font-mono text-xs font-semibold">
                CSK Career Profile Only · No. {player.jerseyNumber} · {player.country}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-bold text-[#0B1A33]">{player.name}</h3>
              <p className="mt-1 text-sm font-medium text-[#0B1A33]/85">
                {player.role} · Joined CSK: {player.joinedYear} · Seasons: {player.seasons}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close player profile"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0B1A33]/40 text-[#0B1A33] transition-colors hover:bg-[#0B1A33] hover:text-[#F9CD05]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <p className="text-sm leading-relaxed text-[#F7F1E1]/90">{player.bio}</p>

          {/* CSK Batting Stats */}
          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="mb-3 font-mono text-xs text-[#F9CD05]">
              Batting Statistics (CSK IPL Matches Only)
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 tabular-nums">
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">Matches</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#F7F1E1]">{player.cskMatches}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">Innings</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#F7F1E1]">{player.cskBatInnings}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">CSK Runs</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#F9CD05]">{player.cskRuns}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">High Score</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#F7F1E1]">{player.cskHighScore}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">Bat Avg</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#F7F1E1]">{player.cskBatAvg}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">Strike Rate</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">{player.cskStrikeRate}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">50s / 100s</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">
                  {player.cskFifties} / {player.cskHundreds}
                </p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">4s</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">{player.cskFours}</p>
              </div>
              <div className="bg-[#112445] p-3">
                <p className="text-[11px] text-[#B6C0D1]">6s</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">{player.cskSixes}</p>
              </div>
            </div>
          </div>

          {/* CSK Bowling Stats (shown for bowlers/all-rounders or if wickets exist) */}
          {(player.role === 'Bowler' || player.role === 'All-Rounder' || (player.cskWickets !== 0 && player.cskWickets !== '—')) && (
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="mb-3 font-mono text-xs text-[#F9CD05]">
                Bowling Statistics (CSK IPL Matches Only)
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 tabular-nums">
                <div className="bg-[#112445] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Overs</p>
                  <p className="mt-1 font-mono text-base font-bold text-[#F7F1E1]">{player.cskOvers}</p>
                </div>
                <div className="bg-[#112445] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Wickets</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#F9CD05]">{player.cskWickets}</p>
                </div>
                <div className="bg-[#112445] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Bowl Avg</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">{player.cskBowlAvg}</p>
                </div>
                <div className="bg-[#112445] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Economy</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">{player.cskBowlEcon}</p>
                </div>
                <div className="bg-[#112445] p-3">
                  <p className="text-[11px] text-[#B6C0D1]">Best Figures</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#F7F1E1]">{player.cskBestBowling}</p>
                </div>
              </div>
            </div>
          )}

          {/* Highlights & Separation Note */}
          <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm leading-relaxed">
            <p>
              <span className="font-mono text-xs text-[#F9CD05]">Best CSK Season: </span>
              {player.bestCskSeason}
            </p>
            <p>
              <span className="font-mono text-xs text-[#F9CD05]">Most Memorable CSK Performance: </span>
              {player.memorableCskPerformance}
            </p>
            <p className="flex items-start gap-2">
              <Trophy className="mt-1 h-4 w-4 shrink-0 text-[#F9CD05]" />
              <span>
                <strong className="text-[#F9CD05]">Honors & Caps:</strong> {player.capsAndAwards}
              </span>
            </p>
            <p className="border-t border-white/10 pt-3 text-xs text-[#B6C0D1]">
              <strong className="text-[#F7F1E1]">Franchise Separation Notice:</strong> {player.iplOverallNote} Missing unverified sub-stats are shown as “—” rather than estimated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
