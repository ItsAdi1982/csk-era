export type PageId =
  | 'home'
  | 'comparison'
  | 'seasons'
  | 'championship'
  | 'legends'
  | 'players'
  | 'records'
  | 'greatest-xi'
  | 'rivalries'
  | 'memories'
  | 'jerseys'
  | 'legacy'
  | 'gallery'
  | 'fan-card'
  | 'about';

export interface BatterStat {
  rank: number;
  name: string;
  matches: number;
  innings: string;
  runs: number;
  highScore: string;
  average: string;
  strikeRate: string;
  fifties: number | string;
  hundreds: number | string;
}

export interface BowlerStat {
  rank: number;
  name: string;
  matches: number;
  overs: string;
  wickets: number;
  average: string;
  economy: string;
  strikeRate: string;
  bestFigures: string;
}

export interface SquadPlayer {
  name: string;
  role: 'Batter' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper';
  category: 'Indian' | 'Overseas';
  isCaptain?: boolean;
}

export interface SeasonMoment {
  title: string;
  type: 'Match' | 'Performance' | 'Partnership' | 'Bowling' | 'Playoff' | 'Championship' | 'Turning Point';
  description: string;
}

export interface MatchRecord {
  date: string;
  opponent: string;
  venue: string;
  stage: string;
  scores: string;
  result: string;
  outcome: 'Won' | 'Lost' | 'NR' | 'Tied';
  playerOfMatch: string;
  summary: string;
}

export interface SeasonData {
  year: number;
  title: string;
  tagline: string;
  suspended?: boolean;
  suspensionNote?: string;
  era: 'Early Era' | 'Golden Dynasty' | 'Suspension' | 'Comeback Era' | 'Modern Era';
  accentTone: 'gold' | 'amber' | 'navy' | 'slate';
  isChampion?: boolean;
  isRunnerUp?: boolean;
  isPlayoffs?: boolean;
  captain: string;
  coach: string;
  homeVenue: string;
  played: number;
  won: number;
  lost: number;
  tiedOrNr: number;
  points: number | string;
  nrr: string;
  leaguePosition: string;
  finalResult: string;
  overview: string;
  squad: SquadPlayer[];
  topBatters: BatterStat[];
  topBowlers: BowlerStat[];
  moments: SeasonMoment[];
  matches: MatchRecord[];
  sourceNote: string;
}

export interface ChampionshipStory {
  year: number;
  title: string;
  romanNumeral: string;
  shortDesc: string;
  finalDate: string;
  finalVenue: string;
  opponent: string;
  finalMargin: string;
  finalScores: string;
  playerOfFinal: string;
  leagueJourney: string;
  playoffJourney: string;
  finalMatchStory: string;
  historicalSignificance: string;
  keyPerformances: { player: string; figure: string; context: string }[];
  assetKey: keyof typeof import('./assets').EDITORIAL_ASSETS;
}

export interface PlayerProfile {
  id: string;
  name: string;
  initials: string;
  jerseyNumber: string;
  role: 'Batter' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper';
  country: string;
  isOverseas: boolean;
  joinedYear: string;
  seasons: string;
  seasonYears: number[];
  tier: 'legend' | 'star' | 'archive';
  cskMatches: number;
  cskBatInnings: string;
  cskRuns: number | string;
  cskBatAvg: string;
  cskStrikeRate: string;
  cskHighScore: string;
  cskFifties: string;
  cskHundreds: string;
  cskFours: string;
  cskSixes: string;
  cskBowlInnings: string;
  cskOvers: string;
  cskWickets: number | string;
  cskBowlAvg: string;
  cskBowlEcon: string;
  cskBowlStrikeRate: string;
  cskBestBowling: string;
  cskDotBalls?: string;
  cskFourWickets?: string;
  cskFiveWickets?: string;
  bestCskSeason: string;
  memorableCskPerformance: string;
  capsAndAwards: string;
  iplOverallNote: string;
  titlesWithCsk: number[];
  milestone: string;
  bio: string;
  photoUrl?: string;
}

export interface LegendProfile extends PlayerProfile {
  nickname: string;
  eraLabel: string;
  quote: string;
  legacyEssay: string;
  achievements: string[];
  iconicPerformances: { year: number; title: string; detail: string }[];
  cskSummaryLine: string;
  iplSummaryLine: string;
  captaincyRecord?: {
    matches: number;
    won: number;
    lost: number;
    nrOrTied: number;
    winPct: string;
    titles: number;
    finals: number;
  };
}

export interface CaptainRecord {
  id: string;
  playerId: string;
  name: string;
  span: string;
  matches: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  winPct: string;
  titles: number;
  playoffs: number;
  finals: number;
  note: string;
}

export interface CapWinner {
  year: number;
  cap: 'Orange' | 'Purple';
  player: string;
  playerId: string;
  primaryStat: string;
  matches: number;
  avg: string;
  secondaryStat: string;
  best: string;
  note: string;
}

export interface Rivalry {
  id: string;
  opponent: string;
  shortName: string;
  color: string;
  accentColor: string;
  played: number;
  cskWins: number;
  opponentWins: number;
  noResult: number;
  finalsPlayed: number;
  finalsWon: number;
  playoffsPlayed: number;
  cskHighestTotal: string;
  cskHighestDetail: string;
  headline: string;
  history: string;
  photoSrc: string;
  photoCaption: string;
  galleryPhotos?: { src: string; caption: string }[];
  iconicMatch: {
    year: number;
    stage: string;
    venue: string;
    scoreline: string;
    summary: string;
  };
  keyPerformances: string[];
  notableMeetings: { year: number; stage: string; result: string; highlight: string }[];
}

export interface JerseyKit {
  year: number;
  suspended?: boolean;
  eraName: string;
  mainSponsor: string;
  secondarySponsors: string;
  kitManufacturer: string;
  primaryColor: string;
  accentColor: string;
  collarColor: string;
  hasCamoShoulders?: boolean;
  hasSideStripes?: boolean;
  starsAboveCrest: number;
  kitType: 'Official Match Kit' | 'No Active Kit';
  designNotes: string;
  notableChange: string;
  trainingNote: string;
}

export type MemoryCategory =
  | 'Championship Celebrations'
  | 'Legendary Batting Moments'
  | 'Legendary Bowling Moments'
  | 'Last-Over Finishes'
  | 'Emotional Moments'
  | 'Yellow Army'
  | 'Unforgettable Chepauk Moments';

export interface MemoryItem {
  id: string;
  year: number;
  category: MemoryCategory;
  title: string;
  subtitle: string;
  context: string;
  venue: string;
  photoSrc: string;
  photoAlt: string;
  statCallout: string;
  relatedPlayerId?: string;
  relatedPlayerName?: string;
}

export interface GreatestXISlot {
  order: number;
  playerId: string;
  name: string;
  jerseyNumber: string;
  roleLabel: string;
  isCaptain?: boolean;
  isKeeper?: boolean;
  isOverseas?: boolean;
  cskStatLine: string;
  rationale: string;
  slotType?: 'XI' | '12th' | 'Impact';
  fieldPos?: { x: number; y: number };
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  year: string;
  category:
    | 'Seasons'
    | 'Players'
    | 'Batting'
    | 'Bowling'
    | 'Trophies'
    | 'Jerseys'
    | 'Rivalries'
    | 'Fans'
    | 'Chepauk';
  caption: string;
}
