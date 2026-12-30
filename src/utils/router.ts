import { ARCHIVE_META } from '../data/assets';
import { RIVALRIES } from '../data/archive';
import { ALL_PLAYERS } from '../data/players';
import { SEASONS } from '../data/seasons';
import { PageId } from '../data/types';

export interface RouteState {
  page: PageId;
  seasonYear?: number | null;
  championshipYear?: number;
  playerId?: string | null;
  rivalryId?: string | null;
}

const VALID_CHAMP_YEARS = new Set([2010, 2011, 2018, 2021, 2023]);
const VALID_SEASON_YEARS = new Set(SEASONS.map((s) => s.year));

export function parsePath(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) return { page: 'home' };

  const [head, tail] = parts;

  if (head === 'seasons') {
    if (tail) {
      const yr = Number(tail);
      if (VALID_SEASON_YEARS.has(yr)) {
        return { page: 'seasons', seasonYear: yr };
      }
    }
    return { page: 'seasons', seasonYear: null };
  }

  if (head === 'championships') {
    const yr = Number(tail);
    return { page: 'championship', championshipYear: VALID_CHAMP_YEARS.has(yr) ? yr : 2010 };
  }

  if (head === 'players') {
    if (tail) {
      const found = ALL_PLAYERS.find((p) => p.id === tail);
      return { page: 'players', playerId: found ? found.id : null };
    }
    return { page: 'players', playerId: null };
  }

  if (head === 'legends') return { page: 'legends' };
  if (head === 'compare') return { page: 'comparison' };
  if (head === 'records') return { page: 'records' };

  if (head === 'rivalries') {
    if (tail) {
      const normalized = tail.replace(/^csk-vs-/, '').toLowerCase();
      const found = RIVALRIES.find(
        (r) => r.id.toLowerCase() === normalized || r.shortName.toLowerCase() === normalized
      );
      return { page: 'rivalries', rivalryId: found ? found.id : null };
    }
    return { page: 'rivalries', rivalryId: null };
  }

  if (head === 'memories') return { page: 'memories' };
  if (head === 'greatest-xi') return { page: 'greatest-xi' };
  if (head === 'jersey-evolution' || head === 'jerseys') return { page: 'jerseys' };
  if (head === 'yellow-legacy' || head === 'legacy') return { page: 'legacy' };
  if (head === 'gallery') return { page: 'gallery' };
  if (head === 'generate-card' || head === 'fan-card') return { page: 'fan-card' };
  if (head === 'about' || head === 'contact' || head === 'developer') return { page: 'about' };

  return { page: 'home' };
}

export function buildPath(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'seasons':
      return route.seasonYear && VALID_SEASON_YEARS.has(route.seasonYear)
        ? `/seasons/${route.seasonYear}`
        : '/seasons';
    case 'championship':
      return `/championships/${route.championshipYear || 2010}`;
    case 'players':
      return route.playerId ? `/players/${route.playerId}` : '/players';
    case 'legends':
      return '/legends';
    case 'comparison':
      return '/compare';
    case 'records':
      return '/records';
    case 'rivalries':
      return route.rivalryId ? `/rivalries/csk-vs-${route.rivalryId}` : '/rivalries';
    case 'memories':
      return '/memories';
    case 'greatest-xi':
      return '/greatest-xi';
    case 'jerseys':
      return '/jersey-evolution';
    case 'legacy':
      return '/yellow-legacy';
    case 'gallery':
      return '/gallery';
    case 'fan-card':
      return '/generate-card';
    case 'about':
      return '/about';
    default:
      return '/';
  }
}

