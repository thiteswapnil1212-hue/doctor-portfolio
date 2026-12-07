import { DoctorCard } from "@/components/DoctorCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TreatmentCard } from "@/components/TreatmentCard";
import { doctor, treatments } from "@/data/doctor";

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
      <Header />
      <main>
        <section className="bg-[#F7FAF9]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <p className="text-sm font-semibold tracking-wide text-teal">Thoughtful care. Confident smiles.</p>
              <h1 className="mt-5 max-w-xl font-display text-4xl leading-[1.12] text-teal-dark sm:text-5xl lg:text-[3.6rem]">A healthier smile begins with a conversation.</h1>
              <p className="mt-6 text-lg font-medium text-ink">{doctor.name} <span className="text-slate-400">·</span> {doctor.qualifications}</p>
              <p className="mt-2 text-sm text-muted">{doctor.experienceYears} years of experience</p>
              <p className="mt-5 max-w-lg leading-7 text-muted">{doctor.about}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#clinic" className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-dark">Book an appointment</a>
                <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="rounded-full border border-teal/25 bg-white px-6 py-3 text-sm font-semibold text-teal transition hover:border-teal">Call {doctor.phone}</a>
              </div>
              <div className="mt-9 flex items-center gap-4 border-t border-slate-200 pt-5 text-sm text-slate-600">
                <span className="font-semibold text-ink">{doctor.clinicName}</span><span className="h-1 w-1 rounded-full bg-gold" /><span>{doctor.clinicAddress}</span>
              </div>
            </div>
            <DoctorCard className="min-h-[300px] sm:min-h-[430px]" />
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
          <DoctorCard label="Doctor Photo" className="order-2 min-h-[280px] lg:order-1" />
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="About the doctor" title="Care built around clarity and comfort." description={doctor.about} />
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F7FAF9] p-5"><p className="text-xs uppercase tracking-wider text-muted">Qualifications</p><p className="mt-2 font-semibold text-ink">{doctor.qualifications}</p></div>
              <div className="rounded-2xl bg-[#F7FAF9] p-5"><p className="text-xs uppercase tracking-wider text-muted">Experience</p><p className="mt-2 font-semibold text-ink">{doctor.experienceYears} years</p></div>
            </div>
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-ink">Recognition</h3>
              <ul className="mt-3 space-y-3">
                {doctor.awards.map((award) => <li key={award} className="flex items-start gap-3 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{award}</li>)}
              </ul>
            </div>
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
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
            <div>
              <SectionHeading eyebrow="Visit the clinic" title="Your next step starts here." description={doctor.clinicName} />
              <dl className="mt-8 space-y-5">
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Address</dt><dd className="mt-1 text-ink">{doctor.clinicAddress}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Clinic hours</dt><dd className="mt-1 text-ink">{doctor.timings}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Consultation fee</dt><dd className="mt-1 text-ink">₹{doctor.consultationFee}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Phone</dt><dd className="mt-1"><a className="text-teal hover:text-teal-dark" href={`tel:${doctor.phone.replaceAll(" ", "")}`}>{doctor.phone}</a></dd></div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`https://wa.me/${doctor.whatsapp}`} className="rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-dark">Message on WhatsApp</a>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(doctor.clinicAddress)}`} className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-teal">Google Maps</a>
              </div>
            </div>
            <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 text-center">
              <div><p className="font-display text-xl text-ink">Map preview</p><p className="mt-2 text-sm text-muted">Clinic location preview will appear here.</p></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
