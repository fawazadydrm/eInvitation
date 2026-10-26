"use client";

import { useEffect, useRef, useState } from "react";
import { Disc3, Pause, Play, Volume2, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Floating background-music player.
 *
 * Browsers block audio autoplay until a user gesture happens, so playback is
 * started from the "Buka Undangan" click — the parent flips `autoPlay` to true
 * at that moment, which we react to here.
 *
 * Put an MP3 at `public/audio/background.mp3` (or change `src` below).
 * A silent `background.wav` ships as a placeholder so the control is fully
 * interactive before you add your own track.
 */
export function MusicPlayer({ autoPlay }: { autoPlay: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Start playing once the invitation is opened.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !autoPlay) return;

    audio.volume = 0.6;
    void audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false)); // ignore if the browser still refuses
  }, [autoPlay]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  };

  return (
    <>
      {/* Loop forever, never preload more than needed. */}
      <audio ref={audioRef} src="/audio/background.wav" loop preload="none" />

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
        {/* Mute / unmute toggle. */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Aktifkan suara" : "Bisukan suara"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-forest/90 text-cream shadow-lg backdrop-blur transition hover:bg-forest"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>

        {/* Play / pause with a spinning-disc animation while active. */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold text-forest-dark shadow-xl shadow-gold/30 transition hover:bg-gold-light"
        >
          {isPlaying && (
            <span className="absolute inset-0 animate-pulse-ring rounded-full border border-gold" />
          )}
          <Disc3
            className={cn("absolute h-14 w-14 opacity-20", isPlaying && "animate-spin-slow")}
            aria-hidden
          />
          {isPlaying ? (
            <Pause className="relative h-5 w-5" />
          ) : (
            <Play className="relative ml-0.5 h-5 w-5" />
          )}
        </button>
      </div>
    </>
  );
}
