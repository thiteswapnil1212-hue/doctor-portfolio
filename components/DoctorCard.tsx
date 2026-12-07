import Image from "next/image";
import { doctor } from "@/data/doctor";

type DoctorCardProps = {
  className?: string;
};

export function DoctorCard({ className = "" }: DoctorCardProps) {
  return (
    <figure className={className}>
      <div className={`relative min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-[#E8F2F0] sm:min-h-[360px] ${className}`}>
        <Image src={doctor.doctorPhoto} alt={`Portrait illustration of ${doctor.name}`} fill priority sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px" className="object-cover" />
      </div>
      <figcaption className="mt-2 text-center text-xs text-slate-500">Sample photo — will be replaced with the doctor's real photo</figcaption>
    </figure>
  );
}
