import { useState } from "react";
import { toast } from "react-toastify";
import api from "../api";
import "../App.css";

function PatientForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`auth/forgot/patient?email=${email}`);
      toast.success("Reset link sent to patient email!");
      setEmail("");
    } catch (err) {
      toast.error(err.response?.data || "Error sending reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fp-container">
      <div className="fp-card">
        <h2 className="fp-title">Patient Forgot Password</h2>

        <form onSubmit={handleSubmit} className="fp-form">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter patient email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="fp-btn" disabled={loading}>
            {loading ? (
              <div className="loader">Sending...</div>
            ) : (
              "Send Reset Link"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PatientForgotPassword;
