import React, { useState } from 'react';
import { Maximize2, Trophy, ShieldAlert, X } from 'lucide-react';
import { JerseyKit, SeasonData } from '../data/types';

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  caption: string;
  src?: string;
  alt?: string;
  kind: 'image' | 'jersey' | 'season';
  jersey?: JerseyKit;
  season?: SeasonData;
}

export const ArchivalImage: React.FC<{
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClassName?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  onExpand?: () => void;
  showEditorialNote?: boolean;
}> = ({
  src,
  alt,
  caption,
  className = '',
  aspectClassName = 'aspect-video',
  imgClassName = 'object-center',
  loading = 'lazy',
  onExpand,
  showEditorialNote = true,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`group relative overflow-hidden bg-[#0F1B33] ${className}`}>
      <div className={`relative w-full ${aspectClassName} overflow-hidden`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imgClassName}`}
            loading={loading}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1B33] via-[#121824] to-[#091121] p-6 text-center">
            <Trophy className="mb-3 h-8 w-8 text-[#C9A227]/70" />
            <p className="font-serif text-lg text-[#F4EFE6]">{alt}</p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17]/75 via-transparent to-transparent" />
        {onExpand && !failed && (
          <button
            type="button"
            onClick={onExpand}
            aria-label={`Inspect ${alt}`}
            className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center bg-[#0B0F17]/80 text-[#F4EFE6] backdrop-blur-sm transition-colors hover:bg-[#F9CD05] hover:text-[#0B0F17]"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        )}
      </div>
      {caption && showEditorialNote && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#9AA3B2]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export const SeasonCoverPlate: React.FC<{
  season: SeasonData;
  compact?: boolean;
}> = ({ season, compact = false }) => {
  const isChamp = Boolean(season.isChampion);
  const isSuspended = Boolean(season.suspended);

  const bgGradient = isSuspended
    ? 'from-[#161920] via-[#111318] to-[#0C0E12]'
    : isChamp
    ? 'from-[#2A2208] via-[#131B2E] to-[#091121]'
    : season.accentTone === 'amber'
    ? 'from-[#231D0F] via-[#111827] to-[#0A0F1A]'
    : season.accentTone === 'navy'
    ? 'from-[#102142] via-[#0F1829] to-[#090E19]'
    : 'from-[#171C26] via-[#11151E] to-[#0A0D13]';

  const ringColor = isSuspended
    ? 'border-[#333945]'
    : isChamp
    ? 'border-[#F9CD05]/60'
    : 'border-[#C9A227]/30';

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${bgGradient} ${
        compact ? 'aspect-[4/3] p-4' : 'aspect-[4/5] p-5'
      } border border-white/10`}
    >
      {/* Subtle geometric museum linework */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 300 360"
        fill="none"
      >
        <circle
          cx="150"
          cy="170"
          r="98"
          stroke={isSuspended ? '#64748B' : '#F9CD05'}
          strokeWidth="1"
          strokeDasharray={isSuspended ? '4 6' : undefined}
        />
        <line x1="24" y1="28" x2="276" y2="28" stroke="#C9A227" strokeWidth="0.6" />
        <line x1="24" y1="332" x2="276" y2="332" stroke="#C9A227" strokeWidth="0.6" />
        {isChamp && <circle cx="150" cy="170" r="118" stroke="#F9CD05" strokeWidth="0.6" />}
      </svg>

      {/* Top metadata line — unboxed clean text */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#9AA3B2] tabular-nums">
        <span>{isSuspended ? 'Suspended' : season.era}</span>
        {isChamp ? (
          <span className="inline-flex items-center gap-1 text-[#F9CD05]">
            <Trophy className="h-3.5 w-3.5" />
            Champion
          </span>
        ) : season.isRunnerUp ? (
          <span className="text-[#E6C86E]">Finalist</span>
        ) : isSuspended ? (
          <ShieldAlert className="h-3.5 w-3.5 text-[#64748B]" />
        ) : (
          <span>{season.leaguePosition.split(' ')[0]}</span>
        )}
      </div>

      {/* Center monumental year */}
      <div className={`relative z-10 my-auto flex flex-col items-start border-y ${ringColor} py-5`}>
        <span
          className={`font-serif font-semibold leading-none tracking-tight tabular-nums ${
            compact ? 'text-4xl' : 'text-5xl lg:text-6xl'
          } ${isSuspended ? 'text-[#8B93A3]' : isChamp ? 'text-[#F9CD05]' : 'text-[#F4EFE6]'}`}
        >
          {season.year}
        </span>
        <span className="mt-2 font-serif text-sm italic text-[#F4EFE6]/90">
          {season.title}
        </span>
      </div>

      {/* Bottom caption line */}
      <div className="relative z-10 flex items-center justify-between text-xs text-[#9AA3B2] tabular-nums">
        <span className="truncate pr-2">
          {isSuspended ? 'No CSK Fixtures' : `${season.won}W · ${season.lost}L`}
        </span>
        <span className="shrink-0 font-mono text-[11px] text-[#C9A227]">
          {isSuspended ? 'Hiatus' : 'Open Plate'}
        </span>
      </div>
    </div>
  );
};

