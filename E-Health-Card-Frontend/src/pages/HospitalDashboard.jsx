import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HospitalAddPatient from "./HospitalAddPatient";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function HospitalDashboard() {
  const [healthId, setHealthId] = useState("");
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [hospital, setHospital] = useState(null);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [loading, setLoading] = useState(false);

  const profile = JSON.parse(localStorage.getItem("profile"));

  useEffect(() => {
    async function fetchHospital() {
      const { data } = await api.get(`/hospital/${profile?.id}`);
      setHospital(data);
    }
    fetchHospital();
  }, []);

  async function search(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data: resp } = await api.get(`/hospital/patient/${healthId}`, {
        params: { hospitalId: hospital.id },
      });
      setPatient(resp);
      toast.info("Patient found");

      if (!resp || resp.status === 500) {
        toast.error("Patient Not Found");
        setPatient(null);
      }

      if (resp) {
        const { data: rec } = await api.get(`/records/patient/${resp?.id}`);
        setRecords(rec);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message);
      setPatient(null);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }

  if (!profile?.profileCompleted) {
    return (
      <div className="hospital-container">
        <h2>Hospital Dashboard</h2>
        <div>
          Please complete your profile to access the dashboard features.
        </div>
        <Link to="/complete-profile">Click Here</Link>
      </div>
    );
  }

  if (!hospital?.verified) {
    return (
      <div className="hospital-container">
        <h2>Hospital Dashboard</h2>
        <div>Waiting for Admin Approval!</div>
      </div>
    );
  }

  return (
    <div className="hospital-container">
      <h2>Hospital Dashboard</h2>

      <h2>Welcome Back, {hospital.fullName}</h2>
      {/* Toggle Buttons */}
      <div className="toggle-buttons">
        <button
          onClick={() => setShowAddPatient(false)}
          className={!showAddPatient ? "active-btn" : ""}
          disabled={loading}
        >
          🔍 Search Patient
        </button>
        <button
          onClick={() => setShowAddPatient(true)}
          className={showAddPatient ? "active-btn" : ""}
        >
          ➕ Add Patient
        </button>
      </div>

      {/* Conditional Rendering */}
      {showAddPatient ? (
        <HospitalAddPatient hospitalId={hospital?.id} />
      ) : (
        <>
          {/* Search Patient Section */}
          <form className="search-form" onSubmit={search}>
            <input
              placeholder="Enter Health ID"
              value={healthId}
              onChange={(e) => setHealthId(e.target.value)}
              required
            />
            <button type="submit">{loading ? (
            <>
              <div style={{ display: "flex", gap: "10px" }}>
                <span>Searching...</span> <span className="loader"></span>
              </div>
            </>
          ) : (
            "Search"
          )}</button>
          </form>

          {patient && (
            <>
              <div className="patient-details">
                <h3>Patient Details</h3>
                <br />
                <div>
                  <b>Health ID:</b> {patient.healthId}
                </div>
                <div>
                  <b>Age:</b> {patient.age}
                </div>
                <div>
                  <b>Gender:</b> {patient.gender}
                </div>
                <div>
                  <b>Blood Group:</b> {patient.bloodGroup}
                </div>
                <div>
                  <b>Address:</b> {patient.addressDetails}
                </div>
                <div>
                  <b>Allergies:</b> {patient.allergies}
                </div>
                <div>
                  <b>Existing Diseases:</b> {patient.existingDiseases}
                </div>

                <div>
                  {patient.documentPaths &&
                    patient.documentPaths.length > 0 && (
                      <div className="document-section">
                        <b>Documents: </b>

                        <button
                          onClick={() => {
                            patient.documentPaths.forEach((path, i) => {
                              setTimeout(() => {
                                const link = document.createElement("a");
                                link.href = `http://localhost:8080/api/patient/download?path=${encodeURIComponent(
                                  path
                                )}`;
                                link.setAttribute("download", "");
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                              }, i * 1000);
                            });
                          }}
                        >
                          ⬇️ Download All
                        </button>
                      </div>
                    )}
                </div>
                <br />
                <div>
                  <b>Add Medical Record:</b>{" "}
                  <Link
                    style={{
                      padding: "5px",
                      backgroundColor: "#1a4b9c",
                      color: "white",
                      borderRadius: "5px",
                    }}
                    to="/hospital/add-record"
                    state={{ patientId: patient.id, hospitalId: hospital.id }}
                  >
                    Add Record
                  </Link>
                </div>
              </div>

              <div className="medical-history">
                <b>Medical History</b>
                <table>
                  <thead>
                    <tr>
                      <th>Hospital Name</th>
                      {/* <th>Type</th> */}
                      <th>Diagnosis</th>
                      <th>Treatment</th>
                      <th>Medicine</th>
                      <th>Remarks</th>
                      <th>Description</th>
                      <th>Visit Date</th>
                      <th>Reports</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.length === 0 ? (
                      <tr>
                        <td colSpan="8">
                          <p style={{ textAlign: "center", fontSize: "15px" }}>
                            No Records Found
                          </p>
                        </td>
                      </tr>
                    ) : (
                      records.map((r) => (
                        <tr key={r.id}>
                          <td>{r?.hospital?.fullName}</td>
                          {/* <td>{r?.recordType}</td> */}
                          <td>{r?.diagnosis || "—"}</td>
                          <td>{r?.treatment || "—"}</td>
                          <td>{r?.prescribedMedicine || "—"}</td>
                          <td>{r?.remarks || "—"}</td>
                          <td>{r?.description || "—"}</td>
                          <td>
                            {r.visitDate
                              ? new Date(r?.visitDate)?.toLocaleDateString()
                              : "—"}
                          </td>
                          <td>
                            {/* {r.filePath ? (
                              <a
                                href={`http://localhost:8080${r?.filePath}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                View
                              </a>
                            ) : (
                              "No File"
                            )} */}
                            {r.filePaths && r.filePaths.length > 0 ? (
                              <div className="document-section">
                                {/* <b>Documents:</b> */}
                                <br />
                                <button
                                  onClick={() => {
                                    r.filePaths.forEach((path, i) => {
                                      setTimeout(() => {
                                        const link =
                                          document.createElement("a");
                                        link.href = `http://localhost:8080/api/patient/download?path=${encodeURIComponent(
                                          path
                                        )}`;
                                        link.setAttribute("download", "");
                                        document.body.appendChild(link);
                                        link.click();
                                        document.body.removeChild(link);
                                      }, i * 1000);
                                    });
                                  }}
                                >
                                  ⬇️ Download All
                                </button>
                              </div>
                            ) : (
                              "No Files"
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
