import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function MedicalRecordForm() {
  const [form, setForm] = useState({
    // recordType: "",
    description: "",
    diagnosis: "",
    treatment: "",
    prescribedMedicine: "",
    remarks: "",
    visitDate: "",
  });

  const [files, setFiles] = useState([]); // change from single file to multiple
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const patientId = location.state?.patientId;
  const hospitalId = location.state?.hospitalId;

  if (!patientId) {
    return (
      <div className="error-message">
        <h3>Error: No Patient Selected</h3>
        <p>Please return to the dashboard and select a patient.</p>
        <button onClick={() => navigate("/hospital/dashboard")}>Go Back</button>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles([...e.target.files]); // store all selected files
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();

      // Convert JSON payload to Blob
      const payload = { ...form, patientId, hospitalId };
      const blob = new Blob([JSON.stringify(payload)], {
        type: "application/json",
      });
      formData.append("payload", blob);

      // Append all files
      files.forEach((file) => {
        formData.append("files", file);
      });

      await api.post(`/records/add/${patientId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Medical Record Added Successfully!");
      navigate("/hospital/dashboard");
    } catch (err) {
      toast.error("Error: " + (err.response?.data || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="record-form" onSubmit={submit}>
      <h2>Add Medical Record</h2>

      <input
        value={patientId}
        disabled
        className="input-field disabled-field"
      />

      {/* <input
        type="text"
        name="recordType"
        placeholder="Record Type (e.g., Diagnosis, Prescription)"
        value={form.recordType}
        onChange={handleChange}
        required
        className="input-field"
      /> */}

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
        rows="3"
        className="textarea-field"
      />

      <input
        type="text"
        name="diagnosis"
        placeholder="Diagnosis"
        value={form.diagnosis}
        onChange={handleChange}
        className="input-field"
      />

      <input
        type="text"
        name="treatment"
        placeholder="Treatment"
        value={form.treatment}
        onChange={handleChange}
        className="input-field"
      />

      <input
        type="text"
        name="prescribedMedicine"
        placeholder="Prescribed Medicines"
        value={form.prescribedMedicine}
        onChange={handleChange}
        className="input-field"
      />

      <textarea
        name="remarks"
        placeholder="Remarks / Notes"
        value={form.remarks}
        onChange={handleChange}
        rows="3"
        className="textarea-field"
      />

      <label className="label">Visit Date</label>
      <input
        type="date"
        name="visitDate"
        value={form.visitDate}
        onChange={handleChange}
        required
        className="input-field"
      />

      <label className="label">Attach Report Files</label>
      <input
        type="file"
        multiple
        onChange={handleFileChange}
        accept=".pdf,.jpg,.jpeg,.png"
        className="file-input"
      />

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? (
          <>
            <div style={{ display: "flex", gap: "10px" }}>
              <span>Adding...</span> <span className="loader"></span>
            </div>
          </>
        ) : (
          "Add Record"
        )}
      </button>
    </form>
  );
}
