import Dexie, { type Table } from "dexie";
import { doctor, innovations, learningGuides, socialLinks, treatments } from "../data/doctor";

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

export type PatientTestimonial = {
  id?: number;
  patientName: string;
  text: string;
  isSample?: boolean;
};

export type DoctorAward = {
  id?: number;
  title: string;
  year: string;
  isSample?: boolean;
};

export type TreatmentContent = (typeof treatments)[number];
export type LearningGuideContent = (typeof learningGuides)[number];
export type InnovationContent = { id?: number; title: string; description: string };

export type EditableDoctorProfile = {
  id: "profile";
  doctorPhoto: string;
  about: string;
  experienceYears: number;
  specializations: string[];
  phone: string;
  whatsapp: string;
  timings: string;
  consultationFee: number;
};

export type EditableSocialLinks = {
  id: "socialLinks";
  youtube: string;
  instagram: string;
  facebook: string;
};

class DoctorDatabase extends Dexie {
  media!: Table<MediaItem, number>;
  records!: Table<PatientRecord, number>;
  testimonials!: Table<PatientTestimonial, number>;
  awards!: Table<DoctorAward, number>;
  treatments!: Table<TreatmentContent, string>;
  learningGuides!: Table<LearningGuideContent, string>;
  innovations!: Table<InnovationContent, number>;
  profileSettings!: Table<EditableDoctorProfile, string>;
  socialSettings!: Table<EditableSocialLinks, string>;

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
    this.version(3)
      .stores({ media: "++id, type, createdAt", records: "++id, date", testimonials: "++id", awards: "++id" })
      .upgrade(async (transaction) => {
        const testimonials = transaction.table("testimonials");
        const awards = transaction.table("awards");
        if (await testimonials.count() === 0) {
          await testimonials.bulkAdd(doctor.testimonials.map((item) => ({ patientName: item.name, text: item.text, isSample: true })));
        }
        if (await awards.count() === 0) {
          await awards.bulkAdd(doctor.awards.map((title) => ({ title, year: "", isSample: true })));
        }
      });
    this.version(4)
      .stores({
        media: "++id, type, createdAt",
        records: "++id, date",
        testimonials: "++id",
        awards: "++id",
        treatments: "slug",
        learningGuides: "slug",
        innovations: "++id",
      })
      .upgrade(async (transaction) => {
        const treatmentTable = transaction.table("treatments");
        const guideTable = transaction.table("learningGuides");
        const innovationTable = transaction.table("innovations");
        if (await treatmentTable.count() === 0) await treatmentTable.bulkAdd(treatments);
        if (await guideTable.count() === 0) await guideTable.bulkAdd(learningGuides);
        if (await innovationTable.count() === 0) await innovationTable.bulkAdd(innovations);
      });
    this.version(5)
      .stores({
        media: "++id, type, createdAt",
        records: "++id, date",
        testimonials: "++id",
        awards: "++id",
        treatments: "slug",
        learningGuides: "slug",
        innovations: "++id",
        profileSettings: "id",
        socialSettings: "id",
      })
      .upgrade(async (transaction) => {
        const profileSettings = transaction.table("profileSettings");
        const socialSettings = transaction.table("socialSettings");
        if (!await profileSettings.get("profile")) {
          await profileSettings.add({
            id: "profile",
            doctorPhoto: doctor.doctorPhoto,
            about: doctor.about,
            experienceYears: doctor.experienceYears,
            specializations: doctor.specializations,
            phone: doctor.phone,
            whatsapp: doctor.whatsapp,
            timings: doctor.timings,
            consultationFee: doctor.consultationFee,
          });
        }
        if (!await socialSettings.get("socialLinks")) {
          const links = Object.fromEntries(socialLinks.map(({ platform, url }) => [platform.toLowerCase(), url]));
          await socialSettings.add({ id: "socialLinks", youtube: links.youtube, instagram: links.instagram, facebook: links.facebook });
        }
      });
  }
}

export const db = new DoctorDatabase();
