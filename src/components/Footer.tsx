import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { ARCHIVE_META } from '../data/assets';
import { PageId } from '../data/types';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/saksham-dewangan-4aabb63b5?utm_source=share_via&utm_content=profile&utm_medium=member_android';
const INSTAGRAM_URL =
  'https://www.instagram.com/saksham6564180?igsh=MXdleGxiYzlmZWI1NA==';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17V10.09H6.04V17H8.34ZM7.19 9.15A1.33 1.33 0 1 0 7.19 6.49A1.33 1.33 0 1 0 7.19 9.15ZM18 17V13.21C18 11.18 16.92 10.23 15.47 10.23C14.3 10.23 13.78 10.87 13.49 11.33V10.39H11.2C11.23 11.04 11.2 17 11.2 17H13.49V13.3C13.49 13.1 13.5 12.9 13.56 12.76C13.72 12.36 14.08 11.95 14.69 11.95C15.49 11.95 15.81 12.56 15.81 13.45V17H18Z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Footer: React.FC<{
  onNavigate: (page: PageId) => void;
}> = ({ onNavigate }) => {
  return (
    <footer className="border-t-2 border-[#F9CD05]/40 bg-[#0B1A33] text-[#F7F1E1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Developer & Passion Highlight Block */}
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold tracking-widest text-[#F9CD05] uppercase">
              Built with Passion for the Yellow Army
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#F7F1E1]">
              CSK FANPAGE
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B6C0D1]">
              CSK FANPAGE is an independent fan-made project created to celebrate Chennai Super Kings, its players, unforgettable performances, and the Yellow Army.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#B6C0D1]/80">
              Coverage: {ARCHIVE_META.coverageSpan} · Last verified {ARCHIVE_META.lastVerified}
            </p>
          </div>

          {/* Developer Contact Section */}
          <div id="developer-contact" className="lg:col-span-4">
            <div className="border-2 border-[#F9CD05]/45 bg-[#102344] p-5">
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#F9CD05] uppercase">
                Creator &amp; Developer
              </p>
              <p className="mt-1.5 font-serif text-2xl font-bold text-[#F7F1E1]">
                Saksham Dewangan
              </p>
              <p className="mt-1 text-xs text-[#B6C0D1]">
                Developer: Saksham Dewangan · Connect on social profiles below.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saksham Dewangan on LinkedIn (opens in a new tab)"
                  className="btn-shine inline-flex items-center gap-2 bg-[#0A66C2] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#084e96]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saksham Dewangan on Instagram (opens in a new tab)"
                  className="btn-shine inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] px-4 py-2.5 text-xs font-bold text-white shadow-sm"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Instagram
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-bold text-[#F9CD05] uppercase">
              Quick Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#D8D3C8]">
              <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-[#F9CD05]">Home</button></li>
              <li><button type="button" onClick={() => onNavigate('seasons')} className="hover:text-[#F9CD05]">Seasons</button></li>
              <li><button type="button" onClick={() => onNavigate('players')} className="hover:text-[#F9CD05]">Players</button></li>
              <li><button type="button" onClick={() => onNavigate('records')} className="hover:text-[#F9CD05]">Records</button></li>
              <li><button type="button" onClick={() => onNavigate('rivalries')} className="hover:text-[#F9CD05]">Rivalries</button></li>
              <li><button type="button" onClick={() => onNavigate('gallery')} className="hover:text-[#F9CD05]">Gallery</button></li>
              <li><button type="button" onClick={() => onNavigate('about')} className="hover:text-[#F9CD05]">About</button></li>
              <li><button type="button" onClick={() => onNavigate('about')} className="hover:text-[#F9CD05]">Privacy</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Official Disclaimer */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs text-[#B6C0D1]">
            <p>
              © {new Date().getFullYear()} CSK FANPAGE · Developed by <strong className="text-[#F7F1E1]">Saksham Dewangan</strong>.
            </p>
            <p className="text-[11px] text-[#B6C0D1]/80">
              Disclaimer: Independent, unofficial fan-made website. Not affiliated with, endorsed by, or officially connected to Chennai Super Kings, IPL, or BCCI. Fan cards are stored locally in your browser only — no accounts or personal data collected.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn-shine inline-flex shrink-0 items-center gap-2 bg-[#F9CD05] px-4 py-2.5 text-xs font-bold text-[#0B1A33] hover:bg-[#FFE159]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};
