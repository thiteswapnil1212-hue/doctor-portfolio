type DoctorCardProps = {
  className?: string;
  label?: string;
};

export function DoctorCard({ className = "", label = "Doctor Photo" }: DoctorCardProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`photo-placeholder flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-200 bg-[#F1F5F4] text-sm font-medium tracking-wide text-slate-500 sm:min-h-[360px] ${className}`}
    >
      <span>{label}</span>
    </div>
  );
}
