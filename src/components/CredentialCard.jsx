import React, { useState } from "react";
import { Award } from "lucide-react";
import { url, institution } from "../context/store.jsx";
import StatusBadge from "./StatusBadge.jsx";
import QRModal, { QR, CertificatePDFPreview } from "./QRModal.jsx";

export default function CredentialCard({ c, publicOnly = false }) {
  const [modal, set] = useState("");
  const [copied, copy] = useState(false);
  return (
    <article className="card credential">
      <div className="between">
        <Award className="accent" />
        <StatusBadge c={c} />
      </div>
      <small className="mono">{c.id}</small>
      <h3>{c.program}</h3>
      <p>
        {c.name} · {c.institution}
      </p>
      <div className="facts">
        <span>
          Issued <b>{c.issueDate}</b>
        </span>
        <span>
          Expires <b>{c.expiryDate || "No expiry"}</b>
        </span>
        <span>
          Grade <b>{c.grade || "—"}</b>
        </span>
      </div>
      {!publicOnly && c.revoked && <p>Reason: {c.reason}</p>}
      {publicOnly ? (
        <QR c={c} />
      ) : (
        <div className="actions">
          <button onClick={() => set("pdf")}>View Credential / PDF</button>
          <button className="secondary" onClick={() => set("qr")}>
            Show QR
          </button>
          <button
            className="secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url(c));
                copy(true);
              } catch {
                set("qr");
              }
            }}
          >
            {copied ? "Copied!" : "Copy link"}
          </button>
        </div>
      )}
      {modal === "qr" && <QRModal c={c} close={() => set("")} />}
      {modal === "pdf" && <CertificatePDFPreview c={c} close={() => set("")} />}
    </article>
  );
}
