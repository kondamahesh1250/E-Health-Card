import { Routes, Route } from "react-router-dom";
import HospitalRegister from "./pages/HospitalRegister";
import HospitalLogin from "./pages/HospitalLogin";
import CompleteProfile from "./pages/CompleteProfile";
import PatientDashboard from "./pages/PatientDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import PatientList from "./components/PatientList";
import MedicalRecordForm from "./pages/MedicalRecordForm";
import PatientRecords from "./pages/PatientRecords";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HospitalDashboard from "./pages/HospitalDashboard";
import HospitalList from "./components/HospitalList";
import HospitalAddPatient from "./pages/HospitalAddPatient";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ResetPassword from "./components/ResetPassword";
import HospitalForgotPassword from "./components/HospitalForgotPassword";
import PatientForgotPassword from "./components/PatientForgotPassword";
import ContactMessages from "./components/ContactMessages";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<HospitalLogin />} />
        <Route path="/register" element={<HospitalRegister />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/complete-profile" element={<CompleteProfile />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/hospital" element={<HospitalList />} />
        <Route path="/admin/patients" element={<PatientList />} />
        <Route path="/admin/contact-messages" element={<ContactMessages />} />

        <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
        <Route path="/hospital/add-patient" element={<HospitalAddPatient />} />
        <Route path="/hospital/add-record" element={<MedicalRecordForm />} />

        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/records" element={<PatientRecords />} />

        <Route
          path="/hospital/forgot-password"
          element={<HospitalForgotPassword />}
        />
        <Route
          path="/patient/forgot-password"
          element={<PatientForgotPassword />}
        />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>

      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;
