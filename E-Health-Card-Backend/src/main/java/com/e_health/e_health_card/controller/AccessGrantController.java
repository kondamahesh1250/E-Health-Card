package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.entity.AccessGrant;
import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.repository.AccessGrantRepository;
import com.e_health.e_health_card.repository.HospitalRepository;
import com.e_health.e_health_card.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/access")
@RequiredArgsConstructor
public class AccessGrantController {

    private final AccessGrantRepository accessGrantRepo;
    private final PatientRepository patientRepo;
    private final HospitalRepository hospitalRepo;

    @PostMapping("/grant")
    public ResponseEntity<?> grantAccess(
            @RequestParam Long patientId,
            @RequestParam Long hospitalId) {

        Patient patient = patientRepo.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        Hospital hospital = hospitalRepo.findById(hospitalId)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));

        AccessGrant access = accessGrantRepo
                .findByPatientIdAndHospitalId(patientId, hospitalId)
                .orElse(new AccessGrant());

        access.setPatient(patient);
        access.setHospital(hospital);
        access.setAccessGranted(true);
        access.setGrantedAt(LocalDateTime.now());

        accessGrantRepo.save(access);

        return ResponseEntity.ok("Access granted successfully!");
    }

    @GetMapping("/check")
    public ResponseEntity<Boolean> checkAccess(
            @RequestParam Long patientId,
            @RequestParam Long hospitalId) {
        boolean hasAccess = accessGrantRepo
                .findByPatientIdAndHospitalId(patientId, hospitalId)
                .map(AccessGrant::isAccessGranted)
                .orElse(false);
        return ResponseEntity.ok(hasAccess);
    }

    @DeleteMapping("/revoke")
    public ResponseEntity<?> revokeAccess(
            @RequestParam Long patientId,
            @RequestParam Long hospitalId) {

        AccessGrant access = accessGrantRepo
                .findByPatientIdAndHospitalId(patientId, hospitalId)
                .orElseThrow(() -> new RuntimeException("Access record not found"));

        access.setAccessGranted(false);
        access.setGrantedAt(null);
        accessGrantRepo.save(access);

        return ResponseEntity.ok("Access revoked successfully!");
    }

    @GetMapping("/granted-hospitals/{patientId}")
    public ResponseEntity<?> getGrantedHospitals(@PathVariable Long patientId) {
        var list = accessGrantRepo.findByPatientId(patientId)
                .stream()
                .filter(AccessGrant::isAccessGranted)
                .map(AccessGrant::getHospital)
                .toList();
        return ResponseEntity.ok(list);
    }

}

