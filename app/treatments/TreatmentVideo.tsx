"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { treatments } from "@/data/doctor";

export function TreatmentVideo({ slug }: { slug: string }) {
  const treatment = useLiveQuery(() => db.treatments.get(slug), [slug], null);
  const content = treatment ?? treatments.find((item) => item.slug === slug);
  if (!content) return null;
  const embedUrl = content.videoUrl ? getYouTubeEmbedUrl(content.videoUrl) : null;
  return <aside className="min-w-0"><h2 className="mb-4 font-display text-2xl text-ink">Treatment video</h2><p className="mb-3 text-xs text-muted">Local storage only for now.</p>{embedUrl ? <div className="aspect-video overflow-hidden rounded-2xl bg-slate-100"><iframe className="h-full w-full" src={embedUrl} title={`${content.title} treatment video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F7FAF9] p-6 text-center text-sm text-slate-500">Treatment video — coming soon</div>}</aside>;
}
