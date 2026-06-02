import React, { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function PatientRecords() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await api.get("/records/me");
        setRecords(data);
      } catch (err) {
        console.error("Error fetching records:", err);
        toast.error("Failed to load medical records");
        setRecords([]);
      }
    }
    load();
  }, []);

  return (
    <div className="records-container">
      <h2>🩺 My Medical Records</h2>
      {records.length === 0 ? (
        <p style={{textAlign:"center",fontSize:"20px"}}>No records found</p>
      ) : (
        <table className="records-table">
          <thead>
            <tr>
              <th>Visit Date</th>
              {/* <th>Type</th> */}
              <th>Description</th>
              <th>Diagnosis</th>
              <th>Treatment</th>
              <th>Prescribed Medicine</th>
              <th>Remarks</th>
              <th>Hospital</th>
              <th>File</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id}>
                <td>
                  {r.visitDate
                    ? new Date(r.visitDate).toLocaleDateString()
                    : "-"}
                </td>
                {/* <td>{r.recordType || "-"}</td> */}
                <td>{r.description || "-"}</td>
                <td>{r.diagnosis || "-"}</td>
                <td>{r.treatment || "-"}</td>
                <td>{r.prescribedMedicine || "-"}</td>
                <td>{r.remarks || "-"}</td>
                <td>{r.hospital?.fullName || r.hospital?.email || "-"}</td>
                <td>
                  {r.filePaths && r.filePaths.length > 0 ? (
                    <div className="document-section">
                      {/* <b>Documents:</b> */}
                      <br />
                      <button
                        onClick={() => {
                          r.filePaths.forEach((path, i) => {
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
                  ) : (
                    "No Files"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
