import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Volume2, VolumeX } from 'lucide-react';

const SESSION_KEY = 'csk_intro_seen_v1';
const INTRO_VIDEO_SRC = '/assets/csk-intro-web.mp4';
const FULL_TRANSITION_MS = 2200;
const SKIP_TRANSITION_MS = 950;
const AUDIO_FADE_MS = 220;

type IntroPhase = 'playing' | 'ending' | 'skipping';

function shouldSkipIntroImmediately(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (window.sessionStorage.getItem(SESSION_KEY) === '1') return true;
  } catch {
    // ignore storage errors
  }
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    return true;
  }
  return false;
}

const IntroVideoOverlayInner: React.FC = () => {
  const [mounted, setMounted] = useState<boolean>(() => !shouldSkipIntroImmediately());
  const [phase, setPhase] = useState<IntroPhase>('playing');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showSoundPrompt, setShowSoundPrompt] = useState<boolean>(false);
  const [needsPlayClick, setNeedsPlayClick] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const phaseRef = useRef<IntroPhase>('playing');
  const unmountTimerRef = useRef<number | null>(null);
  const audioFadeRef = useRef<number | null>(null);

  const markSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  const clearTimers = useCallback(() => {
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
    if (audioFadeRef.current !== null) {
      window.clearInterval(audioFadeRef.current);
      audioFadeRef.current = null;
    }
  }, []);

  const stopAudioAndRelease = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    try {
      video.pause();
      video.muted = true;
    } catch {
      // ignore pause errors
    }
  }, []);

  // Natural ending: keep final video frame frozen & visible, let audio finish naturally,
  // then run the unified 2.2s darken -> golden glow -> homepage emergence sequence.
  const handleNaturalEnd = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    phaseRef.current = 'ending';
    markSeen();
    setPhase('ending');

    unmountTimerRef.current = window.setTimeout(() => {
      stopAudioAndRelease(videoRef.current);
      setMounted(false);
    }, FULL_TRANSITION_MS + 60);
  }, [markSeen, stopAudioAndRelease]);

  // Error fallback: exit cleanly so visitors are never stuck.
  const handleVideoError = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    phaseRef.current = 'skipping';
    markSeen();
    setPhase('skipping');
    stopAudioAndRelease(videoRef.current);

    unmountTimerRef.current = window.setTimeout(() => {
      setMounted(false);
    }, SKIP_TRANSITION_MS + 60);
  }, [markSeen, stopAudioAndRelease]);

  // Skip Intro: softly fade out audio (no harsh click), pause video, and run the shorter
  // 950ms version of the exact same smooth lighting transition.
  const handleSkip = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    phaseRef.current = 'skipping';
    markSeen();
    setPhase('skipping');

    const video = videoRef.current;
    if (video) {
      if (video.muted || video.paused || video.volume <= 0.02) {
        stopAudioAndRelease(video);
      } else {
        const startVol = video.volume;
        const startTime = performance.now();
        audioFadeRef.current = window.setInterval(() => {
          const elapsed = performance.now() - startTime;
          const progress = Math.min(1, elapsed / AUDIO_FADE_MS);
          video.volume = Math.max(0, startVol * (1 - progress));
          if (progress >= 1) {
            if (audioFadeRef.current !== null) {
              window.clearInterval(audioFadeRef.current);
              audioFadeRef.current = null;
            }
            stopAudioAndRelease(video);
          }
        }, 20);
      }
    }

    unmountTimerRef.current = window.setTimeout(() => {
      stopAudioAndRelease(videoRef.current);
      setMounted(false);
    }, SKIP_TRANSITION_MS + 60);
  }, [markSeen, stopAudioAndRelease]);

  // Lock body scroll while intro overlay is mounted
  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mounted]);

  // Cleanup timers on unmount and ensure video is stopped
  useEffect(() => {
    return () => {
      clearTimers();
      stopAudioAndRelease(videoRef.current);
    };
  }, [clearTimers, stopAudioAndRelease]);

  // Attempt unmuted autoplay first; gracefully fall back to muted autoplay + sound button
  useEffect(() => {
    if (!mounted) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const startPlayback = async () => {
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
        if (!cancelled) {
          setIsMuted(false);
          setShowSoundPrompt(false);
          setNeedsPlayClick(false);
        }
      } catch {
        if (cancelled) return;
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsMuted(true);
            setShowSoundPrompt(true);
            setNeedsPlayClick(false);
          }
        } catch {
          if (!cancelled) {
            setIsMuted(false);
            setShowSoundPrompt(false);
            setNeedsPlayClick(true);
          }
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, [mounted]);

  // Keyboard Escape support to skip intro smoothly
  useEffect(() => {
    if (!mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mounted, handleSkip]);

  const handleToggleMute = async () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setShowSoundPrompt(false);
      video.volume = 1;
      try {
        await video.play();
      } catch {
        // ignore if already playing or blocked
      }
    }
  };

  const handleEnterWithSound = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.muted = false;
      video.volume = 1;
      await video.play();
      setIsMuted(false);
      setShowSoundPrompt(false);
      setNeedsPlayClick(false);
    } catch {
      // keep controls available
    }
  };

  if (!mounted) return null;

  const isTransitioning = phase !== 'playing';
  const durationClass = phase === 'skipping' ? 'intro-dur-skip' : 'intro-dur-full';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CSK FANPAGE Cinematic Intro"
      className={`fixed inset-0 z-[100] overflow-hidden ${durationClass} ${
        isTransitioning ? 'intro-transition-active pointer-events-none' : ''
      }`}
    >
      {/* Layer 1: Video frame + matching deep navy backing (stays frozen & sharp until veiled) */}
      <div className="intro-video-stage absolute inset-0 bg-[#0B1A33]">
        <video
          ref={videoRef}
          src={INTRO_VIDEO_SRC}
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onEnded={handleNaturalEnd}
          onError={handleVideoError}
          className="h-full w-full object-cover"
        />

        {/* Subtle static gradients solely for control legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent"
        />
      </div>

      {/* Layer 2: Gradual soft dark atmospheric veil that lifts to reveal the homepage */}
      <div
        aria-hidden="true"
        className="intro-dark-veil pointer-events-none absolute inset-0 bg-[#081326] opacity-0"
      />

      {/* Layer 3: Gentle golden-yellow stadium light glow blooming smoothly over the veil */}
      <div
        aria-hidden="true"
        className="intro-golden-orb pointer-events-none absolute -inset-[20%] opacity-0"
      />

      {/* Controls — gently fade away as soon as transition starts */}
      <div
        className={`transition-opacity duration-300 ease-out ${
          isTransitioning ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {/* Always-visible minimal Skip Intro button (top-right) */}
        <button
          type="button"
          onClick={handleSkip}
          className="fixed top-5 right-5 z-10 inline-flex items-center gap-2 border border-[#F9CD05]/65 bg-[#0B1A33]/80 px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#F9CD05] uppercase transition-colors hover:bg-[#F9CD05] hover:text-[#0B1A33] sm:top-6 sm:right-6"
        >
          Skip Intro
          <ArrowRight className="h-3.5 w-3.5" />
        </button>

        {/* Persistent Mute / Unmute toggle (bottom-left) */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
          className="fixed bottom-5 left-5 z-10 inline-flex items-center gap-2 border border-white/30 bg-[#0B1A33]/75 px-3.5 py-2 font-mono text-[11px] font-bold tracking-wider text-[#F7F1E1] uppercase transition-colors hover:border-[#F9CD05] hover:text-[#F9CD05] sm:bottom-6 sm:left-6"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#F9CD05]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#F9CD05]" />
          )}
          {isMuted ? 'Unmute' : 'Mute'}
        </button>

        {/* Prominent Enter With Sound button if unmuted autoplay was blocked */}
        {showSoundPrompt && isMuted && !needsPlayClick && (
          <button
            type="button"
            onClick={handleEnterWithSound}
            className="fixed bottom-5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 border border-[#F9CD05] bg-[#0B1A33]/90 px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[#F9CD05] uppercase shadow-xl transition-colors hover:bg-[#F9CD05] hover:text-[#0B1A33] sm:bottom-6"
          >
            <Volume2 className="h-4 w-4" />
            Enter with Sound
          </button>
        )}

        {/* Clean play trigger fallback if browser blocked all autoplay */}
        {needsPlayClick && (
          <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/45">
            <button
              type="button"
              onClick={handleEnterWithSound}
              className="inline-flex items-center gap-2.5 border-2 border-[#F9CD05] bg-[#0B1A33]/92 px-6 py-3.5 font-mono text-sm font-bold tracking-wider text-[#F9CD05] uppercase shadow-2xl transition-colors hover:bg-[#F9CD05] hover:text-[#0B1A33]"
            >
              <Play className="h-4 w-4 fill-current" />
              Play Intro with Sound
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const IntroVideoOverlay = React.memo(IntroVideoOverlayInner);
