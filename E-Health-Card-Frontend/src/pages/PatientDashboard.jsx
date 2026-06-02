import React, { useState, useEffect } from "react";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function PatientDashboard() {
  const [profile, setProfile] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState("");
  const [grantedHospitals, setGrantedHospitals] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const { data: resp } = await api.get("/patient/me");
        setProfile(resp);

        // fetch verified hospitals
        const { data: hospitalList } = await api.get("/hospital/verified");
        setHospitals(hospitalList);

        if (resp?.id) {
          const { data: hospitals } = await api.get(
            `/access/granted-hospitals/${resp.id}`
          );
          setGrantedHospitals(hospitals);
        }
      } catch (err) {
        console.error(err);
        setProfile(null);
      }
    }
    load();
  }, []);

  if (!profile)
    return (
      <div className="patient-container">
        <h2>Patient Dashboard</h2>
        <p>Loading profile or no data found...</p>
      </div>
    );

  async function grantAccess() {
    if (!selectedHospital) {
      toast.error("Please select a hospital first!");
      return;
    }

    try {
      await api.post(`/access/grant`, null, {
        params: { patientId: profile.id, hospitalId: selectedHospital },
      });
      toast.success("Access granted successfully!");
      const grantedHospital = hospitals.find(
        (h) => h.id === Number(selectedHospital)
      );
      setGrantedHospitals([...grantedHospitals, grantedHospital]);

      // Reset dropdown
      setSelectedHospital("");
    } catch (err) {
      toast.error("Failed to grant access: " + err.message);
    }
  }

  return (
    <div className="patient-container">
      <h2>🩺 Patient Dashboard</h2>
      <br />
      <div className="profile-card">
        <div className="profile-header">
          {profile.photoPath && (
            <img
              src={`http://localhost:8080${profile.photoPath}`}
              alt="Patient"
              className="profile-photo"
            />
          )}
          <div>
            <h3>{profile.fullName}</h3>
            <p>
              <b>Email:</b> {profile.email}
            </p>
            <p>
              <b>Health ID:</b> {profile.healthId}
            </p>
            {/* <p><b>Role:</b> {profile.role}</p> */}
          </div>
        </div>

        <div className="profile-details">
          <p>
            <b>Age:</b> {profile.age}
          </p>
          <p>
            <b>Gender:</b> {profile.gender}
          </p>
          <p>
            <b>Blood Group:</b> {profile.bloodGroup}
          </p>
          <p>
            <b>Address:</b> {profile.addressDetails}
          </p>
          <p>
            <b>Allergies:</b> {profile.allergies || "None"}
          </p>
          <p>
            <b>Existing Diseases:</b> {profile?.existingDiseases || "None"}
          </p>
          <p>
            <b>Profile Completed:</b> {profile?.profileCompleted ? "Yes" : "No"}
          </p>
        </div>

        <br />

        <div className="access-section">
          <b>Issue Hospital Access</b>
          <br />
          <select style={{padding:"5px", border:"1px"}}
            value={selectedHospital}
            onChange={(e) => setSelectedHospital(e.target.value)}
          >
            <option value="">-- Select Hospital --</option>
            {hospitals
              .filter(
                (h) => !grantedHospitals.some((granted) => granted.id === h.id)
              )
              .map((h) => (
                <option key={h.id} value={h.id}>
                  {h.fullName} ({h.user.email})
                </option>
              ))}
          </select>

          <button onClick={grantAccess} style={{ marginLeft: "10px" }}>
            Issue Access
          </button>
        </div>

        <br />

        {grantedHospitals.length > 0 && (
          <div className="access-section">
            <b>Hospitals with Access:</b>
            <ul>
              {grantedHospitals.map((h) => (
                <li key={h.id}>
                  🏥 {h.fullName} ({h.user.email})
                  <button
                    className="revoke-btn"
                    onClick={async () => {
                      if (window.confirm(`Revoke access from ${h.fullName}?`)) {
                        await api.delete(`/access/revoke`, {
                          params: { patientId: profile.id, hospitalId: h.id },
                        });
                        toast.success(`Access revoked for ${h.fullName}`);
                        setGrantedHospitals(
                          grantedHospitals.filter((x) => x.id !== h.id)
                        );
                      }
                    }}
                  >
                    Revoke
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <br />

        {/* {profile.documentPaths && profile.documentPaths.length > 0 && (
          <div className="aadhar-section">
            <b>Documents:</b>
            <br />
            {profile.documentPaths.map((path, i) => (
              <div key={i}>
                <a
                  href={`http://localhost:8080${path}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download {i + 1}
                </a>
              </div>
            ))}
          </div>
        )} */}
        {profile.documentPaths && profile.documentPaths.length > 0 && (
          <div className="document-section">
            <b>Documents:</b>
            <br />
            <button
              onClick={() => {
                profile.documentPaths.forEach((path, i) => {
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

        {profile.hospital && (
          <div className="hospital-info">
            <b>Hospital Linked:</b>
            <p>{profile?.hospital?.fullName}</p>
            <p>
              <b>Email:</b> {profile?.hospital?.user?.email}
            </p>
            <p>
              <b>Address:</b> {profile?.hospital?.address}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
