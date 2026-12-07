import Dexie, { type Table } from "dexie";

export type MediaType = "photo" | "video";

export type MediaItem = {
  id?: number;
  type: MediaType;
  title: string;
  /** Photos use a persistent data URL; videos use their original YouTube URL. */
  url: string;
  createdAt: number;
};

export type PatientRecord = {
  id?: number;
  patientName: string;
  treatment: string;
  date: string;
  notes: string;
  isSample?: boolean;
};

class DoctorDatabase extends Dexie {
  media!: Table<MediaItem, number>;
  records!: Table<PatientRecord, number>;

  constructor() {
    super("doctorDB");
    this.version(1).stores({ media: "++id, type, createdAt" });
    this.version(2)
      .stores({ media: "++id, type, createdAt", records: "++id, date" })
      .upgrade(async (transaction) => {
        const records = transaction.table("records");
        if (await records.count() === 0) {
          await records.bulkAdd([
            { patientName: "Sample Patient One", treatment: "Routine Checkup", date: "2026-01-15", notes: "Sample record only — replace with real patient information.", isSample: true },
            { patientName: "Sample Patient Two", treatment: "Braces Consultation", date: "2026-02-02", notes: "Sample record only — replace with real patient information.", isSample: true },
          ]);
        }
      });
  }
}

export const db = new DoctorDatabase();
