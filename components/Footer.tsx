"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { doctor } from "@/data/doctor";
import { db } from "@/lib/db";

export function Footer() {
  const profile = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  const phone = profile?.phone ?? doctor.phone;
  const whatsapp = profile?.whatsapp ?? doctor.whatsapp;
  return (
    <footer className="bg-[#123F3C] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
        <div>
          <p className="font-display text-2xl sm:text-3xl">{doctor.name}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Quick links</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
            <a href="/" className="flex min-h-11 items-center hover:text-white md:min-h-0">Home</a>
            <a href="/treatments" className="flex min-h-11 items-center hover:text-white md:min-h-0">Treatments</a>
            <a href="/learning-centre" className="flex min-h-11 items-center hover:text-white md:min-h-0">Learning Centre</a>
            <a href="/media" className="flex min-h-11 items-center hover:text-white md:min-h-0">Media</a>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Contact</h2>
          <div className="mt-3 max-w-xs space-y-1 text-sm leading-6 text-white/70">
            <p>{doctor.clinicAddress}</p>
            <p>{profile?.timings ?? doctor.timings}</p>
            <p>Consultation fee: ₹{profile?.consultationFee ?? doctor.consultationFee}</p>
            <a href={`tel:${phone.replaceAll(" ", "")}`} className="flex min-h-11 w-fit items-center transition-colors hover:text-white md:min-h-0">{phone}</a>
            <a href={`https://wa.me/${whatsapp}`} className="flex min-h-11 w-fit items-center transition-colors hover:text-white md:min-h-0">WhatsApp contact</a>
            <p className="pt-2 text-xs text-white/55">Contact details are stored locally in this browser for now.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-4 text-center text-xs text-white/60">
        Sample website — doctor information is placeholder
      </div>
    </footer>
  );
}
