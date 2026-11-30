import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ArrowRight,
  Award,
  LockKeyhole,
  FileDown,
  Building2,
  Globe,
  History,
} from "lucide-react";
import { useCertificates, status, institution } from "../context/store.jsx";
import { QR } from "../components/QRModal.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { course } from "../components/Navbar.jsx";

const features = [
  [
    ShieldCheck,
    "Instant trust checks",
    "Check credential status by unique ID.",
  ],
  [
    Building2,
    "Institution workflows",
    "Issue and manage records in one workspace.",
  ],
  [
    LockKeyhole,
    "Role-based access",
    "Separate student and administrator experiences.",
  ],
  [FileDown, "Downloadable PDFs", "Share a certificate with an embedded QR."],
  [
    Globe,
    "Mobile & desktop ready",
    "Access credentials from a modern browser.",
  ],
  [History, "Audit trails", "Review a linked history of credential events."],
];
export function Steps() {
  return (
    <section className="section">
      <div className="center">
        <small>HOW IT WORKS</small>
        <h2>From achievement to assurance.</h2>
      </div>
      <div className="grid3">
        {[
          "Issue a credential",
          "Generate unique ID & QR",
          "Instant public verification",
        ].map((s, i) => (
          <article className="card" key={s}>
            <span className="step">0{i + 1}</span>
            <h3>{s}</h3>
            <p>
              {
                [
                  "An institution records a recipient and program.",
                  "Credora creates a unique, shareable verification link.",
                  "Anyone can check the record in this demo browser.",
                ][i]
              }
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
export default function Home() {
  const c = useCertificates()[0];
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">
            <ShieldCheck size={16} /> EVERY ACHIEVEMENT DESERVES TO BE TRUSTED
          </span>
          <h1>
            Your Achievements.
            <br />
            <em>Verified Everywhere.</em>
          </h1>
          <p>
            Issue, manage and verify digital credentials in one thoughtfully
            designed trust workspace.
          </p>
          <div className="actions">
            <Link className="button" to="/verify">
              Verify a Certificate <ArrowRight size={18} />
            </Link>
            <Link className="button secondary" to="/login">
              Explore Portal
            </Link>
          </div>
          <div className="chips">
            {[
              "Trusted verification",
              "Secure records (demo)",
              "Instant status",
            ].map((s) => (
              <span key={s}>
                <ShieldCheck size={15} />
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="heroart">
          <div
            className="snapshot"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.transform = `perspective(900px) rotateY(${(e.clientX - r.left - r.width / 2) / 25}deg) rotateX(${-(e.clientY - r.top - r.height / 2) / 25}deg)`;
            }}
            onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
          >
            <div className="between">
              <small>CREDENTIAL SNAPSHOT</small>
              <ShieldCheck />
            </div>
            <Award size={50} />
            <h2>{c.program}</h2>
            <p>{c.name}</p>
            <div className="between">
              <QR c={c} />
              <StatusBadge c={c} />
            </div>
            <small>{c.id}</small>
          </div>
        </div>
      </section>
      <Steps />
      <section className="section tint">
        <div className="center">
          <small>PLATFORM HIGHLIGHTS</small>
          <h2>Built for confidence.</h2>
        </div>
        <div className="grid3">
          {features.map(([I, t, d]) => (
            <article className="card" key={t}>
              <I className="accent" />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="grid3">
          {["Institutions", "Students", "Employers"].map((x, i) => (
            <article className="card" key={x}>
              <h3>{x}</h3>
              <p>
                {
                  [
                    "Manage issuance and revocation.",
                    "Keep achievements organized and shareable.",
                    "Check credential validity without signing in.",
                  ][i]
                }
              </p>
            </article>
          ))}
        </div>
        <h2>Frequently asked questions</h2>
        {[
          [
            "Who can verify?",
            "Anyone with a certificate ID in this demo browser.",
          ],
          [
            "What happens when a credential expires?",
            "The status automatically becomes expired.",
          ],
          ["Can records be revoked?", "Yes. Revoked records remain visible."],
          [
            "Is this a live institutional registry?",
            "No. This academic demo stores data locally.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
export function About() {
  return (
    <section className="section narrow">
      <small>LOVELY PROFESSIONAL UNIVERSITY</small>
      <h1>About Credora</h1>
      <p>Digital Credential Issuance and Verification Platform</p>
      <div className="card">
        <h2>Academic project</h2>
        <p>{course}</p>
        <p>Submitted to: Vishal</p>
        {[
          "Kodi Satish Babu — 12412862",
          "Pudi Amar — 12414995",
          "Kankipati Ramya Sri Amani — 12413634",
        ].map((x) => (
          <p key={x}>{x}</p>
        ))}
      </div>
      <div className="card">
        <h2>Architecture & security model</h2>
        <p>
          React 19 → React Router → Context + reducer → localStorage. Role
          guards and email filtering demonstrate access control. PDF and QR
          generation run in the browser. Real deployment requires server
          authentication, database persistence and signed audit records.
        </p>
      </div>
    </section>
  );
}
