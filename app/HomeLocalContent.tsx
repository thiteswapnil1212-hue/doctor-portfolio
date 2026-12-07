"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { TreatmentCard } from "@/components/TreatmentCard";
import { db } from "@/lib/db";

export function HomeTreatments() {
  const treatments = useLiveQuery(() => db.treatments.toArray(), [], []);
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {treatments.map((treatment) => <TreatmentCard key={treatment.slug} {...treatment} />)}
    </div>
  </>;
}

export function HomeInnovations() {
  const innovations = useLiveQuery(() => db.innovations.toArray(), [], []);
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <div className="mt-9 grid gap-5 md:grid-cols-3">
      {innovations.map((item) => <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"><h3 className="font-display text-xl text-ink">{item.title}</h3><p className="mt-3 leading-6 text-muted">{item.description}</p></article>)}
    </div>
  </>;
}

export function HomeAwards() {
  const awards = useLiveQuery(() => db.awards.toArray(), [], []);
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <ul className="mt-7 grid gap-4 sm:grid-cols-2">
      {awards.map((award) => <li key={award.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-soft"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" /><span>{award.title}{award.year ? ` · ${award.year}` : ""}{award.isSample ? <span className="ml-2 rounded-full bg-[#F4EEDF] px-2 py-1 text-xs font-semibold text-[#80652E]">Sample</span> : null}</span></li>)}
    </ul>
  </>;
}

export function HomeTestimonials() {
  const testimonials = useLiveQuery(() => db.testimonials.toArray(), [], []);
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <div className="mt-9 grid gap-5 md:grid-cols-2">
      {testimonials.map((testimonial) => <figure key={testimonial.id} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft">
        <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden="true">★</span>)}</div>
        <blockquote className="mt-5 font-display text-xl leading-8 text-ink">“{testimonial.text}”</blockquote>
        <figcaption className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-600">{testimonial.patientName}{testimonial.isSample ? <span className="rounded-full bg-[#F4EEDF] px-2 py-1 text-xs font-semibold text-[#80652E]">Sample</span> : null}</figcaption>
      </figure>)}
    </div>
  </>;
}
