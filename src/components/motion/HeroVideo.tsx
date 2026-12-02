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
 * - `vimeoId` (2 Dec 2026, client): plays a Vimeo video instead of a file, as a background-mode
 *   iframe (no controls, muted, looping), sized to cover the hero. Same rules: attached after `load`,
 *   fades in only once Vimeo reports "play", none for reduced motion / Data Saver, pause button and
 *   hidden-tab pause via Vimeo's postMessage API (no player.js script needed).
 */
export default function HeroVideo({
  vimeoId,
  desktopSrc,
  mobileSrc,
  poster,
  labelledBy,
  contentClassName,
  children,
}: {
  vimeoId?: string;
  desktopSrc: string;
  mobileSrc?: string;
  poster: string;
  labelledBy?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Choose and attach the video only after the page has loaded.
  useEffect(() => {
    if (reduce) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const attach = () =>
      setSrc(
        vimeoId
          ? `https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0&dnt=1`
          : window.matchMedia("(min-width: 768px)").matches || !mobileSrc
            ? desktopSrc
            : mobileSrc,
      );
    if (document.readyState === "complete") {
      const t = setTimeout(attach, 300);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", attach, { once: true });
    return () => window.removeEventListener("load", attach);
  }, [reduce, vimeoId, desktopSrc, mobileSrc]);

  // Vimeo: post a player command to the iframe (https://developer.vimeo.com/player/sdk/basics, postMessage API).
  const vimeo = (method: string, value?: string) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify(value ? { method, value } : { method }), "https://player.vimeo.com");

  // Vimeo: fade in once the player says it is playing (keeps the poster until then).
  useEffect(() => {
    if (!vimeoId || !src) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://player.vimeo.com" || e.source !== frame.current?.contentWindow) return;
      let data: { event?: string } = {};
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (data.event === "ready") {
        vimeo("addEventListener", "play");
        vimeo("addEventListener", "playProgress");
      } else if (data.event === "play" || data.event === "playProgress") setPlaying(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [vimeoId, src]);

  // Pause while the tab is hidden; resume unless the visitor paused it.
  useEffect(() => {
    const onVis = () => {
      if (vimeoId) {
        if (document.hidden) vimeo("pause");
        else if (!userPaused) vimeo("play");
        return;
      }
      const v = video.current;
      if (!v) return;
      if (document.hidden) v.pause();
      else if (!userPaused) void v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [userPaused, vimeoId]);

  const toggle = () => {
    if (vimeoId) {
      vimeo(userPaused ? "play" : "pause");
      setUserPaused(!userPaused);
      return;
    }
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
        <Image src={poster} alt="" fill sizes="100vw" preload fetchPriority="high" className="object-cover object-[75%_center] saturate-[1.3] contrast-[1.08]" />
        {src && vimeoId && (
          // Cover the hero like object-cover (16:9 clip), anchored 75% across like the poster.
          <div className="absolute inset-0 overflow-hidden [container-type:size]">
            <iframe
              ref={frame}
              src={src}
              title="Background video: aircraft wing above the clouds at sunset"
              tabIndex={-1}
              allow="autoplay; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              className={cn(
                "pointer-events-none absolute left-[75%] top-1/2 brightness-[1.05] contrast-[1.08] saturate-[1.25] h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] -translate-x-3/4 -translate-y-1/2 border-0 transition-opacity duration-1000",
                playing ? "opacity-100" : "opacity-0",
              )}
            />
          </div>
        )}
        {src && !vimeoId && (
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
              "absolute inset-0 size-full object-cover object-[75%_center] saturate-[1.3] contrast-[1.08] transition-opacity duration-1000",
              playing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </div>
      {/* Readability without burying the footage: shade behind the copy (left/top) and the bottom edge,
          lighter on the right so the sky and aircraft stay visible. The form has its own solid panel. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/50 via-navy/15 to-navy/50 sm:from-navy/10 sm:via-transparent sm:to-navy/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/45 via-navy/10 to-transparent" />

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
