import { doctor } from "@/data/doctor";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "Learning Centre", href: "/learning-centre" },
  { label: "Media", href: "/media" },
  { label: "Camera", href: "/camera" },
  { label: "Records", href: "/records" },
];

export function Header({ brandName = doctor.name }: { brandName?: string } = {}) {
  return (
    <header className="border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:px-10">
        <a href="/" className="font-display text-lg font-semibold leading-tight text-teal-dark sm:text-xl">
          {brandName}
        </a>
        <nav aria-label="Main navigation" className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 text-sm text-slate-600 sm:order-none sm:w-auto sm:gap-6 sm:pb-0">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="whitespace-nowrap transition hover:text-teal">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="hidden text-sm font-medium text-slate-700 lg:inline">{doctor.phone}</a>
          <a href={`tel:${doctor.phone.replaceAll(" ", "")}`} className="rounded-full bg-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark">Appointment</a>
        </div>
      </div>
    </header>
  );
}
