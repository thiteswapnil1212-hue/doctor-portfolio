import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { doctor, learningGuides } from "@/data/doctor";

type GuidePageProps = { params: Promise<{ slug: string }> };

function YouTubeEmbed({ url }: { url: string }) {
  let videoId: string | null = null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(parsed.hostname)) {
      videoId = parsed.searchParams.get("v") ?? parsed.pathname.match(/\/embed\/([^/?]+)/)?.[1] ?? null;
    }
  } catch {
    videoId = null;
  }

  if (!videoId) return <div className="flex aspect-video items-center justify-center rounded-2xl bg-[#F1F5F4] p-6 text-center text-sm text-slate-600">Video link unavailable</div>;
  return <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-100"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`} title="Dental care guide video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>;
}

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
            <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="mt-7 inline-flex rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-dark">Book Appointment</a>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_.8fr] lg:px-10">
          <section>
            <h2 className="font-display text-2xl text-ink">Guide steps</h2>
            <ol className="mt-5 space-y-3">{guide.steps.map((step, index) => <li key={step} className="flex min-w-0 gap-4 rounded-2xl border border-slate-200 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F2F0] text-sm font-semibold text-teal">{index + 1}</span><span className="min-w-0 pt-1 leading-6 text-slate-600">{step}</span></li>)}</ol>
          </section>
          <aside className="min-w-0"><h2 className="mb-4 font-display text-2xl text-ink">Video</h2>{guide.videoUrl ? <YouTubeEmbed url={guide.videoUrl} /> : <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F7FAF9] p-6 text-center text-sm text-slate-500">Video — coming soon</div>}</aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
