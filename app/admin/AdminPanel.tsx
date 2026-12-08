"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { db, type DoctorAward, type EditableDoctorProfile, type EditableSocialLinks, type InnovationContent, type LearningGuideContent, type MediaItem, type PatientTestimonial, type TreatmentContent } from "@/lib/db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { doctor, innovations as defaultInnovations, learningGuides as defaultLearningGuides, socialLinks as defaultSocialLinks, treatments as defaultTreatments } from "@/data/doctor";

// TEMP password for this local-only prototype; change before real use.
const TEMP_ADMIN_PASSWORD = "admin123";
const ADMIN_LOGIN_KEY = "doctor-admin-logged-in";
const CAMERA_SESSION_KEY = "doctor-admin-authenticated";
const defaultProfile: EditableDoctorProfile = { id: "profile", doctorPhoto: doctor.doctorPhoto, about: doctor.about, experienceYears: doctor.experienceYears, specializations: doctor.specializations, phone: doctor.phone, whatsapp: doctor.whatsapp, timings: doctor.timings, consultationFee: doctor.consultationFee };
const defaultSocialSettings: EditableSocialLinks = { id: "socialLinks", youtube: defaultSocialLinks.find((item) => item.platform === "YouTube")?.url ?? "", instagram: defaultSocialLinks.find((item) => item.platform === "Instagram")?.url ?? "", facebook: defaultSocialLinks.find((item) => item.platform === "Facebook")?.url ?? "" };

function SectionTitle({ title, href, link }: { title: string; href: string; link: string }) {
  return <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-2xl text-ink">{title}</h2><a href={href} className="text-sm font-semibold text-teal underline underline-offset-4">{link}</a></div>;
}

function Hint({ children }: { children: ReactNode }) {
  return <p className="mt-1 text-sm leading-5 text-slate-500">{children}</p>;
}

function imageFileError(file: File) {
  if (!["image/jpeg", "image/png"].includes(file.type)) return "Choose a JPG or PNG image.";
  if (file.size > 5 * 1024 * 1024) return "Choose an image up to 5 MB.";
  return "";
}

function fileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read image"));
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.readAsDataURL(file);
  });
}

function YouTubePreview({ url, title }: { url: string; title: string }) {
  const embedUrl = getYouTubeEmbedUrl(url.trim());
  if (!embedUrl) return null;
  const videoId = embedUrl.split("/").pop();
  if (!videoId) return null;
  return <a href={url} target="_blank" rel="noreferrer" className="mt-3 inline-flex max-w-full items-center gap-3 rounded-xl border border-slate-200 p-2 text-sm font-medium text-ink hover:border-teal/40">
    <img src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} alt={`${title} thumbnail`} className="h-16 w-28 rounded-lg object-cover" />
    <span className="min-w-0 truncate">{title}</span>
  </a>;
}

