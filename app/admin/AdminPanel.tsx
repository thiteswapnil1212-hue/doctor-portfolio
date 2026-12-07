"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { db, type DoctorAward, type EditableDoctorProfile, type EditableSocialLinks, type InnovationContent, type LearningGuideContent, type MediaItem, type PatientTestimonial, type TreatmentContent } from "@/lib/db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { doctor, innovations as defaultInnovations, learningGuides as defaultLearningGuides, socialLinks as defaultSocialLinks, treatments as defaultTreatments } from "@/data/doctor";

// TEMP password for this local-only prototype; change before real use.
const TEMP_ADMIN_PASSWORD = "admin123";
const defaultProfile: EditableDoctorProfile = { id: "profile", doctorPhoto: doctor.doctorPhoto, about: doctor.about, experienceYears: doctor.experienceYears, specializations: doctor.specializations, phone: doctor.phone, whatsapp: doctor.whatsapp, timings: doctor.timings, consultationFee: doctor.consultationFee };
const defaultSocialSettings: EditableSocialLinks = { id: "socialLinks", youtube: defaultSocialLinks.find((item) => item.platform === "YouTube")?.url ?? "", instagram: defaultSocialLinks.find((item) => item.platform === "Instagram")?.url ?? "", facebook: defaultSocialLinks.find((item) => item.platform === "Facebook")?.url ?? "" };

