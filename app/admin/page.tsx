import Link from "next/link";
import { AdminPanel } from "./AdminPanel";

export default function AdminPage() {
  return <main className="min-h-screen bg-[#F7FAF9] px-4 py-8 sm:px-8 sm:py-12"><div className="mx-auto max-w-5xl"><Link href="/" className="mb-6 inline-flex min-h-10 items-center text-sm font-semibold text-teal transition-colors hover:text-teal-dark">← Back to Home</Link><p className="mt-2 text-sm text-slate-600">Photos and videos — saved in this browser on this device only.</p><p className="mt-1 mb-7 text-sm text-slate-600">Agar aap phone ya browser badalte hain, to ye photos yahan nahi dikhengi.</p><AdminPanel /></div></main>;
}
