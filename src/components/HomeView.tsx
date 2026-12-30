import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, CreditCard, Flame, Shield, Trophy, Users } from 'lucide-react';
import { CHAMPIONSHIP_STORIES, GREATEST_XI, RIVALRIES } from '../data/archive';
import { CSK_PHOTOS, EDITORIAL_ASSETS, GALLERY_PHOTOS } from '../data/assets';
import { LEGENDS } from '../data/players';
import { SEASONS } from '../data/seasons';
import { PageId } from '../data/types';
import { ArchivalImage, LightboxPayload, PlayerPortraitPlate } from './MuseumPlates';

const HERO_TAGLINE = 'ONE TEAM. ONE LEGACY. THE YELLOW ARMY.';

const TROPHY_CARD_ACCENTS: Record<
  number,
  { bar: string; badgeBg: string; borderHover: string; subtitle: string; glow: string }
> = {
  2010: {
    bar: 'bg-gradient-to-r from-[#E2E8F0] via-[#F9CD05] to-[#D4A017]',
    badgeBg: 'bg-[#F7F1E1] text-[#0B1A33]',
    borderHover: 'hover:border-[#FFE159]',
    subtitle: '2010 — THE MAIDEN CROWN',
    glow: 'hover:shadow-[0_18px_36px_-10px_rgba(249,205,5,0.42)]',
  },
  2011: {
    bar: 'bg-gradient-to-r from-[#F9CD05] via-[#FFF099] to-[#E5B800]',
    badgeBg: 'bg-[#F9CD05] text-[#0B1A33]',
    borderHover: 'hover:border-[#F9CD05]',
    subtitle: '2011 — BACK-TO-BACK CHAMPIONS',
    glow: 'hover:shadow-[0_18px_36px_-10px_rgba(255,225,89,0.46)]',
  },
  2018: {
    bar: 'bg-gradient-to-r from-[#D97706] via-[#F9CD05] to-[#FBBF24]',
    badgeBg: 'bg-[#FBBF24] text-[#0B1A33]',
    borderHover: 'hover:border-[#FBBF24]',
    subtitle: '2018 — THE COMEBACK OF THE CHAMPIONS',
    glow: 'hover:shadow-[0_18px_36px_-10px_rgba(251,191,36,0.45)]',
  },
  2021: {
    bar: 'bg-gradient-to-r from-[#FFE566] via-[#F9CD05] to-[#CA8A04]',
    badgeBg: 'bg-[#FFE566] text-[#0B1A33]',
    borderHover: 'hover:border-[#FFE566]',
    subtitle: '2021 — THE RETURN OF THE KINGS',
    glow: 'hover:shadow-[0_18px_36px_-10px_rgba(249,205,5,0.44)]',
  },
  2023: {
    bar: 'bg-gradient-to-r from-[#B8860B] via-[#FFE885] to-[#F9CD05]',
    badgeBg: 'bg-[#F9CD05] text-[#0B1A33]',
    borderHover: 'hover:border-[#FFF099]',
    subtitle: '2023 — THE FIFTH STAR',
    glow: 'hover:shadow-[0_18px_36px_-10px_rgba(255,232,133,0.5)]',
  },
};

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

function useInViewOnce<T extends HTMLElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (prefersReducedMotion()) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}

const TypewriterTagline: React.FC = () => {
  const [count, setCount] = useState<number>(() =>
    prefersReducedMotion() ? HERO_TAGLINE.length : 0
  );
  const [done, setDone] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (done) return;
    const timer = window.setTimeout(
      () => {
        setCount((prev) => {
          const next = prev + 1;
          if (next >= HERO_TAGLINE.length) {
            setDone(true);
          }
          return next;
        });
      },
      count === 0 ? 280 : 42
    );
    return () => window.clearTimeout(timer);
  }, [count, done]);

  const displayed = HERO_TAGLINE.slice(0, count);

  return (
    <div
      className={`mt-3.5 inline-block max-w-full border-l-4 border-[#FFE159] bg-[#0B1A33] px-4 py-2.5 shadow-[0_8px_22px_-8px_rgba(11,26,51,0.65)] sm:px-5 sm:py-3 ${
        done ? 'animate-float-gentle' : ''
      }`}
    >
      <p
        aria-label={HERO_TAGLINE}
        className="relative font-serif text-[0.98rem] font-bold leading-[1.35] tracking-[0.04em] sm:text-xl md:text-[1.3rem]"
      >
        {/* Invisible spacer reserves exact height/width so typing causes zero layout shift */}
        <span className="invisible block select-none pr-3" aria-hidden="true">
          {HERO_TAGLINE}
        </span>
        <span
          className="hero-tagline-text absolute inset-0 flex items-center text-left"
          aria-hidden="true"
        >
          <span>
            {displayed}
            {!done && (
              <span
                className="animate-cursor-blink ml-1.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] bg-[#FFE885] align-baseline"
              />
            )}
          </span>
        </span>
      </p>
    </div>
  );
};

