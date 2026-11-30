import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Award, Plus, Search, LayoutDashboard, History } from "lucide-react";
import {
  useStore,
  useAuth,
  useCertificates,
  useAuditLogs,
  status,
  dateOffset,
} from "../context/store.jsx";
import CredentialCard from "../components/CredentialCard.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { Modal } from "../components/QRModal.jsx";

export function Portal({ role, children }) {
  const { user, dispatch } = useAuth();
  return (
    <div className="portal">
      <aside>
        <small>{role.toUpperCase()} WORKSPACE</small>
        {[
          ["dashboard", "Overview", LayoutDashboard],
          ["certificates", "Credentials", Award],
          ...(role === "admin"
            ? [
                ["issue", "Issue credential", Plus],
                ["audit", "Audit history", History],
              ]
            : []),
        ].map(([p, n, I]) => (
          <NavLink key={p} to={`/${role}/${p}`}>
            <I size={18} />
            {n}
          </NavLink>
        ))}
        <button
          className="secondary"
          onClick={() => {
            if (confirm("Reset all local demo data?"))
              dispatch({ type: "RESET" });
          }}
        >
          Reset Demo Data
        </button>
        <small>{user.name}</small>
      </aside>
      <main className="workspace">{children}</main>
    </div>
  );
}
function useOwn(role) {
  const c = useCertificates(),
    { user } = useAuth();
  return role === "admin" ? c : c.filter((x) => x.email === user?.email);
}
export function Dashboard({ role }) {
  const c = useOwn(role),
    logs = useAuditLogs(),
    { user } = useAuth();
  const metrics = [
    ["Total credentials", c.length],
    ["Active / Valid", c.filter((x) => status(x) === "VALID").length],
    ...(role === "admin"
      ? [
          ["Expired", c.filter((x) => status(x) === "EXPIRED").length],
          ["Revoked", c.filter((x) => status(x) === "REVOKED").length],
          [
            "Public verifications",
            logs.filter((x) => x.event === "VERIFY").length,
          ],
        ]
      : [
          [
            "Expiring soon",
            c.filter(
              (x) =>
                status(x) === "VALID" &&
                x.expiryDate &&
                x.expiryDate <= dateOffset(30),
            ).length,
          ],
        ]),
  ];
  return (
    <>
      <small>{role.toUpperCase()} PORTAL</small>
      <h1>Welcome, {user.name}.</h1>
      <div className="metrics">
        {metrics.map(([n, v]) => (
          <div className="card" key={n}>
            <small>{n}</small>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      {role === "admin" && (
        <div className="card">
          <div className="between">
            <h2>Issuance activity</h2>
            <Link className="button" to="/admin/issue">
              Issue credential
            </Link>
          </div>
          <div className="chart">
            {Array.from({ length: 6 }, (_, i) => {
              const d = new Date();
              d.setDate(1);
              d.setMonth(d.getMonth() - 5 + i);
              const k = d.toISOString().slice(0, 7),
                n = c.filter((x) => x.issueDate.startsWith(k)).length;
              return (
                <div key={k} title={`${k}: ${n} issued`}>
                  <b>{n}</b>
                  <span
                    style={{
                      height: Math.max(3, (n / Math.max(1, c.length)) * 150),
                    }}
                  />
                  <small>{k}</small>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <h2>Recent credentials</h2>
      <div className="grid2">
        {c
          .slice(-4)
          .reverse()
          .map((x) => (
            <CredentialCard key={x.id} c={x} />
          ))}
      </div>
      {!c.length && <p>No credentials yet.</p>}
    </>
  );
}
export function Certificates({ role }) {
  const c = useOwn(role),
    { dispatch } = useStore(),
    [q, Q] = useState(""),
    [filter, F] = useState("All"),
    [selected, S] = useState(null),
    [reason, R] = useState("");
  const rows = c.filter(
    (x) =>
      (filter === "All" || status(x) === filter) &&
      [x.id, x.name, x.program]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <h1>Credentials</h1>
      <div className="toolbar">
        <input
          aria-label="Search credentials"
          placeholder="Search name, ID or program"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        {["All", "VALID", "EXPIRED", "REVOKED"].map((s) => (
          <button
            className={filter === s ? "" : "secondary"}
            key={s}
            onClick={() => F(s)}
          >
            {s}
          </button>
        ))}
      </div>
      {role === "student" ? (
        <div className="grid2">
          {rows.map((x) => (
            <CredentialCard key={x.id} c={x} />
          ))}
        </div>
      ) : (
        <div className="tablewrap card">
          <table>
            <thead>
              <tr>
                {["Credential", "Recipient", "Status", "Action"].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.id}>
                  <td>
                    <b>{x.program}</b>
                    <small>{x.id}</small>
                  </td>
                  <td>{x.name}</td>
                  <td>
                    <StatusBadge c={x} />
                  </td>
                  <td>
                    <button
                      className="secondary"
                      onClick={() => {
                        S(x.id);
                        R("");
                      }}
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!rows.length && <p>No matching credentials.</p>}
      {selected &&
        (() => {
          const x = c.find((x) => x.id === selected);
          return (
            <Modal title="Manage credential" close={() => S(null)}>
              <CredentialCard c={x} />
              {x.revoked ? (
                <button
                  onClick={() => {
                    dispatch({ type: "STATUS", id: x.id, revoked: false });
                    S(null);
                  }}
                >
                  Restore (expiry still applies)
                </button>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (reason.trim()) {
                      dispatch({
                        type: "STATUS",
                        id: x.id,
                        revoked: true,
                        reason: reason.trim(),
                      });
                      S(null);
                    }
                  }}
                >
                  <label>
                    Revocation reason
                    <input
                      required
                      value={reason}
                      onChange={(e) => R(e.target.value)}
                    />
                  </label>
                  <button className="danger">Confirm revocation</button>
                </form>
              )}
            </Modal>
          );
        })()}
    </>
  );
}
export default function StudentDashboard({ section = "dashboard" }) {
  return (
    <Portal role="student">
      {section === "certificates" ? (
        <Certificates role="student" />
      ) : (
        <Dashboard role="student" />
      )}
    </Portal>
  );
}
