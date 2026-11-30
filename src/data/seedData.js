export const KEY = "credora_int252_store_v1",
  institution = "Credora Academic Institute (Demo)",
  today = () => new Date().toISOString().slice(0, 10),
  dateOffset = (n) =>
    new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
export const status = (c) =>
  c.revoked
    ? "REVOKED"
    : c.expiryDate && c.expiryDate < today()
      ? "EXPIRED"
      : "VALID";
export const url = (c) =>
  `${location.origin}/verify?id=${encodeURIComponent(c.id)}`;
export const newId = () =>
  `CRD-${new Date().getFullYear()}-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
const hash = (s) => {
  let h = 2166136261;
  for (const x of s) h = Math.imul(h ^ x.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16);
};
export function append(logs, event, actor, detail) {
  const row = {
    id: crypto.randomUUID(),
    time: new Date().toISOString(),
    event,
    actor,
    detail,
    previous: logs.at(-1)?.hash || "GENESIS",
  };
  return [...logs, { ...row, hash: hash(JSON.stringify(row)) }];
}
export const integrity = (logs) =>
  logs.every(
    ({ hash: h, ...r }, i) =>
      r.previous === (logs[i - 1]?.hash || "GENESIS") &&
      h === hash(JSON.stringify(r)),
  );
export function validate(c) {
  return [
    !c.name?.trim() && "Name required",
    !/^\S+@\S+\.\S+$/.test(c.email || "") && "Invalid email",
    !c.program?.trim() && "Program required",
    (!/^\d{4}-\d{2}-\d{2}$/.test(c.issueDate || "") ||
      isNaN(Date.parse(c.issueDate)) ||
      c.issueDate > today()) &&
      "Invalid issue date",
    c.expiryDate &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(c.expiryDate) ||
        isNaN(Date.parse(c.expiryDate)) ||
        c.expiryDate < c.issueDate) &&
      "Invalid expiry date",
  ].filter(Boolean);
}
export function seed() {
  const users = [
    {
      name: "Institution Administrator",
      email: "admin@credora.demo",
      password: "Demo@123",
      role: "admin",
    },
    {
      name: "Aarav Sharma",
      email: "student@credora.demo",
      password: "Demo@123",
      role: "student",
    },
    {
      name: "Meera Rao",
      email: "meera@credora.demo",
      password: "Demo@123",
      role: "student",
    },
  ];
  const certificates = [
    "React Web Development",
    "Cloud Fundamentals",
    "Data Analytics",
    "Java Programming",
    "UI Design",
  ].map((program, i) => ({
    id: `CRD-2026-00000${i + 1}`,
    name: users[i === 4 ? 2 : 1].name,
    email: users[i === 4 ? 2 : 1].email,
    program,
    grade: "A",
    issueDate: dateOffset(-90 + i * 10),
    expiryDate:
      i === 1 ? dateOffset(-1) : i === 3 ? dateOffset(15) : dateOffset(365),
    revoked: i === 2,
    reason: i === 2 ? "Demo record withdrawn" : "",
    institution,
  }));
  return {
    users,
    certificates,
    session: null,
    logs: certificates.reduce(
      (l, c) => append(l, "ISSUE", "Demo administrator", c.id),
      [],
    ),
  };
}
