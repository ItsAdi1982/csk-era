import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, CreditCard, Menu, X } from 'lucide-react';
import { PageId } from '../data/types';

export const ALL_NAV_ITEMS: { id: PageId; label: string; group: string; desc: string }[] = [
  { id: 'home', label: 'Home', group: 'Overview', desc: 'Focused CSK FANPAGE gateway & highlights' },
  { id: 'seasons', label: 'Seasons', group: 'Chronicle', desc: 'All 17 participating seasons (2008–2015, 2018–2026)' },
  { id: 'players', label: 'Players', group: 'Roster', desc: 'Legends, 12 Top Stars & full CSK archive' },
  { id: 'comparison', label: 'Compare', group: 'Analytics', desc: 'Batter, Bowler, Captain & Season comparisons' },
  { id: 'records', label: 'Record Book', group: 'Almanac', desc: 'Batting, Bowling, Caps, Captaincy & Team records' },
  { id: 'rivalries', label: 'Rivalries', group: 'Contests', desc: 'Head-to-head archive against all 9 IPL teams' },
  { id: 'memories', label: 'Memories', group: 'Editorial', desc: '7 story categories of unforgettable yellow nights' },
  { id: 'greatest-xi', label: 'Greatest XI', group: 'Lineup', desc: 'Interactive cricket-ground XI, 12th & Impact Player' },
  { id: 'gallery', label: 'Gallery', group: 'Photos', desc: '63 authentic CSK photographs with category filters' },
  { id: 'jerseys', label: 'Jersey Evolution', group: 'Explore', desc: 'Official match kits for 17 participating seasons' },
  { id: 'legacy', label: 'The Yellow Legacy', group: 'Explore', desc: 'Titles, milestones, Chepauk & Yellow Army' },
  { id: 'legends', label: 'Legends Hall', group: 'Explore', desc: 'Deep tributes to Dhoni, Raina & Bravo' },
  { id: 'fan-card', label: 'Whistle Podu Card', group: 'Interactive', desc: 'Generate & download your digital membership card' },
  { id: 'about', label: 'About & Developer', group: 'Explore', desc: 'Disclaimer, sources, privacy & Saksham Dewangan' },
];

const PRIMARY_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'seasons', label: 'Seasons' },
  { id: 'players', label: 'Players' },
  { id: 'comparison', label: 'Compare' },
  { id: 'records', label: 'Record Book' },
  { id: 'rivalries', label: 'Rivalries' },
  { id: 'memories', label: 'Memories' },
  { id: 'greatest-xi', label: 'Greatest XI' },
  { id: 'gallery', label: 'Gallery' },
];

const EXPLORE_LINKS: { id: PageId; label: string; desc: string }[] = [
  { id: 'jerseys', label: 'Jersey Evolution', desc: '17-season match kit timeline' },
  { id: 'legacy', label: 'The Yellow Legacy', desc: 'Titles, Chepauk & milestones' },
  { id: 'legends', label: 'Legends Hall', desc: 'MS Dhoni, Raina & Bravo' },
  { id: 'about', label: 'About & Developer', desc: 'Sources, privacy & contact' },
];

