"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { TreatmentCard } from "@/components/TreatmentCard";
import { db } from "@/lib/db";
import { doctor, innovations as defaultInnovations, socialLinks as defaultSocialLinks, treatments as defaultTreatments } from "@/data/doctor";

export function HomeTreatments() {
  const treatments = useLiveQuery(() => db.treatments.toArray(), [], []);
  const savedBySlug = new Map(treatments.map((item) => [item.slug, item]));
  const visibleTreatments = [...defaultTreatments.map((item) => savedBySlug.get(item.slug) ?? item), ...treatments.filter((item) => !defaultTreatments.some((fallback) => fallback.slug === item.slug))];
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <div className="mt-8 border-t border-slate-200 bg-white">
      {visibleTreatments.map((treatment, index) => <TreatmentCard key={treatment.slug} index={index} {...treatment} />)}
    </div>
  </>;
}

export function HomeInnovations() {
  const innovations = useLiveQuery(() => db.innovations.toArray(), [], []);
  const visibleInnovations = innovations.length > 0 ? innovations : defaultInnovations;
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <div className="mt-9 grid gap-5 md:grid-cols-3">
      {visibleInnovations.map((item) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"><h3 className="font-display text-xl text-ink">{item.title}</h3><p className="mt-3 leading-6 text-muted">{item.description}</p></article>)}
    </div>
  </>;
}

export function HomeAwards() {
  const awards = useLiveQuery(() => db.awards.toArray(), [], []);
  const visibleAwards = awards.length > 0 ? awards : doctor.awards.map((title) => ({ id: title, title, year: "", isSample: true }));
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <ul className="mt-7 grid gap-4 sm:grid-cols-2">
      {visibleAwards.map((award) => <li key={award.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-soft"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" /><span>{award.title}{award.year ? ` · ${award.year}` : ""}{award.isSample ? <span className="ml-2 rounded-full bg-[#F4EEDF] px-2 py-1 text-xs font-semibold text-[#80652E]">Sample</span> : null}</span></li>)}
    </ul>
  </>;
}

export function HomeTestimonials() {
  const testimonials = useLiveQuery(() => db.testimonials.toArray(), [], []);
  const visibleTestimonials = testimonials.length > 0 ? testimonials : doctor.testimonials.map((item, index) => ({ id: `${index}-${item.name}`, patientName: item.name, text: item.text, isSample: true }));
  return <>
    <p className="mt-2 text-sm text-muted">Local storage only for now.</p>
    <div className="mt-9 grid gap-5 md:grid-cols-2">
      {visibleTestimonials.map((testimonial) => <figure key={testimonial.id} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft">
        <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden="true">★</span>)}</div>
        <blockquote className="mt-5 font-display text-xl leading-8 text-ink">“{testimonial.text}”</blockquote>
        <figcaption className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-600">{testimonial.patientName}{testimonial.isSample ? <span className="rounded-full bg-[#F4EEDF] px-2 py-1 text-xs font-semibold text-[#80652E]">Sample</span> : null}</figcaption>
      </figure>)}
    </div>
  </>;
}

export function HomeDoctorProfile() {
  const profile = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  const experienceYears = profile?.experienceYears ?? doctor.experienceYears;
  const specializations = profile?.specializations ?? doctor.specializations;
  const about = profile?.about ?? doctor.about;
  return <>
    <p className="mt-2 text-sm text-muted">{experienceYears}{" "}years of experience</p>
    <div className="mt-5 flex flex-wrap gap-2">{specializations.map((specialization) => <span key={specialization} className="rounded-full border border-teal/20 bg-white px-3 py-1.5 text-xs font-medium text-teal-dark">{specialization}</span>)}</div>
    <p className="mt-5 max-w-lg leading-7 text-muted">{about}</p>
    <p className="mt-2 text-xs text-muted">Profile details are stored locally in this browser for now.</p>
  </>;
}

export function HomeAboutCopy() {
  const profile = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  return <p className="mt-4 leading-7 text-muted">{profile?.about ?? doctor.about}</p>;
}

export function HomeExperience() {
  const profile = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  return <p className="mt-2 font-semibold text-ink">{profile?.experienceYears ?? doctor.experienceYears}{" "}years</p>;
}

export function HomeContactInfo() {
  const profile = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  return <>
    <p className="mt-2 text-sm text-muted">{doctor.clinicAddress} · {profile?.timings ?? doctor.timings}</p>
    <p className="mt-1 text-sm text-muted">Consultation fee: ₹{profile?.consultationFee ?? doctor.consultationFee}</p>
    <p className="mt-1 text-sm text-muted">Phone: {profile?.phone ?? doctor.phone}</p>
    <p className="mt-2 text-xs text-muted">Contact details are stored locally in this browser for now.</p>
  </>;
}

export function HomeSocialLinks() {
  const links = useLiveQuery(() => db.socialSettings.get("socialLinks"), [], null);
  const defaults = new Map(defaultSocialLinks.map((item) => [item.platform.toLowerCase(), item.url]));
  const socialLinks = [
    { platform: "YouTube", url: links ? links.youtube : defaults.get("youtube") },
    { platform: "Instagram", url: links ? links.instagram : defaults.get("instagram") },
    { platform: "Facebook", url: links ? links.facebook : defaults.get("facebook") },
  ];
  return <>
    <p className="mt-2 text-sm text-muted">Social links are stored locally in this browser for now.</p>
    <div className="mt-9 grid gap-5 sm:grid-cols-3">
      {socialLinks.map((social) => <a key={social.platform} href={social.url || "#"} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:border-teal/30"><h3 className="font-display text-xl text-ink">{social.platform}</h3><p className="mt-3 text-sm leading-6 text-muted">Sample link — will be replaced with the doctor's real account.</p></a>)}
    </div>
  </>;
}
