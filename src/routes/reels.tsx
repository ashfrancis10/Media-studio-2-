import { createFileRoute } from "@tanstack/react-router";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { HANDLE, INSTAGRAM, reels } from "@/lib/films";

export const Route = createFileRoute("/reels")({ component: ReelsPage });

const COPIES = 3;

function ReelsPage() {
  const feedRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>(reels.length);
  const [muted, setMuted] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const slides = Array.from({ length: COPIES }, (_, copy) =>
    reels.map((reel) => ({ ...reel, key: `${copy}-${reel.id}` })),
  ).flat();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useLayoutEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    feed.scrollTop = feed.clientHeight * reels.length;
  }, []);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    const videos = feed.querySelectorAll("video");
    videos.forEach((video, index) => {
      if (index === active && !reduceMotion) {
        video.muted = muted;
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active, muted, reduceMotion]);

  function onScroll() {
    const feed = feedRef.current;
    if (!feed) return;
    const height = feed.clientHeight || 1;
    const setHeight = height * reels.length;
    let top = feed.scrollTop;
    if (top < setHeight * 0.25) {
      top += setHeight;
      feed.scrollTop = top;
    } else if (top >= setHeight * 1.75) {
      top -= setHeight;
      feed.scrollTop = top;
    }
    const next = Math.round(top / height);
    setActive((current) => (current === next ? current : next));
  }

  function seek(clientY: number) {
    const track = trackRef.current;
    const feed = feedRef.current;
    if (!track || !feed) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const index = Math.min(reels.length - 1, Math.floor(ratio * reels.length));
    feed.scrollTo({ top: (reels.length + index) * feed.clientHeight, behavior: "auto" });
  }

  const shown = ((active % reels.length) + reels.length) % reels.length;
  const thumb = 100 / reels.length;

  return (
    <main className="reel-page">
      <SiteHeader overDark />
      <div ref={feedRef} className="reel-feed" onScroll={onScroll}>
        {slides.map((reel, index) => (
          <article key={reel.key} className="reel-slide">
            <video
              poster={reel.poster}
              src={reel.src}
              muted={muted}
              loop
              playsInline
              autoPlay={index === active && !reduceMotion}
              controls={reduceMotion}
              preload="metadata"
            />
            <div className="reel-shade" />
            <div className="reel-caption">
              <p className="font-mono text-xs tracking-widest uppercase">{reel.tags}</p>
              <h1>{reel.title}</h1>
              <p>{reel.line}</p>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                {HANDLE}
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="reel-tools">
        <p>
          {String(shown + 1).padStart(2, "0")} / {String(reels.length).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? "Sound off" : "Sound on"}
          aria-pressed={!muted}
        >
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </button>
      </div>
      <div
        className="reel-bar"
        ref={trackRef}
        role="scrollbar"
        aria-orientation="vertical"
        aria-valuemin={1}
        aria-valuemax={reels.length}
        aria-valuenow={shown + 1}
        aria-label="Browse reels"
        tabIndex={0}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          seek(event.clientY);
        }}
        onPointerMove={(event) => {
          if (event.buttons !== 1) return;
          seek(event.clientY);
        }}
        onKeyDown={(event) => {
          const feed = feedRef.current;
          if (!feed) return;
          const height = feed.clientHeight;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            feed.scrollTo({ top: feed.scrollTop + height, behavior: reduceMotion ? "auto" : "smooth" });
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            feed.scrollTo({ top: feed.scrollTop - height, behavior: reduceMotion ? "auto" : "smooth" });
          }
        }}
      >
        <span className="reel-bar-thumb" style={{ height: `${thumb}%`, top: `${shown * thumb}%` }} />
      </div>
    </main>
  );
}
