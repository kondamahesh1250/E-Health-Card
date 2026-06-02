import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function HospitalLogin() {
  const [activeTab, setActiveTab] = useState("hospital");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token) {
      if (role === "ROLE_HOSPITAL") {
        navigate("/hospital/dashboard");
      } else if (role === "ROLE_PATIENT") {
        navigate("/patient/dashboard");
      } else {
        navigate("/admin/dashboard");
      }
    }
  }, [navigate]);

  function validate() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Enter a valid email address");
      return false;
    }

    if (password.length < 4) {
      toast.error("Password must be at least 6 characters");
      return false;
    }

    return true;
  }

  async function handleLogin(e) {
    e.preventDefault();

    if (!validate()) return; // Stop if invalid input

    setLoading(true);

    try {
      const endpoint =
        activeTab === "hospital" ? "/auth/login" : "/patient/login";

      const { data } = await api.post(endpoint, { email, password });
      localStorage.setItem("token", data.token);

      const profileResp = await api.get(
        activeTab === "hospital"
          ? "/auth/user/profile"
          : "/auth/patient/profile"
      );

      localStorage.setItem("profile", JSON.stringify(profileResp.data));
      localStorage.setItem("role", profileResp.data.role);

      toast.success("Login Successful!");

      if (profileResp.data.role === "ROLE_HOSPITAL") {
        navigate("/hospital/dashboard");
      } else if (profileResp.data.role === "ROLE_PATIENT") {
        navigate("/patient/dashboard");
      } else {
        navigate("/admin/dashboard");
      }
    } catch (err) {
      toast.error(
        "Login Failed: " + (err.response?.data?.message || err.message)
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-tabs">
          <button
            className={`login-tab ${activeTab === "hospital" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("hospital");
              setEmail("");
              setPassword("");
            }}
          >
            Hospital
          </button>
          <button
            className={`login-tab ${activeTab === "patient" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("patient");
              setEmail("");
              setPassword("");
            }}
          >
            Patient
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <h2 className="login-title">
            {activeTab === "hospital" ? "Hospital Login" : "Patient Login"}
          </h2>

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

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <>
                <div style={{ display: "flex", gap: "10px" }}>
                  <span>Logging in...</span> <span className="loader"></span>
                </div>
              </>
            ) : (
              "Login"
            )}
          </button>
          <br />
          <br />
          <p style={{ textAlign: "center" }}>
            New User! <Link to="/register">Register Now</Link>
          </p>
          {activeTab === "hospital" ? (
            <p style={{ textAlign: "center" }}>
              <Link to="/hospital/forgot-password">Forgot Password?</Link>
            </p>
          ) : (
            <p style={{ textAlign: "center" }}>
              <Link to="/patient/forgot-password">Forgot Password?</Link>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
