import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CameraCapture } from "./CameraCapture";

export default function CameraPage() {
  return <><Header /><main className="min-h-[55vh] bg-[#F7FAF9]"><div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Capture moments</p><h1 className="mt-3 font-display text-4xl text-teal-dark sm:text-5xl">Camera</h1><div className="mt-8"><CameraCapture /></div></div></main><Footer /></>;
}
