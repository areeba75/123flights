"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Hero with a looping background video.
 * - The poster photo renders first (preloaded, high priority): it is the LCP, so the video never
 *   delays first paint. The video is attached only after the page `load` event and fades in once
 *   it is actually playing.
 * - No video for prefers-reduced-motion or Data Saver; phones get the smaller file.
 * - Muted, inline, looping; a visible pause button (WCAG 2.2.2) and it pauses when the tab is hidden.
 * - Server-rendered children (H1, form) stay static and visible on first paint.
 */
export default function HeroVideo({ 
  desktopSrc,
  mobileSrc,
  poster,
  labelledBy,
  contentClassName,
  children,
}: {
  desktopSrc: string;
  mobileSrc?: string;
  poster: string;
  labelledBy?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Choose and attach the video only after the page has loaded.
  useEffect(() => {
    if (reduce) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const attach = () => setSrc(window.matchMedia("(min-width: 768px)").matches || !mobileSrc ? desktopSrc : mobileSrc);
    if (document.readyState === "complete") {
      const t = setTimeout(attach, 300);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", attach, { once: true });
    return () => window.removeEventListener("load", attach);
  }, [reduce, desktopSrc, mobileSrc]);

  // Pause while the tab is hidden; resume unless the visitor paused it.
  useEffect(() => {
    const onVis = () => {
      const v = video.current;
      if (!v) return;
      if (document.hidden) v.pause();
      else if (!userPaused) void v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [userPaused]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      void v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <section aria-labelledby={labelledBy} className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 -z-20">
        <Image src={poster} alt="" fill sizes="100vw" preload fetchPriority="high" className="object-cover object-[75%_center]" />
        {src && (
          <video
            ref={video}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setPlaying(true)}
            className={cn(
              "absolute inset-0 size-full object-cover object-[75%_center] transition-opacity duration-1000",
              playing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </div>
      {/* Readability without burying the footage: shade behind the copy (left/top) and the bottom edge,
          lighter on the right so the sky and aircraft stay visible. The form has its own solid panel. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/75 via-navy/35 to-navy/80 sm:from-navy/55 sm:via-navy/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/70 via-navy/25 to-transparent" />

      <div className={contentClassName}>{children}</div>

      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={userPaused ? "Play background video" : "Pause background video"}
          className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-navy/40 text-white backdrop-blur-md transition-colors hover:bg-navy/60 sm:bottom-auto sm:right-6 sm:top-6"
        >
          {userPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        </button>
      )}
    </section>
  );
}