export const PlayerPortraitPlate: React.FC<{
  initials: string;
  jerseyNumber: string;
  name: string;
  role: string;
  country?: string;
  accent?: 'gold' | 'navy' | 'slate';
  aspect?: string;
  photoUrl?: string;
  eager?: boolean;
}> = ({ initials, jerseyNumber, name, role, country, accent = 'navy', aspect = 'aspect-[4/5]', photoUrl, eager = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (photoUrl && !imgFailed) {
    return (
      <div className={`relative w-full overflow-hidden border border-[#F9CD05]/30 bg-[#0B1A33] ${aspect}`}>
        <img
          src={photoUrl}
          alt={name}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1A33]/90 via-transparent to-[#0B1A33]/35" />
        <div className="absolute inset-x-3 top-2.5 flex items-center justify-between font-mono text-[10px] font-bold">
          <span className="bg-[#0B1A33]/80 px-2 py-0.5 text-[#F7F1E1] backdrop-blur-xs">
            {country || 'CSK'}
          </span>
          <span className="bg-[#F9CD05] px-2 py-0.5 text-[#0B1A33] tabular-nums">
            #{jerseyNumber}
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[11px] font-semibold text-[#F7F1E1]">
          <span className="truncate pr-2">{role}</span>
          <span className="shrink-0 font-mono text-[10px] text-[#F9CD05]">CSK</span>
        </div>
      </div>
    );
  }

  const palette =
    accent === 'gold'
      ? 'from-[#2A2208] via-[#131C30] to-[#0A0F1A] border-[#F9CD05]/40'
      : accent === 'slate'
      ? 'from-[#1B2230] via-[#121824] to-[#0B0F17] border-white/10'
      : 'from-[#0F1E3B] via-[#101929] to-[#090E18] border-[#C9A227]/25';

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden border bg-gradient-to-br p-5 ${palette} ${aspect}`}
    >
      {/* Subtle architectural frame lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
        viewBox="0 0 240 300"
        fill="none"
      >
        <circle cx="120" cy="140" r="76" stroke="#C9A227" strokeWidth="0.9" />
        <line x1="20" y1="20" x2="40" y2="20" stroke="#F9CD05" strokeWidth="1.5" />
        <line x1="20" y1="20" x2="20" y2="40" stroke="#F9CD05" strokeWidth="1.5" />
        <line x1="220" y1="280" x2="200" y2="280" stroke="#F9CD05" strokeWidth="1.5" />
        <line x1="220" y1="280" x2="220" y2="260" stroke="#F9CD05" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9AA3B2]">
        <span>{country || 'Archival Plate'}</span>
        <span className="text-[#F9CD05] tabular-nums">No. {jerseyNumber}</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <span className="font-serif text-5xl font-semibold tracking-tight text-[#F4EFE6] md:text-6xl">
          {initials}
        </span>
        <span className="mt-2 h-px w-10 bg-[#C9A227]/60" aria-hidden="true" />
        <span className="mt-2 text-xs text-[#9AA3B2]">{role}</span>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#9AA3B2]">
        <span className="truncate pr-2 font-medium text-[#F4EFE6]">{name}</span>
        <span className="shrink-0 font-mono text-[10px] text-[#C9A227]">CSK</span>
      </div>
    </div>
  );
};

export const JerseyIllustration: React.FC<{
  kit: JerseyKit;
  size?: 'sm' | 'lg';
}> = ({ kit, size = 'sm' }) => {
  const isLg = size === 'lg';
  const suspended = Boolean(kit.suspended);

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden border border-white/10 bg-gradient-to-b from-[#141D2F] to-[#0A0F18] ${
        isLg ? 'p-10' : 'p-5'
      }`}
    >
      <svg
        viewBox="0 0 220 230"
        className={isLg ? 'h-80 w-72' : 'h-48 w-44'}
        role="img"
        aria-label={`CSK ${kit.year} ${kit.kitType} illustration`}
      >
        <defs>
          <pattern id={`camo-${kit.year}-${size}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#0E2452" />
            <rect x="0" y="0" width="6" height="5" fill="#1E3A5F" />
            <rect x="7" y="4" width="7" height="5" fill="#162D4D" />
            <rect x="2" y="10" width="8" height="4" fill="#3B4D6B" />
          </pattern>
        </defs>

        {/* Jersey shadow */}
        <ellipse cx="110" cy="218" rx="60" ry="6" fill="#000000" opacity="0.4" />

        {/* Left sleeve */}
        <path
          d="M58 46 L16 74 L30 112 L58 98 Z"
          fill={kit.hasCamoShoulders ? `url(#camo-${kit.year}-${size})` : kit.primaryColor}
          stroke={kit.accentColor}
          strokeWidth="1.5"
        />
        {/* Right sleeve */}
        <path
          d="M162 46 L204 74 L190 112 L162 98 Z"
          fill={kit.hasCamoShoulders ? `url(#camo-${kit.year}-${size})` : kit.primaryColor}
          stroke={kit.accentColor}
          strokeWidth="1.5"
        />

        {/* Sleeve cuff trim */}
        <path d="M18 79 L32 108" stroke={kit.accentColor} strokeWidth="4" strokeLinecap="round" />
        <path d="M202 79 L188 108" stroke={kit.accentColor} strokeWidth="4" strokeLinecap="round" />

        {/* Main torso */}
        <path
          d="M78 30 L58 46 L58 205 L162 205 L162 46 L142 30 Q110 46 78 30 Z"
          fill={kit.primaryColor}
          stroke={kit.accentColor}
          strokeWidth="1.5"
        />

        {/* Side stripes */}
        {kit.hasSideStripes && !suspended && (
          <>
            <path d="M58 98 L72 110 L69 205 L58 205 Z" fill={kit.accentColor} opacity="0.92" />
            <path d="M162 98 L148 110 L151 205 L162 205 Z" fill={kit.accentColor} opacity="0.92" />
          </>
        )}

        {/* Camo shoulder yoke */}
        {kit.hasCamoShoulders && !suspended && (
          <>
            <path d="M58 46 L82 32 L92 56 L58 76 Z" fill={`url(#camo-${kit.year}-${size})`} />
            <path d="M162 46 L138 32 L128 56 L162 76 Z" fill={`url(#camo-${kit.year}-${size})`} />
          </>
        )}

        {/* Collar */}
        <path
          d="M78 30 Q110 56 142 30 Q110 42 78 30 Z"
          fill={kit.collarColor}
          stroke="#090D16"
          strokeWidth="1"
        />

        {/* Championship Stars above chest crest */}
        {kit.starsAboveCrest > 0 && (
          <g transform="translate(132, 74)">
            {Array.from({ length: kit.starsAboveCrest }).map((_, i) => {
              const x = (i - (kit.starsAboveCrest - 1) / 2) * 8;
              return (
                <circle key={i} cx={x} cy={0} r="2.6" fill="#0E2452" />
              );
            })}
          </g>
        )}

        {/* Minimalist Lion Crest Shield */}
        {!suspended && (
          <g transform="translate(122, 80)">
            <rect width="20" height="22" rx="4" fill="#0E2452" opacity="0.9" />
            <circle cx="10" cy="11" r="5" fill="#F9CD05" />
          </g>
        )}

        {/* Sponsor Text */}
        <text
          x="110"
          y="136"
          textAnchor="middle"
          fill={suspended ? '#9CA3AF' : '#0E2452'}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize={kit.mainSponsor.length > 9 ? '11' : '14'}
          letterSpacing="0.8"
        >
          {suspended ? 'SUSPENDED' : kit.mainSponsor}
        </text>

        {/* Year badge below sponsor */}
        <text
          x="110"
          y="168"
          textAnchor="middle"
          fill={suspended ? '#6B7280' : '#0E2452'}
          opacity={suspended ? 0.9 : 0.65}
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          fontSize="11"
        >
          {kit.year}
        </text>

        {suspended && (
          <line x1="66" y1="60" x2="154" y2="188" stroke="#64748B" strokeWidth="2" strokeDasharray="5 5" />
        )}
      </svg>
    </div>
  );
};

export const LightboxModal: React.FC<{
  payload: LightboxPayload | null;
  onClose: () => void;
}> = ({ payload, onClose }) => {
  if (!payload) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06090F]/92 p-4 backdrop-blur-md md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={payload.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#121824] p-5 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            {payload.subtitle && (
              <p className="text-xs font-mono text-[#C9A227]">{payload.subtitle}</p>
            )}
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F4EFE6]">
              {payload.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-[#F4EFE6] transition-colors hover:border-[#F9CD05] hover:text-[#F9CD05]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {payload.kind === 'image' && payload.src && (
          <img
            src={payload.src}
            alt={payload.alt || payload.title}
            referrerPolicy="no-referrer"
            className="max-h-[60vh] w-full object-cover"
          />
        )}

        {payload.kind === 'jersey' && payload.jersey && (
          <JerseyIllustration kit={payload.jersey} size="lg" />
        )}

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#9AA3B2]">
          {payload.caption}
        </p>
      </div>
    </div>
  );
};
