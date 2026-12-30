import React from 'react';
import { Award, Shield, Trophy } from 'lucide-react';
import { LEGACY_CHAPTERS } from '../data/archive';
import { ARCHIVE_META, CSK_PHOTOS } from '../data/assets';

export const LegacyView: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  return (
    <section className={`${embedded ? 'py-16 md:py-20' : 'min-h-screen py-14'} bg-[#F7F1E1] text-[#0B1A33]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b-2 border-[#0B1A33] pb-6">
          <p className="font-mono text-xs font-bold tracking-wider text-[#8A6500] uppercase">
            Franchise Achievements & Identity · 2008–2026
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1A33] md:text-5xl">
            THE YELLOW LEGACY
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#334155]">
            Tangible milestones that define Chennai Super Kings: five IPL titles, ten final appearances, twelve playoff qualifications, seven Orange/Purple Caps, and the unbreakable bond between Chepauk and the Yellow Army.
          </p>
        </div>

        {/* Visual Tangible Milestones Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Trophy className="h-5 w-5" />, value: '5', label: 'IPL Championships', sub: '2010 · 2011 · 2018 · 2021 · 2023' },
            { icon: <Shield className="h-5 w-5" />, value: '10', label: 'IPL Finals Played', sub: 'Most in league history (5 Won · 5 RU)' },
            { icon: <Award className="h-5 w-5" />, value: '3 / 4', label: 'Orange / Purple Caps', sub: 'Hayden · Hussey · Gaikwad / Bravo (2) · Mohit · Tahir' },
            { icon: <Trophy className="h-5 w-5" />, value: '131', label: 'Wins Under MS Dhoni', sub: '219 Matches Captained · 59.82% Win Rate' },
          ].map((item) => (
            <div key={item.label} className="border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-[#F7F1E1]">
              <div className="text-[#F9CD05]">{item.icon}</div>
              <p className="mt-3 font-serif text-4xl font-bold text-[#F9CD05] tabular-nums">{item.value}</p>
              <p className="mt-1 text-sm font-bold text-[#F7F1E1]">{item.label}</p>
              <p className="mt-1 text-xs text-[#B6C0D1]">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Dual authentic photos */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <figure className="overflow-hidden border-2 border-[#0B1A33] bg-[#0B1A33]">
            <img
              src={CSK_PHOTOS.champions2023Confetti}
              alt="CSK celebrating five IPL championships under golden confetti"
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="p-3 text-xs text-[#D8D3C8]">
              Five IPL Championships — Stephen Fleming, Dwayne Bravo, Ravindra Jadeja, and the 2023 squad under golden confetti.
            </figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-[#0B1A33] bg-[#0B1A33]">
            <img
              src={CSK_PHOTOS.yellowArmyChepauk}
              alt="Yellow Army at Chepauk unfurling Every Whistle Counts banner"
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="p-3 text-xs text-[#D8D3C8]">
              Fortress Chepauk — the Yellow Army driving CSK through seventeen participating IPL seasons.
            </figcaption>
          </figure>
        </div>

        {/* Four focused chapters */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {LEGACY_CHAPTERS.map((ch) => (
            <article key={ch.index} className="border-2 border-[#0B1A33] bg-white p-6">
              <p className="font-mono text-xs font-bold text-[#8A6500] tabular-nums">MILESTONE {ch.index}</p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#0B1A33]">{ch.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">{ch.body}</p>
            </article>
          ))}
        </div>

        {/* Distinct competition separation note */}
        <div className="mt-8 border-2 border-[#0B1A33] bg-[#F9CD05] p-5 text-xs text-[#0B1A33]">
          <p className="font-mono font-bold uppercase">Competition Separation Note</p>
          <p className="mt-1.5 leading-relaxed">
            <strong>IPL:</strong> 5 Titles (2010, 2011, 2018, 2021, 2023) · 5 Runners-Up (2008, 2012, 2013, 2015, 2019) · 12 Playoffs across 17 active seasons.{' '}
            <strong>Separate Non-IPL Honour:</strong> 2 Champions League T20 titles (2010, 2014) — kept distinct from IPL records.
          </p>
        </div>
      </div>
    </section>
  );
};

export const AboutBanner: React.FC = () => (
  <section id="about-website" className="bg-[#F7F1E1] py-14 text-[#0B1A33]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="border-2 border-[#0B1A33] bg-white p-6 md:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#8A6500]">
          About the Website · Independent Unofficial Platform
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B1A33] md:text-3xl">
          About CSK FANPAGE
        </h2>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#334155]">
          <strong>CSK FANPAGE</strong> is an independent, unofficial fan-made website created for Chennai Super Kings supporters. It brings together verified CSK statistics, records, player profiles, season archives, head-to-head comparisons, rivalries, memorable moments, a curated photo gallery, and a digital Whistle Podu fan card generator. This website is{' '}
          <strong>not affiliated with, endorsed by, or officially connected to</strong> Chennai Super Kings Cricket Limited, the Indian Premier League (IPL), or the Board of Control for Cricket in India (BCCI). All team names, player names, and relevant trademarks belong to their respective owners.
        </p>
      </div>
    </div>
  </section>
);

export const AboutView: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7F1E1] py-14 text-[#0B1A33]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-bold text-[#8A6500]">Colophon · Transparency & Verification</p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B1A33] md:text-5xl">
          About CSK FANPAGE
        </h1>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-[#334155]">
          <p>
            <strong className="text-[#0B1A33]">CSK FANPAGE</strong> is an independent, unofficial fan-made website created for Chennai Super Kings supporters — featuring CSK statistics, records, player profiles, comparisons, rivalries, memories, Greatest XI, kit evolution, gallery, and personalized digital fan cards.
          </p>
          <p>
            This platform is <strong className="text-[#0B1A33]">not affiliated with, sponsored by, or endorsed by</strong> Chennai Super Kings Cricket Limited, the Indian Premier League (IPL), or the Board of Control for Cricket in India (BCCI). Team names, player names, and trademarks belong to their respective owners.
          </p>
        </div>

        <section className="mt-10 border-t-2 border-[#0B1A33] pt-8">
          <h2 className="font-serif text-2xl font-bold text-[#0B1A33]">
            Historical Data Sources & Verification
          </h2>
          <p className="mt-2 font-mono text-xs font-bold text-[#8A6500] tabular-nums">
            Last verified: {ARCHIVE_META.lastVerified} · Coverage: {ARCHIVE_META.coverageSpan}
          </p>
          <ul className="mt-4 divide-y divide-[#0B1A33]/15 border-y border-[#0B1A33]/25 bg-white text-sm text-[#0B1A33]">
            {ARCHIVE_META.sources.map((src) => (
              <li key={src} className="px-4 py-3">{src}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-[#475569]">
            Accuracy policy: CSK-only IPL stats are strictly separated from overall IPL totals and prior/interim franchises. Unavailable secondary figures are displayed as “—” rather than guessed or fabricated. The Season Journey displays only CSK’s 17 participating IPL seasons (2008–2015 and 2018–2026).
          </p>
        </section>

        <section className="mt-10 border-t-2 border-[#0B1A33] pt-8">
          <h2 className="font-serif text-2xl font-bold text-[#0B1A33]">Media & Image Attribution</h2>
          <ul className="mt-4 space-y-3 border-2 border-[#0B1A33] bg-[#0B1A33] p-5 text-xs text-[#D8D3C8]">
            <li>
              <span className="font-mono font-bold text-[#F9CD05]">Authentic CSK Photographs (54 Unique Photos): </span>
              Extracted directly from the user-supplied CSK PDF archives spanning championship trophies, player portraits, batting classics, bowling spells, Chepauk fortress, and the Yellow Army.
            </li>
            <li>
              <span className="font-mono font-bold text-[#F9CD05]">Player Archive Fallback Plates: </span>
              Custom typographic archival plates displaying verified jersey numbers, initials, roles, and seasons where individual portrait files are unavailable.
            </li>
            <li>
              <span className="font-mono font-bold text-[#F9CD05]">Jersey Evolution Vectors: </span>
              Original vector illustrations mapping verified CSK match-kit colours, sponsors, camo shoulders (2021+), and star progression across all 17 participating seasons.
            </li>
          </ul>
        </section>

        <section className="mt-10 border-t-2 border-[#0B1A33] pt-8">
          <h2 className="font-serif text-2xl font-bold text-[#0B1A33]">Developer & Privacy Information</h2>
          <div className="mt-4 border-2 border-[#0B1A33] bg-white p-5 text-sm leading-relaxed text-[#334155]">
            <p>
              <strong className="text-[#0B1A33]">Developer:</strong> Saksham Dewangan — built with passion for the Yellow Army. Connect via the LinkedIn and Instagram buttons in the website footer.
            </p>
            <p className="mt-3 text-xs text-[#475569]">
              <strong>Privacy Note:</strong> CSK FANPAGE does not require accounts, emails, phone numbers, or payments. Your personalized Whistle Podu Fan Card ID and Greatest XI captain preference are stored locally in your browser via <code className="font-mono">localStorage</code> and are never uploaded to an external server.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
