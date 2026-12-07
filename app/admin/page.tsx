import { AdminPanel } from "./AdminPanel";

export default function AdminPage() {
  return <main className="min-h-screen bg-[#F7FAF9] px-4 py-8 sm:px-8 sm:py-12"><div className="mx-auto max-w-5xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Local media management</p><p className="mt-2 mb-7 text-sm text-slate-600">Media is stored in this browser on this device.</p><AdminPanel /></div></main>;
}
