import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function HospitalRegister() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token) {
      if (role === "ROLE_HOSPITAL") navigate("/hospital/dashboard");
      else if (role === "ROLE_PATIENT") navigate("/patient/dashboard");
      else navigate("/admin/dashboard");
    }
  }, [navigate]);

  function validate() {
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Enter a valid email address");
      return false;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }

    // Optional: strong password check (you can enable if needed)
    // const strongPass = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/;
    // if (!strongPass.test(password)) {
    //   toast.error("Password must contain uppercase, lowercase & number");
    //   return false;
    // }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }

    return true;
  }

  async function submit(e) {
    e.preventDefault();

    if (!validate()) return; // STOP submit if validation fails
    setLoading(true);
    try {
      const { data: resp } = await api.post("/auth/register", {
        email,
        password,
      });

      toast.success("Registration successful! Please log in.");
      navigate("/login");
    } catch (err) {
      const message = err?.response?.data || err.message;
      toast.error("Register failed: " + message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-container">
      <form onSubmit={submit} className="register-form">
        <h2 className="register-title">Register</h2>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="register-btn" disabled={loading}>
          {loading ? (
            <>
              <div style={{ display: "flex", gap: "10px" }}>
                <span>Registering...</span> <span className="loader"></span>
              </div>
            </>
          ) : (
            "Register"
          )}
        </button>

        <br />
        <br />

        <p style={{ textAlign: "center" }}>
          Already Registered? <Link to="/login">Login Here</Link>
        </p>
      </form>
    </div>
  );
}
