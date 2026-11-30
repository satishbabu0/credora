import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Award, FileDown, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import QRCode from "qrcode";
import { jsPDF } from "jspdf";
import { status, url, institution } from "../context/store.jsx";
import StatusBadge from "./StatusBadge.jsx";

export function QR({ c }) {
  return <QRCodeSVG value={url(c)} size={112} marginSize={2} />;
}
export function Modal({ title, children, close }) {
  useEffect(() => {
    const f = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [close]);
  return (
    <div className="overlay" onClick={close}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="between">
          <h2>{title}</h2>
          <button className="secondary" onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
export default function QRModal({ c, close }) {
  return (
    <Modal title="Verification QR" close={close}>
      <div className="qrcenter">
        <QR c={c} />
        <p>{c.id}</p>
        <Link to={`/verify?id=${c.id}`} onClick={close}>
          Open verification
        </Link>
        <button onClick={() => downloadPDF(c).catch((e) => alert(e.message))}>
          Download PDF
        </button>
      </div>
    </Modal>
  );
}
export async function downloadPDF(c) {
  const d = new jsPDF({ orientation: "landscape" });
  d.setFillColor("#F8FAFC");
  d.rect(0, 0, 297, 210, "F");
  d.setDrawColor("#0D9488");
  d.setLineWidth(1.5);
  d.rect(8, 8, 281, 194);
  d.setTextColor("#0F172A");
  d.setFontSize(18);
  d.text("CREDORA / DEMONSTRATION", 148, 28, { align: "center" });
  d.setFontSize(32);
  d.text("Certificate of Achievement", 148, 52, { align: "center" });
  d.setFontSize(13);
  d.text("Presented to", 148, 70, { align: "center" });
  d.setFontSize(28);
  d.text(c.name, 148, 87, { align: "center", maxWidth: 250 });
  d.setFontSize(18);
  d.text(c.program, 148, 110, { align: "center", maxWidth: 240 });
  d.setFontSize(12);
  d.text(`${c.institution} | Grade: ${c.grade || "N/A"}`, 148, 128, {
    align: "center",
  });
  d.text(
    `Issued: ${c.issueDate}   Expires: ${c.expiryDate || "Never"}   ${status(c)}`,
    148,
    140,
    { align: "center" },
  );
  d.text(c.id, 20, 175);
  d.text("Demo issuer seal / Authorized signatory (sample)", 20, 185);
  d.addImage(await QRCode.toDataURL(url(c)), "PNG", 245, 151, 35, 35);
  d.save(c.id + ".pdf");
}
export function CertificatePDFPreview({ c, close }) {
  return (
    <Modal title="Certificate preview" close={close}>
      <div className="certificate">
        <Award size={44} />
        <small>DEMONSTRATION CREDENTIAL</small>
        <h2>Certificate of Achievement</h2>
        <p>Presented to</p>
        <h1>{c.name}</h1>
        <h3>{c.program}</h3>
        <p>{c.institution}</p>
        <StatusBadge c={c} />
        <p>{c.id}</p>
        <QR c={c} />
      </div>
      <button onClick={() => downloadPDF(c).catch((e) => alert(e.message))}>
        <FileDown size={18} /> Download PDF
      </button>
    </Modal>
  );
}
