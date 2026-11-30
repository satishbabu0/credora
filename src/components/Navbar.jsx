import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShieldCheck, Menu, ArrowRight } from "lucide-react";
import { useAuth } from "../context/store.jsx";

export const course = "INT252 | WEB APP DEVELOPMENT WITH REACTJS";
const links = [
  ["/", "Home"],
  ["/verify", "Verify Certificate"],
  ["/scan", "QR Scanner"],
  ["/how-it-works", "How It Works"],
  ["/about", "About"],
];
const Button = ({ children, ...p }) => <button {...p}>{children}</button>;
export const Logo = () => (
  <Link className="logo" to="/">
    <ShieldCheck /> Credora<span>.</span>
  </Link>
);
export default function Navbar() {
  const { user, dispatch } = useAuth();
  const [open, set] = useState(false);
  const loc = useLocation();
  useEffect(() => set(false), [loc.pathname]);
  return (
    <header>
      <div className="nav">
        <Logo />
        <button
          className="menu secondary"
          onClick={() => set(!open)}
          aria-label="Toggle navigation"
        >
          <Menu />
        </button>
        <nav className={open ? "open" : ""}>
          {links.map(([p, n]) => (
            <NavLink end key={p} to={p}>
              {n}
            </NavLink>
          ))}
          <Link
            className="button"
            to={user ? `/${user.role}/dashboard` : "/login"}
          >
            {user ? "Dashboard" : "Sign In"} <ArrowRight size={16} />
          </Link>
          {user && (
            <button
              className="secondary"
              onClick={() => dispatch({ type: "LOGOUT" })}
            >
              Sign out
            </button>
          )}
        </nav>
      </div>
      <div className="academic">Course : {course} · Guide: Vishal</div>
    </header>
  );
}
