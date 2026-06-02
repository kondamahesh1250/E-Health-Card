package com.e_health.e_health_card.service;

import com.e_health.e_health_card.entity.AccessGrant;
import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.repository.AccessGrantRepository;
import com.e_health.e_health_card.repository.HospitalRepository;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HospitalService {

    private final HospitalRepository hospitalRepository;
    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final AccessGrantRepository accessRepo;

    public HospitalService(HospitalRepository hospitalRepository, UserRepository userRepository, PatientRepository patientRepository, AccessGrantRepository accessRepo) {
        this.hospitalRepository = hospitalRepository;
        this.userRepository = userRepository;
        this.patientRepository = patientRepository;
        this.accessRepo = accessRepo;
    }

    // Get hospital by userId
    public Hospital getHospitalByUserId(Long userId) {
        return hospitalRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));
    }

    // Get patient by healthId
    public Patient getPatientByHealthId(String healthId, Long hospitalId) {
        Patient patient = patientRepository.findByHealthId(healthId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        Hospital hospital = hospitalRepository.findById(hospitalId)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));

        boolean accessGranted = accessRepo.findByPatientIdAndHospitalId(patient.getId(), hospital.getId())
                .map(AccessGrant::isAccessGranted)
                .orElse(false);
        if (!accessGranted) {
            throw new RuntimeException("Access not granted by patient");
        }

        return patient;
    }

    // Create doctor profile
    public Hospital createHospitalProfile(String email, Hospital payload) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
//        payload.setVerified(true);
        user.setProfileCompleted(true);
        payload.setUser(user);
        return hospitalRepository.save(payload);
    }

    public List<Hospital> getAllVerifiedHospitals() {
        return hospitalRepository.findByVerifiedTrue();
    }
}
