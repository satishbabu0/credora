import React, { createContext, useContext, useReducer, useEffect } from "react";
import { KEY, seed, append, validate } from "../data/seedData.js";
export * from "../data/seedData.js";
export function reducer(s, a) {
  const actor = s.session || "Public visitor",
    admin = s.users.find((u) => u.email === s.session)?.role === "admin";
  switch (a.type) {
    case "RESET":
      return seed();
    case "LOGIN":
      return { ...s, session: a.email };
    case "LOGOUT":
      return { ...s, session: null };
    case "REGISTER":
      return { ...s, users: [...s.users, a.user] };
    case "VERIFY":
      return { ...s, logs: append(s.logs, "VERIFY", actor, a.id) };
    case "ISSUE":
      if (
        !admin ||
        !a.rows.length ||
        a.rows.some(
          (c) =>
            validate(c).length || s.certificates.some((x) => x.id === c.id),
        ) ||
        new Set(a.rows.map((c) => c.id)).size !== a.rows.length
      )
        return s;
      return {
        ...s,
        certificates: [...s.certificates, ...a.rows],
        logs: a.rows.reduce(
          (l, c) => append(l, "ISSUE", actor, c.id),
          a.rows.length > 1
            ? append(s.logs, "BULK", actor, `${a.rows.length} records`)
            : s.logs,
        ),
      };
    case "STATUS":
      if (
        !admin ||
        !s.certificates.some((c) => c.id === a.id) ||
        (a.revoked && !a.reason?.trim())
      )
        return s;
      return {
        ...s,
        certificates: s.certificates.map((c) =>
          c.id === a.id
            ? { ...c, revoked: a.revoked, reason: a.reason || "" }
            : c,
        ),
        logs: append(
          s.logs,
          a.revoked ? "REVOKE" : "RESTORE",
          actor,
          `${a.id} ${a.reason || ""}`,
        ),
      };
    default:
      return s;
  }
}
export const CredoraContext = createContext(null);
export function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || seed();
    } catch {
      return seed();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      alert("Storage unavailable; changes may not persist.");
    }
  }, [state]);
  return (
    <CredoraContext.Provider value={{ state, dispatch }}>
      {children}
    </CredoraContext.Provider>
  );
}
export const useStore = () => useContext(CredoraContext);
export function useAuth() {
  const { state, dispatch } = useStore();
  return { user: state.users.find((u) => u.email === state.session), dispatch };
}
export function useCertificates() {
  return useStore().state.certificates;
}
export function useAuditLogs() {
  return useStore().state.logs;
}
