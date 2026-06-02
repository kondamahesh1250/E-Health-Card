import { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

function HospitalList() {
  const [hospital, setHospitals] = useState([]);

  useEffect(() => {
    async function fetchHospitals() {
      const { data: res } = await api.get("/admin/hospitals");
      setHospitals(res);
    }
    fetchHospitals();
  }, []);

  const handleHospital = async (id) => {
    const { data: res } = await api.put(`/admin/approve-hospital/${id}`);
    if (res) {
      toast.success("Hospital Approved!");
      setHospitals((prev) =>
        prev.map((doc) => (doc.id === id ? { ...doc, verified: true } : doc))
      );
    }
  };

  return (
    <div className="doctor-list-container">
      <h2>All Hospitals</h2>
      <table className="doctor-table">
        <thead>
          <tr>
            <th>Hospital Name</th>
            <th>Address</th>
            <th>Contact</th>
            {/* <th>Specialization</th> */}
            <th>License Number</th>
            {/* <th>Experience</th>
            <th>Qualification</th> */}
            <th>Verified</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {hospital.map((d) => (
            <tr key={d.id}>
              <td>{d.fullName}</td>
              <td>{d.address}</td>
              <td>{d.phoneNumber}</td>
              <td>{d.licenseNumber}</td>
              {/* <td>{d.qualification}</td> */}
              <td>{d.verified ? "Yes" : "No"}</td>
              <td>
                {!d.verified ? (
                  <button
                    className="approve-btn"
                    onClick={() => handleHospital(d.id)}
                  >
                    Approve
                  </button>
                ) : (
                  "Approved"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HospitalList;
