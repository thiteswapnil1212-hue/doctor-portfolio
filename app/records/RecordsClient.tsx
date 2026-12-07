"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useState, type FormEvent } from "react";
import { db } from "@/lib/db";

export function RecordsClient() {
  const records = useLiveQuery(() => db.records.orderBy("date").reverse().toArray(), [], []);
  const [patientName, setPatientName] = useState("");
  const [treatment, setTreatment] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  async function addRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await db.records.add({ patientName: patientName.trim(), treatment: treatment.trim(), date, notes: notes.trim() });
    setPatientName("");
    setTreatment("");
    setDate("");
    setNotes("");
    setMessage("Record saved in this browser.");
  }

  async function deleteRecord(id?: number) {
    if (id !== undefined) await db.records.delete(id);
  }

  return <div className="space-y-10">
    <p className="rounded-2xl border border-teal/15 bg-[#E8F2F0] p-5 text-sm leading-6 text-teal-dark">Local records only — stored in this browser on this device. Cloud sync and Drive storage will come later.</p>
    <form onSubmit={addRecord} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7">
      <h2 className="font-display text-2xl text-ink">Add patient record</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="patient-name" className="text-sm font-semibold text-ink">Patient name</label><input id="patient-name" value={patientName} onChange={(event) => setPatientName(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" /></div>
        <div><label htmlFor="treatment" className="text-sm font-semibold text-ink">Treatment</label><input id="treatment" value={treatment} onChange={(event) => setTreatment(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" /></div>
        <div><label htmlFor="record-date" className="text-sm font-semibold text-ink">Date</label><input id="record-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" /></div>
        <div className="sm:col-span-2"><label htmlFor="record-notes" className="text-sm font-semibold text-ink">Notes</label><textarea id="record-notes" value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" /></div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4"><button className="min-h-12 rounded-full bg-teal px-6 text-sm font-semibold text-white hover:bg-teal-dark">Save record</button>{message && <p role="status" className="text-sm text-teal-dark">{message}</p>}</div>
    </form>
    <section>
      <h2 className="font-display text-2xl text-ink">Saved records</h2>
      <ul className="mt-5 space-y-4">
        {records.map((record) => <li key={record.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-3"><h3 className="break-words font-display text-xl text-ink">{record.patientName}</h3>{record.isSample && <span className="rounded-full bg-[#F4EEDF] px-3 py-1 text-xs font-semibold text-[#80652E]">Sample record</span>}</div><p className="mt-2 text-sm text-teal-dark">{record.treatment} <span className="px-1 text-slate-400">·</span> {record.date}</p>{record.notes && <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-muted">{record.notes}</p>}</div><button onClick={() => deleteRecord(record.id)} className="min-h-12 shrink-0 rounded-full border border-red-200 px-5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></div></li>)}
      </ul>
    </section>
  </div>;
}
