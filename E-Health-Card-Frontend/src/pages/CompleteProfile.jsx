import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";
import "../App.css";

export default function CompleteProfile() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || null;
  const [loading, setLoading] = useState(false);

  // Patient fields
  // const [name, setName] = useState("");
  // const [age, setAge] = useState("");
  // const [gender, setGender] = useState("");
  // const [contactNumber, setContactNumber] = useState("");
  // const [bloodGroup, setBloodGroup] = useState("");
  // const [addressDetails, setAddressDetails] = useState("");
  // const [allergies, setAllergies] = useState("");
  // const [existingDiseases, setExistingDiseases] = useState("");

  // Doctor fields
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  // const [specialization, setSpecialization] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  // const [experience, setExperience] = useState("");
  // const [qualification, setQualification] = useState("");

  // async function submitPatient(e) {
  //   e.preventDefault();
  //   const payload = {
  //     name,
  //     age: parseInt(age || 0),
  //     gender,
  //     contactNumber,
  //     bloodGroup,
  //     addressDetails,
  //     allergies,
  //     existingDiseases,
  //   };
  //   try {
  //     const resp = await completePatientProfile(payload);
  //     alert("Profile created. Health ID: " + resp.healthId);
  //     navigate("/patient/dashboard");
  //   } catch (err) {
  //     alert("Error: " + err.message);
  //   }
  // }

  async function submitHospital(e) {
    e.preventDefault();
    const payload = {
      fullName,
      phoneNumber,
      address,
      licenseNumber,
    };
    setLoading(true);
    try {
      await api.post("/hospital/profile", payload);
      toast.success("Hospital profile created.");
      navigate("/hospital/dashboard");
    } catch (err) {
      toast.error("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="profile-container">
      <h2>Complete Profile</h2>

      {
        role === "ROLE_HOSPITAL" ? (
          <form className="profile-form" onSubmit={submitHospital}>
            <div className="form-group">
              <label>Hospital Name</label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            {/* <div className="form-group">
            <label>Specialization</label>
            <input
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              required
            />
          </div> */}
            <div className="form-group">
              <label>License Number</label>
              <input
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
              />
            </div>
            {/* <div className="form-group">
            <label>Experience</label>
            <input
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            />
          </div> */}
            {/* <div className="form-group">
            <label>Qualification</label>
            <input
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
            />
          </div> */}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <span>Saving Data...</span> <span className="loader"></span>
                  </div>
                </>
              ) : (
                "Save Hospital Profile"
              )}
            </button>
          </form>
        ) : null
        // <form className="profile-form" onSubmit={submitPatient}>
        //   <div className="form-group">
        //     <label>Name</label>
        //     <input
        //       value={name}
        //       onChange={(e) => setName(e.target.value)}
        //       required
        //     />
        //   </div>
        //   <div className="form-group">
        //     <label>Age</label>
        //     <input
        //       value={age}
        //       onChange={(e) => setAge(e.target.value)}
        //       required
        //     />
        //   </div>
        //   <div className="form-group">
        //     <label>Gender</label>
        //     <input value={gender} onChange={(e) => setGender(e.target.value)} />
        //   </div>
        //   <div className="form-group">
        //     <label>Contact Number</label>
        //     <input
        //       value={contactNumber}
        //       onChange={(e) => setContactNumber(e.target.value)}
        //     />
        //   </div>
        //   <div className="form-group">
        //     <label>Blood Group</label>
        //     <input
        //       value={bloodGroup}
        //       onChange={(e) => setBloodGroup(e.target.value)}
        //     />
        //   </div>
        //   <div className="form-group">
        //     <label>Address</label>
        //     <input
        //       value={addressDetails}
        //       onChange={(e) => setAddressDetails(e.target.value)}
        //     />
        //   </div>
        //   <div className="form-group">
        //     <label>Allergies</label>
        //     <input
        //       value={allergies}
        //       onChange={(e) => setAllergies(e.target.value)}
        //     />
        //   </div>
        //   <div className="form-group">
        //     <label>Existing Diseases</label>
        //     <input
        //       value={existingDiseases}
        //       onChange={(e) => setExistingDiseases(e.target.value)}
        //     />
        //   </div>
        //   <button type="submit" className="btn-primary">
        //     Save Patient Profile
        //   </button>
        // </form>
      }
    </div>
  );
}
