import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../App.css";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("profile");
    navigate("/login");
    toast.success("Logged out successfully!");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link className="logo" to="/">E-Health Card</Link>
      </div>

      <div className="navbar-center">
        <ul className="nav-links center-links">
          <li><Link className="nav-link" to="/">Home</Link></li>
          <li><Link className="nav-link" to="/about">About</Link></li>
          <li><Link className="nav-link" to="/contact">Contact</Link></li>
        </ul>
      </div>

      <div className="navbar-right">
        <ul className="nav-links">
          {!token ? (
            <>
              <li><Link className="nav-link" to="/login">Login</Link></li>
              <li><Link className="nav-link" to="/register">Register</Link></li>
            </>
          ) : (
            <>
            {token && role === "ROLE_PATIENT" && (
            <>
              <li><Link className="nav-link" to="/patient/dashboard">Dashboard</Link></li>
              <li><Link className="nav-link" to="/patient/records">Records</Link></li>
            </>
          )}

          {token && role === "ROLE_HOSPITAL" && (
            <>
              <li><Link className="nav-link" to="/hospital/dashboard">Dashboard</Link></li>
            </>
          )}

          {token && role === "ROLE_ADMIN" && (
            <>
              <li><Link className="nav-link" to="/admin/dashboard">Dashboard</Link></li>
            </>
          )}
            <li>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
