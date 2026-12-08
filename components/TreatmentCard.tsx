import Link from "next/link";

type TreatmentCardProps = {
  slug: string;
  title: string;
  short: string;
  duration: string;
  videoUrl?: string;
  index: number;
};

export function TreatmentCard({ slug, title, short, duration, videoUrl, index }: TreatmentCardProps) {
  return (
    <article className="group grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-slate-200 px-1 py-6 transition-colors duration-200 hover:bg-[#F7FAF9] sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6 sm:px-3">
      <span className="row-span-2 pt-1 font-display text-lg text-[#C9A86A] sm:row-span-1 sm:self-start sm:pt-0" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <div className="min-w-0">
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-snug text-teal-dark sm:text-2xl">{title}</h3>
          <p className="mt-1 text-xs text-slate-500 sm:hidden">Typical duration: <span className="font-semibold text-ink">{duration}</span></p>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{short}</p>
        <p className="mt-3 hidden text-sm text-slate-500 sm:block">Typical duration <span className="ml-2 font-medium text-ink">{duration}</span></p>
      </div>
      <div className="col-start-2 mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 sm:col-start-3 sm:row-span-1 sm:mt-0 sm:justify-end">
        {videoUrl ? <a href={videoUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-teal underline decoration-[#C9A86A] underline-offset-4 transition-colors hover:text-teal-dark">Watch video<span className="sr-only"> about {title}</span></a> : null}
        <Link href={`/treatments/${slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal transition-colors group-hover:text-teal-dark hover:text-teal-dark">
          Learn more <span aria-hidden="true">→</span>
          <span className="sr-only">about {title}</span>
        </Link>
      </div>
    </article>
  );
}
