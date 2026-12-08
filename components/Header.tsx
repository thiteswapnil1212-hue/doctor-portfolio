"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { doctor } from "@/data/doctor";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "Learning Centre", href: "/learning-centre" },
  { label: "Media", href: "/media" },
  { label: "Records", href: "/records" },
];

export function Header({ brandName = doctor.name }: { brandName?: string } = {}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return (
    <header className="border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:px-10">
        <a href="/" className="flex min-h-11 items-center font-display text-lg font-semibold leading-tight text-teal-dark sm:text-xl">
          {brandName}
        </a>
        <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-main-navigation" onClick={() => setMenuOpen((open) => !open)} className="flex min-h-11 min-w-11 items-center justify-center text-2xl text-teal-dark md:hidden">
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        <nav id="mobile-main-navigation" aria-label="Main navigation" className={`${menuOpen ? "flex" : "hidden"} order-3 w-full flex-col gap-1 pb-1 text-sm text-slate-600 md:hidden`}>
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center border-b-2 px-2 transition-colors hover:text-teal ${active ? "border-[#C9A86A] font-semibold text-teal" : "border-transparent text-slate-600"}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm text-slate-600 md:flex md:gap-6">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return <a key={item.label} href={item.href} aria-current={active ? "page" : undefined} className={`relative flex min-h-11 shrink-0 items-center whitespace-nowrap border-b-2 py-1 transition-colors hover:text-teal md:min-h-0 ${active ? "border-[#C9A86A] font-semibold text-teal" : "border-transparent text-slate-600"}`}>{item.label}</a>;
          })}
        </nav>
      </div>
    </header>
  );
}
