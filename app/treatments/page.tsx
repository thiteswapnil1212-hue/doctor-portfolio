import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TreatmentsList } from "./TreatmentsList";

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
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <TreatmentsList />
        </section>
      </main>
      <Footer />
    </>
  );
}
