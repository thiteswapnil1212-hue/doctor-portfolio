"use client";

import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  return (
    <header className="border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:px-10">
        <a href="/" className="font-display text-lg font-semibold leading-tight text-teal-dark sm:text-xl">
          {brandName}
        </a>
        <nav aria-label="Main navigation" className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 text-sm text-slate-600 sm:order-none sm:w-auto sm:gap-6 sm:pb-0">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`)) ? "page" : undefined}
              className={`relative shrink-0 whitespace-nowrap py-1 transition-colors hover:text-teal ${pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`)) ? "font-semibold text-teal after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#C9A86A] after:content-['']" : "text-slate-600"}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
