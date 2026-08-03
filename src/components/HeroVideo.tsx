import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed background video for hero sections.
 * - Serves a smaller source on narrow viewports to protect mobile data/perf.
 * - Falls back to the poster image if the visitor has reduced-motion set,
 *   or if video can't play for any reason.
 * - The gradient overlay uses theme tokens (via CSS vars) so it reads
 *   correctly in both dark and light mode instead of one fixed black scrim.
 */
export function HeroVideo({
  srcMp4,
  srcMp4Mobile,
  srcWebm,
  poster,
  alt,
}: {
  srcMp4: string;
  srcMp4Mobile?: string;
  srcWebm?: string;
  poster: string;
  alt: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [canPlay, setCanPlay] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCanPlay(false);
      return;
    }
    const v = videoRef.current;
    if (!v) return;
    const play = () => v.play().catch(() => setCanPlay(false));
    play();
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
      {canPlay ? (
        <video
          ref={videoRef}
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
        >
          {srcMp4Mobile && <source src={srcMp4Mobile} type="video/mp4" media="(max-width: 767px)" />}
          {srcWebm && <source src={srcWebm} type="video/webm" />}
          <source src={srcMp4} type="video/mp4" />
        </video>
      ) : (
        <img src={poster} alt={alt} className="size-full object-cover" fetchPriority="high" />
      )}

      {/*
        Cinematic scrim over background video.
        Ensures the background video remains punchy and high contrast
        whether light or dark mode is selected.
      */}
      <div className="hero-bottom-scrim absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/15 to-transparent" />
    </div>
  );
}
