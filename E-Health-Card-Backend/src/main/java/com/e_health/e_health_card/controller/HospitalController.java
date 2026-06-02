package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.service.HospitalService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hospital")
public class HospitalController {

    private final HospitalService hospitalService;

    public HospitalController(HospitalService hospitalService) {
        this.hospitalService = hospitalService;
    }

    // Get patient by healthId
    @GetMapping("/patient/{healthId}")
    public ResponseEntity<?> getPatient(@PathVariable String healthId,@RequestParam Long hospitalId) {
        Patient patient = hospitalService.getPatientByHealthId(healthId,hospitalId);
        return ResponseEntity.ok(patient);
    }

    // Get hospital by userId
    @GetMapping("/{userId}")
    public ResponseEntity<Hospital> getHospital(@PathVariable Long userId) {
        Hospital hospital = hospitalService.getHospitalByUserId(userId);
        return ResponseEntity.ok(hospital);
    }

    // Create Hospital profile
    @PostMapping("/profile")
    public ResponseEntity<Hospital> createDoctor(@RequestBody Hospital payload, Authentication auth) {
        String email = (String) auth.getPrincipal();
        Hospital created = hospitalService.createHospitalProfile(email, payload);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/verified")
    public List<Hospital> getAllVerifiedHospitals() {
        return hospitalService.getAllVerifiedHospitals();
    }
}