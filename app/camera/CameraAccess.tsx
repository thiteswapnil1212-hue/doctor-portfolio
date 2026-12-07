"use client";

import { useEffect, useState } from "react";
import { CameraCapture } from "./CameraCapture";

export function CameraAccess() {
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("doctor-admin-authenticated") === "true") {
      setAuthorized(true);
    } else {
      window.location.replace("/admin");
    }
  }, []);

  if (!authorized) return <p className="text-sm text-slate-600">Checking admin access…</p>;
  return <CameraCapture />;
}
