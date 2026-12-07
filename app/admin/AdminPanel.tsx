"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { db, type MediaItem } from "@/lib/db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

// TEMP password for this local-only prototype; change before real use.
const TEMP_ADMIN_PASSWORD = "admin123";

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
  const items = useLiveQuery(() => db.media.orderBy("createdAt").reverse().toArray(), [], []);

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === TEMP_ADMIN_PASSWORD) {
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

  if (!authenticated) return <form onSubmit={login} className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"><h1 className="font-display text-3xl text-ink">Admin login</h1><label htmlFor="admin-password" className="mt-6 block text-sm font-semibold text-ink">Password</label><input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" required />{loginError && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{loginError}</p>}<button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Log in</button></form>;

  return <div className="space-y-8">
    <section className="grid min-w-0 gap-6 lg:grid-cols-2">
      <form onSubmit={addPhoto} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Photo</h2><label className="mt-5 block text-sm font-semibold text-ink" htmlFor="photo-file">Photo file</label><input id="photo-file" type="file" accept="image/*" onChange={choosePhoto} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 p-2 text-sm file:mr-3 file:min-h-9 file:rounded-lg file:border-0 file:bg-[#E8F2F0] file:px-3 file:font-semibold file:text-teal" required />{photoPreview && <img src={photoPreview} alt="Selected photo preview" className="mt-4 max-h-64 w-full rounded-xl object-contain" />}<label className="mt-4 block text-sm font-semibold text-ink" htmlFor="photo-title">Title (optional)</label><input id="photo-title" value={photoTitle} onChange={(event) => setPhotoTitle(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark" disabled={!photo}>Save Photo</button></form>
      <form onSubmit={addVideo} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Add Video</h2><label className="mt-5 block text-sm font-semibold text-ink" htmlFor="video-title">Title</label><input id="video-title" value={videoTitle} onChange={(event) => setVideoTitle(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" required /><label className="mt-4 block text-sm font-semibold text-ink" htmlFor="video-url">YouTube link</label><input id="video-url" type="url" inputMode="url" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="https://www.youtube.com/watch?v=..." className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base outline-none focus:border-teal" required /><button className="mt-5 min-h-12 w-full rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-dark">Save Video</button></form>
    </section>
    {message && <p role="status" className="text-sm font-medium text-teal-dark">{message}</p>}
    <section><h2 className="font-display text-2xl text-ink">Existing media</h2>{items.length === 0 ? <p className="mt-3 text-slate-500">No media added yet.</p> : <ul className="mt-4 space-y-3">{items.map((item) => <li key={item.id} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="break-words font-semibold text-ink">{item.title}</p><p className="mt-1 text-sm text-slate-500">{item.type === "photo" ? "Photo" : "Video"}</p></div><button onClick={() => deleteItem(item)} className="min-h-12 shrink-0 rounded-full border border-red-200 px-5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></li>)}</ul>}</section>
  </div>;
}
