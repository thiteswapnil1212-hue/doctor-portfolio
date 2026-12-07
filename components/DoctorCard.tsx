"use client";

import Image from "next/image";
import { useLiveQuery } from "dexie-react-hooks";
import { doctor } from "@/data/doctor";
import { db } from "@/lib/db";

type DoctorCardProps = {
  className?: string;
};

export function DoctorCard({ className = "" }: DoctorCardProps) {
  const profile = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  const photo = profile?.doctorPhoto ?? doctor.doctorPhoto;
  return (
    <figure className={className}>
      <div className={`relative min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-[#E8F2F0] sm:min-h-[360px] ${className}`}>
        {photo.startsWith("data:") ? <img src={photo} alt={`Portrait of ${doctor.name}`} className="absolute inset-0 h-full w-full object-cover" /> : <Image src={photo} alt={`Portrait of ${doctor.name}`} fill priority sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px" className="object-cover" />}
      </div>
      <figcaption className="mt-2 text-center text-xs text-slate-500">Sample photo — will be replaced with the doctor's real photo</figcaption>
    </figure>
  );
}
