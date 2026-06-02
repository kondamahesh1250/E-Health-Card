package com.e_health.e_health_card.service;

import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.entity.MedicalRecord;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.repository.HospitalRepository;
import com.e_health.e_health_card.repository.MedicalRecordRepository;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository recordRepo;
    private final UserRepository userRepo;
    private final HospitalRepository hospitalRepo;
    private final PatientRepository patientRepo;

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    public MedicalRecordService(MedicalRecordRepository recordRepo, UserRepository userRepo, HospitalRepository hospitalRepo, PatientRepository patientRepo) {
        this.recordRepo = recordRepo;
        this.userRepo = userRepo;
        this.hospitalRepo = hospitalRepo;
        this.patientRepo = patientRepo;
    }

    public MedicalRecord addRecord(Long hospitalId, Long patientId, MedicalRecord payload, MultipartFile[] files) throws IOException {
        Hospital hospital = hospitalRepo.findById(hospitalId)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));
        Patient patient = patientRepo.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        // Handle multiple files
        if (files != null && files.length > 0) {
            List<String> filePaths = new ArrayList<>();
            for (MultipartFile file : files) {
                if (!file.isEmpty()) {
                    String path = storeFile(file);
                    filePaths.add(path);
                }
            }
            payload.setFilePaths(filePaths); // save all paths
        }

        payload.setHospital(hospital);
        payload.setPatient(patient);
        payload.setCreatedAt(LocalDateTime.now());

        // Handle missing or null visitDate safely
        if (payload.getVisitDate() == null) {
            payload.setVisitDate(LocalDate.from(LocalDateTime.now()));
        }

        return recordRepo.save(payload);
    }

    // Reuse existing storeFile method
    private String storeFile(MultipartFile file) throws IOException {
        String uploadDir = System.getProperty("user.dir") + "/uploads/records/";

        // Ensure the directory exists
        java.io.File dir = new java.io.File(uploadDir);
        if (!dir.exists()) {
            dir.mkdirs();
        }

        // Generate unique file name
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

        // Save file
        java.io.File dest = new java.io.File(uploadDir + fileName);
        file.transferTo(dest);

        // Return relative path for DB
        return "/uploads/records/" + fileName;
    }

    public List<MedicalRecord> getRecordsByPatient(Long patientId) {
        Patient patient = patientRepo.findById(patientId).orElseThrow(() -> new RuntimeException("Patient not found"));
        return recordRepo.findByPatient(patient);
    }

    public List<MedicalRecord> getRecordsByDoctor(Long hospitalId) {
        Hospital hospital = hospitalRepo.findById(hospitalId).orElseThrow(() -> new RuntimeException("Hospital not found"));
        return recordRepo.findByHospital(hospital);
    }
}
