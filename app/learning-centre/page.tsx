import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LearningGuidesList } from "./LearningGuidesList";

export default function LearningCentrePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Learn and care for your smile</p>
            <h1 className="mt-3 font-display text-4xl text-teal-dark sm:text-5xl">Learning Centre</h1>
            <p className="mt-4 max-w-2xl leading-7 text-muted">Simple guides for everyday dental care and common treatment questions.</p>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10"><LearningGuidesList /></div>
      </main>
      <Footer />
    </>
  );
}
