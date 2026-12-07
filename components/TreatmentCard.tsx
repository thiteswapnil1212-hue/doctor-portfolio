import Link from "next/link";

type TreatmentCardProps = {
  slug: string;
  title: string;
  short: string;
  duration: string;
};

export function TreatmentCard({ slug, title, short, duration }: TreatmentCardProps) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-teal/30">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F2F0] text-teal" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6">
          <path d="M7.2 3.5c1.8 0 2.5 1 4.8 1s3-1 4.8-1c2.1 0 3.7 1.7 3.7 4.2 0 4.6-3.6 12.8-5.6 12.8-1.4 0-1.4-5.2-2.9-5.2s-1.5 5.2-2.9 5.2c-2 0-5.6-8.2-5.6-12.8 0-2.5 1.6-4.2 3.7-4.2Z" />
        </svg>
      </div>
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{short}</p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="text-slate-500">Typical duration</span>
        <span className="font-medium text-ink">{duration}</span>
      </div>
      <Link href={`/treatments/${slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-dark">
        Learn more <span aria-hidden="true">→</span>
        <span className="sr-only">about {title}</span>
      </Link>
    </article>
  );
}
