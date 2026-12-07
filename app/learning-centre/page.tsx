import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { learningGuides } from "@/data/doctor";

export default function LearningCentrePage() {
  const categories = [...new Set(learningGuides.map((guide) => guide.category))];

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
        <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          {categories.map((category) => (
            <section key={category} aria-labelledby={`category-${category}`}>
              <h2 id={`category-${category}`} className="font-display text-2xl text-ink">{category}</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {learningGuides.filter((guide) => guide.category === category).map((guide) => (
                  <article key={guide.slug} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                    <span className="w-fit rounded-full bg-[#E8F2F0] px-3 py-1 text-xs font-semibold text-teal">{guide.category}</span>
                    <h3 className="mt-4 font-display text-xl text-ink">{guide.title}</h3>
                    <p className="mt-2 flex-1 leading-6 text-muted">{guide.summary}</p>
                    <Link href={`/learning-centre/${guide.slug}`} className="mt-5 inline-flex w-fit rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark">Read guide</Link>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
