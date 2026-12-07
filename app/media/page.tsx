import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MediaGallery } from "./MediaGallery";

export default function MediaPage() {
  return <><Header /><main className="min-h-[55vh]"><section className="bg-[#F7FAF9]"><div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Clinic moments</p><h1 className="mt-3 font-display text-4xl text-teal-dark sm:text-5xl">Media Gallery</h1></div></section><section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10"><MediaGallery /></section></main><Footer /></>;
}
