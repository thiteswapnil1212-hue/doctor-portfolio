"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { TreatmentCard } from "@/components/TreatmentCard";
import { treatments as defaultTreatments } from "@/data/doctor";

export function TreatmentsList() {
  const treatments = useLiveQuery(() => db.treatments.toArray(), [], []);
  const savedBySlug = new Map(treatments.map((item) => [item.slug, item]));
  const visibleTreatments = [...defaultTreatments.map((item) => savedBySlug.get(item.slug) ?? item), ...treatments.filter((item) => !defaultTreatments.some((fallback) => fallback.slug === item.slug))];
  return <>
    <p className="mb-6 text-sm text-muted">Local storage only for now.</p>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
      {visibleTreatments.map((treatment) => <article key={treatment.slug} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Treatment</p>
        <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">{treatment.title}</h2>
        <p className="mt-3 leading-7 text-muted">{treatment.short}</p>
        <p className="mt-5 text-sm text-slate-600">Typical duration: <span className="font-semibold text-ink">{treatment.duration}</span></p>
        <div className="mt-6 flex flex-wrap gap-3">
          {treatment.videoUrl && <a href={treatment.videoUrl} className="rounded-full border border-teal/30 px-5 py-2.5 text-sm font-semibold text-teal hover:border-teal">Watch video</a>}
          <a href={`/treatments/${treatment.slug}`} className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark">Learn more</a>
        </div>
      </article>)}
    </div>
  </>;
}
