import React, { useState } from "react";
import { Award } from "lucide-react";
import Papa from "papaparse";
import {
  useStore,
  useAuditLogs,
  status,
  newId,
  today,
  institution,
  validate,
  integrity,
} from "../context/store.jsx";
import { QR } from "../components/QRModal.jsx";
import { Portal, Dashboard, Certificates } from "./StudentDashboard.jsx";

const fields = [
  ["name", "Recipient name", "text"],
  ["email", "Recipient email", "email"],
  ["program", "Program title", "text"],
  ["grade", "Grade / score (optional)", "text"],
  ["issueDate", "Issue date", "date"],
  ["expiryDate", "Expiry date (optional)", "date"],
];
function Issue() {
  const { dispatch } = useStore(),
    [tab, T] = useState(false),
    [form, F] = useState({
      name: "",
      email: "",
      program: "",
      grade: "",
      issueDate: today(),
      expiryDate: "",
    }),
    [id, I] = useState(newId),
    [rows, R] = useState([]),
    [msg, M] = useState("");
  const make = (x) => ({
    ...x,
    name: x.name.trim(),
    email: x.email.trim().toLowerCase(),
    program: x.program.trim(),
    institution,
    revoked: false,
    id: newId(),
  });
  function parse(file) {
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: "greedy",
      transformHeader: (s) => s.trim(),
      complete: (r) => {
        R(
          r.data.map((x, i) => ({
            x,
            errors: [
              ...validate(x),
              ...r.errors.filter((e) => e.row === i).map((e) => e.message),
            ],
          })),
        );
        M("Review rows before issuing.");
      },
      error: (e) => M(e.message),
    });
  }
  return (
    <>
      <h1>Issue credentials</h1>
      <div className="actions">
        <button className={!tab ? "" : "secondary"} onClick={() => T(false)}>
          Single issuance
        </button>
        <button className={tab ? "" : "secondary"} onClick={() => T(true)}>
          Bulk CSV
        </button>
      </div>
      <p role="status">{msg}</p>
      {!tab ? (
        <div className="grid2">
          <form
            className="card"
            onSubmit={(e) => {
              e.preventDefault();
              const errors = validate(form);
              if (errors.length) {
                M(errors.join("; "));
                return;
              }
              dispatch({ type: "ISSUE", rows: [{ ...make(form), id }] });
              M("Issued " + id);
              I(newId());
              F({ ...form, name: "", email: "", program: "", grade: "" });
            }}
          >
            {fields.map(([k, l, t]) => (
              <label key={k}>
                {l}
                <input
                  type={t}
                  required={!["grade", "expiryDate"].includes(k)}
                  value={form[k]}
                  onChange={(e) => F({ ...form, [k]: e.target.value })}
                />
              </label>
            ))}
            <button>Issue credential</button>
          </form>
          <div className="card">
            <small>LIVE PREVIEW · NOT YET ISSUED</small>
            <Award size={40} />
            <h2>{form.program || "New credential"}</h2>
            <p>{form.name || "Recipient"}</p>
            <QR c={{ id }} />
            <p className="mono">{id}</p>
          </div>
        </div>
      ) : (
        <div className="card">
          <button
            className="secondary"
            onClick={() => {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(
                new Blob(
                  [
                    `name,email,program,grade,issueDate,expiryDate\nDemo Learner,learner@example.com,React,A,${today()},\n`,
                  ],
                  { type: "text/csv" },
                ),
              );
              a.download = "sample.csv";
              a.click();
              URL.revokeObjectURL(a.href);
            }}
          >
            Download sample CSV
          </button>
          <div
            className="drop"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              parse(e.dataTransfer.files[0]);
            }}
          >
            <label>
              Drop CSV or choose file
              <input
                type="file"
                accept=".csv"
                onChange={(e) => parse(e.target.files[0])}
              />
            </label>
          </div>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Row</th>
                  <th>Recipient</th>
                  <th>Validation</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ x, errors }, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{x.name}</td>
                    <td>{errors.join("; ") || "Ready"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            disabled={!rows.some((r) => !r.errors.length)}
            onClick={() => {
              const good = rows
                .filter((r) => !r.errors.length)
                .map((r) => make(r.x));
              dispatch({ type: "ISSUE", rows: good });
              R([]);
              M(`Issued ${good.length} credentials.`);
            }}
          >
            Issue valid rows ({rows.filter((r) => !r.errors.length).length})
          </button>
        </div>
      )}
    </>
  );
}
function Audit() {
  const logs = useAuditLogs();
  return (
    <>
      <h1>Audit history</h1>
      <p>
        {integrity(logs)
          ? "Local checksum chain intact"
          : "Checksum mismatch detected"}{" "}
        · Not a cryptographically secure audit ledger.
      </p>
      <div className="card tablewrap">
        <table>
          <thead>
            <tr>
              {["Timestamp", "Event", "Actor", "Details", "Checksum"].map(
                (x) => (
                  <th key={x}>{x}</th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {[...logs].reverse().map((l) => (
              <tr key={l.id}>
                <td>{new Date(l.time).toLocaleString()}</td>
                <td>{l.event}</td>
                <td>{l.actor}</td>
                <td>{l.detail}</td>
                <td>{l.hash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default function AdminDashboard({ section = "dashboard" }) {
  return (
    <Portal role="admin">
      {section === "issue" ? (
        <Issue />
      ) : section === "audit" ? (
        <Audit />
      ) : section === "certificates" ? (
        <Certificates role="admin" />
      ) : (
        <Dashboard role="admin" />
      )}
    </Portal>
  );
}
