import { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    async function fetchPatients() {
      // const res = await getAllPatients();
      const {data:res} = await api.get("/admin/patients");
      setPatients(res);
    }
    fetchPatients();
  }, []);

  const handleDelete = async (id) => {
    const res = await apiDeleteUser(id);
    if (res) {
      toast.success("User Deleted Successfully!");
      setPatients((prev) => prev.filter((p) => p.user.id !== id));
    }
  };

  return (
    <div className="patient-list-container">
      <h2>All Patients</h2>
      <table className="patient-table">
        <thead>
          <tr>
            <th>Health ID</th>
            <th>Name</th>
            <th>Blood Group</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.healthId}</td>
              <td>{p.fullName}</td>
              <td>{p.bloodGroup}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(p.user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientList;
