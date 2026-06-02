package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.entity.MedicalRecord;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.repository.UserRepository;
import com.e_health.e_health_card.service.MedicalRecordService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/records")
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;
    private final UserRepository userRepo;
    private final PatientRepository patientRepo;

    public MedicalRecordController(MedicalRecordService medicalRecordService, UserRepository userRepo, PatientRepository patientRepo) {
        this.medicalRecordService = medicalRecordService;
        this.userRepo = userRepo;
        this.patientRepo = patientRepo;
    }

    // Doctor adds record for patient
    @PostMapping("/add/{patientId}")
    public ResponseEntity<?> addRecord(
            @PathVariable Long patientId,
            @RequestPart("payload") MedicalRecord payload,
            @RequestPart(value = "files", required = false) MultipartFile[] files, // multiple files
            Authentication auth) throws IOException {

        String email = (String) auth.getPrincipal();
        User hospital = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));

        Long hospitalId = payload.getHospitalId();

        MedicalRecord record = medicalRecordService.addRecord(hospitalId, patientId, payload, files);
        return ResponseEntity.ok(record);
    }

    // Get records for logged-in patient
    @GetMapping("/me")
    public ResponseEntity<?> myRecords(Authentication auth) {
        String email = (String) auth.getPrincipal();
        Patient patient = patientRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("Patient not found"));

        List<MedicalRecord> records = medicalRecordService.getRecordsByPatient(patient.getId());
        return ResponseEntity.ok(records);
    }

    // Get records created by logged-in hospital
    @GetMapping("/hospital/me")
    public ResponseEntity<?> myCreatedRecords(Authentication auth) {
        String email = (String) auth.getPrincipal();
        User doctor = userRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("Doctor not found"));

        List<MedicalRecord> records = medicalRecordService.getRecordsByDoctor(doctor.getId());
        return ResponseEntity.ok(records);
    }

    // Get records of a patient (doctor/admin)
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<?> getRecordsByPatientId(@PathVariable Long patientId) {
        List<MedicalRecord> records = medicalRecordService.getRecordsByPatient(patientId);
        return ResponseEntity.ok(records);
    }
}
