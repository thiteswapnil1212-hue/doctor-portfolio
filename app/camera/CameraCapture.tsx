"use client";

import { useEffect, useRef, useState } from "react";
import { db, type MediaType } from "@/lib/db";

type Capture = { type: MediaType; url: string; previewUrl: string };

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not prepare the media file."));
    reader.onerror = () => reject(new Error("Could not prepare the media file."));
    reader.readAsDataURL(blob);
  });
}

export function CameraCapture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [cameraReady, setCameraReady] = useState(false);
  const [recording, setRecording] = useState(false);
  const [capture, setCapture] = useState<Capture | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    let mounted = true;
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: "environment" }, audio: true })
      .then((stream) => {
        if (!mounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCameraReady(true);
      })
      .catch(() => { if (mounted) setError("Camera access was unavailable. Allow camera access in your browser and try again."); });
    return () => {
      mounted = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (capture?.previewUrl.startsWith("blob:")) URL.revokeObjectURL(capture.previewUrl);
    };
  }, []);

  function takePhoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0);
    const url = canvas.toDataURL("image/jpeg", 0.9);
    setCapture({ type: "photo", url, previewUrl: url });
    setSaved("");
  }

  function startRecording() {
    const stream = streamRef.current;
    if (!stream || !("MediaRecorder" in window)) {
      setError("Video recording is not available in this browser.");
      return;
    }
    setError("");
    chunksRef.current = [];
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp8,opus") ? "video/webm;codecs=vp8,opus" : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType });
    recorderRef.current = recorder;
    recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "video/webm" });
      if (blob.size) setCapture({ type: "video", url: "", previewUrl: URL.createObjectURL(blob) });
      setRecording(false);
    };
    recorder.start();
    setRecording(true);
    setSaved("");
  }

  function stopRecording() {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  function discardCapture() {
    if (capture?.previewUrl.startsWith("blob:")) URL.revokeObjectURL(capture.previewUrl);
    setCapture(null);
  }

  async function saveCapture() {
    if (!capture) return;
    try {
      const response = await fetch(capture.previewUrl);
      const url = await blobToDataUrl(await response.blob());
      const title = capture.type === "photo" ? `Camera photo — ${new Date().toLocaleDateString()}` : `Camera video — ${new Date().toLocaleDateString()}`;
      await db.media.add({ type: capture.type, title, url, createdAt: Date.now() });
      discardCapture();
      setSaved("Saved to this device. You can find it in Media.");
    } catch {
      setError("Could not save this capture. Please try again.");
    }
  }

  return <div className="space-y-6">
    <p className="rounded-xl bg-[#E8F2F0] p-4 text-sm leading-6 text-teal-dark">Camera captures are saved in this browser on this device only. Cloud upload will come later.</p>
    {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
    {saved && <p role="status" className="text-sm font-medium text-teal-dark">{saved}</p>}
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-soft">
      <video ref={videoRef} autoPlay muted playsInline className="aspect-video w-full object-contain" aria-label="Live camera preview" />
    </div>
    <div className="grid gap-3 sm:grid-cols-3">
      <button onClick={takePhoto} disabled={!cameraReady || recording || Boolean(capture)} className="min-h-12 rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark disabled:cursor-not-allowed disabled:opacity-50">Capture photo</button>
      {!recording ? <button onClick={startRecording} disabled={!cameraReady || Boolean(capture)} className="min-h-12 rounded-full border border-teal/30 bg-white px-5 text-sm font-semibold text-teal hover:border-teal disabled:cursor-not-allowed disabled:opacity-50">Start video</button> : <button onClick={stopRecording} className="min-h-12 rounded-full bg-red-700 px-5 text-sm font-semibold text-white hover:bg-red-800">Stop recording</button>}
    </div>
    {capture && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Review capture</h2>{capture.type === "photo" ? <img src={capture.previewUrl} alt="Captured photo preview" className="mt-4 max-h-[65vh] w-full rounded-xl bg-slate-100 object-contain" /> : <video src={capture.previewUrl} controls playsInline className="mt-4 max-h-[65vh] w-full rounded-xl bg-slate-950" />}<div className="mt-5 flex flex-wrap gap-3"><button onClick={saveCapture} className="min-h-12 rounded-full bg-teal px-6 text-sm font-semibold text-white hover:bg-teal-dark">Save</button><button onClick={discardCapture} className="min-h-12 rounded-full border border-slate-300 px-6 text-sm font-semibold text-slate-700 hover:border-teal">Discard</button></div></section>}
  </div>;
}
