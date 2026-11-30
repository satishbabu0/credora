import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/store.jsx";

export default function Login({ register = false }) {
  const { state, dispatch } = useStore(),
    navigate = useNavigate(),
    [email, E] = useState(""),
    [password, P] = useState(""),
    [name, N] = useState(""),
    [error, S] = useState("");
  function login(u) {
    dispatch({ type: "LOGIN", email: u.email });
    navigate("/" + u.role + "/dashboard");
  }
  return (
    <section className="narrow section">
      <h1>{register ? "Create student account" : "Welcome back."}</h1>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          const mail = email.trim().toLowerCase();
          if (register) {
            if (
              name.trim().length < 2 ||
              password.length < 8 ||
              state.users.some((u) => u.email === mail)
            ) {
              S(
                "Use a unique email, name and password of at least 8 characters.",
              );
              return;
            }
            const u = {
              name: name.trim(),
              email: mail,
              password,
              role: "student",
            };
            dispatch({ type: "REGISTER", user: u });
            login(u);
          } else {
            const u = state.users.find(
              (u) => u.email === mail && u.password === password,
            );
            u ? login(u) : S("Incorrect email or password.");
          }
        }}
      >
        {register && (
          <label>
            Name
            <input required value={name} onChange={(e) => N(e.target.value)} />
          </label>
        )}
        <label>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(e) => E(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            value={password}
            onChange={(e) => P(e.target.value)}
          />
        </label>
        <p className="error" role="alert">
          {error}
        </p>
        <button>{register ? "Register" : "Sign in"}</button>
        {!register && (
          <div className="actions">
            {["admin", "student"].map((r) => (
              <button
                type="button"
                className="secondary"
                key={r}
                onClick={() => {
                  E(r + "@credora.demo");
                  P("Demo@123");
                }}
              >
                Demo {r} login
              </button>
            ))}
          </div>
        )}
        <Link to={register ? "/login" : "/register"}>
          {register ? "Already registered? Sign in" : "Create student account"}
        </Link>
        <small>Demo only. Do not use a real password.</small>
      </form>
    </section>
  );
}
