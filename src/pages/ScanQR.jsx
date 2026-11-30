import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ScanLine } from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";
import { status } from "../context/store.jsx";

export default function ScanQR() {
  const navigate = useNavigate(),
    ref = useRef(null),
    [message, set] = useState(""),
    [id, input] = useState("");
  function found(s) {
    let v = s;
    try {
      const u = new URL(s);
      v = u.searchParams.get("id") || u.pathname.split("/").pop();
    } catch {}
    if (!/^(CRD|CERT)-[A-Z0-9-]+$/i.test(v)) {
      set("Not a recognized credential QR.");
      return;
    }
    navigate("/verify?id=" + encodeURIComponent(v));
  }
  useEffect(
    () => () => {
      const q = ref.current;
      if (q?.isScanning) q.stop().catch(() => {});
    },
    [],
  );
  async function camera() {
    try {
      ref.current ||= new Html5Qrcode("reader");
      await ref.current.start(
        { facingMode: "environment" },
        { fps: 8, qrbox: 220 },
        found,
        () => {},
      );
    } catch (e) {
      set("Camera unavailable. Upload an image or enter an ID.");
    }
  }
  return (
    <section className="section narrow">
      <h1>Scan a credential</h1>
      <div className="card">
        <div id="reader" />
        <button onClick={camera}>
          <ScanLine /> Start camera
        </button>
        <label>
          Upload QR image
          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              try {
                ref.current ||= new Html5Qrcode("reader");
                if (ref.current.isScanning) await ref.current.stop();
                found(await ref.current.scanFile(e.target.files[0], false));
              } catch {
                set("Unable to read QR image.");
              }
            }}
          />
        </label>
        <p role="status">{message}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            found(id);
          }}
        >
          <label>
            Manual certificate ID
            <input
              required
              value={id}
              onChange={(e) => input(e.target.value)}
            />
          </label>
          <button>Verify ID</button>
        </form>
      </div>
    </section>
  );
}
