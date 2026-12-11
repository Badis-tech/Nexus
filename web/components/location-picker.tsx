"use client";

import { useState } from "react";

// The only client-side script in the app: the server can't read the
// browser's GPS. Everything else about posting a job still works with no
// JS at all; this button is a pure extra, never required to submit.
export function LocationPicker({
  button,
  added,
  failed,
}: {
  button: string;
  added: string;
  failed: string;
}) {
  const [status, setStatus] = useState<"idle" | "got" | "error">("idle");
  const [coords, setCoords] = useState<{ lat: string; lng: string } | null>(null);

  function capture() {
    if (!("geolocation" in navigator)) {
      setStatus("error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: String(position.coords.latitude), lng: String(position.coords.longitude) });
        setStatus("got");
      },
      () => setStatus("error"),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <div>
      <input type="hidden" name="lat" value={coords?.lat ?? ""} />
      <input type="hidden" name="lng" value={coords?.lng ?? ""} />
      <button type="button" className="btn-ghost" onClick={capture}>{button}</button>
      {status === "got" && <p className="hint mt-1">{added}</p>}
      {status === "error" && <p className="hint mt-1">{failed}</p>}
    </div>
  );
}