export function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoTitle, setPhotoTitle] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [message, setMessage] = useState("");
  const [testimonialName, setTestimonialName] = useState("");
  const [testimonialText, setTestimonialText] = useState("");
  const [awardTitle, setAwardTitle] = useState("");
  const [awardYear, setAwardYear] = useState("");
  const [contentMessage, setContentMessage] = useState("");
  const [innovationTitle, setInnovationTitle] = useState("");
  const [innovationDescription, setInnovationDescription] = useState("");
  const [settingsMessage, setSettingsMessage] = useState("");
  const [profilePhotoPreview, setProfilePhotoPreview] = useState("");
  const items = useLiveQuery(() => db.media.orderBy("createdAt").reverse().toArray(), [], []);
  const testimonials = useLiveQuery(() => db.testimonials.toArray(), [], []);
  const awards = useLiveQuery(() => db.awards.toArray(), [], []);
  const savedTreatments = useLiveQuery(() => db.treatments.toArray(), [], []);
  const savedGuides = useLiveQuery(() => db.learningGuides.toArray(), [], []);
  const innovations = useLiveQuery(() => db.innovations.toArray(), [], []);
  const profileSettings = useLiveQuery(() => db.profileSettings.get("profile"), [], null);
  const socialSettings = useLiveQuery(() => db.socialSettings.get("socialLinks"), [], null);
  const treatmentsBySlug = new Map(savedTreatments.map((item) => [item.slug, item]));
  const treatments = [...defaultTreatments.map((item) => treatmentsBySlug.get(item.slug) ?? item), ...savedTreatments.filter((item) => !defaultTreatments.some((fallback) => fallback.slug === item.slug))];
  const guidesBySlug = new Map(savedGuides.map((item) => [item.slug, item]));
  const learningGuides = [...defaultLearningGuides.map((item) => guidesBySlug.get(item.slug) ?? item), ...savedGuides.filter((item) => !defaultLearningGuides.some((fallback) => fallback.slug === item.slug))];
  const visibleInnovations = innovations.length > 0 ? innovations : defaultInnovations;
  const editableProfile = profileSettings ?? defaultProfile;
  const editableSocials = socialSettings ?? defaultSocialSettings;

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === TEMP_ADMIN_PASSWORD) {
      window.sessionStorage.setItem("doctor-admin-authenticated", "true");
      setAuthenticated(true);
      setLoginError("");
    } else setLoginError("Wrong password");
  }

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Choose an image file.");
      event.target.value = "";
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setMessage("");
  }

  async function addPhoto(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!photo) return;
    const url = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read image"));
      reader.onerror = () => reject(new Error("Could not read image"));
      reader.readAsDataURL(photo);
    });
    await db.media.add({ type: "photo", title: photoTitle.trim() || photo.name, url, createdAt: Date.now() });
    setPhoto(null);
    setPhotoTitle("");
    setPhotoPreview("");
    setMessage("Photo saved.");
    const input = document.getElementById("photo-file") as HTMLInputElement | null;
    if (input) input.value = "";
  }

  async function addVideo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const embedUrl = getYouTubeEmbedUrl(videoUrl.trim());
    if (!embedUrl) {
      setMessage("Enter a valid YouTube link.");
      return;
    }
    await db.media.add({ type: "video", title: videoTitle.trim(), url: videoUrl.trim(), createdAt: Date.now() });
    setVideoTitle("");
    setVideoUrl("");
    setMessage("Video saved.");
  }

  async function deleteItem(item: MediaItem) {
    if (item.id !== undefined) await db.media.delete(item.id);
    if (item.type === "video" && message === "Video saved.") setMessage("");
  }

  async function addTestimonial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await db.testimonials.add({ patientName: testimonialName.trim(), text: testimonialText.trim() });
    setTestimonialName("");
    setTestimonialText("");
    setContentMessage("Testimonial saved locally.");
  }

  async function deleteTestimonial(item: PatientTestimonial) {
    if (item.id !== undefined) await db.testimonials.delete(item.id);
  }

  async function addAward(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await db.awards.add({ title: awardTitle.trim(), year: awardYear.trim() });
    setAwardTitle("");
    setAwardYear("");
    setContentMessage("Award saved locally.");
  }

  async function deleteAward(item: DoctorAward) {
    if (item.id !== undefined) await db.awards.delete(item.id);
  }

  async function saveTreatmentVideo(event: FormEvent<HTMLFormElement>, item: TreatmentContent) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("videoUrl") ?? "").trim();
    if (value && !getYouTubeEmbedUrl(value)) {
      setContentMessage("Enter a valid YouTube link or leave the field empty.");
      return;
    }
    await db.treatments.put({ ...item, videoUrl: value });
    setContentMessage(`${item.title} video link saved locally.`);
  }

  async function saveGuideVideo(event: FormEvent<HTMLFormElement>, item: LearningGuideContent) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("videoUrl") ?? "").trim();
    if (value && !getYouTubeEmbedUrl(value)) {
      setContentMessage("Enter a valid YouTube link or leave the field empty.");
      return;
    }
    await db.learningGuides.put({ ...item, videoUrl: value });
    setContentMessage(`${item.title} video link saved locally.`);
  }

  async function addInnovation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (await db.innovations.count() === 0) await db.innovations.bulkPut(defaultInnovations);
    await db.innovations.add({ title: innovationTitle.trim(), description: innovationDescription.trim() });
    setInnovationTitle("");
    setInnovationDescription("");
    setContentMessage("Innovation saved locally.");
  }

  async function deleteInnovation(item: InnovationContent) {
    if (item.id !== undefined) {
      await db.innovations.delete(item.id);
      return;
    }
    await db.innovations.bulkPut(defaultInnovations);
    const saved = (await db.innovations.toArray()).find((entry) => entry.title === item.title);
    if (saved?.id !== undefined) await db.innovations.delete(saved.id);
  }

  async function saveDoctorProfile(event: FormEvent<HTMLFormElement>, current: EditableDoctorProfile) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const file = values.get("doctorPhoto");
    let doctorPhoto = current.doctorPhoto;
    if (file instanceof File && file.size > 0) {
      if (!file.type.startsWith("image/")) {
        setSettingsMessage("Choose an image file for the doctor photo.");
        return;
      }
      doctorPhoto = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read image"));
        reader.onerror = () => reject(new Error("Could not read image"));
        reader.readAsDataURL(file);
      });
    }
    await db.profileSettings.put({
      ...current,
      doctorPhoto,
      about: String(values.get("about") ?? "").trim(),
      experienceYears: Number(values.get("experienceYears")),
      specializations: String(values.get("specializations") ?? "").split(",").map((item) => item.trim()).filter(Boolean),
    });
    setProfilePhotoPreview("");
    setSettingsMessage("Doctor profile saved locally.");
    const input = document.getElementById("profile-photo") as HTMLInputElement | null;
    if (input) input.value = "";
  }

  async function saveContactSettings(event: FormEvent<HTMLFormElement>, current: EditableDoctorProfile) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    await db.profileSettings.put({
      ...current,
      phone: String(values.get("phone") ?? "").trim(),
      whatsapp: String(values.get("whatsapp") ?? "").trim(),
      timings: String(values.get("timings") ?? "").trim(),
      consultationFee: Number(values.get("consultationFee")),
    });
    setSettingsMessage("Contact details saved locally.");
  }

  async function saveSocialSettings(event: FormEvent<HTMLFormElement>, current: EditableSocialLinks) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    await db.socialSettings.put({
      id: "socialLinks",
      youtube: String(values.get("youtube") ?? "").trim(),
      instagram: String(values.get("instagram") ?? "").trim(),
      facebook: String(values.get("facebook") ?? "").trim(),
    });
    setSettingsMessage("Social links saved locally.");
  }

  if (!authenticated) return <form onSubmit={login} className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"><h1 className="font-display text-3xl text-ink">Admin login</h1><label htmlFor="admin-password" className="mt-6 block text-sm font-semibold text-ink">Password</label><input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" required />{loginError && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{loginError}</p>}<button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Log in</button></form>;

  return <div className="space-y-8">
    <a href="/camera" className="inline-flex min-h-12 items-center rounded-full border border-teal/30 bg-white px-6 text-sm font-semibold text-teal hover:border-teal">Open Camera</a>
    <section className="grid min-w-0 gap-6 lg:grid-cols-2">
      <form onSubmit={addPhoto} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Photo</h2><label className="mt-5 block text-sm font-semibold text-ink" htmlFor="photo-file">Photo file</label><input id="photo-file" type="file" accept="image/*" onChange={choosePhoto} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 p-2 text-sm file:mr-3 file:min-h-9 file:rounded-lg file:border-0 file:bg-[#E8F2F0] file:px-3 file:font-semibold file:text-teal" required />{photoPreview && <img src={photoPreview} alt="Selected photo preview" className="mt-4 max-h-64 w-full rounded-xl object-contain" />}<label className="mt-4 block text-sm font-semibold text-ink" htmlFor="photo-title">Title (optional)</label><input id="photo-title" value={photoTitle} onChange={(event) => setPhotoTitle(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark" disabled={!photo}>Save Photo</button></form>
      <form onSubmit={addVideo} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Video</h2><label className="mt-5 block text-sm font-semibold text-ink" htmlFor="video-title">Title</label><input id="video-title" value={videoTitle} onChange={(event) => setVideoTitle(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" required /><label className="mt-4 block text-sm font-semibold text-ink" htmlFor="video-url">YouTube link</label><input id="video-url" type="url" inputMode="url" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="https://www.youtube.com/watch?v=..." className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" required /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Video</button></form>
    </section>
    {message && <p role="status" className="text-sm font-medium text-teal-dark">{message}</p>}
    <section><h2 className="font-display text-2xl text-ink">Existing media</h2>{items.length === 0 ? <p className="mt-3 text-slate-500">No media added yet.</p> : <ul className="mt-4 space-y-3">{items.map((item) => <li key={item.id} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}</p><p className="mt-1 text-sm text-slate-500">{item.type === "photo" ? "Photo" : "Video"}</p></div><button onClick={() => deleteItem(item)} className="min-h-12 shrink-0 rounded-full border border-red-200 px-5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></li>)}</ul>}</section>
    <p className="text-sm leading-6 text-slate-500">Testimonials and awards are stored in this browser on this device only.</p>
    {contentMessage && <p role="status" className="text-sm font-medium text-teal-dark">{contentMessage}</p>}
    <section className="grid min-w-0 gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-5">
        <form onSubmit={addTestimonial} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Testimonial</h2><label htmlFor="testimonial-name" className="mt-5 block text-sm font-semibold text-ink">Patient name</label><input id="testimonial-name" value={testimonialName} onChange={(event) => setTestimonialName(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="testimonial-text" className="mt-4 block text-sm font-semibold text-ink">Testimonial</label><textarea id="testimonial-text" value={testimonialText} onChange={(event) => setTestimonialText(event.target.value)} required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Testimonial</button></form>
        <section><h3 className="font-display text-xl text-ink">Existing Testimonials</h3><ul className="mt-3 space-y-3">{testimonials.map((item) => <li key={item.id} className="flex min-w-0 items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.patientName}{item.isSample ? " (sample)" : ""}</p><p className="mt-1 break-words text-sm leading-6 text-muted">{item.text}</p></div><button onClick={() => deleteTestimonial(item)} className="min-h-12 shrink-0 rounded-full border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></li>)}</ul></section>
      </div>
      <div className="min-w-0 space-y-5">
        <form onSubmit={addAward} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Award</h2><label htmlFor="award-title" className="mt-5 block text-sm font-semibold text-ink">Title</label><input id="award-title" value={awardTitle} onChange={(event) => setAwardTitle(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="award-year" className="mt-4 block text-sm font-semibold text-ink">Year</label><input id="award-year" inputMode="numeric" value={awardYear} onChange={(event) => setAwardYear(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Award</button></form>
        <section><h3 className="font-display text-xl text-ink">Existing Awards</h3><ul className="mt-3 space-y-3">{awards.map((item) => <li key={item.id} className="flex min-w-0 items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}{item.isSample ? " (sample)" : ""}</p><p className="mt-1 text-sm text-muted">{item.year || "Year not set"}</p></div><button onClick={() => deleteAward(item)} className="min-h-12 shrink-0 rounded-full border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></li>)}</ul></section>
      </div>
    </section>
    <p className="text-sm leading-6 text-slate-500">Treatments, learning guides, and innovations are stored in this browser on this device only.</p>
    <section className="space-y-8">
      <section><h2 className="font-display text-2xl text-ink">Treatment video links</h2><div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">{treatments.map((item) => <form key={`${item.slug}-${item.videoUrl}`} onSubmit={(event) => saveTreatmentVideo(event, item)} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"><h3 className="font-display text-lg text-ink">{item.title}</h3><label htmlFor={`treatment-video-${item.slug}`} className="mt-4 block text-sm font-semibold text-ink">YouTube video link</label><input id={`treatment-video-${item.slug}`} name="videoUrl" type="url" defaultValue={item.videoUrl} placeholder="Leave empty for no video" className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-4 min-h-12 w-full rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark">Save video link</button></form>)}</div></section>
      <section><h2 className="font-display text-2xl text-ink">Learning guide video links</h2><div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">{learningGuides.map((item) => <form key={`${item.slug}-${item.videoUrl}`} onSubmit={(event) => saveGuideVideo(event, item)} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"><h3 className="font-display text-lg text-ink">{item.title}</h3><label htmlFor={`guide-video-${item.slug}`} className="mt-4 block text-sm font-semibold text-ink">YouTube video link</label><input id={`guide-video-${item.slug}`} name="videoUrl" type="url" defaultValue={item.videoUrl} placeholder="Leave empty for no video" className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-4 min-h-12 w-full rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark">Save video link</button></form>)}</div></section>
      <section className="grid min-w-0 gap-6 lg:grid-cols-2">
        <form onSubmit={addInnovation} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Innovation</h2><label htmlFor="innovation-title" className="mt-5 block text-sm font-semibold text-ink">Title</label><input id="innovation-title" value={innovationTitle} onChange={(event) => setInnovationTitle(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="innovation-description" className="mt-4 block text-sm font-semibold text-ink">Description</label><textarea id="innovation-description" value={innovationDescription} onChange={(event) => setInnovationDescription(event.target.value)} required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Innovation</button></form>
        <div><h2 className="font-display text-2xl text-ink">Existing Innovations</h2><ul className="mt-4 space-y-3">{visibleInnovations.map((item) => <li key={item.title} className="flex min-w-0 items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}</p><p className="mt-1 break-words text-sm leading-6 text-muted">{item.description}</p></div><button onClick={() => deleteInnovation(item)} className="min-h-12 shrink-0 rounded-full border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></li>)}</ul></div>
      </section>
    </section>
    <p className="text-sm leading-6 text-slate-500">Doctor profile, social links, and contact details are stored in this browser on this device only.</p>
    {settingsMessage && <p role="status" className="text-sm font-medium text-teal-dark">{settingsMessage}</p>}
    <section className="grid min-w-0 gap-6 lg:grid-cols-2">
      {<form key={profileSettings ? "saved-profile" : "default-profile"} onSubmit={(event) => saveDoctorProfile(event, editableProfile)} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Doctor Profile</h2><label htmlFor="profile-photo" className="mt-5 block text-sm font-semibold text-ink">Doctor photo</label><input id="profile-photo" name="doctorPhoto" type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setProfilePhotoPreview(URL.createObjectURL(file)); }} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 p-2 text-sm file:mr-3 file:min-h-9 file:rounded-lg file:border-0 file:bg-[#E8F2F0] file:px-3 file:font-semibold file:text-teal" />{profilePhotoPreview && <img src={profilePhotoPreview} alt="New doctor photo preview" className="mt-4 max-h-64 w-full rounded-xl object-contain" />}<label htmlFor="profile-about" className="mt-4 block text-sm font-semibold text-ink">Introduction</label><textarea id="profile-about" name="about" defaultValue={editableProfile.about} required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal" /><label htmlFor="profile-specializations" className="mt-4 block text-sm font-semibold text-ink">Specializations (comma separated)</label><input id="profile-specializations" name="specializations" defaultValue={editableProfile.specializations.join(", ")} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="profile-experience" className="mt-4 block text-sm font-semibold text-ink">Years of experience</label><input id="profile-experience" name="experienceYears" type="number" min="0" defaultValue={editableProfile.experienceYears} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Doctor Profile</button></form>}
      {<form key={socialSettings ? "saved-socials" : "default-socials"} onSubmit={(event) => saveSocialSettings(event, editableSocials)} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Social Links</h2>{(["youtube", "instagram", "facebook"] as const).map((platform) => <div key={platform}><label htmlFor={`social-${platform}`} className="mt-5 block text-sm font-semibold capitalize text-ink">{platform} link</label><input id={`social-${platform}`} name={platform} type="url" defaultValue={editableSocials[platform]} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /></div>)}<button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Social Links</button></form>}
      {<form key={profileSettings ? "saved-contact" : "default-contact"} onSubmit={(event) => saveContactSettings(event, editableProfile)} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Contact Details</h2><label htmlFor="contact-phone" className="mt-5 block text-sm font-semibold text-ink">Phone</label><input id="contact-phone" name="phone" type="tel" defaultValue={editableProfile.phone} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="contact-whatsapp" className="mt-4 block text-sm font-semibold text-ink">WhatsApp number</label><input id="contact-whatsapp" name="whatsapp" defaultValue={editableProfile.whatsapp} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="contact-timings" className="mt-4 block text-sm font-semibold text-ink">Clinic timings</label><input id="contact-timings" name="timings" defaultValue={editableProfile.timings} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="contact-fee" className="mt-4 block text-sm font-semibold text-ink">Consultation fee</label><input id="contact-fee" name="consultationFee" type="number" min="0" defaultValue={editableProfile.consultationFee} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Contact Details</button></form>}
    </section>
  </div>;
}

