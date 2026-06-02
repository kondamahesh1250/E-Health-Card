import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";

export default function PatientLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/patient/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("profile", JSON.stringify(res.data.patient));
      toast.success("Login Successful");
      navigate("/patient/dashboard");
    } catch (err) {
      toast.error("Login Failed: " + err.response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>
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
    </form>
  );
}
