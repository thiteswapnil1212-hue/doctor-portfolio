"use client";

import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { learningGuides as defaultGuides } from "@/data/doctor";

export function LearningGuidesList() {
  const savedGuides = useLiveQuery(() => db.learningGuides.toArray(), [], []);
  const savedBySlug = new Map(savedGuides.map((item) => [item.slug, item]));
  const guides = [...defaultGuides.map((item) => savedBySlug.get(item.slug) ?? item), ...savedGuides.filter((item) => !defaultGuides.some((fallback) => fallback.slug === item.slug))];
  const categories = [...new Set(guides.map((guide) => guide.category))];
  return <>
    <p className="mb-6 text-sm text-muted">Local storage only for now.</p>
    <div className="space-y-12">
      {categories.map((category) => <section key={category} aria-labelledby={`category-${category}`}>
        <h2 id={`category-${category}`} className="font-display text-2xl text-ink">{category}</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guides.filter((guide) => guide.category === category).map((guide) => <article key={guide.slug} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <span className="w-fit rounded-full bg-[#E8F2F0] px-3 py-1 text-xs font-semibold text-teal">{guide.category}</span>
            <h3 className="mt-4 font-display text-xl text-ink">{guide.title}</h3>
            <p className="mt-2 flex-1 leading-6 text-muted">{guide.summary}</p>
            <Link href={`/learning-centre/${guide.slug}`} className="mt-5 inline-flex w-fit rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark">Read guide</Link>
          </article>)}
        </div>
      </section>)}
    </div>
  </>;
}
