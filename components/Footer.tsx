import { doctor } from "@/data/doctor";

export function Footer() {
  return (
    <footer className="bg-[#123F3C] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
        <div>
          <p className="font-display text-2xl sm:text-3xl">{doctor.name}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Quick links</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/treatments" className="hover:text-white">Treatments</a>
            <a href="/learning-centre" className="hover:text-white">Learning Centre</a>
            <a href="/media" className="hover:text-white">Media</a>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Contact</h2>
          <div className="mt-3 max-w-xs space-y-1 text-sm leading-6 text-white/70">
            <p>{doctor.clinicAddress}</p>
            <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="block hover:text-white">{doctor.phone}</a>
            <a href={`https://wa.me/${doctor.whatsapp}`} className="block hover:text-white">WhatsApp contact</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-4 text-center text-xs text-white/60">
        Sample website — doctor information is placeholder
      </div>
    </footer>
  );
}