export const Navbar: React.FC<{
  activePage: PageId;
  onNavigate: (page: PageId, seasonYear?: number) => void;
  onOpenChampionship: (year: number) => void;
}> = ({ activePage, onNavigate, onOpenChampionship }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);

  const go = (page: PageId, seasonYear?: number) => {
    setDrawerOpen(false);
    setExploreOpen(false);
    onNavigate(page, seasonYear);
  };

  const goChamp = (year: number) => {
    setDrawerOpen(false);
    setExploreOpen(false);
    onOpenChampionship(year);
  };

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExploreOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  const isExploreActive = ['jerseys', 'legacy', 'legends', 'about'].includes(activePage);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-[#F9CD05] bg-[#0B1A33]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="whitespace-nowrap shrink-0 font-serif text-xl font-bold tracking-wide text-[#F9CD05] transition-opacity hover:opacity-90"
          >
            CSK FANPAGE
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-3.5 xl:flex">
            {PRIMARY_LINKS.map((link) => {
              const active = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-[13px] font-semibold transition-colors ${
                    active ? 'text-[#F9CD05]' : 'text-[#F7F1E1] hover:text-[#F9CD05]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[19px] h-[3px] bg-[#F9CD05]" aria-hidden="true" />
                  )}
                </button>
              );
            })}

            {/* Explore Dropdown */}
            <div ref={exploreRef} className="relative">
              <button
                type="button"
                aria-expanded={exploreOpen}
                onClick={() => setExploreOpen((v) => !v)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-[13px] font-semibold transition-colors ${
                  isExploreActive || exploreOpen ? 'text-[#F9CD05]' : 'text-[#F7F1E1] hover:text-[#F9CD05]'
                }`}
              >
                Explore
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${exploreOpen ? 'rotate-180' : ''}`} />
              </button>

              {exploreOpen && (
                <div className="animate-fade-up absolute top-full right-0 mt-4 w-64 border-2 border-[#F9CD05] bg-[#0B1A33] p-2 shadow-2xl">
                  {EXPLORE_LINKS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(item.id)}
                      className={`block w-full px-3 py-2.5 text-left transition-colors ${
                        activePage === item.id
                          ? 'bg-[#F9CD05] text-[#0B1A33]'
                          : 'text-[#F7F1E1] hover:bg-[#162C54] hover:text-[#F9CD05]'
                      }`}
                    >
                      <span className="block text-xs font-bold">{item.label}</span>
                      <span className={`mt-0.5 block text-[11px] ${activePage === item.id ? 'text-[#0B1A33]/80' : 'text-[#B6C0D1]'}`}>
                        {item.desc}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Cluster: Whistle Podu Card Button immediately beside Hamburger Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => go('fan-card')}
              className={`btn-shine inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-2 px-3 py-2 text-[11px] font-extrabold sm:px-3.5 sm:text-xs ${
                activePage === 'fan-card'
                  ? 'border-[#FFE159] bg-[#FFE159] text-[#0B1A33]'
                  : 'border-[#F9CD05] bg-[#0B1A33] text-[#F9CD05] hover:bg-[#F9CD05] hover:text-[#0B1A33]'
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Whistle Podu Card</span>
              <span className="sm:hidden">Card</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="btn-shine inline-flex h-9 w-10 shrink-0 items-center justify-center bg-[#F9CD05] text-[#0B1A33] hover:bg-[#FFE159] sm:h-10 sm:w-auto sm:gap-2 sm:px-3.5 sm:text-xs sm:font-bold"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sideways Sliding Mobile & Full Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#071226]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="CSK FANPAGE Navigation Drawer"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="animate-drawer-right flex h-full w-full max-w-md flex-col overflow-y-auto border-l-2 border-[#F9CD05] bg-[#0B1A33] p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-[#F9CD05] pb-4">
              <span className="font-serif text-xl font-bold tracking-wide text-[#F9CD05]">
                CSK FANPAGE
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="btn-shine inline-flex h-9 items-center gap-1.5 bg-[#F9CD05] px-3 text-xs font-bold text-[#0B1A33]"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-1">
              {ALL_NAV_ITEMS.map((item) => {
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`group flex w-full items-center justify-between border-b border-white/10 px-2 py-3 text-left transition-colors ${
                      active
                        ? 'bg-[#F9CD05] text-[#0B1A33]'
                        : 'text-[#F7F1E1] hover:bg-[#162C54] hover:text-[#F9CD05]'
                    }`}
                  >
                    <div>
                      <span className={`block font-mono text-[10px] uppercase ${active ? 'text-[#0B1A33]/75' : 'text-[#F9CD05]'}`}>
                        {item.group}
                      </span>
                      <span className="block font-serif text-base font-bold">{item.label}</span>
                    </div>
                    <ArrowUpRight className={`h-4 w-4 shrink-0 ${active ? 'text-[#0B1A33]' : 'text-[#F9CD05] opacity-60 group-hover:opacity-100'}`} />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/15 pt-4">
              <p className="mb-2.5 font-mono text-[11px] font-bold text-[#F9CD05] uppercase">
                Five Championship Stories
              </p>
              <div className="flex flex-wrap gap-2">
                {[2010, 2011, 2018, 2021, 2023].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => goChamp(yr)}
                    className="btn-shine border border-[#F9CD05] px-3 py-1.5 font-mono text-[11px] font-bold text-[#F9CD05] tabular-nums hover:bg-[#F9CD05] hover:text-[#0B1A33]"
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
