"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import type { Video } from "@/lib/videos";

export default function VideoGallery({ videos }: { videos: Video[] }) {
  const [subject, setSubject] = useState("All");
  const [playing, setPlaying] = useState<string | null>(null);

  const subjects = useMemo(() => ["All", ...Array.from(new Set(videos.map((v) => v.subject)))], [videos]);
  const shown = subject === "All" ? videos : videos.filter((v) => v.subject === subject);

  if (videos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface-2/40 p-10 text-center text-ink-soft">
        New videos are on the way. Check back soon.
      </div>
    );
  }

  return (
    <div>
      {subjects.length > 2 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                subject === s
                  ? "bg-brand text-white shadow-card"
                  : "border border-border bg-surface text-ink-soft hover:border-brand/40 hover:text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((v, i) => (
          <Reveal key={v.youtubeId} delay={(i % 3) * 70}>
            <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
              <div className="relative aspect-video bg-ink">
                {playing === v.youtubeId ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                    title={v.title}
                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    onClick={() => setPlaying(v.youtubeId)}
                    className="group absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand/80 to-[#7c5cff]/80"
                    aria-label={`Play ${v.title}`}
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand shadow-lift transition-transform duration-300 group-hover:scale-110">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-brand">
                  <span>{v.subject}</span>
                  {v.length && <span className="font-medium normal-case text-ink-faint">{v.length}</span>}
                </div>
                <h3 className="mt-1 font-semibold text-ink">{v.title}</h3>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