export function getPageMeta(route: RouteState): { title: string; description: string } {
  switch (route.page) {
    case 'seasons':
      if (route.seasonYear) {
        return {
          title: `CSK IPL ${route.seasonYear} Season Archive | CSK FANPAGE`,
          description: `Full CSK ${route.seasonYear} campaign overview: squad, captains, coaches, top batters, bowlers, playoffs, and defining moments.`,
        };
      }
      return {
        title: 'Season Journey (2008–2026) | CSK FANPAGE',
        description: 'Explore all 17 participating Chennai Super Kings IPL seasons across 2008–2015 and 2018–2026.',
      };
    case 'championship':
      return {
        title: `CSK ${route.championshipYear || 2010} IPL Champions Story | CSK FANPAGE`,
        description: `Relive Chennai Super Kings' unforgettable ${route.championshipYear || 2010} IPL championship victory, squad, playoffs, and final highlights.`,
      };
    case 'players':
      if (route.playerId) {
        const p = ALL_PLAYERS.find((x) => x.id === route.playerId);
        if (p) {
          return {
            title: `${p.name} — CSK Career Stats & Profile | CSK FANPAGE`,
            description: `Verified CSK-only career statistics, seasons, and highlights for ${p.name} in Chennai Super Kings yellow.`,
          };
        }
      }
      return {
        title: 'CSK Players, Legends & Archive | CSK FANPAGE',
        description: 'Explore the Legends of CSK, The Stars Who Built the Yellow Legacy, and the searchable CSK player archive.',
      };
    case 'legends':
      return {
        title: 'Legends of Chennai Super Kings | CSK FANPAGE',
        description: 'Detailed CSK career tributes for Mahendra Singh Dhoni, Suresh Raina, and Dwayne Bravo.',
      };
    case 'comparison':
      return {
        title: 'CSK Comparison Zone | CSK FANPAGE',
        description: 'Compare CSK batters, bowlers, captains, and full season teams head-to-head with verified statistics.',
      };
    case 'records':
      return {
        title: 'The CSK Record Book | CSK FANPAGE',
        description: 'Searchable batting, bowling, captaincy, team records, Orange Cap winners, and Purple Cap winners for Chennai Super Kings.',
      };
    case 'rivalries':
      return {
        title: 'The Rivalries — CSK Head-to-Head | CSK FANPAGE',
        description: 'Explore CSK head-to-head records, playoff meetings, highest totals, and iconic encounters against all 9 IPL opponents.',
      };
    case 'memories':
      return {
        title: 'Memories & Moments | CSK FANPAGE',
        description: 'Relive championship nights, last-over finishes, emotional farewells, and Chepauk roar with the Yellow Army.',
      };
    case 'greatest-xi':
      return {
        title: 'Greatest CSK Playing XI | CSK FANPAGE',
        description: 'Interactive all-time Chennai Super Kings Playing XI on a cricket ground oval with captain selector, 12th man, and Impact Player.',
      };
    case 'jerseys':
      return {
        title: 'The Yellow Jersey Evolution | CSK FANPAGE',
        description: 'Explore official Chennai Super Kings match jerseys across all 17 participating IPL seasons (2008–2026).',
      };
    case 'legacy':
      return {
        title: 'The Yellow Legacy | CSK FANPAGE',
        description: 'Championships, franchise milestones, Chepauk fortress heritage, and the Yellow Army identity.',
      };
    case 'gallery':
      return {
        title: 'CSK Photo Gallery | CSK FANPAGE',
        description: 'Browse 63 authentic Chennai Super Kings photographs across trophies, players, batting, bowling, rivalries, Chepauk, and fans.',
      };
    case 'fan-card':
      return {
        title: 'Generate Your Whistle Podu Card | CSK FANPAGE',
        description: 'Create and download your free, unofficial high-resolution CSK digital membership fan card.',
      };
    case 'about':
      return {
        title: 'About & Developer Contact | CSK FANPAGE',
        description: 'About CSK FANPAGE, independent fan-made disclaimer, verification sources, privacy note, and developer Saksham Dewangan.',
      };
    case 'home':
    default:
      return {
        title: 'CSK FANPAGE | The Ultimate Chennai Super Kings Fan Experience',
        description: 'Explore Chennai Super Kings like never before. Discover IPL records, player statistics, season archives, legendary performances, rivalries, team comparisons, and the Yellow Army.',
      };
  }
}

export function syncDocumentMeta(route: RouteState) {
  const { title, description } = getPageMeta(route);
  document.title = title;
  const fullUrl = `${ARCHIVE_META.siteUrl}${buildPath(route)}`;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', fullUrl);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', fullUrl);
}
