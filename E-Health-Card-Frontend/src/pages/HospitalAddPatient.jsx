import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function HospitalAddPatient({ hospitalId }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    age: "",
    gender: "",
    bloodGroup: "",
    addressDetails: "",
    allergies: "",
    existingDiseases: "",
    photo: null,
    documentFiles: [], // multiple document files
    hospitalId: hospitalId,
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === "documentFiles") {
      setForm({ ...form, documentFiles: Array.from(files) }); // store all selected files
    } else {
      setForm({ ...form, [name]: files[0] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();

      // Append regular fields
      Object.keys(form).forEach((key) => {
        if (key !== "documentFiles") {
          data.append(key, form[key]);
        }
      });

      // Append multiple document files
      form.documentFiles.forEach((file) => {
        data.append("documentFiles", file);
      });

      await api.post("/patient/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Patient added successfully! Email sent with credentials.");
      setForm({
        fullName: "",
        email: "",
        age: "",
        gender: "",
        bloodGroup: "",
        addressDetails: "",
        allergies: "",
        existingDiseases: "",
        photo: null,
        documentFiles: [],
      });
      navigate("/hospital/dashboard");
    } catch (err) {
      toast.error("Error: " + (err.response?.data || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-patient-container">
      <h2 className="form-title">Add New Patient</h2>
      <form className="add-patient-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          name="bloodGroup"
          placeholder="Blood Group"
          value={form.bloodGroup}
          onChange={handleChange}
        />
        <input
          type="text"
          name="addressDetails"
          placeholder="Address"
          value={form.addressDetails}
          onChange={handleChange}
        />
        <input
          type="text"
          name="allergies"
          placeholder="Allergies"
          value={form.allergies}
          onChange={handleChange}
        />
        <input
          type="text"
          name="existingDiseases"
          placeholder="Existing Diseases"
          value={form.existingDiseases}
          onChange={handleChange}
        />

        <div className="file-inputs">
          <label>Upload Photo:</label>
          <input
            type="file"
            name="photo"
            onChange={handleFileChange}
            required
          />

          <label>Upload Documents:</label>
          <input
            type="file"
            name="documentFiles"
            onChange={handleFileChange}
            multiple
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
         {loading ? (
            <>
              <div style={{ display: "flex", gap: "10px" }}>
                <span>Creating Profile...</span> <span className="loader"></span>
              </div>
            </>
          ) : (
            "Create Profile"
          )}
        </button>
      </form>
    </div>
  );
}