const SEASON_HIGHLIGHTS = [2008, 2010, 2011, 2018, 2021, 2023];

const FEATURED_MEMORIES = [
  {
    year: '2023',
    category: 'Emotional Moments',
    title: 'The Embrace That Stopped Time',
    src: CSK_PHOTOS.dhoniLiftsJadeja2023,
    caption: 'MS Dhoni lifting Ravindra Jadeja moments after the winning boundary in Ahmedabad.',
  },
  {
    year: '2024',
    category: 'Chepauk Fortress',
    title: 'Whistle Podu Roof Tifo',
    src: CSK_PHOTOS.stadiumWhistleTifo,
    caption: 'The roaring Yellow Army unfurling massive banners across Fortress Chepauk.',
  },
  {
    year: '2018',
    category: 'Legendary Batting',
    title: 'Shane Watson — 117* Glory',
    src: CSK_PHOTOS.playerWatson,
    caption: 'Unforgettable final-night heroics sealing CSK’s storybook 2018 comeback title.',
  },
];

export const HomeView: React.FC<{
  onNavigate: (page: PageId, seasonYear?: number) => void;
  onOpenChampionship: (year: number) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
  onOpenPlayer: (playerId: string) => void;
  onOpenRivalry: (rivalryId: string) => void;
}> = ({ onNavigate, onOpenChampionship, onOpenLightbox, onOpenPlayer, onOpenRivalry }) => {
  const seasonTeasers = SEASONS.filter((s) => SEASON_HIGHLIGHTS.includes(s.year));
  const topRivalries = RIVALRIES.slice(0, 3);
  const xiPreview = GREATEST_XI.filter((p) => p.slotType === 'XI').slice(0, 6);
  const trophiesReveal = useInViewOnce<HTMLElement>(0.12);
  const legendsReveal = useInViewOnce<HTMLElement>(0.12);
  const rivalriesReveal = useInViewOnce<HTMLElement>(0.14);
  const [settledLegends, setSettledLegends] = useState<Record<string, boolean>>(() =>
    prefersReducedMotion()
      ? Object.fromEntries(LEGENDS.map((l) => [l.id, true]))
      : {}
  );
  const [settledRivalries, setSettledRivalries] = useState<Record<string, boolean>>(() =>
    prefersReducedMotion()
      ? Object.fromEntries(RIVALRIES.slice(0, 3).map((r) => [r.id, true]))
      : {}
  );

  return (
    <div className="bg-[#F9CD05] text-[#0B1A33]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F9CD05] text-[#0B1A33]">
        <div className="relative overflow-hidden">
          {/* Subtle right-side blended CSK championship background visual */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden sm:w-[76%] lg:w-[64%]"
          >
            <img
              src="/assets/aistudio/fxu6bwoaiaaaq72-three_four_b472659c.jpg"
              alt=""
              loading="eager"
              className="h-full w-full object-cover object-[center_42%] opacity-[0.15] mix-blend-multiply sm:opacity-[0.22] lg:opacity-[0.28]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9CD05] via-[#F9CD05]/65 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F9CD05] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F9CD05] to-transparent" />
          </div>

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-14 lg:pb-16">
            <div className="animate-fade-up lg:col-span-6">
              <p className="font-mono text-xs font-bold tracking-widest text-[#0B1A33]/80 uppercase">
                Chennai Super Kings · Unofficial Fan Experience · 17 Seasons
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.8rem,5.2vw,4.7rem)] font-bold leading-[1.02] tracking-tight text-[#0B1A33]">
                CSK FANPAGE
              </h1>
              <TypewriterTagline />
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0B1A33]/85">
                Your complete multi-page hub celebrating seventeen participating Chennai Super Kings IPL seasons (2008–2015, 2018–2026) — championships, head-to-head comparisons, authentic photography, records, rivalries, and the Whistle Podu membership card.
              </p>

              {/* Five Championship Years */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#0B1A33]/20 py-3 font-mono text-xs font-bold text-[#0B1A33] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5" />
                  5× IPL Champions:
                </span>
                {[2010, 2011, 2018, 2021, 2023].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => onOpenChampionship(yr)}
                    className="underline decoration-[#0B1A33]/40 underline-offset-4 transition-colors hover:decoration-[#0B1A33]"
                  >
                    {yr}
                  </button>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('seasons')}
                  className="btn-shine inline-flex items-center gap-2 bg-[#0B1A33] px-6 py-3 text-sm font-bold text-[#F9CD05] hover:bg-[#162C54]"
                >
                  Explore Seasons
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('fan-card')}
                  className="btn-shine inline-flex items-center gap-2 border-2 border-[#0B1A33] bg-[#F7F1E1] px-5 py-3 text-sm font-bold text-[#0B1A33] hover:bg-[#0B1A33] hover:text-[#F9CD05]"
                >
                  <CreditCard className="h-4 w-4" />
                  Generate Your Card
                </button>
              </div>
            </div>

            <div className="animate-fade-up lg:col-span-6">
              <ArchivalImage
                src="/assets/aistudio/360829_f1c31f59.jpg"
                alt="Chennai Super Kings team celebrating their 2023 IPL championship triumph under golden confetti"
                aspectClassName="aspect-[3/2]"
                imgClassName="object-center"
                loading="eager"
                showEditorialNote={false}
                className="border-2 border-[#0B1A33] shadow-xl"
                onExpand={() =>
                  onOpenLightbox({
                    kind: 'image',
                    title: 'Five-Time IPL Champions — 2023 Celebration',
                    subtitle: 'CSK FANPAGE',
                    src: '/assets/aistudio/360829_f1c31f59.jpg',
                    alt: 'Chennai Super Kings team celebrating their 2023 IPL championship triumph under golden confetti',
                    caption:
                      'Chennai Super Kings celebrating their historic fifth IPL championship triumph under golden confetti.',
                  })
                }
              />
              <p className="mt-2 text-[11px] font-semibold text-[#0B1A33]/75">
                Chennai Super Kings celebrating their historic fifth IPL championship triumph under golden confetti.
              </p>
            </div>
          </div>
        </div>

        {/* Key Franchise Stats Strip */}
        <div className="bg-[#0B1A33] text-[#F7F1E1]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 px-4 sm:px-6 md:grid-cols-5 md:divide-y-0 lg:px-8">
            {[
              { value: '5', label: 'IPL Titles', sub: '2010 · 2011 · 2018 · 2021 · 2023' },
              { value: '10', label: 'IPL Finals', sub: 'Most in league history' },
              { value: '12', label: 'Playoff Runs', sub: 'In 17 active seasons' },
              { value: '17', label: 'Seasons Played', sub: '2008–2015 & 2018–2026' },
              { value: String(GALLERY_PHOTOS.length), label: 'Archival Photos', sub: 'Authentic CSK gallery' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-5 first:pl-0 md:px-6">
                <p className="font-serif text-3xl font-bold text-[#F9CD05] tabular-nums">{stat.value}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#F7F1E1]">{stat.label}</p>
                <p className="mt-0.5 text-xs text-[#B6C0D1]">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FEATURED CHAMPIONSHIP HIGHLIGHTS */}
      <section
        ref={trophiesReveal.ref}
        className="relative overflow-hidden bg-[#F7F1E1] py-16 text-[#0B1A33]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-[#F7F1E1] shadow-[0_14px_32px_-16px_rgba(11,26,51,0.55)] sm:p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3.5 sm:items-center">
                <div className="trophy-glow flex h-12 w-12 shrink-0 items-center justify-center border border-[#F9CD05]/60 bg-[#102344] text-[#F9CD05]">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-widest text-[#F9CD05]/90 uppercase">
                    Five Championships · Dedicated Stories
                  </p>
                  <h2 className="gold-shimmer-text mt-1 font-serif text-2xl font-bold leading-tight tracking-wide sm:text-3xl md:text-4xl">
                    FIVE TROPHIES. ONE UNFORGETTABLE LEGACY.
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('legacy')}
                className="btn-shine inline-flex shrink-0 items-center gap-2 bg-[#F9CD05] px-4 py-2.5 text-xs font-extrabold text-[#0B1A33] hover:bg-[#FFE159]"
              >
                Explore Yellow Legacy
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CHAMPIONSHIP_STORIES.map((trophy, index) => {
              const asset = EDITORIAL_ASSETS[trophy.assetKey];
              const accent = TROPHY_CARD_ACCENTS[trophy.year] ?? TROPHY_CARD_ACCENTS[2011];
              return (
                <button
                  key={trophy.year}
                  type="button"
                  onClick={() => onOpenChampionship(trophy.year)}
                  style={{ transitionDelay: `${index * 85}ms` }}
                  className={`card-shine trophy-reveal group flex flex-col overflow-hidden border-2 border-[#0B1A33] bg-[#0B1A33] text-left text-[#F7F1E1] shadow-[0_12px_26px_-12px_rgba(11,26,51,0.5)] ${
                    accent.borderHover
                  } ${accent.glow} ${trophiesReveal.visible ? 'is-visible' : ''}`}
                >
                  <span className={`block h-1.5 w-full ${accent.bar}`} />
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A33]/75 via-transparent to-transparent" />
                    <span
                      className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-bold shadow-sm ${accent.badgeBg}`}
                    >
                      <Trophy className="trophy-glow h-2.5 w-2.5" />
                      Title {trophy.romanNumeral}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-serif text-2xl font-bold text-[#F9CD05] tabular-nums">
                        {trophy.year}
                      </p>
                      <h3 className="mt-1 font-serif text-sm font-bold leading-snug text-[#F7F1E1] transition-colors group-hover:text-[#F9CD05] sm:text-base">
                        {trophy.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[10px] font-medium tracking-wide text-[#B6C0D1]">
                        {accent.subtitle}
                      </p>
                    </div>
                    <p className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[11px] font-semibold text-[#F9CD05]">
                      Read Story
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHORT SEASON JOURNEY PREVIEW */}
      <section className="bg-[#0B1A33] py-16 text-[#F7F1E1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#F9CD05] uppercase">
                2008–2015 &amp; 2018–2026 · 17 Active Campaigns
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#F7F1E1] md:text-4xl">
                Season Journey Preview
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('seasons')}
              className="btn-shine inline-flex shrink-0 items-center gap-2 bg-[#F9CD05] px-4 py-2.5 text-xs font-bold text-[#0B1A33]"
            >
              View All Seasons
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {seasonTeasers.map((season) => (
              <button
                key={season.year}
                type="button"
                onClick={() => onNavigate('seasons', season.year)}
                className="group border border-white/15 bg-[#102344] p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#F9CD05]"
              >
                <p className="font-mono text-[10px] font-bold text-[#F9CD05] uppercase">
                  {season.isChampion ? 'Champion' : 'Inaugural'}
                </p>
                <p className="mt-1 font-serif text-3xl font-bold text-[#F7F1E1] tabular-nums group-hover:text-[#F9CD05]">
                  {season.year}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#B6C0D1]">{season.title}</p>
                <p className="mt-3 font-mono text-[10px] text-[#F9CD05] tabular-nums">
                  {season.won}W · {season.lost}L
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED LEGENDS PREVIEW */}
      <section
        ref={legendsReveal.ref}
        className="overflow-x-hidden bg-[#F9CD05] py-16 text-[#0B1A33]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#0B1A33]/75 uppercase">
                Icons &amp; Stars of Chennai Super Kings
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#0B1A33] md:text-4xl">
                Featured Legends
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('players')}
                className="btn-shine inline-flex items-center gap-2 bg-[#0B1A33] px-4 py-2.5 text-xs font-bold text-[#F9CD05]"
              >
                <Users className="h-3.5 w-3.5" />
                Explore All Players
              </button>
            </div>
          </div>

          <div className="h-[3px] w-full bg-[#0B1A33]/15">
            <div
              className={`legends-sweep-line h-full w-full bg-[#0B1A33] ${
                legendsReveal.visible ? 'is-visible' : ''
              }`}
            />
          </div>

          <div className="mt-8 grid w-full gap-6 md:grid-cols-3">
            {LEGENDS.map((legend, index) => {
              const isSettled = Boolean(settledLegends[legend.id]);
              return (
                <div
                  key={legend.id}
                  onAnimationEnd={(e) => {
                    if (e.target !== e.currentTarget) return;
                    setSettledLegends((prev) =>
                      prev[legend.id] ? prev : { ...prev, [legend.id]: true }
                    );
                  }}
                  style={
                    !isSettled && legendsReveal.visible
                      ? { animationDelay: `${index * 160}ms` }
                      : undefined
                  }
                  className={`legend-enter-wrap flex ${
                    isSettled
                      ? 'is-settled'
                      : legendsReveal.visible
                      ? 'is-visible'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenPlayer(legend.id)}
                    className="group flex w-full flex-col overflow-hidden border-2 border-[#0B1A33] bg-[#0B1A33] text-left text-[#F7F1E1] shadow-[0_14px_30px_-14px_rgba(11,26,51,0.55)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-14px_rgba(11,26,51,0.72)]"
                  >
                    <div className="overflow-hidden">
                      <PlayerPortraitPlate
                        initials={legend.initials}
                        jerseyNumber={legend.jerseyNumber}
                        name={legend.name}
                        role={legend.nickname}
                        country={legend.country}
                        photoUrl={legend.photoUrl}
                        accent="gold"
                        aspect="aspect-[4/3]"
                        eager
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-[#F7F1E1] transition-colors group-hover:text-[#F9CD05]">
                          {legend.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#D8D3C8]">
                          {legend.milestone}
                        </p>
                        <p className="mt-2.5 font-mono text-xs text-[#F9CD05] tabular-nums">
                          {legend.cskSummaryLine}
                        </p>
                      </div>
                      <p className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-xs font-bold text-[#F9CD05]">
                        View Profile
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COMPARISON ZONE PREVIEW & 6. RECORD BOOK PREVIEW */}
      <section className="bg-[#F7F1E1] py-16 text-[#0B1A33]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* 5. Comparison Preview */}
          <div className="flex flex-col justify-between border-2 border-[#0B1A33] bg-[#0B1A33] p-7 text-[#F7F1E1]">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#F9CD05] uppercase">
                <BarChart3 className="h-4 w-4" />
                CSK Comparison Zone
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1]">
                Head-to-Head Analytics
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B6C0D1]">
                Put CSK legends, bowlers, captains, and championship seasons side by side across four interactive comparison modes.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                {['Batter vs Batter', 'Bowler vs Bowler', 'Captain vs Captain', 'Season vs Season'].map((m) => (
                  <div key={m} className="border border-white/15 bg-[#102344] px-3 py-2.5 font-mono font-semibold text-[#F9CD05]">
                    {m}
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('comparison')}
              className="btn-shine mt-6 inline-flex w-fit items-center gap-2 bg-[#F9CD05] px-5 py-3 text-xs font-extrabold text-[#0B1A33]"
            >
              Compare Players
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* 6. Record Book Preview */}
          <div className="flex flex-col justify-between border-2 border-[#0B1A33] bg-[#F9CD05] p-7 text-[#0B1A33]">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0B1A33]/80 uppercase">
                <BookOpen className="h-4 w-4" />
                The CSK Record Book
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1A33]">
                Numbers That Built a Dynasty
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 tabular-nums">
                {[
                  { label: 'Most Runs', val: '4,865', sub: 'MS Dhoni' },
                  { label: 'Most Wickets', val: '143', sub: 'R. Jadeja' },
                  { label: 'Highest Total', val: '246/5', sub: 'vs RR, 2010' },
                  { label: 'Best Bowling', val: '5/16', sub: 'R. Jadeja' },
                  { label: 'Orange Caps', val: '3', sub: 'Hayden · Hussey · Ruturaj' },
                  { label: 'Purple Caps', val: '4', sub: 'Bravo×2 · Mohit · Tahir' },
                ].map((rec) => (
                  <div key={rec.label} className="border border-[#0B1A33]/20 bg-[#F7F1E1] p-3">
                    <p className="font-serif text-2xl font-bold text-[#0B1A33]">{rec.val}</p>
                    <p className="text-[11px] font-bold text-[#0B1A33]">{rec.label}</p>
                    <p className="text-[10px] text-[#334155]">{rec.sub}</p>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('records')}
              className="btn-shine mt-6 inline-flex w-fit items-center gap-2 bg-[#0B1A33] px-5 py-3 text-xs font-extrabold text-[#F9CD05]"
            >
              View Records
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. RIVALRIES PREVIEW */}
      <section
        ref={rivalriesReveal.ref}
        className="overflow-x-hidden bg-[#0B1A33] py-16 text-[#F7F1E1]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#F9CD05] uppercase">
                <Flame className="h-3.5 w-3.5" />
                Nine Opponents · Playoff History
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#F7F1E1] md:text-4xl">
                Iconic Rivalries
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rivalries')}
              className="btn-shine inline-flex shrink-0 items-center gap-2 bg-[#F9CD05] px-4 py-2.5 text-xs font-bold text-[#0B1A33]"
            >
              Explore Rivalries
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {topRivalries.map((r, index) => {
              const isSettled = Boolean(settledRivalries[r.id]);
              return (
                <div
                  key={r.id}
                  onAnimationEnd={(e) => {
                    if (e.target !== e.currentTarget) return;
                    setSettledRivalries((prev) =>
                      prev[r.id] ? prev : { ...prev, [r.id]: true }
                    );
                  }}
                  style={
                    !isSettled && rivalriesReveal.visible
                      ? { animationDelay: `${index * 280}ms` }
                      : undefined
                  }
                  className={`rivalry-enter-wrap flex ${
                    isSettled
                      ? 'is-settled'
                      : rivalriesReveal.visible
                      ? 'is-visible'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenRivalry(r.id)}
                    className="group flex w-full flex-col overflow-hidden border border-white/15 bg-[#102344] text-left transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-[#F9CD05] hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={r.photoSrc}
                        alt={r.photoCaption}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="eager"
                        decoding="sync"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A33] via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 font-mono text-xs font-bold text-[#F9CD05]">
                        CSK vs {r.shortName}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#F7F1E1] transition-colors group-hover:text-[#F9CD05]">
                          {r.opponent}
                        </h3>
                        <p className="mt-1.5 font-mono text-xs text-[#F9CD05] tabular-nums">
                          Played {r.played} · CSK {r.cskWins}W · {r.shortName} {r.opponentWins}W
                        </p>
                      </div>
                      <p className="mt-1 text-xs text-[#B6C0D1]">
                        CSK Highest: {r.cskHighestTotal} · Finals: {r.finalsPlayed}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. MEMORIES & MOMENTS PREVIEW */}
      <section className="bg-[#F9CD05] py-16 text-[#0B1A33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0B1A33] pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#0B1A33]/75 uppercase">
                Seven Story Categories &amp; {GALLERY_PHOTOS.length} Gallery Photos
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#0B1A33] md:text-4xl">
                Memories &amp; Moments
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('memories')}
                className="btn-shine inline-flex items-center gap-2 bg-[#0B1A33] px-4 py-2.5 text-xs font-bold text-[#F9CD05]"
              >
                Explore More
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="btn-shine inline-flex items-center gap-2 border-2 border-[#0B1A33] px-4 py-2 text-xs font-bold text-[#0B1A33] hover:bg-[#0B1A33] hover:text-[#F9CD05]"
              >
                Open Gallery
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FEATURED_MEMORIES.map((mem) => (
              <button
                key={mem.title}
                type="button"
                onClick={() => onNavigate('memories')}
                className="group overflow-hidden border-2 border-[#0B1A33] bg-[#0B1A33] text-left text-[#F7F1E1] transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img src={mem.src} alt={mem.title} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[11px] font-bold text-[#F9CD05]">{mem.year} · {mem.category}</p>
                  <h3 className="mt-1 font-serif text-xl font-bold group-hover:text-[#F9CD05]">{mem.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6C0D1]">{mem.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GREATEST XI PREVIEW */}
      <section className="bg-[#F7F1E1] py-16 text-[#0B1A33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between border-2 border-[#0B1A33] bg-[#0B1A33] p-7 text-[#F7F1E1] sm:p-9">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#F9CD05] uppercase">
                  <Shield className="h-4 w-4" />
                  Interactive Ground Oval Formation
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1] md:text-4xl">
                  Greatest CSK Playing XI
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B6C0D1]">
                  Inspect the all-time fan-selected yellow XI on an interactive cricket oval, switch the captain, and explore the 12th Man and Impact Player.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('greatest-xi')}
                className="btn-shine inline-flex w-fit shrink-0 items-center gap-2 bg-[#F9CD05] px-5 py-3 text-xs font-extrabold text-[#0B1A33] hover:bg-[#FFE159]"
              >
                Explore Greatest XI
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {xiPreview.map((slot) => (
                <div key={slot.playerId} className="border border-white/15 bg-[#102344] px-3.5 py-2.5 text-xs">
                  <span className="font-mono font-bold text-[#F9CD05]">#{slot.jerseyNumber}</span>{' '}
                  <span className="font-semibold text-[#F7F1E1]">{slot.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
