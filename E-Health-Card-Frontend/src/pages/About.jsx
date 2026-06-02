import "../App.css";

const About = () => {
  return (
    <div className="about-container">
      <h2>About E-Health Card</h2>

      <p>
        The <strong>E-Health Card System</strong> is a comprehensive digital healthcare
        platform that simplifies how medical records are stored, accessed, and managed.
        It serves as a secure bridge between <strong>patients, hospitals, and
        administrators</strong>, ensuring that every stakeholder has quick and safe access
        to critical medical data.
      </p>

      <h3>Our Mission</h3>
      <p>
        To revolutionize healthcare record management through digital innovation —
        enabling transparency, efficiency, and accessibility for everyone involved in
        patient care.
      </p>

      <h3>Key Features</h3>
      <ul>
        <li>🔐 <strong>Secure Data Management</strong> — All records are encrypted and safely stored.</li>
        <li>👨‍⚕️ <strong>Doctor Access</strong> — Doctors can view patient history instantly and update records in real time.</li>
        <li>🏥 <strong>Hospital Integration</strong> — Hospitals can manage prescriptions, and reports efficiently.</li>
        <li>🧾 <strong>Digital Medical Records</strong> — Easy sharing of health data without paperwork or duplication.</li>
        {/* <li>⚙️ <strong>Admin Oversight</strong> — Admins can monitor activity, verify users, and maintain system reliability.</li> */}
      </ul>

      <h3>Why Choose E-Health Card?</h3>
      <p>
        Our platform eliminates data silos in healthcare systems by providing a unified
        and interoperable solution for record management. It’s secure, user-friendly,
        and built to support both <strong>patients and healthcare providers</strong> in
        delivering faster, more informed, and coordinated care.
      </p>

      <p>
        Join us in building a smarter, safer, and more connected healthcare ecosystem —
        one record at a time.
      </p>
    </div>
  );
};

export default About;
