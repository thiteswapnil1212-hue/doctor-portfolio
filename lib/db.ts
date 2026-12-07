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

class DoctorDatabase extends Dexie {
  media!: Table<MediaItem, number>;

  constructor() {
    super("doctorDB");
    this.version(1).stores({ media: "++id, type, createdAt" });
  }
}

export const db = new DoctorDatabase();
