import React, { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const ClosingTaglineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (prefersReducedMotion()) return true;
    return typeof IntersectionObserver === 'undefined';
  });
  const [settled, setSettled] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const node = sectionRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      setVisible(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -16px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      aria-label="Closing tagline"
      className="relative overflow-hidden border-t-4 border-[#F9CD05] bg-[#071226] px-4 py-14 text-center sm:px-6 sm:py-16 lg:py-20"
    >
      {/* Subtle golden spotlight backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_75%_at_50%_55%,rgba(249,205,5,0.16),rgba(11,26,51,0.08)_52%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-6 h-px max-w-xs bg-gradient-to-r from-transparent via-[#F9CD05]/70 to-transparent"
      />

      <div
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setSettled(true);
        }}
        className={`closing-tagline-reveal relative mx-auto max-w-4xl ${
          settled ? 'is-settled' : visible ? 'is-visible' : ''
        }`}
      >
        <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#FFE885]/85 uppercase sm:text-xs">
          Est. 2008 · M. A. Chidambaram Stadium · Chennai
        </p>
        <h2 className="closing-glow-text mt-3 font-serif text-3xl font-bold leading-tight tracking-wide sm:text-4xl md:text-5xl">
          WHISTLE PODU. FOREVER CSK.
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#F9CD05] to-transparent"
        />
      </div>
    </section>
  );
};
