import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { learningGuides } from "@/data/doctor";
import { LearningGuideVideo } from "../LearningGuideVideo";

type GuidePageProps = { params: Promise<{ slug: string }> };

export default async function LearningGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = learningGuides.find((item) => item.slug === slug);
  if (!guide) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 pt-12 pb-6 sm:px-8 sm:pt-16 sm:pb-8 lg:px-10">
            <a href="/learning-centre" className="text-sm font-semibold text-teal hover:text-teal-dark">← All guides</a>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-teal">{guide.category}</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl text-teal-dark sm:text-5xl">{guide.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">{guide.summary}</p>
          </div>
        </section>
        <article className="mx-auto grid min-w-0 max-w-7xl gap-12 px-5 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-16 lg:grid-cols-[1.05fr_.95fr] lg:items-start lg:gap-16 lg:px-10">
          <LearningGuideVideo slug={slug} />
          <section className="min-w-0">
            <h2 className="font-display text-2xl text-ink">Guide steps</h2>
            <ol className="mt-5 divide-y divide-slate-200 border-y border-slate-200">{guide.steps.map((step, index) => <li key={step} className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 first:pt-4 last:pb-4">
              <span className="font-display text-lg text-[#C9A86A]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0 leading-7 text-slate-600">{step}</span>
            </li>)}</ol>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
