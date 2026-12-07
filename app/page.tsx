import { DoctorCard } from "@/components/DoctorCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TreatmentCard } from "@/components/TreatmentCard";
import { doctor, innovations, socialLinks, treatments } from "@/data/doctor";

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 leading-7 text-muted">{description}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header brandName={doctor.name} />
      <main>
        <section className="bg-[#F7FAF9]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <p className="text-sm font-semibold tracking-wide text-teal">Dentist · {doctor.qualifications}</p>
              <h1 className="mt-5 max-w-xl font-display text-4xl leading-[1.12] text-teal-dark sm:text-5xl lg:text-[3.6rem]">{doctor.name}</h1>
              <p className="mt-4 text-lg font-medium text-ink">{doctor.qualifications}</p>
              <p className="mt-2 text-sm text-muted">{doctor.experienceYears} years of experience</p>
              <div className="mt-5 flex flex-wrap gap-2">{doctor.specializations.map((specialization) => <span key={specialization} className="rounded-full border border-teal/20 bg-white px-3 py-1.5 text-xs font-medium text-teal-dark">{specialization}</span>)}</div>
              <p className="mt-5 max-w-lg leading-7 text-muted">{doctor.about}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#clinic" className="rounded-full border border-teal/25 bg-white px-5 py-2.5 text-sm font-semibold text-teal transition hover:border-teal">Book appointment</a>
                <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-teal">Call {doctor.phone}</a>
              </div>
            </div>
            <DoctorCard className="min-h-[300px] sm:min-h-[430px]" />
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
          <DoctorCard className="order-2 min-h-[280px] lg:order-1" />
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="About the doctor" title="Care built around clarity and comfort." description={doctor.about} />
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F7FAF9] p-5"><p className="text-xs uppercase tracking-wider text-muted">Qualifications</p><p className="mt-2 font-semibold text-ink">{doctor.qualifications}</p></div>
              <div className="rounded-2xl bg-[#F7FAF9] p-5"><p className="text-xs uppercase tracking-wider text-muted">Experience</p><p className="mt-2 font-semibold text-ink">{doctor.experienceYears} years</p></div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
            <SectionHeading eyebrow="Professional recognition" title="Awards and achievements" />
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {doctor.awards.map((award) => <li key={award} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-soft"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />{award}</li>)}
            </ul>
          </div>
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Our treatments" title="Care for every stage of your smile." description="Explore the services available at the clinic." />
              <a href="/treatments" className="shrink-0 text-sm font-semibold text-teal hover:text-teal-dark">View all treatments <span aria-hidden="true">→</span></a>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {treatments.map((treatment) => <TreatmentCard key={treatment.slug} {...treatment} />)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading eyebrow="Modern dental care" title="Innovation" />
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {innovations.map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <h3 className="font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-3 leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <SectionHeading eyebrow="Stay connected" title="Follow" />
            <div className="mt-9 grid gap-5 sm:grid-cols-3">
              {socialLinks.map((social) => (
                <a key={social.platform} href={social.url} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:border-teal/30">
                  <h3 className="font-display text-xl text-ink">{social.platform}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">Sample link — will be replaced with the doctor's real account.</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading eyebrow="Patient experiences" title="A little reassurance goes a long way." description="Shared feedback from patients. Names and details shown here are sample content." />
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {doctor.testimonials.map((testimonial, index) => (
              <figure key={`${testimonial.name}-${index}`} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft">
                <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden="true">★</span>)}</div>
                <blockquote className="mt-5 font-display text-xl leading-8 text-ink">“{testimonial.text}”</blockquote>
                <figcaption className="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-600">{testimonial.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="clinic" className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Contact</p><h2 className="mt-2 font-display text-2xl text-ink">{doctor.clinicName}</h2><p className="mt-2 text-sm text-muted">{doctor.clinicAddress} · {doctor.timings}</p><p className="mt-1 text-sm text-muted">Consultation fee: ₹{doctor.consultationFee}</p></div>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="rounded-full border border-teal/25 bg-white px-5 py-2.5 text-sm font-semibold text-teal hover:border-teal">Call {doctor.phone}</a>
                <a href={`https://wa.me/${doctor.whatsapp}`} className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal">WhatsApp</a>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(doctor.clinicAddress)}`} className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal">Map and directions</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
