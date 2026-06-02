package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.repository.HospitalRepository;
import com.e_health.e_health_card.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/patient")
public class PatientController {
    private final PatientService patientService;

    @Autowired
    private HospitalRepository hospitalRepository;


    public PatientController(PatientService patientService) {
        this.patientService= patientService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginPatient(@RequestBody Map<String, String> loginData) {
        try {
            String email = loginData.get("email");
            String password = loginData.get("password");

            Map<String, Object> response = patientService.login(email, password);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(e.getMessage());
        }
    }


    @PostMapping("/add")
    public ResponseEntity<?> createPatient(
            @RequestParam String fullName,
            @RequestParam String email,
            @RequestParam Integer age,
            @RequestParam String gender,
            @RequestParam String bloodGroup,
            @RequestParam String addressDetails,
            @RequestParam String allergies,
            @RequestParam String existingDiseases,
            @RequestParam("photo") MultipartFile photo,
            @RequestParam("documentFiles") List<MultipartFile> documentFiles, // multiple files
            @RequestParam Long hospitalId
    ) {
        try {
            String baseDir = System.getProperty("user.dir") + "/uploads/";
            String photoDir = baseDir + "photos/";
            String documentDir = baseDir + "documents/";

            new java.io.File(photoDir).mkdirs();
            new java.io.File(documentDir).mkdirs();

            // Save photo
            String photoPath = photoDir + System.currentTimeMillis() + "_" + photo.getOriginalFilename();
            photo.transferTo(new java.io.File(photoPath));

            // Save multiple Aadhaar files
            List<String> aadharPaths = new ArrayList<>();
            for (MultipartFile file : documentFiles) {
                String filePath = documentDir + System.currentTimeMillis() + "_" + file.getOriginalFilename();
                file.transferTo(new java.io.File(filePath));
                aadharPaths.add("/uploads/documents/" + new java.io.File(filePath).getName());
            }

            Patient patient = new Patient();
            patient.setFullName(fullName);
            patient.setEmail(email);
            patient.setAge(age);
            patient.setGender(gender);
            patient.setBloodGroup(bloodGroup);
            patient.setAddressDetails(addressDetails);
            patient.setAllergies(allergies);
            patient.setExistingDiseases(existingDiseases);
            patient.setPhotoPath("/uploads/photos/" + new java.io.File(photoPath).getName());
            patient.setDocumentPaths(aadharPaths);

            if (hospitalId != null) {
                Hospital hospital = hospitalRepository.findById(hospitalId)
                        .orElseThrow(() -> new RuntimeException("Hospital not found"));
                patient.setHospital(hospital);
            }

            Patient saved = patientService.createPatient(patient);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    // Get patient profile of logged in user
    @GetMapping("/me")
    public ResponseEntity<?> getProfile(Authentication auth) {
        try {
            String email = (String) auth.getPrincipal();
            Patient patient = patientService.getProfile(email);
            return ResponseEntity.ok(patient);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @GetMapping("/download")
    public ResponseEntity<Resource> downloadFile(@RequestParam String path) throws IOException {
        Path filePath = Paths.get(System.getProperty("user.dir") + path);
        Resource resource = new UrlResource(filePath.toUri());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filePath.getFileName() + "\"")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(resource);
    }


}