export function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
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
  const [editingInnovationId, setEditingInnovationId] = useState<number | null>(null);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [profilePhotoPreview, setProfilePhotoPreview] = useState("");
  const [editingMediaId, setEditingMediaId] = useState<number | null>(null);
  const [editingMediaTitle, setEditingMediaTitle] = useState("");
  const [editingMediaUrl, setEditingMediaUrl] = useState("");
  const [editingMediaPhoto, setEditingMediaPhoto] = useState<File | null>(null);
  const [editingMediaPhotoPreview, setEditingMediaPhotoPreview] = useState("");
  const [editingTestimonialId, setEditingTestimonialId] = useState<number | null>(null);
  const [editingAwardId, setEditingAwardId] = useState<number | null>(null);
  const [pendingDelete, setPendingDelete] = useState<{ action: () => Promise<void> } | null>(null);
  const [videoPreviewUrls, setVideoPreviewUrls] = useState<Record<string, string>>({});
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

  useEffect(() => {
    const isLoggedIn = window.localStorage.getItem(ADMIN_LOGIN_KEY) === "yes";
    if (isLoggedIn) window.sessionStorage.setItem(CAMERA_SESSION_KEY, "true");
    setAuthenticated(isLoggedIn);
    setAuthChecked(true);
  }, []);

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === TEMP_ADMIN_PASSWORD) {
      window.localStorage.setItem(ADMIN_LOGIN_KEY, "yes");
      window.sessionStorage.setItem(CAMERA_SESSION_KEY, "true");
      setAuthenticated(true);
      setLoginError("");
    } else setLoginError("Wrong password");
  }

  function logout() {
    window.localStorage.removeItem(ADMIN_LOGIN_KEY);
    window.sessionStorage.removeItem(CAMERA_SESSION_KEY);
    setAuthenticated(false);
    setPassword("");
    setLoginError("");
  }

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    const error = imageFileError(file);
    if (error) {
      setMessage(error);
      setPhoto(null);
      setPhotoPreview("");
      event.target.value = "";
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setMessage("");
  }

  function chooseProfilePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    const error = imageFileError(file);
    if (error) {
      setSettingsMessage(error);
      setProfilePhotoPreview("");
      event.target.value = "";
      return;
    }
    setProfilePhotoPreview(URL.createObjectURL(file));
    setSettingsMessage("");
  }

  async function addPhoto(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!photo) return;
    const url = await fileAsDataUrl(photo);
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

  function beginEditMedia(item: MediaItem) {
    if (item.id === undefined) return;
    setEditingMediaId(item.id);
    setEditingMediaTitle(item.title);
    setEditingMediaUrl(item.url);
    setEditingMediaPhoto(null);
    setEditingMediaPhotoPreview("");
  }

  async function saveMediaEdit(event: FormEvent<HTMLFormElement>, item: MediaItem) {
    event.preventDefault();
    if (item.id === undefined) return;
    let url = item.url;
    if (item.type === "video") {
      if (!getYouTubeEmbedUrl(editingMediaUrl.trim())) {
        setMessage("Enter a valid YouTube link.");
        return;
      }
      url = editingMediaUrl.trim();
    } else if (editingMediaPhoto) {
      const error = imageFileError(editingMediaPhoto);
      if (error) {
        setMessage(error);
        return;
      }
      url = await fileAsDataUrl(editingMediaPhoto);
    }
    await db.media.update(item.id, { title: editingMediaTitle.trim(), url });
    setEditingMediaId(null);
    setEditingMediaPhoto(null);
    setEditingMediaPhotoPreview("");
    setMessage("Media updated.");
  }

  function askToDelete(action: () => Promise<void>) {
    setPendingDelete({ action });
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await pendingDelete.action();
    setPendingDelete(null);
  }

  async function saveTestimonial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editingTestimonialId !== null) await db.testimonials.update(editingTestimonialId, { patientName: testimonialName.trim(), text: testimonialText.trim() });
    else await db.testimonials.add({ patientName: testimonialName.trim(), text: testimonialText.trim() });
    setTestimonialName("");
    setTestimonialText("");
    setEditingTestimonialId(null);
    setContentMessage("Saved — testimonial updated.");
  }

  function beginEditTestimonial(item: PatientTestimonial) {
    if (item.id === undefined) return;
    setEditingTestimonialId(item.id);
    setTestimonialName(item.patientName);
    setTestimonialText(item.text);
    document.getElementById("testimonial-editor")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function deleteTestimonial(item: PatientTestimonial) {
    if (item.id !== undefined) await db.testimonials.delete(item.id);
  }

  async function saveAward(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editingAwardId !== null) await db.awards.update(editingAwardId, { title: awardTitle.trim(), year: awardYear.trim() });
    else await db.awards.add({ title: awardTitle.trim(), year: awardYear.trim() });
    setAwardTitle("");
    setAwardYear("");
    setEditingAwardId(null);
    setContentMessage("Saved — award updated.");
  }

  function beginEditAward(item: DoctorAward) {
    if (item.id === undefined) return;
    setEditingAwardId(item.id);
    setAwardTitle(item.title);
    setAwardYear(item.year);
    document.getElementById("award-editor")?.scrollIntoView({ behavior: "smooth", block: "center" });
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
    setContentMessage(`${item.title} video link saved.`);
  }

  async function saveGuideVideo(event: FormEvent<HTMLFormElement>, item: LearningGuideContent) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("videoUrl") ?? "").trim();
    if (value && !getYouTubeEmbedUrl(value)) {
      setContentMessage("Enter a valid YouTube link or leave the field empty.");
      return;
    }
    await db.learningGuides.put({ ...item, videoUrl: value });
    setContentMessage(`${item.title} video link saved.`);
  }

  async function addInnovation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editingInnovationId !== null) await db.innovations.update(editingInnovationId, { title: innovationTitle.trim(), description: innovationDescription.trim() });
    else {
      if (await db.innovations.count() === 0) await db.innovations.bulkPut(defaultInnovations);
      await db.innovations.add({ title: innovationTitle.trim(), description: innovationDescription.trim() });
    }
    setInnovationTitle("");
    setInnovationDescription("");
    setEditingInnovationId(null);
    setContentMessage(editingInnovationId === null ? "Saved — innovation added." : "Saved — innovation updated.");
  }

  async function beginEditInnovation(item: InnovationContent) {
    let savedItem = item;
    if (savedItem.id === undefined) {
      await db.innovations.bulkPut(defaultInnovations);
      savedItem = (await db.innovations.toArray()).find((entry) => entry.title === item.title) ?? item;
    }
    if (savedItem.id === undefined) return;
    setEditingInnovationId(savedItem.id);
    setInnovationTitle(savedItem.title);
    setInnovationDescription(savedItem.description);
    document.getElementById("innovation-editor")?.scrollIntoView({ behavior: "smooth", block: "center" });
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
      const error = imageFileError(file);
      if (error) {
        setSettingsMessage(error);
        return;
      }
      doctorPhoto = await fileAsDataUrl(file);
    }
    await db.profileSettings.put({
      ...current,
      doctorPhoto,
      about: String(values.get("about") ?? "").trim(),
      experienceYears: Number(values.get("experienceYears")),
      specializations: String(values.get("specializations") ?? "").split(",").map((item) => item.trim()).filter(Boolean),
    });
    setProfilePhotoPreview("");
    setSettingsMessage("Saved — doctor profile updated.");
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
    setSettingsMessage("Saved — contact details updated.");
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
    setSettingsMessage("Saved — social links updated.");
  }

  if (!authChecked) return null;
  if (!authenticated) return <form onSubmit={login} className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"><h1 className="font-display text-3xl text-ink">Admin login</h1><label htmlFor="admin-password" className="mt-6 block text-sm font-semibold text-ink">Password</label><input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" required />{loginError && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{loginError}</p>}<button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Log in</button></form>;

  return <div className="space-y-8">
    <div className="flex justify-end"><button type="button" onClick={logout} className="inline-flex min-h-12 items-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-teal hover:text-teal">Log out</button></div>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Doctor Profile" href="/" link="See on Home page" /><form key={profileSettings ? "saved-profile" : "default-profile"} onSubmit={(event) => saveDoctorProfile(event, editableProfile)} className="space-y-4">
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Current doctor photo</p>
          <img src={editableProfile.doctorPhoto} alt="Current doctor photo" className="mb-4 h-40 w-40 rounded-2xl object-cover" />
          <label htmlFor="profile-photo" className="block text-sm font-semibold text-ink">Doctor photo</label>
          <input id="profile-photo" name="doctorPhoto" type="file" accept="image/jpeg,image/png" onChange={chooseProfilePhoto} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 p-2 text-sm file:mr-3 file:min-h-9 file:rounded-lg file:border-0 file:bg-[#E8F2F0] file:px-3 file:font-semibold file:text-teal" />
          <Hint>JPG or PNG, up to 5 MB.</Hint>
          {profilePhotoPreview && <div className="mt-4"><p className="text-sm font-semibold text-ink">New photo preview</p><img src={profilePhotoPreview} alt="New doctor photo preview" className="mt-2 max-h-64 w-full rounded-xl object-contain" /></div>}
        </div>
        <div className="md:pb-1"><a href="/camera" className="inline-flex min-h-12 items-center rounded-full border border-teal/30 bg-white px-6 text-sm font-semibold text-teal hover:border-teal">Open Camera</a><Hint>Take a photo with the camera — this photo appears on the Home page.</Hint></div>
      </div>
      <div><label htmlFor="profile-about" className="block text-sm font-semibold text-ink">Introduction</label><Hint>A short introduction shown on the Home page.</Hint><textarea id="profile-about" name="about" defaultValue={editableProfile.about} required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal" /></div>
      <div><label htmlFor="profile-specializations" className="block text-sm font-semibold text-ink">Specializations</label><Hint>Separate each specialty with a comma.</Hint><input id="profile-specializations" name="specializations" defaultValue={editableProfile.specializations.join(", ")} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /></div>
      <div><label htmlFor="profile-experience" className="block text-sm font-semibold text-ink">Years of experience</label><Hint>This number appears beside your profile on the Home page.</Hint><input id="profile-experience" name="experienceYears" type="number" min="0" defaultValue={editableProfile.experienceYears} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /></div>
      <button className="min-h-14 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Doctor Profile</button></form></section>
    {settingsMessage && <p role="status" className="rounded-xl bg-[#E8F2F0] px-4 py-3 text-sm font-semibold text-teal-dark">{settingsMessage}</p>}
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Photos and Videos" href="/media" link="See on Media page" /><div className="grid min-w-0 gap-6 lg:grid-cols-2">
      <form onSubmit={addPhoto} className="min-w-0"><h3 className="font-display text-xl text-ink">Add Photo</h3><label className="mt-4 block text-sm font-semibold text-ink" htmlFor="photo-file">Photo file</label><Hint>Add an image to the Media gallery.</Hint><input id="photo-file" type="file" accept="image/jpeg,image/png" onChange={choosePhoto} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 p-2 text-sm file:mr-3 file:min-h-9 file:rounded-lg file:border-0 file:bg-[#E8F2F0] file:px-3 file:font-semibold file:text-teal" required /><Hint>JPG or PNG, up to 5 MB.</Hint>{photoPreview && <img src={photoPreview} alt="Selected photo preview" className="mt-4 max-h-64 w-full rounded-xl object-contain" />}<label className="mt-4 block text-sm font-semibold text-ink" htmlFor="photo-title">Photo title</label><Hint>This title appears under the photo.</Hint><input id="photo-title" value={photoTitle} onChange={(event) => setPhotoTitle(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><div className="mt-5 flex flex-wrap items-center gap-3"><button className="min-h-14 rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!photo}>Save Photo</button>{!photo && <span className="text-sm text-slate-500">Choose a photo first</span>}</div></form>
      <form onSubmit={addVideo} className="min-w-0"><h3 className="font-display text-xl text-ink">Add Video</h3><label className="mt-4 block text-sm font-semibold text-ink" htmlFor="video-title">Video title</label><Hint>This title appears in the Media gallery.</Hint><input id="video-title" value={videoTitle} onChange={(event) => setVideoTitle(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" required /><label className="mt-4 block text-sm font-semibold text-ink" htmlFor="video-url">YouTube link</label><input id="video-url" type="url" inputMode="url" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="https://www.youtube.com/watch?v=..." className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" required /><Hint>Open the video in the YouTube app, tap Share, then Copy link, and paste it here.</Hint><YouTubePreview url={videoUrl} title={videoTitle || "YouTube video preview"} /><button className="mt-5 min-h-14 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Video</button></form></div>
      {message && <p role="status" className="mt-5 rounded-xl bg-[#E8F2F0] px-4 py-3 text-sm font-semibold text-teal-dark">{message}</p>}<h3 className="mt-7 font-display text-xl text-ink">Existing media</h3>{items.length === 0 ? <p className="mt-3 text-slate-500">No media added yet.</p> : <ul className="mt-4 space-y-3">{items.map((item) => <li key={item.id} className="min-w-0 rounded-2xl border border-slate-200 p-4">{editingMediaId === item.id ? <form onSubmit={(event) => saveMediaEdit(event, item)} className="space-y-3"><label htmlFor={`media-title-${item.id}`} className="block text-sm font-semibold text-ink">Title</label><input id={`media-title-${item.id}`} value={editingMediaTitle} onChange={(event) => setEditingMediaTitle(event.target.value)} required className="min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" />{item.type === "video" ? <><label htmlFor={`media-url-${item.id}`} className="block text-sm font-semibold text-ink">YouTube video link</label><input id={`media-url-${item.id}`} type="url" value={editingMediaUrl} onChange={(event) => setEditingMediaUrl(event.target.value)} required className="min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><Hint>Open the video in the YouTube app, tap Share, then Copy link, and paste it here.</Hint><YouTubePreview url={editingMediaUrl} title={editingMediaTitle || "YouTube video preview"} /></> : <><label htmlFor={`media-photo-${item.id}`} className="block text-sm font-semibold text-ink">Replace photo (optional)</label><input id={`media-photo-${item.id}`} type="file" accept="image/jpeg,image/png" onChange={(event) => { const file = event.target.files?.[0] ?? null; if (!file) return; const error = imageFileError(file); if (error) { setMessage(error); event.target.value = ""; return; } setEditingMediaPhoto(file); setEditingMediaPhotoPreview(URL.createObjectURL(file)); setMessage(""); }} className="min-h-12 w-full rounded-xl border border-slate-300 p-2 text-sm" /><Hint>JPG or PNG, up to 5 MB.</Hint>{editingMediaPhotoPreview && <img src={editingMediaPhotoPreview} alt="Replacement photo preview" className="max-h-48 rounded-xl object-contain" />}</>}<div className="flex gap-3"><button className="min-h-11 rounded-full bg-teal px-5 text-sm font-semibold text-white">Save changes</button><button type="button" onClick={() => setEditingMediaId(null)} className="min-h-11 rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-700">Cancel</button></div></form> : <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}</p><p className="mt-1 text-sm text-slate-500">{item.type === "photo" ? "Photo" : "Video"}</p></div><div className="flex shrink-0 gap-2"><button type="button" onClick={() => beginEditMedia(item)} className="min-h-12 rounded-full border border-teal/30 px-5 text-sm font-semibold text-teal hover:border-teal">Edit</button><button type="button" onClick={() => askToDelete(() => deleteItem(item))} className="min-h-12 rounded-full border border-red-200 px-5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></div></div>}</li>)}</ul>}</section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Treatments" href="/treatments" link="See on Treatments page" /><p className="mb-4 text-sm text-slate-500">Paste an optional YouTube link for each treatment video.</p><div className="grid min-w-0 gap-4 sm:grid-cols-2">{treatments.map((item) => { const previewKey = `treatment-${item.slug}`; const previewUrl = videoPreviewUrls[previewKey] ?? item.videoUrl; return <form key={`${item.slug}-${item.videoUrl}`} onSubmit={(event) => saveTreatmentVideo(event, item)} className="min-w-0 rounded-2xl border border-slate-200 p-5"><h3 className="font-display text-lg text-ink">{item.title}</h3><label htmlFor={`treatment-video-${item.slug}`} className="mt-4 block text-sm font-semibold text-ink">{item.title} — YouTube video link</label><input id={`treatment-video-${item.slug}`} name="videoUrl" type="url" defaultValue={item.videoUrl} onChange={(event) => setVideoPreviewUrls((current) => ({ ...current, [previewKey]: event.target.value }))} placeholder="Paste YouTube link or leave empty" className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><Hint>Open the video in the YouTube app, tap Share, then Copy link, and paste it here.</Hint><YouTubePreview url={previewUrl} title={item.title} /><button className="mt-4 min-h-14 w-full rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark">Save {item.title} video link</button></form>; })}</div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Learning Guides" href="/learning-centre" link="See on Learning Centre" /><p className="mb-4 text-sm text-slate-500">Paste an optional YouTube link for each learning guide.</p><div className="grid min-w-0 gap-4 sm:grid-cols-2">{learningGuides.map((item) => { const previewKey = `guide-${item.slug}`; const previewUrl = videoPreviewUrls[previewKey] ?? item.videoUrl; return <form key={`${item.slug}-${item.videoUrl}`} onSubmit={(event) => saveGuideVideo(event, item)} className="min-w-0 rounded-2xl border border-slate-200 p-5"><h3 className="font-display text-lg text-ink">{item.title}</h3><label htmlFor={`guide-video-${item.slug}`} className="mt-4 block text-sm font-semibold text-ink">{item.title} — YouTube video link</label><input id={`guide-video-${item.slug}`} name="videoUrl" type="url" defaultValue={item.videoUrl} onChange={(event) => setVideoPreviewUrls((current) => ({ ...current, [previewKey]: event.target.value }))} placeholder="Paste YouTube link or leave empty" className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><Hint>Open the video in the YouTube app, tap Share, then Copy link, and paste it here.</Hint><YouTubePreview url={previewUrl} title={item.title} /><button className="mt-4 min-h-14 w-full rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark">Save {item.title} video link</button></form>; })}</div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Testimonials" href="/" link="See on Home page" /><form id="testimonial-editor" onSubmit={saveTestimonial} className="max-w-2xl"><h3 className="font-display text-lg text-ink">{editingTestimonialId === null ? "Add testimonial" : "Edit testimonial"}</h3><label htmlFor="testimonial-name" className="mt-4 block text-sm font-semibold text-ink">Patient name</label><Hint>Name or display name shown with the testimonial.</Hint><input id="testimonial-name" value={testimonialName} onChange={(event) => setTestimonialName(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="testimonial-text" className="mt-4 block text-sm font-semibold text-ink">Testimonial</label><Hint>The patient's feedback shown on the Home page.</Hint><textarea id="testimonial-text" value={testimonialText} onChange={(event) => setTestimonialText(event.target.value)} required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal" /><div className="mt-5 flex flex-wrap gap-3"><button className="min-h-14 rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">{editingTestimonialId === null ? "Save Testimonial" : "Save testimonial changes"}</button>{editingTestimonialId !== null && <button type="button" onClick={() => { setEditingTestimonialId(null); setTestimonialName(""); setTestimonialText(""); }} className="min-h-14 rounded-full border border-slate-300 px-5 text-base font-semibold text-slate-700">Cancel edit</button>}</div></form><h3 className="mt-7 font-display text-xl text-ink">Existing Testimonials</h3>{testimonials.length === 0 ? <p className="mt-3 text-slate-500">No testimonials yet.</p> : <ul className="mt-3 space-y-3">{testimonials.map((item) => <li key={item.id} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-start sm:justify-between">{editingTestimonialId === item.id ? <div className="min-w-0"><p className="font-semibold text-ink">Editing testimonial — edit the form above.</p></div> : <div className="min-w-0"><p className="break-words font-semibold text-ink">{item.patientName}{item.isSample ? " (sample)" : ""}</p><p className="mt-1 break-words text-sm leading-6 text-muted">{item.text}</p></div>}<div className="flex shrink-0 gap-2"><button type="button" onClick={() => beginEditTestimonial(item)} className="min-h-12 rounded-full border border-teal/30 px-4 text-sm font-semibold text-teal hover:border-teal">Edit</button><button type="button" onClick={() => askToDelete(() => deleteTestimonial(item))} className="min-h-12 rounded-full border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></div></li>)}</ul>}</section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Awards" href="/" link="See on Home page" /><form id="award-editor" onSubmit={saveAward} className="max-w-2xl"><h3 className="font-display text-lg text-ink">{editingAwardId === null ? "Add award" : "Edit award"}</h3><label htmlFor="award-title" className="block text-sm font-semibold text-ink">Award title</label><Hint>Name of the award or achievement shown on the Home page.</Hint><input id="award-title" value={awardTitle} onChange={(event) => setAwardTitle(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="award-year" className="mt-4 block text-sm font-semibold text-ink">Year</label><Hint>Year received.</Hint><input id="award-year" inputMode="numeric" value={awardYear} onChange={(event) => setAwardYear(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><div className="mt-5 flex flex-wrap gap-3"><button className="min-h-14 rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">{editingAwardId === null ? "Save Award" : "Save award changes"}</button>{editingAwardId !== null && <button type="button" onClick={() => { setEditingAwardId(null); setAwardTitle(""); setAwardYear(""); }} className="min-h-14 rounded-full border border-slate-300 px-5 text-base font-semibold text-slate-700">Cancel edit</button>}</div></form><h3 className="mt-7 font-display text-xl text-ink">Existing Awards</h3>{awards.length === 0 ? <p className="mt-3 text-slate-500">No awards yet.</p> : <ul className="mt-3 space-y-3">{awards.map((item) => <li key={item.id} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}{item.isSample ? " (sample)" : ""}</p><p className="mt-1 text-sm text-muted">{item.year || "Year not set"}</p></div><div className="flex shrink-0 gap-2"><button type="button" onClick={() => beginEditAward(item)} className="min-h-12 rounded-full border border-teal/30 px-4 text-sm font-semibold text-teal hover:border-teal">Edit</button><button type="button" onClick={() => askToDelete(() => deleteAward(item))} className="min-h-12 rounded-full border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></div></li>)}</ul>}</section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Innovation" href="/" link="See on Home page" /><form id="innovation-editor" onSubmit={addInnovation} className="max-w-2xl"><h3 className="font-display text-lg text-ink">{editingInnovationId === null ? "Add innovation" : "Edit innovation"}</h3><label htmlFor="innovation-title" className="block text-sm font-semibold text-ink">Title</label><Hint>Name of the innovation card shown on the Home page.</Hint><input id="innovation-title" value={innovationTitle} onChange={(event) => setInnovationTitle(event.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><label htmlFor="innovation-description" className="mt-4 block text-sm font-semibold text-ink">Description</label><Hint>A short explanation displayed below the title.</Hint><textarea id="innovation-description" value={innovationDescription} onChange={(event) => setInnovationDescription(event.target.value)} required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal" /><div className="mt-5 flex flex-wrap gap-3"><button className="min-h-14 rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">{editingInnovationId === null ? "Save Innovation" : "Save changes"}</button>{editingInnovationId !== null && <button type="button" onClick={() => { setEditingInnovationId(null); setInnovationTitle(""); setInnovationDescription(""); }} className="min-h-14 rounded-full border border-slate-300 px-5 text-base font-semibold text-slate-700">Cancel edit</button>}</div></form><h3 className="mt-7 font-display text-xl text-ink">Existing Innovations</h3><ul className="mt-4 space-y-3">{visibleInnovations.map((item) => <li key={item.title} className="flex min-w-0 items-start justify-between gap-3 rounded-2xl border border-slate-200 p-4"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}</p><p className="mt-1 break-words text-sm leading-6 text-muted">{item.description}</p></div><button type="button" onClick={() => beginEditInnovation(item)} className="min-h-12 shrink-0 rounded-full border border-teal/30 px-4 text-sm font-semibold text-teal hover:border-teal">Edit</button><button type="button" onClick={() => askToDelete(() => deleteInnovation(item))} className="min-h-12 shrink-0 rounded-full border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></li>)}</ul></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Social Links" href="/" link="See on Home page" /><form key={socialSettings ? "saved-socials" : "default-socials"} onSubmit={(event) => saveSocialSettings(event, editableSocials)}>{([ ["youtube", "YouTube"], ["instagram", "Instagram"], ["facebook", "Facebook"] ] as const).map(([platform, label]) => <div key={platform}><label htmlFor={`social-${platform}`} className="mt-4 block text-sm font-semibold text-ink">{label} Link</label><Hint>Paste the doctor's {label} profile address.</Hint><input id={`social-${platform}`} name={platform} type="url" defaultValue={editableSocials[platform]} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /></div>)}<button className="mt-5 min-h-14 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Social Links</button></form></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><SectionTitle title="Contact Details" href="/#clinic" link="See on Home page" /><form key={profileSettings ? "saved-contact" : "default-contact"} onSubmit={(event) => saveContactSettings(event, editableProfile)}>{([["phone", "Phone", "Phone number shown in the contact section."], ["whatsapp", "WhatsApp number", "Example: 919000000000 (with country code, without + and without spaces)."], ["timings", "Clinic timings", "Opening days and hours shown to visitors."]] as const).map(([name, label, hint]) => <div key={name}><label htmlFor={`contact-${name}`} className="mt-4 block text-sm font-semibold text-ink">{label}</label><Hint>{hint}</Hint><input id={`contact-${name}`} name={name} type={name === "phone" ? "tel" : "text"} defaultValue={editableProfile[name]} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /></div>)}<label htmlFor="contact-fee" className="mt-4 block text-sm font-semibold text-ink">Consultation fee (₹)</label><Hint>Fee per consultation, for example ₹500.</Hint><input id="contact-fee" name="consultationFee" type="number" min="0" defaultValue={editableProfile.consultationFee} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-14 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Contact Details</button></form><p className="mt-5 text-sm leading-6 text-slate-500">Contact details are stored in this browser on this device only.</p></section>
    {contentMessage && <p role="status" className="rounded-xl bg-[#E8F2F0] px-4 py-3 text-sm font-semibold text-teal-dark">{contentMessage}</p>}
    {pendingDelete && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"><div role="alertdialog" aria-modal="true" aria-labelledby="delete-confirmation-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><h2 id="delete-confirmation-title" className="font-display text-2xl text-ink">Are you sure? This cannot be undone.</h2><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={confirmDelete} className="min-h-12 rounded-full bg-red-700 px-6 text-sm font-semibold text-white hover:bg-red-800">Yes</button><button type="button" onClick={() => setPendingDelete(null)} className="min-h-12 rounded-full border border-slate-300 px-6 text-sm font-semibold text-slate-700 hover:bg-slate-50">No</button></div></div></div>}
  </div>;
}


