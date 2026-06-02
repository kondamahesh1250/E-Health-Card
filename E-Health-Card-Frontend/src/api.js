// const BASE = "http://localhost:8080/api";
import axios from 'axios';

// const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
const baseURL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL,
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;


// export async function register(data) {
//   const res = await fetch(`${BASE}/auth/register`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   return await res.json();
// }

// export async function login(data) {
//   const res = await fetch(`${BASE}/auth/login`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   return await res.json();
// }

// export function authHeaders() {
//   const token = localStorage.getItem("token");
//   return token
//     ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
//     : { "Content-Type": "application/json" };
// }

// export async function fetchProfile() {
//   const token = localStorage.getItem("token");

//   const resp = await fetch("http://localhost:8080/api/auth/me", {
//     method: "GET",
//     headers: authHeaders(),
//   });

//   if (!resp.ok) throw new Error("Unauthorized");
//   return await resp.json();
// }

// export async function getAdminStats() {
//   const res = await fetch(`${BASE}/admin/stats`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   return await res.json();
// }

// export async function getAllDoctors() {
//   const res = await fetch(`${BASE}/admin/doctors`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   return await res.json();
// }

// export async function approveDoctor(id) {
//   const res = await fetch(`${BASE}/admin/approve-doctor/${id}`, {
//     method: "PUT",
//     headers: authHeaders(),
//   });
//   return await res.text(); //returns a simple string
// }

// export async function getAllPatients() {
//   const res = await fetch(`${BASE}/admin/patients`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   return await res.json();
// }

// export async function deleteUser(userId) {
//   const res = await fetch(`${BASE}/admin/delete-user/${userId}`, {
//     method: "DELETE",
//     headers: authHeaders(),
//   });
//   return await res.text();
// }

// // export async function completePatientProfile(payload) {
// //   const res = await fetch(`${BASE}/profile/patient`, {
// //     method: "POST",
// //     headers: authHeaders(),
// //     body: JSON.stringify(payload),
// //   });
// //   return await res.json();
// // }

// export async function completeDoctorProfile(payload) {
//   const res = await fetch(`${BASE}/profile/doctor`, {
//     method: "POST",
//     headers: authHeaders(),
//     body: JSON.stringify(payload),
//   });
//   return await res.json();
// }

// export async function getDoctorVerifyStatus(userId) {
//   const res = await fetch(`${BASE}/doctor/${userId}`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   return await res.json();
// }

// export async function doctorGetPatient(healthId) {
//   const res = await fetch(`${BASE}/doctor/patient/${healthId}`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   return await res.json();
// }

// export async function patientMe() {
//   const res = await fetch(`${BASE}/patient/me`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   return await res.json();
// }

// export async function addRecord(patientId, formData) {
//   const token = localStorage.getItem("token");

//   const res = await fetch(`${BASE}/records/add/${patientId}`, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//     body: formData,
//   });

//   if (!res.ok) {
//     const errorText = await res.text();
//     throw new Error(`Failed to add record: ${errorText}`);
//   }

//   return res.json();
// }

// export async function getMyRecords() {
//   const res = await fetch(`${BASE}/records/me`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   if (!res.ok) throw new Error("Failed to fetch records");
//   return res.json();
// }

// export async function getRecordsByPatient(patientId) {
//   const res = await fetch(`${BASE}/records/patient/${patientId}`, {
//     method: "GET",
//     headers: authHeaders(),
//   });
//   if (!res.ok) throw new Error("Failed to fetch records");
//   return res.json();
// }
