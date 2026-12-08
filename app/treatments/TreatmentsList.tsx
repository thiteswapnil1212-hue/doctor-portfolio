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
    <div className="border-t border-slate-200 bg-white">
      {visibleTreatments.map((treatment, index) => <TreatmentCard key={treatment.slug} index={index} {...treatment} />)}
    </div>
  </>;
}
