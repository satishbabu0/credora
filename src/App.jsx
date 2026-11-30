import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/store.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home, { Steps, About } from "./pages/Home.jsx";
import Verify from "./pages/Verify.jsx";
import ScanQR from "./pages/ScanQR.jsx";
import Login from "./pages/Login.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
function ProtectedRoute({ allowedRole, children }) {
  const { user } = useAuth();
  return !user ? (
    <Navigate to="/login" replace />
  ) : user.role !== allowedRole ? (
    <Navigate to={`/${user.role}/dashboard`} replace />
  ) : (
    children
  );
}
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/verify/:certificateId" element={<Verify />} />
        <Route path="/scan" element={<ScanQR />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/how-it-works"
          element={
            <>
              <Steps />
              <About />
            </>
          }
        />
        <Route path="/login" element={<Login key="login" />} />
        <Route path="/register" element={<Login key="register" register />} />
        {["dashboard", "certificates"].map((section) => (
          <Route
            key={section}
            path={"/student/" + section}
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard section={section} />
              </ProtectedRoute>
            }
          />
        ))}
        {["dashboard", "certificates", "issue", "audit"].map((section) => (
          <Route
            key={section}
            path={"/admin/" + section}
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard section={section} />
              </ProtectedRoute>
            }
          />
        ))}
        <Route
          path="*"
          element={
            <section className="section">
              <h1>Page not found</h1>
              <Link to="/">Return home</Link>
            </section>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
