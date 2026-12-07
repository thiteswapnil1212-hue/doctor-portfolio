import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { doctor, treatments } from "@/data/doctor";

type TreatmentPageProps = { params: Promise<{ slug: string }> };

const details: Record<string, { overview: string; audience: string; steps: string[]; aftercare: string[] }> = {
  "root-canal": {
    overview: "Root canal treatment removes inflamed or infected tissue from inside a tooth, then cleans and seals the space to help keep the tooth in place.",
    audience: "It may be recommended when decay or injury has reached the inner part of a tooth. A dentist examines the tooth before recommending treatment.",
    steps: ["Examine the tooth and take images if needed.", "Numb the area and protect the tooth.", "Carefully clean the inner canals.", "Fill and seal the canals.", "Plan a suitable final restoration if needed."],
    aftercare: ["Follow the dentist's instructions for eating and oral care.", "Keep the area clean with gentle brushing.", "Contact the clinic if pain or swelling worsens."],
  },
  braces: {
    overview: "Braces use brackets or other orthodontic appliances to guide teeth gradually into better alignment over time.",
    audience: "Children, teens, and adults with alignment or bite concerns may be assessed for orthodontic treatment.",
    steps: ["Assess teeth, bite, and oral health.", "Take records or images to plan care.", "Fit the selected orthodontic appliance.", "Attend regular adjustment visits.", "Review progress and plan retention after treatment."],
    aftercare: ["Brush carefully around brackets and appliances.", "Follow food guidance from the orthodontic team.", "Attend scheduled visits and report broken parts."],
  },
  "tooth-replacement": {
    overview: "Tooth replacement options such as implants, bridges, or dentures can restore the appearance and function of a missing tooth or teeth.",
    audience: "People with one or more missing teeth can discuss suitable options after an oral health and bone assessment.",
    steps: ["Discuss goals and examine the mouth.", "Review suitable replacement options.", "Prepare a plan and any needed preliminary care.", "Fit or place the chosen replacement.", "Check comfort, fit, and healing at follow-up."],
    aftercare: ["Keep the replacement and surrounding gums clean.", "Use the care instructions for your specific appliance.", "Arrange follow-up if the fit changes or feels uncomfortable."],
  },
  "routine-checkup": {
    overview: "A routine checkup reviews teeth and gums and may include professional cleaning and advice for daily oral care.",
    audience: "Routine visits are useful for people who want to maintain oral health or discuss a concern early.",
    steps: ["The dentist will discuss your health history and any concerns with you.", "Check teeth, gums, and soft tissues.", "Clean teeth if appropriate.", "Review any findings and care options.", "Agree on home care and a follow-up schedule."],
    aftercare: ["Follow any personalized brushing or flossing guidance.", "Drink water and keep regular oral care habits.", "Book a follow-up if the dentist recommends one."],
  },
};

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
  return <div className="aspect-video overflow-hidden rounded-2xl bg-slate-100"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`} title="Treatment video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>;
}

export default async function TreatmentDetailPage({ params }: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = treatments.find((item) => item.slug === slug);
  const detail = details[slug];
  if (!treatment || !detail) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="bg-[#F7FAF9]">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
            <a href="/treatments" className="text-sm font-semibold text-teal hover:text-teal-dark">← All treatments</a>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-teal">Treatment information</p>
            <h1 className="mt-3 font-display text-4xl text-teal-dark sm:text-5xl">{treatment.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">{treatment.short}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <p className="text-sm text-slate-600">Typical duration: <span className="font-semibold text-ink">{treatment.duration}</span></p>
              <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-dark">Book Appointment</a>
            </div>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_.8fr] lg:px-10">
          <div className="space-y-10">
            <section><h2 className="font-display text-2xl text-ink">What is this treatment?</h2><p className="mt-3 leading-7 text-muted">{detail.overview}</p></section>
            <section><h2 className="font-display text-2xl text-ink">Who may need it?</h2><p className="mt-3 leading-7 text-muted">{detail.audience}</p></section>
            <section><h2 className="font-display text-2xl text-ink">Steps of the procedure</h2><ol className="mt-4 space-y-3">{detail.steps.map((step, index) => <li key={step} className="flex gap-4 rounded-2xl border border-slate-200 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F2F0] text-sm font-semibold text-teal">{index + 1}</span><span className="pt-1 leading-6 text-slate-600">{step}</span></li>)}</ol></section>
            <section><h2 className="font-display text-2xl text-ink">After-care</h2><ul className="mt-4 space-y-3">{detail.aftercare.map((point) => <li key={point} className="flex gap-3 leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A86A]" />{point}</li>)}</ul></section>
          </div>
          <aside className="min-w-0"><h2 className="mb-4 font-display text-2xl text-ink">Treatment video</h2>{treatment.videoUrl ? <YouTubeEmbed url={treatment.videoUrl} /> : <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F7FAF9] p-6 text-center text-sm text-slate-500">Treatment video — coming soon</div>}</aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
