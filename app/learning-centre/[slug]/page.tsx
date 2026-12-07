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
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
            <a href="/learning-centre" className="text-sm font-semibold text-teal hover:text-teal-dark">← All guides</a>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-teal">{guide.category}</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl text-teal-dark sm:text-5xl">{guide.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">{guide.summary}</p>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <LearningGuideVideo slug={slug} />
          <section>
            <h2 className="font-display text-2xl text-ink">Guide steps</h2>
            <ol className="mt-5 space-y-3">{guide.steps.map((step, index) => <li key={step} className="flex min-w-0 gap-4 rounded-2xl border border-slate-200 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F2F0] text-sm font-semibold text-teal">{index + 1}</span><span className="min-w-0 pt-1 leading-6 text-slate-600">{step}</span></li>)}</ol>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
