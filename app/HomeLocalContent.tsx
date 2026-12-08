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
    <div className="mt-9 grid min-w-0 gap-x-12 gap-y-8 md:grid-cols-2 md:gap-y-10">
      {visibleInnovations.map((item, index) => <article key={item.title} className={index === 0 ? "min-w-0 border-t-2 border-teal pt-5 transition-colors hover:border-[#C9A86A] md:row-span-2 md:border-t-0 md:pt-1" : "min-w-0 border-t border-slate-200 pt-5 transition-colors hover:border-[#C9A86A] md:col-start-2"}>
        <div className={index === 0 ? "md:border-l-2 md:border-teal md:pl-8" : ""}>
          <p className="font-display text-sm text-[#C9A86A]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
          <h3 className={index === 0 ? "mt-3 max-w-lg font-display text-2xl leading-tight text-teal-dark sm:text-3xl" : "mt-2 font-display text-xl leading-tight text-teal-dark"}>{item.title}</h3>
          <p className={index === 0 ? "mt-4 max-w-xl leading-7 text-muted" : "mt-3 max-w-xl text-sm leading-6 text-muted"}>{item.description}</p>
        </div>
      </article>)}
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
    <div className="mt-9 grid min-w-0 gap-10 md:grid-cols-[1.15fr_.85fr] md:gap-14">
      {visibleTestimonials.map((testimonial, index) => <figure key={testimonial.id} className="flex min-w-0 flex-col border-t border-teal/30 pt-6 transition-colors hover:border-teal">
        <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden="true">★</span>)}</div>
        <div className="mt-3 flex min-w-0 items-start gap-3 sm:gap-4">
          <span className="shrink-0 font-display text-6xl leading-[0.8] text-[#C9A86A] sm:text-7xl" aria-hidden="true">“</span>
          <blockquote className={index === 0 ? "min-w-0 font-display text-xl leading-8 text-ink sm:text-2xl sm:leading-9" : "min-w-0 font-display text-lg leading-7 text-ink sm:text-xl sm:leading-8"}>{testimonial.text}”</blockquote>
        </div>
        <figcaption className="mt-auto flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 text-sm font-semibold text-slate-600">{testimonial.patientName}{testimonial.isSample ? <span className="rounded-full bg-[#F4EEDF] px-2 py-1 text-xs font-semibold text-[#80652E]">Sample</span> : null}</figcaption>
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
  const phone = profile?.phone ?? doctor.phone;
  const whatsapp = profile?.whatsapp ?? doctor.whatsapp;
  return <div className="mt-3 grid min-w-0 gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:mt-0 lg:max-w-3xl lg:grid-cols-2">
    <p className="min-w-0 leading-6 text-muted">{doctor.clinicAddress} · {profile?.timings ?? doctor.timings}</p>
    <p className="leading-6 text-muted">Consultation fee: ₹{profile?.consultationFee ?? doctor.consultationFee}</p>
    <a href={`tel:${phone.replaceAll(" ", "")}`} className="inline-flex min-h-11 items-center break-words leading-6 text-muted transition-colors hover:text-teal md:min-h-0">Phone: {phone}</a>
    <a href={`https://wa.me/${whatsapp}`} className="inline-flex min-h-11 items-center leading-6 font-medium text-teal transition-colors hover:text-teal-dark md:min-h-0">WhatsApp contact</a>
    <p className="pt-1 text-xs text-muted sm:col-span-2">Contact details are stored locally in this browser for now.</p>
  </div>;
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
