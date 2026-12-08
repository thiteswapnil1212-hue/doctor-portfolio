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
    <div className="mt-8 space-y-12">
      {categories.map((category) => {
        const categoryGuides = guides.filter((guide) => guide.category === category);
        const singleGuide = categoryGuides.length === 1;
        return singleGuide
          ? <section key={category} aria-labelledby={`category-${category}`} className="min-w-0 border-t border-slate-200 pt-6">
              <h2 id={`category-${category}`} className="font-display text-2xl text-teal-dark">{category}</h2>
              {categoryGuides.map((guide) => <article key={guide.slug} className="group mt-5 grid min-w-0 gap-3 border-b border-slate-200 pb-6 transition-colors hover:border-teal/40 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] md:items-center md:gap-8">
                <h3 className="font-display text-2xl leading-tight text-ink transition-colors group-hover:text-teal-dark sm:text-3xl">{guide.title}</h3>
                <p className="leading-7 text-muted">{guide.summary}</p>
                <Link href={`/learning-centre/${guide.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal underline decoration-[#C9A86A] underline-offset-4 transition-colors hover:text-teal-dark">
                  Read guide <span aria-hidden="true">→</span>
                </Link>
              </article>)}
            </section>
          : <section key={category} aria-labelledby={`category-${category}`} className="grid min-w-0 gap-5 border-t border-slate-200 pt-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
              <h2 id={`category-${category}`} className="font-display text-2xl text-teal-dark">{category}</h2>
              <div className="min-w-0 divide-y divide-slate-200">
                {categoryGuides.map((guide) => <article key={guide.slug} className="group min-w-0 py-5 first:pt-0 last:pb-0">
                  <h3 className="font-display text-2xl leading-tight text-ink transition-colors group-hover:text-teal-dark sm:text-3xl">{guide.title}</h3>
                  <p className="mt-3 max-w-2xl leading-7 text-muted">{guide.summary}</p>
                  <Link href={`/learning-centre/${guide.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal underline decoration-[#C9A86A] underline-offset-4 transition-colors hover:text-teal-dark">
                    Read guide <span aria-hidden="true">→</span>
                  </Link>
                </article>)}
              </div>
            </section>;
      })}
    </div>
  </>;
}
