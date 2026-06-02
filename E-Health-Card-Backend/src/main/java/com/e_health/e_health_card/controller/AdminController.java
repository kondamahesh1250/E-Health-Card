package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.repository.ContactMessageRepository;
import com.e_health.e_health_card.repository.HospitalRepository;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.repository.UserRepository;
import com.e_health.e_health_card.service.HospitalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepository;
    private final HospitalRepository hospitalRepository;
    private final PatientRepository patientRepository;
    private final ContactMessageRepository contactMessageRepository;

    public AdminController(UserRepository userRepository,
                           HospitalRepository hospitalRepository,
                           PatientRepository patientRepository, ContactMessageRepository contactMessageRepository) {
        this.userRepository = userRepository;
        this.hospitalRepository = hospitalRepository;
        this.patientRepository = patientRepository;
        this.contactMessageRepository = contactMessageRepository;
    }

    // Dashboard stats
    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        long doctors = hospitalRepository.count();
        long patients = patientRepository.count();
        long contacts = contactMessageRepository.count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalDoctors", doctors);
        stats.put("totalPatients", patients);
        stats.put("totalContacts", contacts);

        return ResponseEntity.ok(stats);
    }

    // Get all Hospitals
    @GetMapping("/hospitals")
    public ResponseEntity<?> getDoctors() {
        return ResponseEntity.ok(hospitalRepository.findAll());
    }

    // Approve Hospital profile
    @PutMapping("/approve-hospital/{id}")
    public ResponseEntity<?> approveHospital(@PathVariable Long id) {
        Hospital hospital = hospitalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));

        hospital.setVerified(true);
        hospitalRepository.save(hospital);

        return ResponseEntity.ok("Hospital Approved Successfully");
    }

    // Get all patients
    @GetMapping("/patients")
    public ResponseEntity<?> getPatients() {
        return ResponseEntity.ok(patientRepository.findAll());
    }

    // Delete User (Hospital/Patient)
    @DeleteMapping("/delete-user/{userId}")
    public ResponseEntity<?> deleteUser(@PathVariable Long userId) {
        userRepository.deleteById(userId);
        return ResponseEntity.ok("User deleted successfully");
    }
}
