"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

export function MediaGallery() {
  const items = useLiveQuery(() => db.media.orderBy("createdAt").reverse().toArray(), [], []);

  if (items.length === 0) return <div className="border-y border-dashed border-slate-300 bg-[#F7FAF9] px-6 py-16 text-center text-slate-500">Photos and videos will appear here.</div>;

  return <div className="grid min-w-0 gap-x-8 gap-y-12 sm:grid-cols-2">
    {items.map((item, index) => <article key={item.id} className="group min-w-0">
      <div className="overflow-hidden border border-slate-200 bg-[#E8F2F0]">
      {item.type === "photo" ? <img src={item.url} alt={item.title} className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.015]" /> : item.url.startsWith("data:video/") ? <video src={item.url} controls playsInline className="aspect-video w-full bg-slate-100" aria-label={item.title} /> : (() => {
        const embedUrl = getYouTubeEmbedUrl(item.url);
        return embedUrl ? <div className="aspect-video bg-slate-100"><iframe src={embedUrl} title={item.title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : <div className="flex aspect-video items-center justify-center bg-[#F1F5F4] p-5 text-center text-sm text-slate-500">Video link unavailable</div>;
      })()}
      </div>
      <div className="mt-4 flex min-w-0 items-start gap-3 border-b border-slate-200 pb-4">
        <span className="shrink-0 pt-1 font-display text-sm text-[#C9A86A]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="min-w-0 break-words font-display text-xl leading-snug text-ink transition-colors group-hover:text-teal-dark sm:text-2xl">{item.title}</h2>
      </div>
    </article>)}
  </div>;
}
