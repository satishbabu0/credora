import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "./Navbar.jsx";

export default function Footer() {
  return (
    <footer>
      <Logo />
      <span>Every achievement deserves to be trusted.</span>
      <Link to="/about">Project credits</Link>
      <small>
        Course : INT252 | WEB APP DEVELOPMENT WITH REACTJS · Faculty: Vishal
      </small>
      <small>Academic demonstration · Local browser records</small>
    </footer>
  );
}
