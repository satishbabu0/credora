import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useStore, useCertificates, status } from "../context/store.jsx";
import CredentialCard from "../components/CredentialCard.jsx";

export default function Verify() {
  const { certificateId } = useParams(),
    loc = useLocation(),
    navigate = useNavigate(),
    { dispatch } = useStore(),
    certs = useCertificates();
  const id = (certificateId || new URLSearchParams(loc.search).get("id") || "")
    .trim()
    .toUpperCase();
  const [input, set] = useState(id);
  const last = useRef("");
  useEffect(() => {
    set(id);
    if (id && last.current !== loc.key) {
      last.current = loc.key;
      dispatch({ type: "VERIFY", id });
    }
  }, [id, loc.key, dispatch]);
  const c = certs.find((c) => c.id === id);
  return (
    <section className="narrow section">
      <small>PUBLIC VERIFICATION</small>
      <h1>Verify a credential.</h1>
      <p>Enter a certificate ID to check the current local registry record.</p>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/verify?id=" + encodeURIComponent(input.trim()));
        }}
      >
        <label>
          Certificate ID
          <input
            required
            value={input}
            onChange={(e) => set(e.target.value)}
            placeholder="CRD-2026-000001"
          />
        </label>
        <button>
          <Search size={18} /> Verify certificate
        </button>
        <div className="actions">
          {["VALID", "EXPIRED", "REVOKED"].map((s) => {
            const sample = certs.find((c) => status(c) === s);
            return (
              sample && (
                <Link key={s} className="chip" to={"/verify?id=" + sample.id}>
                  {s} sample
                </Link>
              )
            );
          })}
        </div>
      </form>
      {id &&
        (c ? (
          <CredentialCard c={c} publicOnly />
        ) : (
          <div className="card error">No credential found for {id}.</div>
        ))}
    </section>
  );
}
