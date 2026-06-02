import { Link } from "react-router-dom";
import "../App.css";

export default function Home() {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <h1 className="hero-title">E-Health Card System</h1>
        <p className="hero-subtitle">
          Your digital health identity — secure, accessible, and easy to manage.
        </p>

        <div className="btn-container">
          <Link to="/register">
            <button className="btn-primary">Get Started</button>
          </Link>
          <Link to="/login">
            <button className="btn-secondary">Login</button>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">Why E-Health Card?</h2>

        <div className="feature-grid">
          <div className="feature-box">
            <h3 className="feature-title">Patient Records</h3>
            <p>Store medical history, prescriptions, allergies, and reports.</p>
          </div>

          <div className="feature-box">
            <h3 className="feature-title">Doctor Verification</h3>
            <p>Only verified doctors can access and update patient records.</p>
          </div>

          <div className="feature-box">
            <h3 className="feature-title">Quick Search</h3>
            <p>Find patient health details instantly via Health ID.</p>
          </div>

          <div className="feature-box">
            <h3 className="feature-title">Medical Records</h3>
            <p>Allows patient to access medical history.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta">
        <h2>Start your digital health journey today!</h2>
        <Link to="/register">
          <button className="cta-btn">Create Your Account</button>
        </Link>
      </section>
    </div>
  );
}
