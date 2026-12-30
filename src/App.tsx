import { useEffect, useState } from 'react';
import { PageId, PlayerProfile } from './data/types';
import { ALL_PLAYERS } from './data/players';
import { RIVALRIES } from './data/archive';
import { buildPath, parsePath, RouteState, syncDocumentMeta } from './utils/router';
import { BreadcrumbItem, Breadcrumbs } from './components/Breadcrumbs';
import { Navbar } from './components/Navbar';
import { ClosingTaglineSection } from './components/ClosingTaglineSection';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ComparisonZone } from './components/ComparisonZone';
import { SeasonJourneyView } from './components/SeasonJourneyView';
import { ChampionshipDetailView } from './components/ChampionshipDetailView';
import { LegendsView } from './components/LegendsView';
import { PlayersView } from './components/PlayersView';
import { RecordsView } from './components/RecordsView';
import { GreatestXIView } from './components/GreatestXIView';
import { RivalriesView } from './components/RivalriesView';
import { MemoriesView } from './components/MemoriesView';
import { JerseyEvolutionView } from './components/JerseyEvolutionView';
import { AboutView, LegacyView } from './components/LegacyAboutView';
import { GalleryView } from './components/GalleryView';
import { FanCardGenerator } from './components/FanCardGenerator';
import { LightboxModal, LightboxPayload } from './components/MuseumPlates';
import { PlayerProfileModal } from './components/PlayerProfileModal';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parsePath(window.location.pathname));
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerProfile | null>(null);

  const pushRoute = (next: RouteState, scrollTop = true) => {
    const nextPath = buildPath(next);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(next, '', nextPath);
    }
    setRoute(next);
    syncDocumentMeta(next);
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    syncDocumentMeta(route);
    const onPopState = () => {
      const parsed = parsePath(window.location.pathname);
      setRoute(parsed);
      syncDocumentMeta(parsed);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page: PageId, seasonYear?: number) => {
    pushRoute({
      page,
      seasonYear: page === 'seasons' ? seasonYear ?? null : null,
      championshipYear: page === 'championship' ? route.championshipYear || 2010 : undefined,
    });
  };

  const openChampionship = (year: number) => {
    pushRoute({ page: 'championship', championshipYear: year });
  };

  const openPlayerById = (playerId: string) => {
    pushRoute({ page: 'players', playerId });
  };

  const openRivalryById = (rivalryId: string) => {
    pushRoute({ page: 'rivalries', rivalryId });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPlayer) setSelectedPlayer(null);
        else if (lightbox) setLightbox(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, selectedPlayer]);

  const buildBreadcrumbs = (): BreadcrumbItem[] => {
    switch (route.page) {
      case 'seasons':
        return route.seasonYear
          ? [{ label: 'Seasons', page: 'seasons' }, { label: `IPL ${route.seasonYear}` }]
          : [{ label: 'Seasons' }];
      case 'championship':
        return [
          { label: 'Seasons', page: 'seasons' },
          { label: `${route.championshipYear || 2010} Champions` },
        ];
      case 'players': {
        if (route.playerId) {
          const p = ALL_PLAYERS.find((x) => x.id === route.playerId);
          return [
            { label: 'Players', page: 'players' },
            { label: p ? p.name : route.playerId },
          ];
        }
        return [{ label: 'Players' }];
      }
      case 'legends':
        return [{ label: 'Players', page: 'players' }, { label: 'Legends Hall' }];
      case 'comparison':
        return [{ label: 'Comparison Zone' }];
      case 'records':
        return [{ label: 'Record Book' }];
      case 'rivalries': {
        if (route.rivalryId) {
          const r = RIVALRIES.find((x) => x.id === route.rivalryId);
          return [
            { label: 'Rivalries', page: 'rivalries' },
            { label: r ? `CSK vs ${r.shortName}` : route.rivalryId.toUpperCase() },
          ];
        }
        return [{ label: 'Rivalries' }];
      }
      case 'memories':
        return [{ label: 'Memories & Moments' }];
      case 'greatest-xi':
        return [{ label: 'Greatest CSK Playing XI' }];
      case 'jerseys':
        return [{ label: 'Jersey Evolution' }];
      case 'legacy':
        return [{ label: 'The Yellow Legacy' }];
      case 'gallery':
        return [{ label: 'Gallery' }];
      case 'fan-card':
        return [{ label: 'Generate Whistle Podu Card' }];
      case 'about':
        return [{ label: 'About & Developer' }];
      default:
        return [];
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1A33] text-[#F7F1E1]">
      <IntroVideoOverlay />
      <Navbar
        activePage={route.page}
        onNavigate={navigate}
        onOpenChampionship={openChampionship}
      />

      {route.page !== 'home' && (
        <Breadcrumbs items={buildBreadcrumbs()} onNavigate={navigate} />
      )}

      <main className="flex-1">
        {route.page === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenChampionship={openChampionship}
            onOpenLightbox={setLightbox}
            onOpenPlayer={openPlayerById}
            onOpenRivalry={openRivalryById}
          />
        )}
        {route.page === 'comparison' && (
          <ComparisonZone onOpenPlayer={setSelectedPlayer} />
        )}
        {route.page === 'championship' && (
          <ChampionshipDetailView
            year={route.championshipYear || 2010}
            onBack={() => navigate('home')}
            onSelectChampionship={openChampionship}
            onOpenFullSeason={(yr) => navigate('seasons', yr)}
          />
        )}
        {route.page === 'seasons' && (
          <SeasonJourneyView
            selectedYear={route.seasonYear ?? null}
            onSelectYear={(yr) => pushRoute({ page: 'seasons', seasonYear: yr })}
          />
        )}
        {route.page === 'legends' && <LegendsView />}
        {route.page === 'players' && (
          <PlayersView
            initialPlayerId={route.playerId}
            onSelectPlayerRoute={(id) => pushRoute({ page: 'players', playerId: id }, false)}
          />
        )}
        {route.page === 'records' && (
          <RecordsView onOpenPlayer={setSelectedPlayer} />
        )}
        {route.page === 'greatest-xi' && (
          <GreatestXIView onOpenPlayer={setSelectedPlayer} />
        )}
        {route.page === 'rivalries' && (
          <RivalriesView
            initialRivalryId={route.rivalryId}
            onSelectRivalryRoute={(id) => pushRoute({ page: 'rivalries', rivalryId: id }, false)}
            onOpenLightbox={setLightbox}
          />
        )}
        {route.page === 'memories' && (
          <MemoriesView
            onOpenPlayer={setSelectedPlayer}
            onOpenSeason={(yr) => navigate('seasons', yr)}
          />
        )}
        {route.page === 'jerseys' && (
          <JerseyEvolutionView onOpenLightbox={setLightbox} />
        )}
        {route.page === 'legacy' && <LegacyView />}
        {route.page === 'gallery' && (
          <GalleryView onOpenLightbox={setLightbox} />
        )}
        {route.page === 'fan-card' && <FanCardGenerator />}
        {route.page === 'about' && <AboutView />}
      </main>

      <ClosingTaglineSection />
      <Footer onNavigate={navigate} />

      <LightboxModal payload={lightbox} onClose={() => setLightbox(null)} />
      <PlayerProfileModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
    </div>
  );
}
