import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "../App.css";

function AdminDashboard() {
  const [stats, setStats] = useState({ totalDoctors: 0, totalPatients: 0, totalContacts: 0 });

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: resp } = await api.get('/admin/stats');
        setStats(resp);
      } catch (err) {
        console.error("Error fetching admin stats", err);
        toast.error("Failed to load statistics");
      }
    }
    fetchData();
  }, []);

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="card-container">
        <div className="card">
          <h3>Total Doctors</h3>
          <p>{stats.totalDoctors}</p>
          <Link to="/admin/hospital" className="card-link">View</Link>
        </div>

        <div className="card">
          <h3>Total Patients</h3>
          <p>{stats.totalPatients}</p>
          <Link to="/admin/patients" className="card-link">View</Link>
        </div>

        <div className="card">
          <h3>Contact</h3>
          <p>{stats.totalContacts}</p>
          <Link to="/admin/contact-messages" className="card-link">View</Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
