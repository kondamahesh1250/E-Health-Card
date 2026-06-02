package com.e_health.e_health_card.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Patient linked to record
    @ManyToOne
    private Patient patient;

    // Hospital or doctor who created the record
    @ManyToOne
    private Hospital hospital;

    //    private String recordType;       // e.g. "Diagnosis", "Lab Report", "Prescription"
    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String diagnosis;

    @Column(columnDefinition = "TEXT")
    private String treatment;

    @Column(columnDefinition = "TEXT")
    private String prescribedMedicine;

    @Column(columnDefinition = "TEXT")
    private String remarks;

    @ElementCollection
    @CollectionTable(name = "medical_record_files", joinColumns = @JoinColumn(name = "medical_record_id"))
    @Column(name = "file_path")
    private List<String> filePaths; // store multiple files

    //    private String filePath;         // path to uploaded report file (PDF/Image)
    private LocalDate visitDate; // date of consultation or record creation
    private LocalDateTime createdAt = LocalDateTime.now();

    @Transient
    private Long hospitalId;
}
