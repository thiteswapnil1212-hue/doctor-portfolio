import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TreatmentCard } from "@/components/TreatmentCard";
import { doctor, treatments } from "@/data/doctor";

export default function TreatmentsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Dental care</p>
            <h1 className="mt-3 font-display text-4xl text-teal-dark sm:text-5xl">Treatments</h1>
            <p className="mt-4 max-w-2xl leading-7 text-muted">Explore available treatments and learn what to expect at each step.</p>
            <div className="mt-8">
              <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="inline-flex rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-dark">Book Appointment</a>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {treatments.map((treatment) => (
              <article key={treatment.slug} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Treatment</p>
                <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">{treatment.title}</h2>
                <p className="mt-3 leading-7 text-muted">{treatment.short}</p>
                <p className="mt-5 text-sm text-slate-600">Typical duration: <span className="font-semibold text-ink">{treatment.duration}</span></p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {treatment.videoUrl ? <a href={treatment.videoUrl} className="rounded-full border border-teal/30 px-5 py-2.5 text-sm font-semibold text-teal hover:border-teal">Watch video</a> : null}
                  <a href={`/treatments/${treatment.slug}`} className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark">Learn more</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
