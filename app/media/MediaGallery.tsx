"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

export function MediaGallery() {
  const items = useLiveQuery(() => db.media.orderBy("createdAt").reverse().toArray(), [], []);

  if (items.length === 0) return <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F7FAF9] px-6 py-16 text-center text-slate-500">Photos and videos will appear here.</div>;

  return <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => <article key={item.id} className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      {item.type === "photo" ? <img src={item.url} alt={item.title} className="aspect-[4/3] w-full object-cover" /> : item.url.startsWith("data:video/") ? <video src={item.url} controls playsInline className="aspect-video w-full bg-slate-100" aria-label={item.title} /> : (() => {
        const embedUrl = getYouTubeEmbedUrl(item.url);
        return embedUrl ? <div className="aspect-video bg-slate-100"><iframe src={embedUrl} title={item.title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : <div className="flex aspect-video items-center justify-center bg-[#F1F5F4] p-5 text-center text-sm text-slate-500">Video link unavailable</div>;
      })()}
      <h2 className="break-words p-5 font-display text-xl text-ink">{item.title}</h2>
    </article>)}
  </div>;
}
