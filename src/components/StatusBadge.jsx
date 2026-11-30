import React from "react";
import { ShieldCheck, Clock, Ban } from "lucide-react";
import { status } from "../context/store.jsx";

export default function StatusBadge({ c }) {
  const s = status(c),
    Icon = s === "VALID" ? ShieldCheck : s === "EXPIRED" ? Clock : Ban;
  return (
    <span className={"badge " + s}>
      <Icon size={15} />
      {s}
    </span>
  );
}
